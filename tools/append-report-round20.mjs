// Round 20 — full static link crawl + fixes (feed href under <base>, report links).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round20-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 20) — خزش کامل لینک‌ها و رفع دو باگ";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 20 &middot; 2026-12-15</div><h2>دور بیستم — خزش کامل لینک‌ها و رفع دو باگ واقعی</h2></div><p class="section-intro">یک خزندهٔ استاتیک نوشته شد که هر ۱۲۸ صفحهٔ هر پیش‌نمایش را می‌خواند، همهٔ <code>href</code>/<code>src</code>ها را (با احترام به <code>&lt;base href&gt;</code>) حل می‌کند و مقصدهای ناموجود را گزارش می‌دهد. دو باگ واقعی پیدا و رفع شد؛ نتیجهٔ نهایی: صفر لینک شکسته در هر چهار پیش‌نمایش.</p></div>

    <div class="panel"><h3>۱) باگ اول — لینک فید در صفحات محصول</h3>
      <p>صفحات استاتیک زیرپوشهٔ <code>products/</code> تگ <code>&lt;base href="../"&gt;</code> دارند؛ بنابراین مسیرهای نسبی از ریشهٔ پیش‌نمایش حل می‌شوند. لینک فید RSS که در دور ۱۶ اضافه شده بود، <code>../feed.xml</code> نوشته شده بود و به بیرون از پوشهٔ پیش‌نمایش اشاره می‌کرد. اکنون برای صفحات دارای <code>&lt;base&gt;</code> مقدار <code>feed.xml</code> نوشته می‌شود. ۱۰۵ فایل در هر پیش‌نمایش اصلاح شد.</p>
    </div>

    <div class="panel"><h3>۲) باگ دوم — لینک‌های گزارش در نسخه‌های کپی</h3>
      <p><code>manager-report.html</code> در پیش‌نمایش‌های ۲۱ تا ۲۴ به مسیرهای <code>product-revision/…</code> اشاره می‌کرد که فقط داخل <code>preview-19</code> وجود دارند. همهٔ این ۲۲ لینک به <code>../preview-19/product-revision/…</code> تغییر کرد (ابزار <code>tools/fix-report-links.mjs</code>، idempotent).</p>
    </div>

    <div class="panel"><h3>۳) نتیجهٔ خزش</h3>
      <table class="gx-ds-table" style="max-width:520px"><tbody>
        <tr><th>صفحات بررسی‌شده</th><td>۱۲۸ صفحه × ۴ پیش‌نمایش</td></tr>
        <tr><th>لینک بررسی‌شده (هر پیش‌نمایش)</th><td>۲٬۳۲۶</td></tr>
        <tr><th>لینک شکسته</th><td>۰</td></tr>
      </tbody></table>
      <p>ابزار: <code>node tools/crawl-links.mjs [21|22|23|24]</code> — فقط‌خواندنی. <code>qa-seo</code> روی <code>products/CC001.html</code> و <code>index.html</code>: ALL SEO CHECKS CLEAN.</p>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>هر دو اصلاح صرفاً تغییر مقدار <code>href</code> است؛ با <code>git revert</code> همان commit یا بازگرداندن <code>../feed.xml</code> و مسیرهای قبلی قابل بازگشت است. هیچ فایلی حذف نشد.</p>
    </div>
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
    "- Request: «به ترتیب شروع کن انجام بده» — ordered backlog, item: quality/link integrity.",
    "- New read-only tool `tools/crawl-links.mjs [pv]`: walks all 128 HTML files of a preview, extracts every href/src, honours `<base href>` (used by `products/*.html` and `services/*.html`), decodes percent-encoding, and reports missing local targets.",
    "- Bug 1 fixed: round-16 RSS `<link>` used `../feed.xml` on pages with `<base href=\"../\">`, escaping the preview dir. `tools/build-reference.mjs` now emits bare `feed.xml` when a `<base>` exists; re-ran → 105 files corrected per preview.",
    "- Bug 2 fixed: `manager-report.html` copies in previews 21-24 linked to `product-revision/…` (only exists in preview-19). New `tools/fix-report-links.mjs` rewrites 22 links to `../preview-19/product-revision/…`.",
    "- Result: 0 broken links across 128 pages × 4 previews (2326 links each). `qa-seo` clean on `products/CC001.html` + `index.html`.",
    "- Rollback: both fixes are href-only; revert the commit. No files deleted; preview-19 untouched except this report + handoff.",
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
console.log("round-20 report appended");
