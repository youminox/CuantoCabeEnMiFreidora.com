"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonLiveBundle,
  fetchAmazonVariations,
  formatFetchedAtEs,
  type AmazonBundleResult,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);
  const [topVariations, setTopVariations] = useState<{
    asin: string;
    dimensions: string[];
    variations: AmazonLiveVariation[];
  } | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("ccemf-region-change", onChange);
    return () => window.removeEventListener("ccemf-region-change", onChange);
  }, []);

  const asinsKey = useMemo(
    () => products.map((p) => p.asinES || "").filter(Boolean).join(","),
    [products]
  );
  const queriesKey = useMemo(
    () => products.map((p) => p.queryES || "").filter(Boolean).join("||"),
    [products]
  );

  useEffect(() => {
    let cancelled = false;
    if (region !== "ES" || products.length === 0) {
      setBundle(null);
      setTopVariations(null);
      return;
    }

    const asins = products.map((p) => p.asinES || "").filter(Boolean);
    const searchQueries = products.map((p) => p.queryES || "").filter(Boolean);
    const firstStaticAsin = products[0]?.asinES || "";

    fetchAmazonLiveBundle({
      country: "ES",
      asins,
      searchQueries,
      variationAsin: firstStaticAsin || undefined,
    }).then((res) => {
      if (cancelled) return;
      setBundle(res);

      if (res.variations.length > 1 && firstStaticAsin) {
        setTopVariations({
          asin: firstStaticAsin,
          dimensions: res.dimensions,
          variations: res.variations,
        });
        return;
      }

      // If first product was resolved via SearchItems, try fetching GetVariations once for it
      const firstProduct = products[0];
      const firstLive =
        (firstProduct?.asinES && res.items[firstProduct.asinES.toUpperCase()]) ||
        (firstProduct?.queryES && res.searches[firstProduct.queryES]?.[0]) ||
        null;

      if (firstLive?.asin && !firstStaticAsin) {
        fetchAmazonVariations(firstLive.asin).then((vRes) => {
          if (!cancelled && vRes.variations.length > 1) {
            setTopVariations({
              asin: firstLive.asin,
              dimensions: vRes.dimensions,
              variations: vRes.variations,
            });
          }
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, asinsKey, queriesKey, products]);

  const resolvedRows = useMemo(() => {
    const isLiveES = region === "ES" && Boolean(bundle?.live);
    return products.map((prod, idx) => {
      let liveItem: AmazonLiveItem | null = null;
      let alternatives: AmazonLiveItem[] = [];

      if (isLiveES && bundle) {
        const byAsin = prod.asinES ? bundle.items[prod.asinES.toUpperCase()] : undefined;
        const searchList = prod.queryES ? bundle.searches[prod.queryES] || [] : [];
        liveItem = byAsin || searchList[0] || null;
        alternatives = searchList.filter((item) => item.asin !== liveItem?.asin);
      }

      const useVariations =
        idx === 0 &&
        isLiveES &&
        topVariations &&
        liveItem?.asin === topVariations.asin &&
        topVariations.variations.length > 1;

      return {
        product: prod,
        liveItem,
        alternatives,
        variations: useVariations ? topVariations.variations : [],
        variationDimensions: useVariations ? topVariations.dimensions : [],
        isLiveES,
      };
    });
  }, [products, region, bundle, topVariations]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const row of resolvedRows) {
      if (row.isLiveES && row.liveItem?.price_display && !row.liveItem.is_out_of_stock && row.liveItem.fetched_at) {
        return formatFetchedAtEs(row.liveItem.fetched_at);
      }
    }
    return null;
  }, [region, resolvedRows]);

  if (!products || products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-black tracking-tight text-[#261811] sm:text-3xl">
            {heading}
          </h2>
          {region === "ES" && bundle?.live && (
            <p className="mt-1 font-mono text-[11px] font-bold text-[#4d6b53]">
              ✓ Datos verificados en tiempo real con Amazon España
            </p>
          )}
        </div>

        <div
          className="inline-flex self-start rounded-2xl border border-[#e6d3c1] bg-[#fbf4ec] p-1"
          role="group"
          aria-label="Modo de visualización de modelos"
        >
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
              viewMode === "cards"
                ? "bg-[#261811] text-[#fbf4ec]"
                : "text-[#593e31] hover:text-[#261811]"
            }`}
          >
            Tarjetas
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
              viewMode === "table"
                ? "bg-[#261811] text-[#fbf4ec]"
                : "text-[#593e31] hover:text-[#261811]"
            }`}
          >
            Tabla Comparativa
          </button>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {resolvedRows.map((row, idx) => (
            <AmazonProductCard
              key={row.product.name}
              product={row.product}
              index={idx}
              liveItem={row.liveItem}
              alternatives={row.alternatives}
              variations={row.variations}
              variationDimensions={row.variationDimensions}
              region={region}
              isLiveES={row.isLiveES}
            />
          ))}
        </div>
      ) : (
        <div className="ccemf-table-wrap">
          <table className="ccemf-table">
            <thead>
              <tr>
                <th>Modelo</th>
                <th>Capacidad / Formato</th>
                <th>Potencia / Temp.</th>
                {region === "ES" && bundle?.live && <th>Amazon.es</th>}
                <th>Enlace</th>
              </tr>
            </thead>
            <tbody>
              {resolvedRows.map((row, idx) => {
                const img =
                  row.isLiveES && row.liveItem
                    ? row.liveItem.image_medium_url || row.liveItem.image_large_url
                    : null;
                const hasLivePrice =
                  row.isLiveES &&
                  row.liveItem &&
                  Boolean(row.liveItem.price_display) &&
                  !row.liveItem.is_out_of_stock;
                const liveUrl = row.isLiveES ? row.liveItem?.detail_page_url || null : null;

                return (
                  <tr key={row.product.name}>
                    <td>
                      <div className="flex items-center gap-3 min-w-[200px]">
                        {img && (
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e6d3c1] bg-white p-1">
                            <img
                              src={img}
                              alt={row.product.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </span>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[10px] font-black text-[#c95b32]">
                              #{idx + 1}
                            </span>
                            {row.product.badge && (
                              <span className="rounded-full bg-[#efb98b]/50 px-2 py-0.5 text-[10px] font-extrabold text-[#261811]">
                                {row.product.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-display text-sm font-black text-[#261811]">
                            {row.product.name}
                          </p>
                          <p className="text-[11px] text-[#593e31]">{row.product.bestFor}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-xs font-semibold text-[#3d291f]">
                      {row.product.capacityOrFormat || "—"}
                    </td>
                    <td className="text-xs text-[#3d291f]">
                      {row.product.powerOrTemp || row.product.coatingOrMaterial || "—"}
                    </td>
                    {region === "ES" && bundle?.live && (
                      <td className="whitespace-nowrap">
                        {hasLivePrice && row.liveItem ? (
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              <span className="font-display text-base font-black text-[#261811]">
                                {row.liveItem.price_display}
                              </span>
                              {typeof row.liveItem.savings_percentage === "number" &&
                                row.liveItem.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{row.liveItem.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {row.liveItem.list_price_display &&
                              row.liveItem.list_price_display !== row.liveItem.price_display && (
                                <span className="block font-mono text-[10px] text-[#7b5d4d] line-through">
                                  {row.liveItem.list_price_display}
                                </span>
                              )}
                            {row.liveItem.in_stock && (
                              <span className="block text-[10px] font-bold text-emerald-700">
                                ✓ En stock
                              </span>
                            )}
                          </div>
                        ) : row.liveItem?.is_out_of_stock ? (
                          <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                            Sin stock
                          </span>
                        ) : (
                          <span className="text-xs text-[#7b5d4d]">Consultar en Amazon</span>
                        )}
                      </td>
                    )}
                    <td className="whitespace-nowrap">
                      <AmazonButton
                        queryES={row.product.queryES}
                        queryUS={row.product.queryUS}
                        asinES={row.product.asinES}
                        asinUS={row.product.asinUS}
                        liveUrl={liveUrl}
                        regionOverride={region}
                        compact
                        label={region === "ES" ? "Ver en Amazon.es" : "Ver en Amazon"}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {latestFetchedAt && (
        <p className="text-[11px] leading-relaxed text-[#7b5d4d]">
          * Precios y disponibilidad en Amazon España actualizados el {latestFetchedAt} (CET/CEST). Los precios y la disponibilidad son exactos en la fecha y hora indicadas y están sujetos a cambios en Amazon.es.
        </p>
      )}
    </section>
  );
}
