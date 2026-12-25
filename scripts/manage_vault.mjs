#!/usr/bin/env node
/**
 * Vault Management CLI for CuantoCabeEnMiFreidora.com
 * Commands:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const todayIso = new Date().toISOString().slice(0, 10);

function isPublished(item) {
  return item.seoStatus === "indexed" || (item.seoStatus === "vault" && todayIso >= item.releaseAt);
}

function cmdStatus() {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const active = plan.filter(isPublished);
  const inVault = plan.filter((p) => !isPublished(p));
  const completed = plan.filter((p) => p.status === "completed");

  console.log("=== VAULT STATUS (CuantoCabeEnMiFreidora.com) ===");
  console.log(`Date: ${todayIso}`);
  console.log(`Total planned: ${plan.length} | Completed on disk: ${completed.length}`);
  console.log(`Active / Indexable today: ${active.length} (${((active.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Still in Vault (noindex): ${inVault.length} (${((inVault.length / plan.length) * 100).toFixed(1)}%)`);

  const byMonth = {};
  for (const item of plan) {
    const m = (item.releaseAt || "unknown").slice(0, 7);
    if (!byMonth[m]) byMonth[m] = { total: 0, indexed: 0, vault: 0 };
    byMonth[m].total++;
    if (item.seoStatus === "indexed") byMonth[m].indexed++;
    else byMonth[m].vault++;
  }
  console.log("\nMonthly Release Schedule:");
  for (const [m, stats] of Object.entries(byMonth).sort()) {
    console.log(`  ${m}: ${stats.total} articles (day-1 indexed: ${stats.indexed}, vault drip: ${stats.vault})`);
  }
}

function cmdRelease(count) {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const upcoming = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  if (upcoming.length === 0) {
    console.log("No remaining vault articles to release.");
    return;
  }

  const slugSet = new Set(upcoming.map((u) => u.slug));
  for (const item of plan) {
    if (slugSet.has(item.slug)) {
      item.seoStatus = "indexed";
      item.releaseAt = todayIso;
    }
  }
  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n",
    "utf8"
  );

  for (const slug of slugSet) {
    const fp = path.join(ARTICLES_DIR, `${slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  console.log(`Released ${upcoming.length} vault articles immediately (releaseAt=${todayIso}). Run scripts/rebuild-article-index.mjs next.`);
}

const args = process.argv.slice(2);
if (args[0] === "release") {
  const idx = args.indexOf("--count");
  const n = idx >= 0 ? Number(args[idx + 1]) : 10;
  cmdRelease(Number.isFinite(n) && n > 0 ? n : 10);
} else {
  cmdStatus();
}
