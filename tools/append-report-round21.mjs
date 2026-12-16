// Record the round-21 work (bringing the shared technical content layer to
// Preview 19) in Preview 19's report page (manager-report.html) and the
// handoff log (AI-HANDOFF.md).
//
// Idempotent: re-running regenerates the report section in place and replaces
// the handoff entry instead of duplicating it.
//
//   node tools/append-report-round21.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-19-content-layer-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 21) — لایهٔ محتوای فنی روی پیش‌نمایش ۱۹";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">CONTENT LAYER &middot; 2026-12-16</div><h2>انتقال لایهٔ محتوای فنی و مرجع به پیش‌نمایش ۱۹</h2></div><p class="section-intro">درخواست: «اطلاعاتی که به پیش‌نمایش‌های ۲۲ و ۲۴ اضافه شد را به بقیهٔ پیش‌نمایش‌ها هم اضافه کن». مبنا: پیش‌نمایش ۲۳. این دور فقط افزودنی است و هیچ فایل یا طرحی حذف نشد.</p></div>

    <div class="panel"><h3>۱) چه چیزی منتقل شد</h3>
      <p>پیش‌نمایش‌های ۲۱ تا ۲۶ از قبل «لایهٔ مشترک» (<code>site-extra.js</code> + <code>growth.css</code>) را داشتند: اطلس/مرجع فنی، واژه‌نامهٔ ۹۹ اصطلاحی، پرسش‌های متداول عمومی و دسته‌ای، نمونه‌کارها، فرایند خرید، استانداردها، برآورد برش، مقالات مرتبط، «تکمیل خط تولید»، دیتاشیت چاپی هر محصول، نوار شناور تماس و اسکیمای غنی. پیش‌نمایش ۱۹ (که خود به‌تنهایی دارای اطلس، نمایشگاه و فیلم‌خانه است) این لایه را نداشت.</p>
      <p>لایهٔ ۲۳ بایت‌به‌بایت به ۱۹ منتقل شد (<code>preview-19/site-extra.js</code> و <code>preview-19/growth.css</code>). این لایه خودشناس است: پیش‌نمایش را از <code>location.pathname</code> می‌خواند، از <code>window.SAHAND_DATA</code> و <code>#site</code> استفاده می‌کند و رنگ‌ها را از متغیرهای <code>:root</code> می‌گیرد؛ چون پیش‌نمایش ۱۹ همان متغیرها (<code>--bg/--surface/--ink/--muted/--line/--accent</code>) و همان <code>.shell</code> را دارد، بدون بازنویسی تم سازگار شد. بلوک انتهای <code>growth.css</code> («Preview 19 integration») فقط عرض محتوای بخش‌های تزریقی را با شِل خود ۱۹ هم‌تراز می‌کند.</p>
      <p>در همین دور یک نشتی واقعی در <code>product.html</code> رفع شد: تگ <code>&lt;noscript&gt;</code> بسته نشده بود (در نسخهٔ مخزن هم ناقص بود) و باعث می‌شد هرچه پیش از <code>&lt;/body&gt;</code> بیاید داخل متن خام noscript بیفتد. حالا <code>&lt;/noscript&gt;</code> درست سر جایش است.</p></div>

    <div class="panel"><h3>۲) بخش‌های تزریق‌شده به تفکیک مسیر</h3>
      <ul>
        <li><b>خانهٔ ۱۹</b> (۹ بخش): ردیف اعتماد، دانش/علم لیزر، نمونه‌کارها، فرایند خرید، استانداردها، دانلودها، واژه‌نامه، دعوت به مرجع فنی، پرسش‌های متداول.</li>
        <li><b>کاتالوگ</b> (<code>products.html?cat=…</code>): برآورد برش + عوامل قیمت (فقط cutting/همه)، نمونه‌کارها، فرایند خرید، پرسش‌های متداول دسته‌ای + عمومی، اسکیمای <code>ItemList</code>.</li>
        <li><b>صفحهٔ محصول</b> (<code>product.html?code=…</code> و <code>products/CODE.html</code>): چک‌لیست آماده‌سازی، تکمیل خط تولید، فرایند خرید، پرسش‌های متداول، دکمه و دیتاشیت چاپی، اسکیمای <code>Product</code>.</li>
        <li><b>اطلس</b> (<code>atlas.html</code>): اسناد مرجع فنی (فیزیک پرتو، جذب، برش، جوش، حکاکی، تمیزکاری، ایمنی…) + عیب‌یابی + بانک آلارم + واژه‌نامه + اسکیمای <code>TechArticle</code>. این‌ها زیر اطلس تعاملی خود ۱۹ می‌آیند و با آن هم‌پوشانی ندارند.</li>
        <li><b>مقالات و مقاله</b>: واژه‌نامه + مقالات مرتبط + اسکیمای <code>BlogPosting</code>.</li>
        <li><b>خدمات/درباره/تماس/دانلود</b>: استانداردها، فرایند خرید، نمونه‌کارها و اسکیمای <code>Service/ContactPage</code>.</li>
      </ul>
      <p>علاوه بر آن، <code>navAtlas()</code> در صورت نبود، «اطلس فنی» را به ناوبری اصلی و پاورقی اضافه می‌کند و <code>stickyBar()</code> نوار تماس شناور را در موبایل نشان می‌دهد.</p></div>

    <div class="panel"><h3>۳) فایل‌های مرجع ماشین‌خوان</h3>
      <p>با همان ابزارهای مشترک برای ۱۹ ساخته شد: <code>preview-19/llms.txt</code> (۲۱٫۷KB)، <code>preview-19/llms-full.txt</code> (۱۰۰٫۵KB)، <code>preview-19/feed.xml</code> (RSS ۲۰ مقاله)، <code>preview-19/sitemap.xml</code> (۱۴۹ نشانی) و یک <code>&lt;link rel="alternate" type="application/rss+xml"&gt;</code> در سر همهٔ صفحات عمومی.</p>
      <p>دستورها: <code>node tools/build-reference.mjs 19</code> و <code>node tools/seo-launch.mjs sitemap 19</code>. متای <code>noindex,follow</code> دست‌نخورده ماند (پیش‌نمایش است، منتشرشدهٔ نهایی نه).</p></div>

    <div class="panel"><h3>۴) ابزار تازهٔ انتقال (برای بقیهٔ پیش‌نمایش‌ها)</h3>
      <p><code>tools/link-layer.mjs &lt;preview&gt; [token]</code> — <code>growth.css</code> و <code>site-extra.js</code> را به همهٔ صفحات HTML یک پیش‌نمایش اضافه می‌کند؛ افزودنی و idempotent است، مسیر نسبی با احترام به <code>&lt;base&gt;</code> و عمق پوشه ساخته می‌شود، تگ‌ها پیش از آخرین <code>&lt;/body&gt;</code> درج می‌شوند و صفحهٔ گزارش (<code>manager-report.html</code>) کنار گذاشته می‌شود. اجرای نمونه: <code>node tools/link-layer.mjs 19 19.1.0</code> — ۱۲۷ صفحه، صفر تغییر در اجرای دوم.</p>
      <p>ترتیب درج: <code>data.js → config.js → app.js → languages.js</code> (در <code>&lt;head&gt;</code>) و سپس <code>site-extra.js</code> با <code>defer</code> در پایان <code>&lt;body&gt;</code>، تا بعد از <code>app.js</code> اجرا شود.</p></div>

    <div class="panel"><h3>۵) راستی‌آزمایی و اعداد</h3>
      <table><thead><tr><th>ابزار</th><th>دامنه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td><code>qa-layout</code></td><td>۸ مسیر × ۳ عرض (۱۴۴۰/۷۶۸/۳۹۰)</td><td>ALL CLEAN — صفر سرریز افقی، صفر تصویر شکسته، صفر خطای JS</td></tr>
        <tr><td><code>qa-seo</code></td><td>۵ صفحه (خانه، محصول، اطلس، مقالات، کاتالوگ)</td><td>ALL SEO CHECKS CLEAN</td></tr>
        <tr><td><code>crawl-links</code></td><td>۱۲۸ صفحه، ۲۰۹۵ لینک</td><td>۱ لینک شکستهٔ <b>از قبل موجود</b> در <code>manager-report.html</code> (<code>href="&amp;hellip;"</code> — در نسخهٔ مخزن هم هست)، نامرتبط با این دور</td></tr>
        <tr><td>سنجش کنتراست</td><td>کلاس‌های <code>gx-*</code></td><td>تم تیره ۸٫۸ تا ۱۶٫۲، تم روشن ۶٫۶۷ تا ۱۳٫۷۷ — بالاتر از AA</td></tr>
      </tbody></table>
      <p>بازبینی زندهٔ DOM: خانهٔ ۱۹ → ۹ میزبان تزریقی و ۴۶ آیکون؛ <code>product.html?code=CT-001</code> → <code>prep</code>، <code>complementary</code>، <code>terms</code>، <code>faq</code> + دکمهٔ دیتاشیت؛ <code>products/CT-001.html</code> (صفحهٔ ثابت زیرپوشه) هم همان بخش‌ها را می‌گیرد. صفر خطای جاوااسکریپت.</p></div>

    <div class="panel"><h3>۶) راه بازگشت (Rollback)</h3>
      <p>کل این دور افزودنی است: <code>preview-19/site-extra.js</code>، <code>preview-19/growth.css</code>، چهار فایل مرجع ماشین‌خوان و دو تگ در هر صفحه. برای بازگشت کامل: <code>git revert</code> همان commit، یا حذف دو تگ <code>growth.css</code>/<code>site-extra.js</code> از صفحات و پاک‌کردن فایل‌های افزوده. هیچ فایل یا تصویر اصلی حذف نشد. تنها تغییر غیرافزودنی، افزودن <code>&lt;/noscript&gt;</code> گم‌شده در <code>product.html</code> است.</p></div>

    <div class="panel"><h3>۷) گسترش به بقیهٔ پیش‌نمایش‌ها</h3>
      <p>همین لایه در همان دور به پیش‌نمایش‌های دیگری هم که معماری هم‌خانواده با ۱۹ دارند منتقل شد و منتشر شد:</p>
      <ul>
        <li><b>۱۱، ۱۲، ۱۳، ۱۸</b> (دارای پوشهٔ <code>products/</code> و <code>#site</code>): کپی بایت‌به‌بایت لایه + لینک در ۱۲۷–۱۲۸ صفحه، توکن‌های <code>11.1.0/12.1.0/13.1.0/18.1.0</code>. راستی‌آزمایی: خانه و محصول در دسکتاپ و موبایل — صفر سرریز، صفر خطای JS؛ کنتراست ۶٫۳۹ تا ۱۶٫۱۵؛ خزش هر چهار پیش‌نمایش صفر لینک شکسته.</li>
        <li><b>۳ تا ۱۰</b> (SPA بدون پوشهٔ <code>products/</code>): همین لایه، اما لینک محصولات مکمل به‌جای <code>products/CODE.html</code> از <code>product.html?code=CODE</code> استفاده می‌کند. ابزارهای <code>build-reference.mjs</code> و <code>seo-launch.mjs</code> هم برای هر پیش‌نمایشی که پوشهٔ <code>products/</code> ندارد همین قاعده را گرفتند. توکن‌های <code>3.1.0</code> تا <code>10.1.0</code>. راستی‌آزمایی: صفر سرریز، صفر خطای JS، لینک مکمل <code>product.html?code=FS001</code>، خزش صفر لینک شکسته.</li>
        <li><b>۱۴ و ۱۷</b> (صفحهٔ ایستا با پوشهٔ <code>products/</code>): فقط <code>index.html</code> این دو پیش‌نمایش <code>#site</code> ندارد؛ بقیهٔ صفحه‌ها (about/contact/products/*) <code>#site</code> دارند. برای همین فقط یک خط fallback در <code>site-extra.js</code> اضافه شد (<code>document.getElementById("site") || document.querySelector("main#main, main.wrap, main")</code>) و بقیهٔ لایه بایت‌به‌بایت منتقل شد. توکن‌های <code>14.1.0/17.1.0</code>. راستی‌آزمایی زندهٔ DOM: خانهٔ ۱۴/۱۷ = ۹ میزبان و ۴۶ آیکون + واژه‌نامه؛ محصول = ۳–۴ میزبان؛ صفر خطای JS. خزش هر دو پیش‌نمایش صفر لینک شکسته.</li>
        <li><b>رفع باگ پیش‌نمایش ۱۷ (بازیابی <code>rebuilt.css</code>):</b> <code>preview-17/index.html</code> به <code>rebuilt.css</code> لینک می‌داد که <b>در مخزن وجود نداشت</b> (روی سرور محلی و زنده ۴۰۴) و صفحه بدون استایل رندر می‌شد؛ تصویر <code>img.machine.exploded</code> (عرض ۱۵۳۶px) هم ۱۱۹px سرریز افقی می‌ساخت. این فایل از خواهرش <code>preview-14/rebuilt.css</code> بازیابی شد (این دو پیش‌نمایش <code>common.css</code> و <code>data.js</code> را بایت‌به‌بایت یکسان دارند و همان لندینگ‌اند) و توکن به <code>?v=17-rebuilt-1</code> bump شد تا ۴۰۴ِ کش‌شده دور بزند. نتیجه: <code>qa-layout</code> پنج صفحه در سه عرض ALL CLEAN (سرریز خانه از ۱۱۹px به صفر)، <code>qa-seo</code> چهار صفحه CLEAN، <code>crawl-links</code> صفر لینک شکسته، صفر خطای JS، و انیمیشن نمای انفجاری (crossfade با متغیر <code>--p</code>) درست کار می‌کند.</li>
        <li><b>توجه:</b> تنها تفاوت ساختاری لندینگ ۱۷ با ۱۴ آن است که ۱۷ از دو عکس واقعی (<code>.machine-pair</code> با <code>img.machine.assembled/exploded</code>) استفاده می‌کند؛ چون قواعد <code>.machine{position:absolute;inset:0}</code> در همان <code>rebuilt.css</code> موجود بود، نیازی به CSS اضافه نبود.</li>
      </ul>
      <p><b>باقی‌مانده (خارج از دامنه):</b> پیش‌نمایش‌های <b>۲</b> و <b>۱۶</b> صفحهٔ تک‌فایلی‌اند و خودشان <code>atlas.html</code>، <code>articles.html</code>، <code>products/</code> و بقیهٔ مقصدهای لایه را ندارند (ناوبری‌شان به صفحه‌های ریشه اشاره می‌کند). اگر لایه را با همان قالب مشترک ببندیم، همهٔ لینک‌های داخلی‌اش (اطلس، مقالات، محصولات) شکسته می‌شوند؛ پس عمداً بدون لایه رها شدند. جزئیات سایر کارهای باز در <code>NEXT-STEPS.md</code> است.</p></div>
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
    "- Request: «اطلاعاتی که به پیش‌نمایش‌های ۲۲ و ۲۴ اضافه شد را به بقیهٔ پیش‌نمایش‌ها هم اضافه کن» و سپس «شروع کن طبق پیشنهادت». مبنای کار: پیش‌نمایش ۲۳. کل تغییر افزودنی است.",
    "- New tool `tools/link-layer.mjs <preview> [token]`: links `growth.css` + `site-extra.js` into every public HTML page of a preview (idempotent, base-depth aware, inserts before the LAST `</body>`, skips `manager-report.html`).",
    "- `preview-19/site-extra.js` and `preview-19/growth.css` copied byte-identical from preview-23; `growth.css` gets a small \"Preview 19 integration\" block that only pins the injected shell width (preview-19 already defines `--bg/--surface/--ink/--muted/--line/--accent` and `.shell`, so no theme remap is needed). Cache token `19.1.0`.",
    "- `preview-19` already had its own interactive atlas/showroom/film-room, so the layer was added WITHOUT duplicating them: it adds glossary, general + per-category FAQ, case studies, buying flow, standards, downloads, cutting estimate, related articles, build-the-line, per-product printable datasheet, sticky bar and rich schema, plus the technical reference under the existing atlas.",
    "- Bug fixed: `preview-19/product.html` had an unclosed `<noscript>` (also unclosed in the repo version); anything appended before `</body>` landed inside raw noscript text, so the layer silently did not run on the product page. Added the missing `</noscript>` and taught the linker to insert before the last `</body>`.",
    "- Machine-readable files generated with the shared tools: `llms.txt` (21.7KB), `llms-full.txt` (100.5KB), `feed.xml` (RSS of 20 articles), `sitemap.xml` (149 URLs), and one `rss+xml` `<link>` per public page. `noindex,follow` kept.",
    "- Verified: `qa-layout` 8 pages x 3 viewports ALL CLEAN (0 overflow / 0 broken / 0 JS errors); `qa-seo` 5 pages ALL CLEAN; `crawl-links 19` 128 pages / 2095 links with 1 pre-existing broken link in `manager-report.html` (`&hellip;`, present in HEAD too); contrast of `gx-*` blocks 8.8-16.2 (dark) and 6.67-13.77 (light). Live DOM: index = 9 injected hosts + 46 icons, product = prep/complementary/terms/faq + datasheet button, static `products/CT-001.html` = 4 hosts.",
    "- Rollback: fully additive. `git revert` the commit, or drop the two tags per page and delete the added files. Only non-additive edit is the missing `</noscript>` in `product.html`. No files deleted.",
    "- Ported and published the same layer in this round to previews 3-13 and 18 as well: 11/12/13/18 (static `products/` folder) byte-identical; 3-10 (SPA-only, no `products/` folder) with complementary links switched to `product.html?code=`; `build-reference.mjs`/`seo-launch.mjs` now pick the query product scheme for any preview without a static `products/` folder. Verified each: 0 overflow, 0 JS errors, sections present, 0 broken links (`crawl-links`).",
    "- Ported to previews 14 and 17 as well: only `index.html` there lacks `#site` (the other pages do have it), so a one-line fallback `document.getElementById(\"site\") || document.querySelector(\"main#main, main.wrap, main\")` was added to that preview's `site-extra.js`; the rest of the layer is byte-identical. Tokens `14.1.0/17.1.0`. `crawl-links` 0 broken for both; product/about 0 overflow and 0 JS errors. Live DOM verified: preview-14/17 index = 9 injected hosts, 46 icons + glossary; product = 3-4 hosts; 0 JS errors.",
    "- Fixed a pre-existing bug in preview 17: `preview-17/index.html` linked `rebuilt.css`, which did not exist in the repo (404 locally and live), so the landing rendered unstyled and `img.machine.exploded` (1536px) caused a 119px horizontal overflow. The file was restored from its sibling `preview-14/rebuilt.css` (the two previews share `common.css` and `data.js` byte-for-byte and are the same landing) and the token was bumped to `?v=17-rebuilt-1` so a cached 404 is bypassed. Verified: `qa-layout` 5 pages x 3 viewports ALL CLEAN (index overflow 119px -> 0), `qa-seo` 4 pages CLEAN, `crawl-links` 0 broken, 0 JS errors, and the exploded crossfade (`--p`) works.",
    "- Accepted as out of scope: previews 2 and 16 are single-file pages that do not ship the layer's own destinations (`atlas.html`, `articles.html`, `products/`, `contact.html`, ...) — their nav points at the repo root instead — so linking the shared layer there would produce many broken internal links. They are deliberately left without the layer. All other previews (3-26) now carry it.",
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
console.log("round-21 report appended");
