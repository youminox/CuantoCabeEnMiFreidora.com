import Link from "next/link";

const LINEUP = [
  {
    id: "compactas",
    scriptLabel: "1 a 2 Personas",
    badge: "900W–1500W · Molde 15–18 cm",
    title: "Compactas 2L a 4.7L",
    desc: "Cosori Mini 2L, Cosori Pro LE 4.7L, Xiaomi Pro 4L y Ninja PRO 4.7L: ocupan poco espacio en encimera y cocinan raciones rápidas.",
    href: "/categoria/freidoras-por-capacidad-litros/",
    bg: "bg-[#f4d78b]",
    scale: "lg:scale-95",
    code: "2L – 4.7L",
  },
  {
    id: "estandar",
    scriptLabel: "El estándar familiar",
    badge: "1700W–2000W · Pollo 1.6 kg · Molde 20 cm",
    title: "Monocesta Cuadrada 5.5L–6.5L",
    desc: "Cosori TurboBlaze 6L, Dual Blaze 6.4L, Philips Serie 2000 6.2L, Xiaomi 6.5L y Cecofry 6000: el equilibrio perfecto para 2 a 4 personas.",
    href: "/categoria/analisis-marcas-modelos/",
    bg: "bg-[#efb98b]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "5.5L – 6.5L",
  },
  {
    id: "doble",
    scriptLabel: "Familias & Batch Cooking",
    badge: "2400W–2850W · Smart Finish · 2 Platos",
    title: "Doble Cesta, Vertical y XXL (8L–12L)",
    desc: "Ninja Foodi Dual Zone 9.5L, Double Stack XL, FlexDrawer 10.4L, Cosori TwinFry 10L, Cecofry Dual 9000 y Moulinex Dual 8.3L.",
    href: "/categoria/freidoras-doble-cesta-hornos/",
    bg: "bg-[#e7a593]",
    scale: "lg:scale-95",
    code: "8L – 12L",
  },
];

export default function CapacityLineupShowcase() {
  return (
    <section
      id="formatos-freidoras"
      className="relative overflow-hidden bg-[#fbf4ec] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#efb98b]/50 font-mono text-xs font-black text-[#261811]/45 blur-[1px] lg:flex"
      >
        200°C
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#f4d78b]/50 font-mono text-xs font-black text-[#261811]/45 blur-[1px] lg:flex"
      >
        9.5L
      </div>

      <div className="wrap relative z-10">
        <div className="mx-auto max-w-3xl text-center reveal">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#261811] sm:text-6xl">
            Capacidad real, justo como cocina tu hogar.
            <span className="mt-1 block text-[#c95b32]">
              ¿Qué formato encaja en tu cocina?
            </span>
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {LINEUP.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="mb-3 flex flex-col items-center">
                <span className="font-script-note text-2xl font-bold text-[#261811]">
                  {item.scriptLabel}
                </span>
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="text-[#261811]"
                  aria-hidden="true"
                >
                  <path
                    d={
                      idx === 0
                        ? "M6 2C12 10 18 16 24 22M24 22L16 21M24 22L23 14"
                        : idx === 2
                          ? "M30 2C24 10 18 16 12 22M12 22L20 21M12 22L13 14"
                          : "M18 2V22M18 22L12 16M18 22L24 16"
                    }
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href={item.href}
                className={`ccemf-card group flex h-full w-full flex-col justify-between rounded-[2.25rem] ${item.bg} p-7 text-left shadow-md ${item.scale}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/80 px-3 py-1 font-mono text-[11px] font-black text-[#261811]">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#261811]/75 text-right">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-black tracking-tight text-[#261811] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#3d281e]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#261811]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#261811] text-[#fbf4ec] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  <span>Explorar comparativas</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
