import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

const MEMORY_TTL_MS = 15 * 60 * 1000;
const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_QUERIES_PER_BUNDLE = 6;
const MAX_ASINS_PER_BUNDLE = 10;

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inFlightBundles = new Map<string, Promise<AmazonBundleResult>>();
const inFlightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: AmazonLiveVariation[]; live: boolean }>
>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | null {
  const hit = map.get(key);
  if (!hit) return null;
  if (hit.expiresAt <= Date.now()) {
    map.delete(key);
    return null;
  }
  return hit.data;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, data: T): void {
  map.set(key, { data, expiresAt: Date.now() + MEMORY_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function postBundleChunk(
  asins: string[],
  searchQueries: string[],
  variationAsin: string,
  partnerTag: string
): Promise<AmazonBundleResult> {
  const dedupeKey = JSON.stringify({ asins, searchQueries, variationAsin, partnerTag });
  const existing = inFlightBundles.get(dedupeKey);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResult> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: partnerTag,
          asins,
          search_queries: searchQueries,
          ...(variationAsin ? { variation_asin: variationAsin } : {}),
        }),
      });
      if (!res.ok) {
        return {
          live: false,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
          reason: `http_${res.status}`,
        };
      }
      const data = await res.json();
      if (!data?.ok) {
        return {
          live: false,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
          reason: data?.error || "api_error",
        };
      }

      const items: Record<string, AmazonLiveItem> = data.items || {};
      const searches: Record<string, AmazonLiveItem[]> = data.searches || {};
      const dimensions: string[] = Array.isArray(data.dimensions) ? data.dimensions : [];
      const variations: AmazonLiveVariation[] = Array.isArray(data.variations)
        ? data.variations
        : [];

      for (const [asin, item] of Object.entries(items)) {
        if (item?.asin) {
          setCached(itemCache, `${partnerTag}:${asin.toUpperCase()}`, item);
        }
      }
      for (const [query, list] of Object.entries(searches)) {
        if (Array.isArray(list)) {
          setCached(searchCache, `${partnerTag}:${query.trim().toLowerCase()}`, list);
          for (const item of list) {
            if (item?.asin) {
              setCached(itemCache, `${partnerTag}:${item.asin.toUpperCase()}`, item);
            }
          }
        }
      }
      if (variationAsin && variations.length > 0) {
        setCached(variationCache, `${partnerTag}:${variationAsin}`, {
          dimensions,
          variations,
        });
      }

      return {
        live: Boolean(data.live),
        items,
        searches,
        dimensions,
        variations,
        reason: data.reason,
      };
    } catch {
      return {
        live: false,
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
        reason: "network_error",
      };
    } finally {
      inFlightBundles.delete(dedupeKey);
    }
  })();

  inFlightBundles.set(dedupeKey, promise);
  return promise;
}

/**
 * Deduplicated, in-memory cached client for Amazon Creators API (ES).
 * Strictly returns live: false for US region (Hybrid Strict Mode).
 * Automatically chunks searchQueries into batches of up to 6 queries per bundle call.
 */
export async function fetchAmazonLiveBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const country = req.country || "ES";
  if (country !== "ES") {
    return { live: false, items: {}, searches: {}, dimensions: [], variations: [] };
  }

  const partnerTag = req.partnerTag || AMAZON_TAG_ES;
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set((req.searchQueries || []).map((q) => String(q || "").trim()).filter(Boolean))
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, `${partnerTag}:${asin}`);
    if (cached) items[asin] = cached;
    else missingAsins.push(asin);
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (cached) searches[q] = cached;
    else missingQueries.push(q);
  }

  let needVariationAsin = "";
  if (cleanVarAsin) {
    const cachedVar = getCached(variationCache, `${partnerTag}:${cleanVarAsin}`);
    if (cachedVar) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVariationAsin = cleanVarAsin;
    }
  }

  if (missingAsins.length === 0 && missingQueries.length === 0 && !needVariationAsin) {
    const hasAny =
      Object.keys(items).length > 0 ||
      Object.values(searches).some((list) => list.length > 0) ||
      variations.length > 0;
    return { live: hasAny, items, searches, dimensions, variations };
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_BUNDLE);
  const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_BUNDLE);
  const totalChunks = Math.max(asinChunks.length, queryChunks.length, needVariationAsin ? 1 : 0);

  const chunkPromises: Promise<AmazonBundleResult>[] = [];
  for (let i = 0; i < totalChunks; i++) {
    chunkPromises.push(
      postBundleChunk(
        asinChunks[i] || [],
        queryChunks[i] || [],
        i === 0 ? needVariationAsin : "",
        partnerTag
      )
    );
  }

  const chunkResults = await Promise.all(chunkPromises);
  let anyLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;
  let firstReason: string | undefined;

  for (const res of chunkResults) {
    Object.assign(items, res.items);
    Object.assign(searches, res.searches);
    if (res.variations.length > 0 && variations.length === 0) {
      variations = res.variations;
      dimensions = res.dimensions;
    }
    if (res.live) anyLive = true;
    if (!firstReason && res.reason) firstReason = res.reason;
  }

  return {
    live: anyLive,
    items,
    searches,
    dimensions,
    variations,
    reason: anyLive ? undefined : firstReason,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[]; live: boolean }> {
  const clean = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(clean)) {
    return { dimensions: [], variations: [], live: false };
  }

  const cacheKey = `${partnerTag}:${clean}`;
  const cached = getCached(variationCache, cacheKey);
  if (cached) {
    return {
      dimensions: cached.dimensions,
      variations: cached.variations,
      live: cached.variations.length > 0,
    };
  }

  const inflight = inFlightVariations.get(cacheKey);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: partnerTag,
          asin: clean,
        }),
      });
      if (!res.ok) return { dimensions: [], variations: [], live: false };
      const data = await res.json();
      const dimensions: string[] = Array.isArray(data?.dimensions) ? data.dimensions : [];
      const variations: AmazonLiveVariation[] = Array.isArray(data?.variations)
        ? data.variations
        : [];
      setCached(variationCache, cacheKey, { dimensions, variations });
      return { dimensions, variations, live: variations.length > 0 };
    } catch {
      return { dimensions: [], variations: [], live: false };
    } finally {
      inFlightVariations.delete(cacheKey);
    }
  })();

  inFlightVariations.set(cacheKey, promise);
  return promise;
}

export function formatFetchedAtEs(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Madrid",
    }).format(dt);
  } catch {
    return null;
  }
}
