export const SITE_DOMAIN = "CuantoCabeEnMiFreidora.com";
export const SITE_NAME = "Cuánto Cabe en Mi Freidora";
export const SITE_URL = "https://cuantocabeenmifreidora.com";
export const SITE_TAGLINE =
  "Calculadora de Capacidad en Litros, Tiempos, Consumo y Comparativas de Freidoras de Aire";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-25";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "freidoras-por-capacidad-litros",
    name: "Freidoras de Aire por Capacidad y Litros",
    shortName: "Por Capacidad (Litros)",
    icon: "📏",
    badge: "2L · 3.5–4L · 5.5–6.5L · 8–10L XXL · Raciones Reales",
    accent: "#C95B32",
    description:
      "Guías reales de tamaño y capacidad útil en centímetros y litros: cuántas raciones caben sin apilar, si entra un pollo entero y qué capacidad necesita tu hogar.",
    seoTitle: "Freidoras de Aire por Capacidad y Litros (2L a 12L) — Guía Real",
    seoDescription:
      "Descubre qué capacidad en litros necesitas según integrantes de tu familia: comparativas de freidoras de aire de 2L, 4L, 5.5L, 6L, 8L y 10L en Amazon.",
  },
  {
    id: "freidoras-doble-cesta-hornos",
    name: "Doble Cesta, Verticales y Hornos Freidora",
    shortName: "Doble Cesta y Hornos",
    icon: "🍱",
    badge: "Ninja Dual Zone · Double Stack · Cosori TwinFry · FlexDrawer · Hornos",
    accent: "#B84C27",
    description:
      "Freidoras de doble cajón sincronizado (Smart Finish), verticales apiladas para encimeras estrechas, MegaZone con divisor extraíble y hornos freidora de aire.",
    seoTitle: "Freidoras de Aire de Doble Cesta, Verticales y Hornos Airfryer",
    seoDescription:
      "Compara Ninja Foodi Dual Zone, Double Stack XL, FlexDrawer, Cosori TwinFry, Turbo Tower, Cecofry Dual 9000 y hornos freidora de aire en Amazon.",
  },
  {
    id: "analisis-marcas-modelos",
    name: "Análisis de Marcas y Modelos en Amazon",
    shortName: "Marcas y Modelos",
    icon: "🔎",
    badge: "Cosori · Ninja · Philips · Cecotec · Xiaomi · Moulinex · Tefal · Instant",
    accent: "#8E4B2B",
    description:
      "Reseñas técnicas exhaustivas de los modelos reales más vendidos en Amazon España y USA/Latam con medidas internas de cesta, vatios, pros y contras honestos.",
    seoTitle: "Análisis y Opiniones de Freidoras de Aire por Marca y Modelo",
    seoDescription:
      "Fichas técnicas, pruebas de capacidad real y comparativas de Cosori TurboBlaze, Ninja AF400EU, Philips Serie 2000/3000, Cecotec Cecofry, Xiaomi y Moulinex.",
  },
  {
    id: "comparativas-freidoras",
    name: "Comparativas Cara a Cara y Rankings",
    shortName: "Comparativas y Tops",
    icon: "⚖️",
    badge: "Cosori vs Ninja · Calidad-Precio · Sin Teflón · Menos de 100€",
    accent: "#A8512A",
    description:
      "Rankings actualizados por presupuesto y necesidad junto a duelos directos cara a cara entre los modelos y marcas más buscados de Amazon.",
    seoTitle: "Comparativas Directas y Rankings de Mejores Freidoras de Aire",
    seoDescription:
      "Compara cara a cara Cosori vs Ninja, Cosori vs Cecotec, TurboBlaze vs Dual Blaze, Philips vs Cosori y elige la mejor freidora calidad-precio.",
  },
  {
    id: "accesorios-moldes-freidora",
    name: "Moldes de Silicona, Sprays y Accesorios",
    shortName: "Moldes y Accesorios",
    icon: "🧁",
    badge: "Silicona 16–22 cm · Papel Cazoleta · Spray Cristal · Rejillas 304 · Termómetros",
    accent: "#4D6B53",
    description:
      "Accesorios compatibles medidos al centímetro para tu cesta: moldes de silicona platino sin BPA, papel pergamino, pulverizadores sin gas propelente, rejillas doble altura y sondas.",
    seoTitle: "Accesorios para Freidora de Aire: Moldes de Silicona, Sprays y Rejillas",
    seoDescription:
      "Guía de medidas y comparativas en Amazon de moldes de silicona cuadrados y rectangulares Ninja, papel pergamino, pulverizadores de aceite y rejillas apilables.",
  },
  {
    id: "tiempos-temperaturas-recetas",
    name: "Tiempos, Temperaturas y Recetas Tendencia",
    shortName: "Tiempos y Recetas",
    icon: "⏱️",
    badge: "Conversor Horno · Pollo · Patatas · Croquetas · Pescado · Repostería ES/Latam",
    accent: "#C27D2E",
    description:
      "Tablas maestras de tiempos y grados, conversión exacta de recetas de horno tradicional y recetas tendencia de España y Latinoamérica con capacidad real por tanda.",
    seoTitle: "Tiempos, Temperaturas y Recetas en Freidora de Aire Paso a Paso",
    seoDescription:
      "Aprende tiempos exactos, temperaturas y cuántas raciones caben por tanda para pollo asado, patatas crujientes, croquetas, salmón, empanadas y tartas en airfryer.",
  },
  {
    id: "limpieza-mantenimiento-fallos",
    name: "Limpieza, Antiadherente y Solución de Fallos",
    shortName: "Limpieza y Fallos",
    icon: "🧼",
    badge: "Resistencia Superior · Grasa Quemada · Humo · Olor Nuevo · Teflón",
    accent: "#3B6275",
    description:
      "Métodos seguros para limpiar la resistencia superior sin dañar la electrónica, eliminar grasa polimerizada, evitar humo blanco y alargar años la vida del antiadherente.",
    seoTitle: "Limpieza, Mantenimiento y Solución de Problemas en Freidoras de Aire",
    seoDescription:
      "Cómo limpiar la resistencia y rejilla de tu freidora de aire, quitar olor a plástico nuevo, evitar humo blanco y cuidar el recubrimiento antiadherente.",
  },
  {
    id: "consumo-salud-materiales",
    name: "Consumo Eléctrico, Sin PFAS y Seguridad",
    shortName: "Consumo y Salud",
    icon: "⚡",
    badge: "kWh vs Horno · Sin PFAS/PTFE · Cristal Borosilicato · Recipientes Aptos",
    accent: "#5A4639",
    description:
      "Cálculo real de gasto eléctrico en kWh frente al horno eléctrico, materiales libres de PFAS (cristal, cerámica y acero) y qué recipientes de casa son seguros o peligrosos.",
    seoTitle: "Consumo Eléctrico, Materiales Sin PFAS y Seguridad en Freidora de Aire",
    seoDescription:
      "Cuánto gasta de luz una freidora de aire frente al horno, freidoras sin teflón ni PFAS, acrilamida y qué recipientes Pyrex, barro o aluminio se pueden usar.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
