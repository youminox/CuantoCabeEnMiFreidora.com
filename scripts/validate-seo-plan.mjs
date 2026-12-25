#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for data/seo-plan.json (CuantoCabeEnMiFreidora.com)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const VALID_SUBTYPES = new Set(["single-product", "brand", "product-type", "top-ranking", "vs-comparison"]);
const VALID_CLUSTERS = new Set([
  "freidoras-por-capacidad-litros",
  "freidoras-doble-cesta-hornos",
  "analisis-marcas-modelos",
  "comparativas-freidoras",
  "accesorios-moldes-freidora",
  "tiempos-temperaturas-recetas",
  "limpieza-mantenimiento-fallos",
  "consumo-salud-materiales",
]);

if (plan.length !== 250) errors.push(`Expected 250 plan items, got ${plan.length}`);

const trans = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
const withImg = plan.filter((p) => p.requiresImage);

if (trans.length !== 130) errors.push(`Expected 130 transactional, got ${trans.length}`);
if (info.length !== 120) errors.push(`Expected 120 informational, got ${info.length}`);
if (indexed.length !== 50) errors.push(`Expected 50 Day-1 indexed (20%), got ${indexed.length}`);
if (vault.length !== 200) errors.push(`Expected 200 vault (80%), got ${vault.length}`);
if (withImg.length !== 20) errors.push(`Expected exactly 20 requiresImage=true, got ${withImg.length}`);

const slugSet = new Set();
const kwSet = new Set();
const titleSet = new Set();
const descSet = new Set();
const planMap = new Map(plan.map((p) => [p.slug, p]));
const indexedByCluster = {};

for (const item of plan) {
  if (slugSet.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugSet.add(item.slug);

  const kw = (item.primaryKeyword || "").toLowerCase().trim();
  if (!kw || kwSet.has(kw)) errors.push(`Duplicate/empty primaryKeyword: ${kw}`);
  kwSet.add(kw);

  const t = (item.title || "").toLowerCase().trim();
  if (!t || titleSet.has(t)) errors.push(`Duplicate/empty title: ${item.title}`);
  titleSet.add(t);

  const d = (item.metaDescription || "").toLowerCase().trim();
  if (!d || descSet.has(d)) errors.push(`Duplicate/empty metaDescription: ${item.slug}`);
  descSet.add(d);

  if (!VALID_CLUSTERS.has(item.cluster)) errors.push(`Invalid cluster "${item.cluster}" on ${item.slug}`);

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}`);
    }
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 1) {
      errors.push(`Missing amazonBrandsModels on ${item.slug}`);
    }
    if (item.minWords < 1100) errors.push(`minWords < 1100 on ${item.slug}`);
  } else {
    if (item.requiresImage) errors.push(`Informational article cannot have requiresImage=true: ${item.slug}`);
    if (item.minWords < 850) errors.push(`minWords < 850 on ${item.slug}`);
  }

  if (item.requiresImage && item.seoStatus !== "indexed") {
    errors.push(`Image article MUST be Day-1 indexed: ${item.slug}`);
  }

  if (item.seoStatus === "indexed") {
    indexedByCluster[item.cluster] = (indexedByCluster[item.cluster] || 0) + 1;
  }

  for (const rel of item.relatedClusterSlugs || []) {
    const target = planMap.get(rel);
    if (!target) errors.push(`Broken relatedClusterSlug "${rel}" in ${item.slug}`);
    else if (target.releaseAt > item.releaseAt) {
      errors.push(`Forward vault link: ${item.slug} (${item.releaseAt}) -> ${rel} (${target.releaseAt})`);
    }
  }
}

for (const c of VALID_CLUSTERS) {
  if ((indexedByCluster[c] || 0) < 3) {
    errors.push(`Cluster ${c} has fewer than 3 Day-1 indexed articles (${indexedByCluster[c] || 0})`);
  }
}

// Check smooth daily vault distribution (max 3/day)
const byDay = {};
for (const v of vault) {
  byDay[v.releaseAt] = (byDay[v.releaseAt] || 0) + 1;
}
for (const [day, cnt] of Object.entries(byDay)) {
  if (cnt > 3) errors.push(`Vault spike on ${day}: ${cnt} articles`);
}

console.log("=== SEO PLAN AUDIT (CuantoCabeEnMiFreidora.com) ===");
console.log(`Total: ${plan.length} (130 trans, 120 info) | Day-1 Indexed: ${indexed.length} | Vault: ${vault.length} | Images: ${withImg.length}`);
console.log("Day-1 indexed per cluster:", indexedByCluster);
if (errors.length > 0) {
  console.error(`\nPLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN AUDIT PASSED (0 errors, 0 cannibalization, 0 forward links).");
