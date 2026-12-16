import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-19-image-render-fix-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 22) — رفع تصاویر خالی/بدون‌لوگوی محصولات";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PRODUCT IMAGES &middot; 2026-12-16</div><h2>رفع تصاویر خالی و بدون‌لوگوی محصولات</h2></div><p class="section-intro">درخواست: «محصولاتی که عکس ندارند را با عکس درست کن؛ پس‌زمینه سفید و ارم سهند لیزر بالا سمت چپ». بررسی نشان داد مشکل «فایلِ نداشتن» نبود، بلکه رندرنشدن بود.</p></div>

    <div class="panel"><h3>۱) ریشهٔ مشکل</h3>
      <p>پنجاه فایل SVG که به‌عنوان «تصویر محصول» استفاده می‌شوند، عکس داخلی و لوگو را با ارجاع <b>خارجی</b> (<code>&lt;image href="../...png"&gt;</code> و <code>href="../../logo-sahand-red.jpg"</code>) صدا می‌زدند. مرورگرها وقتی یک SVG را داخل تگ <code>&lt;img&gt;</code> می‌گذاریم اجازهٔ بارگذاری منابع خارجی را نمی‌دهند؛ نتیجه: یا کارت کاملاً سفید/خالی بود (مثل <code>CN011</code> و <code>CN001</code>) یا عکس بود ولی لوگو غایب بود (مثل <code>CP-LENS-RAY</code>). این مشکل با بررسی معمول «تصویر شکسته» دیده نمی‌شد، چون خودِ SVG سالم لود می‌شد.</p></div>

    <div class="panel"><h3>۲) کاری که انجام شد</h3>
      <ul>
        <li><b>۹۸ ارجاع خارجی در ۵۰ فایل SVG</b> به <code>data:</code> درون‌خطی تبدیل شد (base64 همان فایل موجود) تا عکس محصول و لوگو داخل خود SVG رندر شوند — بدون حذف هیچ فایل منبعی.</li>
        <li>نمونهٔ نقشهٔ ابعادی <code>ML-005-dimensions.svg</code> هم همین مشکل را داشت و اصلاح شد.</li>
        <li>دو محصول <code>CT-002</code> و <code>CT-005</code> که نسخهٔ استاندارد نداشتند، با پس‌زمینهٔ سفید + ارم بالا-چپ ساخته شدند (<code>assets/repaired/standardized-20261216/</code>) و ورودی <code>imageOverrides</code> در <code>app.js</code> پیش‌نمایش‌های ۱۹ و ۲۱ تا ۲۶ اضافه شد.</li>
        <li>فایل‌های تکراری قدیمی <code>assets/repaired/logo-standardized/*.svg</code> که استفاده نمی‌شوند دست‌نخورده ماندند (حذف نشد).</li>
      </ul></div>

    <div class="panel"><h3>۳) راستی‌آزمایی</h3>
      <table><thead><tr><th>سنجه</th><th>دامنه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td>رندر تصویر محصول</td><td>۹۷ محصول</td><td>صفر کارت خالی (قبلاً ۱۳ محصول لود نمی‌شد و ۵۰ مورد بدون لوگو)</td></tr>
        <tr><td>پس‌زمینهٔ سفید + ارم بالا-چپ</td><td>۹۷ محصول (رسم روی canvas و نمونه‌گیری پیکسل)</td><td>۹۷/۹۷ سالم</td></tr>
        <tr><td><code>qa-layout</code></td><td>۴ صفحه × ۳ عرض (کاتالوگ مصرفی/هد، محصول CN011 و CT-002)</td><td>ALL CLEAN — صفر سرریز، صفر تصویر شکسته، صفر خطای JS</td></tr>
        <tr><td>راستی‌آزمایی زنده</td><td>نمونه‌ها روی GitHub Pages</td><td>CN011=۲۰٫۹٪ و CL-001=۵۶٫۳٪ محتوای تصویر + لوگو موجود</td></tr>
      </tbody></table>
      <p>دستور بازرسی: <code>node tools/_verify-std.mjs</code> (پس‌زمینه + لوگو برای همهٔ ۹۷ محصول).</p></div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>همهٔ تغییرها افزودنی/بازنویسیِ همان فایل‌های ردیابی‌شده‌اند: <code>git revert 872f153</code> کل دور را برمی‌گرداند. هیچ فایل یا عکسی حذف نشد؛ دو فایل جدید فقط اضافه شده‌اند.</p></div>
  </section>
`;

const stripSection = (html) => html.replace(new RegExp('<section class="wrap section" id="' + SECTION_ID + '">[\\s\\S]*?</section>\\n?'), "");
let report = readFileSync(reportPath, "utf8");
report = stripSection(report).replace(/<\/body>/, section + "</body>");
writeFileSync(reportPath, report);

if (existsSync(handoffPath)) {
  let handoff = readFileSync(handoffPath, "utf8");
  const entry = [
    "",
    HANDOFF_MARK,
    "",
    "- Request: «محصولاتی که عکس ندارند را عکس‌دار کن؛ پس‌زمینه سفید و ارم سهند لیزر بالا-چپ». بررسی نشان داد مشکل «نبودِ فایل» نیست بلکه رندرنشدن است.",
    "- Root cause: 50 product-image SVGs referenced their inner photo and/or the Sahand logo via EXTERNAL hrefs. Browsers block external resource loads inside `<img>`-embedded SVG, so 13 cards rendered fully blank and 50 cards rendered without the logo. A normal broken-image check missed this because the SVG itself loaded fine.",
    "- Fix: inlined 98 external refs across 50 SVGs as `data:` URIs (recursive-safe, one level only; refs were png/jpg/webp). Same fix for `preview-19/assets/product-main/ML-005-dimensions.svg`. Standardized `CT-002` and `CT-005` (white bg + logo) as `assets/repaired/standardized-20261216/CT-00{2,5}.svg` and added `imageOverrides` entries in `preview-19/app.js` and `preview-21..26/app.js`. No files deleted; legacy `logo-standardized/*` duplicates left untouched.",
    "- Verified: 97/97 product images render with white background + logo (canvas pixel sampling, `tools/_verify-std.mjs`); 0 blank, 0 missing logo. `qa-layout` 4 pages x 3 viewports ALL CLEAN. Live GitHub Pages samples confirmed (CN011 20.9%, CL-001 56.3% content + logo).",
    "- Rollback: `git revert 872f153` (fully tracked; only two new files added).",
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
console.log("round-22 report appended");
