import type { Metadata } from "next";
import AirFryerCalculatorSuite from "@/components/AirFryerCalculatorSuite";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Calculadora 3 en 1 de Freidora de Aire: Litros, Tiempos y Consumo Eléctrico",
  description:
    "Calcula cuántos litros necesita tu familia en una freidora de aire, convierte recetas de horno tradicional, consulta tiempos de 48 alimentos y estima el ahorro en kWh.",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
};

export default function CalculadoraPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="pb-16">
      <section className="border-b border-[#261811]/10 bg-[#efb98b]/60 py-10 sm:py-14">
        <div className="wrap max-w-4xl">
          <span className="inline-flex rounded-full bg-[#261811] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#efb98b]">
            Herramienta Gratuita · {SITE_DOMAIN}
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#261811] sm:text-5xl">
            Calculadora 3 en 1: Litros, Tiempos de Cocción y Consumo kWh
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3d281e]">
            Elige el tamaño real de cesta en centímetros y litros según integrantes y platos, convierte cualquier receta de horno a freidora de aire y calcula cuánto cuesta cada cocinado en tu factura de la luz.
          </p>
        </div>
      </section>

      <AirFryerCalculatorSuite publishedSlugs={publishedSlugs} />
    </div>
  );
}
