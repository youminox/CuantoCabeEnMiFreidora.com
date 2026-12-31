import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroAirFryerStage from "@/components/home/HeroAirFryerStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import AirFryerCalculatorSuite from "@/components/AirFryerCalculatorSuite";
import StickyAirFryerScrollSection from "@/components/home/StickyAirFryerScrollSection";
import CapacityLineupShowcase from "@/components/home/CapacityLineupShowcase";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — ¿Cuánto Cabe en Mi Freidora de Aire? Calculadora de Litros y Comparativas`,
  description:
    "Calcula qué capacidad en litros necesita tu familia según personas y platos, tiempos de cocción, conversión de horno, gasto en kWh y comparativas de Cosori, Ninja, Philips, Cecotec, Xiaomi y Moulinex.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Calculadora de Litros, Tiempos, Consumo y Comparativas`,
    description:
      "Guía especializada en español sobre freidoras de aire, capacidad real en litros y centímetros, recetas tendencia, limpieza y comparativas en Amazon.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cuántos litros de freidora de aire necesito para una familia de 4 personas?",
    a: "Para 4 personas el mínimo cómodo en una sola cesta es de 5.5L a 6.5L con formato cuadrado (por ejemplo Cosori TurboBlaze 6L o Philips Serie 2000 6.2L), donde caben 700–800 g de patatas o un pollo entero de 1.6 kg. Si quieres cocinar plato principal y guarnición al mismo tiempo sin hacer dos tandas, sube directamente a una doble cesta de 8.5L a 10L (como Ninja AF400EU 9.5L o Cosori TwinFry 10L).",
  },
  {
    q: "¿Cabe un pollo entero en una freidora de aire de 5.5 o 6 litros?",
    a: "Sí, en una cesta cuadrada de 5.5L a 6.2L (mínimo 21.5 × 21.5 cm de base y 10–11 cm de altura) cabe un pollo entero de 1.4 a 1.7 kg sin que la piel roce la resistencia superior. Para pollos de 2 kg o más, conviene una cesta divisible de 9–10L o una freidora tipo horno.",
  },
  {
    q: "¿Qué tamaño de molde de silicona debo comprar para que no corte el flujo de aire?",
    a: "Mide el interior útil de tu cesta en centímetros y resta al menos 1.5 a 2 cm por lado para que el aire caliente baje hacia la base. En freidoras de 5.5L–6.2L (Cosori, Philips, Cecotec) el tamaño ideal es un molde cuadrado de 20 cm; en freidoras Ninja Dual Zone 7.6L–9.5L usa moldes rectangulares de 20 × 13 cm.",
  },
  {
    q: "¿Cuánto ahorra en electricidad una freidora de aire frente al horno convencional?",
    a: "Aunque una freidora de aire tiene una potencia nominal de 1500 a 1800 W, apenas necesita precalentamiento y cocina un 25% a 35% más rápido que un horno de 2500 W con cavidad grande. En un uso de 20 minutos diarios, el ahorro suele situarse entre el 50% y el 65% de kWh al año.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to Golden Crisp Air Fryer Kitchen */}
      <HeroAirFryerStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Espresso Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive 3-in-1 Air Fryer Calculator Suite (Capacity Liters + Times/Oven + kWh Energy) */}
      <AirFryerCalculatorSuite publishedSlugs={publishedSlugs} />

      {/* 4. Juno Sticky Air Fryer Basket + Flowing White Wave + 4 Alternating Tilted Cards */}
      <StickyAirFryerScrollSection />

      {/* 5. Juno 3-Format Capacity Lineup Showcase */}
      <CapacityLineupShowcase />

      {/* 5b. Live Amazon ES Star Air Fryers & Accessories Showcase */}
      <AmazonHomeShowcase />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#e6d3c1] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c95b32]">
                  selección editorial con análisis real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#261811] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#593e31]">
                  Comparativas técnicas y reseñas a fondo de los modelos y accesorios mejor valorados en Amazon España y USA/Latinoamérica: Cosori, Ninja, Philips, Cecotec, Xiaomi, Moulinex, moldes de silicona, pulverizadores y rejillas.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#261811] px-5 py-2.5 text-xs font-extrabold text-[#fbf4ec] hover:bg-[#3d281e] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="ccemf-card group flex flex-col overflow-hidden rounded-3xl border border-[#e6d3c1] bg-[#fbf4ec]/55"
                >
                  <div className="relative overflow-hidden bg-[#efb98b]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#261811]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#efb98b]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#261811] group-hover:text-[#c95b32] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#593e31] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e6d3c1] pt-3 text-[11px] font-bold text-[#261811]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid (<= 2 clicks from Home) */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c95b32]">
              arquitectura por silos especializados
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#261811] sm:text-5xl">
              Explora las 8 Categorías de Freidoras de Aire
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="ccemf-card group flex flex-col justify-between rounded-3xl border border-[#e6d3c1] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#efb98b]/50 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#fbf4ec] px-3 py-1 font-mono text-[11px] font-bold text-[#593e31]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#261811] group-hover:text-[#c95b32] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#593e31]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#f0e1d3] pt-3 font-mono text-[10px] font-bold text-[#8c5a3e]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#e6d3c1] bg-[#f6eadf]/70 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c95b32]">
                  tendencias más buscadas en Google
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#261811] sm:text-5xl">
                  Guías de Capacidad, Recetas, Limpieza y Consumo
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#261811]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#261811] hover:border-[#261811] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="ccemf-card group flex flex-col justify-between rounded-3xl border border-[#e6d3c1] bg-white p-5"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#efb98b]/50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#261811]">
                      Guía Verificada
                    </span>
                    <h3 className="mt-3 font-display text-base font-black leading-snug text-[#261811] group-hover:text-[#c95b32] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#593e31] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#f0e1d3] text-[11px] font-bold text-[#261811]">
                    <span>{info.readTime}</span>
                    <span>Leer →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. E-E-A-T Editorial Trust + Smooth Home FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-[2.25rem] bg-[#261811] p-7 sm:p-8 text-[#fbf4ec]">
              <span className="font-script-note text-2xl font-bold text-[#efb98b]">
                rigor culinario y técnico
              </span>
              <h2 className="mt-1 font-display text-3xl font-black leading-tight text-white">
                Cómo Evaluamos Cada Freidora de Aire y Accesorio
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#e6d3c1]">
                En <strong>CuantoCabeEnMiFreidora.com</strong> contrastamos medidas internas reales de la cesta en centímetros, potencia en vatios, uniformidad del flujo de aire, recubrimientos libres de PFOA/PFAS, consumo real en kWh y facilidad de limpieza antes de recomendar un modelo en Amazon.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#efb98b] px-5 py-2.5 text-xs font-black text-[#261811] hover:bg-white transition-colors"
                >
                  Nuestra Metodología
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Sobre el Propietario
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="font-script-note text-2xl font-bold text-[#c95b32]">
              dudas frecuentes resueltas
            </span>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#261811]">
              Preguntas Clave Antes de Comprar una Freidora de Aire
            </h2>
            <div className="mt-4 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-3xl border border-[#e6d3c1] bg-white p-5 open:border-[#261811]/40"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-extrabold text-[#261811] list-none">
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f6eadf] text-sm font-black transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#4f3428]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
