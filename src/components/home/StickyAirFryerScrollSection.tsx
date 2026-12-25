"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    tilt: "juno-tilt-left",
    icon: "📐",
    title: "BASE EN CM² > LITROS",
    doodle: "squiggle",
    text: "Una cesta cuadrada de 5.5L (22 × 22 cm) aprovecha hasta un 22% más superficie útil que una cesta redonda profunda de 6L. Lo que importa para dorar bien es el área en una sola capa.",
  },
  {
    tilt: "juno-tilt-right",
    icon: "🌪️",
    title: "FLUJO 360° SIN APILAR",
    doodle: "zigzag",
    text: "Si llenas el cajón por encima de 2/3, el aire caliente no circula y la comida se cuece al vapor en lugar de crujir. Mejor sobrar 1 litro de margen que hacer dos tandas lentas.",
  },
  {
    tilt: "juno-tilt-left",
    icon: "🧁",
    title: "MOLDE AL MILÍMETRO",
    doodle: "heart",
    text: "Un molde de silicona demasiado grande bloquea las ranuras laterales de aire y deja cruda la base. Deja siempre al menos 1.5 cm libres alrededor del molde dentro de tu cesta.",
  },
  {
    tilt: "juno-tilt-right",
    icon: "🍱",
    title: "DOBLE ZONA REAL",
    doodle: "cross",
    text: "En hogares de 3 a 6 personas, dos cajones independientes con Smart Finish permiten asar salmón a 180 °C mientras doran patatas a 200 °C y terminar ambos calientes al segundo.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#261811" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#261811" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#261811" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#261811" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyAirFryerScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-6);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 10);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="claves-capacidad"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#fbf4ec] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind sticky center visual */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#c95b32]">
            el secreto del crujiente perfecto
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#261811] sm:text-5xl">
            4 Reglas de Capacidad Antes de Comprar
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#efb98b] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(38,24,17,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#261811]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Animated Square Basket Graphic */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="210"
                  height="280"
                  viewBox="0 0 210 280"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(38,24,17,0.22)]"
                >
                  <defs>
                    <linearGradient id="basketCopper" x1="25" y1="20" x2="185" y2="220" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#B8532A" />
                      <stop offset="45%" stopColor="#EFA873" />
                      <stop offset="100%" stopColor="#8E3E1D" />
                    </linearGradient>
                    <linearGradient id="basketDark" x1="25" y1="50" x2="185" y2="230" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#261811" />
                      <stop offset="50%" stopColor="#422B1F" />
                      <stop offset="100%" stopColor="#1B100A" />
                    </linearGradient>
                  </defs>
                  <rect x="22" y="24" width="166" height="170" rx="28" fill="url(#basketDark)" stroke="url(#basketCopper)" strokeWidth="6" />
                  {/* Inner Crisper Plate Perforations */}
                  <rect x="44" y="46" width="122" height="122" rx="18" fill="#170E09" stroke="#EFB98B" strokeWidth="2" strokeDasharray="6 4" />
                  <text x="105" y="96" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="22" fontWeight="900">
                    22 × 22 cm
                  </text>
                  <text x="105" y="122" textAnchor="middle" fill="#EFB98B" fontFamily="monospace" fontSize="12" fontWeight="800">
                    484 cm² ÚTILES
                  </text>
                  <text x="105" y="146" textAnchor="middle" fill="#E6D3C1" fontFamily="monospace" fontSize="10" fontWeight="700">
                    1 CAPA = CRUJIENTE REAL
                  </text>
                  {/* Ergonomic Handle */}
                  <rect x="84" y="186" width="42" height="72" rx="16" fill="url(#basketCopper)" />
                  <rect x="93" y="198" width="24" height="48" rx="9" fill="#261811" />
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#261811]">
                mide en cm², no solo en litros
              </p>
            </div>
          </div>

          {/* Right Alternating Cards */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#efb98b] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(38,24,17,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#261811]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
