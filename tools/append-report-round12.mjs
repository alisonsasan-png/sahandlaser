// Record the round-12 work (permanent preview-sync tool + NEXT-STEPS handoff
// prompt) in Preview 19's report page and handoff log. Idempotent.
// Usage: node tools/append-report-round12.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round12-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 12) — ابزار همگام‌سازی و پرامپت کارهای بعدی";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 12 &middot; 2026-12-15</div><h2>دور دوازدهم — ابزار همگام‌سازی و پرامپت جلسهٔ بعد</h2></div><p class="section-intro">برای اینکه تغییرات آینده سریع و بدون خطا باشند، ابزار دائمی همگام‌سازی چهار پیش‌نمایش اضافه شد و یک سند «وضعیت و کارهای بعدی» با پرامپت آمادهٔ جلسهٔ بعد در ریشهٔ مخزن ساخته شد. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) ابزار <code>tools/preview-sync.cjs</code></h3>
      <p>یک فرمان: <code>node tools/preview-sync.cjs &lt;oldToken&gt; &lt;newToken&gt;</code> — <code>site-extra.js</code> و <code>growth.css</code> را از ۲۳ به ۲۱/۲۲/۲۴ کپی می‌کند و توکن کش را در ۵۱۲ فایل HTML به‌روزرسانی می‌کند. پیش‌تر این کار با اسکریپت‌های موقت انجام می‌شد.</p>
    </div>

    <div class="panel"><h3>۲) سند <code>NEXT-STEPS.md</code></h3>
      <p>وضعیت مستقرشده، فهرست ابزارها، کارهای باقی‌مانده (به ترتیب) و یک پرامپت آمادهٔ کپی برای جلسهٔ بعد را گرد آورده تا هر دستیار بعدی بداند از کجا ادامه دهد.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی</h3>
      <p>اجرای آزمونی <code>preview-sync</code> با توکن یکسان: صفر تغییر ناخواسته (فایل‌ها از قبل یکسان بودند). تست دودی جریان‌های سایت: جست‌وجو، فیلتر دسته (۱۳ کارت جوش)، مقایسه، سبد/افزودن به استعلام (شمارنده ۱)، دیالوگ استعلام (۸ فیلد) و سوییچ زبان — همه سالم.</p>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>این دور فقط فایل‌های ابزاری/مستندات اضافه کرده و هیچ کد اجرایی را تغییر نداده؛ برای بازگشت کافی است <code>tools/preview-sync.cjs</code> و <code>NEXT-STEPS.md</code> را حذف کنید. هیچ فایلی حذف نشد و Preview 19 دست‌نخورده ماند.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — infrastructure so future changes are fast and error-free.",
    "- New tool `tools/preview-sync.cjs <oldToken> <newToken>`: copies `site-extra.js` + `growth.css` from preview-23 into 21/22/24 and rewrites the cache token across the 512 HTML files. Replaces the previous throwaway scratch scripts.",
    "- New doc `NEXT-STEPS.md` (repo root): deployed state, tool list, prioritised remaining work, and a ready-to-paste prompt for the next session.",
    "- No runtime change in this round (no JS/CSS edit, no token bump).",
    "- Verified: a no-op run of `preview-sync` (same token) produced zero unintended diffs. Functional smoke test passed: header search, category filter (13 welding cards), compare (`?codes=`), basket add-to-inquiry (counter = ۱), quote dialog (8 fields), language switch. A first \"broken image\" scan was a false alarm — refs are percent-encoded and all resolve after `decodeURIComponent` (0 broken images, 0 broken drawings).",
    "- Rollback: delete `tools/preview-sync.cjs` and `NEXT-STEPS.md`. No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-12 report appended");
