// Record the round-6 performance work (heavy-image WebP twins + wrapper-SVG
// rewrite, OPT_MAP wiring) in Preview 19's report page and handoff log.
// Idempotent: re-running replaces the round-6 section and keeps one handoff entry.
// Usage: node tools/append-report-round6.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round6-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 6) — سرعت بارگذاری تصاویر (WebP + بازنویسی SVG)";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 6 &middot; 2026-12-16</div><h2>دور ششم — سرعت بارگذاری (تصاویر WebP + بازنویسی SVG)</h2></div><p class="section-intro">درخواست: «سرعت لود خیلی پایینه». علت پیدا شد و رفع شد. Preview 19 و فایل‌های اصلی دست‌نخورده‌اند. همهٔ تصاویر از یک مسیر مشترک <code>assets/opt/</code> در ریشهٔ مخزن سرو می‌شوند.</p></div>

    <div class="panel"><h3>۱) ریشهٔ مشکل</h3>
      <p>همهٔ Preview‌ها تصاویر را از <code>../preview-19/&hellip;</code> و <code>../&lt;root&gt;.png</code> می‌گرفتند و هیچ نسخهٔ سبک‌تری سرو نمی‌شد. اندازه‌گیری با CDP روی <code>preview-23/index.html</code>: <b>۶.۷ مگابایت در ۳۱ منبع و <code>load</code> = ۵۸۵۸ میلی‌ثانیه</b>. سنگین‌ترین‌ها PNG‌های ۱.۸ مگابایتی و «SVG‌های پوسته»ی ۱.۸ مگابایتی بودند.</p>
      <p><b>کشف کلیدی:</b> بسیاری از فایل‌های «تمیز» که پسوند <code>.svg</code> دارند در واقع پوسته‌های زیرِ ۱ کیلوبایتی‌اند که با <code>&lt;image href="&hellip;"&gt;</code> یک PNG چندمگابایتی را می‌کشند؛ مجموع رسترِ پنهان حدود ۵۴ مگابایت بود.</p>
    </div>

    <div class="panel"><h3>۲) خط لولهٔ بهینه‌سازی (<code>tools/perf/</code>)</h3>
      <p><code>collect-images.mjs</code> همهٔ ارجاع‌های تصویری را از <code>data.js</code> و <code>app.js</code> استخراج کرد: <b>۲۰۹ تصویر محلی، ۱۱۷ مگابایت؛ ۱۳۴ فایل سنگین (≥۱۵۰KB) = ۱۱۱ مگابایت</b>. سپس <code>optimize.mjs</code> دو گذر انجام داد:</p>
      <ul>
        <li><b>گذر رستر:</b> هر تصویر سنگین با <code>sharp().rotate().resize(1400,1400,&#123;fit:"inside"&#125;).webp(&#123;quality:78&#125;)</code> به یک <code>.webp</code> کوچک تبدیل شد.</li>
        <li><b>گذر پوستهٔ SVG:</b> هر SVG که به یک رستر بیرونی ارجاع داشت، بازنویسی شد تا به <code>.webp</code> کنارش اشاره کند (خودِ SVG رستر نشد — رسترکردن پوسته، خروجی تمام‌سفید می‌داد).</li>
      </ul>
      <p>خروجی: <b>۱۱۱٫۲ مگابایت &rarr; ۶٫۷ مگابایت</b>؛ ۱۳۴/۱۳۴ فایل تبدیل شد و ۶۷ پوستهٔ SVG بازنویسی شد. <code>apply-map.mjs</code> جدول <code>OPT_MAP</code> (۱۹۹ نگاشت) را بین نشانگرهای <code>PERF-IMG-MAP</code> در <code>app.js</code> نوشت و <code>patch-app-svg.mjs</code> توابع <code>optimizeImage()</code> / <code>isSvgSrc()</code> را به <code>versionedImageUrl</code> و دو نقطهٔ تشخیص SVG وصل کرد.</p>
      <p class="pill-row"><span class="pill">۲۰۹ تصویر محلی</span><span class="pill">۱۱۷MB &rarr; ۶.۷MB</span><span class="pill">۶۷ SVG بازنویسی‌شده</span><span class="pill">۱۹۹ نگاشت</span></p>
    </div>

    <div class="panel"><h3>۳) نتیجهٔ اندازه‌گیری (روی سرور محلی، CDP)</h3>
      <p><code>preview-23/index.html</code>: <b><code>load</code> از ۵۸۵۸ms به ~۴۰۰ms</b> و کل از <b>۶.۷MB به ~۱.۱MB</b>. بقیهٔ صفحات: <code>product.html?code=WL-004</code> ~۳۲۶ms/۸۱۱KB، <code>?code=ML-001</code> ~۲۷۹ms/۷۹۰KB، <code>?code=MK-FIBER-GENERIC</code> ~۳۲۳ms/۸۱۲KB، <code>products.html?cat=welding</code> ~۴۸۷ms/۸۹۰KB؛ صفحهٔ اصلی preview-21 ~۳۳۸ms/۱۰۳۵KB، preview-22 ~۳۷۸ms/۱۰۴۹KB، preview-24 ~۳۸۶ms/۱۰۵۵KB. هر صفحه <b>۰ تصویر شکسته</b> (به‌جز یک <code>&lt;img alt=""&gt;</code> بدون <code>src</code> که از قبل وجود داشته و بی‌ضرر است).</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/index.html">preview-23 عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/product.html?code=WL-004">نمونهٔ محصول</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>فراخوانی‌های <code>optimizeImage()</code> در <code>versionedImageUrl</code> و شرط‌های <code>isSvgSrc()</code> را از <code>app.js</code> بردارید (یا جدول <code>OPT_MAP</code> را بین نشانگرهای <code>PERF-IMG-MAP</code> خالی کنید) و <code>app.js?v=</code> را به <code>19-image-corrections-20261215d</code> برگردانید. هیچ فایلی حذف نشد و <code>preview-19</code> دست‌نخورده است؛ فقط پیش‌نمایش‌های ۲۱ تا ۲۴ بهینه شدند.</p>
    </div>

    <div class="panel"><h3>۵) باقی‌مانده</h3>
      <p>۱۸ فایل سبک‌تر از ۱۵۰KB عمداً دست‌نخورده ماندند (تبدیل‌شان صرفه نداشت). بررسی چشمی صاحب پروژه روی چند صفحهٔ نمونه باقی است.</p>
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
    "- Root cause: Preview 21/22/23/24 served every image straight from `../preview-19/...` and `../<root>.png` with no lighter variant. CDP measured `preview-23/index.html` at 6.7 MB / 31 resources / `load` 5858 ms. Many \"clean\" `.svg` files are sub-1KB wrappers whose `<image href>` pulls a multi-MB PNG (~54 MB hidden raster across 68 wrappers).",
    "- New pipeline `tools/perf/`: `collect-images.mjs` (209 local images, 117 MB; 134 heavy >=150KB = 111 MB), `optimize.mjs` (two passes: heavy rasters -> `sharp().rotate().resize(1400,1400,inside).webp(q78)`; and each raster-referencing SVG wrapper rewritten to point at the sibling `.webp` — the SVG itself is NOT rasterised). Output: 111.24 MB -> 6.66 MB, 134/134 processed, 67 wrappers rewritten, written to shared repo-root `assets/opt/`.",
    "- Wiring: `apply-map.mjs` writes `OPT_MAP` (199 mappings) between `PERF-IMG-MAP:start/end` markers in `app.js`; `patch-app-svg.mjs` adds `optimizeImage()`/`isSvgSrc()` and routes `versionedImageUrl` + the two `.svg` test sites through them. `list-assets.mjs` emits `tools/perf/_addlist.txt` (only the 254 referenced `assets/opt` files get committed; 67 leftovers are never staged).",
    "- Tokens: `app.js?v=` bumped `19-image-corrections-20261215d` -> `19-image-corrections-20261216a` (preview-21/22/24) and `...16b` (preview-23). All four `app.js` pass `new Function(...)` syntax check.",
    "- Verified (CDP, local server, 1440x900): preview-23 index `load` 5858 -> ~400 ms, total 6.7 MB -> ~1.1 MB; WL-004 ~326 ms/811 KB; ML-001 ~279 ms/790 KB; MK-FIBER-GENERIC ~323 ms/812 KB; products?cat=welding ~487 ms/890 KB; preview-21/22/24 index ~338/378/386 ms at ~1.0 MB. 0 broken images on every page (only a pre-existing `img` with empty `src`).",
    "- Rollback: drop the `optimizeImage()` call in `versionedImageUrl` and the `isSvgSrc()` conditions in `app.js` (or empty `OPT_MAP`), and set `app.js?v=` back to `19-image-corrections-20261215d`. No files deleted; preview-19 untouched.",
    "- Still open: owner visual spot-check on a few sample pages; 18 images under 150 KB intentionally left as-is.",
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

console.log("round-6 report appended");
