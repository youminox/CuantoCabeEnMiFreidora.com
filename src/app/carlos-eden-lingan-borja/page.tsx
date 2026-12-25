import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} — Propietario y Responsable Editorial de ${SITE_DOMAIN}`,
  description: `Página oficial de ${LEGAL_OWNER.name} (Charlie Lingan), fundador, propietario legal y director editorial de ${SITE_DOMAIN}. Transparencia editorial, trayectoria y contacto directo.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function OwnerPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    name: `${LEGAL_OWNER.name} — Propietario Editorial de ${SITE_DOMAIN}`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador y Director Editorial",
      email: `mailto:${LEGAL_OWNER.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="pb-20">
        <header className="border-b border-[#261811]/10 bg-[#efb98b]/65 py-12 sm:py-16">
          <div className="wrap max-w-4xl">
            <span className="inline-flex rounded-full bg-[#261811] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#efb98b]">
              Transparencia Editorial · E-E-A-T Verificado
            </span>
            <h1 className="mt-4 font-display text-3xl font-black leading-tight tracking-tight text-[#261811] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base sm:text-lg font-medium leading-relaxed text-[#3d281e]">
              Propietario legal, fundador y responsable editorial de <strong>{SITE_DOMAIN}</strong>. Domiciliado en {LEGAL_OWNER.address}.
            </p>
          </div>
        </header>

        <div className="wrap max-w-4xl mt-10 space-y-8">
          <section className="ccemf-card rounded-[2rem] border border-[#e6d3c1] bg-white p-7 sm:p-9 shadow-sm">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#261811] sm:text-3xl">
              Por qué creamos {SITE_DOMAIN}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#3d291f]">
              Cuando decides comprar tu primera freidora de aire o renovar la que ya tienes en cocina, casi siempre tropiezas con la misma duda: las cajas anuncian litros teóricos (4L, 5.5L, 6.2L, 9.5L), pero nadie te dice con claridad cuántas raciones reales caben sin apilar los alimentos, si entra un pollo entero de 1.6 kg, qué diámetro exacto de molde de silicona cabe sin cortar el flujo de aire ni cuánto gasta realmente en tu factura eléctrica frente al horno tradicional.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3d291f]">
              Creamos <strong>{SITE_DOMAIN}</strong> con el propósito honesto y práctico de ayudar a familias y lectores de España y Latinoamérica a tomar mejores decisiones de compra y sacar el máximo partido diario a su freidora de aire. Por eso reunimos en un solo lugar una calculadora 3 en 1 de litros, tiempos y consumo kWh, guías verificadas de limpieza y recetas, y comparativas transparentes de modelos reales de Cosori, Ninja, Philips, Cecotec, Xiaomi, Moulinex y accesorios disponibles en Amazon.
            </p>
          </section>

          <section className="ccemf-card rounded-[2rem] border border-[#e6d3c1] bg-white p-7 sm:p-9 shadow-sm">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#261811] sm:text-3xl">
              Trayectoria y respaldo empresarial de Charlie Lingan
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#3d291f]">
              Mi nombre completo es <strong>{LEGAL_OWNER.name}</strong>, aunque en internet y en el ecosistema empresarial muchos lectores y colaboradores me conocen como <strong>Charlie Lingan</strong>. Desde Lima, Perú, impulso proyectos digitales especializados, comercio electrónico y herramientas útiles pensadas para resolver dudas cotidianas con rigor, transparencia y datos verificables.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#e6d3c1] bg-[#fbf4ec] p-5">
                <span className="font-mono text-[11px] font-extrabold uppercase text-[#c95b32]">
                  E-commerce &amp; Marca
                </span>
                <h3 className="mt-1 font-display text-lg font-black text-[#261811]">You Minox</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#593e31]">
                  Proyecto comercial enfocado en productos de cuidado personal, experiencia de compra directa y atención cercana al cliente.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e6d3c1] bg-[#fbf4ec] p-5">
                <span className="font-mono text-[11px] font-extrabold uppercase text-[#4d6b53]">
                  Retail &amp; Producto
                </span>
                <h3 className="mt-1 font-display text-lg font-black text-[#261811]">Venzzio</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#593e31]">
                  Iniciativa de comercio electrónico y curaduría de producto centrada en calidad práctica, logística eficiente y soporte postventa.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e6d3c1] bg-[#fbf4ec] p-5">
                <span className="font-mono text-[11px] font-extrabold uppercase text-[#8e4b2b]">
                  Servicios &amp; Operación
                </span>
                <h3 className="mt-1 font-display text-lg font-black text-[#261811]">Proflimsa</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#593e31]">
                  Respaldo empresarial en soluciones operativas y gestión profesional de servicios que aporta disciplina técnica a cada iniciativa.
                </p>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-[#3d291f]">
              Si quieres conocer más sobre mi trayectoria, proyectos digitales y publicaciones, puedes visitar mi sitio web oficial en{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#c95b32] underline decoration-[#c95b32]/50 underline-offset-4 hover:text-[#261811]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </section>

          <section className="rounded-[2rem] bg-[#261811] p-7 sm:p-9 text-[#fbf4ec] shadow-md">
            <h2 className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
              Contacto directo y compromiso con el lector
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#e6d3c1]/90">
              Si tienes cualquier duda sobre qué capacidad de freidora de aire comprar, necesitas confirmar una medida de molde o deseas escribirme directamente por consultas editoriales o legales sobre {SITE_DOMAIN}, puedes contactarme directamente en mi correo:
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#efb98b] px-6 py-3 text-xs sm:text-sm font-extrabold text-[#261811] hover:bg-white transition-colors"
              >
                ✉️ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-extrabold text-white hover:border-[#efb98b]"
              >
                Ver Metodología Editorial →
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
