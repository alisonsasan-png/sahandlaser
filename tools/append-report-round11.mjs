// Record the round-11 work (WCAG 2.5.8 target-size fix on small text links) in
// Preview 19's report page and handoff log. Idempotent.
// Usage: node tools/append-report-round11.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round11-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 11) — رعایت حداقل اندازهٔ هدف لمسی (WCAG 2.5.8)";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 11 &middot; 2026-12-15</div><h2>دور یازدهم — اندازهٔ هدف لمسی (دسترس‌پذیری)</h2></div><p class="section-intro">در بازرسی خودکار، ۱۲+ لینک متنی (لینک‌های پاورقی، شمارهٔ تماس نوار بالا، و لینک «دیدن تجهیزات این کاربرد») ارتفاع ۲۱ پیکسلی داشتند؛ کمتر از حداقل ۲۴ پیکسل استاندارد WCAG 2.5.8 (سطح AA). با افزودن فاصلهٔ عمودی لینک‌های متنی، همهٔ اهداف لمسی حالا ≥۲۴px هستند. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) تغییر</h3>
      <p>در <code>growth.css</code> قاعدهٔ <code>padding-block: 3px</code> برای <code>.topbar a</code>، <code>.utility a</code>، <code>.site-footer .footer-grid &gt; div &gt; a</code> و <code>.gx-link</code> اضافه شد؛ دو مورد اول <code>inline-flex</code> شدند تا فاصله روی لینک‌های درون‌خطی هم اثر کند.</p>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p>تنها <code>growth.css</code> در چهار پیش‌نمایش تغییر کرد (همسان). توکن <code>?v=21-18</code> → <code>?v=21-19</code> در ۵۱۲ فایل HTML. <code>site-extra.js</code> بدون تغییر.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p>سنجش CDP روی موبایل (390px): <code>below24 = 0</code> (قبلاً ۱۲+ مورد زیر ۲۴px بود). حداقل ارتفاع: پاورقی ۲۷px، لینک کاربرد ۲۸.۵px، نوار بالا ۲۶.۵px. <code>qa-layout</code> روی خانه و اطلس در سه عرض: ALL CLEAN (۰ سرریز، ۰ تصویر شکسته، ۰ خطای JS).</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/index.html">خانه ۲۳</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>قاعدهٔ <code>padding-block</code> و <code>inline-flex</code> را از <code>growth.css</code> بردارید و توکن را به <code>21-18</code> برگردانید. هیچ فایلی حذف نشد و Preview 19 دست‌نخورده ماند.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — continuing site-quality work after the SEO round.",
    "- Defect: mobile audit found 12+ text links at 21px height (footer nav links, topbar phone, and the `.gx-link` \"دیدن تجهیزات این کاربرد\" links), below the WCAG 2.5.8 (AA) 24px minimum target size.",
    "- Change: `preview-{21,22,23,24}/growth.css` (byte-identical) adds `padding-block: 3px` to `.topbar a`, `.utility a`, `.site-footer .footer-grid > div > a`, `.gx-link`; topbar/utility links become `inline-flex` so the padding applies to inline anchors.",
    "- Cache: `growth.css?` + `site-extra.js?` token `21-18` → `21-19` across 512 HTML files. `site-extra.js` unchanged.",
    "- Verified: CDP at 390px — `below24 = 0` (was 12+); min heights footer 27px, `.gx-link` 28.5px, topbar 26.5px. `qa-layout` ALL CLEAN on index + atlas at 3 widths.",
    "- Rollback: remove the padding/inline-flex block from `growth.css`, set the token back to `21-18`. No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-11 report appended");
