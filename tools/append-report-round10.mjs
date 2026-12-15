// Record the round-10 work (canonical fix for query pages, per-preview sitemap,
// reversible launch toggle) in Preview 19's report page and handoff log.
// Idempotent. Usage: node tools/append-report-round10.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round10-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 10) — اصلاح canonical صفحات پارامتری و بستهٔ راه‌اندازی SEO";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 10 &middot; 2026-12-15</div><h2>دور دهم — اصلاح canonical و بستهٔ راه‌اندازی SEO</h2></div><p class="section-intro">یک نقص واقعی SEO برطرف شد و زیرساخت راه‌اندازی ساخته شد. صفحات پارامتری (مقاله/خدمت/کاتالوگ) قبلاً همه یک canonical واحد بدون پارامتر داشتند و گوگل همهٔ آن‌ها را یک صفحه می‌دید. اکنون هر صفحه خودارجاع و متمایز است. همچنین sitemap هر پیش‌نمایش و یک فرمان یک‌مرحله‌ای برای انتشار ساخته شد. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) اصلاح canonical (باگ واقعی)</h3>
      <p>در <code>headEntries()</code> مقادیر پارامتری محتوایی اضافه شد: <code>article.html?id=…</code>، <code>service.html?id=…</code>، <code>application.html?use=…</code>، <code>chooser.html?use=…</code> و <code>products.html?cat=…</code> حالا با پارامتر خودشان canonical و <code>og:url</code> می‌گیرند (پیش‌تر همه به یک URL بدون پارامتر فروکاسته می‌شدند). نگاشت‌های موجود حفظ شد: <code>product.html?code=… → products/CODE.html</code> و <code>media.html → films.html</code>.</p>
    </div>

    <div class="panel"><h3>۲) زیرساخت راه‌اندازی (<code>tools/seo-launch.mjs</code>)</h3>
      <ul>
        <li><code>status</code> — گزارش متای robots و وجود sitemap هر پیش‌نمایش.</li>
        <li><code>preview</code> — اجباری‌کردن <code>noindex,follow</code> (پیش‌فرض امن).</li>
        <li><code>sitemap</code> — ساخت <code>sitemap.xml</code> برای هر پیش‌نمایش (۱۴۹ URL: صفحات ثابت + SKU محصولات + خدمات + دسته‌ها + مقالات).</li>
        <li><code>live</code> — تغییر همه به <code>index,follow</code> + ساخت مجدد sitemap (یک فرمان برای انتشار واقعی).</li>
      </ul>
      <p><code>manager-report.html</code> هر پیش‌نمایش همیشه <code>noindex</code> است، در هر حالت.</p>
    </div>

    <div class="panel"><h3>۳) فایل‌ها و توکن کش</h3>
      <p><code>site-extra.js</code> در چهار پیش‌نمایش همسان؛ توکن <code>?v=21-17</code> → <code>?v=21-18</code> در ۵۱۲ فایل HTML. فایل‌های جدید: <code>tools/seo-launch.mjs</code> و <code>preview-{21,22,23,24}/sitemap.xml</code>. <code>growth.css</code> بدون تغییر.</p>
    </div>

    <div class="panel"><h3>۴) راستی‌آزمایی (QA)</h3>
      <p>تست CDP روی canonical: دو مقالهٔ متفاوت حالا دو canonical متفاوت دارند؛ <code>service.html?id=consulting</code> و <code>products.html?cat=welding</code> خودارجاع‌اند؛ <code>product.html?code=CT-009</code> همچنان به <code>products/CT-009.html</code> و <code>media.html</code> به <code>films.html</code> می‌رود. <code>qa-seo</code> روی ۶ صفحه: ALL CLEAN. <code>qa-layout</code>: صفحهٔ مقاله و خانه پاک (سرریز صفحهٔ گزارش داخلی از قبل موجود است و مرتبط نیست).</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/article.html?id=laser-cutting">مقاله ۲۳</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/products.html?cat=welding">دستهٔ جوش ۲۳</a></div>
    </div>

    <div class="panel"><h3>۵) راه بازگشت (Rollback)</h3>
      <p>برای بازگشت به حالت پیش از این دور: بلوک <code>CANON_QUERY</code> را از <code>headEntries()</code> بردارید و توکن را به <code>21-17</code> برگردانید. برای غیرفعال‌کردن انتشار فقط <code>node tools/seo-launch.mjs preview</code> را اجرا کنید. هیچ فایلی حذف نشد و Preview 19 دست‌نخورده ماند.</p>
    </div>
  </section>
`;

const stripSection = (html) =>
  html.replace(
    new RegExp('<section class="wrap section" id="' + SECTION_ID + '">[\\s\\S]*?</section>\\n?'),
    ""
  );
let report = readFileSync(reportPath, "utf8");
report = stripSection(report).replace(/<\/body>/, section + "</body>");
writeFileSync(reportPath, report);

if (existsSync(handoffPath)) {
  let handoff = readFileSync(handoffPath, "utf8");
  const entry = [
    "",
    HANDOFF_MARK,
    "",
    "- Request: «به ترتیب شروع کن انجام بده» — next step named at the end of round 9: launch-readiness SEO.",
    "- Bug fixed: `headEntries()` in `site-extra.js` gave every query-driven page the same bare canonical (`article.html`, `service.html`, `products.html`), so Google would consolidate all articles/services/categories into one URL. Added `CANON_QUERY = { article.html:id, service.html:id, application.html:use, chooser.html:use, products.html:cat }` — these now self-canonicalise WITH the parameter (canonical + og:url). Existing aliases kept: `product.html?code=… -> products/CODE.html`, `media.html -> films.html`. `articleGraph().mainEntityOfPage` now carries `?id=`.",
    "- New tool `tools/seo-launch.mjs`: `status` (report), `preview` (force `noindex,follow` — safe default), `sitemap` (build only), `live` (set `index,follow,max-image-preview:large,…` + rebuild sitemap). `manager-report.html` is hard-coded noindex in every mode.",
    "- New files: `preview-{21,22,23,24}/sitemap.xml` (149 URLs each: static pages, product SKUs, services, categories `products.html?cat=`, articles `article.html?id=`).",
    "- Previews remain `noindex` on purpose (they are previews); `live` is the one-command publish. Root `robots.txt`/`sitemap.xml` (old site) untouched.",
    "- Cache: `site-extra.js?` token `21-17` → `21-18` across 512 HTML files.",
    "- Verified: CDP canonical checks — two different articles now have two distinct canonicals; service?id / products?cat self-canonical; product?code → products/CODE.html; media → films. `qa-seo` ALL CLEAN (6 pages). `qa-layout` clean on article + index (the pre-existing overflow on the internal `manager-report.html` page is unrelated to this round — only a `<meta name=\"robots\">` line was added to it).",
    "- Rollback: remove the `CANON_QUERY` block from `headEntries()` and set the token back to `21-17`; run `node tools/seo-launch.mjs preview` to un-launch. No files deleted; preview-19 untouched except this report + handoff.",
    ""
  ].join("\n");
  const markIdx = handoff.lastIndexOf("\n" + HANDOFF_MARK);
  if (markIdx !== -1) {
    const afterIdx = handoff.indexOf("\n## ", markIdx + 1);
    handoff = handoff.slice(0, markIdx) + (afterIdx !== -1 ? handoff.slice(afterIdx) : "\n");
  }
  handoff = handoff.replace(/\s*$/, "\n") + entry;
  writeFileSync(handoffPath, handoff);
}

console.log("round-10 report appended");
