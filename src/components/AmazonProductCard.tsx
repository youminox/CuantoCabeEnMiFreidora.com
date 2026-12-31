"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  formatFetchedAtEs,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  region?: AmazonStoreRegion;
  isLiveES?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  region: regionProp,
  isLiveES = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("ccemf-region-change", onChange);
    return () => window.removeEventListener("ccemf-region-change", onChange);
  }, []);

  const region = regionProp || detectedRegion;
  const canShowLiveES = region === "ES" && isLiveES && Boolean(liveItem);

  const activeVariation = useMemo(() => {
    if (!canShowLiveES || variations.length <= 1 || !selectedVariationAsin) return null;
    return variations.find((v) => v.asin === selectedVariationAsin) || null;
  }, [canShowLiveES, variations, selectedVariationAsin]);

  const effectiveImage = useMemo(() => {
    if (!canShowLiveES) return null;
    if (activeVariation?.image_url) return activeVariation.image_url;
    return liveItem?.image_large_url || liveItem?.image_medium_url || null;
  }, [canShowLiveES, activeVariation, liveItem]);

  useEffect(() => {
    setImgFailed(false);
  }, [effectiveImage]);

  const effectivePriceDisplay = canShowLiveES
    ? activeVariation
      ? activeVariation.price_display
      : liveItem?.price_display || null
    : null;

  const effectiveListPrice = canShowLiveES
    ? activeVariation
      ? activeVariation.list_price_display
      : liveItem?.list_price_display || null
    : null;

  const effectiveSavingsPct = canShowLiveES
    ? activeVariation
      ? activeVariation.savings_percentage
      : liveItem?.savings_percentage || null
    : null;

  const effectiveInStock = canShowLiveES
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;

  const effectiveOutOfStock = canShowLiveES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const effectiveLiveUrl = canShowLiveES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const fetchedAtLabel = canShowLiveES && effectivePriceDisplay
    ? formatFetchedAtEs(liveItem?.fetched_at)
    : null;

  const inStockAlternatives = useMemo(() => {
    if (!canShowLiveES || !effectiveOutOfStock) return [];
    const currentAsin = activeVariation?.asin || liveItem?.asin;
    return alternatives
      .filter((a) => a.in_stock && a.asin !== currentAsin && Boolean(a.detail_page_url))
      .slice(0, 2);
  }, [canShowLiveES, effectiveOutOfStock, alternatives, activeVariation, liveItem]);

  const showLivePrice = Boolean(canShowLiveES && effectivePriceDisplay && !effectiveOutOfStock);

  return (
    <article className="ccemf-card rounded-3xl border border-[#e6d3c1] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {effectiveImage && !imgFailed && (
          <a
            href={effectiveLiveUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-36 w-full shrink-0 items-center justify-center rounded-2xl border border-[#e6d3c1] bg-white p-3 sm:h-36 sm:w-36"
          >
            <img
              src={effectiveImage}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#261811] font-mono text-xs font-extrabold text-[#efb98b]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#efb98b]/60 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#261811]">
                    {product.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#261811]">
                {product.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#4d6b53]">
                Ideal para: <span className="text-[#261811]">{product.bestFor}</span>
              </p>

              {/* Strict Hybrid Mode: Live Price / Stock ONLY when region === ES & live === true */}
              {showLivePrice && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-display text-2xl font-black text-[#261811]">
                    {effectivePriceDisplay}
                  </span>
                  {effectiveListPrice && effectiveListPrice !== effectivePriceDisplay && (
                    <span className="font-mono text-xs text-[#7b5d4d] line-through">
                      {effectiveListPrice}
                    </span>
                  )}
                  {typeof effectiveSavingsPct === "number" && effectiveSavingsPct > 0 && (
                    <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
                      -{effectiveSavingsPct}%
                    </span>
                  )}
                  {effectiveInStock && (
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      ✓ En stock
                    </span>
                  )}
                </div>
              )}

              {canShowLiveES && effectiveOutOfStock && (
                <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50 p-3">
                  <p className="text-xs font-extrabold text-amber-900">
                    ⚠️ Temporalmente sin stock en Amazon España
                  </p>
                  {inStockAlternatives.length > 0 && (
                    <div className="mt-2.5 space-y-2 border-t border-amber-200/80 pt-2.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                        Alternativas disponibles en stock ahora:
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {inStockAlternatives.map((alt) => (
                          <a
                            key={alt.asin}
                            href={alt.detail_page_url || "#"}
                            target="_blank"
                            rel="nofollow sponsored noopener noreferrer"
                            className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2 text-left transition-colors hover:border-[#261811]"
                          >
                            {(alt.image_medium_url || alt.image_large_url) && (
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e6d3c1] bg-white p-1">
                                <img
                                  src={alt.image_medium_url || alt.image_large_url || ""}
                                  alt={alt.title || "Alternativa en stock"}
                                  loading="lazy"
                                  className="max-h-full max-w-full object-contain"
                                />
                              </span>
                            )}
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[11px] font-extrabold text-[#261811]">
                                {alt.title || alt.asin}
                              </span>
                              <span className="mt-0.5 flex items-center gap-1.5 text-[10px]">
                                {alt.price_display && (
                                  <span className="font-mono font-bold text-[#261811]">
                                    {alt.price_display}
                                  </span>
                                )}
                                <span className="font-bold text-emerald-700">✓ En stock</span>
                              </span>
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="shrink-0">
              <AmazonButton
                queryES={product.queryES}
                queryUS={product.queryUS}
                asinES={product.asinES}
                asinUS={product.asinUS}
                liveUrl={effectiveLiveUrl}
                regionOverride={region}
              />
            </div>
          </div>

          {/* Interactive GetVariations Selector (only ES live when variations.length > 1) */}
          {canShowLiveES && variations.length > 1 && (
            <div className="mt-4 rounded-2xl border border-[#e6d3c1] bg-[#fbf4ec]/70 p-3">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#593e31]">
                Versiones disponibles en Amazon España
                {variationDimensions.length > 0 ? ` (${variationDimensions.join(" / ")})` : ""}:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isActive = (activeVariation?.asin || liveItem?.asin) === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVariationAsin(v.asin)}
                      className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#261811] bg-[#261811] text-[#fbf4ec]"
                          : "border-[#e6d3c1] bg-white text-[#261811] hover:border-[#c95b32]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && !v.is_out_of_stock && (
                        <span
                          className={`ml-1.5 font-mono text-[10px] ${
                            isActive ? "text-[#efb98b]" : "text-[#4d6b53]"
                          }`}
                        >
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {(product.capacityOrFormat || product.powerOrTemp || product.coatingOrMaterial) && (
        <div className="mt-4 grid gap-2 rounded-2xl bg-[#fbf4ec] p-3.5 sm:grid-cols-3">
          {product.capacityOrFormat && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7b5d4d]">
                Capacidad / Medidas
              </span>
              <span className="text-xs font-bold text-[#261811]">{product.capacityOrFormat}</span>
            </div>
          )}
          {product.powerOrTemp && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7b5d4d]">
                Potencia / Rango °C
              </span>
              <span className="text-xs font-bold text-[#261811]">{product.powerOrTemp}</span>
            </div>
          )}
          {product.coatingOrMaterial && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7b5d4d]">
                Recubrimiento / Material
              </span>
              <span className="text-xs font-bold text-[#261811]">{product.coatingOrMaterial}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#3d291f]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#e6d3c1] bg-[#fbf4ec] px-3 py-1 font-mono text-[11px] font-semibold text-[#593e31]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-bold text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0e1d3] pt-4">
        <span className="text-[11px] text-[#7b5d4d]">
          {fetchedAtLabel
            ? `Precio y disponibilidad en Amazon.es a fecha ${fetchedAtLabel} (sujetos a cambios).`
            : "Enlace de afiliado Amazon con detección automática España / USA-Latam"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          liveUrl={effectiveLiveUrl}
          regionOverride={region}
          compact
        />
      </div>
    </article>
  );
}
