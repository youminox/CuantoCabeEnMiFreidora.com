#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (250 zero-cannibalization articles for CuantoCabeEnMiFreidora.com)
 * - 130 transactional (50 single-product, 12 brand, 28 product-type, 16 top-ranking, 24 vs-comparison)
 * - 120 informational (Google Trends Spanish air fryer capacity, cooking times, recipes, cleaning, kWh/PFAS)
 * - Exactly 20 requiresImage: true (all Day-1 indexed)
 * - Exactly 50 Day-1 indexed (20%, balanced across all 8 clusters)
 * - Exactly 200 vault (80%, Round-Robin daily drip 20%/month = 50/month over 120 days: 2026-12-26 to 2027-04-24)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-25";

const IMAGE_BRIEFS = {
  "mejores-freidoras-de-aire-calidad-precio":
    "Modern sleek matte black countertop air fryer with open square crisper basket filled with golden crispy potatoes and roasted rosemary chicken thighs on a bright kitchen island",
  "mejores-freidoras-de-aire-doble-cesta":
    "Large dual-zone double-basket countertop air fryer with both drawers slightly pulled open showing roasted salmon in one basket and crispy asparagus with potatoes in the other",
  "mejores-freidoras-de-aire-para-4-6-personas-familia":
    "Family-size XXL countertop air fryer next to a ceramic platter of golden roast chicken wings and baked sweet potato wedges ready for a family dinner",
  "mejores-freidoras-de-aire-pequenas-1-2-personas":
    "Compact minimalist single-basket air fryer on a cozy modern apartment kitchen counter beside two stoneware bowls of crispy golden vegetables",
  "mejores-freidoras-de-aire-sin-teflon-pfas-cristal-ceramica":
    "Modern transparent borosilicate glass bowl countertop air fryer showing golden roasted salmon and broccoli visibly cooking cleanly inside",
  "mejores-accesorios-freidora-de-aire-kit-imprescindibles":
    "Neatly arranged flat-lay of air fryer cooking accessories on stone counter including square silicone liners, stainless steel double rack, glass oil sprayer, and silicone-tipped tongs",
  "cosori-turboblaze-6l-opiniones-analisis":
    "Sleek dark charcoal 6-liter square-basket countertop air fryer with brushed metallic trim beside a wooden board of golden crispy roasted chicken drumsticks",
  "ninja-foodi-max-dual-zone-9-5l-af400eu-analisis":
    "Wide matte black and brushed steel dual-drawer countertop air fryer displaying synchronized cooking of crispy french fries and glazed chicken breasts",
  "ninja-double-stack-xl-9-5l-sl400eu-analisis":
    "Tall slim vertical double-stack two-tier countertop air fryer standing neatly in a narrow kitchen corner with stainless racks holding roasted veggies and golden wings",
  "philips-airfryer-serie-2000-6-2l-ventana-analisis":
    "Modern black countertop air fryer featuring an illuminated transparent viewing window showing crispy golden potato wedges glowing softly inside",
  "cecotec-cecofry-dual-9000-analisis-opiniones":
    "Wide brushed stainless steel 9-liter convertible single-or-dual-zone air fryer with removable center divider on a bright Spanish home kitchen counter",
  "xiaomi-smart-air-fryer-6-5l-analisis-opiniones":
    "Minimalist clean matte white smart countertop air fryer with minimalist circular dial resting on a light Nordic oak kitchen countertop with baked golden pastries",
  "cosori-dual-blaze-twinfry-10l-analisis":
    "Extra-large 10-liter wide-drawer countertop air fryer with removable divider cooking a whole golden herb-roasted chicken alongside baby potatoes",
  "ninja-crispi-freidora-aire-cristal-analisis":
    "Portable modular clear borosilicate glass container air fryer system on a travertine kitchen counter with freshly crisped roasted chickpeas and chicken tenders",
  "moulinex-dual-easy-fry-grill-8-3l-analisis":
    "Asymmetric dual-basket stainless steel air fryer with a cast-aluminum grill plate inside the main drawer holding nicely seared juicy steaks and roasted peppers",
  "instant-vortex-plus-6-litros-clearcook-analisis":
    "Brushed stainless steel 6-quart countertop air fryer with glowing transparent viewing window showing evenly browned empanadas and crisp veggies",
  "mejores-moldes-silicona-freidora-de-aire-medidas":
    "Set of colorful food-grade platinum silicone air fryer baskets in square, round, and rectangular shapes with raised ridges and side handles on an oak counter",
  "mejores-pulverizadores-aceite-spray-freidora-de-aire":
    "Refillable dark tinted glass olive oil sprayer bottle misting fine golden extra virgin olive oil beside fresh potato wedges and an open air fryer drawer",
  "mejores-rejillas-doble-altura-brochetas-freidora-de-aire":
    "Polished 304 stainless steel two-tier stackable air fryer grill rack loaded with marinated chicken and bell pepper skewers on a quartz countertop",
  "cosori-vs-ninja-que-freidora-de-aire-comprar":
    "Side-by-side editorial kitchen countertop comparison of a sleek single square-basket air fryer next to a robust dual-zone two-drawer air fryer with golden roasted food",
};

// 130 TRANSACTIONAL ARTICLES: 50 single-product + 12 brand + 28 product-type + 16 top-ranking + 24 vs-comparison
const TRANSACTIONAL_RAW = [
  // === 16 TOP-RANKING ===
  ["top-ranking", "comparativas-freidoras", "mejores-freidoras-de-aire-calidad-precio", "mejores freidoras de aire calidad precio", "Mejores Freidoras de Aire Calidad-Precio: Top 6 en Amazon", ["Cosori TurboBlaze 6L", "Philips Airfryer Serie 2000 6.2L", "Cecotec Cecofry Bombastik 6000", "Ninja Air Fryer MAX PRO 6.2L", "Xiaomi Smart Air Fryer 6.5L"]],
  ["top-ranking", "freidoras-doble-cesta-hornos", "mejores-freidoras-de-aire-doble-cesta", "mejores freidoras de aire doble cesta", "Mejores Freidoras de Aire Doble Cesta: Top 6 Dual Zone", ["Ninja Foodi MAX Dual Zone 9.5L AF400EU", "Cosori Dual Blaze TwinFry 10L", "Philips Serie 3000 Dual Basket 9L", "Cecotec Cecofry Dual 9000", "Moulinex Dual Easy Fry & Grill 8.3L"]],
  ["top-ranking", "freidoras-por-capacidad-litros", "mejores-freidoras-de-aire-para-4-6-personas-familia", "mejores freidoras de aire para 4 a 6 personas", "Mejores Freidoras de Aire para 4 a 6 Personas (Familia)", ["Ninja Foodi MAX Dual Zone 9.5L", "Cosori Dual Blaze TwinFry 10L", "Ninja Foodi FlexDrawer 10.4L", "Tefal Dual Easy Fry XXL 11L", "Cecotec Cecofry Dual 9000"]],
  ["top-ranking", "freidoras-por-capacidad-litros", "mejores-freidoras-de-aire-pequenas-1-2-personas", "mejores freidoras de aire pequenas 1 2 personas", "Mejores Freidoras de Aire Pequeñas para 1 o 2 Personas", ["Cosori Pro LE 4.7L", "Ninja Air Fryer PRO 4.7L", "Xiaomi Smart Air Fryer Pro 4L", "Cosori Lite 3.8L", "Cosori Mini 2L"]],
  ["top-ranking", "consumo-salud-materiales", "mejores-freidoras-de-aire-sin-teflon-pfas-cristal-ceramica", "mejores freidoras de aire sin teflon ni pfas", "Mejores Freidoras de Aire Sin Teflón ni PFAS (Cristal y Cerámica)", ["Ninja CRISPi FN101 Cristal", "Cosori Turbo Tower Pro Cerámica", "Ninja Double Stack Cerámica", "Moulinex Easy Fry Oven Acero"]],
  ["top-ranking", "accesorios-moldes-freidora", "mejores-accesorios-freidora-de-aire-kit-imprescindibles", "mejores accesorios freidora de aire", "Mejores Accesorios para Freidora de Aire Imprescindibles", ["Moldes Silicona Platino 20 cm", "Pulverizador Aceite Cristal 2 en 1", "Rejilla Doble Altura Acero 304", "Papel Pergamino Cazoleta", "Termómetro ThermoPro TP19H"]],
  ["top-ranking", "accesorios-moldes-freidora", "mejores-moldes-recipientes-aptos-freidora-de-aire", "mejores moldes aptos freidora de aire", "Mejores Moldes y Recipientes Aptos para Freidora de Aire", ["Moldes Silicona Cuadrados Cosori", "Molde Desmontable 18 cm Repostería", "Moldes Pyrex Vidrio Borosilicato", "Moldes Rectangulares Ninja Dual"]],
  ["top-ranking", "comparativas-freidoras", "mejores-freidoras-de-aire-gama-alta-premium", "mejores freidoras de aire gama alta", "Mejores Freidoras de Aire Gama Alta y Premium en Amazon", ["Philips Combi Serie 7000 XXL HD9880", "Ninja Foodi MAX Smart Cook AF451EU", "Cosori Dual Blaze TwinFry 10L", "Ninja Foodi FlexDrawer 10.4L", "Philips Serie 5000 Dual Vapor"]],
  ["top-ranking", "freidoras-por-capacidad-litros", "mejores-freidoras-de-aire-familias-numerosas-xxl", "mejores freidoras de aire familias numerosas xxl", "Mejores Freidoras de Aire XXL para Familias Numerosas (6+)", ["Tefal Dual Easy Fry XXL 11L", "Cosori Turbo Tower Pro 10.8L", "Ninja Foodi FlexDrawer 10.4L", "Moulinex Easy Fry Oven & Grill 11L", "Cecotec Cecofry DuoHeat 10000"]],
  ["top-ranking", "limpieza-mantenimiento-fallos", "mejores-freidoras-de-aire-faciles-de-limpiar", "mejores freidoras de aire faciles de limpiar", "Mejores Freidoras de Aire Fáciles de Limpiar y Lavavajillas", ["Ninja CRISPi Cristal", "Cosori TurboBlaze 6L", "Philips Serie 5000 Autolimpieza Vapor", "Moulinex Easy Fry Max 5L", "Cosori Dual Blaze 6.4L"]],
  ["top-ranking", "comparativas-freidoras", "mejores-freidoras-de-aire-para-carnes-asados-grill", "mejores freidoras de aire para carne y asados", "Mejores Freidoras de Aire con Grill para Carnes y Asados", ["Moulinex Dual Easy Fry & Grill 8.3L", "Tefal Easy Fry & Grill XXL 6.5L", "Cecotec Cecofry & Grill DuoHeat 8000", "Ninja Foodi MAX Smart Cook AF451EU", "Russell Hobbs SatisFry Air & Grill 5.5L"]],
  ["top-ranking", "comparativas-freidoras", "mejores-freidoras-de-aire-para-pizzas-reposteria", "mejores freidoras de aire para pizza y reposteria", "Mejores Freidoras de Aire para Pizzas, Tartas y Repostería", ["Moulinex Easy Fry XL Surface 4L", "Cosori Dual Blaze 6.4L", "Cosori Dual Blaze TwinFry 10L", "Cecotec Cecofry & Grill DuoHeat 6500", "Moulinex Easy Fry Oven & Grill 11L"]],
  ["top-ranking", "comparativas-freidoras", "mejores-freidoras-de-aire-mejor-valoradas-amazon", "freidoras de aire mejor valoradas amazon", "Top Freidoras de Aire Mejor Valoradas en Amazon (Opiniones)", ["Cosori 5.5L CP158-AF", "Cosori TurboBlaze 6L", "Ninja Foodi MAX Dual Zone 9.5L", "Instant Vortex Plus 5.7L ClearCook", "Gourmia Digital Window 7QT"]],
  ["top-ranking", "freidoras-doble-cesta-hornos", "mejores-hornos-freidora-de-aire-multifuncion", "mejores hornos freidora de aire", "Mejores Hornos Freidora de Aire con Puerta y Bandejas", ["Moulinex Easy Fry Oven & Grill 11L", "Cecotec Cecofry Panoramic / Bake&Fry", "Innsky Horno Freidora 10L", "Chefman Multifunctional Air Fryer Oven"]],
  ["top-ranking", "accesorios-moldes-freidora", "mejores-aceiteras-pulverizadores-cocina-saludable", "mejores pulverizadores aceite cocina saludable", "Top Aceiteras y Pulverizadores de Aceite Sin Gas Propelente", ["Evo Oil Sprayer", "Misto Brushed Aluminum Sprayer", "Pulverizador Cristal Oscuro 2 en 1 470 ml", "Flairosol Oil Mister"]],
  ["top-ranking", "limpieza-mantenimiento-fallos", "mejores-productos-limpieza-desengrasantes-airfryer", "mejores desengrasantes limpiar freidora de aire", "Mejores Desengrasantes y Cepillos para Limpiar tu Airfryer", ["Cepillo Silicona Cerdas Suaves Resistencia", "Desengrasante Alimentario Sin Sosa", "Esponjas No-Rayado Antiadherente", "Pastillas Limpieza Cesta"]],

  // === 50 SINGLE-PRODUCT ===
  ["single-product", "analisis-marcas-modelos", "cosori-turboblaze-6l-opiniones-analisis", "cosori turboblaze 6l opiniones", "Cosori TurboBlaze 6L (CAF-DC601): Análisis y Capacidad Real", ["Cosori TurboBlaze 6L CAF-DC601", "Cosori Dual Blaze 6.4L", "Philips Serie 2000 6.2L"]],
  ["single-product", "analisis-marcas-modelos", "cosori-dual-blaze-6-4l-opiniones-analisis", "cosori dual blaze 6.4l opiniones", "Cosori Dual Blaze 6.4L: Análisis de su Doble Resistencia", ["Cosori Dual Blaze 6.4L CAF-P583S", "Cosori TurboBlaze 6L", "Cecotec Cecofry DuoHeat 6500"]],
  ["single-product", "freidoras-doble-cesta-hornos", "cosori-dual-blaze-twinfry-10l-analisis", "cosori dual blaze twinfry 10l", "Cosori Dual Blaze TwinFry 10L: Análisis, Medidas y Opiniones", ["Cosori Dual Blaze TwinFry 10L CAF-TF101S", "Ninja Foodi FlexDrawer 10.4L", "Cecotec Cecofry Dual 9000"]],
  ["single-product", "freidoras-doble-cesta-hornos", "cosori-turbo-tower-pro-10-8l-analisis", "cosori turbo tower pro 10.8l", "Cosori Turbo Tower Pro 10.8L: Análisis Vertical Cerámica", ["Cosori Turbo Tower Pro 10.8L", "Ninja Double Stack XL 9.5L", "Cosori TwinFry 10L"]],
  ["single-product", "analisis-marcas-modelos", "cosori-5-5l-cp158-af-opiniones-analisis", "cosori 5.5l cp158 opiniones", "Cosori 5.5L Classic (CP158-AF): ¿Sigue Valiendo la Pena?", ["Cosori 5.5L CP158-AF", "Cosori TurboBlaze 6L", "Cecotec Cecofry Bombastik 6000"]],
  ["single-product", "analisis-marcas-modelos", "cosori-pro-le-4-7l-analisis-opiniones", "cosori pro le 4.7l analisis", "Cosori Pro LE 4.7L (CAF-L501): Análisis para 1–3 Personas", ["Cosori Pro LE 4.7L CAF-L501", "Ninja Air Fryer PRO 4.7L", "Philips Serie 2000 4.2L"]],
  ["single-product", "analisis-marcas-modelos", "cosori-lite-3-8l-analisis-opiniones", "cosori lite 3.8l opiniones", "Cosori Lite 3.8L Smart (CAF-LI401S): Análisis y Capacidad", ["Cosori Lite 3.8L CAF-LI401S", "Xiaomi Smart Air Fryer Pro 4L", "Cosori Pro LE 4.7L"]],
  ["single-product", "freidoras-por-capacidad-litros", "cosori-mini-2l-analisis-opiniones", "cosori mini 2l opiniones", "Cosori Mini 2L (CAF-LI211): Qué Cabe Realmente y Análisis", ["Cosori Mini 2L CAF-LI211", "Instant Vortex Mini 2QT", "Cosori Lite 3.8L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "cosori-doble-cesta-8-5l-caf-r901-analisis", "cosori doble cesta 8.5l", "Cosori Doble Cesta 8.5L con Ventana (CAF-R901): Análisis", ["Cosori Dual Basket 8.5L CAF-R901", "Ninja Foodi MAX Dual Zone 9.5L", "Moulinex Dual Easy Fry 8.3L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "ninja-foodi-max-dual-zone-9-5l-af400eu-analisis", "ninja foodi max dual zone 9.5l af400eu", "Ninja Foodi MAX Dual Zone 9.5L (AF400EU / DZ401): Análisis", ["Ninja Foodi MAX Dual Zone 9.5L AF400EU", "Ninja Foodi Dual Zone 7.6L AF300EU", "Cosori Dual Blaze TwinFry 10L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "ninja-foodi-dual-zone-7-6l-af300eu-analisis", "ninja foodi dual zone 7.6l af300eu", "Ninja Foodi Dual Zone 7.6L (AF300EU / DZ201): Análisis Real", ["Ninja Foodi Dual Zone 7.6L AF300EU", "Ninja Foodi MAX 9.5L AF400EU", "Moulinex Dual Easy Fry 8.3L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "ninja-foodi-max-af451eu-smart-cook-sonda-analisis", "ninja af451eu smart cook opiniones", "Ninja Foodi MAX Smart Cook 9.5L (AF451EU / DZ550): Análisis", ["Ninja Foodi MAX Smart Cook AF451EU", "Ninja Foodi MAX AF400EU", "Philips Combi Serie 7000 XXL"]],
  ["single-product", "freidoras-doble-cesta-hornos", "ninja-double-stack-xl-9-5l-sl400eu-analisis", "ninja double stack xl 9.5l sl400eu", "Ninja Double Stack XL 9.5L (SL400EU): Análisis Vertical", ["Ninja Double Stack XL 9.5L SL400EU", "Cosori Turbo Tower Pro 10.8L", "Ninja Foodi MAX AF400EU"]],
  ["single-product", "freidoras-doble-cesta-hornos", "ninja-double-stack-7-6l-sl300eu-analisis", "ninja double stack 7.6l sl300eu", "Ninja Double Stack 7.6L (SL300EU): Análisis Compacta Vertical", ["Ninja Double Stack 7.6L SL300EU", "Ninja Double Stack XL 9.5L", "Ninja AF300EU 7.6L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "ninja-foodi-flexdrawer-10-4l-af500eu-analisis", "ninja foodi flexdrawer 10.4l af500eu", "Ninja Foodi FlexDrawer 10.4L (AF500EU): Análisis MegaZone", ["Ninja Foodi FlexDrawer 10.4L AF500EU", "Cosori Dual Blaze TwinFry 10L", "Cecotec Cecofry Dual 9000"]],
  ["single-product", "analisis-marcas-modelos", "ninja-air-fryer-max-pro-6-2l-af180eu-analisis", "ninja air fryer max pro 6.2l af180eu", "Ninja Air Fryer MAX PRO 6.2L (AF180EU): Análisis y Medidas", ["Ninja Air Fryer MAX PRO 6.2L AF180EU", "Cosori TurboBlaze 6L", "Philips Serie 2000 6.2L"]],
  ["single-product", "analisis-marcas-modelos", "ninja-air-fryer-pro-4-7l-af140eu-analisis", "ninja air fryer pro 4.7l af140eu", "Ninja Air Fryer PRO 4.7L (AF140EU / AF141): Análisis Real", ["Ninja Air Fryer PRO 4.7L AF140EU", "Cosori Pro LE 4.7L", "Philips Serie 2000 4.2L"]],
  ["single-product", "consumo-salud-materiales", "ninja-crispi-freidora-aire-cristal-analisis", "ninja crispi freidora cristal opiniones", "Ninja CRISPi 4-en-1 Cristal (FN101): Análisis Sin Teflón", ["Ninja CRISPi FN101 Cristal", "Cosori Turbo Tower Cerámica", "Ninja PRO 4.7L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "ninja-speedi-10-en-1-on400eu-analisis", "ninja speedi on400eu opiniones", "Ninja Speedi 10-en-1 (ON400EU): Vapor + Air Fry en 15 Min", ["Ninja Speedi 10-en-1 ON400EU", "Philips Serie 5000 Dual Vapor", "Ninja MAX PRO 6.2L"]],
  ["single-product", "analisis-marcas-modelos", "philips-airfryer-serie-2000-6-2l-ventana-analisis", "philips airfryer serie 2000 6.2l na230", "Philips Airfryer Serie 2000 6.2L con Ventana (NA230): Análisis", ["Philips Airfryer Serie 2000 6.2L NA230", "Cosori TurboBlaze 6L", "Instant Vortex Plus ClearCook"]],
  ["single-product", "analisis-marcas-modelos", "philips-airfryer-serie-2000-4-2l-na220-analisis", "philips airfryer serie 2000 4.2l na220", "Philips Airfryer Serie 2000 4.2L (NA220/00): Análisis Compacta", ["Philips Airfryer Serie 2000 4.2L NA220", "Cosori Pro LE 4.7L", "Xiaomi Smart Air Fryer Pro 4L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "philips-airfryer-serie-3000-dual-basket-9l-analisis", "philips airfryer serie 3000 dual basket 9l", "Philips Airfryer Serie 3000 Dual Basket 9L (NA352): Análisis", ["Philips Serie 3000 Dual Basket 9L NA352", "Ninja Foodi MAX Dual Zone 9.5L", "Moulinex Dual Easy Fry 8.3L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "philips-airfryer-serie-5000-dual-vapor-9l-analisis", "philips serie 5000 dual basket vapor", "Philips Airfryer Serie 5000 Dual Vapor 9L (NA555): Análisis", ["Philips Serie 5000 Dual Vapor 9L NA555", "Philips Serie 3000 Dual 9L", "Ninja Speedi ON400EU"]],
  ["single-product", "analisis-marcas-modelos", "philips-airfryer-serie-3000-xl-6-2l-connected-analisis", "philips airfryer 3000 xl hd9280", "Philips Airfryer Serie 3000 XL 6.2L Connected (HD9280): Análisis", ["Philips Serie 3000 XL HD9280", "Philips Serie 2000 6.2L NA230", "Xiaomi Smart Air Fryer 6.5L"]],
  ["single-product", "analisis-marcas-modelos", "philips-airfryer-combi-serie-7000-xxl-8-3l-analisis", "philips airfryer combi serie 7000 xxl", "Philips Airfryer Combi Serie 7000 XXL 8.3L (HD9880): Análisis", ["Philips Combi Serie 7000 XXL HD9880", "Ninja AF451EU Smart Cook", "Cosori TwinFry 10L"]],
  ["single-product", "analisis-marcas-modelos", "cecotec-cecofry-bombastik-6000-analisis-opiniones", "cecotec cecofry bombastik 6000 opiniones", "Cecotec Cecofry Bombastik 6000 (6L): Análisis Calidad-Precio", ["Cecotec Cecofry Bombastik 6000", "Cecotec Fantastik Window 6500", "Cosori 5.5L CP158-AF"]],
  ["single-product", "analisis-marcas-modelos", "cecotec-cecofry-fantastik-window-6500-analisis", "cecotec cecofry fantastik window 6500", "Cecotec Cecofry Fantastik Window 6500 (6.5L): Análisis Real", ["Cecotec Cecofry Fantastik Window 6500", "Philips Serie 2000 6.2L Ventana", "Cecotec Bombastik 6000"]],
  ["single-product", "freidoras-doble-cesta-hornos", "cecotec-cecofry-dual-9000-analisis-opiniones", "cecotec cecofry dual 9000 opiniones", "Cecotec Cecofry Dual 9000 (9L · 2850W): Análisis y Medidas", ["Cecotec Cecofry Dual 9000", "Ninja Foodi FlexDrawer 10.4L", "Cosori TwinFry 10L"]],
  ["single-product", "analisis-marcas-modelos", "cecotec-cecofry-grill-duoheat-6500-analisis", "cecotec cecofry grill duoheat 6500", "Cecotec Cecofry & Grill DuoHeat 6500: Doble Resistencia + Grill", ["Cecotec Cecofry & Grill DuoHeat 6500", "Cosori Dual Blaze 6.4L", "Tefal Easy Fry & Grill XXL 6.5L"]],
  ["single-product", "analisis-marcas-modelos", "cecotec-cecofry-grill-duoheat-8000-10000-analisis", "cecotec cecofry duoheat 8000 10000", "Cecotec Cecofry & Grill DuoHeat 8000 y 10000: Análisis XXL", ["Cecotec Cecofry DuoHeat 8000", "Cecotec Cecofry DuoHeat 10000", "Cosori Dual Blaze TwinFry 10L"]],
  ["single-product", "analisis-marcas-modelos", "cecotec-cecofry-supreme-8000-analisis-opiniones", "cecotec cecofry supreme 8000", "Cecotec Cecofry Supreme 8000 (8L): Análisis Monocesta XXL", ["Cecotec Cecofry Supreme 8000", "Russell Hobbs SatisFry XXL 8.3L", "Moulinex Easy Fry Mega 7.5L"]],
  ["single-product", "analisis-marcas-modelos", "cecotec-cecofry-smokin-8500-grill-analisis", "cecotec cecofry smokin 8500", "Cecotec Cecofry & Grill Smokin' 8500: Análisis con Ahumador", ["Cecotec Cecofry Smokin 8500", "Cecotec DuoHeat 8000", "Moulinex Dual Easy Fry & Grill"]],
  ["single-product", "analisis-marcas-modelos", "cecotec-cecofry-rain-pack-autodosificador-analisis", "cecotec cecofry rain pack", "Cecotec Cecofry Rain Pack (5.5L): ¿Funciona su Spray Automático?", ["Cecotec Cecofry Rain Pack", "Cecotec Bombastik 6000", "Cosori 5.5L CP158-AF"]],
  ["single-product", "analisis-marcas-modelos", "xiaomi-smart-air-fryer-6-5l-analisis-opiniones", "xiaomi smart air fryer 6.5l opiniones", "Xiaomi Smart Air Fryer 6.5L: Análisis, App Mi Home y Capacidad", ["Xiaomi Smart Air Fryer 6.5L", "Cosori TurboBlaze 6L", "Philips Serie 2000 6.2L"]],
  ["single-product", "analisis-marcas-modelos", "xiaomi-smart-air-fryer-pro-4l-analisis-opiniones", "xiaomi smart air fryer pro 4l", "Xiaomi Smart Air Fryer Pro 4L con Ventana: Análisis Real", ["Xiaomi Smart Air Fryer Pro 4L", "Cosori Pro LE 4.7L", "Philips Serie 2000 4.2L"]],
  ["single-product", "analisis-marcas-modelos", "xiaomi-smart-air-fryer-5-5l-ventana-analisis", "xiaomi smart air fryer 5.5l ventana", "Xiaomi Smart Air Fryer 5.5L con Ventana: Análisis y Medidas", ["Xiaomi Smart Air Fryer 5.5L", "Xiaomi Smart Air Fryer 6.5L", "Philips Serie 2000 6.2L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "xiaomi-dual-zone-air-fryer-10l-analisis", "xiaomi dual zone air fryer 10l", "Xiaomi Dual Zone Air Fryer 10L: Análisis de su Doble Cesta", ["Xiaomi Dual Zone Air Fryer 10L", "Ninja Foodi MAX Dual Zone 9.5L", "Philips Serie 3000 Dual 9L"]],
  ["single-product", "analisis-marcas-modelos", "moulinex-easy-fry-max-5l-ez2458-analisis", "moulinex easy fry max 5l ez2458", "Moulinex Easy Fry Max 5L (EZ2458): Análisis y Reparabilidad", ["Moulinex Easy Fry Max 5L EZ2458", "Cosori Pro LE 4.7L", "Philips Serie 2000 4.2L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "moulinex-dual-easy-fry-grill-8-3l-analisis", "moulinex dual easy fry grill 8.3l", "Moulinex Dual Easy Fry & Grill 8.3L (EZ905D): Análisis Real", ["Moulinex Dual Easy Fry & Grill 8.3L", "Ninja Foodi MAX Dual Zone 9.5L", "Philips Serie 3000 Dual 9L"]],
  ["single-product", "analisis-marcas-modelos", "moulinex-easy-fry-mega-7-5l-analisis-opiniones", "moulinex easy fry mega 7.5l", "Moulinex Easy Fry Mega 7.5L (EZ855D): Gran Cesta Compacta", ["Moulinex Easy Fry Mega 7.5L EZ855D", "Russell Hobbs SatisFry XXL 8.3L", "Cecotec Supreme 8000"]],
  ["single-product", "analisis-marcas-modelos", "moulinex-easy-fry-xl-surface-4l-analisis", "moulinex easy fry xl surface", "Moulinex Easy Fry XL Surface 4L: Análisis para Pizzas y Filetes", ["Moulinex Easy Fry XL Surface 4L", "Moulinex Easy Fry Max 5L", "Cosori Dual Blaze 6.4L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "moulinex-easy-fry-oven-grill-11l-analisis", "moulinex easy fry oven grill 11l", "Moulinex Easy Fry Oven & Grill 11L (AL5018): Horno 9 en 1", ["Moulinex Easy Fry Oven & Grill 11L", "Innsky Horno Freidora 10L", "Cecotec Bake&Fry"]],
  ["single-product", "analisis-marcas-modelos", "tefal-easy-fry-grill-xxl-6-5l-flexcook-analisis", "tefal easy fry grill xxl 6.5l", "Tefal Easy Fry & Grill XXL 6.5L Flexcook (EY801D): Análisis", ["Tefal Easy Fry & Grill XXL 6.5L", "Moulinex Dual Easy Fry 8.3L", "Cecotec DuoHeat 6500"]],
  ["single-product", "freidoras-doble-cesta-hornos", "tefal-dual-easy-fry-xxl-11l-analisis", "tefal dual easy fry xxl 11l", "Tefal Dual Easy Fry XXL 11L: Análisis de Máxima Capacidad", ["Tefal Dual Easy Fry XXL 11L", "Ninja Foodi FlexDrawer 10.4L", "Cosori TwinFry 10L"]],
  ["single-product", "analisis-marcas-modelos", "instant-vortex-plus-6-litros-clearcook-analisis", "instant vortex plus clearcook odorerase", "Instant Vortex Plus 5.7L ClearCook & OdorErase: Análisis", ["Instant Vortex Plus 5.7L ClearCook", "Cosori TurboBlaze 6L", "Philips Serie 2000 6.2L"]],
  ["single-product", "freidoras-doble-cesta-hornos", "instant-vortex-plus-versazone-8-5l-analisis", "instant vortex plus versazone 8.5l", "Instant Vortex Plus VersaZone 8.5L: Cesta Divisible ClearCook", ["Instant Vortex Plus VersaZone 8.5L", "Cosori TwinFry 10L", "Ninja FlexDrawer 10.4L"]],
  ["single-product", "analisis-marcas-modelos", "gourmia-digital-window-7qt-8qt-analisis", "gourmia freidora de aire opiniones", "Gourmia Digital Window 7QT y 8QT (GAF798/GAF838): Análisis", ["Gourmia Digital Window 7QT GAF798", "Chefman TurboFry Touch 8QT", "Cosori TurboBlaze 6L"]],
  ["single-product", "analisis-marcas-modelos", "chefman-turbofry-touch-8qt-analisis-opiniones", "chefman turbofry touch 8qt opiniones", "Chefman TurboFry Touch 8-Quart: Análisis Familiar Amazon USA", ["Chefman TurboFry Touch 8QT", "Gourmia Digital Window 8QT", "Ninja MAX PRO 6.2L"]],
  ["single-product", "analisis-marcas-modelos", "russell-hobbs-satisfry-xxl-8-3l-analisis", "russell hobbs satisfry xxl 8.3l", "Russell Hobbs SatisFry XXL 8.3L (27632-56): Análisis Real", ["Russell Hobbs SatisFry XXL 8.3L", "Moulinex Easy Fry Mega 7.5L", "Cecotec Supreme 8000"]],
  ["single-product", "analisis-marcas-modelos", "aigostar-cube-7l-smart-analisis-opiniones", "aigostar cube 7l smart opiniones", "Aigostar Cube 7L Smart WiFi (1900W): Análisis Económica XL", ["Aigostar Cube 7L Smart", "Cecotec Bombastik 6000", "Xiaomi Smart Air Fryer 6.5L"]],

  // === 12 BRAND ===
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-cosori-modelos", "mejores freidoras de aire cosori", "Mejores Freidoras de Aire Cosori: Comparativa de Toda la Gama", ["Cosori TurboBlaze 6L", "Cosori Dual Blaze 6.4L", "Cosori TwinFry 10L", "Cosori Turbo Tower 10.8L", "Cosori Pro LE 4.7L"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-ninja-modelos", "mejores freidoras de aire ninja", "Mejores Freidoras de Aire Ninja: Qué Modelo Elegir en Amazon", ["Ninja Foodi MAX AF400EU", "Ninja Double Stack XL SL400EU", "Ninja FlexDrawer AF500EU", "Ninja MAX PRO AF180EU", "Ninja CRISPi FN101"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-philips-modelos", "mejores freidoras de aire philips", "Mejores Freidoras de Aire Philips Airfryer: Series 2000 a 7000", ["Philips Serie 2000 NA230", "Philips Serie 3000 Dual NA352", "Philips Serie 5000 Vapor NA555", "Philips Combi Serie 7000 HD9880"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-cecotec-cecofry", "mejores freidoras de aire cecotec", "Mejores Freidoras de Aire Cecotec Cecofry: Guía de Modelos", ["Cecotec Bombastik 6000", "Cecotec Fantastik Window 6500", "Cecotec Dual 9000", "Cecotec DuoHeat 8000", "Cecotec Supreme 8000"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-xiaomi-modelos", "mejores freidoras de aire xiaomi", "Mejores Freidoras de Aire Xiaomi Smart: Comparativa 4L a 10L", ["Xiaomi Smart Air Fryer Pro 4L", "Xiaomi Smart Air Fryer 5.5L", "Xiaomi Smart Air Fryer 6.5L", "Xiaomi Dual Zone 10L"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-moulinex-modelos", "mejores freidoras de aire moulinex", "Mejores Freidoras de Aire Moulinex Easy Fry: Modelos y Gamas", ["Moulinex Easy Fry Max 5L", "Moulinex Dual Easy Fry & Grill 8.3L", "Moulinex Easy Fry Mega 7.5L", "Moulinex XL Surface 4L", "Moulinex Oven 11L"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-tefal-modelos", "mejores freidoras de aire tefal", "Mejores Freidoras de Aire Tefal Easy Fry y Actifry en Amazon", ["Tefal Easy Fry & Grill XXL 6.5L", "Tefal Dual Easy Fry XXL 11L", "Tefal Easy Fry Compact"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-instant-vortex", "mejores freidoras de aire instant vortex", "Mejores Freidoras de Aire Instant Vortex: ClearCook y VersaZone", ["Instant Vortex Plus 5.7L ClearCook", "Instant Vortex Plus VersaZone 8.5L", "Instant Vortex Mini 2QT"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-russell-hobbs", "mejores freidoras de aire russell hobbs", "Mejores Freidoras de Aire Russell Hobbs SatisFry: Comparativa", ["Russell Hobbs SatisFry XXL 8.3L", "Russell Hobbs SatisFry Dual 9L", "Russell Hobbs SatisFry Air & Grill 5.5L"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-gourmia-amazon", "mejores freidoras de aire gourmia", "Mejores Freidoras de Aire Gourmia en Amazon USA y Latam", ["Gourmia Digital Window 7QT GAF798", "Gourmia Digital Window 8QT GAF838", "Gourmia Dual Basket"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-chefman-amazon", "mejores freidoras de aire chefman", "Mejores Freidoras de Aire Chefman TurboFry: Guía de Compra", ["Chefman TurboFry Touch 8QT", "Chefman Dual Basket 9QT", "Chefman Multifunctional Oven"]],
  ["brand", "analisis-marcas-modelos", "mejores-freidoras-de-aire-ufesa-aigostar", "mejores freidoras de aire ufesa aigostar", "Freidoras de Aire Ufesa y Aigostar: Alternativas Económicas", ["Aigostar Cube 7L Smart", "Ufesa Eagle 6.5L Ventana", "Ufesa Duet 9L", "Ufesa Talent 6.5L"]],

  // === 28 PRODUCT-TYPE ===
  ["product-type", "freidoras-por-capacidad-litros", "freidoras-de-aire-2-litros-individuales", "freidora de aire 2 litros", "Freidoras de Aire de 2 Litros: Las Mejores para 1 Persona", ["Cosori Mini 2L CAF-LI211", "Instant Vortex Mini 2QT", "Cecotec Cecofry Compact 2L"]],
  ["product-type", "freidoras-por-capacidad-litros", "freidoras-de-aire-3-5-a-4-5-litros-parejas", "freidora de aire 4 litros", "Freidoras de Aire de 3.5 a 4.5 Litros: Top Modelos para Parejas", ["Xiaomi Smart Air Fryer Pro 4L", "Philips Serie 2000 4.2L", "Cosori Lite 3.8L", "Moulinex Easy Fry XL Surface 4L"]],
  ["product-type", "freidoras-por-capacidad-litros", "freidoras-de-aire-5-5-a-6-5-litros-estandar", "freidora de aire 6 litros", "Freidoras de Aire de 5.5 a 6.5 Litros: El Estándar Familiar", ["Cosori TurboBlaze 6L", "Philips Serie 2000 6.2L", "Ninja Air Fryer MAX PRO 6.2L", "Xiaomi Smart Air Fryer 6.5L", "Cecotec Bombastik 6000"]],
  ["product-type", "freidoras-por-capacidad-litros", "freidoras-de-aire-8-a-10-litros-gran-capacidad", "freidora de aire 8 10 litros", "Freidoras de Aire de 8 a 10 Litros: Monocesta XXL y Divisibles", ["Cosori Dual Blaze TwinFry 10L", "Ninja Foodi FlexDrawer 10.4L", "Cecotec Cecofry Dual 9000", "Russell Hobbs SatisFry XXL 8.3L"]],
  ["product-type", "freidoras-doble-cesta-hornos", "freidoras-de-aire-verticales-apiladas-doble-cesta", "freidora de aire vertical doble cesta", "Freidoras de Aire Verticales Apiladas: Ahorra Espacio en Encimera", ["Ninja Double Stack XL 9.5L SL400EU", "Cosori Turbo Tower Pro 10.8L", "Ninja Double Stack 7.6L SL300EU"]],
  ["product-type", "comparativas-freidoras", "freidoras-de-aire-con-ventana-luz-interior", "freidora de aire con ventana", "Freidoras de Aire con Ventana y Luz Interior: Mejores Modelos", ["Philips Airfryer Serie 2000 6.2L NA230", "Instant Vortex Plus ClearCook", "Cecotec Fantastik Window 6500", "Cosori Dual 8.5L CAF-R901", "Xiaomi Pro 4L"]],
  ["product-type", "comparativas-freidoras", "freidoras-de-aire-doble-resistencia-sin-dar-vuelta", "freidora de aire doble resistencia", "Freidoras de Aire con Doble Resistencia (Arriba y Abajo)", ["Cosori Dual Blaze 6.4L", "Cosori Dual Blaze TwinFry 10L", "Cecotec Cecofry & Grill DuoHeat 6500", "Cecotec DuoHeat 8000"]],
  ["product-type", "consumo-salud-materiales", "freidoras-de-aire-de-cristal-vidrio-borosilicato", "freidora de aire de cristal", "Freidoras de Aire de Cristal (Vidrio Borosilicato): Top Amazon", ["Ninja CRISPi FN101 Cristal", "Cecotec Cecofry Vista Cristal", "Fritaire Freidora Cristal"]],
  ["product-type", "consumo-salud-materiales", "freidoras-de-aire-con-funcion-vapor", "freidora de aire con vapor", "Freidoras de Aire con Función Vapor: Carnes Más Jugosas", ["Philips Airfryer Serie 5000 Dual Vapor 9L", "Ninja Speedi 10-en-1 ON400EU", "Cecotec Cecofry Vapor"]],
  ["product-type", "comparativas-freidoras", "freidoras-de-aire-silenciosas-motor-dc", "freidora de aire silenciosa", "Freidoras de Aire Más Silenciosas con Motor DC y Bajo Ruido", ["Cosori TurboBlaze 6L", "Cosori Pro LE 4.7L", "Philips Serie 2000 6.2L", "Xiaomi Smart Air Fryer 6.5L"]],
  ["product-type", "comparativas-freidoras", "freidoras-de-aire-baratas-menos-60-euros", "freidora de aire barata menos 60 euros", "Mejores Freidoras de Aire Baratas por Menos de 60 € / $", ["Cecotec Cecofry Bombastik 6000", "Aigostar Cube 7L", "Cecotec Fantastik Window", "Gourmia Digital Window 7QT"]],
  ["product-type", "comparativas-freidoras", "freidoras-de-aire-menos-100-euros-calidad-precio", "freidora de aire menos 100 euros", "Mejores Freidoras de Aire por Menos de 100 € / $ en Amazon", ["Philips Serie 2000 6.2L", "Cosori 5.5L CP158-AF", "Xiaomi Smart Air Fryer 6.5L", "Moulinex Easy Fry Max 5L", "Cecotec Dual 9000"]],
  ["product-type", "comparativas-freidoras", "freidoras-de-aire-inteligentes-wifi-app-movil", "freidora de aire wifi app", "Freidoras de Aire Inteligentes con WiFi, App y Alexa", ["Xiaomi Smart Air Fryer 6.5L", "Cosori Dual Blaze 6.4L VeSync", "Philips Serie 3000 XL Connected", "Aigostar Cube Smart"]],
  ["product-type", "consumo-salud-materiales", "freidoras-de-aire-acero-inoxidable-sin-plastico", "freidora de aire acero inoxidable", "Freidoras de Aire en Acero Inoxidable Sin Olor a Plástico", ["Chefman TurboFry Touch 8QT Inox", "Cecotec Cecofry Supreme 8000 Inox", "Moulinex Easy Fry Oven 11L", "Instant Vortex Plus Inox"]],
  ["product-type", "freidoras-doble-cesta-hornos", "freidoras-de-aire-con-divisor-extraible-megazone", "freidora de aire cesta divisible", "Freidoras de Aire con Divisor Extraíble (1 Zona XXL o 2 Zonas)", ["Ninja Foodi FlexDrawer 10.4L", "Cosori Dual Blaze TwinFry 10L", "Cecotec Cecofry Dual 9000", "Instant Vortex Plus VersaZone 8.5L"]],
  ["product-type", "accesorios-moldes-freidora", "mejores-moldes-silicona-freidora-de-aire-medidas", "moldes silicona freidora de aire", "Mejores Moldes de Silicona para Freidora de Aire (Guía Medidas)", ["Molde Silicona Platino Cuadrado 20 cm", "Pack 2 Moldes Silicona Redondos 18 cm", "Moldes Silicona Rectangulares Ninja Dual"]],
  ["product-type", "accesorios-moldes-freidora", "moldes-silicona-cuadrados-cosori-5-5l-6l-6-4l", "molde silicona cosori 5.5 6l", "Mejores Moldes de Silicona para Cosori 5.5L, TurboBlaze 6L y 6.4L", ["Molde Silicona Cuadrado 20.5 cm Cosori", "Pack 2 Moldes Cosori 21 cm Sin BPA", "Rejilla Compatible Cosori 6L"]],
  ["product-type", "accesorios-moldes-freidora", "moldes-silicona-rectangulares-ninja-dual-zone", "moldes silicona ninja dual zone", "Mejores Moldes de Silicona para Ninja Dual Zone AF300 y AF400", ["Pack 2 Moldes Rectangulares 20x13 cm Ninja AF400", "Moldes Silicona Ninja AF300 7.6L", "Moldes Ninja Double Stack XL"]],
  ["product-type", "accesorios-moldes-freidora", "papel-pergamino-cazoleta-freidora-de-aire", "papel para freidora de aire", "Mejor Papel Pergamino para Freidora de Aire (Cazoleta y Perforado)", ["Pack 200 Papel Cazoleta Cuadrado 20 cm", "Papel Pergamino Rectangular Ninja Dual", "Láminas Papel Perforado Redondo 18 cm"]],
  ["product-type", "accesorios-moldes-freidora", "mejores-pulverizadores-aceite-spray-freidora-de-aire", "pulverizador aceite freidora de aire", "Mejores Pulverizadores de Aceite en Spray para Freidora de Aire", ["Pulverizador 2 en 1 Cristal Oscuro 470 ml", "Evo Oil Sprayer Sin Gas", "Misto Aceitera Spray Aluminio"]],
  ["product-type", "accesorios-moldes-freidora", "mejores-rejillas-doble-altura-brochetas-freidora-de-aire", "rejilla doble altura freidora de aire", "Mejores Rejillas Doble Altura y Brochetas Acero 304 para Airfryer", ["Rejilla Doble Altura Acero 304 20 cm", "Soporte Brochetas Inox Cosori/Philips", "Rejillas Apilables Ninja Dual Zone"]],
  ["product-type", "accesorios-moldes-freidora", "kits-accesorios-freidora-de-aire-por-tamano", "kit accesorios freidora de aire", "Mejores Kits de Accesorios para Freidora de Aire (4L, 6L y Dual)", ["Kit 12 Piezas Compatible 5.5–6.5L", "Kit Accesorios Ninja Dual Zone 7.6–9.5L", "Kit Repostería y Pizza 18 cm"]],
  ["product-type", "accesorios-moldes-freidora", "moldes-reposteria-bizcocho-huevos-airfryer", "moldes reposteria bizcocho freidora de aire", "Mejores Moldes de Bizcocho, Tarta y Huevos para Freidora de Aire", ["Molde Desmontable 18 cm Antiadherente", "Molde Silicona 7 Cavidades Huevos/Muffins", "Molde Flanes y Coulant Acero"]],
  ["product-type", "accesorios-moldes-freidora", "alfombrillas-protectoras-calor-encimera-silestone", "alfombrilla termica freidora de aire encimera", "Mejores Alfombrillas Térmicas Protectoras para Encimeras de Cuarzo", ["Alfombrilla Silicona Ignífuga 40x30 cm", "Base Deslizante Térmica para Airfryer", "Protector Encimera Silestone/Mármol"]],
  ["product-type", "accesorios-moldes-freidora", "pinzas-silicona-brochas-guantes-freidora-de-aire", "pinzas silicona freidora de aire", "Mejores Pinzas de Silicona, Brochas y Guantes para No Rayar la Cesta", ["Pinzas Punta Silicona Acero Inox 23 cm", "Mini Manoplas Silicona Térmicas", "Brocha Silicona Resistente 240°C"]],
  ["product-type", "accesorios-moldes-freidora", "termometros-carne-digitales-inalambricos-airfryer", "termometro carne freidora de aire", "Mejores Termómetros de Carne Digitales e Inalámbricos para Airfryer", ["ThermoPro TP19H Lectura Instantánea", "ThermoPro TempSpike Bluetooth", "Meater Plus Sonda Inalámbrica"]],
  ["product-type", "limpieza-mantenimiento-fallos", "cestas-rejillas-repuesto-cosori-ninja-cecotec", "repuesto cesta rejilla freidora de aire", "Cestas y Rejillas de Repuesto para Cosori, Ninja, Philips y Cecotec", ["Rejilla Crisper Repuesto Cosori 5.5–6L", "Tacos Silicona Repuesto Rejilla Airfryer", "Cesta Repuesto Compatible Ninja Dual"]],
  ["product-type", "accesorios-moldes-freidora", "iman-tabla-tiempos-freidora-de-aire-nevera", "tabla tiempos iman nevera freidora de aire", "Mejores Tablas Magnéticas de Tiempos en Español para la Nevera", ["Imán Guía Tiempos Airfryer en Español", "Libro Recetas Freidora de Aire Español"]],

  // === 24 VS-COMPARISON ===
  ["vs-comparison", "comparativas-freidoras", "cosori-vs-ninja-que-freidora-de-aire-comprar", "cosori vs ninja", "Cosori vs Ninja: Comparativa Completa y Cuál Comprar", ["Cosori TurboBlaze 6L", "Cosori TwinFry 10L", "Ninja Foodi MAX AF400EU", "Ninja MAX PRO 6.2L"]],
  ["vs-comparison", "comparativas-freidoras", "cosori-vs-cecotec-comparativa-freidoras", "cosori vs cecotec", "Cosori vs Cecotec Cecofry: Diferencias Reales en Calidad y Precio", ["Cosori TurboBlaze 6L", "Cosori 5.5L CP158", "Cecotec Bombastik 6000", "Cecotec Dual 9000"]],
  ["vs-comparison", "comparativas-freidoras", "ninja-vs-philips-airfryer-comparativa", "ninja vs philips airfryer", "Ninja vs Philips Airfryer: Duelo en Potencia, Flujo y Durabilidad", ["Ninja Foodi MAX AF400EU", "Ninja MAX PRO 6.2L", "Philips Serie 2000 6.2L", "Philips Serie 3000 Dual 9L"]],
  ["vs-comparison", "comparativas-freidoras", "cosori-vs-philips-airfryer-cual-elegir", "cosori vs philips freidora de aire", "Cosori vs Philips Airfryer: Comparativa Directa de 6 Litros", ["Cosori TurboBlaze 6L", "Philips Airfryer Serie 2000 6.2L NA230", "Philips Serie 3000 XL"]],
  ["vs-comparison", "comparativas-freidoras", "xiaomi-vs-cosori-freidora-de-aire", "xiaomi vs cosori freidora de aire", "Xiaomi Smart Air Fryer vs Cosori: App, Capacidad y Crujiente", ["Xiaomi Smart Air Fryer 6.5L", "Cosori TurboBlaze 6L", "Cosori Dual Blaze 6.4L"]],
  ["vs-comparison", "comparativas-freidoras", "moulinex-vs-cecotec-freidora-de-aire", "moulinex vs cecotec freidora de aire", "Moulinex Easy Fry vs Cecotec Cecofry: Reparabilidad o Litros", ["Moulinex Dual Easy Fry 8.3L", "Moulinex Easy Fry Max 5L", "Cecotec Dual 9000", "Cecotec Bombastik 6000"]],
  ["vs-comparison", "comparativas-freidoras", "cosori-turboblaze-6l-vs-cosori-dual-blaze-6-4l", "cosori turboblaze vs dual blaze", "Cosori TurboBlaze 6L vs Dual Blaze 6.4L: Motor DC o Doble Calor", ["Cosori TurboBlaze 6L CAF-DC601", "Cosori Dual Blaze 6.4L CAF-P583S"]],
  ["vs-comparison", "comparativas-freidoras", "cosori-5-5l-cp158-vs-cosori-turboblaze-6l", "cosori 5.5l vs turboblaze 6l", "Cosori 5.5L (CP158) vs Cosori TurboBlaze 6L: ¿Merece el Salto?", ["Cosori 5.5L CP158-AF", "Cosori TurboBlaze 6L CAF-DC601"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "cosori-twinfry-10l-vs-ninja-flexdrawer-10-4l", "cosori twinfry 10l vs ninja flexdrawer 10.4l", "Cosori TwinFry 10L vs Ninja FlexDrawer 10.4L: Duelo Divisible", ["Cosori Dual Blaze TwinFry 10L", "Ninja Foodi FlexDrawer 10.4L AF500EU"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "cosori-turbo-tower-10-8l-vs-ninja-double-stack-xl", "cosori turbo tower vs ninja double stack xl", "Cosori Turbo Tower 10.8L vs Ninja Double Stack XL 9.5L", ["Cosori Turbo Tower Pro 10.8L", "Ninja Double Stack XL 9.5L SL400EU"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "ninja-af400eu-9-5l-vs-ninja-af300eu-7-6l", "ninja af400eu vs af300eu", "Ninja AF400EU (9.5L) vs Ninja AF300EU (7.6L): Qué Capacidad Elegir", ["Ninja Foodi MAX Dual Zone 9.5L AF400EU", "Ninja Foodi Dual Zone 7.6L AF300EU"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "ninja-af400eu-dual-zone-vs-ninja-double-stack-xl", "ninja af400eu vs double stack xl", "Ninja Dual Zone AF400EU vs Ninja Double Stack XL: Ancha o Alta", ["Ninja Foodi MAX Dual Zone 9.5L AF400EU", "Ninja Double Stack XL 9.5L SL400EU"]],
  ["vs-comparison", "consumo-salud-materiales", "ninja-crispi-cristal-vs-freidora-antiadherente", "ninja crispi vs freidora tradicional", "Ninja CRISPi de Cristal vs Freidora de Cesta Antiadherente", ["Ninja CRISPi FN101 Cristal", "Ninja Air Fryer PRO 4.7L", "Cosori TurboBlaze 6L"]],
  ["vs-comparison", "comparativas-freidoras", "philips-serie-2000-6-2l-vs-cosori-turboblaze-6l", "philips serie 2000 vs cosori turboblaze", "Philips Serie 2000 6.2L vs Cosori TurboBlaze 6L: Cara a Cara", ["Philips Airfryer Serie 2000 6.2L NA230", "Cosori TurboBlaze 6L CAF-DC601"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "philips-serie-3000-dual-9l-vs-ninja-dual-zone-9-5l", "philips dual basket 9l vs ninja af400eu", "Philips Serie 3000 Dual 9L vs Ninja Dual Zone 9.5L: Comparativa", ["Philips Serie 3000 Dual Basket 9L NA352", "Ninja Foodi MAX Dual Zone 9.5L AF400EU"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "cecotec-cecofry-dual-9000-vs-ninja-dual-zone", "cecotec dual 9000 vs ninja dual zone", "Cecotec Cecofry Dual 9000 vs Ninja Dual Zone: ¿Ahorro o Acabados?", ["Cecotec Cecofry Dual 9000", "Ninja Foodi MAX Dual Zone 9.5L AF400EU"]],
  ["vs-comparison", "comparativas-freidoras", "xiaomi-6-5l-vs-cecotec-bombastik-6000", "xiaomi 6.5l vs cecotec bombastik 6000", "Xiaomi Smart Air Fryer 6.5L vs Cecotec Bombastik 6000", ["Xiaomi Smart Air Fryer 6.5L", "Cecotec Cecofry Bombastik 6000"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "moulinex-dual-easy-fry-8-3l-vs-ninja-dual-zone", "moulinex dual easy fry vs ninja dual zone", "Moulinex Dual Easy Fry 8.3L vs Ninja Foodi Dual Zone 9.5L", ["Moulinex Dual Easy Fry & Grill 8.3L", "Ninja Foodi MAX Dual Zone 9.5L AF400EU"]],
  ["vs-comparison", "comparativas-freidoras", "instant-vortex-plus-clearcook-vs-cosori-turboblaze", "instant vortex plus vs cosori turboblaze", "Instant Vortex Plus ClearCook vs Cosori TurboBlaze 6L", ["Instant Vortex Plus 5.7L ClearCook", "Cosori TurboBlaze 6L CAF-DC601"]],
  ["vs-comparison", "comparativas-freidoras", "gourmia-vs-cosori-freidora-de-aire", "gourmia vs cosori air fryer", "Gourmia vs Cosori: Duelo de Superventas en Amazon USA y Latam", ["Gourmia Digital Window 7QT GAF798", "Cosori TurboBlaze 6L", "Cosori Pro II 5.8QT"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "freidora-doble-cesta-vs-una-sola-cesta-grande", "doble cesta vs una sola cesta grande", "Freidora de Aire Doble Cesta vs Una Sola Cesta Grande (XXL)", ["Ninja Foodi MAX Dual Zone 9.5L", "Cosori Dual Blaze TwinFry 10L", "Russell Hobbs SatisFry XXL 8.3L"]],
  ["vs-comparison", "freidoras-doble-cesta-hornos", "freidora-de-aire-cajon-vs-horno-freidora", "freidora de aire cajon vs horno freidora", "Freidora de Aire de Cajón vs Horno Freidora con Puerta", ["Cosori TurboBlaze 6L", "Moulinex Easy Fry Oven & Grill 11L", "Ninja Double Stack XL 9.5L"]],
  ["vs-comparison", "accesorios-moldes-freidora", "molde-de-silicona-vs-papel-pergamino-airfryer", "molde silicona vs papel pergamino freidora aire", "Molde de Silicona vs Papel Pergamino en Freidora de Aire", ["Molde Silicona Platino 20 cm", "Papel Pergamino Cazoleta Perforado"]],
  ["vs-comparison", "accesorios-moldes-freidora", "pulverizador-aceite-cristal-vs-spray-comercial", "pulverizador aceite recargable vs spray comercial", "Pulverizador de Aceite Recargable vs Spray Comercial: Cuidado Teflón", ["Pulverizador Cristal Oscuro 470 ml", "Evo Oil Sprayer Sin Gas"]],
];

// 120 INFORMATIONAL ARTICLES (Google Trends Spanish ES + Latam, zero overlap)
const INFORMATIONAL_RAW = [
  // === 22 CAPACITY, MEASUREMENTS & SIZING GUIDES ===
  ["freidoras-por-capacidad-litros", "que-tamano-freidora-de-aire-comprar-segun-personas", "que tamano de freidora de aire comprar segun personas", "¿Qué Tamaño de Freidora de Aire Comprar Según Personas? Tabla", ["Cosori TurboBlaze 6L", "Ninja Foodi MAX Dual Zone 9.5L"]],
  ["freidoras-por-capacidad-litros", "cuanto-cabe-en-una-freidora-de-aire-de-2-litros", "cuanto cabe en una freidora de aire de 2 litros", "¿Cuánto Cabe en una Freidora de Aire de 2 Litros? Porciones", ["Cosori Mini 2L CAF-LI211"]],
  ["freidoras-por-capacidad-litros", "cuanto-cabe-en-una-freidora-de-aire-de-3-5-y-4-litros", "cuanto cabe en una freidora de aire de 4 litros", "¿Cuánto Cabe en una Freidora de Aire de 3.5 a 4 Litros?", ["Xiaomi Smart Air Fryer Pro 4L", "Cosori Pro LE 4.7L"]],
  ["freidoras-por-capacidad-litros", "cuanto-cabe-en-una-freidora-de-aire-de-5-y-5-5-litros", "cuanto cabe en una freidora de aire de 5.5 litros", "¿Cuánto Cabe en una Freidora de Aire de 5 a 5.5 Litros?", ["Cosori 5.5L CP158-AF", "Moulinex Easy Fry Max 5L"]],
  ["freidoras-por-capacidad-litros", "cuanto-cabe-en-una-freidora-de-aire-de-6-y-6-5-litros", "cuanto cabe en una freidora de aire de 6 litros", "¿Cuánto Cabe en una Freidora de Aire de 6 a 6.5 Litros?", ["Cosori TurboBlaze 6L", "Philips Serie 2000 6.2L"]],
  ["freidoras-por-capacidad-litros", "cuanto-cabe-en-una-freidora-de-aire-de-8-y-9-litros", "cuanto cabe en una freidora de aire de 8 9 litros", "¿Cuánto Cabe en una Freidora de Aire de 8 a 9 Litros?", ["Cecotec Cecofry Dual 9000", "Philips Serie 3000 Dual 9L"]],
  ["freidoras-por-capacidad-litros", "cuanto-cabe-en-una-freidora-de-aire-de-10-a-12-litros", "cuanto cabe en una freidora de aire de 10 litros", "¿Cuánto Cabe en una Freidora de Aire de 10 a 12 Litros?", ["Cosori Dual Blaze TwinFry 10L", "Ninja FlexDrawer 10.4L"]],
  ["freidoras-por-capacidad-litros", "cabe-un-pollo-entero-freidora-de-aire-5-5-o-6-litros", "cabe un pollo entero en freidora de 5.5 litros", "¿Cabe un Pollo Entero en una Freidora de 5.5 o 6 Litros?", ["Cosori TurboBlaze 6L", "Termómetro ThermoPro TP19H"]],
  ["freidoras-por-capacidad-litros", "cesta-cuadrada-vs-redonda-freidora-de-aire-capacidad", "cesta cuadrada vs redonda freidora de aire", "Cesta Cuadrada vs Redonda: Por Qué la Forma Cambia los Litros", ["Cosori TurboBlaze 6L", "Philips Serie 2000 6.2L"]],
  ["freidoras-por-capacidad-litros", "cuanto-espacio-libre-dejar-detras-freidora-de-aire", "cuanto espacio dejar detras de la freidora de aire", "¿Cuánto Espacio Libre Dejar Detrás y Arriba de tu Airfryer?", ["Alfombrilla Silicona Ignífuga 40x30 cm"]],
  ["accesorios-moldes-freidora", "como-medir-cesta-freidora-de-aire-comprar-molde", "como medir cesta freidora de aire molde", "Cómo Medir tu Cesta en cm para Comprar el Molde Exacto", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["accesorios-moldes-freidora", "como-cocinar-en-dos-alturas-con-rejilla-freidora-aire", "cocinar en dos alturas freidora de aire rejilla", "Cómo Cocinar en Dos Alturas con Rejilla sin Dejar Nada Crudo", ["Rejilla Doble Altura Acero 304 20 cm"]],
  ["freidoras-por-capacidad-litros", "por-que-no-llenar-demasiado-cesta-freidora-de-aire", "no llenar cesta freidora de aire regla 2 tercios", "La Regla de los 2/3: Qué Pasa si Apilas Comida en tu Airfryer", ["Cosori Dual Blaze TwinFry 10L"]],
  ["freidoras-doble-cesta-hornos", "como-usar-smart-finish-match-cook-doble-cesta", "como usar smart finish ninja dual zone", "Cómo Usar Smart Finish y Match Cook en Freidoras Doble Cesta", ["Ninja Foodi MAX Dual Zone 9.5L AF400EU"]],
  ["freidoras-por-capacidad-litros", "equivalencia-quarts-a-litros-freidoras-de-aire-usa", "equivalencia quarts a litros freidora de aire", "Equivalencia de Quarts (QT) a Litros en Freidoras de Aire", ["Instant Vortex Plus 5.7L ClearCook", "Gourmia Digital Window 7QT"]],
  ["freidoras-por-capacidad-litros", "cabe-una-pizza-congelada-en-una-freidora-de-aire", "cabe una pizza en freidora de aire", "¿Cabe una Pizza Entera en una Freidora de Aire? Medidas por Litros", ["Moulinex Easy Fry XL Surface 4L", "Cosori Dual Blaze TwinFry 10L"]],
  ["freidoras-por-capacidad-litros", "cuantas-raciones-de-patatas-caben-por-litros-airfryer", "cuantas patatas caben en freidora de aire", "Cuántos Gramos de Patatas Caben por Litros sin Que Queden Blandas", ["Cosori TurboBlaze 6L", "Pulverizador Cristal Oscuro 470 ml"]],
  ["freidoras-doble-cesta-hornos", "batch-cooking-semanal-en-freidora-de-aire-orden-platos", "batch cooking en freidora de aire", "Batch Cooking en Freidora de Aire: Orden de Platos para 5 Días", ["Ninja Foodi MAX Dual Zone 9.5L", "Moldes Silicona Rectangulares Ninja Dual"]],
  ["freidoras-por-capacidad-litros", "como-elegir-freidora-de-aire-para-cocina-pequena-autocaravana", "freidora de aire para autocaravana camper cocina pequena", "Cómo Elegir Freidora de Aire para Cocina Pequeña o Autocaravana", ["Cosori Mini 2L CAF-LI211", "Ninja Double Stack 7.6L"]],
  ["freidoras-doble-cesta-hornos", "cuando-merece-la-pena-comprar-freidora-doble-resistencia", "merece la pena freidora doble resistencia", "¿Cuándo Merece la Pena una Freidora con Doble Resistencia?", ["Cosori Dual Blaze 6.4L", "Cecotec DuoHeat 6500"]],
  ["accesorios-moldes-freidora", "accesorios-freidora-de-aire-que-no-necesitas-comprar", "que accesorios de freidora de aire merecen la pena", "Qué Accesorios de Freidora de Aire Sí Merecen la Pena (y Cuáles No)", ["Pulverizador Aceite Cristal 2 en 1", "Molde Silicona Platino 20 cm"]],
  ["freidoras-por-capacidad-litros", "que-potencia-en-vatios-necesita-una-freidora-de-aire", "que potencia en vatios necesita freidora de aire", "¿Qué Potencia en Vatios (W) Necesita una Freidora Según Litros?", ["Cosori TurboBlaze 6L", "Ninja Air Fryer MAX PRO 6.2L"]],

  // === 18 COOKING TIMES, OVEN CONVERSION & TECHNIQUE ===
  ["tiempos-temperaturas-recetas", "tabla-tiempos-temperaturas-freidora-de-aire-completa", "tabla tiempos temperaturas freidora de aire", "Tabla Completa de Tiempos y Temperaturas para Freidora de Aire", ["Imán Guía Tiempos Airfryer en Español"]],
  ["tiempos-temperaturas-recetas", "como-convertir-recetas-de-horno-a-freidora-de-aire", "convertir recetas de horno a freidora de aire", "Cómo Convertir Cualquier Receta de Horno a Freidora de Aire", ["Molde Desmontable 18 cm Antiadherente"]],
  ["tiempos-temperaturas-recetas", "hay-que-precalentar-la-freidora-de-aire-cuando-si-y-no", "hay que precalentar la freidora de aire", "¿Hay Que Precalentar la Freidora de Aire? Cuándo Sí y Cuándo No", ["Cosori TurboBlaze 6L"]],
  ["tiempos-temperaturas-recetas", "como-cocinar-alimentos-congelados-en-freidora-de-aire", "cocinar congelados en freidora de aire sin descongelar", "Cómo Cocinar Alimentos Congelados Directos en Freidora de Aire", ["Ninja Air Fryer MAX PRO 6.2L"]],
  ["tiempos-temperaturas-recetas", "por-que-queda-seca-la-comida-en-freidora-de-aire", "por que queda seca la comida en freidora de aire", "Por Qué Queda Seca la Comida en la Freidora de Aire y Solución", ["Pulverizador Aceite Cristal 2 en 1", "Termómetro ThermoPro TP19H"]],
  ["tiempos-temperaturas-recetas", "como-conseguir-rebozados-empanados-crujientes-airfryer", "rebozados crujientes en freidora de aire sin harina blanca", "Cómo Conseguir Empanados Crujientes sin Que Quede Harina Blanca", ["Evo Oil Sprayer Sin Gas"]],
  ["tiempos-temperaturas-recetas", "recalentar-comida-en-freidora-de-aire-pizza-pollo-fritos", "recalentar comida en freidora de aire tiempos", "Cómo Recalentar Pizza, Pollo y Fritos en Airfryer sin Resecar", ["Papel Pergamino Cazoleta Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "como-deshidratar-fruta-verdura-en-freidora-de-aire", "deshidratar fruta en freidora de aire", "Cómo Deshidratar Fruta, Tomates y Hierbas en Freidora de Aire", ["Cosori TurboBlaze 6L", "Rejilla Doble Altura Acero 304"]],
  ["tiempos-temperaturas-recetas", "como-hacer-yogur-fermentar-masas-freidora-de-aire", "fermentar masas hacer yogur freidora de aire", "Cómo Fermentar Masa de Pan y Hacer Yogur a 40 °C en Airfryer", ["Xiaomi Smart Air Fryer Pro 4L", "Cosori TurboBlaze 6L"]],
  ["tiempos-temperaturas-recetas", "que-aceite-usar-en-freidora-de-aire-punto-de-humo", "que aceite usar en freidora de aire", "¿Qué Aceite Usar en Freidora de Aire? Guía de Puntos de Humo", ["Pulverizador Cristal Oscuro 470 ml"]],
  ["tiempos-temperaturas-recetas", "errores-principiantes-freidora-de-aire-como-evitarlos", "errores comunes freidora de aire", "10 Errores Típicos al Usar la Freidora de Aire (y Cómo Evitarlos)", ["Pinzas Punta Silicona Acero Inox"]],
  ["tiempos-temperaturas-recetas", "se-puede-cocinar-con-salsas-caldos-en-freidora-de-aire", "cocinar con salsas en freidora de aire", "¿Se Puede Cocinar con Salsas y Guisos en Freidora de Aire?", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "cuanto-aceite-poner-en-la-freidora-de-aire-medida-exacta", "cuanto aceite poner en freidora de aire", "¿Cuánto Aceite Poner en la Freidora de Aire? Dosis por Alimento", ["Evo Oil Sprayer Sin Gas"]],
  ["tiempos-temperaturas-recetas", "como-usar-termostato-sonda-carne-en-freidora-de-aire", "temperatura interna carnes pollo pescado freidora aire", "Temperaturas Internas Seguras para Pollo, Cerdo y Salmón en Airfryer", ["ThermoPro TempSpike Bluetooth", "Ninja AF451EU Smart Cook"]],
  ["tiempos-temperaturas-recetas", "como-saber-cuando-dar-la-vuelta-agitar-cesta-airfryer", "cuando agitar o dar la vuelta comida freidora aire", "Cuándo Agitar o Voltear Alimentos en Freidora de Aire (y Cuándo No)", ["Pinzas Punta Silicona Acero Inox"]],
  ["tiempos-temperaturas-recetas", "como-tostar-pan-gratinar-queso-sin-que-vuele-airfryer", "gratinar queso en freidora de aire sin que vuele", "Cómo Tostar Pan y Gratinar Queso sin Que Vuele a la Resistencia", ["Rejilla Doble Altura Acero 304"]],
  ["tiempos-temperaturas-recetas", "diferencia-funciones-air-fry-roast-bake-max-crisp", "diferencia air fry roast bake max crisp", "Diferencia Entre Air Fry, Roast, Bake, Broil y Max Crisp", ["Ninja Air Fryer MAX PRO 6.2L", "Cosori TurboBlaze 6L"]],
  ["tiempos-temperaturas-recetas", "como-adaptar-tiempos-segun-litros-y-potencia-freidora", "adaptar tiempos segun potencia freidora de aire", "Cómo Ajustar Tiempos si tu Freidora es de 1200W, 1700W o 2400W", ["Cosori TurboBlaze 6L"]],

  // === 46 TRENDING GOOGLE TRENDS RECIPES (SPAIN & LATAM) ===
  ["tiempos-temperaturas-recetas", "patatas-fritas-caseras-crujientes-freidora-de-aire", "patatas fritas caseras freidora de aire", "Patatas Fritas Caseras Crujientes en Freidora de Aire (Sin Secarse)", ["Pulverizador Cristal Oscuro 470 ml"]],
  ["tiempos-temperaturas-recetas", "patatas-congeladas-en-freidora-de-aire-tiempo-temperatura", "patatas congeladas freidora de aire tiempo", "Patatas Congeladas en Freidora de Aire: Tiempo y Cantidad Máxima", ["Cosori TurboBlaze 6L"]],
  ["tiempos-temperaturas-recetas", "boniato-camote-crujiente-en-freidora-de-aire", "boniato camote en freidora de aire", "Boniato o Camote Frito Crujiente en Freidora de Aire sin Quemarse", ["Pulverizador Aceite Cristal 2 en 1"]],
  ["tiempos-temperaturas-recetas", "platano-maduro-y-patacones-en-freidora-de-aire", "platano maduro patacones freidora de aire", "Plátano Maduro y Patacones / Tostones en Freidora de Aire", ["Brocha Silicona Resistente 240°C"]],
  ["tiempos-temperaturas-recetas", "yuca-frita-crujiente-en-freidora-de-aire", "yuca frita en freidora de aire", "Yuca Frita Crujiente en Freidora de Aire (Truco de Cocción Previa)", ["Evo Oil Sprayer Sin Gas"]],
  ["tiempos-temperaturas-recetas", "pollo-entero-asado-jugoso-en-freidora-de-aire", "pollo entero asado freidora de aire tiempo", "Pollo Entero Asado en Freidora de Aire: Tiempos por Peso y Giro", ["Termómetro ThermoPro TP19H", "Cosori TurboBlaze 6L"]],
  ["tiempos-temperaturas-recetas", "alitas-de-pollo-crujientes-freidora-de-aire-truco", "alitas de pollo freidora de aire tiempo", "Alitas de Pollo Ultracrujientes en Freidora de Aire (Truco Levadura)", ["Rejilla Doble Altura Acero 304"]],
  ["tiempos-temperaturas-recetas", "pechuga-de-pollo-jugosa-en-freidora-de-aire", "pechuga de pollo jugosa freidora de aire", "Pechuga de Pollo Jugosa en Freidora de Aire sin Que Quede Seca", ["Termómetro ThermoPro TP19H"]],
  ["tiempos-temperaturas-recetas", "muslos-contramuslos-de-pollo-en-freidora-de-aire", "muslos de pollo freidora de aire tiempo", "Muslos y Contramuslos de Pollo en Freidora de Aire con Piel Crujiente", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "costillas-de-cerdo-barbacoa-en-freidora-de-aire", "costillas barbacoa freidora de aire", "Costillas de Cerdo BBQ Tiernas en Freidora de Aire sin Quemar Salsa", ["Brocha Silicona Resistente 240°C", "Papel Pergamino Cazoleta"]],
  ["tiempos-temperaturas-recetas", "chuletas-de-cerdo-jugosas-en-freidora-de-aire", "chuletas de cerdo freidora de aire", "Chuletas de Cerdo y Lomo en Freidora de Aire: Tiempo y Punto Exacto", ["Moulinex Dual Easy Fry & Grill 8.3L"]],
  ["tiempos-temperaturas-recetas", "solomillo-de-cerdo-en-freidora-de-aire-tiempo", "solomillo de cerdo freidora de aire", "Solomillo de Cerdo Entero o en Medallones en Freidora de Aire", ["ThermoPro TempSpike Bluetooth"]],
  ["tiempos-temperaturas-recetas", "hamburguesas-jugosas-en-freidora-de-aire-tiempo", "hamburguesas en freidora de aire tiempo", "Hamburguesas Jugosas en Freidora de Aire (Frescas y Congeladas)", ["Pinzas Punta Silicona Acero Inox"]],
  ["tiempos-temperaturas-recetas", "albondigas-caseras-en-freidora-de-aire-sin-freir", "albondigas en freidora de aire", "Albóndigas Caseras en Freidora de Aire: Cuántas Caben por Tanda", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "milanesas-filetes-empanados-en-freidora-de-aire", "milanesas en freidora de aire", "Milanesas y Filetes Empanados en Freidora de Aire bien Dorados", ["Pulverizador Cristal Oscuro 470 ml"]],
  ["tiempos-temperaturas-recetas", "croquetas-en-freidora-de-aire-sin-que-se-abran", "croquetas en freidora de aire", "Croquetas en Freidora de Aire: Cómo Evitar Que Se Abran o Queden Pálidas", ["Evo Oil Sprayer Sin Gas"]],
  ["tiempos-temperaturas-recetas", "salmon-en-freidora-de-aire-tiempo-temperatura-jugoso", "salmon en freidora de aire tiempo", "Salmón en Freidora de Aire: Tiempo Exacto para Dejarlo Jugoso", ["Láminas Papel Perforado Redondo 18 cm"]],
  ["tiempos-temperaturas-recetas", "merluza-bacalao-en-freidora-de-aire-sin-secar", "merluza bacalao freidora de aire", "Merluza y Bacalao en Freidora de Aire (Fresco y Congelado)", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "gambones-langostinos-al-ajillo-freidora-de-aire", "gambones langostinos freidora de aire", "Gambones y Langostinos a la Plancha o al Ajillo en Airfryer", ["Pinzas Punta Silicona Acero Inox"]],
  ["tiempos-temperaturas-recetas", "calamares-rabas-crujientes-en-freidora-de-aire", "calamares en freidora de aire", "Calamares y Rabas Crujientes en Freidora de Aire (Truco Aceite)", ["Pulverizador Aceite Cristal 2 en 1"]],
  ["tiempos-temperaturas-recetas", "dorada-lubina-entera-en-freidora-de-aire", "dorada lubina entera freidora de aire", "Dorada o Lubina Entera en Freidora de Aire: Medidas y Tiempo", ["Papel Pergamino Cazoleta Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "huevos-duros-cocidos-en-freidora-de-aire-sin-agua", "huevos duros en freidora de aire", "Huevos Duros y Pasados por Agua en Freidora de Aire (Sin Agua)", ["Molde Silicona 7 Cavidades Huevos/Muffins"]],
  ["tiempos-temperaturas-recetas", "tortilla-de-patatas-en-freidora-de-aire-jugosa", "tortilla de patatas en freidora de aire", "Tortilla de Patatas Jugosa en Freidora de Aire (Qué Molde Usar)", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "garbanzos-crujientes-especiados-freidora-de-aire", "garbanzos crujientes freidora de aire", "Garbanzos Crujientes Especiados en Freidora de Aire (Snack Proteico)", ["Pulverizador Cristal Oscuro 470 ml"]],
  ["tiempos-temperaturas-recetas", "brocoli-coliflor-crujiente-en-freidora-de-aire", "brocoli coliflor freidora de aire", "Brócoli y Coliflor en Freidora de Aire sin Quemar los Ramilletes", ["Cosori TurboBlaze 6L"]],
  ["tiempos-temperaturas-recetas", "calabacin-berenjena-asada-chips-freidora-de-aire", "calabacin berenjena freidora de aire", "Calabacín y Berenjena en Freidora de Aire (Chips y Rellenos)", ["Rejilla Doble Altura Acero 304"]],
  ["tiempos-temperaturas-recetas", "pimientos-asados-en-freidora-de-aire-facil-pelar", "pimientos asados freidora de aire", "Pimientos Asados en Freidora de Aire (Truco para Pelarlos Fácil)", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "esparragos-trigueros-en-freidora-de-aire", "esparragos trigueros freidora de aire", "Espárragos Trigueros en Freidora de Aire en 7 Minutos", ["Pulverizador Aceite Cristal 2 en 1"]],
  ["tiempos-temperaturas-recetas", "champinones-rellenos-en-freidora-de-aire", "champinones rellenos freidora de aire", "Champiñones al Ajillo y Rellenos en Freidora de Aire sin Agua", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "alcachofas-en-freidora-de-aire-crujientes", "alcachofas en freidora de aire", "Alcachofas en Flor Crujientes en Freidora de Aire: Tiempo y Corte", ["Evo Oil Sprayer Sin Gas"]],
  ["tiempos-temperaturas-recetas", "mazorcas-de-maiz-choclo-en-freidora-de-aire", "mazorcas maiz choclo freidora de aire", "Mazorcas de Maíz o Choclo Asado en Freidora de Aire", ["Brocha Silicona Resistente 240°C"]],
  ["tiempos-temperaturas-recetas", "tarta-de-queso-la-vina-en-freidora-de-aire", "tarta de queso freidora de aire", "Tarta de Queso Cremosa Tipo La Viña en Freidora de Aire (Molde 18 cm)", ["Molde Desmontable 18 cm Antiadherente"]],
  ["tiempos-temperaturas-recetas", "bizcocho-esponjoso-en-freidora-de-aire-molde", "bizcocho en freidora de aire", "Bizcocho Esponjoso en Freidora de Aire sin Quemarse por Arriba", ["Molde Desmontable 18 cm Antiadherente"]],
  ["tiempos-temperaturas-recetas", "brownie-coulant-chocolate-en-freidora-de-aire", "brownie coulant freidora de aire", "Brownie y Coulant de Chocolate en Freidora de Aire en Minutos", ["Molde Flanes y Coulant Acero"]],
  ["tiempos-temperaturas-recetas", "manzanas-asadas-en-freidora-de-aire-sin-azucar", "manzanas asadas freidora de aire", "Manzanas Asadas Jugosas en Freidora de Aire en 18 Minutos", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "torrijas-tostadas-francesas-en-freidora-de-aire", "torrijas en freidora de aire", "Torrijas y Tostadas Francesas en Freidora de Aire sin Aceite", ["Láminas Papel Perforado Redondo 18 cm"]],
  ["tiempos-temperaturas-recetas", "croissants-hojaldre-en-freidora-de-aire", "hojaldre croissants freidora de aire", "Croissants y Masa de Hojaldre en Freidora de Aire Bien Subidos", ["Papel Pergamino Cazoleta Cuadrado 20 cm"]],
  ["tiempos-temperaturas-recetas", "pan-casero-y-pan-congelado-en-freidora-de-aire", "hornear pan en freidora de aire", "Cómo Hornear Pan Casero y Barras Congeladas en Freidora de Aire", ["Pulverizador Aceite Cristal 2 en 1"]],
  ["tiempos-temperaturas-recetas", "pizza-casera-y-congelada-en-freidora-de-aire", "hacer pizza en freidora de aire", "Pizza Casera y Refrigerada en Freidora de Aire con Base Crujiente", ["Moulinex Easy Fry XL Surface 4L"]],
  ["tiempos-temperaturas-recetas", "empanadas-empanadillas-en-freidora-de-aire", "empanadas en freidora de aire", "Empanadas y Empanadillas en Freidora de Aire (Dorado Perfecto)", ["Brocha Silicona Resistente 240°C"]],
  ["tiempos-temperaturas-recetas", "tequenos-de-queso-en-freidora-de-aire", "tequenos en freidora de aire", "Tequeños de Queso en Freidora de Aire sin Que Se Escape el Queso", ["Pulverizador Cristal Oscuro 470 ml"]],
  ["tiempos-temperaturas-recetas", "arepas-en-freidora-de-aire-tiempo-temperatura", "arepas en freidora de aire", "Arepas en Freidora de Aire: Crujientes por Fuera y Tiernas Dentro", ["Evo Oil Sprayer Sin Gas"]],
  ["tiempos-temperaturas-recetas", "bacon-torreznos-en-freidora-de-aire-sin-humo", "bacon torreznos freidora de aire sin humo", "Bacon y Torreznos Crujientes en Freidora de Aire sin Humo Blanco", ["Rejilla Doble Altura Acero 304"]],
  ["tiempos-temperaturas-recetas", "salchichas-chorizos-en-freidora-de-aire", "salchichas chorizos freidora de aire", "Salchichas Frescas y Chorizos Criollos en Freidora de Aire", ["Pinzas Punta Silicona Acero Inox"]],
  ["tiempos-temperaturas-recetas", "castanas-asadas-en-freidora-de-aire-sin-explotar", "castanas asadas freidora de aire", "Castañas Asadas en Freidora de Aire Fáciles de Pelar (Sin Explotar)", ["Cosori TurboBlaze 6L"]],
  ["tiempos-temperaturas-recetas", "frutos-secos-tostados-en-freidora-de-aire", "tostar frutos secos freidora de aire", "Almendras, Nueces y Cacahuetes Tostados en Freidora de Aire", ["Molde Silicona Platino Cuadrado 20 cm"]],

  // === 18 CLEANING, NON-STICK CARE & TROUBLESHOOTING ===
  ["limpieza-mantenimiento-fallos", "como-limpiar-resistencia-superior-freidora-de-aire", "como limpiar resistencia freidora de aire", "Cómo Limpiar la Resistencia Superior de tu Airfryer Sin Dañarla", ["Cepillo Silicona Cerdas Suaves Resistencia", "Desengrasante Alimentario Sin Sosa"]],
  ["limpieza-mantenimiento-fallos", "como-quitar-grasa-requemada-pegajosa-cesta-airfryer", "quitar grasa pegada freidora de aire", "Cómo Quitar la Grasa Polimerizada Pegajosa de la Cesta y Rejilla", ["Desengrasante Alimentario Sin Sosa", "Esponjas No-Rayado Antiadherente"]],
  ["limpieza-mantenimiento-fallos", "como-quitar-olor-a-plastico-nuevo-freidora-de-aire", "quitar olor plastico nuevo freidora de aire", "Cómo Quitar el Olor a Plástico Nuevo de una Freidora (Curado)", ["Cosori TurboBlaze 6L"]],
  ["limpieza-mantenimiento-fallos", "por-que-sale-humo-blanco-negro-freidora-de-aire", "por que sale humo freidora de aire", "Por Qué Sale Humo Blanco o Negro de tu Freidora de Aire y Solución", ["Cepillo Silicona Cerdas Suaves Resistencia"]],
  ["limpieza-mantenimiento-fallos", "por-que-spray-aceite-comercial-estropea-teflon-airfryer", "spray aceite comercial dana freidora de aire", "Por Qué el Spray de Aceite con Lecitina Destruye el Antiadherente", ["Pulverizador Cristal Oscuro 470 ml", "Evo Oil Sprayer Sin Gas"]],
  ["limpieza-mantenimiento-fallos", "se-puede-meter-cesta-freidora-de-aire-en-lavavajillas", "meter cesta freidora de aire lavavajillas", "¿Se Puede Meter la Cesta de la Airfryer en el Lavavajillas?", ["Esponjas No-Rayado Antiadherente"]],
  ["limpieza-mantenimiento-fallos", "que-hacer-si-se-pela-antiadherente-freidora-de-aire", "se pela el teflon freidora de aire que hacer", "Qué Hacer si Se Pela el Antiadherente de tu Freidora de Aire", ["Rejilla Crisper Repuesto Cosori 5.5–6L", "Ninja CRISPi FN101 Cristal"]],
  ["limpieza-mantenimiento-fallos", "como-quitar-olor-a-pescado-freidora-de-aire", "quitar olor pescado freidora de aire", "Cómo Eliminar el Olor a Pescado o Fritura de la Freidora de Aire", ["Molde Silicona Platino Cuadrado 20 cm"]],
  ["limpieza-mantenimiento-fallos", "por-que-no-enciende-freidora-de-aire-sensor-cajon", "por que no enciende freidora de aire", "Por Qué No Enciende tu Freidora de Aire: Sensor de Cajón y Fusible", ["Cosori TurboBlaze 6L"]],
  ["limpieza-mantenimiento-fallos", "por-que-salta-diferencial-automatico-con-airfryer", "salta el diferencial al enchufar freidora de aire", "Por Qué Salta el Diferencial con la Freidora de Aire (Solución)", ["Cosori Pro LE 4.7L"]],
  ["limpieza-mantenimiento-fallos", "por-que-vuela-el-papel-a-la-resistencia-airfryer", "se quema el papel en la freidora de aire", "Por Qué Vuela el Papel a la Resistencia (Riesgo de Incendio)", ["Molde Silicona Platino Cuadrado 20 cm", "Papel Pergamino Cazoleta"]],
  ["limpieza-mantenimiento-fallos", "como-limpiar-ventana-cristal-freidora-de-aire", "limpiar cristal ventana freidora de aire", "Cómo Limpiar el Cristal de la Ventana de tu Airfryer Sin Rayarlo", ["Philips Airfryer Serie 2000 6.2L NA230"]],
  ["limpieza-mantenimiento-fallos", "error-e1-e2-e3-cosori-cecotec-ninja-significado", "codigos error e1 e2 e3 freidora de aire", "Códigos de Error E1, E2 y E3 en Cosori, Cecotec y Ninja: Qué Son", ["Cosori TurboBlaze 6L"]],
  ["limpieza-mantenimiento-fallos", "como-cambiar-tacos-goma-silicona-rejilla-airfryer", "tacos goma silicona rejilla freidora de aire", "Tacos de Silicona de la Rejilla: Cómo Reponerlos para No Rayar", ["Tacos Silicona Repuesto Rejilla Airfryer"]],
  ["limpieza-mantenimiento-fallos", "es-seguro-limpiar-freidora-aire-con-agua-jabon-encendida", "limpiar freidora de aire con agua encendida peligro", "El Peligro del Truco Viral de Poner Agua y Jabón Encendida", ["Esponjas No-Rayado Antiadherente"]],
  ["limpieza-mantenimiento-fallos", "por-que-hace-mucho-ruido-ventilador-freidora-aire", "freidora de aire hace mucho ruido ventilador", "Por Qué Hace Ruido el Ventilador de tu Freidora y Cómo Revisarlo", ["Cosori TurboBlaze 6L"]],
  ["limpieza-mantenimiento-fallos", "cuanto-dura-una-freidora-de-aire-vida-util", "cuanto dura una freidora de aire", "Cuánto Dura una Freidora de Aire y Cómo Alargar su Vida Útil", ["Moulinex Easy Fry Max 5L EZ2458"]],
  ["limpieza-mantenimiento-fallos", "como-limpiar-moldes-de-silicona-pegajosos-airfryer", "quitar grasa pegajosa moldes silicona", "Cómo Quitar la Grasa Pegajosa y Olores de los Moldes de Silicona", ["Molde Silicona Platino Cuadrado 20 cm"]],

  // === 16 ELECTRICITY CONSUMPTION, HEALTH, PFAS & SAFE CONTAINERS ===
  ["consumo-salud-materiales", "cuanto-consume-una-freidora-de-aire-kwh-euros", "cuanto consume una freidora de aire", "¿Cuánto Consume una Freidora de Aire en kWh y Dinero al Mes?", ["Cosori TurboBlaze 6L"]],
  ["consumo-salud-materiales", "freidora-de-aire-vs-horno-electrico-consumo-luz", "freidora de aire vs horno consumo electrico", "Freidora de Aire vs Horno Eléctrico: Comparativa Real de Consumo", ["Cosori TurboBlaze 6L", "Ninja Foodi MAX Dual Zone 9.5L"]],
  ["consumo-salud-materiales", "freidora-de-aire-vs-vitroceramica-induccion-microondas", "freidora de aire vs microondas vitroceramica", "Freidora de Aire vs Microondas, Inducción y Horno Sobremesa", ["Philips Airfryer Serie 2000 6.2L"]],
  ["consumo-salud-materiales", "es-saludable-cocinar-en-freidora-de-aire-acrilamida", "es saludable freidora de aire acrilamida", "¿Es Saludable la Freidora de Aire? Acrilamida, Grasas y Nutrición", ["Pulverizador Aceite Cristal 2 en 1"]],
  ["consumo-salud-materiales", "que-son-pfas-pfoa-ptfe-en-freidoras-de-aire", "pfas pfoa ptfe freidoras de aire", "Qué Son los PFAS, PFOA y PTFE en Freidoras de Aire (Guía Clara)", ["Ninja CRISPi FN101 Cristal", "Cosori Turbo Tower Pro Cerámica"]],
  ["consumo-salud-materiales", "que-recipientes-se-pueden-meter-en-freidora-de-aire", "que recipientes se pueden meter en freidora de aire", "Qué Recipientes de Casa Se Pueden Meter en la Freidora de Aire", ["Moldes Pyrex Vidrio Borosilicato", "Molde Silicona Platino Cuadrado 20 cm"]],
  ["consumo-salud-materiales", "que-cosas-nunca-meter-en-freidora-de-aire", "que no se puede meter en freidora de aire", "12 Cosas que Nunca Debes Meter en tu Freidora de Aire", ["Papel Pergamino Cazoleta Cuadrado 20 cm"]],
  ["consumo-salud-materiales", "se-puede-poner-papel-aluminio-en-freidora-de-aire", "se puede usar papel aluminio en freidora de aire", "¿Se Puede Usar Papel Aluminio en la Freidora de Aire? Reglas", ["Láminas Papel Perforado Redondo 18 cm"]],
  ["consumo-salud-materiales", "se-puede-poner-agua-en-freidora-de-aire-evitar-humo", "poner agua en freidora de aire", "¿Se Puede Poner Agua en el Cajón de la Airfryer para Evitar Humo?", ["Philips Serie 5000 Dual Vapor 9L"]],
  ["consumo-salud-materiales", "se-puede-enchufar-freidora-de-aire-a-una-regleta", "enchufar freidora de aire a regleta alargador", "¿Se Puede Enchufar una Freidora de Aire a una Regleta? Seguridad", ["Alfombrilla Silicona Ignífuga 40x30 cm"]],
  ["consumo-salud-materiales", "como-proteger-encimera-silestone-cuarzo-del-calor-airfryer", "freidora de aire quema encimera silestone cuarzo", "Cómo Proteger Encimeras de Silestone o Cuarzo del Calor Airfryer", ["Alfombrilla Silicona Ignífuga 40x30 cm"]],
  ["consumo-salud-materiales", "como-funciona-una-freidora-de-aire-conveccion-rapida", "como funciona una freidora de aire", "Cómo Funciona una Freidora de Aire por Dentro (Motor AC vs DC)", ["Cosori TurboBlaze 6L"]],
  ["consumo-salud-materiales", "diferencia-recubrimiento-ceramico-teflon-acero-airfryer", "ceramica vs teflon vs acero freidora de aire", "Cerámica vs Teflón vs Cristal vs Acero Inoxidable en Airfryers", ["Ninja CRISPi FN101 Cristal", "Cosori Turbo Tower Pro Cerámica"]],
  ["consumo-salud-materiales", "es-seguro-papel-pergamino-blanqueado-sin-blanquear-airfryer", "papel pergamino sin blanquear freidora de aire", "Papel Pergamino Blanqueado vs Sin Blanquear: Cuál Es Más Seguro", ["Pack 200 Papel Cazoleta Cuadrado 20 cm"]],
  ["consumo-salud-materiales", "cuantas-calorias-menos-tiene-comida-en-freidora-de-aire", "cuantas calorias menos freidora de aire", "Cuántas Calorías Menos Tiene Cocinar en Freidora de Aire vs Sartén", ["Pulverizador Cristal Oscuro 470 ml"]],
  ["consumo-salud-materiales", "guia-para-elegir-silicona-platino-sin-bpa-en-cocina", "silicona platino sin bpa freidora de aire", "Cómo Reconocer Silicona Platino 100% Segura y Libre de BPA", ["Molde Silicona Platino Cuadrado 20 cm"]],
];

if (TRANSACTIONAL_RAW.length !== 130) {
  throw new Error(`Expected 130 transactional items, got ${TRANSACTIONAL_RAW.length}`);
}
if (INFORMATIONAL_RAW.length !== 120) {
  throw new Error(`Expected 120 informational items, got ${INFORMATIONAL_RAW.length}`);
}

function addDaysIso(baseIso, days) {
  const d = new Date(`${baseIso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function cleanMeta(raw) {
  if (raw.length <= 155) return raw;
  const cut = raw.slice(0, 154);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 110 ? cut.slice(0, lastSpace) : cut).replace(/[,:;.\s-]+$/, "") + ".";
}

// Build normalized raw items
const allItems = [];
let idCounter = 1;

for (const [subtype, cluster, slug, primaryKeyword, title, models] of TRANSACTIONAL_RAW) {
  const reqImg = Object.prototype.hasOwnProperty.call(IMAGE_BRIEFS, slug);
  allItems.push({
    id: idCounter++,
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      primaryKeyword,
      `${primaryKeyword} amazon`,
      ...(models.slice(0, 2)),
      "freidora de aire litros reales",
    ],
    searchIntentSummary: `Intención comercial (${subtype}) en español orientada a "${primaryKeyword}" analizando modelos y medidas reales en Amazon España y USA/Latinoamérica.`,
    title,
    metaDescription: cleanMeta(`${title}. Capacidad real en litros y cm, porciones sin apilar, tabla comparativa, pros/contras y compra en Amazon ES y USA.`),
    amazonBrandsModels: models,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: reqImg,
    uniqueVisualBrief: reqImg ? IMAGE_BRIEFS[slug] : null,
    seoStatus: "vault",
    releaseAt: LAUNCH_DATE,
    relatedClusterSlugs: [],
    status: "pending",
  });
}

for (const [cluster, slug, primaryKeyword, title, models] of INFORMATIONAL_RAW) {
  allItems.push({
    id: idCounter++,
    type: "informational",
    transactionalSubtype: null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      primaryKeyword,
      `${primaryKeyword} paso a paso`,
      "freidora de aire tiempos y capacidad",
      ...(models.slice(0, 1)),
    ],
    searchIntentSummary: `Intención informativa en español orientada a "${primaryKeyword}" con respuesta directa, tabla útil, medidas reales y recomendación práctica.`,
    title,
    metaDescription: cleanMeta(`${title}. Guía práctica paso a paso con tiempos exactos, capacidad sin apilar, tabla de referencia y consejos reales para España y Latam.`),
    amazonBrandsModels: models,
    minWords: 850,
    targetWords: "900-1300",
    requiresImage: false,
    uniqueVisualBrief: null,
    seoStatus: "vault",
    releaseAt: LAUNCH_DATE,
    relatedClusterSlugs: [],
    status: "pending",
  });
}

// Select EXACTLY 50 Day-1 "indexed" articles:
// 1) All 20 requiresImage transactional articles
// 2) Additional 8 transactional + 22 informational selected Round-Robin across all 8 clusters so every cluster has 6-7 active items Day 1!
const CLUSTERS = [
  "freidoras-por-capacidad-litros",
  "freidoras-doble-cesta-hornos",
  "analisis-marcas-modelos",
  "comparativas-freidoras",
  "accesorios-moldes-freidora",
  "tiempos-temperaturas-recetas",
  "limpieza-mantenimiento-fallos",
  "consumo-salud-materiales",
];

const indexedSlugs = new Set();
const indexedClusterCount = Object.fromEntries(CLUSTERS.map((c) => [c, 0]));

for (const item of allItems) {
  if (item.requiresImage) {
    indexedSlugs.add(item.slug);
    indexedClusterCount[item.cluster]++;
  }
}

// Add 8 non-image transactional articles prioritizing clusters with fewest indexed items
let extraTransNeeded = 8;
while (extraTransNeeded > 0) {
  const sortedClusters = [...CLUSTERS].sort((a, b) => indexedClusterCount[a] - indexedClusterCount[b]);
  let picked = false;
  for (const c of sortedClusters) {
    const cand = allItems.find(
      (i) => i.type === "transactional" && i.cluster === c && !indexedSlugs.has(i.slug)
    );
    if (cand) {
      indexedSlugs.add(cand.slug);
      indexedClusterCount[c]++;
      extraTransNeeded--;
      picked = true;
      break;
    }
  }
  if (!picked) break;
}

// Add 22 pillar informational articles balancing across all 8 clusters (ensure >= 5-6 per cluster)
let extraInfoNeeded = 22;
while (extraInfoNeeded > 0) {
  const sortedClusters = [...CLUSTERS].sort((a, b) => indexedClusterCount[a] - indexedClusterCount[b]);
  let picked = false;
  for (const c of sortedClusters) {
    const cand = allItems.find(
      (i) => i.type === "informational" && i.cluster === c && !indexedSlugs.has(i.slug)
    );
    if (cand) {
      indexedSlugs.add(cand.slug);
      indexedClusterCount[c]++;
      extraInfoNeeded--;
      picked = true;
      break;
    }
  }
  if (!picked) break;
}

for (const item of allItems) {
  if (indexedSlugs.has(item.slug)) {
    item.seoStatus = "indexed";
    item.releaseAt = LAUNCH_DATE;
  } else {
    item.seoStatus = "vault";
  }
}

// Order the 200 vault items Round-Robin across clusters alternating transactional & informational
const vaultTransByCluster = Object.fromEntries(CLUSTERS.map((c) => [c, []]));
const vaultInfoByCluster = Object.fromEntries(CLUSTERS.map((c) => [c, []]));
for (const item of allItems) {
  if (item.seoStatus === "vault") {
    if (item.type === "transactional") vaultTransByCluster[item.cluster].push(item);
    else vaultInfoByCluster[item.cluster].push(item);
  }
}

const vaultOrdered = [];
let wantTrans = true;
let cPointer = 0;
while (vaultOrdered.length < 200) {
  let found = null;
  for (let tries = 0; tries < CLUSTERS.length * 2; tries++) {
    const c = CLUSTERS[(cPointer + tries) % CLUSTERS.length];
    const pool = wantTrans ? vaultTransByCluster[c] : vaultInfoByCluster[c];
    if (pool.length > 0) {
      found = pool.shift();
      cPointer = (cPointer + tries + 1) % CLUSTERS.length;
      break;
    }
  }
  if (!found) {
    // fallback to opposite type
    wantTrans = !wantTrans;
    for (let tries = 0; tries < CLUSTERS.length; tries++) {
      const c = CLUSTERS[(cPointer + tries) % CLUSTERS.length];
      const pool = wantTrans ? vaultTransByCluster[c] : vaultInfoByCluster[c];
      if (pool.length > 0) {
        found = pool.shift();
        cPointer = (cPointer + tries + 1) % CLUSTERS.length;
        break;
      }
    }
  }
  if (!found) break;
  vaultOrdered.push(found);
  wantTrans = !wantTrans;
}

// Distribute 200 vault articles smoothly across 120 days (50 articles per 30 days = 20%/month)
// Pattern per 3-day block: 2, 2, 1 = 5 articles every 3 days -> 50 every 30 days -> 200 in 120 days!
const dayOffsets = [];
for (let day = 1; day <= 120; day++) {
  const quota = day % 3 === 0 ? 1 : 2;
  for (let q = 0; q < quota; q++) dayOffsets.push(day);
}

if (dayOffsets.length !== 200 || vaultOrdered.length !== 200) {
  throw new Error(`Vault schedule mismatch: offsets=${dayOffsets.length}, ordered=${vaultOrdered.length}`);
}

for (let i = 0; i < vaultOrdered.length; i++) {
  vaultOrdered[i].releaseAt = addDaysIso(LAUNCH_DATE, dayOffsets[i]);
}

// Assign relatedClusterSlugs strictly pointing ONLY to items with releaseAt <= own releaseAt
const indexedItems = allItems.filter((a) => a.seoStatus === "indexed");
for (const item of allItems) {
  const sameClusterEligible = allItems.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  const crossClusterIndexed = indexedItems.filter(
    (other) => other.slug !== item.slug && other.cluster !== item.cluster
  );
  const picked = [];
  // Prefer Day-1 pillar transactional + informational in same cluster first
  const sameSorted = [...sameClusterEligible].sort((a, b) => {
    if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return a.id - b.id;
  });
  for (const s of sameSorted) {
    if (picked.length < 4) picked.push(s.slug);
  }
  for (const c of crossClusterIndexed) {
    if (picked.length < 6) picked.push(c.slug);
  }
  item.relatedClusterSlugs = picked;
}

// Re-sort plan: Day-1 image articles first, then remaining Day-1 indexed, then vault in chronological releaseAt order
allItems.sort((a, b) => {
  if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
  if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
  if (a.releaseAt !== b.releaseAt) return a.releaseAt.localeCompare(b.releaseAt);
  return a.id - b.id;
});
allItems.forEach((item, idx) => {
  item.id = idx + 1;
});

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(
  OUT_PATH,
  "[\n" + allItems.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n",
  "utf8"
);

console.log(`Generated data/seo-plan.json with ${allItems.length} entries.`);
console.log("Day-1 indexed per cluster:", indexedClusterCount);
console.log(`Vault range: ${vaultOrdered[0].releaseAt} to ${vaultOrdered[vaultOrdered.length - 1].releaseAt}`);
