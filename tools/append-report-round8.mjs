// Record the round-8 work (per-product printable datasheet + dimension-view
// captions + honest "request a drawing" CTA) in Preview 19's report page and
// handoff log. Preview 19 is otherwise untouched. Idempotent.
// Usage: node tools/append-report-round8.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round8-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 8) — دیتاشیت فنی محصول و نمای ابعادی";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 8 &middot; 2026-12-16</div><h2>دور هشتم — برگهٔ مشخصات فنی (دیتاشیت) قابل چاپ برای هر محصول</h2></div><p class="section-intro">برای هر محصول یک «برگهٔ مشخصات فنی» قابل چاپ/ذخیره به PDF ساخته شد که مستقیم از رکورد واقعی محصول (مشخصات، کاربرد، نمای ابعادی) تغذیه می‌شود. هیچ داده‌ای جعل نشده: اگر مدلی نقشهٔ ابعادی نداشته باشد، به‌جای ساخت نقشهٔ الکی، دکمهٔ «درخواست نقشهٔ فنی» نشان داده می‌شود. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) چه چیزی اضافه شد</h3>
      <ul>
        <li><b>دکمهٔ «چاپ / ذخیرهٔ دیتاشیت»</b> در ردیف دکمه‌های هر صفحهٔ محصول (کنار «استعلام این محصول»). با کلیک، یک برگهٔ A4 سفید ساخته و پنجرهٔ چاپ باز می‌شود.</li>
        <li><b>محتوای دیتاشیت:</b> لوگو، عنوان دوزبانه (فارسی/انگلیسی)، کد محصول، نام، خلاصه، جدول مشخصات (ادغام <code>specs</code> واقعی + کد + دستهٔ محصول)، فهرست کاربردها، نقشه‌های ابعادی موجود، و پانویس (برند، تلفن، نشانی، سلب‌مسئولیت و تاریخ شمسی).</li>
        <li><b>زیرنویس نمای ابعادی:</b> روی هر نقشه در بخش «drawings-section» برچسب «نمای N» اضافه شد و دکمهٔ «چاپ نقشه‌های ابعادی» زیر آن قرار گرفت.</li>
        <li><b>مدل‌های بدون نقشه:</b> به‌جای نقاشی الکی، یک یادداشت صادقانه + دکمهٔ «درخواست نقشهٔ فنی» که همان دیالوگ استعلام موجود را باز می‌کند.</li>
      </ul>
      <p class="pill-row"><span class="pill">۹۷ محصول</span><span class="pill">۲۱ دارای نقشه</span><span class="pill">۹۵+ صفحهٔ محصول</span></p>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p><code>site-extra.js</code> و <code>growth.css</code> در چهار پیش‌نمایش ۲۱/۲۲/۲۳/۲۴ بایت‌به‌بایت یکسان‌اند. توکن <code>?v=21-15</code> روی <code>site-extra.js</code> و <code>growth.css</code> به <code>?v=21-16</code> در هر ۵۱۲ فایل HTML چهار پیش‌نمایش به‌روزرسانی شد تا بازدیدکننده نسخهٔ قدیمی را نبیند. CSS شامل بلوک <code>@media print</code> است که هنگام چاپ همه‌چیز جز برگهٔ دیتاشیت را پنهان می‌کند.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p><code>qa-layout</code> روی ۴ صفحه × ۳ عرض (۱۲ ترکیب): <b>صفر سرریز، صفر تصویر شکسته، صفر تیتر بریده، صفر خطای JS — ALL CLEAN</b>. تست CDP: روی <code>CT-009</code> (دارای نقشه) دکمهٔ دیتاشیت + نمای N + دکمهٔ چاپ نقشه دیده شد و برگه ۷ ردیف مشخصات و ۱ نمای ابعادی ساخت؛ روی <code>CT-004</code> (بدون نقشه) یادداشت «درخواست نقشهٔ فنی» ظاهر شد. <code>qa-seo</code> بدون تغییر منفی.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/product.html?code=CT-009">محصول دارای نقشه ۲۳</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/product.html?code=CT-004">محصول بدون نقشه ۲۳</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>در <code>site-extra.js</code> فراخوانی <code>productTechnical()</code> از <code>enhance()</code> و بلوک توابع <code>datasheetHTML/printDatasheet/productTechnical</code> را حذف کنید و بلوک CSS دیتاشیت را از <code>growth.css</code> بردارید؛ سپس توکن <code>?v=21-16</code> را به <code>21-15</code> برگردانید. هیچ فایلی حذف نشده و Preview 19 دست‌نخورده مانده است.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — Step 2 of the agreed roadmap: a printable per-product datasheet, dimension-view captions, and an honest request-CTA for models without a drawing.",
    "- Change: `preview-{21,22,23,24}/site-extra.js` (byte-identical) adds `productList/currentCode/currentProduct/specRows/datasheetHTML/printDatasheet/productTechnical`. `productTechnical()` is now called from `enhance()` (idempotent via `data-gx-*` guards; re-runs on the app.js MutationObserver).",
    "- Datasheet: white A4 `.gx-ds-page` built from the real product record — logo, bilingual title, code, name, summary, specs table (`p.specs` + code + category), applications, embedded `p.drawings` figures, footer with brand/phone/address/disclaimer + Jalali date. `printDatasheet()` appends `#gx-datasheet`, adds `body.gx-printing`, calls `window.print()`, cleans up on `afterprint`.",
    "- Honesty rule: when a model has no `drawings[]`, no fake drawing is produced; a `.gx-view-request` note with a «درخواست نقشهٔ فنی» button reuses the existing `[data-quote]` dialog.",
    "- CSS: `preview-{21,22,23,24}/growth.css` (byte-identical) gains datasheet styles (`.gx-ds-*`), `.gx-view-cap`, `.gx-view-actions`, `.gx-view-request`, `.gx-link-btn`, and an `@media print` block hiding everything except `#gx-datasheet`. `#gx-datasheet` is `display:none` on screen.",
    "- Cache: `site-extra.js?` and `growth.css?` token `21-15` → `21-16` across 512 HTML files.",
    "- Verified: `qa-layout` ALL CLEAN on `product.html?code=CT-009`, `product.html?code=CT-004`, `atlas.html`, `index.html` (desktop/tablet/mobile). CDP: CT-009 → datasheet button + 1 view caption + print-drawings button, built sheet = 7 spec rows / 1 view; CT-004 → no drawings section, request note present. `productTechnical` never adds a second button on re-render.",
    "- Rollback: remove the `productTechnical()` call and the datasheet function block from `site-extra.js`, drop the datasheet CSS from `growth.css`, and set the token back to `21-15`. No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-8 report appended");
