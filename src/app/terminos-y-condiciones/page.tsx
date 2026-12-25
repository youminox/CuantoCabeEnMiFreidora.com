import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Términos y Condiciones de Uso",
  description: `Términos y condiciones de acceso y uso de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#efb98b] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#261811] sm:text-4xl">
            Términos y Condiciones
          </h1>
          <p className="mt-2 text-sm text-[#3d281e]">
            Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.address} · {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d3c1] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#3d291f]">
          <h2 className="font-display text-xl font-black text-[#261811]">1. Objeto y Titularidad</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong>, propiedad de <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}, correo <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">{LEGAL_OWNER.email}</a>), atribuye la condición de usuario e implica la aceptación de estos términos.
          </p>

          <h2 className="font-display text-xl font-black text-[#261811]">2. Carácter Informativo de las Herramientas y Guías</h2>
          <p>
            Las calculadoras de capacidad en litros, tiempos de cocción, temperaturas orientativas y consumo eléctrico (kWh), así como las guías de limpieza y recetas publicadas en {SITE_DOMAIN}, tienen carácter informativo y orientativo. Sigue siempre las instrucciones de seguridad del manual oficial de tu electrodoméstico y comprueba la temperatura interna segura de carnes, aves y pescados antes de consumirlos.
          </p>

          <h2 className="font-display text-xl font-black text-[#261811]">3. Propiedad Intelectual y Enlaces Externos</h2>
          <p>
            Todos los textos, herramientas interactivas, código y diseño de {SITE_DOMAIN} están protegidos por derechos de propiedad intelectual. Las marcas comerciales citadas (Cosori, Ninja, Philips, Cecotec, Xiaomi, Moulinex, Tefal, Instant, Amazon, entre otras) pertenecen a sus respectivos propietarios. No asumimos responsabilidad sobre precios, stock o condiciones de venta de tiendas terceras enlazadas.
          </p>
        </div>
      </div>
    </section>
  );
}
