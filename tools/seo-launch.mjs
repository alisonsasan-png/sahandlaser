// tools/seo-launch.mjs — launch-readiness SEO control for previews 21-24.
//
//   node tools/seo-launch.mjs status    (default) report robots + sitemap state
//   node tools/seo-launch.mjs preview   force noindex,follow (safe default)
//   node tools/seo-launch.mjs sitemap   (re)build sitemap.xml only
//   node tools/seo-launch.mjs live      index,follow + (re)build sitemap.xml
//
// The previews ship as noindex until the owner explicitly launches. `live`
// makes every page indexable and writes a per-preview sitemap.xml listing the
// canonical, indexable URLs (static pages, product SKUs, services, categories,
// articles). It never touches preview-19 and never deletes a file.
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// Default launch set is 21-24; pass a preview number as argv[3] to target one
// (e.g. `sitemap 20` for the SPA preview that reuses preview-19/data.js).
const PREVIEWS = process.argv[3] ? [process.argv[3]] : ["21", "22", "23", "24"];
const BASE = "https://alisonsasan-png.github.io/sahandlaser";

const NOINDEX = '<meta name="robots" content="noindex,follow">';
const INDEX =
  '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">';
const ROBOTS_RE = /<meta name="robots" content="[^"]*">/g;

// Root pages that are query-driven shells or non-indexable; they are represented
// in the sitemap through their canonical URLs instead of by filename.
const SKIP_ROOT = new Set([
  "index.html", "404.html", "manager-report.html", "product.html",
  "article.html", "service.html", "application.html", "media.html",
]);

function walkHtml(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "assets" || e.name === "translations") continue;
      walkHtml(p, out);
    } else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

// Internal pages must never be indexed, whatever the launch mode.
const ALWAYS_NOINDEX = new Set(["manager-report.html"]);

function setRobots(files, replacement) {
  let changed = 0;
  for (const f of files) {
    const base = f.split(/[\\/]/).pop();
    const value = ALWAYS_NOINDEX.has(base) ? NOINDEX : replacement;
    const s = readFileSync(f, "utf8");
    let next;
    if (/<meta name="robots"/.test(s)) next = s.replace(ROBOTS_RE, value);
    else next = s.replace(/<head[^>]*>/i, (m) => m + value);
    if (next !== s) { writeFileSync(f, next); changed++; }
  }
  return changed;
}

function countRobots(files) {
  const counts = { index: 0, noindex: 0, none: 0 };
  for (const f of files) {
    const s = readFileSync(f, "utf8");
    const m = s.match(/<meta name="robots" content="([^"]*)">/);
    if (!m) counts.none++;
    else if (m[1].startsWith("noindex")) counts.noindex++;
    else counts.index++;
  }
  return counts;
}

const XML = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function loadData(n) {
  globalThis.window = globalThis.window || {};
  globalThis.window.SAHAND_DATA = undefined;
  let file = join(ROOT, `preview-${n}`, "data.js");
  if (!existsSync(file)) file = join(ROOT, "preview-19", "data.js");
  await import(pathToFileURL(file).href);
  return globalThis.window.SAHAND_DATA || {};
}

async function buildSitemap(n) {
  const dir = join(ROOT, `preview-${n}`);
  const urls = [`${BASE}/preview-${n}/`];
  const D = await loadData(n);

  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isFile() && e.name.endsWith(".html") && !SKIP_ROOT.has(e.name)) {
      urls.push(`${BASE}/preview-${n}/${e.name}`);
    }
  }
  const productsDir = join(dir, "products");
  if (existsSync(productsDir)) {
    for (const e of readdirSync(productsDir)) {
      if (e.endsWith(".html")) urls.push(`${BASE}/preview-${n}/products/${e}`);
    }
  }
  const servicesDir = join(dir, "services");
  if (existsSync(servicesDir)) {
    for (const e of readdirSync(servicesDir)) {
      if (e.endsWith(".html")) urls.push(`${BASE}/preview-${n}/services/${e}`);
    }
  }
  const cats = new Set((D.products || []).map((p) => p.cat).filter(Boolean));
  for (const c of [...cats].sort()) urls.push(`${BASE}/preview-${n}/products.html?cat=${c}`);
  // SPA-only previews (20 and the early 3-10 concepts) render products via
  // product.html?code=, not static /products/<code>.html files, so add those
  // canonical URLs explicitly.
  if (n === "20" || !existsSync(productsDir))
    for (const p of D.products || []) urls.push(`${BASE}/preview-${n}/product.html?code=${p.code}`);
  for (const a of D.articles || []) urls.push(`${BASE}/preview-${n}/article.html?id=${a.id}`);

  const { mtime } = statSync(join(dir, "index.html"));
  const lastmod = new Date(mtime).toISOString().slice(0, 10);
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${XML(u)}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n") +
    "\n</urlset>\n";
  writeFileSync(join(dir, "sitemap.xml"), body);
  return urls.length;
}

const mode = (process.argv[2] || "status").toLowerCase();
const allFiles = PREVIEWS.map((n) => ({ n, files: walkHtml(join(ROOT, `preview-${n}`)) }));

if (mode === "status") {
  for (const { n, files } of allFiles) {
    const c = countRobots(files);
    const sm = existsSync(join(ROOT, `preview-${n}`, "sitemap.xml")) ? "sitemap.xml ✓" : "sitemap.xml ✗";
    console.log(`preview-${n}: ${files.length} html · index=${c.index} noindex=${c.noindex} none=${c.none} · ${sm}`);
  }
} else if (mode === "preview") {
  for (const { n, files } of allFiles) console.log(`preview-${n}: robots -> noindex (${setRobots(files, NOINDEX)} files)`);
} else if (mode === "sitemap") {
  for (const n of PREVIEWS) console.log(`preview-${n}: sitemap.xml (${await buildSitemap(n)} urls)`);
} else if (mode === "live") {
  for (const { n, files } of allFiles) {
    console.log(`preview-${n}: robots -> index (${setRobots(files, INDEX)} files) · sitemap ${await buildSitemap(n)} urls`);
  }
} else {
  console.error(`unknown mode: ${mode} (use status|preview|sitemap|live)`);
  process.exit(1);
}
