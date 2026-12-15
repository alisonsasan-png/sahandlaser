/* Preview 21 — content, SEO and conversion layer.
 * Loaded after app.js. Adds the sections competitors have (FAQ, buying guide,
 * standards, glossary, case studies, cost calculator, catalogue download)
 * plus structured data / canonical / social meta.
 * Remove this file's <script> tag to return the site to the Preview 19 baseline.
 */
(() => {
  // Detect which preview folder this copy runs in (preview-19/20/21/22/23/…) so the
  // same layer works in every cloned preview without hard-coded paths. Public URLs
  // always point at the GitHub Pages origin, even when previewed on localhost.
  const PREVIEW = (location.pathname.match(/\/preview-\d+\//) || ["/preview-21/"])[0].replace(/\//g, "");
  const PUBLIC_BASE = "https://alisonsasan-png.github.io/sahandlaser";
  const SITE = PUBLIC_BASE + "/" + PREVIEW;
  const PREVIEW_ROOT_RE = new RegExp("^.*\\/" + PREVIEW + "\\/");
  const TEL = "+983131320012";
  const TEL_FA = "۰۳۱-۳۱۳۲۰۰۱۲";
  const WHATSAPP = "https://wa.me/983131320012";
  const BRAND = "سهند لیزر";

  const cats = {
    cutting: { name: "برش لیزر فایبر", short: "برش فایبر" },
    welding: { name: "جوش لیزر", short: "جوش لیزر" },
    marking: { name: "حکاکی و مارکینگ", short: "حکاکی" },
    cleaning: { name: "تمیزکاری لیزری", short: "تمیزکاری" },
    source: { name: "سورس لیزر", short: "سورس" },
    head: { name: "هد و کنترلر", short: "هد و کنترلر" },
    parts: { name: "چیلر و قطعات", short: "چیلر و قطعات" },
    consumables: { name: "نازل و مواد مصرفی", short: "مواد مصرفی" },
  };

  // ---------------------------------------------------------------- content ---
  const GENERAL_FAQ = [
    ["چگونه بفهمم کدام فناوری لیزر برای کار من مناسب است؟", "از کاربرد شروع کنید، نه از مدل دستگاه. جنس قطعه، ضخامت، ابعاد، تیراژ و کیفیت مورد انتظار را مشخص کنید؛ سپس خانوادهٔ مناسب (برش، جوش، حکاکی یا تمیزکاری) انتخاب می‌شود. در صفحهٔ «راهنمای انتخاب» همین مسیر مرحله‌به‌مرحله پرسیده می‌شود."],
    ["توان سورس لیزر را بر چه اساسی انتخاب کنم؟", "توان را با «ضخامت قطعی مورد نیاز» و «سرعت تولید هدف» انتخاب کنید، نه با بزرگ‌ترین عدد موجود. توان بالاتر از نیاز، هزینهٔ خرید، برق و خنک‌کاری را بالا می‌برد. جدول راهنمای توان و ضخامت در همین صفحه فقط یک برآورد اولیه است."],
    ["تفاوت برش فایبر با برش پلاسما و CO2 چیست؟", "برش فایبر برای ورق فلزی دقت و سرعت بالاتری دارد و مصرف انرژی و نگهداری کمتری نسبت به CO2 دارد. پلاسما برای ضخامت‌های بالاتر و بودجهٔ محدودتر رایج است، اما کیفیت لبه و دقت پایین‌تری دارد."],
    ["هزینهٔ نگهداری دستگاه لیزر شامل چه اقلامی است؟", "لنز و شیشهٔ محافظ، نازل، فیلتر چیلر، آب دیونیزه، گاز کمکی (اکسیژن/نیتروژن) و بازرسی دوره‌ای اپتیک. مصرفی‌ها با کیفیت برش و شدت استفاده رابطهٔ مستقیم دارند."],
    ["گاز کمکی برش را چطور انتخاب کنم؟", "برای فولاد کربنی معمولاً اکسیژن (کم‌هزینه، لبهٔ اکسیدشده) و برای استیل و آلومینیوم نیتروژن (لبهٔ تمیز، هزینهٔ بالاتر) استفاده می‌شود. فشار و نوع نازل باید با ضخامت و توان تطبیق داده شود."],
    ["برای راه‌اندازی چه زیرساختی لازم است؟", "برق متناسب با توان دستگاه (تک‌فاز یا سه‌فاز)، اتصال زمین استاندارد، تهویه و فضای استقرار، آب و مدار خنک‌کاری و محل مناسب برای میز کار. جزئیات دقیق پس از انتخاب مدل نهایی تعیین می‌شود."],
    ["ثبت درخواست و استعلام چگونه انجام می‌شود؟", "مدل‌های مورد نظر را در «سبد استعلام» بگذارید و شرح کاربردتان را بنویسید. درخواست از طریق واتساپ، ایتا یا بله ارسال می‌شود و بررسی فنی بر همان اطلاعات انجام می‌گیرد."],
  ];

  const CATEGORY_FAQ = {
    cutting: [
      ["میز تعویضی (دومیز) برای چه کاربردهایی توصیه می‌شود؟", "وقتی زمان بارگذاری و تخلیهٔ ورق قابل توجه باشد، میز دوم زمان توقف دستگاه را کاهش می‌دهد. برای تولید پیوستهٔ ورق‌های تکراری بازده بیشتری دارد."],
      ["برش لوله و پروفیل با دستگاه ورق‌بر ممکن است؟", "نه؛ برای مقطع و لوله به سیستم چاک‌دار (روتاری) یا دستگاه اختصاصی لوله‌بر نیاز است. سهند لیزر مدل‌های لوله‌بر را در همین خانواده ارائه می‌کند."],
      ["دقت برش فایبر چقدر است؟", "دقت نهایی به ساختار دستگاه، سیستم حرکت، اپتیک، کالیبراسیون و کیفیت نگهداری بستگی دارد و به‌صورت عدد قطعی بدون بررسی مدل اعلام نمی‌شود."],
    ],
    welding: [
      ["جوش لیزر برای چه ضخامتی مناسب است؟", "برای اتصال‌های نازک تا متوسط و قطعاتی که تغییر شکل و ناحیهٔ متأثر حرارتی کم می‌خواهند بسیار مناسب است. ضخامت قابل اجرا به توان و هندسهٔ درز بستگی دارد."],
      ["آیا جوش لیزر جای جوش آرگون را می‌گیرد؟", "در بسیاری از کاربردهای نازک، بله؛ سرعت و ظرافت بالاتر است. برای ضخامت‌های بالا و شرایط خاص، جوش‌های سنتی همچنان کاربرد دارند."],
    ],
    marking: [
      ["حکاکی روی چه متریال‌هایی انجام می‌شود؟", "فلزات، برخی پلاستیک‌ها، سرامیک و بسیاری از پوشش‌های صنعتی. برای پلاستیک و رنگ باید پارامتر و نوع سورس با احتیاط انتخاب شود."],
      ["تفاوت MOPA با سورس استاندارد چیست؟", "سورس MOPA امکان کنترل پهنای پالس و ایجاد رنگ/کنتراست روی استیل و برخی مواد را می‌دهد؛ برای کارهای ظریف و رنگی مناسب‌تر است."],
    ],
    cleaning: [
      ["تمیزکاری لیزری برای چه آلودگی‌هایی کاربرد دارد؟", "زنگ، اکسید، رنگ، روغن، پوشش و جوش‌پاشی سطح. لایه‌برداری بدون سایش مکانیکی و بدون مواد شیمیایی انجام می‌شود."],
      ["آیا سطح زیرلایه آسیب می‌بیند؟", "در صورت تنظیم درست توان و پهنای پالس، آسیب حداقلی است؛ تنظیم نادرست می‌تواند سطح را تغییر دهد. تست روی نمونه توصیه می‌شود."],
    ],
    source: [
      ["هنگام تعویض سورس به چه نکاتی توجه کنم؟", "توان و طول موج، نوع اتصال فیبر، ابعاد و نیاز خنک‌کاری، سازگاری با هد و کنترلر فعلی و تنظیم مجدد پارامترها."],
    ],
    head: [
      ["از کجا بفهمم هد نیاز به تعویض دارد؟", "افت کیفیت برش، پراکندگی پرتو، آسیب لنز یا آلودگی داخلی اپتیک از نشانه‌های رایج است. بررسی با ابزار دقیق انجام می‌شود."],
    ],
    parts: [
      ["چیلر را چگونه انتخاب کنم؟", "ظرفیت سرمایش باید با توان سورس و شرایط محیطی نصب تطبیق داشته باشد. کم‌ظرفیتی چیلر باعث افت توان و هشدار دمایی می‌شود."],
    ],
    consumables: [
      ["هر چند وقت لنز و نازل تعویض می‌شود؟", "بازهٔ ثابت ندارد و به شدت کار، کیفیت گاز و نگهداری روزانه بستگی دارد. بازرسی دوره‌ای اپتیک بهترین معیار است."],
    ],
  };

  const PRICE_FACTORS = [
    ["توان سورس", "بالاترین اثر بر قیمت؛ باید با ضخامت و سرعت هدف تطبیق داده شود."],
    ["ابعاد میز کار", "هرچه ورق بزرگ‌تر، شاسی، ریل و سازهٔ سنگین‌تر و قیمت بالاتر."],
    ["نوع هد و اپتیک", "هدهای اتوفوکوس و ضدانعکاس برای کار با استیل، آلومینیوم و مس."],
    ["سیستم تعویض میز", "میز دوم اتوماتیک یا دستی برای کاهش زمان توقف."],
    ["ساختار حرکت", "کیفیت ریل، سروو/استپر و سیستم انتقال روی دقت و عمر اثر دارد."],
    ["برند سورس و چیلر", "سورس‌های شناخته‌شده با خدمات پس از فروش و قطعات پایدارتر."],
    ["تجهیزات جانبی", "کمپرسور، مخزن نیتروژن، میز کار و نرم‌افزار."],
  ];

  const POWER_TABLE = {
    head: ["توان سورس (kW)", "فولاد کربنی (میلی‌متر)", "استیل (میلی‌متر)", "آلومینیوم (میلی‌متر)"],
    rows: [
      ["۱", "تا ۶", "تا ۴", "تا ۳"],
      ["۱.۵", "تا ۸", "تا ۵", "تا ۴"],
      ["۲", "تا ۱۰", "تا ۶", "تا ۵"],
      ["۳", "تا ۱۲", "تا ۸", "تا ۶"],
      ["۶", "تا ۲۰", "تا ۱۲", "تا ۱۰"],
      ["۱۲", "تا ۳۰", "تا ۲۰", "تا ۱۶"],
    ],
    note: "این جدول فقط یک برآورد عمومی از بازار است. ضخامت قطعی به کیفیت ورق، گاز کمکی، سرعت و کیفیت برش مطلوب بستگی دارد و باید با بررسی فنی تأیید شود.",
  };

  const STANDARDS = [
    ["ایمنی لیزر", "طبقه‌بندی و مسائل حفاظت چشم، محفظه و علائم هشدار در کلاس‌های لیزر صنعتی."],
    ["کیفیت برش", "کنترل زاویه‌پرتی، پهنای شیار (kerf)، زبری لبه و اکسیداسیون سطح."],
    ["برق و ارت", "تأمین برق متناسب با توان، اتصال زمین و پایداری ولتاژ برای عملکرد پایدار."],
    ["خنک‌کاری و محیط", "تطبیق چیلر با شرایط دمایی کارگاه و تهویهٔ مناسب محل نصب."],
    ["مستندسازی", "دفترچهٔ راه‌اندازی، چک‌لیست نگهداری و آموزش اپراتور."],
  ];

  const CASE_STUDIES = [
    ["قطعات کشاورزی", "برش ورق ۲ تا ۶ میلی‌متر برای قطعات ادوات کشاورزی با تکرار تولید بالا.", "cutting"],
    ["سازه و آسانسور", "برش ورق و مقاطع سازه‌ای با نیاز به دقت ابعادی و سرعت بالا.", "cutting"],
    ["سرویس‌های فلزی و استیل", "جوش لیزر برای اتصال نازک با کمترین تغییر شکل و نیاز به پرداخت کمتر.", "welding"],
    ["پلاک و کد رهگیری", "حکاکی سریال، لوگو و QR روی قطعات صنعتی به‌صورت ماندگار.", "marking"],
    ["آماده‌سازی سطح", "تمیزکاری زنگ، رنگ و جوش‌پاشی روی سازه و مخازن بدون مواد شیمیایی.", "cleaning"],
    ["نگهداری خط تولید", "تأمین سورس، هد، چیلر و مواد مصرفی برای تداوم تولید کارگاه‌ها.", "parts"],
  ];

  const GLOSSARY = [
    ["کرف (Kerf)", "پهنای برش که با حرکت پرتو روی ورق ایجاد می‌شود."],
    ["فاصلهٔ کانونی", "فاصلهٔ لنز تا سطح قطعه که روی عرض شیار و کیفیت لبه اثر می‌گذارد."],
    ["MOPA", "سورس فایبر با قابلیت کنترل پهنای پالس برای حکاکی رنگی و ظریف."],
    ["کیو سوئیچ (Q-Switch)", "حالت پالسی رایج در حکاکی فایبر."],
    ["اتوفوکوس", "تنظیم خودکار فاصلهٔ کانونی هد متناسب با ضخامت."],
    ["دیونیزه", "آب بدون یون برای مدار خنک‌کاری، برای جلوگیری از رسوب و خوردگی."],
    ["نازل", "قطعهٔ مصرفی انتهای هد که جریان گاز کمکی را شکل می‌دهد."],
    ["شیشهٔ محافظ", "لایهٔ مصرفی محافظ لنز در برابر پاشش و دود."],
    ["فولاد کربنی", "ورق رایج ساختمانی که با اکسیژن برش داده می‌شود."],
    ["HAZ", "ناحیهٔ متأثر از حرارت در کنار خط جوش."],
    ["پهنای پالس", "زمان اعمال پالس در لیزر پالسی؛ تعیین‌کنندهٔ شدت و دقت."],
    ["دیتاشیت", "برگهٔ مشخصات فنی رسمی یک مدل."],
  ];

  const CATALOGUE_FILES = [
    ["کاتالوگ خانوادهٔ محصولات", "فهرست کامل خانواده‌ها، مدل‌ها و کاربردها.", "Sahand-Laser-Catalogue"],
    ["چک‌لیست انتخاب دستگاه برش", "اطلاعاتی که پیش از استعلام باید آماده کنید.", "Cutting-Selection-Checklist"],
    ["راهنمای نگهداری روزانه", "بازرسی اپتیک، گاز، خنک‌کاری و ایمنی.", "Daily-Maintenance-Guide"],
  ];

  // ------------------------------------------------------------- utilities ---
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const route = () => {
    const p = location.pathname;
    if (/\/products\/[^/]+\.html$/.test(p)) return "sku";
    if (/products\.html$/.test(p)) return "catalog";
    if (/product\.html$/.test(p)) return "product";
    if (/services\.html$/.test(p)) return "services";
    if (/service\.html$/.test(p)) return "service";
    if (/articles\.html$/.test(p)) return "articles";
    if (/article\.html$/.test(p)) return "article";
    if (/contact\.html$/.test(p)) return "contact";
    if (/about\.html$/.test(p)) return "about";
    if (/downloads\.html$/.test(p)) return "downloads";
    if (/applications?\.html$/.test(p) || /application\.html$/.test(p)) return "applications";
    if (/chooser\.html$/.test(p)) return "chooser";
    if (/compare\.html$/.test(p)) return "compare";
    if (/basket\.html$/.test(p)) return "basket";
    if (/index\.html$/.test(p) || p.endsWith("/")) return "index";
    return "other";
  };
  const currentCat = () => {
    const q = new URLSearchParams(location.search).get("cat");
    return cats[q] ? q : null;
  };
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  function heading(kicker, title, text) {
    return `<div class="gx-head"><span class="eyebrow">${esc(kicker)}</span><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
  }
  function faqBlock(items, title = "پرسش‌های پرتکرار") {
    if (!items?.length) return "";
    return `<section class="gx-section gx-faq" data-gx="faq"><div class="shell">${heading("FAQ / KNOWLEDGE", title, "پاسخ‌ها عمومی و فنی‌اند؛ برای اعداد دقیقِ مدل، استعلام بگیرید.")}<div class="gx-faq-list">${items
      .map(([q, a]) => `<details class="gx-faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)
      .join("")}</div></div></section>`;
  }

  const calculator = () => `
<section class="gx-section gx-tools" data-gx="calculator"><div class="shell">
  ${heading("CUTTING COST ESTIMATE", "برآورد سریع هزینهٔ برش", "یک تخمین اولیه برای مقایسهٔ گزینه‌ها؛ عدد نهایی پس از بررسی فنی اعلام می‌شود.")}
  <div class="gx-calc" role="group" aria-label="ماشین‌حساب برآورد برش">
    <div class="gx-calc-fields">
      <label>متریال برش<select id="gx-mat">
        <option value="carbon">فولاد کربنی</option><option value="stainless">استیل</option><option value="aluminum">آلومینیوم</option>
      </select></label>
      <label>ضخامت (میلی‌متر)<input id="gx-thk" type="number" min="0.5" max="40" step="0.5" value="3"></label>
      <label>طول برش هر قطعه (متر)<input id="gx-len" type="number" min="0.05" max="200" step="0.05" value="1.2"></label>
      <label>تعداد قطعه<input id="gx-qty" type="number" min="1" max="100000" step="1" value="100"></label>
    </div>
    <div class="gx-calc-out" aria-live="polite">
      <span>برآورد زمان برش</span><b id="gx-time">—</b>
      <span>برآورد نسبی هزینه</span><b id="gx-cost">—</b>
      <small id="gx-note">عوامل مؤثر: ضخامت، گاز کمکی، آماده‌سازی و کیفیت مورد انتظار.</small>
    </div>
  </div>
  <div class="gx-table-wrap">
    <table class="gx-table"><caption>راهنمای کلی توان سورس و حداکثر ضخامت</caption>
      <thead><tr>${POWER_TABLE.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${POWER_TABLE.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
    <p class="gx-note">${esc(POWER_TABLE.note)}</p>
  </div>
</div></section>`;

  const priceFactors = () => `
<section class="gx-section" data-gx="price"><div class="shell">
  ${heading("COST DRIVERS", "چه چیزی روی قیمت اثر می‌گذارد؟", "پیش از مقایسهٔ قیمت‌ها، این عوامل را کنار هم بگذارید.")}
  <div class="gx-grid gx-grid-2">${PRICE_FACTORS.map(([t, d]) => `<article class="gx-card"><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
</div></section>`;

  const standards = () => `
<section class="gx-section gx-standards" data-gx="standards"><div class="shell">
  ${heading("STANDARDS & REQUIREMENTS", "استانداردها و الزامات فنی", "مواردی که در انتخاب، نصب و بهره‌برداری یک سامانهٔ لیزر صنعتی بررسی می‌شود.")}
  <div class="gx-grid gx-grid-3">${STANDARDS.map(([t, d], i) => `<article class="gx-card"><span class="gx-num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
  <p class="gx-note">این فهرست، چارچوب بررسی فنی است و به‌معنای اعلام گواهی‌نامهٔ خاص برای هر مدل نیست؛ مدارک هر مدل جداگانه ارائه می‌شود.</p>
</div></section>`;

  const caseStudies = () => `
<section class="gx-section gx-cases" data-gx="cases"><div class="shell">
  ${heading("APPLICATIONS IN PRACTICE", "کاربردها در عمل", "نمونه‌های رایج از پروژه‌هایی که با همین خانوادهٔ تجهیزات اجرا می‌شوند.")}
  <div class="gx-grid gx-grid-3">${CASE_STUDIES.map(([t, d, c]) => `<article class="gx-case"><span class="gx-tag">${esc(cats[c]?.short || "")}</span><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="gx-link" href="products.html?cat=${esc(c)}">دیدن تجهیزات این کاربرد</a></article>`).join("")}</div>
</div></section>`;

  const glossary = () => `
<section class="gx-section gx-glossary" data-gx="glossary"><div class="shell">
  ${heading("TECHNICAL GLOSSARY", "واژه‌نامهٔ فنی لیزر", "اصطلاح‌هایی که در گفت‌وگوی فنی و مقایسهٔ مدل‌ها زیاد به کار می‌آیند.")}
  <dl class="gx-gloss-list">${GLOSSARY.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
</div></section>`;

  const downloads = () => `
<section class="gx-section gx-downloads" data-gx="downloads"><div class="shell">
  ${heading("DOCUMENTS", "کاتالوگ و مستندات", "برای بررسی دقیق‌تر، این اقلام را دریافت کنید.")}
  <div class="gx-grid gx-grid-3">${CATALOGUE_FILES.map(([t, d, file]) => `<a class="gx-doc" href="contact.html?doc=${esc(file)}"><b>${esc(t)}</b><span>${esc(d)}</span><em>درخواست دریافت</em></a>`).join("")}</div>
</div></section>`;

  const beforeOrder = () => `
<section class="gx-section gx-before" data-gx="prep"><div class="shell">
  ${heading("BEFORE YOU ORDER", "پیش از استعلام این‌ها را آماده کنید", "هرچه اطلاعات دقیق‌تر باشد، پاسخ فنی سریع‌تر و مطمئن‌تر است.")}
  <ul class="gx-checklist">
    <li>نمونه، عکس یا نقشهٔ قطعه</li><li>جنس و ضخامت مواد</li><li>ابعاد بزرگ‌ترین قطعه</li>
    <li>تیراژ و برنامهٔ تولید</li><li>کیفیت سطح و دقت مورد انتظار</li><li>فضا و برق موجود کارگاه</li>
  </ul>
</div></section>`;

  const trustRow = () => `
<section class="gx-trust" data-gx="trust"><div class="shell">
  <div><b>انتخاب بر پایهٔ کاربرد</b><span>از نیاز تولید به مدل می‌رسیم، نه برعکس.</span></div>
  <div><b>مستندات و آموزش</b><span>راه‌اندازی، آموزش اپراتور و چک‌لیست نگهداری.</span></div>
  <div><b>زنجیرهٔ تأمین قطعات</b><span>سورس، هد، چیلر و مواد مصرفی در یک مجموعه.</span></div>
  <div><b>پشتیبانی پس از فروش</b><span>پیگیری فنی و تأمین قطعات مصرفی.</span></div>
</div></section>`;

  // -------------------------------------------------------------- injection ---
  const injected = new Map();

  function findFooter(site) {
    return site.querySelector(".site-footer") || site.querySelector("footer");
  }

  function insert(site, key, html) {
    const host = document.createElement("div");
    host.dataset.gxHost = key;
    host.innerHTML = html;
    const footer = findFooter(site);
    if (footer) site.insertBefore(host, footer);
    else site.appendChild(host);
    injected.set(key, host);
  }

  function clearInjected() {
    for (const host of injected.values()) host.remove();
    injected.clear();
  }

  function stickyBar() {
    if (document.getElementById("gx-sticky")) return;
    const bar = document.createElement("div");
    bar.id = "gx-sticky";
    bar.className = "gx-sticky";
    bar.innerHTML = `<a href="tel:${TEL}">تماس: ${esc(TEL_FA)}</a><a href="${WHATSAPP}" target="_blank" rel="noopener">واتساپ</a><button type="button" data-gx-quote>درخواست مشاوره</button>`;
    document.body.appendChild(bar);
    bar.querySelector("[data-gx-quote]")?.addEventListener("click", () => {
      const trigger = document.querySelector("[data-quote]");
      if (trigger) trigger.click();
      else location.href = "contact.html";
    });
  }

  function addCalculatorHandlers(root) {
    const mat = root.querySelector("#gx-mat");
    if (!mat) return;
    const thk = root.querySelector("#gx-thk");
    const len = root.querySelector("#gx-len");
    const qty = root.querySelector("#gx-qty");
    const time = root.querySelector("#gx-time");
    const cost = root.querySelector("#gx-cost");
    // Rough cutting speed (mm/min per kW) and rate factors — guidance only.
    const SPEED = { carbon: 2600, stainless: 1800, aluminum: 1500 };
    const RATE = { carbon: 1, stainless: 1.35, aluminum: 1.5 };
    const fmt = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });
    const calc = () => {
      const mm = Math.max(0.5, Number(thk.value) || 0.5);
      const meters = Math.max(0.05, Number(len.value) || 0.05);
      const count = Math.max(1, Number(qty.value) || 1);
      const key = mat.value;
      const base = SPEED[key] || 2000;
      const speed = Math.max(120, base / Math.pow(mm, 0.85)); // mm per minute
      const minutes = (meters * 1000 * count) / speed;
      const relative = (meters * count * Math.pow(mm, 0.9) * (RATE[key] || 1)) / 10;
      time.textContent = minutes < 90 ? `${fmt.format(Math.round(minutes))} دقیقه` : `${fmt.format(Math.round((minutes / 60) * 10) / 10)} ساعت`;
      cost.textContent = `${fmt.format(Math.round(relative))} واحد نسبی`;
    };
    [mat, thk, len, qty].forEach((el) => el.addEventListener("input", calc));
    calc();
  }

  // ------------------------------------------------------------------- SEO ---
  const HEAD_ATTR = "data-gx-head";

  function absolute(path) {
    return SITE + "/" + String(path || "").replace(/^\.\//, "").replace(/^(\.\.\/)+/, "");
  }

  function seo() {
    const path = location.pathname.replace(PREVIEW_ROOT_RE, "");
    const title = document.title;
    const desc = document.head.querySelector('meta[name="description"]')?.getAttribute("content") || "";
    const ogImg = document.head.querySelector('meta[property="og:image"]')?.getAttribute("content") || `../preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg`;
    const ogImgAbs = /^https?:/.test(ogImg) ? ogImg : SITE + "/" + ogImg.replace(/^\.\.\/preview-19\//, "");
    const ogImage = ogImgAbs.split(PREVIEW).join("preview-19");

    const meta = [
      `<link rel="canonical" href="${absolute(path)}">`,
      `<meta property="og:site_name" content="${esc(BRAND)}">`,
      `<meta property="og:locale" content="fa_IR">`,
      `<meta property="og:url" content="${absolute(path)}">`,
      `<meta property="og:image" content="${esc(ogImage)}">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="1200">`,
      `<meta property="og:image:alt" content="${esc(BRAND)}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${esc(title)}">`,
      `<meta name="twitter:description" content="${esc(desc)}">`,
      `<meta name="twitter:image" content="${esc(ogImage)}">`,
    ].join("");
    const tpl = document.createElement("template");
    tpl.innerHTML = meta.trim();
    document.head.querySelectorAll(`[${HEAD_ATTR}="1"]`).forEach((n) => n.remove());
    [...tpl.content.children].forEach((n) => {
      n.setAttribute(HEAD_ATTR, "1");
      document.head.appendChild(n);
    });
  }

  function jsonLd(graph) {
    document.querySelectorAll('script[data-gx-ld="1"]').forEach((n) => n.remove());
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.dataset.gxLd = "1";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    document.head.appendChild(s);
  }

  function breadcrumb(items) {
    return {
      "@type": "BreadcrumbList",
      itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
    };
  }

  function baseGraph() {
    const path = location.pathname.replace(PREVIEW_ROOT_RE, "");
    return [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": SITE + "/#org",
        name: BRAND,
        url: SITE + "/",
        telephone: TEL,
        image: PUBLIC_BASE + "/preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg",
        address: { "@type": "PostalAddress", addressCountry: "IR", addressLocality: "اصفهان", streetAddress: "خیابان خیام، خیابان عطاءالملک، بلوک ۲۴، پلاک ۳۳" },
        areaServed: "IR",
      },
      {
        "@type": "WebSite",
        "@id": SITE + "/#website",
        url: SITE + "/",
        name: BRAND,
        inLanguage: "fa-IR",
        publisher: { "@id": SITE + "/#org" },
        potentialAction: { "@type": "SearchAction", target: SITE + "/products.html?q={search_term_string}", "query-input": "required name=search_term_string" },
      },
      breadcrumb([{ name: "خانه", path: "index.html" }, { name: document.title.split("|")[0].trim() || path, path }]),
    ];
  }

  function faqGraph(items) {
    return {
      "@type": "FAQPage",
      mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    };
  }

  function productGraph() {
    const code = new URLSearchParams(location.search).get("code") || (location.pathname.match(/\/products\/([^/]+)\.html$/) || [])[1];
    const name = document.querySelector(".detail-copy h1, .product-detail h1")?.textContent?.trim();
    if (!name) return null;
    const img = document.querySelector(".detail-image img, .detail-visual img")?.getAttribute("src");
    const specs = [...document.querySelectorAll(".spec-list > div")].map((row) => ({
      name: row.querySelector("dt")?.textContent?.trim(),
      value: row.querySelector("dd")?.textContent?.trim(),
    })).filter((s) => s.name && s.value);
    return {
      "@type": "Product",
      name,
      sku: code || undefined,
      brand: { "@type": "Brand", name: BRAND },
      category: document.querySelector(".detail-copy .eyebrow")?.textContent?.trim() || undefined,
      image: img ? (img.startsWith("http") ? img : SITE + "/" + img.replace(/^(\.\.\/)+/, "").replace(/^preview-19\//, "")) : undefined,
      description: document.querySelector(".detail-lead")?.textContent?.trim() || undefined,
      additionalProperty: specs.slice(0, 12).map((s) => ({ "@type": "PropertyValue", name: s.name, value: s.value })),
        offers: { "@type": "Offer", availability: "https://schema.org/InStock", priceCurrency: "IRR", url: SITE + "/" + location.pathname.replace(PREVIEW_ROOT_RE, ""), seller: { "@id": SITE + "/#org" } },
    };
  }

  function serviceGraph() {
    const name = document.querySelector("main h1, .service-hero h1, #site h1")?.textContent?.trim();
    if (!name) return null;
      return { "@type": "Service", name, serviceType: name, provider: { "@id": SITE + "/#org" }, areaServed: "IR", url: absolute(location.pathname.replace(PREVIEW_ROOT_RE, "")) };
  }

  // ----------------------------------------------------------------- flow ---
  function enhance() {
    const site = document.getElementById("site");
    if (!site || !site.children.length) return;
    clearInjected();
    const r = route();
    const cat = currentCat();
    seo();

    const graph = baseGraph();
    let faqItems = GENERAL_FAQ.slice(0, 5);

    if (r === "index") {
      insert(site, "trust", trustRow());
      insert(site, "cases", caseStudies());
      insert(site, "standards", standards());
      insert(site, "downloads", downloads());
      insert(site, "glossary", glossary());
      faqItems = GENERAL_FAQ;
    } else if (r === "catalog") {
      faqItems = [...(CATEGORY_FAQ[cat] || []), ...GENERAL_FAQ.slice(0, 4)];
      if (cat === "cutting" || !cat) {
        insert(site, "calculator", calculator());
        insert(site, "price", priceFactors());
      }
      insert(site, "cases", caseStudies());
    } else if (r === "product" || r === "sku") {
      faqItems = [...(CATEGORY_FAQ[cat] || []), ...GENERAL_FAQ.slice(0, 4)];
      insert(site, "prep", beforeOrder());
      const p = productGraph();
      if (p) graph.push(p);
    } else if (r === "services" || r === "service") {
      insert(site, "standards", standards());
      const s = serviceGraph();
      if (s) graph.push(s);
    } else if (r === "articles" || r === "article") {
      insert(site, "glossary", glossary());
    } else if (r === "downloads") {
      insert(site, "downloads", downloads());
      insert(site, "standards", standards());
    } else if (r === "about") {
      insert(site, "standards", standards());
      insert(site, "cases", caseStudies());
    } else if (r === "contact") {
      graph.push({ "@type": "ContactPage", name: "تماس با سهند لیزر", url: absolute(location.pathname.replace(PREVIEW_ROOT_RE, "")) });
    } else if (r === "applications" || r === "chooser" || r === "compare") {
      insert(site, "cases", caseStudies());
    } else {
      faqItems = null;
    }

    if (faqItems?.length) {
      insert(site, "faq", faqBlock(faqItems));
      graph.push(faqGraph(faqItems));
    }

    jsonLd(graph);
    stickyBar();
    addCalculatorHandlers(site);
    animate(site);
  }

  // -------------------------------------------------------------- animation ---
  function animate(site) {
    if (prefersReduced) {
      site.querySelectorAll(".gx-section, .gx-trust, .gx-case, .gx-card").forEach((el) => el.classList.add("gx-in"));
      return;
    }
    const targets = site.querySelectorAll(".gx-section, .gx-trust, .gx-case, .gx-card, .gx-doc, .gx-gloss-list > div");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("gx-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("gx-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    targets.forEach((el, i) => {
      el.style.setProperty("--gx-delay", `${Math.min(i % 6, 5) * 60}ms`);
      io.observe(el);
    });
  }

  // app.js re-renders #site on navigation; observe and re-apply.
  let scheduled = 0;
  const schedule = () => {
    clearTimeout(scheduled);
    scheduled = setTimeout(enhance, 60);
  };
  const boot = () => {
    const site = document.getElementById("site");
    if (!site) return false;
    enhance();
    new MutationObserver(schedule).observe(site, { childList: true });
    return true;
  };
  if (!boot()) {
    const t = setInterval(() => {
      if (boot()) clearInterval(t);
    }, 100);
    setTimeout(() => clearInterval(t), 15000);
  }
})();
