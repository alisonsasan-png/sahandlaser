// Record the round-13 work (surface the technical atlas in the primary nav) in
// Preview 19's report page and handoff log. Idempotent.
// Usage: node tools/append-report-round13.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round13-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 13) — اطلس فنی در ناوبری اصلی + بازرسی لینک‌ها";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 13 &middot; 2026-12-15</div><h2>دور سیزدهم — اطلس فنی در ناوبری و بازرسی سراسری</h2></div><p class="section-intro">لینک «اطلس فنی» به ناوبری اصلی هر چهار پیش‌نمایش اضافه شد (پیش‌تر فقط در پاورقی بود). این کار از طریق <code>site-extra.js</code> انجام شد تا نیازی به دست‌زدن به <code>app.js</code> و توکن آن نباشد. یک بازرسی سراسری هم انجام شد: صفر لینک شکسته، صفر تصویر شکسته. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) تغییر</h3>
      <p>تابع <code>navAtlas()</code> در <code>site-extra.js</code>: اگر <code>#main-nav</code> لینک <code>atlas.html</code> نداشته باشد، آن را بعد از «نمونه‌کارها» (یا پیش از «تماس») درج می‌کند و در صفحهٔ اطلس <code>aria-current="page"</code> می‌گذارد. ایدمپوتنت است و در تم‌هایی که از قبل لینک را دارند دست نمی‌زند.</p>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p><code>site-extra.js</code> در چهار پیش‌نمایش همسان؛ توکن <code>?v=21-19</code> → <code>?v=21-20</code> در ۵۱۲ فایل HTML. <code>app.js</code> و <code>growth.css</code> بدون تغییر.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p>ناوبری هر چهار پیش‌نمایش شامل ۹ آیتم با «اطلس فنی» است. <code>qa-layout</code> روی خانه/اطلس/کاتالوگ در سه عرض: ALL CLEAN (هیچ سرریزی از افزودن آیتم نهم پیش نیامد). بازرسی لینک داخلی روی ۱۶ صفحه (خانه، کاتالوگ، دسته، محصول، اطلس، مقالات، مقاله، دانلود، خدمات، خدمت، تماس، انتخابگر، مقایسه، فیلم، گالری، نمایشگاه): <b>۰ لینک شکسته</b>. لینک «پرش به محتوا» تأیید شد (هدف <code>#main</code> موجود است).</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/index.html">خانه ۲۳</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/atlas.html">اطلس فنی ۲۳</a></div>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>فراخوانی <code>navAtlas()</code> و تابع آن را از <code>site-extra.js</code> بردارید و توکن را به <code>21-19</code> برگردانید. هیچ فایلی حذف نشد و Preview 19 دست‌نخورده ماند.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — item 3 of the NEXT-STEPS list (surface the atlas in the primary nav), plus a full link audit.",
    "- Change: `preview-{21,22,23,24}/site-extra.js` (byte-identical) adds `navAtlas()` — injects `<a href=\"atlas.html\">اطلس فنی</a>` into `#main-nav` after the gallery link (or before contact), with `aria-current=\"page\"` on the atlas page. Idempotent; skips themes that already ship the link. Called from `enhance()`. This avoids editing `app.js`, whose cache token differs per preview.",
    "- Cache: `site-extra.js?` token `21-19` → `21-20` across 512 HTML files. `app.js` / `growth.css` untouched.",
    "- Verified: nav of all four previews now has 9 items incl. «اطلس فنی». `qa-layout` ALL CLEAN on index/atlas/products at 3 widths (the 9th item causes no overflow). Internal link crawl over 16 pages (index, catalog, category, product, atlas, articles, article, downloads, services, service, contact, chooser, compare, films, gallery, showroom): **0 broken links**. Skip-link confirmed (`#main` target exists).",
    "- Not done (needs owner): the home hero image. `view_image` is unavailable to me and the built-in `image_gen` tool is not present in this toolset, so I cannot judge or generate a better hero safely. Blocked on the owner supplying a photo or approving the CLI image-generation fallback (needs OPENAI_API_KEY).",
    "- Rollback: remove the `navAtlas()` call + function and set the token back to `21-19`. No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-13 report appended");
