// Record the round-15 work (related-articles internal linking on article pages)
// in Preview 19's report page and handoff log. Idempotent.
// Usage: node tools/append-report-round15.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round15-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 15) — مقالات مرتبط در صفحات مقاله";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 15 &middot; 2026-12-15</div><h2>دور پانزدهم — مقالات مرتبط (لینک‌سازی داخلی)</h2></div><p class="section-intro">هر صفحهٔ مقاله حالا یک بخش «مقالات مرتبط» با سه مقالهٔ دیگر دارد که بر اساس جایگاه مقاله می‌چرخد، پس هر مقاله به مجموعهٔ متفاوتی لینک می‌دهد. این کار لینک‌سازی داخلی (SEO) و ماندگاری بازدیدکننده را بهتر می‌کند. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) تغییر</h3>
      <p>تابع <code>relatedArticles()</code> در <code>site-extra.js</code> که از <code>SAHAND_DATA.articles</code> سه مقالهٔ خواهر را انتخاب و کارت‌های لینک‌دار می‌سازد. فقط در مسیر <code>article</code> و پیش از پاورقی درج می‌شود. CSS ابزار <code>.gx-related-grid</code> در <code>growth.css</code>.</p>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p><code>site-extra.js</code> و <code>growth.css</code> در چهار پیش‌نمایش همسان؛ توکن <code>?v=21-20</code> → <code>?v=21-21</code> در ۵۱۲ فایل HTML.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p>دو مقالهٔ مختلف سه لینک متفاوت و درست می‌دهند (مثلاً <code>laser-cutting</code> → marking/service/manufacturing و <code>laser-welding</code> → marking-advantages/cleaning/edge-quality). <code>qa-layout</code> روی صفحهٔ مقاله و فهرست مقالات در سه عرض: ALL CLEAN.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/article.html?id=laser-cutting">مقاله ۲۳</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>فراخوانی <code>insert(site, "related", …)</code> و تابع <code>relatedArticles()</code> را بردارید و توکن را به <code>21-20</code> برگردانید. هیچ فایلی حذف نشد و Preview 19 دست‌نخورده ماند.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — continued site-quality work (internal linking / SEO / UX).",
    "- Change: `preview-{21,22,23,24}/site-extra.js` adds `relatedArticles()` — three sibling articles picked by `(i + k) % n` so each article links to a different set; rendered as `.gx-doc` cards in a new `.gx-related-grid`. Inserted only on the `article` route, before the footer. `growth.css` gains `.gx-related-grid` styles.",
    "- Cache: `site-extra.js?` + `growth.css?` token `21-20` → `21-21` across 512 HTML files.",
    "- Verified: `laser-cutting` → marking/service/manufacturing; `laser-welding` → marking-advantages/cleaning/edge-quality (distinct per article). `qa-layout` ALL CLEAN on article + articles at 3 widths.",
    "- Rollback: remove the `insert(site, \"related\", …)` line and `relatedArticles()`, set the token back to `21-20`. No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-15 report appended");
