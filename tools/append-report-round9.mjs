// Record the round-9 work (rich-result JSON-LD schema for articles, catalog,
// films and atlas) in Preview 19's report page and handoff log. Idempotent.
// Usage: node tools/append-report-round9.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round9-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 9) — اسکیمای نتایج غنی (BlogPosting/ItemList/VideoObject/TechArticle)";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 9 &middot; 2026-12-16</div><h2>دور نهم — تکمیل دادهٔ ساخت‌یافته (Rich Results)</h2></div><p class="section-intro">سیستم SEO موجود (canonical، og:url، twitter:card) از قبل به‌صورت پویا کار می‌کرد؛ در این دور شکاف‌های دادهٔ ساخت‌یافته پر شد تا صفحات داخلی واجد شرایط نتایج غنی گوگل شوند. Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>). نکتهٔ مهم: صفحات پیش‌نمایش عمداً <code>noindex</code> می‌مانند و در زمان انتشار واقعی باید تصمیم <code>index</code> + sitemap/robots گرفته شود.</p></div>

    <div class="panel"><h3>۱) چه چیزی اضافه شد</h3>
      <ul>
        <li><b>BlogPosting</b> برای مقالات (<code>article.html?id=…</code>): headline، description، articleBody، نویسنده/ناشر.</li>
        <li><b>ItemList</b> برای کاتالوگ (<code>products.html</code> و <code>?cat=…</code>): فهرست شماره‌دار محصولات با URL تمیز <code>products/CODE.html</code>.</li>
        <li><b>VideoObject</b> برای صفحهٔ فیلم‌ها (<code>films.html</code>/<code>media.html</code>): up to ۱۲ ویدیو با contentUrl و ناشر.</li>
        <li><b>TechArticle</b> برای اطلس فنی (<code>atlas.html</code>): موضوع‌ها و ناشر.</li>
      </ul>
      <p>وجود قبلی: Organization/LocalBusiness، WebSite+SearchAction، BreadcrumbList، FAQPage، Product+Offer. هیچ‌کدام حذف نشد.</p>
    </div>

    <div class="panel"><h3>۲) فایل‌ها و توکن کش</h3>
      <p>افزودن <code>articleGraph/catalogGraph/videoGraph/techArticleGraph</code> در <code>site-extra.js</code> و اتصالشان در <code>enhance()</code> (چهار پیش‌نمایش همسان). توکن <code>?v=21-16</code> → <code>?v=21-17</code> در ۵۱۲ فایل HTML. <code>growth.css</code> بدون تغییر.</p>
    </div>

    <div class="panel"><h3>۳) راستی‌آزمایی (QA)</h3>
      <p>تست CDP روی <code>@graph</code>: کاتالوگ → <b>ItemList</b>؛ مقاله → <b>BlogPosting</b>؛ فیلم‌ها → <b>۹ VideoObject</b>؛ اطلس → <b>TechArticle</b>. <code>qa-layout</code> روی ۴ صفحه × ۳ عرض: ALL CLEAN (۰ سرریز، ۰ تصویر شکسته، ۰ خطای JS).</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/products.html?cat=cutting">کاتالوگ ۲۳</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/films.html">فیلم‌ها ۲۳</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/atlas.html">اطلس ۲۳</a></div>
    </div>

    <div class="panel"><h3>۴) کارهای باقی‌مانده برای زمان انتشار</h3>
      <p>حذف <code>noindex</code>، افزودن <code>robots.txt</code> و <code>sitemap.xml</code>، و بررسی <code>hreflang</code> فقط زمانی که نسخه‌های زبانی مسیر جداگانه داشته باشند (امروز ترجمه سمت‌کلاینت است، پس hreflang فعلاً درست نیست). این موارد عمداً انجام نشده‌اند چون نیاز به تأیید صریح کاربر دارند.</p>
    </div>

    <div class="panel"><h3>۵) راه بازگشت (Rollback)</h3>
      <p>چهار تابع اسکیما و فراخوانی‌هایشان در <code>enhance()</code> را حذف کنید و توکن <code>?v=21-17</code> را به <code>21-16</code> برگردانید. هیچ فایلی حذف نشده و Preview 19 دست‌نخورده مانده است.</p>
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
    "- Request: «به ترتیب شروع کن انجام بده» — Step 3 of the agreed roadmap (SEO readiness).",
    "- Note: the dynamic SEO already present (canonical incl. product.html?code -> products/CODE.html alias, og:url, og:image, twitter:card/title/description/image, Organization/WebSite/SearchAction/BreadcrumbList/FAQPage/Product+Offer) was left intact. Only the missing rich-result schema was added.",
    "- Change: `preview-{21,22,23,24}/site-extra.js` (byte-identical) adds `articleGraph()` (BlogPosting), `catalogGraph()` (ItemList of products, honouring `?cat=`), `videoGraph()` (up to 12 VideoObject from `SAHAND_DATA.videos`), `techArticleGraph()` (TechArticle). Wired in `enhance()` for catalog / article / atlas routes, plus a filename check for `films.html|media.html`.",
    "- Cache: `site-extra.js?` token `21-16` → `21-17` across 512 HTML files. `growth.css` unchanged.",
    "- Verified: CDP `@graph` inspection — catalog = ItemList, article = BlogPosting, films = 9 VideoObject, atlas = TechArticle. `qa-layout` ALL CLEAN (4 pages x 3 widths, 0 overflow / 0 broken / 0 clipped / 0 JS errors), no regression.",
    "- Deliberately NOT done (needs explicit launch sign-off): removing `noindex`, `robots.txt`, `sitemap.xml`, `hreflang` (translations are client-side only today, so hreflang targets would not exist).",
    "- Rollback: drop the four schema functions and their `enhance()` calls, set the token back to `21-16`. No files deleted; preview-19 untouched except this report + handoff.",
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

console.log("round-9 report appended");
