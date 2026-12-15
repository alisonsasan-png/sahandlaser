// Record round 17 (complementary cross-category products on product pages)
// in Preview 19's report page and handoff log. Idempotent.
// Usage: node tools/append-report-round17.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round17-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 17) — تکمیل خط تولید در صفحات محصول";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 17 &middot; 2026-12-15</div><h2>دور هفدهم — «تکمیل خط تولید» در صفحات محصول</h2></div><p class="section-intro">هیچ دستگاهی تنها خریداری نمی‌شود: سورس، هد، چیلر و نازل باید با هم تطبیق داده شوند. حالا هر صفحهٔ محصول یک بخش «تکمیل خط تولید» دارد که چهار کارت لینک‌دار نشان می‌دهد — سه جزء مکمل از دسته‌های مرتبط و یک مدل هم‌خانواده. لینک‌ها از دادهٔ واقعی <code>data.js</code> ساخته می‌شوند و هیچ محصول ساختگی اضافه نشده است. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) تغییر</h3>
      <p>در <code>site-extra.js</code> تابع <code>complementaryProducts()</code> و نگاشت <code>COMPLEMENT</code> اضافه شد. بر اساس دستهٔ محصول جاری، دسته‌های مکمل انتخاب و به‌صورت قطعی (deterministic) از میان محصولات واقعی همان دسته برداشته می‌شوند؛ سپس یک مدل هم‌خانواده به‌عنوان جایگزین اضافه می‌شود. خروجی در بخش <code>data-gx="complementary"</code> و با همان کارت‌های <code>.gx-doc</code>/<code>.gx-related-grid</code> نمایش داده می‌شود (بدون CSS جدید). لینک‌ها از ریشهٔ دایرکتوری آگاهند: <code>products/CODE.html</code> در ریشه و <code>../products/CODE.html</code> در زیرپوشه.</p>
      <ul>
        <li>برش/جوش ← سورس، هد، چیلر و قطعات، مواد مصرفی.</li>
        <li>حکاکی/تمیزکاری ← سورس، هد، چیلر و قطعات.</li>
        <li>سورس ← هد، چیلر، مواد مصرفی؛ هد ← سورس، چیلر، مواد مصرفی؛ و به همین ترتیب.</li>
      </ul>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p><code>preview-{21,22,23,24}/site-extra.js</code> (یکسان در چهار پیش‌نمایش)؛ توکن <code>site-extra.js?v=</code> و <code>growth.css?v=</code> از <code>21-21</code> به <code>21-22</code> در ۵۱۲ فایل HTML ارتقا یافت. <code>growth.css</code> تغییر نکرد.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p>در هر چهار پیش‌نمایش، بخش مکمل با ۴ کارت لینک‌دار و بدون کارت خالی رندر می‌شود، بدون خطای جاوااسکریپت؛ مسیرها درست‌اند (ریشه و زیرپوشه). لینک‌های تولیدشده HTTP 200 می‌دهند. <code>qa-layout</code> روی <code>product?code=CT-001</code> و <code>products/ML-001.html</code> در سه عرض: ALL CLEAN. <code>qa-seo</code> روی همان‌ها: ALL SEO CHECKS CLEAN.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/product.html?code=CT-001">صفحهٔ محصول CT-001</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>فراخوانی <code>insert(site, "complementary", …)</code> و توابع <code>complementaryProducts()</code>/<code>COMPLEMENT</code>/<code>rootPrefix()</code> را بردارید و توکن را به <code>21-21</code> برگردانید (یا همان commit را revert کنید). هیچ فایلی حذف نشد و Preview 19 دست‌نخورده مانده است.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — ordered backlog, item: internal linking / UX.",
    "- Change: `preview-{21,22,23,24}/site-extra.js` gains `COMPLEMENT`, `rootPrefix()` and `complementaryProducts()`; the `product`/`sku` route now inserts a `data-gx=\"complementary\"` section (retitled «تکمیل خط تولید») with 4 linked cards: three complementary-category products (source/head/parts/consumables, deterministic pick by index) plus one same-category sibling. Reuses `.gx-related-grid`/`.gx-doc` (no CSS change). Links are dir-aware (`products/X.html` at root, `../products/X.html` in subdirs).",
    "- Cache: `site-extra.js?v=` + `growth.css?v=` token `21-21` → `21-22` across 512 HTML files (via `tools/preview-sync.cjs 21-21 21-22`).",
    "- Verified: 4 cards on `product.html?code=CT-001` (source+head+parts+consumables), `products/CT-001.html` (dir-aware link `/../products/FS001.html`), `product.html?code=SRC-RAY-C3000S`, `products/WL-002.html` (preview-21) — no empty cards, no JS errors. Generated hrefs return HTTP 200. `qa-layout` ALL CLEAN (product?CT-001, products/ML-001 × 3 widths); `qa-seo` ALL SEO CHECKS CLEAN.",
    "- Rollback: remove the `insert(site, \"complementary\", …)` line + the three helpers, set the token back to `21-21` (or revert the commit). No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-17 report appended");
