import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Aviso de Afiliados de Amazon",
  description: `Información oficial sobre la participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon USA/Latinoamérica.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#efb98b] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#261811] sm:text-4xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-2 text-sm text-[#3d281e]">
            Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.address} · {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d3c1] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#3d291f]">
          <p>
            <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            {SITE_DOMAIN}, propiedad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.address}, contacto <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">{LEGAL_OWNER.email}</a>), participa en los programas de afiliados de Amazon EU (Amazon España, identificador <code>charlielingan-21</code>) y Amazon Services LLC Associates Program (Amazon Estados Unidos y envíos a Latinoamérica, identificador <code>charlielingan-20</code>).
          </p>
          <p>
            Cuando haces clic en un enlace comercial hacia Amazon marcado con <code>rel=&quot;nofollow sponsored&quot;</code> y realizas una compra válida, Amazon puede abonarnos una pequeña comisión sin que el precio final del producto aumente ni un céntimo para ti.
          </p>
          <p>
            Los precios, disponibilidad y características mostrados en nuestras comparativas son orientativos y pueden variar en tiempo real en la tienda oficial de Amazon. Todas las recomendaciones editoriales se elaboran con criterios independientes descritos en nuestra{" "}
            <Link href="/sobre-nosotros/" className="underline font-bold text-[#c95b32]">
              Metodología Editorial
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
