import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-26", "manager-report.html");
const handoffPath = join(ROOT, "preview-26", "AI-HANDOFF.md");
const nextPath = join(ROOT, "preview-26", "NEXT-SESSION-PROMPT.md");
const SECTION_ID = "preview-26-3d-dims-2026-12-19";
const HANDOFF_MARK = "## 2026-12-19 — Preview 26: نمایش ابعاد روی مدل سه‌بعدی";
const NEXT_MARK = "## Preview 26 — نمایش ابعاد روی مدل سه‌بعدی — ۱۹ دسامبر ۲۰۲۶";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PREVIEW 26 &middot; 3D DIMENSIONS &middot; 2026-12-19</div><h2>نمایش ابعاد (طول × عرض × ارتفاع) روی مدل سه‌بعدی دستگاه‌ها</h2></div><p class="section-intro">ادامهٔ کارهای پیشنهادی دور قبل: دکمهٔ «ابعاد» در نوار ابزار نمایشگر سه‌بعدی که سه خط اندازه‌گیری با برچسب میلی‌متر را روی مدل روشن/خاموش می‌کند. به‌صورت پیش‌فرض خاموش است، پس ظاهر فعلی صفحه‌ها تغییری نکرده است.</p></div>

    <div class="panel"><h3>۱) چه چیزی اضافه شد</h3>
      <ul>
        <li>دکمهٔ نهم نوار ابزار: <b>ابعاد</b> (با <code>aria-pressed</code>) در <code>preview-26/model-3d.js</code> — فقط یک فایل تغییر کرد.</li>
        <li>سه خط اندازه‌گیری با رنگ فیروزه‌ای <code>0x62e2e5</code>: <b>طول (X)</b> در لبهٔ جلو، <b>عرض (Z)</b> در لبهٔ راست، <b>ارتفاع (Y)</b> که از وسط خط عرض بالا می‌رود؛ سر خطوط تیک دارند.</li>
        <li>برچسب‌ها از <code>spec.dims</code> همان محصول ساخته می‌شوند (مثلاً <code>5,200 mm</code>) و به‌صورت اسپرایت با پس‌زمینهٔ تیره و متن روشن روی مدل قرار می‌گیرند؛ پس در تم روشن و تیره خوانا هستند.</li>
        <li>با روشن‌شدن ابعاد، اگر کاربر دوربین را دستی نچرخانده باشد، فاصلهٔ دوربین دوباره حل می‌شود تا مدل و ابعاد با هم در کادر جا شوند.</li>
      </ul></div>

    <div class="panel"><h3>۲) چطور کادر دوربین تنظیم شد</h3>
      <ul>
        <li>نقاط خطوط و گوشه‌های برچسب‌ها به همان حل دقیق کادربندی اضافه شدند؛ کادربندی روی ۲۴ زاویهٔ چرخش کامل حل می‌شود، پس در هیچ زاویه‌ای (چرخش خودکار یا کشیدن با ماوس) خط یا برچسب بریده نمی‌شود.</li>
        <li>برچسب‌ها <b>کنار</b> خط قرار می‌گیرند نه روی آن؛ بنابراین فقط ضخامت برچسب به کادر اضافه می‌شود و متن می‌تواند بزرگ بماند.</li>
        <li>ارتفاع برچسب = <code>min(0.058 × بزرگ‌ترین بُعد، 0.7 × کوچک‌ترین بُعد افقی ÷ نسبت‌ابعاد متن)</code>؛ این سقف باعث می‌شود دستگاه‌های کشیده (مثل CT-009 لوله‌بر) با ابعادشان بیش از حد کوچک نشوند.</li>
        <li>خط ارتفاع از وسط خط عرض بالا می‌رود (نه از گوشهٔ جلو-راست) تا برچسبش از عمق دستگاه بیرون نزند.</li>
      </ul></div>

    <div class="panel"><h3>۳) اندازه‌گیری (اسنپ‌شات در زاویهٔ ثابت az0، بوم ۱۰۳۵×۶۴۶)</h3>
      <table><thead><tr><th>کد</th><th>پوشش بدون ابعاد</th><th>پوشش با ابعاد</th><th>نسبت</th><th>فاصلهٔ دوربین</th><th>ارتفاع برچسب روی صفحه</th></tr></thead><tbody>
        <tr><td>CT-001</td><td>۱۴.۸٪</td><td>۱۲.۹٪</td><td>۰.۸۷</td><td>۷.۹۶ → ۸.۶۶</td><td>۳۰–۳۸ px</td></tr>
        <tr><td>WL-001</td><td>۱۵.۰٪</td><td>۱۲.۹٪</td><td>۰.۸۶</td><td>۴.۵۹ → ۴.۹۷</td><td>۳۰–۳۸ px</td></tr>
        <tr><td>CL-001</td><td>۱۰.۶٪</td><td>۹.۲٪</td><td>۰.۸۷</td><td>۲.۴۴ → ۲.۶۹</td><td>۳۲–۴۱ px</td></tr>
        <tr><td>ML-002</td><td>۱۵.۲٪</td><td>۱۴.۹٪</td><td>۰.۹۸</td><td>۳.۰۳ → ۳.۱۰</td><td>۲۳–۲۸ px</td></tr>
        <tr><td>MK-FIBER-GENERIC</td><td>۲۶.۷٪</td><td>۲۵.۲٪</td><td>۰.۹۴</td><td>۲.۱۸ → ۲.۲۶</td><td>۲۲–۲۶ px</td></tr>
        <tr><td>CT-012</td><td>۲۳.۴٪</td><td>۱۹.۲٪</td><td>۰.۸۲</td><td>۸.۹۸ → ۹.۹۲</td><td>۳۱–۳۹ px</td></tr>
        <tr><td>CT-009 (لوله‌بر ۱۱ متری)</td><td>۸.۸٪</td><td>۶.۵٪</td><td>۰.۷۴</td><td>۱۴.۰۱ → ۱۵.۸۹</td><td>۲۳–۳۳ px</td></tr>
      </tbody></table>
      <p>در زاویهٔ ۹۰ درجه نسبت ۱.۰۰–۱.۰۳ است (ابعاد در آن زاویه پشت مدل‌اند). هیچ مدلی با ابعاد روشن بریده نشد؛ بدترین حاشیهٔ کادر <b>۳.۱٪</b> (ML-002) در جاروب ۶ زاویه‌ای است.</p></div>

    <div class="panel"><h3>۴) تست‌ها</h3>
      <table><thead><tr><th>سنجه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td><code>node tools/qa-3d-models.mjs</code> — CT-001، WL-001، CL-001 (ابعاد خاموش)</td><td><b>۳/۳ ok</b>؛ کادربندی پیش‌فرض تغییر نکرد</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code> — ۲ صفحه × ۳ ویوپورت</td><td><b>ALL CLEAN</b>، صفر خطای JS</td></tr>
        <tr><td><code>node tools/qa-3d-export.mjs</code> — CT-001، WL-001</td><td><b>۲/۲ ok</b>، ۹ دکمه، خروجی glTF معتبر</td></tr>
        <tr><td>جاروب ابعاد-روشن: ۴ مدل × ۶ زاویه</td><td>بدترین حاشیه ۳.۱٪، صفر بریدگی، صفر خطای JS</td></tr>
        <tr><td>بررسی چیدمان: تفاضل اسنپ‌شات با/بدون ابعاد در همان دوربین</td><td>کادر مدل از x ۲۷.۷–۷۹.۳٪ به ۲۱.۲–۸۱.۴٪ رسید؛ برچسب‌ها چسبیده به مدل، متن خوانا</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۵) راه بازگشت</h3>
      <p>دکمه پیش‌فرض خاموش است، پس با کامیت این دور هیچ صفحه‌ای ظاهراً تغییر نکرده است. برای حذف کامل: <code>git revert</code> کامیت <code>feat(preview-26): toggleable 3D dimension annotations</code> — تنها فایل <code>preview-26/model-3d.js</code> به حالت قبل برمی‌گردد. اسکریپت‌های <code>tools/_check-dims.mjs</code> و <code>tools/append-report-round26-dims.mjs</code> فقط ابزار QA/گزارش‌اند و روی سایت اثری ندارند.</p></div>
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
    "- Only file changed: `preview-26/model-3d.js`. New 9th toolbar button `ابعاد` (aria-pressed) toggles a Group with 3 dimension lines (X length at front edge z=sz/2+off, Z width at right edge x=sx/2+off, Y height rising from the middle of the Z line at x=xr,z=0), ticks, and canvas-sprite mm labels built from `spec.dims` (color 0x62e2e5, `depthTest:false`, renderOrder 10).",
    "- Labels sit BESIDE their line (gap = lblH/2 + off*0.4) so only their thickness enters the framing box. `lblH = min(big*0.058, 0.7*min(sx,sz)/maxTextAspect)` — caps labels on long thin machines (CT-009). Font 44px in a 64px-tall canvas sized to the text.",
    "- `distFor()` now loops pass 0 = `pts` (sampled geometry) and pass 1 = `dimPts` (line endpoints + label corners, y relative to look.y) only when `dimsOn`; `computeFit` still solves 24 azimuths, `resize()` re-solves when `!state.userMoved`.",
    "- Toggling the button re-solves the fit only if the user hasn't moved the camera; dims are OFF by default so all previous QA numbers are unchanged.",
    "- Measured at fixed azimuth (az0, 1035x646 canvas): coverage with dims on / off = CT-001 0.87, WL-001 0.86, CL-001 0.87, ML-002 0.98, MK-FIBER-GENERIC 0.94, CT-012 0.82, CT-009 0.74 (dist 14.01 -> 15.89); at az0+90deg ratio 1.00-1.03. Label height on screen 22-41 px. Dims-on sweep (4 models x 6 azimuths): worst margin 3.1% (ML-002), no clipping, 0 JS errors.",
    "- QA: qa-3d-models 3/3 ok (CT-001, WL-001, CL-001), qa-layout 2 pages x 3 viewports ALL CLEAN, qa-3d-export 2/2 ok (9 buttons). Temp QA script: `tools/_check-dims.mjs` (untracked).",
    "- Rollback: `git revert` this commit (only model-3d.js changes); button default off means zero visual change on any page until clicked.",
    ""
  ].join("\n");
  if (!handoff.includes(HANDOFF_MARK)) handoff = handoff.replace(/\s*$/, "") + "\n" + entry;
  writeFileSync(handoffPath, handoff);
}

if (existsSync(nextPath)) {
  let next = readFileSync(nextPath, "utf8");
  const note = [
    "",
    NEXT_MARK,
    "- دکمهٔ «ابعاد» به نوار ابزار نمایشگر سه‌بعدی preview-26 اضافه شد (model-3d.js): سه خط اندازه‌گیری + برچسب میلی‌متر از spec.dims، پیش‌فرض خاموش، شامل کادربندی ۲۴ زاویه‌ای.",
    "- QA: qa-3d-models 3/3، qa-layout ALL CLEAN، qa-3d-export 2/2 (۹ دکمه)؛ جاروب ابعاد-روشن ۴ مدل × ۶ زاویه بدون بریدگی (بدترین حاشیه ۳.۱٪).",
    "- rollback: git revert کامیت این دور.",
    ""
  ].join("\n");
  if (!next.includes(NEXT_MARK)) next = next.replace(/\s*$/, "") + "\n" + note;
  writeFileSync(nextPath, next);
}
console.log("report + handoff + next-session written");
