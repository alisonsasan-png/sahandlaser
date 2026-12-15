// Record the round-4 fixes (duplicate-URL canonicals + CDP tooling repair) in
// Preview 19's report page and handoff log. Idempotent: re-running replaces the
// round-4 section and keeps a single handoff entry.
// Usage: node tools/append-report-round4.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-round4-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 4) — canonical/duplicate-URL fixes";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 4 &middot; 2026-12-15</div><h2>دور چهارم — رفع محتوای تکراری (canonical) و تعمیر ابزار تست</h2></div><p class="section-intro">تمام خروجی‌ها روی Preview 19/22/23 هرگز دست نخورد؛ فقط لایهٔ محتوا و ساختار هدِ پیش‌نمایش‌های ۲۱/۲۲/۲۳ اصلاح شد.</p></div>

    <div class="panel"><h3>یافته‌های بازِ دور قبل که این دور بسته شد</h3>
      <p><b>۱) آدرس دوگانهٔ محصول:</b> هر محصول دو آدرس داشت — <code>product.html?code=XXX</code> (لینک کارت‌های کاتالوگ) و <code>products/XXX.html</code> (نسخهٔ ثابت و تمیز). هر دو یک صفحه را رندر می‌کردند اما هرکدام canonical خودش را اعلام می‌کرد؛ یعنی محتوای تکراری. اکنون در لایهٔ <code>site-extra.js</code> قاعده افزوده شد: در مسیر <code>product.html?code=XXX</code> مقدار canonical و <code>og:url</code> روی <code>products/XXX.html</code> تنظیم می‌شود و آدرس ثابت canonical باقی می‌ماند. صحت وجود فایل ثابت برای تمام ۹۴ کد محصول بررسی شد (۹۴/۹۴ فایل موجود).</p>
      <p><b>۲) <code>media.html</code> یتیم:</b> این فایل بایت‌به‌بایت کپی <code>films.html</code> بود و هیچ لینک ورودی نداشت، ولی از نظر مسیریابی فعال است (route <code>media</code>) و در نتیجه آدرس تکراری دیگری می‌ساخت. قاعدهٔ alias اضافه شد: canonical هر دو آدرس روی <code>films.html</code> اعلام می‌شود. هیچ فایلی حذف نشد.</p>
      <p><b>۳) تعمیر ابزار:</b> <code>tools/cdp.mjs</code> برای ساخت تب جدید از <code>GET /json/new</code> استفاده می‌کرد که در Chrome ۱۱۱+ پاسخ ۴۰۵ می‌دهد و باعث خطای «Invalid URL» در <code>qa-layout</code> می‌شد؛ به <code>PUT /json/new</code> تغییر کرد و پیام خطای صریح در صورت نبود تارگت اضافه شد.</p>
    </div>

    <div class="panel"><h3>راستی‌آزمایی این دور</h3>
      <p>canonical به‌صورت زنده در مرورگر بی‌سر (CDP) خوانده شد: <code>preview-21/product.html?code=CT-001</code> و <code>preview-21/products/CT-001.html</code> هر دو به <code>preview-21/products/CT-001.html</code> اشاره می‌کنند؛ <code>preview-21/media.html</code> و <code>films.html</code> هر دو به <code>films.html</code>؛ و همین قاعده در ۲۲ و ۲۳ نیز درست عمل می‌کند (نمونه: <code>WL-004</code> در ۲۲ و <code>ML-001</code> در ۲۳).</p>
      <p>در ادامه <code>qa-layout</code> روی ۸ صفحه × ۳ عرض = <b>۲۴ ترکیب</b> اجرا شد: صفر سرریز افقی، صفر تصویر شکسته، صفر خطای JS. <code>qa-seo</code> روی <b>۱۲ صفحه</b> اجرا شد: صفر ایراد (عنوان/توضیح/canonical/OG/Twitter/JSON-LD/alt/ساختار هد).</p>
      <p class="pill-row"><span class="pill">canonical یکتا برای هر محصول</span><span class="pill">media ↔ films یکسان‌سازی شد</span><span class="pill">token دارایی 21-9</span></p>
    </div>

    <div class="panel"><h3>نحوهٔ بازگشت به عقب (Rollback)</h3>
      <p>کل این دور در <code>preview-21/22/23/site-extra.js</code> (تابع <code>headEntries</code>) و <code>tools/cdp.mjs</code> خلاصه می‌شود. برای بازگشت، بلوک <code>CANONICAL_ALIAS</code> و محاسبهٔ <code>canonicalPath</code> را از <code>headEntries</code> بردارید تا canonical هر صفحه به حالت «خودآدرس» برگردد، سپس token دارایی را از <code>21-9</code> به <code>21-8</code> برگردانید و پوشه‌ها را دوباره منتشر کنید. هیچ تصویر، فایل محصول یا صفحهٔ Preview 19 در این دور تغییر نکرد.</p>
    </div>

    <div class="panel"><h3>Preview 24 — تم جدید «گدازه / قاب» (Lava Forge)</h3>
      <p>پیش‌نمایش ۲۴ به‌عنوان چهارمین تم ساخته شد و مثل ۲۱/۲۲/۲۳ کل محتوا و لایهٔ سئو را از ۲۱ به ارث می‌برد. این تم دقیقاً ایدهٔ درخواستی است: زمینهٔ سنگ آتشفشانی تیره، گدازهٔ متحرک (سه لکهٔ نوری بزرگ که در پس‌زمینه جابه‌جا و نفس می‌کشند)، شکاف گدازه‌ای متحرک در بالای صفحه، ذرات اخگر روی canvas (<code>#a24-embers</code>)، و «قاب» طلایی آهنگری‌شده روی همهٔ کارت‌ها: خط مویی طلایی داخل کارت + درخشش فلزی که هنگام هاور روی قاب می‌دود.</p>
      <p>پرونده‌ها: <code>preview-24/theme-24.css</code>، <code>preview-24/anim-24.js</code>، <code>preview-24/theme-24-boot.js</code> (همه با توکن <code>?v=24-3</code> که با <code>tools/inject-preview-layer.mjs</code> در ۱۲۸ فایل HTML تزریق شده‌اند). رنگ‌های تم: نارنجی گدازه <code>#ff6a1a</code>، طلایی مذاب <code>#ffc93c</code>، قرمز اخگر <code>#ff2f0a</code> — کاملاً متفاوت با ۲۲ (روشن/بنفش) و ۲۳ (صورتی/فیروزه‌ای).</p>
      <p>نکتهٔ فنی: در نسخهٔ اول، ظاهر شدن تدریجی بخش‌ها فقط به <code>IntersectionObserver</code> تکیه داشت که در برخی شرایط (تسک طولانی یا موتورهایی که اعلان‌ها را دیر می‌رسانند) می‌توانست محتوا را نامرئی بگذارد؛ یک «جاروب» مستقل و کم‌هزینه روی رویداد scroll/resize اضافه شد. نتیجهٔ سنجش: پس از یک پیمایش کامل، ۲۱ از ۲۱ بخش نمایان شدند و هیچ عنصر درون‌قابی نامرئی نماند.</p>
      <p>QA: <code>qa-layout</code> روی ۴ صفحه × ۳ عرض = ۱۲ ترکیب تازه (به‌علاوهٔ ۶ ترکیب اولیه) همه پاک؛ <code>qa-seo</code> روی ۳ صفحه پاک. هیچ فایلی حذف نشد و Preview 19 و ۲۱/۲۲/۲۳ دست‌نخورده‌اند.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-24/index.html">۲۴ عمومی</a></div>
    </div>

    <div class="panel"><h3>باقی‌مانده</h3>
      <p>۱) <code>sitemap.xml</code> و <code>robots.txt</code> ساخته نشد، چون همهٔ پیش‌نمایش‌ها عمداً <code>noindex,follow</code> هستند؛ این کار باید هم‌زمان با حذف noindex و انتشار نهایی انجام شود. ۲) بازبینی پیکسل‌به‌پیکسل تصاویر و ارزیابی زیبایی‌شناسی تم‌ها بر عهدهٔ کارفرماست (من در این محیط تصویر نمی‌بینم؛ فقط می‌توانم معیارهای DOM/استایل را بسنجم). ۳) در ۲۴، اگر «گدازه» بیش از حد پرتحرک بود، فقط <code>anim-24.js</code> را حذف کنید تا تم بماند و حرکت برود.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-21/index.html">۲۱ عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-22/index.html">۲۲ عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/index.html">۲۳ عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-24/index.html">۲۴ عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-19/manager-report.html#preview-21-22-23-2026-12-15">سکشن دور ۱ تا ۳</a></div>
    </div>
  </section>
`;

const marker = '<section class="wrap section" id="' + SECTION_ID + '">';
const withId = (html) => html.replace(new RegExp('<section class="wrap section" id="' + SECTION_ID + '">[\\s\\S]*?</section>\\n?'), "");
let report = readFileSync(reportPath, "utf8");
const clean = withId(report);
report = clean.replace(/<\/body>/, section + "</body>");
writeFileSync(reportPath, report);

if (existsSync(handoffPath)) {
  let handoff = readFileSync(handoffPath, "utf8");
  const entry = [
    "",
    HANDOFF_MARK,
    "",
    "- Duplicate-URL fix: in `preview-21/22/23/site-extra.js` (`headEntries`) the query route `product.html?code=XXX` now declares canonical + `og:url` = `products/XXX.html`; `media.html` and `films.html` share canonical `films.html` (via `CANONICAL_ALIAS`).",
    "- Tooling fix: `tools/cdp.mjs` `newSession()` now uses `PUT /json/new` (Chrome 111+ requires PUT; GET returns 405 → the Invalid URL error).",
    "- Verified with headless Chrome: canonicals correct in all three previews; `qa-layout` 24 combos clean; `qa-seo` 12 pages clean. Asset token bumped `21-8` → `21-9`.",
    "- Preview 24 built: the requested lava/frame theme (`preview-24/theme-24.css`, `anim-24.js`, `theme-24-boot.js`, token `24-3` injected into 128 HTML files by `tools/inject-preview-layer.mjs`). Accents #ff6a1a / #ffc93c / #ff2f0a, animated lava backdrop, ember canvas `#a24-embers`, forged-gold card frames. Reveal is IO + a scroll/resize sweep fallback; verified 21/21 sections reveal after a full scroll. `qa-layout` 18 combos + `qa-seo` 3 pages clean.",
    "- `tools/build-preview.mjs` now allows seeding a target folder that holds only new theme files (no HTML yet), which is how preview-24 was created without moving files.",
    "- Rollback: remove the `CANONICAL_ALIAS`/canonicalPath block from `headEntries`, set token back to `21-8`, republish. No files were deleted; Preview 19 untouched.",
    "- Still open: `sitemap.xml`/`robots.txt` deliberately deferred (previews are `noindex,follow`); pixel-level visual review by the owner. Rollback for 24: delete the three theme files + remove their injected tags (`tools/inject-preview-layer.mjs` strips them on re-run), or just drop the `anim-24.js` tag to keep the theme without motion."
  ].join("\n");
  // Idempotent: drop a previously written round-4 block (up to the next "## "
  // heading) so re-running refreshes the text instead of duplicating it.
  const start = handoff.indexOf(HANDOFF_MARK);
  if (start !== -1) {
    const next = handoff.indexOf("\n## ", start + HANDOFF_MARK.length);
    handoff = next === -1 ? handoff.slice(0, start) : handoff.slice(0, start) + handoff.slice(next + 1);
  }
  handoff = handoff.replace(/\s*$/, "\n") + entry + "\n";
  writeFileSync(handoffPath, handoff);
}
console.log("round-4 report + handoff written");
