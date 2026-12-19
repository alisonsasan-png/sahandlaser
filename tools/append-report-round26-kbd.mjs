import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-26", "manager-report.html");
const handoffPath = join(ROOT, "preview-26", "AI-HANDOFF.md");
const nextPath = join(ROOT, "preview-26", "NEXT-SESSION-PROMPT.md");
const SECTION_ID = "preview-26-3d-kbd-2026-12-19";
const HANDOFF_MARK = "## 2026-12-19 — Preview 26: دسترس‌پذیری کیبوردی نمایشگر سه‌بعدی";
const NEXT_MARK = "## Preview 26 — دسترس‌پذیری کیبوردی نمایشگر — ۱۹ دسامبر ۲۰۲۶";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PREVIEW 26 &middot; ACCESSIBILITY &middot; 2026-12-19</div><h2>دسترس‌پذیری کیبوردی نمایشگر سه‌بعدی</h2></div><p class="section-intro">نمایشگر سه‌بعدی تا این دور فقط با ماوس/لمس چرخانده می‌شد. این دور بوم نمایشگر قابل‌فوکوس شد و با کیبورد هم می‌شود مدل را چرخاند، بزرگ‌نمایی کرد و بازنشانی کرد.</p></div>

    <div class="panel"><h3>۱) تغییرات</h3>
      <ul>
        <li><code>preview-26/model-3d.js</code>: بوم <code>.model3d-canvas</code> صاحب <code>tabindex="0"</code>، <code>role="img"</code> و <code>aria-label</code> شد («مدل سه‌بعدی CT-001 — چرخش با کلیدهای جهت‌دار، بزرگ‌نمایی با + و −، بازنشانی با Home»).</li>
        <li>کلیدها: <b>چپ/راست</b> چرخش افقی (۰.۱۵ رادیان)، <b>بالا/پایین</b> زاویهٔ ارتفاع (۰.۱ رادیان)، <b>+ / =</b> بزرگ‌نمایی، <b>− / _</b> کوچک‌نمایی، <b>Home / 0</b> بازنشانی. کلیدهای ترکیبی با Ctrl/Alt/Meta دست‌نخورده می‌مانند و <code>preventDefault</code> فقط روی کلیدهای پشتیبانی‌شده اعمال می‌شود.</li>
        <li>دکمهٔ «بازنشانی» و کلید Home حالا <code>state.userMoved = false</code> را هم برمی‌گردانند تا کادربندی دوربین دوباره حل شود.</li>
        <li><code>preview-26/model-3d.css</code>: حلقهٔ فوکوس <code>.model3d-canvas:focus-visible</code> با رنگ فیروزه‌ای <code>#62e2e5</code>.</li>
        <li><code>preview-26/app.js</code>: متن راهنمای بالای نمایشگر و متن <code>.model3d-hint</code> به‌روز شد (اشاره به کلیدهای جهت‌دار، دکمهٔ «ابعاد»، تمام‌صفحه و دانلود مدل).</li>
        <li>توکن کش در ۲۲ فایل HTML پیش‌نمایش ۲۶ به‌روز شد: <code>app.js?v=26-dims-20261219</code> و <code>model-3d.js?v=26-2</code> / <code>model-3d.css?v=26-2</code>.</li>
      </ul></div>

    <div class="panel"><h3>۲) تست‌ها</h3>
      <table><thead><tr><th>سنجه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td>تست کیبورد (CT-001): فوکوس بوم، ۳× ArrowRight، ۲× +، سپس Home</td><td>دوربین از <code>[5.96, 3.72, 4.50]</code> به <code>[5.79, 3.12, 0.70]</code> رفت (چرخش + زوم) و Home به <code>[6.35, 3.72, 3.91]</code> = کادربندی اولیه برگشت؛ <code>defaultPrevented</code> درست؛ صفر خطای JS</td></tr>
        <tr><td>ویژگی‌ها</td><td><code>tabindex="0"</code>، <code>role="img"</code>، <code>aria-label</code> فارسی، متن hint به‌روز</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code> — product.html (CT-001) و products.html?cat=cutting × ۳ ویوپورت</td><td><b>ALL CLEAN</b>، صفر خطای JS</td></tr>
        <tr><td><code>node tools/qa-3d-models.mjs</code> — CT-001، WL-001</td><td><b>۲/۲ ok</b> (کادربندی تغییر نکرد)</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۳) راه بازگشت</h3>
      <p><code>git revert</code> کامیت <code>feat(preview-26): keyboard accessibility for the 3D viewer</code> — فایل‌های <code>model-3d.js</code>، <code>model-3d.css</code>، <code>app.js</code> و توکن‌های کش ۲۲ فایل HTML به حالت قبل برمی‌گردند. هیچ فایلی حذف نشده است.</p></div>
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
    "- `preview-26/model-3d.js`: `.model3d-canvas` gets `tabindex=0`, `role=img`, Persian `aria-label`; keydown handler: ArrowLeft/Right az ±0.15, ArrowUp/Down pol ±0.1 (clamped 0.12..PI/2-0.02), `+`/`=` dist*0.88, `-`/`_` dist*1.14 (clamped to state.dist*0.32..3.2), Home/0 orbit.reset() + state.userMoved=false. Ctrl/Alt/Meta combos ignored; preventDefault only for handled keys.",
    "- Reset button now also sets `state.userMoved = false` so resize() re-solves the fit after a reset.",
    "- `preview-26/model-3d.css`: `.model3d-canvas:focus-visible { outline: 3px solid #62e2e5; outline-offset: -3px; }`.",
    "- `preview-26/app.js`: updated the 3D lead paragraph and `.model3d-hint` text (mentions arrow keys, ابعاد, تمام‌صفحه, دانلود مدل).",
    "- Cache tokens bumped in all 22 preview-26 HTML files: `app.js?v=26-dims-20261219`, `model-3d.js?v=26-2`, `model-3d.css?v=26-2`.",
    "- Tests: keyboard test on CT-001 (focus + 3x ArrowRight + 2x '+' -> cam [5.96,3.72,4.50] -> [5.79,3.12,0.70]; Home -> [6.35,3.72,3.91] = initial fit), 0 JS errors; qa-layout 2 pages x 3 viewports ALL CLEAN; qa-3d-models 2/2 ok.",
    "- Rollback: `git revert` this commit.",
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
    "- دسترس‌پذیری کیبوردی نمایشگر سه‌بعدی: tabindex/role/aria-label روی بوم، کلیدهای جهت‌دار برای چرخش، +/- برای زوم، Home برای بازنشانی، حلقهٔ فوکوس در CSS.",
    "- متن راهنمای app.js و hint به‌روز شد؛ توکن کش app.js/model-3d.js/model-3d.css در ۲۲ فایل HTML بالا رفت.",
    "- QA: تست کیبورد ok، qa-layout ALL CLEAN، qa-3d-models 2/2 ok. rollback: git revert کامیت این دور.",
    ""
  ].join("\n");
  if (!next.includes(NEXT_MARK)) next = next.replace(/\s*$/, "") + "\n" + note;
  writeFileSync(nextPath, next);
}
console.log("report + handoff + next-session written");
