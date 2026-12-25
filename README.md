# CuantoCabeEnMiFreidora.com

Guía especializada en español sobre freidoras de aire (*air fryers*) y cocina doméstica. Incorpora una **Calculadora Interactiva 3 en 1** (capacidad en litros, medidas internas en `cm` y porciones reales sin apilar; tiempos de cocción de 48 alimentos y conversor de horno tradicional; consumo eléctrico en `kWh` y ahorro frente al horno) junto con comparativas de modelos y accesorios reales en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`).
- **Diseño Home:** Adaptación *"Golden Crisp & Terracotta Kitchen"* del estilo Juno (`motionsites.ai/design/protein-iced-tea` vía `QuePilaLleva.com`) + ingeniería de retención (`prunex1.com`).
- **Artículos totales:** **250** únicos y sin canibalización (**130** transaccionales + **120** informativos basados en tendencias Google Trends España y Latinoamérica).
- **Imágenes WebP:** Exactamente **20** fotografías realistas `< 100 KB` (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, compresión `sharp`) exclusivamente en los 20 artículos transaccionales destacados de la Ola Inicial.
- **Bóveda ISR (`revalidate = 86400`, costo \$0):** **50** artículos activos el Día 1 (20%) + **200** artículos en bóveda (80%) liberados automáticamente día a día (20% mensual = 50/mes entre `2026-12-26` y `2027-04-24`, con soporte `VAULT_PAUSE_UNTIL`).
- **Chat Online en Español:** Modelo `gpt-4o-mini` conectado a Supabase (`cuantocabeenmifreidora-chat`) e integrado en `charlielingan.com/admin`.

## Comandos Útiles
- `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda y calendario mensual.
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de bóveda.
- `node scripts/validate-articles.mjs` — Validación de palabras mínimas (`>= 1,100` trans / `>= 850` info), tablas, productos Amazon, FAQs y cero clichés.
- `node scripts/audit-site.mjs` — Auditoría integral SEO, imágenes `< 100 KB`, AdSense, Amazon y página del propietario.

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`).
