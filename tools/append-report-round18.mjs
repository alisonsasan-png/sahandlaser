// Round 18 — performance audit + preconnect to the remote media origin.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round18-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 18) — سنجش کارایی و preconnect";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 18 &middot; 2026-12-15</div><h2>دور هجدهم — سنجش کارایی و بهینه‌سازی اتصال</h2></div><p class="section-intro">به‌جای حدس زدن دربارهٔ «کندی»، کارایی با ابزار اندازه‌گیری شد: تعداد درخواست‌ها، حجم هر نوع فایل و زمان DOM/load در چهار صفحهٔ کلیدی. نتیجه: صفحه‌ها در محیط محلی بین ۰٫۲۶ تا ۰٫۸۶ ثانیه بارگذاری می‌شوند و سنگین‌ترین اقلام، سه فایل جاوااسکریپت (app.js، data.js، site-extra.js) هستند. یک بهینه‌سازی کم‌ریسک هم اعمال شد: <code>preconnect</code> به میزبان تصاویر بیرونی. یک آزمایش <code>content-visibility</code> هم انجام و به‌دلیل پرش ارتفاع صفحه <b>بازگردانده شد</b> (در گزارش ثبت شده).</p></div>

    <div class="panel"><h3>۱) اندازه‌گیری (محلی، ۱۴۴۰×۹۰۰)</h3>
      <table class="gx-ds-table" style="max-width:640px"><thead><tr><th>صفحه</th><th>DOM</th><th>load</th><th>درخواست</th><th>حجم خام</th></tr></thead><tbody>
        <tr><td>index.html</td><td>~۰٫۷۹s</td><td>~۰٫۸۶s</td><td>۳۰</td><td>~۱٫۱MB</td></tr>
        <tr><td>products.html?cat=cutting</td><td>~۰٫۲۸s</td><td>~۰٫۳۹s</td><td>۲۹</td><td>~۱٫۰MB</td></tr>
        <tr><td>product.html?code=CT-001</td><td>~۰٫۲۶s</td><td>~۰٫۲۹s</td><td>۲۴</td><td>~۰٫۸۵MB</td></tr>
        <tr><td>articles.html</td><td>~۰٫۳۰s</td><td>~۰٫۳۳s</td><td>۲۳</td><td>~۰٫۸MB</td></tr>
      </tbody></table>
      <p>سنگین‌ترین اقلام: <code>app.js</code> (~۱۸۹KB)، <code>data.js</code> (~۱۶۷KB)، <code>site-extra.js</code> (~۱۰۹KB)، تصویر hero (~۱۱۱KB)، فونت Vazirmatn (~۴۹KB). همهٔ اسکریپت‌ها <code>defer</code> هستند و تصاویر پایین صفحه <code>loading="lazy"</code> + <code>decoding="async"</code> دارند؛ GitHub Pages این فایل‌ها را gzip می‌کند، پس حجم انتقال واقعی حدود یک‌چهارم اعداد خام است.</p>
    </div>

    <div class="panel"><h3>۲) تغییر اعمال‌شده</h3>
      <p>ابزار <code>tools/add-preconnect.mjs</code> یک <code>&lt;link rel="preconnect" href="https://sahandlaser.com" crossorigin&gt;</code> به <code>&lt;head&gt;</code> هر ۱۲۸ فایل HTML در چهار پیش‌نمایش اضافه می‌کند (یک‌بار؛ idempotent). لوگوی مشتریان، عکس نمونه‌کارها و پوستر برخی فیلم‌ها از همین میزبان می‌آیند و این کار یک رفت‌وبرگشت TLS را ذخیره می‌کند.</p>
    </div>

    <div class="panel"><h3>۳) آزمایشی که بازگردانده شد</h3>
      <p><code>content-visibility:auto</code> روی بخش‌های تزریقی آزمایش شد؛ چون ارتفاع این بخش‌ها بین ۳۳۹ تا ۴۵۴۲ پیکسل متغیر است، ارتفاع سند هنگام اسکرول از ۱۱۷۳۹ به ۱۵۴۲۶ می‌پرید (پرش نوار اسکرول). به‌همین‌دلیل کامل حذف شد و <code>growth.css</code> به حالت قبل برگشت. QA پس از بازگردانی: ALL CLEAN.</p>
    </div>

    <div class="panel"><h3>۴) گام بعدی اختیاری (نیازمند تأیید)</h3>
      <p>برای کاهش بیشتر حجم، می‌توان <code>app.js</code>/<code>site-extra.js</code>/<code>data.js</code> را در زمان انتشار مینیفای کرد (حدود ۵۰–۶۰٪ کاهش). چون فایل‌های منبع باید برای ویرایش‌های بعدی خوانا بمانند، این کار به‌صورت مرحلهٔ build جداگانه و با تأیید مالک انجام می‌شود.</p>
    </div>

    <div class="panel"><h3>۵) راه بازگشت (Rollback)</h3>
      <p>حذف تگ <code>preconnect</code> (دارای نشانهٔ <code>data-gx-preconnect="media"</code>) یا <code>git revert</code> همان commit. هیچ فایلی حذف نشد؛ Preview 19 دست‌نخورده ماند.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — ordered backlog, item: performance.",
    "- Measured (local, 1440x900): index DOM ~791ms/load ~863ms, 30 req, ~1.1MB raw; products?cat=cutting ~278/394ms; product?CT-001 ~257/291ms; articles ~296/328ms. Heaviest: app.js 189KB, data.js 167KB, site-extra.js 109KB, hero webp 111KB, font 49KB. All scripts `defer`; images lazy+async. GitHub Pages gzips, so wire size ~1/4.",
    "- Change: new `tools/add-preconnect.mjs` injects one `<link rel=\"preconnect\" href=\"https://sahandlaser.com\" crossorigin data-gx-preconnect=\"media\">` into the head of all 512 HTML files (idempotent).",
    "- Reverted experiment: `content-visibility:auto` on `.gx-section` was tried and removed — document height jumped 11739→15426px while scrolling (scrollbar jank) because section heights vary 339–4542px. `growth.css` restored; QA ALL CLEAN after revert.",
    "- Cache: `site-extra.js?v=`/`growth.css?v=` token `21-22` → `21-24` (final state after the revert re-sync).",
    "- Optional next (needs owner approval): build-time minification of app.js/site-extra.js/data.js (~50-60% smaller) while keeping readable sources.",
    "- Rollback: remove the preconnect link (marked `data-gx-preconnect=\"media\"`) or revert the commit. No files deleted; preview-19 untouched except this report + handoff.",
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
console.log("round-18 report appended");
