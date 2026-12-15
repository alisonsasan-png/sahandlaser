// Record the round-14 work (catalog search now matches English/brand terms and
// summaries) in Preview 19's report page and handoff log. Idempotent.
// Usage: node tools/append-report-round14.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round14-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 14) — بهبود جست‌وجوی کاتالوگ (انگلیسی/برند/خلاصه)";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 14 &middot; 2026-12-15</div><h2>دور چهاردهم — بهبود جست‌وجوی کاتالوگ</h2></div><p class="section-intro">جست‌وجوی کاتالوگ فقط نام، کد و برچسب دستهٔ فارسی را می‌دید، بنابراین عبارت‌های انگلیسی و نام برندها نتیجه نمی‌داد (مثلاً «laser» صفر نتیجه بود). اکنون خلاصهٔ محصول، زیردسته و معادل‌های انگلیسی دسته هم جست‌وجو می‌شوند. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) تغییر</h3>
      <p>در <code>app.js</code>، تابع <code>apply()</code> صفحهٔ کاتالوگ حالا روی ترکیب <code>name + code + label(cat) + summary + subcategory + CAT_EN[cat]</code> جست‌وجو می‌کند. نقشهٔ <code>CAT_EN</code> معادل انگلیسی هر دسته را می‌دهد (fiber laser cutting, laser welding, laser marking engraving, laser cleaning, laser source, laser head …, chiller parts, nozzle consumables).</p>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p><code>app.js</code> در چهار پیش‌نمایش (منطق یکسان). توکن <code>app.js?v=</code> به <code>19-image-corrections-20261217a</code> به‌روزرسانی شد (۵۰۸ فایل HTML). <code>site-extra.js</code> و <code>growth.css</code> بدون تغییر (توکن آن‌ها <code>21-20</code>).</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p>تست جست‌وجو: «laser» از ۰ به <b>۶۸</b>، «welding» <b>۱۳</b>، «fiber» <b>۱۴</b>، «cleaning» <b>۵</b>، «marking» <b>۹</b>، «raycus» <b>۱۲</b>، «برش» <b>۴۲</b>، عبارت بی‌معنی صفر با حالت خالی درست. <code>qa-layout</code> روی کاتالوگ، <code>products.html?q=laser</code> و خانه در سه عرض: ALL CLEAN.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/products.html?q=welding">جست‌وجوی welding ۲۳</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>عبارت فیلتر در <code>apply()</code> را به حالت قبل برگردانید و <code>CAT_EN</code> را بردارید؛ توکن <code>app.js</code> را به <code>19-image-corrections-20261216b</code> برگردانید. هیچ فایلی حذف نشد و Preview 19 دست‌نخورده ماند.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — continuing site-quality work; found that the catalog search ignored English/brand terms.",
    "- Defect: `apply()` in `app.js` filtered on `norm(p.name + ' ' + p.code + ' ' + label(p.cat))` only, so English queries like \"laser\"/\"welding\" returned nothing useful (Persian names + Persian category labels).",
    "- Change: `preview-{21,22,23,24}/app.js` — the haystack is now `name + code + label(cat) + summary + subcategory + CAT_EN[cat]`, with a new `CAT_EN` map giving each category's English terms (fiber laser cutting machine, laser welding machine, laser marking engraving, laser cleaning machine, laser source raycus max, laser head raytools controller optics, chiller compressor parts, nozzle lens consumables). Applied by `tools/_patch-search.cjs` (byte-preserving except the two replaced spans).",
    "- Cache: `app.js?v=` token → `19-image-corrections-20261217a` in 508 HTML files. `site-extra.js`/`growth.css` untouched (still `21-20`).",
    "- Also normalized the one stray whitespace line so all four `app.js` are textually identical (a 3-byte CRLF difference remains in preview-23; git treats them as equal).",
    "- Verified: search counts — laser 68, welding 13, fiber 14, cleaning 5, marking 9, raycus 12, «برش» 42, nonsense 0 with the empty state. `qa-layout` ALL CLEAN on catalog / `?q=laser` / index at 3 widths.",
    "- Rollback: restore the old filter expression, drop `CAT_EN`, set the `app.js` token back to `19-image-corrections-20261216b`. No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-14 report appended");
