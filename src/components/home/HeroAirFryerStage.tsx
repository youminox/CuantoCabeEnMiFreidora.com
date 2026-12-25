"use client";

import Link from "next/link";
import { scrollToCalculator } from "@/lib/chat-constants";

export default function HeroAirFryerStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Top oversized lowercase brand wordmark inspired by Juno */}
        <div className="text-center">
          <p className="font-display text-3xl font-black tracking-[-0.05em] text-[#261811] lowercase sm:text-5xl">
            cuantocabeenmifreidora
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#593e31]">
            Guía Especializada en Español · Capacidad en Litros, Tiempos, kWh &amp; Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece: White Ring + Tilted 3D Air Fryer & Graduated Square Basket + 3 Floating Badges */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-5">
              <p className="font-script-note text-xl font-bold leading-none text-[#261811] sm:text-2xl">
                Litros reales.
                <br />
                Cero comida apilada.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#261811]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted Modern Air Fryer with Warm Amber Window & Graduated Square Basket */}
              <div className="juno-cell-float relative z-10 flex items-center justify-center">
                <svg
                  width="255"
                  height="295"
                  viewBox="0 0 255 295"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D de freidora de aire moderna con ventana iluminada y cesta cuadrada graduada en litros"
                  className="drop-shadow-[0_24px_30px_rgba(38,24,17,0.28)]"
                >
                  <defs>
                    <linearGradient id="afBody" x1="40" y1="30" x2="215" y2="260" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3B2920" />
                      <stop offset="48%" stopColor="#261811" />
                      <stop offset="100%" stopColor="#170E09" />
                    </linearGradient>
                    <linearGradient id="afCopper" x1="48" y1="24" x2="208" y2="95" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#B8532A" />
                      <stop offset="45%" stopColor="#EFA873" />
                      <stop offset="75%" stopColor="#F8D2AE" />
                      <stop offset="100%" stopColor="#9A4522" />
                    </linearGradient>
                    <linearGradient id="afWindow" x1="78" y1="138" x2="178" y2="212" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFE19A" />
                      <stop offset="55%" stopColor="#F2A449" />
                      <stop offset="100%" stopColor="#C95B32" />
                    </linearGradient>
                  </defs>

                  {/* Top Lid / Digital Touch Panel */}
                  <rect x="48" y="22" width="159" height="62" rx="22" fill="url(#afCopper)" />
                  <rect x="64" y="34" width="127" height="36" rx="12" fill="#1F140E" />
                  <text
                    x="104"
                    y="57"
                    textAnchor="middle"
                    fill="#FFE19A"
                    fontFamily="monospace"
                    fontSize="16"
                    fontWeight="900"
                  >
                    200°C
                  </text>
                  <text
                    x="156"
                    y="57"
                    textAnchor="middle"
                    fill="#EFB98B"
                    fontFamily="monospace"
                    fontSize="13"
                    fontWeight="700"
                  >
                    18m
                  </text>

                  {/* Main Body Chassis */}
                  <rect x="44" y="72" width="167" height="190" rx="26" fill="url(#afBody)" />
                  {/* Copper Trim Strip */}
                  <rect x="44" y="114" width="167" height="6" fill="url(#afCopper)" />

                  {/* Pull-Out Square Basket Drawer */}
                  <rect x="56" y="126" width="143" height="122" rx="18" fill="#1B110C" stroke="#593E31" strokeWidth="2" />

                  {/* Warm Illuminated Viewing Window showing Golden Crisp Interior */}
                  <rect x="72" y="138" width="111" height="64" rx="12" fill="url(#afWindow)" stroke="#F8D2AE" strokeWidth="2.5" />
                  {/* Crisp Air Circulation Arcs inside window */}
                  <path d="M90 162C102 150 120 150 132 160" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
                  <path d="M122 182C136 190 154 188 164 176" stroke="#FFF4D6" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
                  <text
                    x="127"
                    y="175"
                    textAnchor="middle"
                    fill="#261811"
                    fontFamily="sans-serif"
                    fontSize="16"
                    fontWeight="900"
                  >
                    6.0L · 22 cm
                  </text>

                  {/* Ergonomic Copper-Trimmed Handle */}
                  <rect x="108" y="206" width="39" height="58" rx="14" fill="url(#afCopper)" />
                  <rect x="116" y="216" width="23" height="38" rx="8" fill="#261811" />

                  {/* Capacity Spec Stamp on Chassis */}
                  <text
                    x="127"
                    y="102"
                    textAnchor="middle"
                    fill="#FBF4EC"
                    fontFamily="monospace"
                    fontSize="11"
                    fontWeight="800"
                    letterSpacing="1.6"
                  >
                    FLUJO 360° · 1750W
                  </text>
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges overlapping the left arc */}
              <div className="juno-badge-float-1 absolute -left-2 top-[24%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6eadf] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#261811] sm:text-xl">
                  2L–12L
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#593e31]">
                  litros reales
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[53%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6eadf] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#261811] sm:text-xl">
                  −85%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#593e31]">
                  menos aceite
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6eadf] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#261811] sm:text-xl">
                  −60%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#593e31]">
                  luz vs horno
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Copy + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(38,24,17,0.08)]">
                LA CAPACIDAD
              </span>
              <span className="block text-[#261811]">EXACTA PARA</span>
              <span className="block text-[#261811]">TU FREIDORA</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#3d281e] sm:text-lg">
              Calcula al instante cuántos litros necesita tu familia según personas y platos, descubre qué cabe sin apilar comida, convierte recetas de horno tradicional y compara Cosori, Ninja, Philips, Cecotec, Xiaomi y Moulinex antes de comprar.
            </p>

            {/* Hand-drawn white wavy underline */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCalculator({ tab: "capacity" })}
                className="inline-flex items-center gap-3 rounded-full bg-[#261811] px-6 py-3.5 text-sm font-extrabold text-[#fbf4ec] shadow-lg hover:bg-[#3d281e] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#efb98b] text-xs font-black text-[#261811]">
                  →
                </span>
                <span>Calcular mis litros ideales</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToCalculator({ tab: "times" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#f6eadf] px-5 py-3.5 text-sm font-extrabold text-[#261811] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Tiempos y Consumo kWh</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#4f3428]">
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {imagesCount} comparativas visuales Amazon
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno Pill Navigation Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#261811]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#calculadora-freidora"
              className="rounded-full bg-[#e2a674] px-4 py-2 text-xs font-extrabold text-[#261811] hover:bg-[#261811] hover:text-[#fbf4ec] transition-colors"
            >
              Calculadora 3 en 1
            </a>
            <a
              href="#claves-capacidad"
              className="rounded-full bg-[#e2a674] px-4 py-2 text-xs font-extrabold text-[#261811] hover:bg-[#261811] hover:text-[#fbf4ec] transition-colors"
            >
              4 Reglas de Capacidad
            </a>
            <a
              href="#formatos-freidoras"
              className="rounded-full bg-[#e2a674] px-4 py-2 text-xs font-extrabold text-[#261811] hover:bg-[#261811] hover:text-[#fbf4ec] transition-colors"
            >
              Formatos (2L–12L)
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#e2a674] px-4 py-2 text-xs font-extrabold text-[#261811] hover:bg-[#261811] hover:text-[#fbf4ec] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/calculadora/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f6eadf] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#261811] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#261811] text-xs text-[#fbf4ec]">
              →
            </span>
            <span>Abrir Calculadora Completa</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
