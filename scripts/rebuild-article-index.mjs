#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json from src/content/articles/*.json
 * Also syncs wordCount accurately and updates data/seo-plan.json completed statuses.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

export function countArticleWords(art) {
  const parts = [art.title, art.metaDescription, art.directAnswer];
  if (Array.isArray(art.verdictBullets)) parts.push(...art.verdictBullets);
  if (art.comparisonTable) {
    if (art.comparisonTable.caption) parts.push(art.comparisonTable.caption);
    if (Array.isArray(art.comparisonTable.headers)) parts.push(...art.comparisonTable.headers);
    if (Array.isArray(art.comparisonTable.rows)) {
      for (const r of art.comparisonTable.rows) parts.push(...r);
    }
  }
  for (const p of art.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, p.capacityOrFormat, p.powerOrTemp, p.coatingOrMaterial);
    if (Array.isArray(p.keySpecs)) parts.push(...p.keySpecs);
    if (Array.isArray(p.pros)) parts.push(...p.pros);
    if (Array.isArray(p.cons)) parts.push(...p.cons);
  }
  for (const s of art.sections || []) {
    parts.push(s.heading);
    if (Array.isArray(s.paragraphs)) parts.push(...s.paragraphs);
    if (Array.isArray(s.bullets)) parts.push(...s.bullets);
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      if (s.table.caption) parts.push(s.table.caption);
      if (Array.isArray(s.table.headers)) parts.push(...s.table.headers);
      if (Array.isArray(s.table.rows)) {
        for (const r of s.table.rows) parts.push(...r);
      }
    }
  }
  for (const f of art.faqs || []) {
    parts.push(f.question, f.answer);
  }
  const text = parts.filter(Boolean).join(" ").trim();
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

fs.mkdirSync(ARTICLES_DIR, { recursive: true });
const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
const index = [];
const completedSlugs = new Set();

for (const f of files) {
  const fp = path.join(ARTICLES_DIR, f);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const realWords = countArticleWords(art);
  if (art.wordCount !== realWords) {
    art.wordCount = realWords;
    art.readTime = `${Math.max(4, Math.ceil(realWords / 210))} min de lectura`;
    fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
  }
  completedSlugs.add(art.slug);
  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype || null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: art.wordCount,
    requiresImage: Boolean(art.requiresImage),
    image: art.image || null,
    imageWidth: art.imageWidth || null,
    imageHeight: art.imageHeight || null,
    imageAlt: art.imageAlt || null,
    readTime: art.readTime,
    seoStatus: art.seoStatus,
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt || art.releaseAt,
    updatedAt: art.updatedAt || art.releaseAt,
  });
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2) + "\n", "utf8");

if (fs.existsSync(PLAN_PATH)) {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  for (const item of plan) {
    if (completedSlugs.has(item.slug)) item.status = "completed";
  }
  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n",
    "utf8"
  );
}

console.log(`Rebuilt data/article-index.json (${index.length} articles indexed).`);
