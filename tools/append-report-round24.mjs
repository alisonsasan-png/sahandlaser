import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-19-nozzle-photos-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 24) — عکس اختصاصی نازل‌ها و بازرسی کامل تصاویر";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PRODUCT IMAGES &middot; 2026-12-16</div><h2>عکس اختصاصی نازل‌ها + بازرسی کامل ۹۷ تصویر</h2></div><p class="section-intro">پس از دور ۲۳، یک بازرسی کامل انجام شد تا مطمئن شویم هیچ محصولی «بی‌عکس/خالی/ناخوانا» نمانده و عکس‌های تکراریِ بین دو محصول جدا شوند.</p></div>

    <div class="panel"><h3>۱) نتیجهٔ بازرسی کامل</h3>
      <ul>
        <li>هر ۹۷ تصویر محصول بازرسی شد (وجود فایل، قابل‌رمزگشایی بودن، و اینکه SVG فقط لوگوی تنها نباشد): <b>هیچ محصولی بدون تصویر نیست</b>.</li>
        <li><code>tools/_verify-std.mjs</code>: ۹۷/۹۷ با پس‌زمینهٔ سفید + ارم سالم، ۰ خطا.</li>
        <li>بررسی تکراری‌بودن فایل‌ها (هش MD5): تنها یک تکرار باقی ماند — <code>WL-006</code> و <code>WL-007</code> که در آرشیو فقط یک عکس مشترک دارند؛ عمداً دست‌نخورده ماند تا عکسِ ماشین نامرتبط جایگزین نشود.</li>
      </ul></div>

    <div class="panel"><h3>۲) تغییرهای این دور</h3>
      <table><thead><tr><th>کد</th><th>وضعیت قبلی</th><th>وضعیت جدید</th><th>منبع</th></tr></thead><tbody>
        <tr><td dir="ltr"><code>CN002</code></td><td>عکس مشترک با CN004</td><td>عکس اختصاصی نازل TRA</td><td dir="ltr">raypek.com</td></tr>
        <tr><td dir="ltr"><code>CN004</code></td><td>عکس مشترک با CN002</td><td>عکس اختصاصی نازل تک‌لایه</td><td dir="ltr">fonlandlaser.com</td></tr>
        <tr><td dir="ltr"><code>CN010</code></td><td>عکس بازساخته</td><td>عکس واقعی نازل TRA برای BM114S</td><td dir="ltr">micyjz.com</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۳) راستی‌آزمایی</h3>
      <ul>
        <li>هر ۳۷ فایل استاندارد: گوشه‌ها سفید (۲۵۵)، ارم در ناحیهٔ بالا-چپ، محتوای محصول موجود — <b>۰ خطا</b>.</li>
        <li><code>node tools/qa-layout.mjs</code> روی <code>cat=consumables</code> و صفحهٔ <code>CN002</code>/<code>CN010</code> در ۳ عرض: <b>ALL CLEAN</b>.</li>
        <li>بررسی زنده روی GitHub Pages پس از انتشار انجام می‌شود.</li>
      </ul></div>

    <div class="panel"><h3>۴) راه بازگشت</h3>
      <p>این دور هم کامیت مستقل دارد؛ <code>git revert</code> آن را برمی‌گرداند و مسیر همهٔ overrideها تغییر نکرده است. تصاویر قبلی این سه محصول در تاریخچهٔ گیت موجودند.</p></div>
  </section>
`;

const stripSection = (html) =>
  html.replace(new RegExp('<section class="wrap section" id="' + SECTION_ID + '">[\\s\\S]*?</section>\\n?'), "");
let report = readFileSync(reportPath, "utf8");
report = stripSection(report).replace(/<\/body>/, section + "</body>");
writeFileSync(reportPath, report);

if (existsSync(handoffPath)) {
  let handoff = readFileSync(handoffPath, "utf8");
  const entry = [
    "",
    HANDOFF_MARK,
    "",
    "- Full audit of all 97 product images: no product is missing an image; every image file exists and decodes. `tools/_verify-std.mjs` -> 97/97 white bg + logo, 0 failing.",
    "- MD5 duplicate scan: only WL-006/WL-007 still share one archive photo (the archive holds a single image for both). Left as-is on purpose, to avoid substituting an unrelated machine photo.",
    "- New distinct real photos: CN002 (RayTools TRA nozzle, raypek.com), CN004 (single-layer nozzle, fonlandlaser.com), CN010 (TRA nozzle for BM114S, micyjz.com). Same file paths, so no override edits were needed.",
    "- Verified: all 37 composites pass the white-corner + logo check; `node tools/qa-layout.mjs` over cat=consumables and the CN002/CN010 product pages x 3 viewports -> ALL CLEAN.",
    "- Rollback: `git revert` this commit; previous image bytes remain in git history.",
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
console.log("round-24 report appended");
