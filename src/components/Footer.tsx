import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#261811]/15 bg-[#261811] text-[#f6eadf]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#efb98b] text-sm font-black text-[#261811]">
                🍟
              </span>
              <span className="font-display text-lg font-black tracking-tight text-white lowercase">
                cuantocabeenmifreidora<span className="text-[#efb98b]">.com</span>
              </span>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-[#e6d3c1]/85">
              Guía especializada en español sobre freidoras de aire y cocina doméstica. Calcula los litros reales que necesita tu familia, tiempos de cocción, consumo en kWh y compara modelos y accesorios reales en Amazon España y USA/Latinoamérica.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#efb98b]">
              Amazon ES (charlielingan-21) · Amazon US/Latam (charlielingan-20)
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#efb98b]">
              Freidoras y Comparativas
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f6eadf]/85">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#efb98b] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#efb98b]">
              Recetas, Limpieza y Herramientas
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f6eadf]/85">
              <li>
                <Link href="/calculadora/" className="font-bold text-white hover:text-[#efb98b]">
                  📏 Calculadora de Litros, Tiempos y Consumo
                </Link>
              </li>
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#efb98b] transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guias/" className="hover:text-[#efb98b] transition-colors">
                  📚 Índice de Guías Publicadas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#efb98b]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#f6eadf]/85">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-[#efb98b] transition-colors">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#efb98b] transition-colors">
                  Propietario Editorial
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="hover:text-[#efb98b] transition-colors">
                  Mapa del Sitio (HTML)
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-[#efb98b] transition-colors">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-[#efb98b] transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-[#efb98b] transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-[#efb98b] transition-colors">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#e6d3c1]/80">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-bold text-[#efb98b] underline decoration-[#efb98b]/50 underline-offset-4 hover:text-white"
            >
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
