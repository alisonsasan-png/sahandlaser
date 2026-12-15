// Merge the competitor audits, classify them and score their SEO so we can see
// what the Iranian/global market publishes and what our own site is missing.
// Usage: node tools/research/analysis.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const files = ["competitors.json", "competitors2.json"].map((f) => join(ROOT, "tools", "research", f));
const rows = [];
for (const f of files) {
  if (!existsSync(f)) continue;
  for (const r of JSON.parse(readFileSync(f, "utf8"))) rows.push(r);
}

const AGENCY_PATTERNS = /(torob|digikala|divar|sheypoor|machineryline|buskool|wikipedia|youtube|instagram|linkedin|aparat|alibaba|made-in-china|amazon)/i;
const globalPatterns = /(trumpf|bystronic|amada|coherent|ipgphotonics|raycus|maxphotonics|bodor|hsglaser|pentalaser|goldenlaser|hanslaser|laserphotonics|cleanlaser|teyuchiller|precitec|wsxlaser|laserstar|epiloglaser|troteclaser|yihailasers|lasermaxwave|raytools|huaraylaser|laserphotonics)/i;

const norm = (s) =>
  String(s || "")
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/\u200c/g, " ")
    .toLowerCase();

const TERMS = [
  ["اقساط", /اقساط|قسط/],
  ["گارانتی/ضمانت", /گارانتی|ضمانت|warranty/],
  ["نصب و راه‌اندازی", /نصب|راه ?اندازی|installation/],
  ["آموزش", /آموزش|training/],
  ["تعمیر و سرویس", /تعمیر|سرویس|repair|service/],
  ["قیمت/استعلام", /قیمت|استعلام|price|quote/],
  ["برش لوله", /لوله|tube/],
  ["دست دوم/کارکرده", /دست دوم|کارکرده|used/],
  ["قطعات و مصرفی", /مصرفی|نازل|nozzle|قطعات|parts/],
  ["چیلر", /چیلر|chiller/],
  ["سورس/منبع", /سورس|منبع|source/],
  ["نمایندگی", /نمایندگی|نماینده|dealer|distributor/],
  ["نمونه‌کار/پروژه", /نمونه ?کار|پروژه|case|portfolio/],
  ["دانلود کاتالوگ", /دانلود|کاتالوگ|catalog|datasheet|pdf/],
  ["دمو/بازدید", /دمو|بازدید|نمایش|demo/],
  ["ایمنی/استاندارد", /ایمنی|استاندارد|safety|standard|ce |iso/],
];

const sites = rows
  .filter((r) => r && r.status === 200)
  .map((r) => {
    const host = (() => {
      try {
        return new URL(r.finalUrl || r.url).hostname.replace(/^www\./, "");
      } catch {
        return "";
      }
    })();
    const blob = norm([r.title, r.metaDescription, (r.h1 || []).join(" "), (r.h2 || []).join(" "), r.textSample].join(" \n "));
    const terms = TERMS.filter(([, re]) => re.test(blob)).map(([name]) => name);
    const ld = new Set(r.jsonLdTypes || []);
    return {
      host,
      url: r.url,
      lang: r.lang || "",
      kind: AGENCY_PATTERNS.test(host) ? "marketplace" : globalPatterns.test(host) ? "global" : "iranian",
      title: r.title || "",
      terms,
      seo: {
        titleLen: (r.title || "").length,
        descLen: (r.metaDescription || "").length,
        canonical: !!r.canonical,
        og: Object.keys(r.ogTags || {}).length,
        twitter: Object.keys(r.twitterCards || {}).length,
        hreflang: (r.hreflang || []).length,
        jsonLd: [...ld],
        hasProduct: ld.has("Product"),
        hasFaq: ld.has("FAQPage"),
        hasBreadcrumb: ld.has("BreadcrumbList"),
        h1: (r.h1 || []).length,
        h2: (r.h2 || []).length,
        forms: r.formCount || 0,
        tel: !!r.hasTel,
        whatsapp: !!r.hasWhatsapp,
        bytes: r.htmlBytes || 0,
      },
    };
  })
  .filter((s) => s.host);

const byKind = { iranian: 0, global: 0, marketplace: 0 };
for (const s of sites) byKind[s.kind]++;

const termCounts = {};
for (const s of sites) for (const t of s.terms) termCounts[t] = (termCounts[t] || 0) + 1;

const ldCounts = {};
for (const s of sites) for (const t of s.seo.jsonLd) ldCounts[t] = (ldCounts[t] || 0) + 1;

const shortlist = sites.filter((s) => s.kind !== "marketplace");
const avg = (pick) => {
  const v = shortlist.map(pick).filter((n) => typeof n === "number");
  return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : 0;
};

// Sections the market publishes that our added layer did not cover yet.
const OUR_SECTIONS = [
  "FAQ / دانش",
  "نمونه‌کار (کاربردها)",
  "استانداردها و الزامات",
  "دانلود کاتالوگ",
  "واژه‌نامه",
  "ماشین‌حساب برش",
  "راهنمای پیش از استعلام",
  "اعتماد/پشتیبانی",
];
const GAPS = [
  {
    id: "terms",
    need: "فرایند خرید، تحویل، نصب و پشتیبانی (و اشاره به شیوهٔ پرداخت)",
    evidence: "بیشترین تکرار در سایت‌های ایرانی: " + ["اقساط", "نصب و راه‌اندازی", "آموزش", "تعمیر و سرویس"].map((t) => t + "=" + (termCounts[t] || 0)).join("، "),
  },
  {
    id: "used",
    need: "دست‌دوم/کارکرده و معاوضه (بازار ایران)",
    evidence: "تکرار «دست دوم/کارکرده»=" + (termCounts["دست دوم/کارکرده"] || 0) + " در نمونهٔ بررسی‌شده",
  },
  {
    id: "tube",
    need: "پوشش صریح برش لوله در کاتالوگ/کاربردها",
    evidence: "تکرار «برش لوله»=" + (termCounts["برش لوله"] || 0) + " (نمونه: radoxgroup، rotecgroup)",
  },
];

const report = {
  generatedAt: new Date().toISOString(),
  sources: { round1: 36, round2: 28, used: sites.length, byKind },
  seoAverages: {
    titleLength: avg((s) => s.seo.titleLen),
    descriptionLength: avg((s) => s.seo.descLen),
    withCanonical: shortlist.filter((s) => s.seo.canonical).length + "/" + shortlist.length,
    avgOgTags: avg((s) => s.seo.og),
    withTwitterCards: shortlist.filter((s) => s.seo.twitter).length + "/" + shortlist.length,
    withHreflang: shortlist.filter((s) => s.seo.hreflang).length + "/" + shortlist.length,
    withProductSchema: shortlist.filter((s) => s.seo.hasProduct).length + "/" + shortlist.length,
    withFaqSchema: shortlist.filter((s) => s.seo.hasFaq).length + "/" + shortlist.length,
    withBreadcrumbSchema: shortlist.filter((s) => s.seo.hasBreadcrumb).length + "/" + shortlist.length,
    withTel: shortlist.filter((s) => s.seo.tel).length + "/" + shortlist.length,
    withWhatsapp: shortlist.filter((s) => s.seo.whatsapp).length + "/" + shortlist.length,
  },
  jsonLdTypeFrequency: Object.fromEntries(Object.entries(ldCounts).sort((a, b) => b[1] - a[1]).slice(0, 14)),
  termFrequency: termCounts,
  ourSections: OUR_SECTIONS,
  gaps: GAPS,
  sites,
};

writeFileSync(join(ROOT, "tools", "research", "analysis.json"), JSON.stringify(report, null, 2));

const fa = (n) => String(n);
const md = [
  "# تحلیل رقبا و سئو (به‌روزرسانی ۲۰۲۶-۱۲-۱۵)",
  "",
  `منابع: دور اول ${36} سایت، دور دوم ${28} سایت. سایت‌های ارزیابی‌شده: ${sites.length} (ایرانی ${byKind.iranian}، خارجی ${byKind.global}، بازارگاه ${byKind.marketplace}).`,
  "",
  "## وضعیت سئوی رقبا (میانگین روی سایت‌های شرکت‌ها)",
  "",
  `- طول عنوان: ${report.seoAverages.titleLength} کاراکتر | طول توضیح: ${report.seoAverages.descriptionLength}`,
  `- canonical: ${report.seoAverages.withCanonical} | میانگین og:tag: ${report.seoAverages.avgOgTags}`,
  `- twitter card: ${report.seoAverages.withTwitterCards} | hreflang: ${report.seoAverages.withHreflang}`,
  `- Product schema: ${report.seoAverages.withProductSchema} | FAQPage: ${report.seoAverages.withFaqSchema} | BreadcrumbList: ${report.seoAverages.withBreadcrumbSchema}`,
  `- شمارهٔ تماس در صفحه: ${report.seoAverages.withTel} | واتساپ: ${report.seoAverages.withWhatsapp}`,
  "",
  "## پرتکرارترین انواع داده‌ساختاریافته",
  "",
  Object.entries(report.jsonLdTypeFrequency).map(([k, v]) => `- ${k}: ${fa(v)}`).join("\n"),
  "",
  "## پرتکرارترین موضوع‌های محتوایی در بازار",
  "",
  Object.entries(termCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${fa(v)}`).join("\n"),
  "",
  "## بخش‌هایی که سایت ما دارد",
  "",
  OUR_SECTIONS.map((s) => `- ${s}`).join("\n"),
  "",
  "## شکاف‌ها و افزوده‌های پیشنهادی",
  "",
  GAPS.map((g) => `- ${g.need} — شاهد: ${g.evidence}`).join("\n"),
  "",
  "## فهرست سایت‌های بررسی‌شده",
  "",
  sites
    .slice()
    .sort((a, b) => (a.kind + a.host).localeCompare(b.kind + b.host))
    .map((s) => `- [${s.kind}] ${s.host} — ${s.title.slice(0, 70)}`)
    .join("\n"),
  "",
].join("\n");
writeFileSync(join(ROOT, "tools", "research", "ANALYSIS.md"), md);

console.log(
  JSON.stringify(
    { sites: sites.length, byKind, termCounts, jsonLdTop: report.jsonLdTypeFrequency, gaps: GAPS.map((g) => g.id) },
    null,
    2
  )
);
