const TICKER_ITEMS = [
  "COSORI TURBOBLAZE 6L MOTOR DC",
  "NINJA FOODI DUAL ZONE 9.5L",
  "PHILIPS RAPID AIR SERIE 2000",
  "CECOTEC CECOFRY DUAL 9000",
  "XIAOMI SMART AIR FRYER 6.5L",
  "MOULINEX DUAL EASY FRY & GRILL",
  "NINJA CRISPI CRISTAL SIN PFAS",
  "MOLDES SILICONA 16–22 CM",
  "CONVERSOR HORNO → AIRFRYER",
  "AHORRO ELÉCTRICO EN KWH",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#fbf4ec]">
      <div className="h-8 bg-[#efb98b]" aria-hidden="true" />

      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#261811] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#fbf4ec] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#efb98b]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#261811] sm:text-3xl">
          calcula tus litros, tiempos y kWh en 10 segundos
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#261811]"
          aria-hidden="true"
        >
          <path
            d="M16 4C14 12 18 19 16 27M16 27L10 21M16 27L22 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
