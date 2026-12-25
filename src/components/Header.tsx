"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openAirFryerChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("ccemf-region-change", onChange);
    return () => window.removeEventListener("ccemf-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#261811]/10 bg-[#fbf4ec]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#261811] text-sm font-black text-[#efb98b] shadow-sm transition-transform group-hover:scale-105">
            🍟
          </span>
          <span className="font-display text-base sm:text-lg font-black tracking-tight text-[#261811] lowercase">
            cuantocabeenmifreidora<span className="text-[#c95b32]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/calculadora/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#261811] hover:bg-[#efb98b]/45 transition-colors"
          >
            Calculadora 3 en 1
          </Link>
          <Link
            href="/categoria/freidoras-por-capacidad-litros/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#593e31] hover:bg-[#efb98b]/45 hover:text-[#261811] transition-colors"
          >
            Capacidades
          </Link>
          <Link
            href="/categoria/freidoras-doble-cesta-hornos/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#593e31] hover:bg-[#efb98b]/45 hover:text-[#261811] transition-colors"
          >
            Doble Cesta
          </Link>
          <Link
            href="/categoria/accesorios-moldes-freidora/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#593e31] hover:bg-[#efb98b]/45 hover:text-[#261811] transition-colors"
          >
            Accesorios
          </Link>
          <Link
            href="/categoria/tiempos-temperaturas-recetas/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#593e31] hover:bg-[#efb98b]/45 hover:text-[#261811] transition-colors"
          >
            Tiempos y Recetas
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#593e31] hover:bg-[#efb98b]/45 hover:text-[#261811] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#261811]/15 bg-[#f6eadf] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#261811] text-[#fbf4ec]"
                  : "text-[#593e31] hover:text-[#261811]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#261811] text-[#fbf4ec]"
                  : "text-[#593e31] hover:text-[#261811]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openAirFryerChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#261811] px-4 py-2 text-xs font-extrabold text-[#fbf4ec] hover:bg-[#3d281e] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#261811]/15 bg-white text-sm font-bold text-[#261811] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#261811]/10 bg-[#fbf4ec] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#261811]">
            <Link href="/calculadora/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#efb98b]/50 px-3.5 py-2.5">
              📏 Calculadora de Litros, Tiempos y Consumo
            </Link>
            <Link href="/categoria/freidoras-por-capacidad-litros/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📏 Freidoras por Capacidad (2L a 12L)
            </Link>
            <Link href="/categoria/freidoras-doble-cesta-hornos/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🍱 Doble Cesta, Verticales y Hornos
            </Link>
            <Link href="/categoria/analisis-marcas-modelos/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🔎 Análisis de Marcas y Modelos
            </Link>
            <Link href="/categoria/comparativas-freidoras/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⚖️ Comparativas Directas y Rankings
            </Link>
            <Link href="/categoria/accesorios-moldes-freidora/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🧁 Moldes de Silicona y Accesorios
            </Link>
            <Link href="/categoria/tiempos-temperaturas-recetas/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⏱️ Tiempos, Temperaturas y Recetas
            </Link>
            <Link href="/categoria/limpieza-mantenimiento-fallos/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🧼 Limpieza, Antiadherente y Averías
            </Link>
            <Link href="/categoria/consumo-salud-materiales/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⚡ Consumo Eléctrico, Sin PFAS y Seguridad
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
