import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-26", "manager-report.html");
const handoffPath = join(ROOT, "preview-26", "AI-HANDOFF.md");
const SECTION_ID = "preview-26-3d-models-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 — Preview 26: مدل سه‌بعدی تعاملی دستگاه‌ها";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PREVIEW 26 &middot; 3D MODELS &middot; 2026-12-16</div><h2>مدل سه‌بعدی تعاملی برای ۴۰ دستگاه (برش، جوش، حکاکی، تمیزکاری)</h2></div><p class="section-intro">Preview 26 یک کپی دقیق از Preview 23 است؛ تنها افزودهٔ آن یک نمایشگر سه‌بعدی است که در صفحهٔ هر دستگاه، مدل واقعی همان دستگاه را نشان می‌دهد.</p></div>

    <div class="panel"><h3>۱) چه چیزی ساخته شد</h3>
      <ul>
        <li>Preview 26 = کپی کامل Preview 23 (همان تم، همان صفحات، همان انیمیشن‌ها). فایل‌های سه‌بعدی فقط در همین نسخه اضافه شده‌اند و Preview 19 و 23 دست‌نخورده‌اند.</li>
        <li>فایل‌های جدید: <code>preview-26/model-3d-specs.js</code> (مشخصات ۴۰ دستگاه)، <code>preview-26/model-3d.js</code> (سازندهٔ مدل‌ها + دوربین + نمایشگر)، <code>preview-26/model-3d.css</code> (قاب و کنترل‌ها)، <code>preview-26/assets/vendor/three.min.js</code> (three.js r152، فقط هنگام نزدیک‌شدن نمایشگر بارگذاری می‌شود).</li>
        <li>در <code>preview-26/app.js</code> تابع <code>machine3d(p)</code> اضافه شد که فقط برای چهار دستهٔ cutting / welding / marking / cleaning مدل را رندر می‌کند؛ قطعات، نازل‌ها، سورس‌ها، هدها، چیلرها و مواد مصرفی مدل ندارند.</li>
        <li>مدل‌ها رویه‌ای (procedural) ساخته می‌شوند؛ هیچ تصویر یا فایل خارجی جدیدی دانلود نشده و حجم صفحه تقریباً تغییر نکرده است.</li>
      </ul></div>

    <div class="panel"><h3>۲) ۴۰ دستگاه مدل‌دار</h3>
      <ul>
        <li><b>برش (۱۳):</b> CT-001 تا CT-013 — خانواده‌های flatbed (میز تخت)، tube (لوله‌بر).</li>
        <li><b>جوش (۱۳):</b> WL-001 تا WL-010 و WELD-1500 / WELD-2000 / WELD-3000 — handheld، robot (بازو)، jewelry (رومیزی)، gantry.</li>
        <li><b>حکاکی و مارکینگ (۹):</b> ML-001 تا ML-008 و MK-FIBER-GENERIC — stand، cabinet، markpack، inline (نوار نقاله)، desktop.</li>
        <li><b>تمیزکاری (۵):</b> CL-001 تا CL-004 و CLEAN-GENERIC — cleanportable و cart.</li>
        <li>ابعاد هر مدل در <code>model-3d-specs.js</code> با منبع ثبت شده: <code>confirmed</code> (اعلامی کارفرما: CT-009 = ۱۱۰۰۰×۱۳۰۰×۲۴۰۰، MK-FIBER-GENERIC = ۹۰۰×۷۵۰×۸۸۰)، <code>catalog</code> (کاتالوگ همان خانواده) و <code>standard</code> (ابعاد استاندارد این کلاس دستگاه).</li>
      </ul></div>

    <div class="panel"><h3>۳) امکانات نمایشگر</h3>
      <ul>
        <li>چرخش با درگ، زوم با چرخ ماوس/دو انگشت، دکمه‌های روبرو / کنار / بالا / بازنشانی / نمای سیمی / چرخش خودکار.</li>
        <li>نشان ابعاد (طول × عرض × ارتفاع) با ذکر منبع عدد، و لوگوی سهند لیزِر روی بدنهٔ مدل.</li>
        <li>انیمیشن متناسب با هر خانواده: حرکت گانتری و جرقه، چرخش سه‌نظام، حرکت بازوی ربات، نوار نقاله، عبور پد تمیزکاری و… .</li>
        <li>هماهنگی خودکار با تم روشن/تیره، و احترام به <code>prefers-reduced-motion</code> (چرخش خودکار خاموش).</li>
        <li>قاب‌بندی (framing) دقیق: ارتفاع/فاصلهٔ دوربین با نمونه‌گیری از هندسهٔ واقعی مدل و جاروب کامل ۳۶۰ درجهٔ زاویه محاسبه می‌شود، پس مدل در هیچ زاویه‌ای از کادر بیرون نمی‌زند؛ با تغییر اندازهٔ قاب دوباره محاسبه می‌شود.</li>
      </ul></div>

    <div class="panel"><h3>۴) راستی‌آزمایی</h3>
      <table><thead><tr><th>سنجه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td><code>node tools/qa-3d-models.mjs</code> — هر ۴۰ دستگاه</td><td><b>۴۰/۴۰ ok، صفر خطا</b>؛ پوشش مدل ۸.۳٪ تا ۲۸.۶٪، حاشیهٔ همهٔ لبه‌ها ≥ ۴.۵٪، انیمیشن ۵.۲٪ تا ۱۷.۹٪</td></tr>
        <tr><td>جاروب ۱۲ زاویه‌ای (هر ۳۰ درجه) روی ۶ مدل نمونه</td><td>کمترین حاشیه ۳.۹٪ تا ۸.۵٪ — هیچ‌کدام بریده نشد</td></tr>
        <tr><td>تبلت (۷۶۸×۱۰۲۴) و موبایل (۳۹۰×۸۴۴)</td><td>هر ۶ مدل نمونه ok؛ قاب موبایل ۳۴۱×۳۴۱ بدون بریدگی</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code> — ۸ صفحه × ۳ ویوپورت</td><td><b>ALL CLEAN</b> (overflow صفر، خطای JS صفر)</td></tr>
        <tr><td>تم روشن</td><td>پس‌زمینهٔ روشن، پوشش مدل ۱۱.۱٪، صفر خطا</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۵) اصلاحات این دور</h3>
      <ul>
        <li>قاب‌بندی دوربین از حدس ابعادی به حل دقیقِ سیلوئت واقعی مدل تغییر کرد (نمونه‌گیری از هندسه، ۲۴ زاویهٔ افقی) و در تغییر اندازهٔ قاب بازمحاسبه می‌شود.</li>
        <li>خطوط کف (grid) کم‌رنگ‌تر شد تا با بدنهٔ دستگاه اشتباه گرفته نشود؛ ابزار QA هم حالا فقط سیلوئت خود دستگاه را می‌سنجد.</li>
        <li>رفع سرریز افقی ۵۳ پیکسلی در موبایل: <code>min-height: 320px</code> از قاب حذف شد و نسبت موبایل ۱:۱ شد (قبلاً نسبت + min-height قاب را ۴۲۵px پهن می‌کرد).</li>
      </ul></div>

    <div class="panel"><h3>۶) راه بازگشت</h3>
      <p>با <code>git revert</code> روی کامیت این دور، Preview 26 دقیقاً به کپی Preview 23 برمی‌گردد. نسخهٔ قبلی Preview 26 (تم استودیویی) در <code>_archive/preview-26-studio-20261216</code> نگه داشته شده و هیچ فایلی حذف نشده است. برای خاموش‌کردن فقط نمایشگر سه‌بعدی، کافی است فراخوانی <code>machine3d(p)</code> در <code>preview-26/app.js</code> برداشته شود.</p></div>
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
    "- Goal: Preview 26 = exact copy of Preview 23 + an interactive 3D model for each MACHINE product only (cutting / welding / marking / cleaning). Parts, nozzles, sources, heads, chillers and consumables deliberately have no model.",
    "- New files: `preview-26/model-3d-specs.js` (40 codes: CT-001..013, WL-001..010, WELD-1500/2000/3000, ML-001..008, MK-FIBER-GENERIC, CL-001..004, CLEAN-GENERIC; each `{family, dims:[L,W,H] mm, dimsSource:'confirmed'|'catalog'|'standard', accent, model, power}`), `preview-26/model-3d.js` (procedural builders per family, textures, orbit, theme, viewers), `preview-26/model-3d.css`, `preview-26/assets/vendor/three.min.js` (three.js r152 UMD, lazy-loaded only when a viewer nears the viewport).",
    "- Wiring: `preview-26/app.js` gained `machine3d(p)` (guarded to the 4 categories) rendered next to `productComponents(p)`; `preview-26/product.html` links the css + two scripts. Injected idempotently by `tools/apply-3d-section.mjs`.",
    "- Framing: camera distance is solved from sampled real geometry (8 bbox corners per mesh, scale ignored so animated parts are framed at their largest) over 24 azimuths; re-solved on resize unless the visitor moved the camera. Floor grid dimmed (alpha .17/.07 dark, .18/.08 light) so it no longer reads as machine geometry.",
    "- QA: `node tools/qa-3d-models.mjs http://127.0.0.1:8137` -> 40/40 ok, 0 problems (strong coverage 8.3-28.6%, min margin 4.5%, anim 5.15-17.87%, 0 JS/console errors). QA hides the ground/shadow planes before measuring so the measurement is the machine itself.",
    "- Extra QA: 12-angle azimuth sweep on 6 models -> worst margin 3.9-8.5% (never clipped); tablet 768x1024 and mobile 390x844 -> ok (mobile frame 341x341); light theme -> bg 232,240,248, coverage 11.1%, 0 errors; `node tools/qa-layout.mjs` on 8 preview-26 pages x 3 viewports -> ALL CLEAN.",
    "- Fixed this round: mobile 53px horizontal overflow (removed `min-height:320px` from `.model3d-frame`, mobile `aspect-ratio: 1/1`, added `width/max-width:100%`).",
    "- Rollback: `git revert` this round's commit restores Preview 26 to the Preview 23 copy; previous Preview 26 studio build is archived at `_archive/preview-26-studio-20261216`. To disable only the 3D viewer, drop the `machine3d(p)` call in `preview-26/app.js`. No files deleted.",
    "- Remaining ideas: GLTF export of the procedural models, per-model real-photo texture, and a small `tools/qa-3d-sweep.mjs` (the sweep script used here was a temp diagnostic).",
    ""
  ].join("\n");
  if (!handoff.includes(HANDOFF_MARK)) handoff = handoff.replace(/\s*$/, "") + "\n" + entry;
  writeFileSync(handoffPath, handoff);
}
console.log("report + handoff written");
