import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-26", "manager-report.html");
const handoffPath = join(ROOT, "preview-26", "AI-HANDOFF.md");
const SECTION_ID = "preview-26-3d-tools-2026-12-19";
const HANDOFF_MARK = "## 2026-12-19 — Preview 26: ابزار جاروب QA، تمام‌صفحه و خروجی GLTF";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PREVIEW 26 &middot; 3D TOOLING &middot; 2026-12-19</div><h2>ابزار جاروب ۳۶۰ درجه، تمام‌صفحه و خروجی GLTF برای مدل‌های سه‌بعدی</h2></div><p class="section-intro">ادامهٔ کارهای پیشنهادی دور قبل: ابزار دائمی QA برای چرخش کامل، دو دکمهٔ تازه در نمایشگر و راستی‌آزمایی ساختار GLTF.</p></div>

    <div class="panel"><h3>۱) ابزار دائمی جاروب زاویه‌ای</h3>
      <ul>
        <li>فایل تازه: <code>tools/qa-3d-sweep.mjs</code> — نمایشگر را در هر ۴۵ درجه (۸ زاویه) می‌چرخاند و برای هر زاویه حاشیهٔ سیلوئت دستگاه را می‌سنجد؛ اگر در هر زاویه‌ای دستگاه از کادر بیرون بزند، ابزار با کد خطا خارج می‌شود.</li>
        <li>اجرا روی <b>هر ۴۰ دستگاه</b>: <b>۴۰/۴۰ ok، صفر مشکل</b>. کمترین حاشیه ۳.۷٪ (ML-002 و CT-010) و کمترین پوشش ۴.۸٪ (CT-009).</li>
        <li>خروجی: <code>tools/research/model3d-sweep.json</code> و <code>tools/research/model3d-sweep-40.txt</code>.</li>
      </ul></div>

    <div class="panel"><h3>۲) دو دکمهٔ تازه در نوار ابزار نمایشگر</h3>
      <ul>
        <li><b>تمام‌صفحه:</b> خود قاب سه‌بعدی تمام‌صفحه می‌شود (Fullscreen API)، بوم تغییر اندازه می‌دهد و قاب‌بندی دوربین دوباره حل می‌شود؛ برچسب دکمه به «خروج از تمام‌صفحه» تغییر می‌کند. خطای Promise در مرورگرهایی که اجازه نمی‌دهند بی‌صدا گرفته می‌شود.</li>
        <li><b>دانلود GLTF:</b> مدل به‌صورت یک فایل <code>.gltf</code> خودبسنده (glTF 2.0، بافر base64 درون‌فایل) دانلود می‌شود؛ شامل مش‌ها، نرمال‌ها و رنگ‌های PBR. پلاک‌های لوگو (decal) از خروجی کنار گذاشته می‌شوند. حجم خروجی ۳۰ تا ۲۴۸ کیلوبایت.</li>
        <li>CSS تمام‌صفحه در <code>preview-26/model-3d.css</code> افزوده شد.</li>
      </ul></div>

    <div class="panel"><h3>۳) راستی‌آزمایی</h3>
      <table><thead><tr><th>سنجه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td><code>node tools/qa-3d-sweep.mjs</code> — ۴۰ دستگاه × ۸ زاویه</td><td><b>۴۰/۴۰ ok</b>، کمترین حاشیه ۳.۷٪</td></tr>
        <tr><td><code>node tools/qa-3d-export.mjs</code> — ۸ مدل نمونه</td><td><b>۸/۸ ok</b>؛ ۸ دکمه، glTF معتبر، طول بافر و دسترسی‌ها درست</td></tr>
        <tr><td><code>node tools/qa-3d-models.mjs</code> — ۳ مدل نمونه</td><td>۳/۳ ok (قاب‌بندی تغییر نکرده)</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code> — ۳ صفحه × ۳ ویوپورت</td><td><b>ALL CLEAN</b>، صفر خطای JS</td></tr>
        <tr><td>کلیک دکمهٔ تمام‌صفحه در مرورگر بی‌سر</td><td>صفر خطای JS/کنسول</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۴) راه بازگشت</h3>
      <p>با <code>git revert</code> روی کامیت این دور، دو دکمه و ابزارهای تازه برداشته می‌شوند و نمایشگر سه‌بعدی به همان حالت ۱۶ دسامبر برمی‌گردد. فایل‌های <code>tools/qa-3d-sweep.mjs</code> و <code>tools/qa-3d-export.mjs</code> فقط ابزار QA هستند و روی سایت اثری ندارند.</p></div>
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
    "- New QA tool: `tools/qa-3d-sweep.mjs` — rotates each viewer through 8 azimuths (45 deg steps), measures the strong silhouette margins per angle and exits non-zero on any clip. Result on all 40 codes: 40/40 ok, worst margin 3.7% (ML-002, CT-010), min coverage 4.8% (CT-009). Writes `tools/research/model3d-sweep.json`.",
    "- Viewer toolbar (preview-26/model-3d.js): added `تمام‌صفحه` (Fullscreen API on the frame, CSS `:fullscreen` in model-3d.css, ResizeObserver re-solves the fit, label toggles to `خروج از تمام‌صفحه`, promise rejections caught) and `دانلود GLTF` (self-contained glTF 2.0 export, meshes + normals + PBR base colours, decals skipped, 30-248 KB).",
    "- New QA tool: `tools/qa-3d-export.mjs` — checks the 8 toolbar buttons and validates the glTF structure (asset version, buffer length vs base64, bufferView bounds, accessor min/max finite). 8/8 sample models ok.",
    "- QA: qa-3d-models 3/3 ok (framing unchanged), qa-layout 3 pages x 3 viewports ALL CLEAN, fullscreen click in headless -> 0 JS/console errors.",
    "- Rollback: `git revert` this round's commit restores the 16 Dec viewer; the two QA tools are standalone and do not affect the site.",
    ""
  ].join("\n");
  if (!handoff.includes(HANDOFF_MARK)) handoff = handoff.replace(/\s*$/, "") + "\n" + entry;
  writeFileSync(handoffPath, handoff);
}
console.log("report + handoff written");
