import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Aviso Legal y Contacto",
  description: `Datos identificativos del titular y vías de contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#efb98b] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#261811] sm:text-4xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-2 text-sm text-[#3d281e]">
            Información oficial del titular de {SITE_DOMAIN}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d3c1] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#3d291f]">
          <ul className="space-y-2">
            <li><strong>Dominio:</strong> {SITE_DOMAIN}</li>
            <li><strong>Propietario y Responsable Editorial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="underline font-bold text-[#c95b32]">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li><strong>Correo electrónico oficial:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold text-[#c95b32]">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
          <p>
            Para cualquier consulta editorial, corrección técnica, solicitud de privacidad o asunto legal relacionado con los contenidos publicados en {SITE_DOMAIN}, puedes escribir directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">{LEGAL_OWNER.email}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
