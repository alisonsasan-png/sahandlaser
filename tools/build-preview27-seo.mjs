#!/usr/bin/env node
/**
 * Regenerates SEO / AI-discovery files for one preview folder:
 *   <preview>/sitemap.xml, <preview>/robots.txt, <preview>/llms.txt, <preview>/llms-full.txt
 *
 * Usage:
 *   node tools/build-preview27-seo.mjs                    # regenerate
 *   node tools/build-preview27-seo.mjs --strip-noindex   # also drop noindex (only when publishing)
 *
 * Preview folders intentionally ship 'noindex,follow'. This script never removes it
 * unless --strip-noindex is passed.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\//, "");
const PUBLIC = "https://alisonsasan-png.github.io/sahandlaser";
const args = process.argv.slice(2);
const PREVIEW = (args.find((a) => a.startsWith("--preview=")) || "--preview=preview-27").split("=")[1];
const STRIP = args.includes("--strip-noindex");
const DIR = join(ROOT, PREVIEW);
const BASE = PUBLIC + "/" + PREVIEW + "/";
const TODAY = new Date().toISOString().slice(0, 10);

const read = (p) => readFileSync(p, "utf8");
const write = (p, t) => writeFileSync(p, t, "utf8");

function evalWindow(file, expr) {
  return new Function("window", read(file) + "; return " + expr + ";")({});
}

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const DATA = evalWindow(join(DIR, "data.js"), "window.SAHAND_DATA");
const SELECTION = evalWindow(join(DIR, "selection-data.js"), "window.SAHAND_SELECTION");
const TECH = evalWindow(join(DIR, "tech-data.js"), "window.SAHAND_TECH");
const ACADEMY = evalWindow(join(DIR, "academy-data.js"), "window.SAHAND_ACADEMY");
const COURSE = readdirSync(DIR).includes("course-data.js") ? evalWindow(join(DIR, "course-data.js"), "window.SAHAND_COURSE") : null;

const CATS = {
  cutting: "برش لیزر فایبر",
  welding: "جوش لیزر",
  marking: "حکاکی و مارکینگ",
  cleaning: "تمیزکاری لیزری",
  source: "سورس لیزر",
  head: "هد و کنترلر",
  parts: "چیلر و قطعات",
  consumables: "نازل و مواد مصرفی",
};

// Shell pages whose canonical URLs are the parameterised variants, plus internal/report pages.
const SKIP = ["manager-report.html", "404.html", "product.html", "service.html", "article.html", "application.html"];

function pageMeta(file) {
  const t = read(file);
  const title = (t.match(/<title>(.*?)<\/title>/) || [])[1] || "";
  const desc = (t.match(/<meta name="description" content="(.*?)">/) || [])[1] || "";
  const noindex = /name="robots" content="noindex/.test(t);
  return { title: title.trim(), desc: desc.trim(), noindex };
}

const files = walk(DIR).filter((f) => f.endsWith(".html"));
const rel = (f) => relative(DIR, f).split("\\").join("/");
const pages = files.map((f) => ({ path: rel(f), file: f, ...pageMeta(f) })).filter((p) => !SKIP.includes(p.path));

const powerOf = (p) => {
  const m = SELECTION.powerMap[p.code];
  if (!m) return "—";
  const w = m.power >= 1000 ? (m.power / 1000) + " kW" : m.power + " W";
  return w + (m.model ? " (" + m.model + ")" : "");
};

// ------------------------------------------------------------------ sitemap
const urls = [{ loc: BASE }];
for (const p of pages) urls.push({ loc: BASE + p.path, lastmod: TODAY });
for (const cat of Object.keys(CATS)) urls.push({ loc: BASE + "products.html?cat=" + cat, lastmod: TODAY });
for (const a of DATA.articles || []) urls.push({ loc: BASE + "article.html?id=" + a.id, lastmod: TODAY });
for (const ind of SELECTION.industries || []) urls.push({ loc: BASE + "industry.html?ind=" + ind.id, lastmod: TODAY });
for (const g of Object.keys(TECH.guides || {})) urls.push({ loc: BASE + "tech.html?t=" + g, lastmod: TODAY });
for (const s of ACADEMY.sessions || []) urls.push({ loc: BASE + "academy.html?s=" + s.id, lastmod: TODAY });
if (COURSE) {
  urls.push({ loc: BASE + "academy.html?course=complete", lastmod: TODAY });
  for (const m of COURSE.modules || []) urls.push({ loc: BASE + "academy.html?course=complete&ch=" + m.id, lastmod: TODAY });
}

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => "  <url><loc>" + u.loc.replace(/&/g, "&amp;") + "</loc>" + (u.lastmod ? "<lastmod>" + u.lastmod + "</lastmod>" : "") + "</url>").join("\n") +
  "\n</urlset>\n";
write(join(DIR, "sitemap.xml"), sitemap);

// ------------------------------------------------------------------- robots
write(join(DIR, "robots.txt"), [
  "# " + PREVIEW + " — preview folder",
  "User-agent: *",
  "Allow: /",
  "",
  "# این پیش‌نمایش با noindex منتشر می‌شود؛ پیش از انتشار نهایی",
  "# با اجرای --strip-noindex این متا برداشته و sitemap بازتولید شود.",
  "Sitemap: " + BASE + "sitemap.xml",
  ""
].join("\n"));

// -------------------------------------------------------------------- llms
const contact = [
  "- وب‌سایت / Website: https://sahandlaser.com",
  "- پیش‌نمایش / Preview: " + BASE,
  "- تلفن / Phone: ۰۳۱-۳۱۳۲۰۰۱۲ (+983131320012)",
  "- واتساپ / WhatsApp: https://wa.me/983131320012",
  "- نشانی / Address: اصفهان، خیابان خیام، خیابان عطاءالملک، بلوک ۲۴، پلاک ۳۳"
].join("\n");

const KEY_PAGES = [
  ["مرجع علمی فناوری لیزر / Technology reference", "tech.html", "اصول فرایند، پارامترها، عیب‌یابی، ایمنی، جدول CO₂"],
  ["آکادمی آموزش کارگاهی / Workshop academy", "academy.html", "جزوهٔ جلسه‌های آموزشی: برش، جوش و حکاکی لیزری"],
  ["پیشنهاد توان بر اساس ورق / Power advisor", "power.html", "جنس و ضخامت ورق ← توان و مدل"],
  ["راهکار بر اساس صنعت / Solutions by industry", "industries.html", "۱۲ صنعت با فرایند و دستگاه مناسب"],
  ["راهنمای انتخاب دستگاه / Machine chooser", "chooser.html", "ویزارد چهار مرحله‌ای"],
  ["اطلس فنی اجزا / Technical atlas", "atlas.html", "اجزای دستگاه، عیب‌یابی، واژه‌نامه"],
  ["کاتالوگ محصولات / Product catalogue", "products.html", "کاتالوگ کامل به‌تفکیک دسته"],
  ["مقایسه فناوری‌ها / Compare", "compare.html", "مقایسهٔ گزینه‌ها"],
  ["کاربردها / Applications", "applications.html", "برش، جوش، حکاکی، تمیزکاری"],
  ["مقالات / Journal", "articles.html", "مقالات فنی"],
  ["دانلودها / Downloads", "downloads.html", "کاتالوگ و فایل‌های فنی"],
  ["تماس / Contact", "contact.html", ""]
];
if (readdirSync(DIR).includes("cutting-3d.html")) {
  KEY_PAGES.splice(2, 0, ["انیمیشن سه‌بعدی برش لیزری / 3D cutting animation", "cutting-3d.html", "انیمیشن آموزشی سه‌بعدی مراحل برش لیزری فایبر با پخش/توقف و مرحله‌به‌مرحله"]);
}

const llms = [
  "# سهند لیزر — Sahand Laser (" + PREVIEW + ")",
  "",
  "> تأمین‌کننده و تولیدکنندهٔ دستگاه‌های لیزر صنعتی در ایران (اصفهان): برش لیزر فایبر، جوش لیزر، حکاکی و مارکینگ، تمیزکاری لیزری، سورس لیزر، هد و کنترلر، چیلر و قطعات، نازل و مواد مصرفی.",
  "> Iranian supplier of industrial laser equipment (Isfahan): fiber laser cutting, laser welding, marking & engraving, laser cleaning, laser sources, heads & controllers, chillers, nozzles & consumables. Selection tools, process guidance and technical reference data.",
  "",
  "## تماس / Contact",
  contact,
  "",
  "## صفحات کلیدی / Key pages",
  KEY_PAGES.map((x) => "- " + x[0] + ": " + BASE + x[1] + (x[2] ? " — " + x[2] : "")).join("\n"),
  "",
  "## دسته‌بندی محصولات / Categories",
  Object.keys(CATS).map((c) => "- " + CATS[c] + ": " + BASE + "products.html?cat=" + c + " (" + DATA.products.filter((p) => p.cat === c).length + " محصول)").join("\n"),
  "",
  "## مرجع علمی / Scientific reference",
  "- فناوری‌ها: فایبر (۱۰۷۰–۱۰۸۰ نانومتر) برای فلزات، CO₂ (۱۰٫۶ میکرومتر) برای غیرفلزات، UV (۳۵۵ نانومتر) برای مواد حساس و گرین (۵۳۲ نانومتر) برای مس و فلزات بازتابنده.",
  Object.keys(TECH.guides).map((g) => "- " + TECH.guides[g].name + ": " + BASE + "tech.html?t=" + g + " — " + TECH.guides[g].headline).join("\n"),
  "- جدول توان برش فایبر (فولاد کربنی/استیل/آلومینیوم/مس/برنج) در power.html و جدول برش CO₂ در tech.html.",
  "- همهٔ اعداد جدول‌ها «برآورد عمومی – نیازمند تأیید فنی» هستند و پیش از تعهد باید روی نمونهٔ واقعی آزمون شوند.",
  "",
  "## آکادمی آموزش کارگاهی / Workshop academy",
  "- فهرست جلسه‌ها: " + BASE + "academy.html",
  (ACADEMY.sessions || []).map((s) => "- " + s.no + " — " + s.title + ": " + BASE + "academy.html?s=" + s.id + " — " + (s.topics || []).map((t) => t.title).join("؛ ")).join("\n"),
  ...(COURSE ? ["- دورهٔ پیوستهٔ وب (جزوهٔ جامع): " + BASE + "academy.html?course=complete", ...(COURSE.modules || []).map((m, i) => "  - فصل " + (i + 1) + " — " + m.title + ": " + BASE + "academy.html?course=complete&ch=" + m.id)] : []),
  "",
  "## صنایع / Industries",
  (SELECTION.industries || []).map((i) => "- " + i.name + ": " + BASE + "industry.html?ind=" + i.id + " — " + i.lead).join("\n"),
  "",
  "## ابزارهای انتخاب هوشمند / Selection tools",
  "- پیشنهاد توان: انتخاب جنس و ضخامت ورق ← توان پیشنهادی سورس + مدل‌های متناسب کاتالوگ، با استعلام پیش‌پر.",
  "- اجزای دستگاه: برای هر دسته، فهرست اجزای کلیدی با نقش هر جزء و نکتهٔ انتخاب (در صفحهٔ هر محصول).",
  "- الزامات نصب: زیرساخت لازم (برق، زمین، تهویه، آب و سرمایش) در صفحهٔ هر محصول.",
  "",
  "## محصولات با توان نامی / Products with rated power",
  DATA.products.filter((p) => SELECTION.powerMap[p.code]).map((p) => "- " + p.code + " — " + p.name + " — " + CATS[p.cat] + " — توان: " + powerOf(p)).join("\n"),
  "",
  "## قطعات و مصرفی / Parts and consumables",
  DATA.products.filter((p) => !SELECTION.powerMap[p.code]).map((p) => "- " + p.code + " — " + p.name + " — " + CATS[p.cat]).join("\n"),
  "",
  "## مقالات / Articles",
  (DATA.articles || []).map((a) => "- " + a.title + ": " + BASE + "article.html?id=" + a.id).join("\n"),
  "",
  "## مراجع فنی / References",
  (TECH.references || []).map((r) => "- " + r.name + " — " + r.note + (r.url ? " (" + r.url + ")" : "")).join("\n"),
  "",
  "## یادداشت / Note",
  "- این فایل‌ها برای پوشهٔ " + PREVIEW + " تولید شده‌اند. صفحات پیش‌نمایش با noindex,follow منتشر می‌شوند.",
  "- محتوای فنی این سایت آموزشی و راهنماست؛ اعداد توان و ضخامت باید با بررسی فنی روی قطعهٔ واقعی تأیید شود.",
  ""
].join("\n");
write(join(DIR, "llms.txt"), llms);

// -------------------------------------------------------------- llms-full
const full = [];
full.push(llms);
full.push("");
full.push("---");
full.push("");
full.push("# محتوای کامل / Full content");
full.push("");
full.push("## جدول توان برش فایبر (برآورد عمومی)");
full.push("| " + SELECTION.powerTable.head.join(" | ") + " |");
full.push("|" + SELECTION.powerTable.head.map(() => " --- ").join("|") + "|");
for (const r of SELECTION.powerTable.rows) {
  full.push("| " + [r.kw, r.carbon, r.stainless, r.aluminum, r.copper, r.brass].join(" | ") + " |");
}
full.push("");
full.push(SELECTION.powerTable.note + " " + (SELECTION.powerTable.source || ""));
full.push("");
full.push("## جدول CO₂ (برآورد عمومی)");
full.push("| " + TECH.co2Table.head.join(" | ") + " |");
full.push("|" + TECH.co2Table.head.map(() => " --- ").join("|") + "|");
for (const r of TECH.co2Table.rows) {
  full.push("| " + [r.w, r.acrylic.join("-"), r.wood.join("-"), r.leather.join("-"), r.cardboard.join("-")].join(" | ") + " |");
}
full.push("");
full.push(TECH.co2Table.note);
full.push("");
full.push("## اجزای هر دسته / Machine components");
for (const c of Object.keys(SELECTION.components || {})) {
  full.push("");
  full.push("### " + (CATS[c] || c));
  for (const comp of SELECTION.components[c]) full.push("- " + comp.name + " — " + comp.role + " | نکتهٔ انتخاب: " + comp.pick);
}
full.push("");
full.push("## راهنماهای فرایند / Process guides");
for (const gid of Object.keys(TECH.guides)) {
  const g = TECH.guides[gid];
  full.push("");
  full.push("### " + g.name + " (" + g.en + ")");
  full.push(g.headline);
  for (const p of g.intro || []) full.push(p);
  full.push("");
  full.push("پارامترها:");
  for (const p of g.parameters) full.push("- " + p[0] + ": " + p[1] + " — " + p[2]);
  full.push("عیب‌یابی:");
  for (const d of g.defects) full.push("- " + d[0] + " | علت: " + d[1] + " | اقدام: " + d[2]);
  full.push("ایمنی:");
  for (const s of g.safety) full.push("- " + s);
}
full.push("");
full.push("## آکادمی آموزش کارگاهی (شرح کامل) / Workshop academy");
if (COURSE) {
  full.push("");
  full.push("### دورهٔ پیوستهٔ وب — " + (COURSE.title || ""));
  full.push("پیوند: " + BASE + "academy.html?course=complete");
  for (const m of COURSE.modules || []) full.push("- " + m.title + ": " + BASE + "academy.html?course=complete&ch=" + m.id);
}
for (const s of ACADEMY.sessions || []) {
  full.push("");
  full.push("### " + s.no + " — " + s.title + " (" + s.level + "، " + s.duration + ")");
  full.push("پیوند: " + BASE + "academy.html?s=" + s.id);
  if (s.subtitle) full.push(s.subtitle);
  if (s.summary) full.push(s.summary);
  if (s.objectives && s.objectives.length) { full.push("هدف‌های یادگیری:"); for (const o of s.objectives) full.push("- " + o); }
  for (const tp of s.topics || []) {
    full.push("");
    full.push("#### " + tp.title);
    if (tp.lead) full.push(tp.lead);
    for (const p of tp.points || []) full.push("- " + p);
    if (tp.table) {
      full.push("| " + tp.table.head.join(" | ") + " |");
      full.push("|" + tp.table.head.map(() => " --- ").join("|") + "|");
      for (const r of tp.table.rows) full.push("| " + r.join(" | ") + " |");
      if (tp.table.note) full.push(tp.table.note);
    }
  }
  if (s.notes && s.notes.length) { full.push(""); full.push("نکات تکمیلی:"); for (const n of s.notes) full.push("- " + n.title + ": " + n.text); }
  if (s.safety && s.safety.length) { full.push(""); full.push("ایمنی:"); for (const x of s.safety) full.push("- " + x); }
  if (s.questions && s.questions.length) { full.push(""); full.push("پرسش‌های کارآموز:"); for (const q of s.questions) full.push("- " + q.q + (q.follow ? " (پیگیری: " + q.follow + ")" : "")); }
  if (s.next) { full.push(""); full.push("ادامه: " + s.next); }
}
if (ACADEMY.glossary && ACADEMY.glossary.length) { full.push(""); full.push("واژه‌نامه:"); for (const g of ACADEMY.glossary) full.push("- " + g.term + ": " + g.def); }
full.push("");
full.push("## محصولات (شرح کامل) / Products");
for (const p of DATA.products) {
  full.push("");
  full.push("### " + p.code + " — " + p.name);
  full.push("دسته: " + (CATS[p.cat] || p.cat) + " · توان/مدل: " + powerOf(p));
  full.push(p.summary || "");
  if (Array.isArray(p.applications) && p.applications.length) full.push("کاربردها: " + p.applications.join("؛ "));
  if (Array.isArray(p.specs) && p.specs.length) full.push("مشخصات: " + p.specs.slice(0, 10).map((s) => s[0] + " = " + s[1]).join("؛ "));
  if (p.selectionCriteria) full.push("معیار انتخاب: " + p.selectionCriteria);
  full.push("پیوند: " + BASE + "products/" + p.code + ".html");
}
full.push("");
full.push("## مقالات (خلاصه) / Articles");
for (const a of DATA.articles || []) {
  full.push("");
  full.push("### " + a.title + " (" + a.id + ")");
  full.push("پیوند: " + BASE + "article.html?id=" + a.id);
  for (const par of (a.paragraphs || []).slice(0, 3)) full.push(par.length > 700 ? par.slice(0, 700) + "…" : par);
}
full.push("");
write(join(DIR, "llms-full.txt"), full.join("\n"));

// -------------------------------------------------------- optional noindex
if (STRIP) {
  let n = 0;
  for (const f of files) {
    const t = read(f);
    const next = t.replace(/<meta name="robots" content="noindex,follow">/g, '<meta name="robots" content="index,follow">');
    if (next !== t) { write(f, next); n++; }
  }
  console.log("stripped noindex from " + n + " files");
}

console.log("preview: " + PREVIEW);
console.log("pages: " + pages.length + " (noindex: " + pages.filter((p) => p.noindex).length + ")");
console.log("sitemap urls: " + urls.length);
console.log("llms.txt: " + llms.length + " chars");
console.log("llms-full.txt: " + full.join("\n").length + " chars");
