import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-19-uniform-canvas-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 25) — یکسان‌سازی اندازهٔ تصاویر همهٔ محصولات";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PRODUCT IMAGES &middot; 2026-12-16</div><h2>یک‌اندازه‌سازی تصاویر: همه روی بومِ ۱۲۰۰×۱۲۰۰</h2></div><p class="section-intro">در گرید کاتالوگ، تصاویری با بوم‌های مختلف (۱۲۵۴×۱۲۵۴، ۱۲۵۰×۱۲۵۰، ۱۱۲۰×۱۴۰۸، ۱۶۶۴×۹۲۸ و …) باعث می‌شد اندازهٔ دیده‌شدن محصول‌ها فرق کند. همه به یک بومِ واحد منتقل شدند.</p></div>

    <div class="panel"><h3>۱) قبل از اصلاح</h3>
      <table><thead><tr><th>بوم</th><th>تعداد</th></tr></thead><tbody>
        <tr><td dir="ltr">1200×1200</td><td>۷۸</td></tr>
        <tr><td dir="ltr">1254×1254</td><td>۷</td></tr>
        <tr><td dir="ltr">1250×1250</td><td>۵</td></tr>
        <tr><td dir="ltr">1120×1408</td><td>۴</td></tr>
        <tr><td dir="ltr">1216×1280 / 1184×1344 / 1664×928</td><td>۳</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۲) کاری که انجام شد</h3>
      <ul>
        <li>یک ابزار تازه: <code>tools/normalize-product-canvas.mjs</code> — تصویر فعلی هر محصول را می‌گیرد و آن را روی بومِ سفیدِ <b>۱۲۰۰×۱۲۰۰</b> می‌نشاند (نسبت تصویر حفظ می‌شود).</li>
        <li>تصاویر پهن (مثل <code>CT-012</code> با ۱۶۶۴×۹۲۸) بالاجین می‌شوند تا ارمِ موجودِ بالای تصویر در همان ناحیهٔ بالا-چپِ بومِ تازه باقی بماند.</li>
        <li>۱۹ محصولِ دارای بومِ ناهمگون اصلاح شدند و فایل‌های جدید در <code>assets/repaired/standard-canvas-20261216/</code> قرار گرفتند (هیچ فایل قدیمی حذف یا بازنویسی نشد).</li>
        <li>ورودی‌های <code>imageOverrides</code> و <code>productCardImageOverrides</code> در <code>preview-19</code> و <code>preview-21..26</code> به فایل‌های تازه اشاره می‌کنند.</li>
      </ul></div>

    <div class="panel"><h3>۳) راستی‌آزمایی</h3>
      <table><thead><tr><th>سنجه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td>اندازهٔ بومِ همهٔ تصاویر محصولات</td><td><b>۹۷/۹۷ = ۱۲۰۰×۱۲۰۰</b></td></tr>
        <tr><td>گوشه‌های سفید</td><td>۹۷/۹۷ (کمینهٔ روشنایی گوشه ≥ ۲۵۰)</td></tr>
        <tr><td>ارم در بالا-چپ</td><td>۹۷/۹۷</td></tr>
        <tr><td><code>node tools/_verify-std.mjs</code></td><td>۹۷/۹۷ سالم، ۰ خطا</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code></td><td>۴ صفحه × ۳ عرض → ALL CLEAN</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۴) راه بازگشت</h3>
      <p>نقشهٔ «مسیر قبلی ← جدید» در <code>assets/repaired/standard-canvas-20261216/rollback-overrides-standard-canvas.json</code> و کل دور در یک کامیت؛ با <code>git revert</code> برمی‌گردد.</p></div>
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
    "- Problem: product images used 7 different canvas sizes (1200x1200 x78, 1254x1254 x7, 1250x1250 x5, 1120x1408 x4, plus 1216x1280 / 1184x1344 / 1664x928), so products appeared at different scales in the catalogue grid.",
    "- Fix: new tool `tools/normalize-product-canvas.mjs` fits each image onto a 1200x1200 white canvas (aspect preserved; wide images are top-aligned so the existing top-left logo stays in the top-left region). 19 products rewritten as `preview-19/assets/repaired/standard-canvas-20261216/<CODE>.jpg`; overrides updated across preview-19 and 21..26; nothing overwritten or deleted.",
    "- Result: 97/97 product images are exactly 1200x1200 with white corners and the logo at the top-left (`node tools/_verify-std.mjs` -> 0 failing; size/logo audit -> no deviations).",
    "- Rollback: `git revert` this commit; previous values in `assets/repaired/standard-canvas-20261216/rollback-overrides-standard-canvas.json`.",
    "- Note: card/menu images (productCardImageOverrides) are intentionally product-only (no logo) per the earlier request that the mid-menu must show the product itself without an extra logo; all 20 cards are already 1200x1200.",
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
console.log("round-25 report appended");
