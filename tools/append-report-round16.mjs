// Record round 16 (machine-readable reference files: llms.txt, llms-full.txt,
// article RSS feed + <link rel=alternate> injection) in Preview 19's report
// page and handoff log. Idempotent.
// Usage: node tools/append-report-round16.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round16-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 16) — فایل‌های مرجع ماشین‌خوان (llms.txt / RSS)";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 16 &middot; 2026-12-15</div><h2>دور شانزدهم — فایل‌های مرجع ماشین‌خوان (مرجع هوش مصنوعی + فید RSS)</h2></div><p class="section-intro">سایت حالا برای هوش مصنوعی و ابزارهای خودکار هم قابل‌خواندن است: یک فهرست خلاصه و لینک‌محور (<code>llms.txt</code>)، یک نسخهٔ متنی کامل از محصولات و مقاله‌ها (<code>llms-full.txt</code>) و یک فید RSS از مقالات (<code>feed.xml</code>). این کار به «مرجع علمی بودن» سایت و دیده‌شدن در موتورهای پاسخ‌گو کمک می‌کند. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) تغییر</h3>
      <p>ابزار جدید <code>tools/build-reference.mjs</code> از <code>preview-23/data.js</code> سه فایل می‌سازد و در چهار پیش‌نمایش ۲۱ تا ۲۴ می‌نویسد:</p>
      <ul>
        <li><code>llms.txt</code> — خلاصهٔ سایت، تماس، صفحات کلیدی، دسته‌بندی‌ها (با شمارش)، فهرست ۹۷ محصول و ۲۰ مقاله به‌صورت لینک.</li>
        <li><code>llms-full.txt</code> — متن کامل: مشخصات و معیارهای انتخاب هر محصول و متن مقاله‌ها (حدود ۱۰۰ کیلوبایت).</li>
        <li><code>feed.xml</code> — فید RSS 2.0 از ۲۰ مقاله (RSS برای بازنشر و ابزارهای خوانندهٔ فید).</li>
      </ul>
      <p>همچنین یک <code>&lt;link rel="alternate" type="application/rss+xml"&gt;</code> به <code>&lt;head&gt;</code> همهٔ ۱۲۸ فایل HTML هر پیش‌نمایش اضافه می‌شود (مسیر نسبی درست برای زیرپوشه‌ها).</p>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p>فایل‌های جدید: <code>preview-{21,22,23,24}/llms.txt</code>، <code>llms-full.txt</code>، <code>feed.xml</code> و ابزار <code>tools/build-reference.mjs</code>. توکن کش <code>site-extra.js</code>/<code>growth.css</code> بدون تغییر (<code>21-21</code>) چون به این فایل‌ها دست نزده‌ایم.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p>اجرای دوبارهٔ ابزار خروجی یکسان می‌دهد (idempotent، بدون تکرار لینک)؛ <code>feed.xml</code> با XML parser معتبر است؛ در هر صفحه دقیقاً یک لینک RSS هست. <code>qa-layout</code> روی <code>index</code>، <code>articles</code>، <code>article?id=laser-cutting</code> و <code>products</code> در سه عرض: ALL CLEAN. <code>qa-seo</code> روی همان صفحات: ALL SEO CHECKS CLEAN.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/llms.txt">llms.txt</a> · <a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/feed.xml">feed.xml</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>فایل‌های <code>llms.txt</code>، <code>llms-full.txt</code> و <code>feed.xml</code> را بردارید و لینک <code>rss+xml</code> را از <code>&lt;head&gt;</code> حذف کنید (یا <code>git revert</code> همان commit). هیچ فایل اصلی حذف نشد و Preview 19 دست‌نخورده مانده است.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — keep improving preview-23 (ordered backlog).",
    "- Change: new `tools/build-reference.mjs` generates, per preview 21-24, `llms.txt` (link-first index: contact, key pages, 8 categories with counts, 97 products, 20 articles), `llms-full.txt` (full product specs + selection criteria + article text), and `feed.xml` (RSS 2.0 of the 20 articles). It also injects one `<link rel=\"alternate\" type=\"application/rss+xml\" href=\"…feed.xml\">` into the `<head>` of every 128 HTML files per preview (relative path correct for subdirs).",
    "- Cache: `site-extra.js`/`growth.css` token unchanged (`21-21`) — those files were not touched. New files are cache-safe (no `?v=`).",
    "- Verified: tool is idempotent (second run links 0, byte-identical output); `feed.xml` parses as XML; exactly one RSS `<link>` per page. `qa-layout` ALL CLEAN on index/articles/article?laser-cutting/products × 3 widths; `qa-seo` ALL SEO CHECKS CLEAN.",
    "- Rollback: delete the three generated files per preview and remove the injected `<link>` (or revert the commit). No source files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-16 report appended");
