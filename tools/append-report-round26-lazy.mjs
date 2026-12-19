import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-26", "manager-report.html");
const handoffPath = join(ROOT, "preview-26", "AI-HANDOFF.md");
const nextPath = join(ROOT, "preview-26", "NEXT-SESSION-PROMPT.md");
const SECTION_ID = "preview-26-3d-lazy-2026-12-19";
const HANDOFF_MARK = "## 2026-12-19 — Preview 26: بارگذاری تنبل three.js (بهبود سرعت صفحهٔ محصول)";
const NEXT_MARK = "## Preview 26 — بارگذاری تنبل three.js — ۱۹ دسامبر ۲۰۲۶";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">PREVIEW 26 &middot; PERFORMANCE &middot; 2026-12-19</div><h2>بارگذاری تنبل three.js — صفحهٔ محصول دیگر منتظر ۶۳۳ کیلوبایت جاوااسکریپت نمی‌ماند</h2></div><p class="section-intro">پیش‌تر به‌محض باز شدن صفحهٔ محصول، اسکریپت three.js (۶۳۳ کیلوبایت) بلافاصله دانلود و اجرا می‌شد، در حالی که نمایشگر سه‌بعدی پایین‌تر از دید کاربر است. حالا این فایل فقط وقتی دانلود می‌شود که نمایشگر به ۹۰۰ پیکسلِ دید کاربر برسد.</p></div>

    <div class="panel"><h3>۱) تغییر</h3>
      <ul>
        <li><code>preview-26/model-3d.js</code>، تابع <code>initFrame</code>: به‌جای فراخوانی فوری <code>loadThree()</code>، یک <code>IntersectionObserver</code> با <code>rootMargin: "900px 0px"</code> روی قاب نمایشگر ثبت می‌شود؛ اولین بار که قاب وارد این محدوده شود، <code>bootViewer()</code> اجرا می‌شود: بررسی WebGL، دانلود three.js، ساخت نمایشگر و اتصال observer دید (که رندر را در دید شروع/توقف می‌کند).</li>
        <li>اگر مرورگر <code>IntersectionObserver</code> نداشته باشد، رفتار قبلی (بارگذاری فوری) حفظ می‌شود.</li>
        <li>بررسی WebGL هم به <code>bootViewer</code> منتقل شد تا در بارگذاری اولیه حتی یک بافت WebGL هم ساخته نشود.</li>
        <li>توکن کش <code>model-3d.js</code> در <code>product.html</code> به <code>v=26-3</code> به‌روز شد.</li>
      </ul></div>

    <div class="panel"><h3>۲) تست‌ها</h3>
      <table><thead><tr><th>سنجه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td>صفحهٔ محصول قبل از اسکرول (قاب در y=۳۲۲۴px)</td><td><code>window.THREE</code> تعریف نشده، <code>__model3d</code> ساخته نشده، <code>__boot3d</code> آماده — three.js دانلود نشد</td></tr>
        <tr><td>پس از اسکرول به نمایشگر</td><td>three.js بارگذاری شد، نمایشگر ساخته شد، ۹ دکمه، صفر خطای JS/کنسول</td></tr>
        <tr><td><code>node tools/qa-3d-models.mjs</code> — CT-001، CL-001</td><td><b>۲/۲ ok</b> (کادربندی: CT-001 پوشش ۱۹.۷٪، CL-001 پوشش ۱۱.۳٪)</td></tr>
        <tr><td><code>node tools/qa-3d-export.mjs</code> — CT-001</td><td><b>۱/۱ ok</b>، ۹ دکمه، glTF معتبر (۵۶ KB)</td></tr>
        <tr><td><code>node tools/qa-3d-sweep.mjs</code> — CT-001 (۸ زاویه)</td><td><b>ok</b>، بدترین حاشیه ۳.۷٪</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code> — product.html × ۳ ویوپورت</td><td><b>ALL CLEAN</b>، صفر خطای JS</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۳) راه بازگشت</h3>
      <p><code>git revert</code> کامیت <code>perf(preview-26): lazy-load three.js when the 3D viewer nears the viewport</code> — فقط <code>model-3d.js</code> و توکن <code>product.html</code> برمی‌گردند.</p></div>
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
    "- `preview-26/model-3d.js` `initFrame()`: three.js (633 KB) is no longer fetched at page boot. A shared `lazyIO` IntersectionObserver (`rootMargin: '900px 0px'`) watches each frame; on first intersection it unobserves and calls `frame.__boot3d()` -> `bootViewer()` (webglOK check moved here, `loadThree()`, `createViewer`, `addLegend`, then the existing `viewerObserver()` start/stop). Falls back to immediate boot without IntersectionObserver.",
    "- Cache token in `preview-26/product.html`: `model-3d.js?v=26-3`.",
    "- Verified: before scrolling (frame top 3224px) `window.THREE` undefined and `__model3d` absent; after scrollIntoView -> THREE loaded, viewer built, 9 buttons, 0 JS/console errors.",
    "- QA: qa-3d-models 2/2 ok (CT-001, CL-001), qa-3d-export 1/1 ok (CT-001, 9 buttons, valid glTF), qa-3d-sweep CT-001 ok (worst margin 3.7%), qa-layout product.html x 3 viewports ALL CLEAN.",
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
    "- three.js (۶۳۳KB) حالا فقط وقتی نمایشگر به ۹۰۰px دید برسد دانلود می‌شود (IntersectionObserver در initFrame). توکن model-3d.js در product.html = v=26-3.",
    "- QA: qa-3d-models 2/2، qa-3d-export 1/1، qa-3d-sweep CT-001 ok، qa-layout ALL CLEAN. rollback: git revert کامیت این دور.",
    ""
  ].join("\n");
  if (!next.includes(NEXT_MARK)) next = next.replace(/\s*$/, "") + "\n" + note;
  writeFileSync(nextPath, next);
}
console.log("report + handoff + next-session written");
