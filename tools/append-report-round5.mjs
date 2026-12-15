// Record the round-5 work (technical-reference layer, Preview 23 motion polish,
// four application animations, per-product category motion, home science spot)
// in Preview 19's report page and handoff log. Idempotent: re-running replaces
// the round-5 section and keeps a single handoff entry.
// Usage: node tools/append-report-round5.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-round5-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 5) — technical reference + Preview 23 motion";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 5 &middot; 2026-12-15</div><h2>دور پنجم — لایهٔ مرجع فنی + پرداخت حرکت Preview 23</h2></div><p class="section-intro">Preview 19 دست‌نخورده ماند (به‌جز همین صفحهٔ گزارش و <code>AI-HANDOFF.md</code>). کار روی لایهٔ مشترک محتوا و روی Preview 23 انجام شد.</p></div>

    <div class="panel"><h3>۱) سایت به‌عنوان «مرجع علمی لیزر» (لایهٔ مشترک <code>site-extra.js</code>)</h3>
      <p>یک مسیر تازهٔ <code>atlas</code> و صفحهٔ <code>atlas.html</code> به مرجع فنی تبدیل شد. در <code>site-extra.js</code> آرایهٔ <code>REF_DOCS</code> با <b>۱۰ سند فنی</b> ساخته شد: فیزیک پرتو، جذب مواد، جدول برش، جدول جوش، جدول حکاکی، جدول تمیزکاری، انتخاب گاز کمکی، مقایسهٔ فناوری‌ها (فایبر/CO₂/دیود/سبز-UV)، ایمنی و استاندارد، و واژه‌نامهٔ پارامترها. همه در قالب جدول‌های واقعی (<code>gx-ref-table</code>) به‌علاوهٔ <b>۶ فرمول</b> کلیدی (قطر لکه، شعاع ریلی، چگالی توان، انرژی پالس، فلوئنس، هم‌پوشانی) رندر می‌شوند.</p>
      <p><b>دیده‌شدن:</b> چون فقط لینک کافی نبود، یک بخش <b>علمِ پشت دستگاه</b> (<code>#gx-science</code>) به صفحهٔ اصلی اضافه شد که دو جدول واقعی (فیزیک پرتو + جذب مواد) و فرمول‌ها را مستقیماً نشان می‌دهد؛ به‌علاوهٔ کارت <code>reference-cta</code> و یک لینک ثابت «مرجع فنی لیزر» در فوتر همهٔ صفحات.</p>
    </div>

    <div class="panel"><h3>۲) زیرِ هدر: چهار کاربرد لیزر با انیمیشن (Preview 23)</h3>
      <p>تابع <code>appsStrip()</code> در <code>anim-23.js</code> یک بخش <code>#a23-apps</code> بلافاصله پس از هدر تزریق می‌کند با <b>چهار کاشی</b>: جوش، برش، حکاکی، تمیزکاری. هر کاشی یک صحنهٔ انیمیشنِ تماماً CSS دارد (<code>appArt(kind)</code>): درزِ جوش + جرقه، جاروی پرتو برش، نوشتنِ نقطه‌ماتریسی حکاکی، و پاک‌کنِ کشویی تمیزکاری. هر کاشی به <code>products.html?cat=…</code> لینک است.</p>
    </div>

    <div class="panel"><h3>۳) انیمیشن مرتبط با هر محصول در پس‌زمینه (Preview 23)</h3>
      <p>تابع <code>markCats(root)</code> از آدرس <code>product.html?code=…</code> کلاس <code>body.cat-&lt;cat&gt;</code> را می‌سازد و روی هر کارت محصول <code>data-a23-cat</code> و یک عنصر <code>.a23-catfx--&lt;cat&gt;</code> سوار می‌کند. نتیجه: در صفحهٔ هر محصول، یک پس‌زمینهٔ فرایندی بر اساس دسته‌اش (<code>product-detail::before</code>) و روی کارت‌های «همین خانواده» حرکت متناسب با فرایند همان دسته دیده می‌شود.</p>
    </div>

    <div class="panel"><h3>۴) نرم‌تر و دقیق‌تر شدن نور Preview 23</h3>
      <p>پرتو افقی (<code>body::after</code>) نازک‌تر شد (۰٫۹px)، هاله‌اش پهن‌تر و محوتر (<code>blur(.5px)</code> + دو <code>drop-shadow</code> نرم)، و پروفایل اپاسیتی‌اش ملایم‌تر شد (اوج ۰٫۷۶ به‌جای ۰٫۹۵). ذرات روی canvas (<code>#a23-beams</code>) از یک ضربهٔ سخت به <b>سه لایه</b> تغییر کردند: هالهٔ پهنِ خیلی کم‌رنگ، درخشش میانی، و هستهٔ باریکِ تیز — که حس «دقیق ولی نرم» می‌دهد. گام زمانی مستقل از نرخ فریم باقی ماند.</p>
      <p class="pill-row"><span class="pill">توکن دارایی 21-13</span><span class="pill">توکن تم 23</span><span class="pill">۳۰ ذره Canvas</span></p>
    </div>

    <div class="panel"><h3>۵) رفع ایراد دسترس‌پذیری (a11y)</h3>
      <p>تابع <code>fixNames()</code> به <code>enhance()</code> و به ناظر Mutation وصل شد: دکمه‌ها/لینک‌های بی‌متن که نقشه‌های SVG را داخل <code>&lt;object&gt;</code> نشان می‌دهند، از <code>data-alt</code> خود یک <code>aria-label</code> می‌گیرند. پیش از این ایراد <code>qa-seo</code> روی <code>product.html?code=WL-004</code> («۱ عنصرِ کلیک‌شدنی بدون نام») اکنون برطرف است.</p>
    </div>

    <div class="panel"><h3>۶) پرداخت حرکت‌ها + فیلتر کاربرد بر اساس دسته (اصلاح دور پنجم)</h3>
      <p><b>حسِ واقعی‌تر صحنه‌ها:</b> چهار صحنهٔ کاربرد بازنویسی شدند تا فرایند را ملموس کنند:
      <b>جوش</b> حالا یک «حوضچهٔ مذاب» درخشان زیر مشعل دارد که با پیشروی مشعل جابه‌جا می‌شود، درزِ جوش از سمت سرد به سمت گداخته (سفید-نارنجی) رشد می‌کند و جرقه‌ها از نوک مشعل به بیرون پرتاب می‌شوند؛
      <b>برش</b> نازل و پرتو پلاسما را روی ورق می‌برد، پاششِ مذاب به پایین می‌ریزد و پشت سرِ پرتو یک «برشِ» باریک با لبهٔ گداخته برجا می‌ماند؛
      <b>حکاکی</b> یک ماتریس نقطه‌ای ۸×۳ است که سرِ لیزرِ متحرک خانه‌به‌خانه آن را می‌نویسد و هر خانه پس از نوشتن، ردِ حکاکیِ کم‌رنگ نگه می‌دارد؛
      <b>تمیزکاری</b> یک جاروی روشنِ نوری است که آلودگی را از چپ به راست برمی‌دارد و ذرات گردوغبار از خطِ جارو به بالا بلند می‌شوند.</p>
      <p><b>فیلتر کاربرد:</b> پیش از این، زیرِ هدرِ <b>همهٔ</b> صفحات هر چهار کاشی کاربرد با هر چهار انیمیشن نمایش داده می‌شد. اکنون <code>activeCat()</code> دستهٔ صفحه را از <code>?cat=</code> یا <code>?code=</code> یا کلاس بدنه تشخیص می‌دهد و اگر صفحه مربوط به یکی از چهار کاربرد باشد، <b>فقط همان کاشی بزرگ‌تر</b> نمایش داده می‌شود. نتیجه: صفحهٔ برش فقط انیمیشن برش، جوش فقط جوش، حکاکی فقط حکاکی، تمیزکاری فقط تمیزکاری. دسته‌های دیگر (سورس/هد/قطعات) که کاربرد خاصی ندارند، همهٔ چهار کاشی را نشان می‌دهند.</p>
      <p class="pill-row"><span class="pill">توکن تم 23-5</span><span class="pill">۲۴ خانهٔ ماتریس حکاکی</span><span class="pill">۶ جرقهٔ جوش + ۴ پاشش برش</span></p>
    </div>

    <div class="panel"><h3>راستی‌آزمایی (QA)</h3>
      <p><code>qa-seo</code> روی Preview 23: <b>۱۲ صفحهٔ نمونه</b> پاک (شامل <code>WL-004</code> که قبلاً ایراد داشت). <code>qa-layout</code> روی ۷ صفحه × ۳ عرض = <b>۲۱ ترکیب</b>: صفر سرریز، صفر تصویر شکسته، صفر خطای JS. بررسی زنده در Chrome بی‌سر: <code>#a23-apps</code> با ۴ لینک دسته، <code>body.cat-cleaning</code> فعال، ۴ کارت با <code>.a23-catfx</code>، وجود ۱۰ بلوک مرجع در <code>atlas.html</code> و بخش <code>#gx-science</code> با ۲ جدول و ۶ فرمول در صفحهٔ اصلی.</p>
      <div class="evidence"><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/index.html">۲۳ عمومی</a><a href="https://alisonsasan-png.github.io/sahandlaser/preview-23/atlas.html">اطلس فنی ۲۳</a></div>
    </div>

    <div class="panel"><h3>نحوهٔ بازگشت به عقب (Rollback)</h3>
      <p>لایهٔ مشترک (<code>site-extra.js</code> و <code>growth.css</code>) در ۲۱/۲۲/۲۳/۲۴ بایت‌به‌بایت یکسان است. برای بازگرداندن مرجع فنی، فراخوانی‌های <code>insert(site,"science",…)</code>، <code>insert(site,"reference-cta",…)</code>، <code>insert(site,"reference",…)</code>، <code>addFooterReference()</code> و <code>fixNames(document)</code> را بردارید. برای بازگرداندن حرکت Preview 23، تابع‌های <code>appsStrip()</code> و <code>markCats()</code> و بلوک‌های CSS <code>.a23-app*</code>/<code>.a23-catfx*</code> را حذف و توکن <code>23</code> را به <code>23-3</code> برگردانید. هیچ فایلی حذف نشد.</p>
    </div>
  </section>
`;

const withId = (html) => html.replace(new RegExp('<section class="wrap section" id="' + SECTION_ID + '">[\\s\\S]*?</section>\\n?'), "");
let report = readFileSync(reportPath, "utf8");
report = withId(report).replace(/<\/body>/, section + "</body>");
writeFileSync(reportPath, report);

if (existsSync(handoffPath)) {
  let handoff = readFileSync(handoffPath, "utf8");
  const entry = [
    "",
    HANDOFF_MARK,
    "",
    "- Technical reference layer: `preview-21/site-extra.js` (copied byte-identical into 22/23/24) gains `REF_DOCS` (10 blocks) + `refTable`/`refBlock`/`laserReference()` on the new `atlas` route, `referenceCta()` on home, `homeScience()` (home `#gx-science`, 2 tables + 6 formulas), and `addFooterReference()` (visible `مرجع فنی لیزر` link in the footer of every page).",
    "- Preview 23 motion: `appsStrip()` inserts `#a23-apps` right after the header with four animated application tiles (welding/cutting/marking/cleaning); `markCats()` adds `body.cat-<cat>` + `.a23-catfx--<cat>` per card + `product-detail::before` process backdrop. Beam softened: 0.9px travelling beam with wider fainter halo (opacity peak 0.76), and the `#a23-beams` canvas now draws three passes (wide halo / mid glow / thin core) for a precise-but-soft look.",
    "- a11y fix: `fixNames()` wired into `enhance()` and the MutationObserver — anonymous buttons/links wrapping SVG `<object>` drawings now get `aria-label` from `data-alt`. Resolves the `qa-seo` issue on `product.html?code=WL-004`.",
    "- Tokens: shared asset token bumped to `21-13` (preview-21/22/23/24); Preview 23 theme token `23-3` → `23-4`.",
    "- Motion polish + category filter: the four application scenes were rebuilt to feel like the real process (welding: molten pool + cooling gradient seam + flying sparks; cutting: nozzle + plasma beam + falling spatter + glowing kerf; marking: 8x3 dot matrix written cell-by-cell by a travelling head that keeps an engraved tint; cleaning: bright sweep lifting grime with rising dust puffs). `activeCat()` reads the page category from `?cat=` / `?code=` / body class and `appsStrip()` now shows ONLY the matching application tile (larger) on that category's pages, and all four elsewhere. Theme token `23-4` → `23-5`.",
    "- Verified: `qa-seo` 12 preview-23 pages clean; `qa-layout` 21 combos clean (0 overflow, 0 broken, 0 JS errors); live CDP confirmed `#a23-apps` (4 cat links), `body.cat-cleaning`, 4 `.a23-catfx` cards, atlas with 10 ref blocks, home `#gx-science` with 2 tables + 6 formulas.",
    "- Verified (round-5 polish): live CDP confirmed the app strip shows exactly 1 tile on cat=cutting/welding/marking/cleaning and on product detail pages (ML-001 → mark), and 4 tiles on index + non-application categories (cat=source). Scene child counts confirmed (weld 6 sparks, cut 4 spatter, mark 24 cells + head, clean 4 puffs). `qa-seo` 6 pages + `qa-layout` 12 combos clean.",
    "- Rollback: remove the `REF_DOCS`/`laserReference()`/`referenceCta()`/`homeScience()`/`addFooterReference()`/`fixNames()` wiring, or strip `appsStrip()`/`markCats()` + `.a23-app*`/`.a23-catfx*` CSS and set the theme token back to `23-3`. No files were deleted; Preview 19 untouched except this report + `AI-HANDOFF.md`.",
    "- Still open: owner visual review of the home science block and the four app tiles; whether to surface the full `atlas.html` reference in the main navigation (nav is generated by `app.js`)."
  ].join("\n");
  const start = handoff.indexOf(HANDOFF_MARK);
  if (start !== -1) {
    const next = handoff.indexOf("\n## ", start + HANDOFF_MARK.length);
    handoff = next === -1 ? handoff.slice(0, start) : handoff.slice(0, start) + handoff.slice(next + 1);
  }
  handoff = handoff.replace(/\s*$/, "\n") + entry + "\n";
  writeFileSync(handoffPath, handoff);
}
console.log("round-5 report + handoff written");
