"use client";

import { useEffect, useMemo, useState } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonLiveBundle,
  formatFetchedAtEs,
  type AmazonBundleResult,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseProduct {
  id: string;
  name: string;
  badge: string;
  capacity: string;
  highlight: string;
  bestFor: string;
  queryES: string;
  queryUS: string;
}

const STAR_PRODUCTS: ShowcaseProduct[] = [
  {
    id: "cosori-dual-blaze",
    name: "Cosori Dual Blaze 6.4L",
    badge: "Doble Resistencia 360°",
    capacity: "6.4L · Cesta cuadrada 23 × 23 cm",
    highlight: "Calor superior e inferior simultáneo sin precalentar ni girar",
    bestFor: "2 a 4 personas · Pollo entero hasta 1.8 kg",
    queryES: "Cosori Dual Blaze 6.4L freidora de aire",
    queryUS: "Cosori Dual Blaze 6.8 Quart Air Fryer",
  },
  {
    id: "ninja-af400eu",
    name: "Ninja Foodi MAX Dual Zone 9.5L (AF400EU)",
    badge: "Top Doble Cesta",
    capacity: "9.5L · 2 cajones de 4.75L (Smart Finish)",
    highlight: "2 temperaturas independientes que terminan a la vez",
    bestFor: "4 a 6 personas · Plato principal + guarnición",
    queryES: "Ninja Foodi MAX Dual Zone 9.5L AF400EU",
    queryUS: "Ninja DZ401 Foodi 10 Quart DualZone Air Fryer",
  },
  {
    id: "philips-airfryer-xxl",
    name: "Philips Airfryer XXL",
    badge: "Tecnología Rapid Air",
    capacity: "6.2L – 7.3L · Base estrella Rapid Air",
    highlight: "Extracción de grasa y dorado crujiente uniforme en cada tanda",
    bestFor: "Familias que buscan durabilidad y mínimo humo",
    queryES: "Philips Airfryer XXL freidora de aire",
    queryUS: "Philips Airfryer XXL",
  },
  {
    id: "moldes-silicona-papel",
    name: "Moldes de Silicona y Papel para Airfryer (20 cm)",
    badge: "Accesorio Imprescindible",
    capacity: "20 × 20 cm · Compatible 5.5L a 6.5L",
    highlight: "Silicona platino libre de BPA + papel perforado antigrasa",
    bestFor: "Mantener la cesta impecable sin frenar el flujo de aire",
    queryES: "moldes silicona freidora de aire 20 cm",
    queryUS: "silicone air fryer liners 8 inch square",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("ccemf-region-change", onChange);
    return () => window.removeEventListener("ccemf-region-change", onChange);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (region !== "ES") {
      setBundle(null);
      return;
    }

    fetchAmazonLiveBundle({
      country: "ES",
      searchQueries: STAR_PRODUCTS.map((p) => p.queryES),
    }).then((res) => {
      if (!cancelled) setBundle(res);
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const enriched = useMemo(() => {
    const isLiveES = region === "ES" && Boolean(bundle?.live);
    return STAR_PRODUCTS.map((prod) => {
      const results: AmazonLiveItem[] =
        isLiveES && bundle ? bundle.searches[prod.queryES] || [] : [];
      const liveItem = results[0] || null;
      const inStockAlt =
        liveItem?.is_out_of_stock
          ? results.find((r) => r.in_stock && r.asin !== liveItem.asin) || null
          : null;
      return { prod, liveItem, inStockAlt, isLiveES };
    });
  }, [region, bundle]);

  const fetchedAtLabel = useMemo(() => {
    if (region !== "ES") return null;
    for (const row of enriched) {
      if (row.isLiveES && row.liveItem?.price_display && !row.liveItem.is_out_of_stock && row.liveItem.fetched_at) {
        return formatFetchedAtEs(row.liveItem.fetched_at);
      }
    }
    return null;
  }, [region, enriched]);

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-20 border-t border-[#e6d3c1] bg-[#f6eadf]/80 py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c95b32]">
              modelos estrella verificados en Amazon
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#261811] sm:text-5xl">
              Freidoras de Aire y Accesorios Más Recomendados
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#593e31]">
              Selección directa de las freidoras de mayor capacidad real y los moldes más vendidos en{" "}
              {region === "ES" ? "Amazon España" : "Amazon USA y Latinoamérica"}.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-2xl border border-[#e6d3c1] bg-white p-1"
            role="group"
            aria-label="Cambiar vista de vitrina"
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
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {enriched.map(({ prod, liveItem, inStockAlt, isLiveES }) => {
              const imgUrl =
                isLiveES && liveItem && !brokenImages[prod.id]
                  ? liveItem.image_large_url || liveItem.image_medium_url
                  : null;
              const showLivePrice = Boolean(
                isLiveES && liveItem?.price_display && !liveItem.is_out_of_stock
              );
              const liveUrl = isLiveES ? liveItem?.detail_page_url || null : null;

              return (
                <article
                  key={prod.id}
                  className="ccemf-card flex flex-col justify-between rounded-3xl border border-[#e6d3c1] bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="mb-4 flex h-40 w-full items-center justify-center rounded-2xl border border-[#f0e1d3] bg-white p-3">
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={prod.name}
                          loading="lazy"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [prod.id]: true }))
                          }
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#efb98b]/50 text-2xl">
                            🍟
                          </span>
                          <span className="mt-2 font-mono text-[10px] font-bold uppercase text-[#7b5d4d]">
                            {prod.capacity.split("·")[0].trim()}
                          </span>
                        </div>
                      )}
                    </div>

                    <span className="inline-flex rounded-full bg-[#efb98b]/55 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#261811]">
                      {prod.badge}
                    </span>

                    <h3 className="mt-2 font-display text-lg font-black leading-snug text-[#261811]">
                      {prod.name}
                    </h3>

                    <p className="mt-1 font-mono text-[11px] font-bold text-[#4d6b53]">
                      {prod.capacity}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#593e31]">
                      {prod.highlight}
                    </p>

                    {showLivePrice && liveItem && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <span className="font-display text-xl font-black text-[#261811]">
                          {liveItem.price_display}
                        </span>
                        {liveItem.list_price_display &&
                          liveItem.list_price_display !== liveItem.price_display && (
                            <span className="font-mono text-[11px] text-[#7b5d4d] line-through">
                              {liveItem.list_price_display}
                            </span>
                          )}
                        {typeof liveItem.savings_percentage === "number" &&
                          liveItem.savings_percentage > 0 && (
                            <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                              -{liveItem.savings_percentage}%
                            </span>
                          )}
                        {liveItem.in_stock && (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            ✓ En stock
                          </span>
                        )}
                      </div>
                    )}

                    {isLiveES && liveItem?.is_out_of_stock && (
                      <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-2.5">
                        <p className="text-[11px] font-extrabold text-amber-900">
                          ⚠️ Temporalmente sin stock
                        </p>
                        {inStockAlt && inStockAlt.detail_page_url && (
                          <a
                            href={inStockAlt.detail_page_url}
                            target="_blank"
                            rel="nofollow sponsored noopener noreferrer"
                            className="mt-1.5 block truncate text-[11px] font-bold text-[#c95b32] underline hover:text-[#261811]"
                          >
                            Alternativa en stock: {inStockAlt.title || "Ver disponible"} →
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t border-[#f0e1d3] pt-4">
                    <p className="mb-3 text-[11px] font-semibold text-[#7b5d4d]">
                      Ideal: <span className="text-[#261811]">{prod.bestFor}</span>
                    </p>
                    <AmazonButton
                      queryES={prod.queryES}
                      queryUS={prod.queryUS}
                      liveUrl={liveUrl}
                      regionOverride={region}
                      compact
                      className="w-full"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 ccemf-table-wrap">
            <table className="ccemf-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Capacidad / Formato</th>
                  <th>Ideal para</th>
                  {region === "ES" && bundle?.live && <th>Amazon.es</th>}
                  <th>Ver oferta</th>
                </tr>
              </thead>
              <tbody>
                {enriched.map(({ prod, liveItem, isLiveES }) => {
                  const imgUrl =
                    isLiveES && liveItem && !brokenImages[prod.id]
                      ? liveItem.image_medium_url || liveItem.image_large_url
                      : null;
                  const showLivePrice = Boolean(
                    isLiveES && liveItem?.price_display && !liveItem.is_out_of_stock
                  );
                  const liveUrl = isLiveES ? liveItem?.detail_page_url || null : null;

                  return (
                    <tr key={prod.id}>
                      <td>
                        <div className="flex items-center gap-3 min-w-[200px]">
                          {imgUrl && (
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e6d3c1] bg-white p-1">
                              <img
                                src={imgUrl}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </span>
                          )}
                          <div>
                            <span className="rounded-full bg-[#efb98b]/50 px-2 py-0.5 text-[10px] font-extrabold text-[#261811]">
                              {prod.badge}
                            </span>
                            <p className="mt-0.5 font-display text-sm font-black text-[#261811]">
                              {prod.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs font-semibold text-[#3d291f]">{prod.capacity}</td>
                      <td className="text-xs text-[#593e31]">{prod.bestFor}</td>
                      {region === "ES" && bundle?.live && (
                        <td className="whitespace-nowrap">
                          {showLivePrice && liveItem ? (
                            <div>
                              <span className="font-display text-base font-black text-[#261811]">
                                {liveItem.price_display}
                              </span>
                              {typeof liveItem.savings_percentage === "number" &&
                                liveItem.savings_percentage > 0 && (
                                  <span className="ml-1.5 rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{liveItem.savings_percentage}%
                                  </span>
                                )}
                              {liveItem.in_stock && (
                                <span className="block text-[10px] font-bold text-emerald-700">
                                  ✓ En stock
                                </span>
                              )}
                            </div>
                          ) : liveItem?.is_out_of_stock ? (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                              Sin stock
                            </span>
                          ) : (
                            <span className="text-xs text-[#7b5d4d]">Ver en Amazon.es</span>
                          )}
                        </td>
                      )}
                      <td className="whitespace-nowrap">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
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

        {fetchedAtLabel && (
          <p className="mt-5 text-[11px] leading-relaxed text-[#7b5d4d]">
            * Precios y disponibilidad en Amazon España actualizados el {fetchedAtLabel} (CET/CEST). Los precios y la disponibilidad son exactos en la fecha y hora indicadas y están sujetos a cambios en Amazon.es.
          </p>
        )}
      </div>
    </section>
  );
}
