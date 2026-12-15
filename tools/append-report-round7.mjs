// Record the round-7 work (complete, grouped technical glossary) in Preview 19's
// report page and handoff log. Idempotent.
// Usage: node tools/append-report-round7.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round7-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 7) — واژه‌نامهٔ فنی کامل و دسته‌بندی‌شده";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 7 &middot; 2026-12-16</div><h2>دور هفتم — تکمیل واژه‌نامهٔ فنی (دسته‌بندی‌شده)</h2></div><p class="section-intro">واژه‌نامهٔ فنی از ۱۲ اصطلاح به <b>۹۹ اصطلاح در ۷ دسته</b> گسترش یافت. پیش‌نمایش‌های ۲۱ تا ۲۴ یکسان به‌روز شدند و Preview 19 دست‌نخورده است (جز همین گزارش و <code>AI-HANDOFF.md</code>).</p></div>

    <div class="panel"><h3>۱) چه چیزی تغییر کرد</h3>
      <p>تابع <code>glossary()</code> در <code>site-extra.js</code> بازنویسی شد تا از <code>GLOSSARY_GROUPS</code> (به‌جای <code>GLOSSARY</code> تخت) تغذیه کند. هر دسته یک تیتر دارد و اصطلاح‌ها در همان کارت‌های قبلی نمایش داده می‌شوند. هفت دسته:</p>
      <ul>
        <li><b>منبع، توان و پالس</b> — سورس فایبر/CO₂/Nd:YAG/دیود، MOPA، CW، پهنای پالس، فرکانس تکرار، انرژی پالس، توان اوج، فلونس، چگالی توان، بازده، عمر سورس&hellip;</li>
        <li><b>اپتیک و پرتو</b> — طول موج، فاصلهٔ کانونی، قطر لکه، کولیماتور، لنز F-Theta، M²، شعاع رایلی، گالوو، فیلتر پرتو، اتوفوکوس، شیشهٔ محافظ.</li>
        <li><b>برش</b> — کرف، عرض شیار، گاز کمکی، برش اکسیژن/نیتروژن، پیرسینگ، برش سریع/کیفی، کونیسیتی، HAZ، تودرتویی، تلرانس و فلزات رایج.</li>
        <li><b>جوش لیزری</b> — رسانشی، کلیدحفره، نفوذ، گاز محافظ، پلاسما، تخلخل، ترک گرم، درز لب‌به‌لب/فیلت، جوش نقطه‌ای، بریزینگ، کلدینگ.</li>
        <li><b>حکاکی و مارکینگ</b> — مارکینگ/حکاکی، آنیلینگ، ابلینگ، حکاکی رنگی، دات‌پین، عمق، کنتراست، سرعت خطی، هم‌پوشانی، هچینگ.</li>
        <li><b>تمیزکاری لیزری</b> — تمیزکاری لیزر، ابلاسیون، آستانهٔ ابلاسیون، گزینش‌پذیری، لایهٔ آلاینده، LSP، مدیریت پسماند.</li>
        <li><b>مکانیک، کنترل و ایمنی</b> — هد، فاصلهٔ کاری، نازل، چیلر، خنک‌کاری آبی، دیونیزه، شاسی، گانتری، سروو، انکودر، کنترلر، دقت/تکرارپذیری، اینترلاک، کلاس لیزر، OD، E-Stop، دیتاشیت، استعلام، پیش‌فاکتور، راه‌اندازی.</li>
      </ul>
      <p class="pill-row"><span class="pill">۱۲ &rarr; ۹۹ اصطلاح</span><span class="pill">۷ دسته</span><span class="pill">۲۰۴ فایل HTML با توکن جدید</span></p>
    </div>

    <div class="panel"><h3>۲) اصلاح جانبی (باگ ظرفیتِ انیمیشن ظاهر شدن)</h3>
      <p>انیمیشن ظاهر شدن بخش‌ها با <code>IntersectionObserver</code> و <code>threshold: 0.06</code> کار می‌کرد؛ یعنی باید ۶٪ از سطح هر بخش دیده می‌شد. برای بخشی <b>بلندتر از صفحه</b> (مثل واژه‌نامه روی موبایل که ارتفاعش تقریباً سه‌برابر شد) این آستانه روی گوشی‌های کوچک هرگز برآورده نمی‌شد و بخش نامرئی می‌ماند. آستانه به <code>0</code> تغییر کرد تا هر بخش به‌محض ورود به کادر دیده شود. این تغییر برای همهٔ بخش‌های <code>gx</code> است و رفتار بصری سایر کارت‌ها را تغییر محسوسی نمی‌دهد.</p>
    </div>

    <div class="panel"><h3>۳) فایل‌ها و توکن کش</h3>
      <p><code>site-extra.js</code> و <code>growth.css</code> در چهار پیش‌نمایش ۲۱/۲۲/۲۳/۲۴ بایت‌به‌بایت یکسان‌اند. برای اینکه بازدیدکنندهٔ برگشتی نسخهٔ قدیمی را نبیند، توکن <code>?v=21-13</code> روی <code>site-extra.js</code> و <code>growth.css</code> به <code>?v=21-14</code> در هر ۵۱۲ فایل HTML چهار پیش‌نمایش به‌روزرسانی شد.</p>
    </div>

    <div class="panel"><h3>۴) راستی‌آزمایی (QA)</h3>
      <p><code>qa-layout</code> روی ۶ صفحه &times; ۳ عرض (۱۸ ترکیب): <b>صفر سرریز، صفر تصویر شکسته، صفر تیتر بریده، صفر خطای JS</b>. ستون‌بندی واژه‌نامه تأیید شد (۳ ستون در دسکتاپ، ۲ ستون در تبلت، ۱ ستون در موبایل) و تیترهای دسته رنگ و اندازهٔ درست دارند. <code>qa-seo</code> روی ۴ صفحه: پاک.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/atlas.html">اطلس فنی ۲۳</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/index.html">صفحهٔ اصلی ۲۳</a></div>
    </div>

    <div class="panel"><h3>۵) راه بازگشت (Rollback)</h3>
      <p>در <code>site-extra.js</code> آرایهٔ <code>GLOSSARY_GROUPS</code> را با نسخهٔ تختِ قبلی <code>GLOSSARY</code> جایگزین و رندرر <code>glossary()</code> را به حالت قبل برگردانید؛ سپس توکن <code>?v=21-14</code> را به <code>21-13</code> برگردانید. هیچ فایلی حذف نشد و Preview 19 دست‌نخورده ماند.</p>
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
    "- Request: \"قسمت واژه‌نامهٔ فنی ناقصه، کاملش کن\". The technical glossary on the atlas/articles/index routes had only 12 terms.",
    "- Change: `preview-{21,22,23,24}/site-extra.js` (kept byte-identical) — `glossary()` now renders `GLOSSARY_GROUPS`: **99 terms in 7 groups** (منبع/توان/پالس، اپتیک و پرتو، برش، جوش لیزری، حکاکی و مارکینگ، تمیزکاری لیزری، مکانیک/کنترل/ایمنی). Each group renders `<h3 class=\"gx-gloss-head\">` + the existing `<dl class=\"gx-gloss-list\">` card grid.",
    "- Side fix: the scroll-reveal `IntersectionObserver` used `threshold: 0.06`, which a section taller than the viewport (the expanded glossary on phones, ~11900px) can never satisfy → permanently invisible. Threshold changed to `0` with the same `rootMargin: \"0px 0px -8% 0px\"`, so tall sections reveal on entry. Affects all `.gx-section/.gx-card/.gx-doc/.gx-gloss-list > div` reveals; small cards behave the same.",
    "- CSS: `preview-{21,22,23,24}/growth.css` (byte-identical) gains `.gx-gloss-group` margin and `.gx-gloss-head` (flex, accent dot) styling.",
    "- Cache: `site-extra.js?` and `growth.css?` token `21-13` → `21-14` across 512 HTML files in the four previews.",
    "- Verified: `qa-layout` 18 combos (6 pages x 3 widths) ALL CLEAN (0 overflow / 0 broken / 0 clipped / 0 JS errors); `qa-seo` 4 pages clean; CDP confirmed 7 groups / 99 terms, correct grid columns (3/2/1) and visible card content.",
    "- Rollback: restore the flat `GLOSSARY` array and the old `glossary()` renderer, then set the token back to `21-13`. No files deleted; preview-19 untouched.",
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

console.log("round-7 report appended");
