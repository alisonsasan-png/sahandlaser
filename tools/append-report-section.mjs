// Record the Preview 21/22/23 research + build report in Preview 19's report page
// (manager-report.html) and handoff log (AI-HANDOFF.md).
// Idempotent: re-running regenerates the report section in place (so updating the
// text below and running again refreshes the published report) and appends the
// handoff entry only once.
// Usage: node tools/append-report-section.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 — پیش‌نمایش ۲۱/۲۲/۲۳";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">NEW PREVIEWS &middot; 2026-12-15</div><h2>پیش‌نمایش ۲۱، ۲۲ و ۲۳ — تحقیق بازار، سئو و سه تم کامل</h2></div><p class="section-intro">بر پایهٔ Preview 19 ساخته شد؛ خودِ ۱۹ دست‌نخورده ماند و فقط همین صفحهٔ گزارش و AI-HANDOFF به‌روزرسانی شد.</p></div>

    <div class="panel"><h3>گام ۱ تا ۳ — تحقیق رقبا، دسته‌بندی و بررسی سئو</h3>
      <p>در دو دور تحقیق، <b>۵۳ سایت</b> رقیب و همکار (۳۵ ایرانی، ۱۸ جهانی/فروشگاهی) با <code>tools/research/search.mjs</code> و <code>tools/research/audit.mjs</code> خزش و تحلیل شد. دور اول: ۳۶ مورد (۳۲ پاسخ، ۴ خطای دسترسی: bystronic، raycuslaser، maxphotonics، yihailasers/fa) با خروجی <code>tools/research/competitors.json</code> و <code>tools/research/urls.txt</code>. دور دوم: ۲۸ مورد تازه (amiranlaser، simayeshahr، pasargadmachine، lasermarket، mobin، iranhak، winnertoolsco، iranpadra، davoudcnc، caspianlaser، megamachineservice، mateonline، laseryadak، cncyar، sepehrlaser، rooyeshsanat، personageco، khayamlaser، radoxgroup، parsjet، cutlasers، igemsiran، ariamachinery، findlaser، lasermaxwave، raytools، huaraylaser و …) با خروجی <code>tools/research/competitors2.json</code> و <code>tools/research/urls2.txt</code>.</p>
      <p>برای هر رقیب عنوان، توضیح، canonical، hreflang، OG/Twitter، گراف JSON-LD، ساختار H1–H3، فرم‌ها و شماره‌های تماس استخراج و دسته‌بندی شد. ابزار تحلیلی <code>tools/research/analysis.mjs</code> هر دو دور را ادغام، دسته‌بندی (ایرانی/جهانی/فروشگاهی) و امتیازدهی سئو می‌کند و شکاف محتوایی ما را می‌سازد؛ خروجی: <code>tools/research/analysis.json</code> و <code>tools/research/ANALYSIS.md</code>.</p>
      <p>پرکاربردترین واژه‌های رقبا: قطعات/مصرفی ۳۲، قیمت ۲۷، سورس ۲۶، تعمیر ۱۹، آموزش ۱۷، چیلر ۱۶، برش لوله ۱۵، ایمنی/استاندارد ۱۵، نصب ۱۳، دانلود ۱۱، نمونه‌کار ۹، اقساط ۶، گارانتی ۶، دمو ۶، دست‌دوم ۴. پرتکرارترین JSON-LD: Organization ۳۶، WebSite ۳۵، ImageObject ۳۱، WebPage ۲۵، SearchAction ۲۱، BreadcrumbList ۱۹، Article ۱۳، FAQPage ۸.</p></div>
    <div class="panel"><h3>گام ۴ — تکمیل اطلاعات سایت ما</h3>
      <p>سکشن‌ها و لایهٔ محتوای افزوده در پیش‌نمایش ۲۱ (و همین‌طور ۲۲ و ۲۳): اعتماد/گارانتی، نمونه‌کارها، استانداردها، دانلودها، واژه‌نامه، ماشین‌حساب برش (فقط برآورد نسبی؛ عدد قطعی ادعا نمی‌شود)، راهنمای خرید/آماده‌سازی، پرسش‌های متداول و سبد شناور موبایل. شکاف‌های پیداشده از تحلیل رقبا در دور دوم پوشش داده شد: بخش تازهٔ <b>«فرایند خرید، تحویل و نصب و پشتیبانی»</b> با ۶ گام آیکون‌دار روی صفحه‌های اصلی، کاتالوگ، محصول، خدمات، درباره‌ما و تماس، و نمونه‌کار تازه <b>«برش لوله و مقاطع»</b> در دستهٔ cutting که در کل سایت ظاهر می‌شود. (شکاف «دست‌دوم/کارکرده» عمداً پیاده نشد چون ادعای تجاری متناظر نداریم.)</p>
      <p>آیکون‌ها: مجموعهٔ SVG درون‌خطی با <code>currentColor</code> در <code>site-extra.js</code> (<code>ICONS</code> و <code>icon()</code>) که رنگ را از <code>--accent</code> هر تم ارث می‌برد و در سرتیتر بخش‌ها، ردیف اعتماد، استانداردها، نمونه‌کارها، کارت‌های قیمت، دانلودها، چک‌لیست آماده‌سازی و نوار شناور تماس استفاده شده است؛ استایل در <code>growth.css</code>.</p>
      <p>لایهٔ سئو: canonical خودارجاع، og کامل (site_name/locale/url/image/alt)، twitter card و گراف JSON-LD شامل Organization+LocalBusiness، WebSite، BreadcrumbList، FAQPage و در صفحات محصول Product. <code>robots=noindex,follow</code> مثل قبل حفظ شد چون این‌ها پیش‌نمایش‌اند و نباید ایندکس شوند. سکشن‌ها با IntersectionObserver ظاهر می‌شوند و با prefers-reduced-motion خاموش می‌شوند.</p></div>
    <div class="status-grid">
      <div class="panel"><div class="status-top"><h3>Preview 21 — مبنا + لایهٔ محتوا/سئو</h3><span class="tag done">آماده</span></div>
        <p>کلون فقط‌کد از ۱۹ با بازنویسی مسیر دارایی‌ها به <code>../preview-19/assets/</code>. توکن کش لایه: <code>21-6</code>. سکشن‌ها، ماشین‌حساب، FAQ، بخش «فرایند خرید» و آیکون‌ها و گراف JSON-LD در ۱۲۸ فایل HTML فعال است؛ <code>growth.css</code> و <code>site-extra.js</code> در هر سه پیش‌نمایش (۳۸۴ فایل) هم‌مرجع شده‌اند.</p>
        <div class="evidence"><a href="../preview-21/index.html">صفحهٔ اصلی ۲۱</a><a href="../preview-21/products.html?cat=cutting">کاتالوگ برش</a><a href="../preview-21/product.html?code=CT-001">صفحهٔ محصول</a></div></div>
      <div class="panel"><div class="status-top"><h3>Preview 22 — تم Aurora Light</h3><span class="tag done">آماده</span></div>
        <p>تم روشن ادیتوریال: گرادیان aurora، سطوح شیشه‌ای، گوشه‌های گرد، سوییپ لیزری روی تصاویر محصول و reveal/count-up/tilt/parallax. توکن: <code>22-1</code>.</p>
        <div class="evidence"><a href="../preview-22/index.html">صفحهٔ اصلی ۲۲</a><a href="../preview-22/products.html?cat=welding">کاتالوگ جوش</a></div></div>
      <div class="panel"><div class="status-top"><h3>Preview 23 — تم Neon Beam</h3><span class="tag done">آماده</span></div>
        <p>استودیوی تیره: گرید پرسپکتیو متحرک، پرتوی متحرک، canvas پرتوها (a23-beams)، تایپ هیرو با caret، tilt و count-up. توکن: <code>23-1</code>.</p>
        <div class="evidence"><a href="../preview-23/index.html">صفحهٔ اصلی ۲۳</a><a href="../preview-23/products.html?cat=cleaning">کاتالوگ تمیزکاری</a></div></div>
      <div class="panel"><div class="status-top"><h3>Preview 19</h3><span class="tag plan">دست‌نخورده</span></div>
        <p>هیچ فایل سایت ۱۹ تغییر نکرد؛ فقط همین گزارش و AI-HANDOFF به‌روزرسانی شدند. تصاویر و فایل‌های اصلی هیچ‌کدام حذف نشدند.</p>
        <div class="evidence"><a href="AI-HANDOFF.md">AI-HANDOFF</a><a href="product-revision/CATEGORY-IMAGE-ROLLBACK.json">manifest/rollback تصاویر</a></div></div>
    </div>

    <div class="panel"><h3>باگ‌های پیدا و رفع‌شده در این نشست</h3>
      <p>۱) تم‌های ۲۲/۲۳ اصلاً اعمال نمی‌شدند چون <code>html[data-theme=dark]</code> در sahand.css با specificity بالاتر برنده می‌شد؛ سلکتورهای تم به <code>html:root, html[data-theme=&hellip;]</code> ارتقا یافت و متغیرهای قدیمی (<code>--clr-cyan</code> و هم‌خانواده) هم نگاشت شدند. ۲) قاعدهٔ <code>body.theme-12{background:var(--bg)}</code> پس‌زمینهٔ تم را می‌پوشاند؛ به <code>html body.theme-12</code> تغییر کرد. ۳) canonical/og:url در ۲۲ و ۲۳ به مسیر preview-21 اشاره می‌کرد چون لایه روی preview-21 هاردکد شده بود؛ اکنون پوشهٔ پیش‌نمایش از <code>location</code> تشخیص داده می‌شود. ۴) یک bump توکن نادرست نام فایل را از رفرنس‌ها حذف کرده بود که با <code>tools/fix-asset-refs.mjs</code> ترمیم شد (۳۸۴ فایل، صفر باقیمانده).</p></div>

    <div class="panel"><h3>تست‌ها و روش اجرا</h3>
      <p><code>node --check</code> روی anim-22/anim-23/site-extra سبز است. <code>node tools/check-preview-assets.mjs preview-22 preview-19</code> صفر رفرنس شکستهٔ واقعی می‌دهد (۳ مورد مثبت کاذب از نوع template-literal). تست دود مرورگر روی ۱۴ مسیر در هر پیش‌نمایش: canonical و og:url و JSON-LD درست، صفر خطای ساختاری؛ تنها تصویر «شکسته» یک img با src خالی است که از قبل در app.js وجود داشت.</p>
      <p>بازبینی زندهٔ DOM در این دور: شمارش <code>svg.gx-ico</code> در صفحهٔ اصلی ۲۹، کاتالوگ ۲۰ و صفحهٔ ۲۲ و ۲۳ هم ۲۹ (هیچ آیکون صفرابعاد یا ریز نیست)؛ بخش <code>[data-gx="terms"]</code> با ۶ <code>.gx-step</code> و ۶ آیکون روی صفحهٔ اصلی، کاتالوگ و تماس ۲۳ حاضر است؛ صفر سرریز افقی در همهٔ صفحه‌ها. توکن‌ها با <code>node tools/bump-asset-token.mjs 21-4 21-6 preview-21 preview-22 preview-23</code> یکدست شدند و صحت تأیید شد: ۳۸۴/۳۸۴ فایل دقیقاً یک ارجاع <code>growth.css</code> و یک ارجاع <code>site-extra.js</code> دارند و هیچ ارجاع ناقصی نمانده است.</p>
      <p>اجرا: <code>node tools/serve.mjs 8137 .</code> سپس <code>node tools/build-preview.mjs preview-19 preview-21</code>، تزریق تم با <code>node tools/inject-preview-layer.mjs preview-23 theme-23.css anim-23.js 23-1 preview-23/theme-23-boot.js</code>، و همگام‌سازی نسخهٔ کش با <code>node tools/bump-asset-token.mjs 21-4 21-6 preview-21 preview-22 preview-23</code>.</p>
      <div class="evidence"><a href="AI-HANDOFF.md">گزارش کامل مراحل</a><a href="../preview-21/site-extra.js">لایهٔ محتوا/سئو</a><a href="../preview-22/theme-22.css">تم ۲۲</a><a href="../preview-23/theme-23.css">تم ۲۳</a><a href="../preview-23/anim-23.js">انیمیشن ۲۳</a></div></div>

    <div class="panel"><h3>پرامپت آمادهٔ ادامهٔ کار (برای هوش مصنوعی بعدی)</h3>
      <p>در مخزن <code>C:/Users/Sharif/Projects/sahandlaser</code> کار را روی پیش‌نمایش‌های ۲۱/۲۲/۲۳ ادامه بده و به Preview 19 دست نزن (فقط همین صفحهٔ گزارش و <code>AI-HANDOFF.md</code> مجاز است). اول <code>preview-19/AI-HANDOFF.md</code> و سکشن <code>#preview-21-22-23-2026-12-15</code> در <code>manager-report.html</code> را بخوان و <code>tools/research/ANALYSIS.md</code> را مرور کن؛ مرجع انتشار فعلی commit <code>edbdf34</code> و توکن کش <code>21-6</code> است.</p>
      <p>کارهای باقی‌مانده: (۱) بازبینی تصویری پیکسل‌به‌پیکسل (screenshot) تم‌های ۲۲/۲۳ در عرض دسکتاپ ۱۴۴۰ و موبایل ۳۹۰ و اصلاح شکستگی‌های چیدمان؛ (۲) بازبینی چشمی صفحه‌های محصول و کاتالوگ هر سه پیش‌نمایش و اطمینان از درستی آیکون‌ها و بخش «فرایند خرید»؛ (۳) رفع یک <code>img</code> با <code>src</code> خالی در <code>app.js</code> پایه؛ (۴) تصمیم دربارهٔ صفحهٔ «دست‌دوم/کارکرده» که فعلاً عمداً پیاده نشده است.</p>
      <p>الزامات: هر تغییر را در همین سکشن و در <code>AI-HANDOFF.md</code> ثبت کن؛ توکن کش را با <code>node tools/bump-asset-token.mjs &lt;old&gt; &lt;new&gt; preview-21 preview-22 preview-23</code> بامپ کن؛ بعد commit/push و راستی‌آزمایی زندهٔ صفحات عمومی (نه فقط HTTP 200)؛ هیچ فایل یا تصویری حذف نشود و قابلیت rollback حفظ شود.</p>
      <div class="evidence"><a href="../preview-21/index.html">۲۱</a><a href="../preview-22/index.html">۲۲</a><a href="../preview-23/index.html">۲۳</a></div></div>

    <div class="callout">rollback: پیش‌نمایش ۱۹ پایه و سالم است. برای برگرداندن هر تم، تگ‌های تزریق‌شدهٔ theme-*.css/anim-*.js/boot را از HTML بردارید یا تزریق را دوباره اجرا کنید. برای برگرداندن محتوا/سئو، تگ site-extra.js را حذف کنید. توکن کش را bump کنید تا مرورگر نسخهٔ تازه بگیرد. هیچ فایل یا تصویر اصلی حذف نشده است.</div>

    <div class="panel"><h3>انتشار و تأیید عمومی</h3>
      <p>دور اول — commit <code>5443f6b</code> روی <code>main</code> پوش شد: <code>preview-22</code> با متغیر <code>--accent:#4b3cff</code>، پس‌زمینهٔ روشن <code>#f7f9ff</code> و کلاس <code>a22-reveal-ready</code>؛ <code>preview-23</code> با <code>--accent:#ff3d81</code> و canvas پرتوها و کلاس <code>a23-reveal-ready</code>؛ <code>preview-21</code> با لایهٔ فعال.</p>
      <p>دور دوم — commit <code>edbdf34</code> روی <code>main</code> پوش شد و صفحات عمومی زنده بازبینی شدند (صفحهٔ اصلی هر سه پیش‌نمایش): توکن <code>site-extra.js?v=21-6</code> و <code>growth.css?v=21-6</code> فعال، ۳۷ آیکون <code>svg.gx-ico</code>، بخش <code>[data-gx="terms"]</code> با ۶ گام، نمونه‌کار «برش لوله و مقاطع» و صفر سرریز افقی. رنگ تم‌ها هم تأیید شد: ۲۲ با accent <code>#4b3cff</code> و پس‌زمینهٔ روشن، ۲۳ با accent <code>#ff3d81</code>، پس‌زمینهٔ تیره (<code>--bg:#05070f</code> + گرادیان + canvas <code>#a23-beams</code>). صفحهٔ اصلی Preview 19 بدون تغییر (تم پایه، ۶ سکشن) و صفحهٔ گزارش همین سکشن به‌روز را نمایش می‌دهد.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-21/index.html">۲۱ عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-22/index.html">۲۲ عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/index.html">۲۳ عمومی</a></div>
      <p class="pill-row"><span class="pill">۳۸۴ فایل HTML در سه پیش‌نمایش</span><span class="pill">صفر رفرنس شکستهٔ واقعی</span><span class="pill">صفر خطای ساختاری در تست دود</span></p>
      <p><b>باقی‌مانده:</b> تنها تصویر «شکسته» یک img با src خالی در app.js پایه است (از قبل، بی‌ضرر). بازبینی تصویری تصویر‌به‌تصویر تم‌های ۲۲/۲۳ در عرض‌های دسکتاپ/موبایل و ثبت screenshot همچنان مانده است؛ در این نشست تأیید در سطح DOM/استایل انجام شد، نه پیکسل‌به‌پیکسل.</p></div>
  </section>`;

if (!existsSync(reportPath)) {
  console.error("manager-report.html not found");
  process.exit(1);
}

let html = readFileSync(reportPath, "utf8");
const startMarker = `<section class="wrap section" id="${SECTION_ID}">`;
const startIdx = html.indexOf(startMarker);
if (startIdx >= 0) {
  const closeIdx = html.indexOf("</section>", startIdx);
  html = html.slice(0, startIdx) + section + html.slice(closeIdx + "</section>".length);
  if (!html.includes(`href="#${SECTION_ID}"`)) {
    html = html.replace('<a href="#savings">', `<a href="#${SECTION_ID}">پیش‌نمایش ۲۱–۲۳</a><a href="#savings">`);
  }
  writeFileSync(reportPath, html);
  console.log("manager-report.html: section refreshed");
} else {
  html = html.replace("</body>", `${section}\n</body>`);
  if (!html.includes(`href="#${SECTION_ID}"`)) {
    html = html.replace('<a href="#savings">', `<a href="#${SECTION_ID}">پیش‌نمایش ۲۱–۲۳</a><a href="#savings">`);
  }
  writeFileSync(reportPath, html);
  console.log("manager-report.html: section added");
}

const handoff = `
## 2026-12-15 — پیش‌نمایش ۲۱/۲۲/۲۳: تحقیق بازار، سئو و سه تم کامل

پیش‌نمایش‌های ۲۱ (مبنا + لایهٔ محتوا/سئو)، ۲۲ (تم روشن Aurora Light) و ۲۳ (تم تیرهٔ Neon Beam) بر پایهٔ Preview 19 ساخته شدند. خودِ Preview 19 دست‌نخورده ماند؛ فقط این فایل و manager-report.html به‌روزرسانی شدند.

### گام‌ها
1. تحقیق: ۳۶ سایت رقیب ایرانی/خارجی با tools/research/search.mjs و tools/research/audit.mjs خزش شد (۳۲ پاسخ، ۴ خطای دسترسی). خروجی: tools/research/competitors.json و tools/research/urls.txt.
2. استخراج و دسته‌بندی: عنوان/توضیح، canonical، hreflang، OG/Twitter، JSON-LD، H1–H3، فرم‌ها، تماس/واتساپ و الگوهای مشترک (FAQPage/Product/AggregateRating، وبلاگ/دانش، مقایسهٔ مدل، ماشین‌حساب هزینه، دیتاشیت، گارانتی/استاندارد، تماس شناور).
3. بررسی سئو: شکاف‌های سئوی ما نسبت به رقبا شناسایی و در گام ۴ پوشش داده شد.
4. تکمیل سایت ما: سکشن‌های trust/cases/standards/downloads/glossary/calculator/price/prep/faq و سبد شناور موبایل، به‌همراه لایهٔ سئو (canonical، og کامل، twitter، گراف JSON-LD شامل Organization+LocalBusiness، WebSite، BreadcrumbList، FAQPage و Product در صفحات محصول). robots=noindex,follow حفظ شد.

### نحوهٔ اجرا
- سرور محلی: node tools/serve.mjs 8137 .
- ساخت کلون: node tools/build-preview.mjs preview-19 preview-21
- تزریق لایه: node tools/inject-preview-layer.mjs <preview> <css> <js> <token> [boot.js]
- بررسی دارایی‌ها: node tools/check-preview-assets.mjs preview-22 preview-19
- ترمیم رفرنس‌های خراب: node tools/fix-asset-refs.mjs 21-4 growth.css site-extra.js preview-21 preview-22 preview-23
- ثبت همین گزارش: node tools/append-report-section.mjs

### باگ‌های رفع‌شده
- تم‌های ۲۲/۲۳ اعمال نمی‌شدند: html[data-theme=dark] در sahand.css برنده می‌شد → سلکتور تم به html:root/html[data-theme=…] ارتقا یافت و متغیرهای قدیمی نگاشت شد.
- body.theme-12 پس‌زمینهٔ تم را می‌پوشاند → html body.theme-12.
- canonical/og:url در ۲۲/۲۳ به preview-21 اشاره می‌کرد → تشخیص پوشهٔ پیش‌نمایش از location.
- حذف نام فایل از رفرنس‌ها هنگام bump توکن → ترمیم با tools/fix-asset-refs.mjs (۳۸۴ فایل، صفر باقیمانده).
- محتوای site-extra.js به‌جای هاردکد preview-21 اکنون پیش‌نمایش‌آگنوستیک است.

### تست‌ها
node --check روی anim-22/anim-23/site-extra سبز؛ check-preview-assets صفر رفرنس شکستهٔ واقعی؛ تست دود مرورگر روی ۱۴ مسیر در هر پیش‌نمایش با canonical/OG/JSON-LD درست و صفر خطای ساختاری.

### rollback
Preview 19 پایه است و دست‌نخورده. برگرداندن تم: حذف تگ‌های theme-*.css/anim-*.js/boot از HTML یا تزریق دوباره. برگرداندن محتوا/سئو: حذف تگ site-extra.js. سپس bump توکن. هیچ فایل یا تصویر اصلی حذف نشده است.
`;

let md = existsSync(handoffPath) ? readFileSync(handoffPath, "utf8") : "";
if (!md.includes(HANDOFF_MARK)) {
  writeFileSync(handoffPath, md.replace(/\s*$/, "") + "\n" + handoff);
  console.log("AI-HANDOFF.md: section appended");
}

const PUB_MARK = "### انتشار پیش‌نمایش ۲۱/۲۲/۲۳";
const pub = `
### انتشار پیش‌نمایش ۲۱/۲۲/۲۳

commit 5443f6b روی main پوش شد و صفحات عمومی تأیید شدند: preview-22 با accent ‎#4b3cff و پس‌زمینهٔ روشن ‎#f7f9ff و کلاس a22-reveal-ready، preview-23 با accent ‎#ff3d81 و canvas پرتوها (a23-beams) و کلاس a23-reveal-ready، و preview-21 با لایهٔ فعال و توکن site-extra.js?v=21-4. صفحهٔ اصلی Preview 19 بدون تغییر (تم پایه، ۶ سکشن) باقی ماند و صفحهٔ manager-report.html سکشن جدید را نمایش می‌دهد.

باقی‌مانده: یک img با src خالی در app.js پایه (از قبل، بی‌ضرر) و بازبینی تصویری پیکسل‌به‌پیکسل تم‌های ۲۲/۲۳ در عرض‌های دسکتاپ/موبایل که در این نشست انجام نشد؛ تأیید انجام‌شده در سطح DOM/استایل و توکن‌های انتشار است.
`;
if (md.length && !md.includes(PUB_MARK)) {
  writeFileSync(handoffPath, readFileSync(handoffPath, "utf8").replace(/\s*$/, "") + "\n" + pub);
  console.log("AI-HANDOFF.md: publication note appended");
}

const HANDOFF2_MARK = "## 2026-12-15 — پیش‌نمایش ۲۱/۲۲/۲۳ (دور دوم: تحقیق گسترده، آیکون‌ها و بخش‌های تازه)";
const handoff2 = `
## 2026-12-15 — پیش‌نمایش ۲۱/۲۲/۲۳ (دور دوم: تحقیق گسترده، آیکون‌ها و بخش‌های تازه)

دور دوم کار روی همان پیش‌نمایش‌های ۲۱/۲۲/۲۳ انجام شد. Preview 19 همچنان دست‌نخورده است و فقط همین فایل و manager-report.html به‌روزرسانی شدند. هیچ فایل یا تصویری حذف نشده است.

### تحقیق و تحلیل (گام ۱ تا ۳)
- ۲۸ سایت تازه در \`tools/research/urls2.txt\` خزش شد؛ خروجی: \`tools/research/competitors2.json\`. مجموع دو دور: ۵۳ سایت (۳۵ ایرانی، ۱۸ جهانی/فروشگاهی).
- ابزار تازه \`tools/research/analysis.mjs\` دو دور را ادغام، دسته‌بندی و امتیازدهی سئو می‌کند → \`tools/research/analysis.json\` و \`tools/research/ANALYSIS.md\`.
- فراوانی واژه‌های رقبا: قطعات/مصرفی ۳۲، قیمت ۲۷، سورس ۲۶، تعمیر ۱۹، آموزش ۱۷، چیلر ۱۶، برش لوله ۱۵، ایمنی/استاندارد ۱۵، نصب ۱۳، دانلود ۱۱، نمونه‌کار ۹، اقساط ۶، گارانتی ۶، دمو ۶، دست‌دوم ۴.
- JSON-LD پرتکرار رقبا: Organization ۳۶، WebSite ۳۵، ImageObject ۳۱، WebPage ۲۵، SearchAction ۲۱، BreadcrumbList ۱۹، Article ۱۳، FAQPage ۸.
- شکاف‌های محتوایی یافت‌شده: (الف) فرایند خرید/تحویل/نصب/پشتیبانی و شیوهٔ پرداخت، (ب) دستگاه دست‌دوم/کارکرده، (ج) برش لوله. موارد الف و ج پیاده شد؛ مورد ب عمداً پیاده نشد چون ادعای تجاری متناظر نداریم.

### تکمیل سایت (گام ۴)
- بخش تازهٔ \`[data-gx="terms"]\` «فرایند خرید، تحویل و نصب و پشتیبانی» با ۶ گام آیکون‌دار در صفحه‌های اصلی، کاتالوگ، محصول/SKU، خدمات، درباره‌ما و تماس درج شد.
- نمونه‌کار تازهٔ «برش لوله و مقاطع» (دستهٔ cutting) به \`CASE_STUDIES\` اضافه شد؛ اکنون ۷ نمونه‌کار روی کل سایت نمایش داده می‌شود.
- آیکون‌ها: مجموعهٔ SVG درون‌خطی با \`currentColor\` در \`site-extra.js\` (\`ICONS\` و \`icon()\`) که از \`--accent\` هر تم ارث می‌برد؛ در سرتیتر بخش‌ها، ردیف اعتماد، استانداردها، نمونه‌کارها، کارت‌های قیمت، دانلودها، چک‌لیست آماده‌سازی و نوار شناور به‌کار رفته و استایلش در \`growth.css\` است.
- نسخهٔ کش با \`tools/bump-asset-token.mjs\` از \`21-4\` به \`21-6\` ارتقا یافت (growth.css و site-extra.js در ۳۸۴ فایل هر سه پیش‌نمایش).

### تست‌ها
- شمارش زندهٔ \`svg.gx-ico\`: صفحهٔ اصلی ۲۹، کاتالوگ ۲۰، صفحهٔ ۲۲ و ۲۳ هر یک ۲۹؛ هیچ آیکون صفرابعاد. \`[data-gx="terms"]\` با ۶ \`.gx-step\` و ۶ آیکون در صفحه‌های موردنظر حاضر است. صفر سرریز افقی.
- صحت توکن: ۳۸۴/۳۸۴ فایل دقیقاً یک \`growth.css?v=…\` و یک \`site-extra.js?v=…\` دارند؛ صفر ارجاع ناقص.
- \`node --check preview-21/site-extra.js\` سبز؛ سرور محلی نسخهٔ \`v=21-6\` را سرو می‌کند.

### rollback
پیش‌نمایش ۱۹ پایه و سالم است. برای برگرداندن این دور: حذف بخش \`[data-gx="terms"]\` و نمونه‌کار لوله از \`site-extra.js\`/\`growth.css\` (یا حذف کامل تگ site-extra.js)، بعد bump توکن. برای برگرداندن تم‌ها همان روش قبل: حذف تگ‌های theme-*.css/anim-*.js/boot. هیچ فایل یا تصویر اصلی حذف نشده است.
`;
{
  const cur = readFileSync(handoffPath, "utf8");
  if (!cur.includes(HANDOFF2_MARK)) {
    writeFileSync(handoffPath, cur.replace(/\s*$/, "") + "\n" + handoff2);
    console.log("AI-HANDOFF.md: round-2 section appended");
  }
}

const PUB2_MARK = "### انتشار دور دوم پیش‌نمایش ۲۱/۲۲/۲۳";
const pub2 = `
### انتشار دور دوم پیش‌نمایش ۲۱/۲۲/۲۳

commit \`edbdf34\` روی \`main\` پوش شد. بازبینی زندهٔ صفحات عمومی (صفحهٔ اصلی هر سه پیش‌نمایش و گزارش ۱۹): توکن \`site-extra.js?v=21-6\` و \`growth.css?v=21-6\` فعال، ۳۷ آیکون \`svg.gx-ico\`، بخش \`[data-gx="terms"]\` با ۶ گام، نمونه‌کار «برش لوله و مقاطع»، صفر سرریز افقی. تم ۲۲: accent ‎#4b3cff و پس‌زمینهٔ روشن. تم ۲۳: accent ‎#ff3d81، \`--bg:#05070f\`، گرادیان تیره و canvas \`#a23-beams\`. صفحهٔ اصلی Preview 19 بدون تغییر و manager-report.html سکشن به‌روز را نشان می‌دهد.

باقی‌مانده: یک img با src خالی در app.js پایه (از قبل، بی‌ضرر) و بازبینی تصویری پیکسل‌به‌پیکسل (screenshot) تم‌ها که در این نشست امکان‌پذیر نبود؛ تأیید انجام‌شده در سطح DOM استایل/ساختار و توکن‌های انتشار است.
`;
{
  const cur2 = readFileSync(handoffPath, "utf8");
  if (!cur2.includes(PUB2_MARK)) {
    writeFileSync(handoffPath, cur2.replace(/\s*$/, "") + "\n" + pub2);
    console.log("AI-HANDOFF.md: round-2 publication note appended");
  }
}
