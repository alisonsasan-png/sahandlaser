// tools/build-reference.mjs — generate machine-readable reference files for
// previews 21-24 from preview-23/data.js:
//   - llms.txt        : concise, link-first index for LLM/AI agents
//   - llms-full.txt   : full product + article text (long-context reference)
//   - feed.xml        : RSS 2.0 feed of the article library
// It also injects a <link rel="alternate" … rss+xml> into every HTML head
// (idempotent, relative path resolved per directory depth).
// Nothing is ever deleted; running it twice yields byte-identical output.
//
//   node tools/build-reference.mjs            # build for 21..24
//   node tools/build-reference.mjs 23         # build for one preview
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "https://alisonsasan-png.github.io/sahandlaser";
// Product URL scheme differs per preview: 21-24 use static /products/<code>.html,
// preview-20 is an SPA that renders product.html?code=<code>.
let PRODUCT_PATH = (code) => "products/" + code + ".html";
const ARG = process.argv[2];
const PREVIEWS = ARG ? [ARG] : ["21", "22", "23", "24"];

const CATS = [
  ["cutting", "برش لیزر فایبر", "Fiber laser cutting"],
  ["welding", "جوش لیزر", "Laser welding"],
  ["marking", "حکاکی و مارکینگ", "Laser marking & engraving"],
  ["cleaning", "تمیزکاری لیزری", "Laser cleaning"],
  ["source", "سورس لیزر", "Laser sources"],
  ["head", "هد و کنترلر", "Laser heads & controllers"],
  ["parts", "چیلر و قطعات", "Chillers & parts"],
  ["consumables", "نازل و مواد مصرفی", "Nozzles & consumables"],
];

const TEL_FA = "۰۳۱-۳۱۳۲۰۰۱۲";
const TEL = "+983131320012";
const ADDRESS = "اصفهان، خیابان خیام، خیابان عطاءالملک، بلوک ۲۴، پلاک ۳۳";

function loadData(preview) {
  let file = join(ROOT, "preview-" + preview, "data.js");
  // preview-19/20 are SPAs; preview-20 has no data.js of its own and reuses 19.
  if (!existsSync(file)) file = join(ROOT, "preview-19", "data.js");
  const raw = readFileSync(file, "utf8");
  const js = raw.replace(/^\uFEFF/, "").replace("window.SAHAND_DATA", "SAHAND_DATA");
  // eslint-disable-next-line no-new-func
  return new Function(js + ";return SAHAND_DATA;")();
}

const enc = (s) => String(s == null ? "" : s);
const clean = (s) => enc(s).replace(/\s+/g, " ").trim();
const xmlEsc = (s) =>
  enc(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

function buildLlms(site, data) {
  const byCat = (c) => data.products.filter((p) => p.cat === c);
  const L = [];
  L.push("# سهند لیزر — Sahand Laser");
  L.push("");
  L.push(
    "> تأمین‌کننده و تولیدکنندهٔ دستگاه‌های لیزر صنعتی در ایران (اصفهان): برش لیزر فایبر، جوش لیزر، حکاکی و مارکینگ، تمیزکاری لیزری، سورس لیزر، هد و کنترلر، چیلر و قطعات، نازل و مواد مصرفی."
  );
  L.push(
    "> Iranian supplier of industrial laser equipment (Isfahan): fiber laser cutting, laser welding, marking & engraving, laser cleaning, laser sources, heads & controllers, chillers, nozzles & consumables. Reference data for machine selection, process guidance and after-sales support."
  );
  L.push("");
  L.push("## تماس / Contact");
  L.push("- وب‌سایت / Website: https://sahandlaser.com");
  L.push("- پیش‌نمایش / Preview: " + site + "/");
  L.push("- تلفن / Phone: " + TEL_FA + " (" + TEL + ")");
  L.push("- واتساپ / WhatsApp: https://wa.me/983131320012");
  L.push("- نشانی / Address: " + ADDRESS);
  L.push("");
  L.push("## صفحات کلیدی / Key pages");
  L.push("- راهنمای فنی و اطلس لیزری / Technical atlas: " + site + "/atlas.html");
  L.push("- راهنمای انتخاب دستگاه / Machine chooser: " + site + "/chooser.html");
  L.push("- مقایسهٔ فناوری‌ها / Compare: " + site + "/compare.html");
  L.push("- کاربردها / Applications: " + site + "/applications.html");
  L.push("- مقاله‌ها / Articles: " + site + "/articles.html");
  L.push("- دانلودها (نرم‌افزار و کاتالوگ) / Downloads: " + site + "/downloads.html");
  L.push("- نمونه‌کارها / Portfolio: " + site + "/gallery.html");
  L.push("- نمایندگی‌ها و برندها / Brands: " + site + "/brands.html");
  L.push("- درباره ما / About: " + site + "/about.html");
  L.push("- تماس / Contact: " + site + "/contact.html");
  L.push("");
  L.push("## دسته‌بندی محصولات / Categories");
  for (const [cat, fa, en] of CATS) {
    const list = byCat(cat);
    if (!list.length) continue;
    L.push("- " + fa + " / " + en + " (" + list.length + ") — " + site + "/products.html?cat=" + cat);
  }
  L.push("");
  L.push("## محصولات / Products (" + data.products.length + ")");
  for (const [cat, fa] of CATS.map(([c, f]) => [c, f])) {
    const list = byCat(cat);
    if (!list.length) continue;
    L.push("### " + fa);
    for (const p of list) {
      L.push("- " + p.code + " — " + clean(p.name) + " — " + site + "/" + PRODUCT_PATH(p.code));
    }
  }
  L.push("");
  L.push("## مقاله‌ها / Articles (" + data.articles.length + ")");
  for (const a of data.articles) {
    L.push("- " + clean(a.title) + " — " + site + "/article.html?id=" + a.id);
  }
  L.push("");
  L.push("## فایل‌های مرجع / Reference files");
  L.push("- نسخهٔ کامل متن‌ها / Full text: " + site + "/llms-full.txt");
  L.push("- فید مقاله‌ها / Article feed: " + site + "/feed.xml");
  L.push("- نقشهٔ سایت / Sitemap: " + site + "/sitemap.xml");
  L.push("");
  return L.join("\n");
}

function buildLlmsFull(site, data) {
  const L = [];
  L.push("# سهند لیزر — Sahand Laser · متن کامل مرجع / Full reference text");
  L.push("");
  L.push("منبع ماشین‌خوانِ محصولات، مشخصات، معیارهای انتخاب و مقاله‌های فنی سهند لیزر.");
  L.push("Machine-readable dump of Sahand Laser products, specifications, selection criteria and technical articles.");
  L.push("");
  L.push("تماس / Contact: " + TEL_FA + " · " + TEL + " · https://wa.me/983131320012 · " + ADDRESS);
  L.push("");
  L.push("## محصولات / Products");
  L.push("");
  for (const [cat, fa, en] of CATS) {
    const list = data.products.filter((p) => p.cat === cat);
    if (!list.length) continue;
    L.push("### " + fa + " / " + en);
    L.push("");
    for (const p of list) {
      L.push("#### " + p.code + " — " + clean(p.name));
      L.push("URL: " + site + "/" + PRODUCT_PATH(p.code));
      if (p.summary) L.push("خلاصه: " + clean(p.summary));
      if (Array.isArray(p.specs) && p.specs.length) {
        for (const s of p.specs) {
          const name = Array.isArray(s) ? s[0] : s.name;
          const value = Array.isArray(s) ? s[1] : s.value;
          if (name && value) L.push("- " + clean(name) + ": " + clean(value));
        }
      }
      if (p.selectionCriteria) L.push("معیار انتخاب: " + clean(p.selectionCriteria));
      if (Array.isArray(p.applications) && p.applications.length)
        L.push("کاربردها: " + p.applications.map(clean).join("؛ "));
      L.push("");
    }
  }
  L.push("## مقاله‌ها / Articles");
  L.push("");
  for (const a of data.articles) {
    L.push("### " + clean(a.title));
    L.push("URL: " + site + "/article.html?id=" + a.id);
    for (const para of a.paragraphs || []) L.push(clean(para));
    L.push("");
  }
  return L.join("\n");
}

function buildFeed(site, data, buildDate) {
  const items = data.articles
    .map((a) => {
      const desc = clean((a.paragraphs || [])[0] || a.title);
      return [
        "    <item>",
        "      <title>" + xmlEsc(a.title) + "</title>",
        "      <link>" + site + "/article.html?id=" + xmlEsc(a.id) + "</link>",
        '      <guid isPermaLink="true">' + site + "/article.html?id=" + xmlEsc(a.id) + "</guid>",
        "      <description>" + xmlEsc(desc) + "</description>",
        "      <pubDate>" + buildDate + "</pubDate>",
        "    </item>",
      ].join("\n");
    })
    .join("\n");
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n' +
    "  <channel>\n" +
    "    <title>مقاله‌های فنی سهند لیزر</title>\n" +
    "    <link>" + site + "/articles.html</link>\n" +
    '    <atom:link href="' + site + '/feed.xml" rel="self" type="application/rss+xml"/>\n' +
    "    <description>راهنماهای فنی برش، جوش، حکاکی، تمیزکاری و انتخاب دستگاه لیزر صنعتی — سهند لیزر.</description>\n" +
    "    <language>fa-IR</language>\n" +
    "    <lastBuildDate>" + buildDate + "</lastBuildDate>\n" +
    items + "\n" +
    "  </channel>\n" +
    "</rss>\n"
  );
}

const RSS_LINK_RE = /<link[^>]+rel="alternate"[^>]*application\/rss\+xml[^>]*>/i;

function injectFeedLink(dir) {
  let changed = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "assets" || e.name === "translations") continue;
      changed += injectFeedLink(p);
    } else if (e.name.endsWith(".html")) {
      const s = readFileSync(p, "utf8");
      // Pages with <base href="../"> resolve relative URLs from the preview
      // root already, so they must use a bare "feed.xml" (a "../" prefix would
      // escape the preview directory).
      const hasBase = /<base[^>]+href\s*=\s*"[^"]*"/i.test(s);
      const depth = hasBase ? 0 : relative(dir_base(dir), p).split(/[\\/]/).length - 1;
      const href = "../".repeat(depth) + "feed.xml";
      const tag =
        '<link rel="alternate" type="application/rss+xml" title="مقاله‌های فنی سهند لیزر" href="' +
        href +
        '">';
      const next = RSS_LINK_RE.test(s)
        ? s.replace(RSS_LINK_RE, tag)
        : s.replace(/<head([^>]*)>/i, (m) => m + tag);
      if (next !== s) {
        writeFileSync(p, next);
        changed++;
      }
    }
  }
  return changed;
}

// dir_base returns the preview root for a nested path (set per preview run).
let currentRoot = ".";
function dir_base(_inner) {
  return currentRoot;
}

function build(preview) {
  const root = join(ROOT, "preview-" + preview);
  if (!existsSync(join(root, "data.js")) && !existsSync(join(ROOT, "preview-19", "data.js"))) return null;
  // Previews without a static products/ folder (SPA-only, e.g. 20 and the
  // early 3-10 concepts) render products through product.html?code=<code>.
  const hasStaticProducts = existsSync(join(root, "products"));
  PRODUCT_PATH = (code) =>
    preview === "20" || !hasStaticProducts ? "product.html?code=" + code : "products/" + code + ".html";
  const site = BASE + "/preview-" + preview;
  const data = loadData(preview);
  const buildDate = new Date().toUTCString();

  writeFileSync(join(root, "llms.txt"), buildLlms(site, data));
  writeFileSync(join(root, "llms-full.txt"), buildLlmsFull(site, data));
  writeFileSync(join(root, "feed.xml"), buildFeed(site, data, buildDate));

  currentRoot = root;
  const linked = injectFeedLink(root);
  return {
    preview,
    products: data.products.length,
    articles: data.articles.length,
    feedLinked: linked,
  };
}

const out = [];
for (const p of PREVIEWS) {
  const r = build(p);
  if (r) out.push(r);
}
console.log(JSON.stringify(out, null, 2));
