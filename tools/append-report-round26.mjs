import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-19-uniform-scale-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 26) — uniform product scale (longest side = 1000px)";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PRODUCT IMAGES &middot; 2026-12-16</div><h2>یکسان‌سازی اندازهٔ محصول در تصاویر (ضلع بلند ۱۰۰۰ پیکسل)</h2></div><p class="section-intro">دور قبل همهٔ تصاویر به بوم یکسان ۱۲۰۰×۱۲۰۰ منتقل شدند، ولی اندازهٔ خودِ محصول داخل بوم بین ۵۰۳ تا ۱۱۶۹ پیکسل فرق داشت؛ محصول‌های کوچک ریز و بزرگ‌ها درشت دیده می‌شدند. این دور اندازهٔ محصول را در کل کاتالوگ یکسان می‌کند.</p></div>

    <div class="panel"><h3>۱) مسئله</h3>
      <ul>
        <li>کادر محتوای تصاویر (بدون ناحیهٔ لوگو) بین <b>۵۰۳ تا ۱۱۶۹ پیکسل</b> بود؛ میانهٔ ۹۵۱.</li>
        <li>در نتیجه در شبکهٔ کاتالوگ و «در همین خانواده»، بعضی محصول‌ها خیلی ریز و بعضی چسبیده به لبه دیده می‌شدند.</li>
      </ul></div>

    <div class="panel"><h3>۲) کاری که انجام شد</h3>
      <ul>
        <li>ابزار تازه: <code>tools/uniform-product-scale.mjs</code> — کادر محتوای هر تصویر را پیدا می‌کند (ناحیهٔ لوگو را نادیده می‌گیرد)، آن را می‌برد و ضلع بلندش را به <b>۱۰۰۰ پیکسل</b> می‌رساند (سقف بزرگ‌نمایی ۲٫۰۵×)، وسط بوم سفید ۱۲۰۰×۱۲۰۰ می‌گذارد (حاشیهٔ بالای ۱۳۰ تا با لوگو تلاقی نکند) و <b>لوگو را در ۳۶,۲۶ دوباره مهر می‌زند</b>.</li>
        <li>هر ۹۷ تصویر محصول بازتولید شد در <code>preview-19/assets/repaired/uniform-scale-20261216/&lt;CODE&gt;.jpg</code>.</li>
        <li>برای نگه‌داشتن تصمیم قبلی (منوی میانی بدون لوگوی اضافه)، <b>۲۰ نسخهٔ کارتی</b> هم ساخته شد: <code>&lt;CODE&gt;-card.jpg</code> با همان برش و اندازه ولی بدون لوگو (ابزار <code>tools/wire-uniform-card-images.mjs</code>).</li>
        <li>نگاشت‌های <code>imageOverrides</code> و <code>productCardImageOverrides</code> در <code>preview-19</code> و <code>preview-21..26</code> به‌روزرسانی شدند.</li>
        <li>توکن cache در ۲۳ فایل HTML از <code>19-image-corrections-20261215d</code> به <code>19-uniform-scale-20261216</code> تغییر کرد تا مرورگرها تصاویر تازه را بگیرند.</li>
        <li>هیچ فایل قدیمی حذف یا بازنویسی نشد؛ همهٔ تصاویر قبلی سرِ جای خودشان هستند.</li>
      </ul></div>

    <div class="panel"><h3>۳) راستی‌آزمایی</h3>
      <table><thead><tr><th>سنجه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td>اندازهٔ بوم همهٔ تصاویر محصول</td><td><b>۹۷/۹۷ = ۱۲۰۰×۱۲۰۰</b></td></tr>
        <tr><td>ضلع بلند محتوا (هدف ۱۰۰۰)</td><td>کمینه ۹۷۶ / میانه ۹۸۸ / بیشینه ۹۹۹ — هیچ انحراف بیش از ۳۰</td></tr>
        <tr><td>گوشه‌های سفید</td><td>۹۷/۹۷</td></tr>
        <tr><td>لوگو در بالا-چپ</td><td>۹۷/۹۷</td></tr>
        <tr><td>تصاویر کارتی بدون لوگو</td><td>۲۰/۲۰</td></tr>
        <tr><td><code>node tools/verify-uniform-images.mjs</code></td><td>problems: 0</td></tr>
        <tr><td><code>node tools/_verify-std.mjs</code></td><td>۹۷/۹۷ سالم، ۰ خطا</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code></td><td>cutting/welding/marking/cleaning/source/head/consumables/parts + دو صفحهٔ محصول × ۳ ویوپورت → ALL CLEAN</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۴) راه بازگشت</h3>
      <p>با <code>git revert</code> روی دو کامیت این دور (uniform scale و card images) همه‌چیز برمی‌گردد. نقشهٔ «مسیر قبلی ← جدید» در <code>assets/repaired/uniform-scale-20261216/rollback-overrides-uniform-scale.json</code> است. پس از بازگشت، توکن cache را دوباره به <code>19-image-corrections-20261215d</code> برگردانید.</p></div>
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
    "- Problem: even after the round-25 canvas normalization, the product content inside the 1200x1200 canvas ranged from 503px to 1169px, so products looked different sizes in the grid and in the mid-menu cards.",
    "- Fix: new tool `tools/uniform-product-scale.mjs` finds each image's content bbox (ignoring the logo box), crops it, scales the LONGEST side to 1000px (upscale cap 2.05x), centres it on a fresh 1200x1200 white canvas (top margin >= 130 so it never touches the logo) and re-stamps the logo at x=36, y=26. All 97 products re-emitted to `preview-19/assets/repaired/uniform-scale-20261216/<CODE>.jpg`.",
    "- Mid-menu cards: 20 product-only variants `<CODE>-card.jpg` (same framing, logo box blanked to white) are wired into `productCardImageOverrides` via `tools/wire-uniform-card-images.mjs`, keeping the round-24/25 decision that mid-menu images show the product itself without an extra logo.",
    "- Cache: the `app.js` cache token bumped from `19-image-corrections-20261215d` to `19-uniform-scale-20261216` in 23 HTML files (preview-19 and 21..26).",
    "- Verified: `node tools/verify-uniform-images.mjs` -> 0 problems (97 main images 1200x1200 with white corners + logo, longest side 976..999, top margin >= 120; 20 card images without logo). `node tools/_verify-std.mjs` -> 97/97, 0 failing. `node tools/qa-layout.mjs` over 8 category pages + 2 product pages x 3 viewports -> ALL CLEAN.",
    "- Rollback: `git revert` the two round-26 commits; override map in `assets/repaired/uniform-scale-20261216/rollback-overrides-uniform-scale.json` (keys `<preview>:card` hold the previous card overrides). Restore the cache token afterwards.",
    "- Source resolution note: `uniform-product-scale.mjs` never reads its own output; it walks back through the uniform-scale rollback file, then the round-25 standard-canvas rollback, then the original repo asset.",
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
console.log("round-26 report appended");
