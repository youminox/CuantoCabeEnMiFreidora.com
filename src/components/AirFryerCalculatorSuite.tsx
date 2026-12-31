"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonLiveBundle,
  formatFetchedAtEs,
  type AmazonBundleResult,
} from "@/lib/amazon-creators-client";
import { FOOD_TIMES_DB, type CapacityRecommendation } from "@/lib/calculator-data";
import type { CalculatorTabId } from "@/lib/chat-constants";

type FoodFocus = "daily" | "whole-chicken" | "two-dishes" | "baking-pizza" | "snacks";
type SpaceType = "standard" | "narrow";
type CoatingPref = "any" | "window" | "dual-heat" | "pfas-free";

function computeCapacityRecommendation(
  people: number,
  foodFocus: FoodFocus,
  space: SpaceType,
  coating: CoatingPref
): CapacityRecommendation {
  // PFAS-free glass/ceramic special override for 1-3 people
  if (coating === "pfas-free" && people <= 3 && foodFocus !== "two-dishes") {
    return {
      litersLabel: "3.8L – 6.0L (Cristal Borosilicato o Cerámica Sin PFAS)",
      formatLabel: "Recipiente de Vidrio CleanCrisp o Cesta Cerámica",
      internalBasketCm: "20 × 20 cm (vidrio modular 1.4L + 3.8L o cesta 6L cerámica)",
      moldSizeCm: "16 – 19 cm (o cocina directa en su cuenco de borosilicato)",
      friesCapacityG: "450 – 650 g en una tanda",
      chickenMaxKg: "Hasta 1.4 kg (en versión 6L) o piezas/muslos en vidrio",
      wingsOrCroquettes: "10 – 14 unidades sin apilar",
      whyItFits:
        "Para evitar al 100% recubrimientos de PTFE/teflón, el vidrio borosilicato (Ninja CRISPi) o las cestas con recubrimiento cerámico libre de PFAS ofrecen cocción limpia y fácil lavado en lavavajillas.",
      guideSlug: "mejores-freidoras-de-aire-sin-teflon-pfas-cristal-ceramica",
      models: [
        {
          name: "Ninja CRISPi 4-en-1 Cristal Borosilicato (FN101)",
          note: "Recipientes de vidrio templado CleanCrisp 0% PFAS + tapas para guardar",
          queryES: "Ninja CRISPi freidora aire cristal",
          queryUS: "Ninja CRISPi portable glass air fryer",
        },
        {
          name: "Cosori Turbo Tower Pro / Cerámica Sin PFAS",
          note: "Revestimiento cerámico libre de PTFE con gran flujo de aire DC",
          queryES: "Cosori freidora aire ceramica sin teflon",
          queryUS: "Cosori ceramic air fryer PFAS free",
        },
      ],
    };
  }

  // Vertical double stack for narrow countertops with 4+ people or 2 dishes
  if (space === "narrow" && (people >= 4 || foodFocus === "two-dishes")) {
    return {
      litersLabel: "9.5L – 10.8L Doble Cesta Vertical Apilada",
      formatLabel: "Torre Vertical 2 Cajones + 4 Niveles con Rejillas",
      internalBasketCm: "2 cajones apilados de ~21 × 19 cm (solo 28 cm de ancho en encimera)",
      moldSizeCm: "Moldes cuadrados/rectangulares de 18–19 cm por cajón",
      friesCapacityG: "1,100 – 1,300 g (repartidos en los dos cajones)",
      chickenMaxKg: "1 pollo de 1.5 kg abajo + guarnición arriba simultáneamente",
      wingsOrCroquettes: "22 – 26 piezas usando rejillas de doble altura",
      whyItFits:
        "Al tener encimera estrecha pero necesitar capacidad familiar o cocinar dos platos a la vez, el formato vertical apilado ahorra hasta un 30% de ancho manteniendo 2 zonas independientes.",
      guideSlug: "ninja-double-stack-xl-9-5l-sl400eu-analisis",
      models: [
        {
          name: "Ninja Double Stack XL 9.5L (SL400EU)",
          note: "Solo 28 cm de ancho, 2 cajones apilados + 2 rejillas para 4 niveles",
          queryES: "Ninja Double Stack XL 9.5L SL400EU",
          queryUS: "Ninja DoubleStack XL 2-Basket Air Fryer",
        },
        {
          name: "Cosori Turbo Tower Pro 10.8L Vertical",
          note: "Doble cesta vertical con motor DC, recubrimiento cerámico y gran capacidad",
          queryES: "Cosori Turbo Tower 10.8L",
          queryUS: "Cosori Turbo Tower dual basket air fryer",
        },
      ],
    };
  }

  // Dual zone / FlexDrawer for 4+ people or two simultaneous dishes
  if (people >= 5 || foodFocus === "two-dishes") {
    return {
      litersLabel: "8.5L – 10.4L (Doble Cesta o MegaZone Divisible)",
      formatLabel: foodFocus === "whole-chicken" ? "Cesta Divisible MegaZone (10L)" : "Doble Cesta Independiente (Smart Finish)",
      internalBasketCm: "2 zonas de 21 × 16 cm ó 1 mega-cajón de 33 × 22 cm sin divisor",
      moldSizeCm: "2 moldes rectangulares de 20 × 13 cm (estándar Ninja Dual / TwinFry)",
      friesCapacityG: "1,200 – 1,500 g en 1 tanda (hasta 6 raciones)",
      chickenMaxKg: "Pollo de hasta 2.2 kg entero (en FlexDrawer/TwinFry sin divisor)",
      wingsOrCroquettes: "24 – 30 unidades sin amontonar",
      whyItFits:
        "Con este volumen de comensales o al querer preparar plato principal y guarnición al mismo tiempo, una monocesta se queda corta y obliga a cocinar en dos tandas frías. Una Dual Zone o divisible de 9–10L resuelve todo a la vez.",
      guideSlug: "mejores-freidoras-de-aire-doble-cesta",
      models: [
        {
          name: "Ninja Foodi MAX Dual Zone 9.5L (AF400EU / DZ401)",
          note: "Referencia absoluta en doble cesta con sincronización Smart Finish",
          queryES: "Ninja Foodi MAX Dual Zone 9.5L AF400EU",
          queryUS: "Ninja DZ401 Foodi 10 Quart DualZone Air Fryer",
        },
        {
          name: "Cosori Dual Blaze TwinFry 10L (CAF-TF101S)",
          note: "Cesta gigante de 10L divisible con 4 resistencias (superior e inferior)",
          queryES: "Cosori Dual Blaze TwinFry 10L",
          queryUS: "Cosori TwinFry 10L dual zone air fryer",
        },
        {
          name: "Cecotec Cecofry Dual 9000 (9L · 2850W)",
          note: "Mejor relación litros-precio con pared divisoria móvil extraíble",
          queryES: "Cecotec Cecofry Dual 9000",
          queryUS: "Ninja Foodi FlexDrawer Air Fryer",
        },
      ],
    };
  }

  // Compact 1-2 people with light cooking
  if (people <= 2 && foodFocus !== "whole-chicken" && foodFocus !== "baking-pizza") {
    return {
      litersLabel: "3.5L – 4.7L (Compacta Eficiente)",
      formatLabel: "Monocesta Cuadrada Compacta",
      internalBasketCm: "18.5 × 18.5 cm a 20 × 20 cm",
      moldSizeCm: "16 – 18 cm (cuadrado o redondo)",
      friesCapacityG: "350 – 500 g (2 raciones generosas)",
      chickenMaxKg: "4 muslos o 2–3 pechugas (pollo entero pequeño hasta 1.1 kg)",
      wingsOrCroquettes: "8 – 12 unidades en una capa",
      whyItFits:
        "Para 1 o 2 personas sin necesidad de asar pollos grandes ni pizzas familiares, un formato de 3.8L a 4.7L calienta más rápido, consume menos vatios y ocupa lo mínimo en la encimera.",
      guideSlug: "mejores-freidoras-de-aire-pequenas-1-2-personas",
      models: [
        {
          name: "Cosori Pro LE 4.7L (CAF-L501)",
          note: "Hasta 230 °C, silenciosa y panel superior en cristal templado",
          queryES: "Cosori 4.7L Pro LE CAF-L501",
          queryUS: "Cosori Pro LE 5-Qt Air Fryer CAF-L501",
        },
        {
          name: "Ninja Air Fryer PRO 4.7L (AF140EU / AF141)",
          note: "Compacta de alta velocidad Max Crisp para congelados súper crujientes",
          queryES: "Ninja Air Fryer PRO 4.7L AF140EU",
          queryUS: "Ninja AF141 Air Fryer Pro 4-in-1 5 QT",
        },
        {
          name: "Xiaomi Smart Air Fryer Pro 4L con Ventana",
          note: "Ventana transparente térmica, OLED y fermentación desde 40 °C",
          queryES: "Xiaomi Smart Air Fryer Pro 4L",
          queryUS: "Instant Vortex Mini 2QT 4QT Air Fryer",
        },
      ],
    };
  }

  // Sweet spot 2-4 people: 5.5L - 6.5L square basket
  return {
    litersLabel: "5.5L – 6.5L (Estándar Familiar Cuadrada)",
    formatLabel:
      coating === "dual-heat"
        ? "Monocesta Cuadrada con Doble Resistencia"
        : coating === "window"
          ? "Monocesta Cuadrada con Ventana y Luz"
          : "Monocesta Cuadrada de Alto Flujo (Motor DC / Rapid Air)",
    internalBasketCm: "21.5 × 21.5 cm a 23 × 23 cm (altura útil 10–11 cm)",
    moldSizeCm: "20 × 20 cm cuadrado o 18–20 cm redondo (deja 1.5 cm para el aire)",
    friesCapacityG: "650 – 850 g en 1 sola tanda (3–4 raciones)",
    chickenMaxKg: "1 pollo entero de 1.5 a 1.8 kg sin rozar la resistencia",
    wingsOrCroquettes: "12 – 16 piezas bien separadas y crujientes",
    whyItFits:
      "Es la capacidad más equilibrada y vendida del mercado: permite asar un pollo entero, hornear bizcochos/tartas en molde de 18–20 cm y preparar 3–4 raciones en una sola tanda sin ocupar el espacio de una doble cesta.",
    guideSlug: "mejores-freidoras-de-aire-calidad-precio",
    models: [
      {
        name: "Cosori TurboBlaze 6L (CAF-DC601)",
        note: "Motor DC de 5 velocidades, cocina hasta un 46% más rápido y muy silenciosa",
        queryES: "Cosori TurboBlaze 6L CAF-DC601",
        queryUS: "Cosori TurboBlaze 6 Quart Air Fryer CAF-DC601",
      },
      {
        name: "Philips Airfryer Serie 2000 6.2L con Ventana (NA230/00)",
        note: "Tecnología Rapid Air Starfish + ventana panorámica para vigilar sin abrir",
        queryES: "Philips Airfryer Serie 2000 6.2L NA230",
        queryUS: "Philips 2000 Series Airfryer 6.2L",
      },
      {
        name: "Cosori Dual Blaze 6.4L (Doble Resistencia 360 ThermoIQ)",
        note: "Calor arriba y abajo simultáneo: no requiere precalentar ni dar la vuelta",
        queryES: "Cosori Dual Blaze 6.4L",
        queryUS: "Cosori Dual Blaze 6.8 Quart Air Fryer",
      },
    ],
  };
}

export default function AirFryerCalculatorSuite({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [activeTab, setActiveTab] = useState<CalculatorTabId>("capacity");

  // Tab 1: Capacity State
  const [people, setPeople] = useState<number>(3);
  const [foodFocus, setFoodFocus] = useState<FoodFocus>("daily");
  const [space, setSpace] = useState<SpaceType>("standard");
  const [coating, setCoating] = useState<CoatingPref>("any");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveBundle, setLiveBundle] = useState<AmazonBundleResult | null>(null);

  // Tab 2: Times & Oven Converter State
  const [foodSearch, setFoodSearch] = useState("");
  const [foodCategory, setFoodCategory] = useState<string>("Todas");
  const [ovenTemp, setOvenTemp] = useState<number>(200);
  const [ovenMinutes, setOvenMinutes] = useState<number>(30);

  // Tab 3: Electricity Consumption State
  const [watts, setWatts] = useState<number>(1725);
  const [minutesPerUse, setMinutesPerUse] = useState<number>(20);
  const [usesPerWeek, setUsesPerWeek] = useState<number>(6);
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const [kwhRate, setKwhRate] = useState<number>(0.18);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    const onSelect = (ev: Event) => {
      const custom = ev as CustomEvent<{ tab?: CalculatorTabId }>;
      if (custom?.detail?.tab) setActiveTab(custom.detail.tab);
    };
    window.addEventListener("ccemf-region-change", onRegion);
    window.addEventListener("ccemf-select-calculator", onSelect);
    return () => {
      window.removeEventListener("ccemf-region-change", onRegion);
      window.removeEventListener("ccemf-select-calculator", onSelect);
    };
  }, []);

  const rec = useMemo(
    () => computeCapacityRecommendation(people, foodFocus, space, coating),
    [people, foodFocus, space, coating]
  );

  const recQueriesKey = useMemo(
    () => rec.models.map((m) => m.queryES).join("||"),
    [rec]
  );

  useEffect(() => {
    let cancelled = false;
    if (region !== "ES") {
      setLiveBundle(null);
      return;
    }
    fetchAmazonLiveBundle({
      country: "ES",
      searchQueries: rec.models.map((m) => m.queryES),
    }).then((res) => {
      if (!cancelled) setLiveBundle(res);
    });
    return () => {
      cancelled = true;
    };
  }, [region, recQueriesKey, rec]);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const filteredFoods = useMemo(() => {
    const q = foodSearch.trim().toLowerCase();
    return FOOD_TIMES_DB.filter((item) => {
      if (foodCategory !== "Todas" && item.category !== foodCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tip.toLowerCase().includes(q)
      );
    });
  }, [foodSearch, foodCategory]);

  // Oven to Air Fryer exact math (-20°C capped 120..205°C, -25% time)
  const convertedTemp = Math.max(120, Math.min(205, ovenTemp - 20));
  const convertedMins = Math.max(4, Math.round(ovenMinutes * 0.75));
  const flipCheckMin = Math.max(3, Math.round(convertedMins * 0.55));

  // Energy calculations (Real duty cycle ~72% thermostat cycling after initial heat-up)
  const effectiveHours = (minutesPerUse / 60) * 0.78;
  const kwhPerUse = (watts / 1000) * effectiveHours;
  const costPerUse = kwhPerUse * kwhRate;
  const monthlyKwh = kwhPerUse * usesPerWeek * 4.33;
  const monthlyCost = monthlyKwh * kwhRate;
  const yearlyCost = monthlyCost * 12;

  // Comparison vs 2500W conventional electric oven (12 min preheat + 30% longer cook time at 82% duty cycle)
  const ovenHours = ((12 + minutesPerUse * 1.3) / 60) * 0.82;
  const ovenKwhPerUse = 2.5 * ovenHours;
  const ovenYearlyCost = ovenKwhPerUse * usesPerWeek * 52 * kwhRate;
  const yearlySavings = Math.max(0, ovenYearlyCost - yearlyCost);
  const savingsPct = ovenKwhPerUse > 0 ? Math.round(((ovenKwhPerUse - kwhPerUse) / ovenKwhPerUse) * 100) : 0;
  const sym = currency === "EUR" ? "€" : "$";

  return (
    <section id="calculadora-freidora" className="scroll-mt-20 py-10 sm:py-16">
      <div className="wrap">
        <div className="rounded-[2.5rem] border border-[#e6d3c1] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-25px_rgba(38,24,17,0.16)]">
          {/* Header + 3 Mode Switcher Pills */}
          <div className="flex flex-col gap-5 border-b border-[#f0e1d3] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-script-note text-2xl font-bold text-[#c95b32]">
                herramienta interactiva 3 en 1
              </span>
              <h2 className="mt-1 font-display text-2xl font-black tracking-tight text-[#261811] sm:text-4xl">
                Calculadora de Capacidad, Tiempos y Consumo
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 rounded-2xl bg-[#fbf4ec] p-1.5 border border-[#e6d3c1]">
              <button
                type="button"
                onClick={() => setActiveTab("capacity")}
                className={`rounded-xl px-4 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  activeTab === "capacity"
                    ? "bg-[#261811] text-[#fbf4ec] shadow-xs"
                    : "text-[#593e31] hover:text-[#261811]"
                }`}
              >
                📏 1. ¿Cuántos Litros Necesito?
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("times")}
                className={`rounded-xl px-4 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  activeTab === "times"
                    ? "bg-[#261811] text-[#fbf4ec] shadow-xs"
                    : "text-[#593e31] hover:text-[#261811]"
                }`}
              >
                ⏱️ 2. Tiempos y Conversor Horno
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("energy")}
                className={`rounded-xl px-4 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  activeTab === "energy"
                    ? "bg-[#261811] text-[#fbf4ec] shadow-xs"
                    : "text-[#593e31] hover:text-[#261811]"
                }`}
              >
                ⚡ 3. Consumo Eléctrico (kWh)
              </button>
            </div>
          </div>

          {/* TAB 1: CAPACITY & PORTIONS CALCULATOR */}
          {activeTab === "capacity" && (
            <div className="mt-7 grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <label className="block font-display text-sm font-black text-[#261811]">
                    1. ¿Para cuántas personas cocinas habitualmente?
                  </label>
                  <div className="mt-2.5 grid grid-cols-6 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setPeople(n)}
                        className={`rounded-2xl border py-2.5 font-display text-sm font-black transition-all cursor-pointer ${
                          people === n
                            ? "border-[#261811] bg-[#261811] text-[#fbf4ec]"
                            : "border-[#e6d3c1] bg-[#fbf4ec] text-[#261811] hover:border-[#c95b32]"
                        }`}
                      >
                        {n === 6 ? "6+" : n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-display text-sm font-black text-[#261811]">
                    2. ¿Qué plato o uso te importa más que quepa bien?
                  </label>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {[
                      { id: "daily", label: "🍽️ Diario (patatas, pechugas, verduras)" },
                      { id: "whole-chicken", label: "🍗 Pollo entero asado (1.5–2 kg)" },
                      { id: "two-dishes", label: "🍱 2 platos distintos a la vez" },
                      { id: "baking-pizza", label: "🍕 Pizzas, bizcochos y tartas en molde" },
                      { id: "snacks", label: "🥟 Croquetas, alitas y congelados" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFoodFocus(opt.id as FoodFocus)}
                        className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all cursor-pointer ${
                          foodFocus === opt.id
                            ? "border-[#261811] bg-[#efb98b]/45 text-[#261811]"
                            : "border-[#e6d3c1] bg-white text-[#593e31] hover:border-[#c95b32]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-display text-sm font-black text-[#261811]">
                      3. Espacio en tu encimera
                    </label>
                    <div className="mt-2 flex flex-col gap-2">
                      {[
                        { id: "standard", label: "Estándar (35–42 cm ancho)" },
                        { id: "narrow", label: "Estrecha (formato vertical)" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSpace(opt.id as SpaceType)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-bold cursor-pointer ${
                            space === opt.id
                              ? "border-[#261811] bg-[#261811] text-[#fbf4ec]"
                              : "border-[#e6d3c1] bg-[#fbf4ec] text-[#593e31]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-display text-sm font-black text-[#261811]">
                      4. Preferencia clave
                    </label>
                    <div className="mt-2 flex flex-col gap-2">
                      {[
                        { id: "any", label: "Máxima calidad-precio" },
                        { id: "window", label: "Con ventana y luz" },
                        { id: "dual-heat", label: "Doble resistencia (sin girar)" },
                        { id: "pfas-free", label: "Sin teflón (cristal/cerámica)" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCoating(opt.id as CoatingPref)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-bold cursor-pointer ${
                            coating === opt.id
                              ? "border-[#261811] bg-[#261811] text-[#fbf4ec]"
                              : "border-[#e6d3c1] bg-[#fbf4ec] text-[#593e31]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Result Dashboard */}
              <div className="lg:col-span-7">
                <div className="rounded-[2rem] border-2 border-[#261811] bg-[#fbf4ec] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#261811] px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#efb98b]">
                      Resultado para {people === 6 ? "6+ personas" : `${people} ${people === 1 ? "persona" : "personas"}`}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#4d6b53]">
                      ✓ Sin apilar alimentos
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-black text-[#261811] sm:text-3xl">
                    {rec.litersLabel}
                  </h3>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-wide text-[#c95b32]">
                    Formato ideal: {rec.formatLabel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3d281e]">
                    {rec.whyItFits}
                  </p>

                  {/* Real Fit Grid */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">
                        Medida interior de cesta
                      </span>
                      <span className="text-xs font-black text-[#261811]">{rec.internalBasketCm}</span>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">
                        Molde de silicona / papel compatible
                      </span>
                      <span className="text-xs font-black text-[#261811]">{rec.moldSizeCm}</span>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">
                        Patatas fritas por tanda
                      </span>
                      <span className="text-xs font-black text-[#261811]">{rec.friesCapacityG}</span>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">
                        Pollo entero / Alitas-Croquetas
                      </span>
                      <span className="text-xs font-black text-[#261811]">
                        {rec.chickenMaxKg} · {rec.wingsOrCroquettes}
                      </span>
                    </div>
                  </div>

                  {/* Recommended Amazon Models */}
                  <div className="mt-5 space-y-2.5 border-t border-[#e6d3c1] pt-5">
                    <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#593e31]">
                      Modelos reales que cumplen esta capacidad en Amazon:
                    </p>
                    {rec.models.map((m) => {
                      const isLiveES = region === "ES" && Boolean(liveBundle?.live);
                      const liveItem = isLiveES
                        ? liveBundle?.searches[m.queryES]?.[0] || null
                        : null;
                      const thumb = liveItem?.image_medium_url || liveItem?.image_large_url || null;
                      const showLivePrice = Boolean(
                        isLiveES && liveItem?.price_display && !liveItem.is_out_of_stock
                      );

                      return (
                        <div
                          key={m.name}
                          className="flex flex-col gap-3 rounded-2xl border border-[#e6d3c1] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {thumb && (
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e6d3c1] bg-white p-1">
                                <img
                                  src={thumb}
                                  alt={m.name}
                                  loading="lazy"
                                  className="max-h-full max-w-full object-contain"
                                />
                              </span>
                            )}
                            <div className="min-w-0">
                              <p className="font-display text-sm font-black text-[#261811]">{m.name}</p>
                              <p className="text-xs text-[#593e31]">{m.note}</p>
                              {showLivePrice && liveItem && (
                                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                  <span className="font-mono text-xs font-extrabold text-[#261811]">
                                    {liveItem.price_display}
                                  </span>
                                  {liveItem.list_price_display &&
                                    liveItem.list_price_display !== liveItem.price_display && (
                                      <span className="font-mono text-[10px] text-[#7b5d4d] line-through">
                                        {liveItem.list_price_display}
                                      </span>
                                    )}
                                  {typeof liveItem.savings_percentage === "number" &&
                                    liveItem.savings_percentage > 0 && (
                                      <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                        -{liveItem.savings_percentage}%
                                      </span>
                                    )}
                                  {liveItem.in_stock && (
                                    <span className="text-[10px] font-bold text-emerald-700">
                                      ✓ En stock
                                    </span>
                                  )}
                                </div>
                              )}
                              {isLiveES && liveItem?.is_out_of_stock && (
                                <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                                  Temporalmente sin stock
                                </span>
                              )}
                            </div>
                          </div>
                          <AmazonButton
                            queryES={m.queryES}
                            queryUS={m.queryUS}
                            liveUrl={isLiveES ? liveItem?.detail_page_url || null : null}
                            regionOverride={region}
                            compact
                          />
                        </div>
                      );
                    })}
                    {region === "ES" &&
                      liveBundle?.live &&
                      (() => {
                        const firstWithDate = rec.models
                          .map((m) => liveBundle.searches[m.queryES]?.[0])
                          .find((it) => it?.price_display && !it.is_out_of_stock && it.fetched_at);
                        const label = formatFetchedAtEs(firstWithDate?.fetched_at);
                        return label ? (
                          <p className="text-[10px] text-[#7b5d4d]">
                            * Precios Amazon.es actualizados el {label} (sujetos a cambios).
                          </p>
                        ) : null;
                      })()}
                  </div>

                  {publishedSet.has(rec.guideSlug) && (
                    <div className="mt-4">
                      <Link
                        href={`/${rec.guideSlug}/`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#c95b32] hover:text-[#261811] underline"
                      >
                        Leer comparativa completa de esta categoría →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COOKING TIMES & OVEN-TO-AIRFRYER CONVERTER */}
          {activeTab === "times" && (
            <div className="mt-7 space-y-8">
              {/* Live Oven-to-Air-Fryer Converter */}
              <div className="rounded-[2rem] border-2 border-[#261811] bg-[#fbf4ec] p-6">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <span className="rounded-full bg-[#261811] px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#efb98b]">
                      Conversor Horno Tradicional → Freidora de Aire
                    </span>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-extrabold text-[#261811]">
                          Temperatura receta de horno: <span className="text-[#c95b32]">{ovenTemp} °C</span>
                        </label>
                        <input
                          type="range"
                          min={140}
                          max={230}
                          step={5}
                          value={ovenTemp}
                          onChange={(e) => setOvenTemp(Number(e.target.value))}
                          className="mt-2 w-full accent-[#c95b32]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold text-[#261811]">
                          Tiempo receta de horno: <span className="text-[#c95b32]">{ovenMinutes} min</span>
                        </label>
                        <input
                          type="range"
                          min={8}
                          max={90}
                          step={2}
                          value={ovenMinutes}
                          onChange={(e) => setOvenMinutes(Number(e.target.value))}
                          className="mt-2 w-full accent-[#c95b32]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">Grados</span>
                      <span className="font-display text-2xl font-black text-[#c95b32]">{convertedTemp}°C</span>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">Tiempo</span>
                      <span className="font-display text-2xl font-black text-[#261811]">{convertedMins}m</span>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">Girar / Ver</span>
                      <span className="font-display text-2xl font-black text-[#4d6b53]">Min {flipCheckMin}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Searchable 48-Food Reference Table */}
              <div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <input
                    type="text"
                    value={foodSearch}
                    onChange={(e) => setFoodSearch(e.target.value)}
                    placeholder="Buscar alimento (ej: pollo, patatas, croquetas, salmón, arepas, tarta)..."
                    className="w-full sm:max-w-md rounded-full border border-[#e6d3c1] bg-[#fbf4ec] px-4 py-2.5 text-xs font-semibold text-[#261811] outline-none focus:border-[#261811]"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {["Todas", "Carnes y Aves", "Patatas y Tubérculos", "Pescados y Mariscos", "Verduras y Huevos", "Masas, Snacks y Postres"].map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFoodCategory(cat)}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-bold cursor-pointer ${
                            foodCategory === cat
                              ? "bg-[#261811] text-[#fbf4ec]"
                              : "bg-[#fbf4ec] text-[#593e31] hover:bg-[#efb98b]/40"
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-4 ccemf-table-wrap max-h-[420px] overflow-y-auto">
                  <table className="ccemf-table">
                    <thead>
                      <tr>
                        <th>Alimento</th>
                        <th>Temp</th>
                        <th>Tiempo</th>
                        <th>Girar / Agitar</th>
                        <th>Cabe en 5.5–6L</th>
                        <th>Truco clave</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredFoods.map((f) => (
                        <tr key={f.name}>
                          <td className="font-bold text-[#261811]">
                            {f.name}
                            <span className="block font-mono text-[10px] text-[#7b5d4d]">
                              {f.preheat ? "Precalentar 3 min" : "Sin precalentar"}
                            </span>
                          </td>
                          <td className="font-mono font-bold text-[#c95b32]">{f.tempC}°C</td>
                          <td className="font-mono font-bold">{f.minutes}</td>
                          <td className="text-xs">{f.flipMinute}</td>
                          <td className="text-xs font-semibold text-[#4d6b53]">{f.batchFit55L}</td>
                          <td className="text-xs text-[#593e31]">{f.tip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ELECTRICITY CONSUMPTION & SAVINGS VS OVEN */}
          {activeTab === "energy" && (
            <div className="mt-7 grid gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <div>
                  <label className="block text-xs font-extrabold text-[#261811]">
                    Potencia de tu freidora de aire: <span className="text-[#c95b32]">{watts} W</span>
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      { label: "Compacta 2–4L (1200W)", w: 1200 },
                      { label: "Estándar 5.5–6L (1725W)", w: 1725 },
                      { label: "Doble Cesta 9.5L (2470W)", w: 2470 },
                      { label: "XXL 10L (2800W)", w: 2800 },
                    ].map((p) => (
                      <button
                        key={p.w}
                        type="button"
                        onClick={() => setWatts(p.w)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer ${
                          watts === p.w
                            ? "bg-[#261811] text-[#fbf4ec]"
                            : "bg-[#fbf4ec] text-[#593e31] border border-[#e6d3c1]"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="range"
                    min={900}
                    max={2900}
                    step={25}
                    value={watts}
                    onChange={(e) => setWatts(Number(e.target.value))}
                    className="mt-3 w-full accent-[#c95b32]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-extrabold text-[#261811]">
                      Minutos por uso: <span className="text-[#c95b32]">{minutesPerUse} min</span>
                    </label>
                    <input
                      type="range"
                      min={5}
                      max={60}
                      step={5}
                      value={minutesPerUse}
                      onChange={(e) => setMinutesPerUse(Number(e.target.value))}
                      className="mt-2 w-full accent-[#c95b32]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#261811]">
                      Usos por semana: <span className="text-[#c95b32]">{usesPerWeek} veces</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={21}
                      step={1}
                      value={usesPerWeek}
                      onChange={(e) => setUsesPerWeek(Number(e.target.value))}
                      className="mt-2 w-full accent-[#c95b32]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-extrabold text-[#261811]">Moneda</label>
                    <div className="mt-2 flex gap-2">
                      {(["EUR", "USD"] as const).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => {
                            setCurrency(c);
                            setKwhRate(c === "EUR" ? 0.18 : 0.16);
                          }}
                          className={`flex-1 rounded-xl border py-2 text-xs font-extrabold cursor-pointer ${
                            currency === c
                              ? "border-[#261811] bg-[#261811] text-[#fbf4ec]"
                              : "border-[#e6d3c1] bg-[#fbf4ec] text-[#593e31]"
                          }`}
                        >
                          {c === "EUR" ? "€ España" : "$ USA / Latam"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#261811]">
                      Precio electricidad ({sym}/kWh)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.05"
                      max="1.00"
                      value={kwhRate}
                      onChange={(e) => setKwhRate(Math.max(0.01, Number(e.target.value) || 0.18))}
                      className="mt-2 w-full rounded-xl border border-[#e6d3c1] bg-[#fbf4ec] px-3 py-2 font-mono text-xs font-bold text-[#261811]"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[2rem] border-2 border-[#261811] bg-[#fbf4ec] p-6">
                  <span className="rounded-full bg-[#4d6b53] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
                    Ahorro estimado: {savingsPct}% frente a horno eléctrico
                  </span>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white p-4 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">Coste por cocinado</span>
                      <span className="font-display text-2xl font-black text-[#261811]">
                        {sym}{costPerUse.toFixed(2)}
                      </span>
                      <span className="block font-mono text-[10px] text-[#593e31]">
                        {kwhPerUse.toFixed(2)} kWh reales
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white p-4 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">Gasto mensual</span>
                      <span className="font-display text-2xl font-black text-[#c95b32]">
                        {sym}{monthlyCost.toFixed(2)}
                      </span>
                      <span className="block font-mono text-[10px] text-[#593e31]">
                        {monthlyKwh.toFixed(1)} kWh / mes
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white p-4 border border-[#e6d3c1]">
                      <span className="block font-mono text-[10px] uppercase text-[#7b5d4d]">Gasto anual Airfryer</span>
                      <span className="font-display text-2xl font-black text-[#261811]">
                        {sym}{yearlyCost.toFixed(1)}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#261811] p-4 text-[#fbf4ec]">
                      <span className="block font-mono text-[10px] uppercase text-[#efb98b]">Ahorro anual vs horno</span>
                      <span className="font-display text-2xl font-black text-white">
                        {sym}{yearlySavings.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#593e31]">
                    Cálculo basado en termostato con ciclo de trabajo real (~78% de potencia nominal tras los primeros minutos) comparado frente a un horno convencional de 2500 W que requiere 12 minutos de precalentamiento y un 30% más de tiempo de cocción.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
