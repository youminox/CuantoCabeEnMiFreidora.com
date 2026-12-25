import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial`,
  description: `Conoce cómo evaluamos freidoras de aire, medidas internas de cesta, tiempos de cocción, consumo eléctrico y accesorios en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#efb98b] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#261811] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#efb98b]">
            Metodología Editorial
          </span>
          <h1 className="mt-3 font-display text-3xl font-black text-[#261811] sm:text-5xl">
            Cómo Investigamos y Evaluamos en {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#3d281e]">
            Proyecto independiente dirigido por{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-extrabold underline text-[#261811]">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (Lima, Perú) orientado a ofrecer datos reales de capacidad, cocina doméstica y comparativas transparentes.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d3c1] bg-white p-7 space-y-5 text-sm leading-relaxed text-[#3d291f]">
          <h2 className="font-display text-2xl font-black text-[#261811]">Nuestros 5 Criterios de Evaluación</h2>
          <ol className="list-decimal pl-5 space-y-3">
            <li><strong>Capacidad real en cm² y porciones sin apilar:</strong> Contrastamos los litros comerciales con las dimensiones reales del interior de la cesta en centímetros para indicar cuántos gramos de patatas, alitas o peso de pollo entero caben en una sola tanda.</li>
            <li><strong>Uniformidad térmica y flujo de aire:</strong> Analizamos potencia en vatios, tecnología de motor (AC vs DC), doble resistencia superior e inferior y estabilidad de temperatura entre 40 °C y 240 °C.</li>
            <li><strong>Seguridad de materiales y limpieza:</strong> Verificamos recubrimientos libres de PFOA y alternativas libres de PFAS (vidrio borosilicato, cerámica y acero inoxidable), además de la facilidad para limpiar rejillas y resistencia superior.</li>
            <li><strong>Consumo eléctrico real (kWh):</strong> Calculamos el gasto por cocinado y anual comparado con el horno convencional para que el ahorro sea medible.</li>
            <li><strong>Disponibilidad verificada en Amazon ES y USA/Latam:</strong> Solo analizamos modelos y accesorios reales con ficha técnica comprobable y amplia trayectoria de opiniones verificadas.</li>
          </ol>
          <p className="pt-2">
            Para consultas o correcciones editoriales, escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#c95b32]">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
