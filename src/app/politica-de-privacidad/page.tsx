import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: `Política de Privacidad y tratamiento de datos de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#efb98b] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#261811] sm:text-4xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 text-sm text-[#3d281e]">
            Responsable: {LEGAL_OWNER.name} · {LEGAL_OWNER.address} · {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d3c1] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#3d291f]">
          <h2 className="font-display text-xl font-black text-[#261811]">1. Responsable del Tratamiento</h2>
          <p>
            El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">{LEGAL_OWNER.email}</a>.
          </p>

          <h2 className="font-display text-xl font-black text-[#261811]">2. Datos Recopilados y Finalidad</h2>
          <p>
            Navegar por {SITE_DOMAIN} y usar nuestra calculadora interactiva de capacidad, tiempos y consumo eléctrico no requiere registro ni entrega de datos personales. Únicamente guardamos en el almacenamiento local de tu navegador tu preferencia opcional de tienda Amazon (España o USA/Latam) y un identificador anónimo de sesión cuando utilizas voluntariamente el chat de consultas online para responder tus preguntas sobre freidoras de aire.
          </p>

          <h2 className="font-display text-xl font-black text-[#261811]">3. Publicidad (Google AdSense) y Enlaces de Afiliado (Amazon)</h2>
          <p>
            Este sitio utiliza Google AdSense para mostrar anuncios relevantes y enlaces de afiliados hacia Amazon España y Amazon USA. Proveedores terceros, incluido Google, pueden utilizar cookies para publicar anuncios basados en visitas anteriores a este u otros sitios web. Puedes gestionar tus preferencias de anuncios desde la configuración de tu cuenta de Google o navegador.
          </p>

          <h2 className="font-display text-xl font-black text-[#261811]">4. Derechos del Usuario</h2>
          <p>
            Puedes solicitar acceso, rectificación o eliminación de cualquier consulta enviada a través del chat o correo electrónico escribiendo directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">{LEGAL_OWNER.email}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
