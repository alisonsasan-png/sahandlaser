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
    ["برش لوله و مقاطع", "برش لوله، پروفیل و مقاطع فلزی با دستگاه لوله‌بر فایبر و پشتیبانی چرخان.", "cutting"],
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
    if (/atlas\.html$/.test(p)) return "atlas";
    if (/basket\.html$/.test(p)) return "basket";
    if (/index\.html$/.test(p) || p.endsWith("/")) return "index";
    return "other";
  };
  const currentCat = () => {
    const q = new URLSearchParams(location.search).get("cat");
    return cats[q] ? q : null;
  };
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // Inline stroke icons (currentColor) so the added sections read at a glance
  // without pulling an icon font or an external request.
  const ICONS = {
    target: `<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>`,
    shield: `<path d="M12 3l7 3v6c0 4.3-2.9 7.7-7 9-4.1-1.3-7-4.7-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>`,
    lifebuoy: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/><path d="M5.7 5.7l3.7 3.7M14.6 14.6l3.7 3.7M18.3 5.7l-3.7 3.7M9.4 14.6l-3.7 3.7"/>`,
    book: `<path d="M4 5.5A2.5 2.5 0 016.5 3H19v15H6.5A2.5 2.5 0 004 20.5V5.5z"/><path d="M19 18v3H6.5"/>`,
    truck: `<path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7z"/><circle cx="7" cy="18" r="1.7"/><circle cx="17.5" cy="18" r="1.7"/>`,
    cog: `<circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M4.9 7.5l1.9 1.1M17.2 15.4l1.9 1.1M4.9 16.5l1.9-1.1M17.2 8.6l1.9-1.1"/>`,
    phone: `<path d="M6 3h3l1.7 4-2 1.3a11 11 0 005 5L15 11.3 19 13v3a2 2 0 01-2 2A14 14 0 014 6a2 2 0 012-3z"/>`,
    message: `<path d="M21 11.5a8.4 8.4 0 01-12.6 7.3L4 20l1.3-4.2A8.4 8.4 0 1121 11.5z"/><path d="M8.5 11.5h7"/>`,
    file: `<path d="M6 3h7l5 5v13H6z"/><path d="M13 3v5h5"/>`,
    download: `<path d="M12 3v11"/><path d="M8 10l4 4 4-4"/><path d="M4 19h16"/>`,
    check: `<path d="M4 12.5l5 5L20 6.5"/>`,
    calculator: `<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01M8 15.5h.01M12 15.5h.01M16 15.5h.01"/>`,
    coins: `<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 10.4h5M9.5 13.6h5"/>`,
    layers: `<path d="M12 3l8 4.5-8 4.5-8-4.5z"/><path d="M4 12l8 4.5 8-4.5"/>`,
    gauge: `<path d="M4 18a8 8 0 1116 0"/><path d="M12 18l4.2-6"/>`,
    grid: `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/>`,
    lens: `<circle cx="12" cy="12" r="8"/><path d="M8 12h8M12 8v8"/>`,
    swap: `<path d="M4 8h13l-3-3M20 16H7l3 3"/>`,
    snowflake: `<path d="M12 3v18M4.4 7.6l15.2 8.8M19.6 7.6L4.4 16.4"/>`,
    bolt: `<path d="M13 2L5 13h5l-1 9 8-11h-5z"/>`,
    factory: `<path d="M3 20V10l5 3V10l5 3V10l5 3v7z"/><path d="M3 20h18"/>`,
    flame: `<path d="M12 3c3 3.5 5 6 5 9a5 5 0 01-10 0c0-1.6.6-2.9 1.5-4.2C9.9 6 11 4.7 12 3z"/>`,
    sparkles: `<path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/><path d="M18.5 15.6l.6 1.9 1.9.6-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6z"/>`,
    cut: `<circle cx="7" cy="18" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="M8.6 16.2L19 4M15.4 16.2L5 4"/>`,
    qr: `<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2.5v2.5H14zM18.5 18.5H20"/>`,
    ruler: `<path d="M3.5 14.5L14.5 3.5l6 6-11 11z"/><path d="M8 10l2 2M11 7l2 2M14 4l2 2"/>`,
  };
  const icon = (name, cls = "gx-ico") =>
    ICONS[name]
      ? `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`
      : "";

  const CASE_ICONS = { cutting: "cut", welding: "flame", marking: "qr", cleaning: "sparkles", parts: "cog" };
  const STANDARD_ICONS = ["shield", "target", "bolt", "snowflake", "file"];
  const PRICE_ICONS = ["gauge", "grid", "lens", "swap", "layers", "truck", "cog"];
  const PREP_STEPS = [
    ["file", "نمونه، عکس یا نقشهٔ قطعه"],
    ["layers", "جنس و ضخامت مواد"],
    ["ruler", "ابعاد بزرگ‌ترین قطعه"],
    ["factory", "تیراژ و برنامهٔ تولید"],
    ["target", "کیفیت سطح و دقت مورد انتظار"],
    ["bolt", "فضا و برق موجود کارگاه"],
  ];
  const TRUST_ITEMS = [
    ["target", "انتخاب بر پایهٔ کاربرد", "از نیاز تولید به مدل می‌رسیم، نه برعکس."],
    ["book", "مستندات و آموزش", "راه‌اندازی، آموزش اپراتور و چک‌لیست نگهداری."],
    ["truck", "زنجیرهٔ تأمین قطعات", "سورس، هد، چیلر و مواد مصرفی در یک مجموعه."],
    ["lifebuoy", "پشتیبانی پس از فروش", "پیگیری فنی و تأمین قطعات مصرفی."],
  ];
  // Market research (see tools/research/ANALYSIS.md) showed Iranian buyers look for
  // the buying process, delivery/installation, training and support commitments
  // before pricing, so this flow is described without inventing commercial terms.
  const PURCHASE_STEPS = [
    ["message", "استعلام و بررسی کاربرد", "کاربرد، متریال، ضخامت و ابعاد قطعه را می‌سنجیم و گزینه‌های مناسب را پیشنهاد می‌دهیم."],
    ["calculator", "انتخاب مدل و پیش‌فاکتور", "توان، ابعاد میز و تجهیزات جانبی نهایی می‌شود؛ شیوهٔ پرداخت و شرایط در پیش‌فاکتور و قرارداد تعیین می‌شود."],
    ["truck", "حمل، نصب و راه‌اندازی", "برنامهٔ ارسال، جانمایی، نصب و راه‌اندازی مطابق شرایط توافق‌شده انجام می‌شود."],
    ["book", "آموزش و تحویل مستندات", "آموزش اپراتور و تحویل دفترچهٔ راه‌اندازی و چک‌لیست نگهداری."],
    ["shield", "گارانتی و پشتیبانی", "بازهٔ گارانتی و دامنهٔ پشتیبانی هر دستگاه در قرارداد همان دستگاه مشخص می‌شود."],
    ["cog", "تأمین قطعات و مصرفی", "سورس، هد، لنز، نازل و چیلر از یک زنجیرهٔ تأمین برای تداوم تولید."],
  ];

  function heading(kicker, title, text, ico) {
    return `<div class="gx-head"><span class="eyebrow">${ico ? icon(ico, "gx-ico gx-ico-inline") : ""}${esc(kicker)}</span><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
  }
  function faqBlock(items, title = "پرسش‌های پرتکرار") {
    if (!items?.length) return "";
    return `<section class="gx-section gx-faq" data-gx="faq"><div class="shell">${heading("FAQ / KNOWLEDGE", title, "پاسخ‌ها عمومی و فنی‌اند؛ برای اعداد دقیقِ مدل، استعلام بگیرید.", "message")}<div class="gx-faq-list">${items
      .map(([q, a]) => `<details class="gx-faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)
      .join("")}</div></div></section>`;
  }

  const calculator = () => `
<section class="gx-section gx-tools" data-gx="calculator"><div class="shell">
  ${heading("CUTTING COST ESTIMATE", "برآورد سریع هزینهٔ برش", "یک تخمین اولیه برای مقایسهٔ گزینه‌ها؛ عدد نهایی پس از بررسی فنی اعلام می‌شود.", "calculator")}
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
  ${heading("COST DRIVERS", "چه چیزی روی قیمت اثر می‌گذارد؟", "پیش از مقایسهٔ قیمت‌ها، این عوامل را کنار هم بگذارید.", "coins")}
  <div class="gx-grid gx-grid-2">${PRICE_FACTORS.map(([t, d], i) => `<article class="gx-card">${icon(PRICE_ICONS[i] || "coins")}<h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
</div></section>`;

  const standards = () => `
<section class="gx-section gx-standards" data-gx="standards"><div class="shell">
  ${heading("STANDARDS & REQUIREMENTS", "استانداردها و الزامات فنی", "مواردی که در انتخاب، نصب و بهره‌برداری یک سامانهٔ لیزر صنعتی بررسی می‌شود.", "shield")}
  <div class="gx-grid gx-grid-3">${STANDARDS.map(([t, d], i) => `<article class="gx-card"><span class="gx-ico-row">${icon(STANDARD_ICONS[i] || "shield")}<span class="gx-num">${String(i + 1).padStart(2, "0")}</span></span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
  <p class="gx-note">این فهرست، چارچوب بررسی فنی است و به‌معنای اعلام گواهی‌نامهٔ خاص برای هر مدل نیست؛ مدارک هر مدل جداگانه ارائه می‌شود.</p>
</div></section>`;

  const caseStudies = () => `
<section class="gx-section gx-cases" data-gx="cases"><div class="shell">
  ${heading("APPLICATIONS IN PRACTICE", "کاربردها در عمل", "نمونه‌های رایج از پروژه‌هایی که با همین خانوادهٔ تجهیزات اجرا می‌شوند.", "factory")}
  <div class="gx-grid gx-grid-3">${CASE_STUDIES.map(([t, d, c]) => `<article class="gx-case"><span class="gx-ico-row">${icon(CASE_ICONS[c] || "factory")}<span class="gx-tag">${esc(cats[c]?.short || "")}</span></span><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="gx-link" href="products.html?cat=${esc(c)}">دیدن تجهیزات این کاربرد</a></article>`).join("")}</div>
</div></section>`;

  const glossary = () => `
<section class="gx-section gx-glossary" data-gx="glossary"><div class="shell">
  ${heading("TECHNICAL GLOSSARY", "واژه‌نامهٔ فنی لیزر", "اصطلاح‌هایی که در گفت‌وگوی فنی و مقایسهٔ مدل‌ها زیاد به کار می‌آیند.", "book")}
  <dl class="gx-gloss-list">${GLOSSARY.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
</div></section>`;

  const downloads = () => `
<section class="gx-section gx-downloads" data-gx="downloads"><div class="shell">
  ${heading("DOCUMENTS", "کاتالوگ و مستندات", "برای بررسی دقیق‌تر، این اقلام را دریافت کنید.", "download")}
  <div class="gx-grid gx-grid-3">${CATALOGUE_FILES.map(([t, d, file]) => `<a class="gx-doc" href="contact.html?doc=${esc(file)}">${icon("file")}<b>${esc(t)}</b><span>${esc(d)}</span><em>${icon("download", "gx-ico gx-ico-inline")}درخواست دریافت</em></a>`).join("")}</div>
</div></section>`;

  const beforeOrder = () => `
<section class="gx-section gx-before" data-gx="prep"><div class="shell">
  ${heading("BEFORE YOU ORDER", "پیش از استعلام این‌ها را آماده کنید", "هرچه اطلاعات دقیق‌تر باشد، پاسخ فنی سریع‌تر و مطمئن‌تر است.", "check")}
  <ul class="gx-checklist">
    ${PREP_STEPS.map(([ic, txt]) => `<li class="has-ico">${icon(ic)}<span>${esc(txt)}</span></li>`).join("")}
  </ul>
</div></section>`;

  const trustRow = () => `
<section class="gx-trust" data-gx="trust"><div class="shell">
  ${TRUST_ITEMS.map(([ic, t, d]) => `<div>${icon(ic)}<b>${esc(t)}</b><span>${esc(d)}</span></div>`).join("")}
</div></section>`;

  const buyingFlow = () => `
<section class="gx-section gx-terms" data-gx="terms"><div class="shell">
  ${heading("HOW BUYING WORKS", "فرایند خرید، تحویل و پشتیبانی", "مسیر روشن از استعلام تا بهره‌برداری؛ جزئیات تجاری در پیش‌فاکتور و قرارداد هر دستگاه مشخص می‌شود.", "swap")}
  <div class="gx-grid gx-grid-3">${PURCHASE_STEPS.map(([ic, t, d], i) => `<article class="gx-card gx-step"><span class="gx-ico-row">${icon(ic)}<span class="gx-num">${String(i + 1).padStart(2, "0")}</span></span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
  <p class="gx-note">هیچ شرایط مالی یا گارانتی‌ای در این صفحه تعیین نمی‌شود؛ مبنای هر سفارش، پیش‌فاکتور و قرارداد همان دستگاه است.</p>
</div></section>`;

  // -------------------------------------------------------- laser reference ---
  // Technical reference rendered on the Atlas page. Every figure is a typical
  // range taken from laser-processing literature and vendor handbooks: it orients
  // the reader and is never a setting recipe for one specific machine.
  const REF_INTRO =
    "هدف این بخش، قابل‌بررسی کردن ادعاهاست: فیزیک پرتو، جدول‌های راهنمای فرایند، انتخاب گاز، مقایسهٔ فناوری‌ها و الزامات ایمنی — همه در یک صفحه و بدون وابستگی به فروشنده.";

  const REF_DOCS = [
    {
      id: "gx-ref-physics",
      kicker: "01 · LASER PHYSICS",
      title: "فیزیک پرتو: طول موج، توان و چگالی توان",
      intro:
        "انتخاب دستگاه از فیزیک پرتو شروع می‌شود. طول موج تعیین می‌کند ماده چقدر نور را جذب کند، اپتیک تعیین می‌کند قطر لکه و عمق فوکوس چقدر باشد، و چگالی توان تعیین می‌کند فرایند «ذوب» یا «تبخیر» رخ دهد.",
      cols: ["کمیت", "بازهٔ معمول", "چرا مهم است"],
      rows: [
        ["طول موج فایبر", "۱۰۶۴ تا ۱۰۸۰ نانومتر", "طول موج رایج فیبر و Nd:YAG؛ انتقال با فیبر نوری و جذب مناسب در فلزات"],
        ["طول موج CO₂", "۱۰٫۶ میکرومتر", "جذب بالا در غیرفلزات؛ انتقال پرتو با آینه"],
        ["طول موج سبز / UV", "۵۳۲ و ۳۵۵ نانومتر", "برای مس، برنج، طلا، برد مدار و حکاکی بسیار ظریف"],
        ["چگالی توان برش", "۱۰⁶ تا ۱۰⁷ وات بر سانتی‌متر مربع", "ذوب فلز و دمش مذاب با گاز کمکی"],
        ["چگالی توان جوش رسانشی", "۱۰⁴ تا ۱۰⁵ وات بر سانتی‌متر مربع", "ذوب سطحی بدون تبخیر؛ درز کم‌عمق و تمیز"],
        ["چگالی توان جوش کلیدچاهی", "بالای ۱۰⁶ وات بر سانتی‌متر مربع", "ایجاد حفرهٔ بخار و نفوذ عمیق"],
        ["چگالی توان حکاکی", "۱۰⁵ تا ۱۰⁷ وات بر سانتی‌متر مربع", "با پالس کوتاه؛ تغییر رنگ یا بافت سطح"],
        ["چگالی توان تمیزکاری", "۱۰⁶ تا ۱۰⁸ وات بر سانتی‌متر مربع", "کندن لایهٔ آلودگی بدون آسیب به زیرلایه"],
      ],
      formulas: [
        ["قطر لکهٔ فوکوس", "d ≈ 4·λ·f·M² / (π·D)", "λ طول موج، f فاصلهٔ کانونی لنز، D قطر پرتو روی لنز، M² ضریب کیفیت پرتو"],
        ["شعاع ریلی (عمق فوکوس)", "z_R = π·w₀² / λ", "عمق فوکوس تقریباً ۲·z_R؛ w₀ شعاع لکه"],
        ["چگالی توان", "I = 4P / (π·d²)", "P توان متوسط، d قطر لکه"],
        ["انرژی پالس", "E = P̄ / f_r", "P̄ توان متوسط، f_r نرخ تکرار"],
        ["فلوئنس (چگالی انرژی)", "F = E / A", "انرژی بر واحد سطح؛ معیار اصلی حکاکی و تمیزکاری"],
        ["نسبت هم‌پوشانی", "O = (1 − v / (f_r·d)) × ۱۰۰٪", "v سرعت جابه‌جایی؛ کم بودن آن باعث خط‌خطی شدن مسیر می‌شود"],
      ],
      note:
        "نمونهٔ محاسبه: با λ=۱۰۶۴nm، لنز ۱۲۵mm، پرتو ۲۵mm و ‎M²≈۱٫۱ قطر لکه نزدیک ۷٫۵ میکرومتر می‌شود؛ با w₀=۱۲ میکرومتر عمق فوکوس حدود ۰٫۸ میلی‌متر است. لنز کوتاه‌تر لکهٔ ریزتر و عمق فوکوس کمتر می‌دهد؛ همین دو عدد، مرز بین «برش» و «جوش» است.",
    },
    {
      id: "gx-ref-absorption",
      kicker: "02 · ABSORPTION",
      title: "جذب نور در مواد؛ چرا فایبر و CO₂ فرق دارند",
      intro:
        "جذب، نسبت نور تبدیل‌شده به گرماست. این عدد با طول موج، جنس ماده، زبری سطح و دما تغییر می‌کند و تعیین‌کنندهٔ بازده واقعی فرایند است.",
      cols: ["ماده", "جذب در ۱۰۶۴ نانومتر (فایبر)", "جذب در ۱۰٫۶ میکرومتر (CO₂)", "نکته"],
      rows: [
        ["فولاد کربنی", "≈ ۳۰ تا ۳۵٪", "≈ ۸ تا ۱۲٪", "با اکسید شدن سطح، جذب بالا می‌رود"],
        ["استنلس استیل", "≈ ۳۵ تا ۴۰٪", "≈ ۱۰ تا ۱۵٪", "سطح صیقلی بازتاب بالایی دارد"],
        ["آلومینیوم", "≈ ۵ تا ۱۰٪", "≈ ۲ تا ۵٪", "در دمای بالا جذب به‌شکل محسوس زیاد می‌شود"],
        ["مس و برنج", "≈ ۵ تا ۱۰٪", "≈ ۱ تا ۳٪", "به طول موج سبز/فایبر پرقدرت نیاز دارد"],
        ["تیتانیوم", "≈ ۴۰ تا ۵۰٪", "≈ ۱۵٪", "به اکسیداسیون حساس است؛ گاز محافظ تعیین‌کننده است"],
        ["نیکل و سوپرآلیاژ", "≈ ۳۰٪", "≈ ۱۰٪", "در جوش، گاز محافظ و پیش‌گرم بررسی شود"],
      ],
      note:
        "این اعداد بازهٔ تقریبی‌اند و با زبری سطح، دما و زاویهٔ تابش تغییر می‌کنند. برای هر کار جدید، آزمون روی قطعهٔ واقعی جای محاسبه را نمی‌گیرد.",
    },
    {
      id: "gx-ref-cutting",
      kicker: "03 · CUTTING",
      title: "جدول راهنمای برش فایبر",
      intro:
        "برش، ذوب و دمش مذاب است. توان، گاز، فشار، فاصلهٔ نازل و سرعت با هم تنظیم می‌شوند؛ آن‌چه در ادامه می‌آید بازهٔ شروعی برای آزمون است.",
      cols: ["ماده", "ضخامت", "توان", "گاز", "سرعت راهنما"],
      rows: [
        ["فولاد کربنی", "۱ میلی‌متر", "۱ کیلووات", "O₂", "۶ تا ۸ متر بر دقیقه"],
        ["فولاد کربنی", "۳ میلی‌متر", "۳ کیلووات", "O₂", "۲٫۵ تا ۴ متر بر دقیقه"],
        ["فولاد کربنی", "۶ میلی‌متر", "۶ کیلووات", "O₂", "۲٫۵ تا ۳٫۵ متر بر دقیقه"],
        ["فولاد کربنی", "۱۲ میلی‌متر", "۱۲ کیلووات", "O₂", "۱٫۲ تا ۲ متر بر دقیقه"],
        ["فولاد کربنی", "۲۰ میلی‌متر", "۲۰ کیلووات", "O₂", "۰٫۶ تا ۱٫۲ متر بر دقیقه"],
        ["استنلس استیل", "۱ میلی‌متر", "۱ کیلووات", "N₂", "۸ تا ۱۲ متر بر دقیقه"],
        ["استنلس استیل", "۳ میلی‌متر", "۳ کیلووات", "N₂", "۳ تا ۵ متر بر دقیقه"],
        ["استنلس استیل", "۶ میلی‌متر", "۶ کیلووات", "N₂", "۱٫۵ تا ۲٫۵ متر بر دقیقه"],
        ["آلومینیوم", "۲ میلی‌متر", "۳ کیلووات", "N₂ یا هوای فشرده", "۳ تا ۵ متر بر دقیقه"],
        ["آلومینیوم", "۶ میلی‌متر", "۸ کیلووات", "N₂", "۱٫۵ تا ۲٫۵ متر بر دقیقه"],
      ],
      list: [
        "زاویهٔ پرتی (taper) و پهنای شیار (kerf) به ضخامت، فوکوس و نوع گاز وابسته است؛ نمونهٔ اول را اندازه بگیرید.",
        "در ضخامت‌های بالا، آینه‌کاریِ لبه و «قوس» نشانهٔ فشار گاز یا فوکوس نامناسب است، نه کمبود توان.",
        "برای برش لبهٔ جوش‌پذیر، نیتروژن با فشار بالا انتخاب می‌شود؛ اکسیژن ارزان‌تر ولی لبهٔ اکسیدشده می‌دهد.",
      ],
    },
    {
      id: "gx-ref-welding",
      kicker: "04 · WELDING",
      title: "جدول راهنمای جوش لیزر",
      intro:
        "در جوش، هدف «اتصال ذوبی» است نه برش. گذر از حالت رسانشی به کلیدچاهی، مرز اصلی تنظیمات است.",
      cols: ["کمیت", "بازهٔ راهنما", "توضیح"],
      rows: [
        ["حالت رسانشی", "۱۰⁴ تا ۱۰⁵ وات بر سانتی‌متر مربع", "درز سطحی و تمیز؛ مناسب ورق نازک"],
        ["حالت کلیدچاهی", "بالای ۱۰⁶ وات بر سانتی‌متر مربع", "نفوذ عمیق؛ نسبت عمق به عرض می‌تواند به ۳ تا ۱۰ برسد"],
        ["قطر لکهٔ معمول", "۰٫۲ تا ۰٫۶ میلی‌متر", "کوچک​تر = چگالی توان بالا​تر"],
        ["نفوذ تقریبی (فولاد)", "≈ ۱ میلی‌متر بر کیلووات", "در سرعت متوسط و تمرکز مناسب"],
        ["سرعت جوش", "۰٫۳ تا ۶ متر بر دقیقه", "با ضخامت و توان تغییر می‌کند"],
        ["گاز محافظ", "۱۵ تا ۲۵ لیتر بر دقیقه", "آرگون یا نیتروژن؛ برای آلومینیوم ترکیب با هلیوم"],
        ["آماده‌سازی اتصال", "فاصلهٔ ۰ تا ۰٫۱ میلی‌متر", "تمیزی و فیت‌آپ یکنواخت، کلید پیوستگی درز است"],
      ],
      list: [
        "برای آلومینیوم و مس، توان بالاتر و هد لرزش‌گیر لازم است؛ بازتاب بالای سطح، اپتیک را تهدید می‌کند.",
        "در جوش ورق نازک، ثبت «سرعت × توان» روی نمونه، تکرارپذیری را از تنظیم ذهنی جدا می‌کند.",
      ],
    },
    {
      id: "gx-ref-marking",
      kicker: "05 · MARKING",
      title: "جدول راهنمای حکاکی و مارکینگ",
      intro: "در حکاکی، معیار «تغییر کنترل‌شدهٔ سطح» است؛ نه عمق و نه برش. پهنای پالس مهم‌تر از توان خالص است.",
      cols: ["کاربرد", "پارامتر کلیدی", "بازهٔ راهنما"],
      rows: [
        ["حکاکی سیاه روی استنلس (MOPA)", "پهنای پالس", "۱۰ تا ۲۰۰ نانوثانیه"],
        ["نشان‌گذاری رنگی", "فرکانس تکرار", "۲۰ تا ۱۰۰ کیلوهرتز"],
        ["حکاکی عمیق", "فرکانس پایین‌تر و پاس بیشتر", "۱۰ تا ۳۰ کیلوهرتز"],
        ["فاصلهٔ خطوط (hatch)", "پرکردن ناحیه", "۰٫۰۱ تا ۰٫۰۵ میلی‌متر"],
        ["سرعت نشان‌گذاری", "یکنواختی خط", "۳۰۰ تا ۳۰۰۰ میلی‌متر بر ثانیه"],
        ["میدان کاری", "لنز اسکنر", "۱۰۰ / ۱۶۰ / ۲۵۰ میلی‌متر", ],
      ],
      list: [
        "هرچه میدان لنز بزرگ‌تر باشد، لکهٔ فوکوس درشت‌تر و چگالی توان کمتر می‌شود؛ برای نوشته‌های ریز، میدان کوچک‌تر انتخاب کنید.",
        "برای پلاستیک و پوشش، پارامتر از «کمترین اثر قابل‌قبول» شروع می‌شود تا سطح نسوزد.",
      ],
    },
    {
      id: "gx-ref-cleaning",
      kicker: "06 · CLEANING",
      title: "جدول راهنمای تمیزکاری لیزر",
      intro: "تمیزکاری لیزر، کندن لایهٔ سطحی با تبخیر ناگهانی آلودگی است؛ هدف آن آسیب‌ندیدن فلز زیرین است.",
      cols: ["کمیت", "بازهٔ راهنما", "توضیح"],
      rows: [
        ["پهنای پالس", "۱۰ تا ۲۰۰ نانوثانیه", "پالس کوتاه‌تر، اثر حرارتی کمتر"],
        ["فلوئنس", "۰٫۵ تا ۱۰ ژول بر سانتی‌متر مربع", "بسته به جنس آلودگی"],
        ["نسبت هم‌پوشانی", "۵۰ تا ۸۰٪", "کمتر = باقی‌ماندن نوارهای تمیز‌نشده"],
        ["سرعت پاکسازی", "۰٫۵ تا ۵ متر مربع بر ساعت", "تابع لایه، توان و عرض پرتو"],
        ["دمش کمکی", "هوای فشرده", "دفع دود و ذرات کند‌شده"],
      ],
      list: [
        "پیش از تمیزکاری سطح، «لایهٔ هدف» را مشخص کنید: زنگ، رنگ، روغن یا اکسید؛ هر کدام فلوئنس متفاوتی می‌خواهد.",
        "روی ورق نازک، توان پایین و پاس‌های چندگانه، از تورفتگی و تاب برداشتن جلوگیری می‌کند.",
      ],
    },
    {
      id: "gx-ref-gas",
      kicker: "07 · ASSIST GAS",
      title: "انتخاب گاز کمکی",
      intro: "گاز کمکی، مذاب را بیرون می‌برد و در فولاد کربنی، انرژی گرمازای اضافه هم فراهم می‌کند.",
      cols: ["گاز", "کاربرد", "فشار معمول", "نتیجه"],
      rows: [
        ["اکسیژن (O₂)", "فولاد کربنی ضخیم", "۰٫۵ تا ۵ بار", "سرعت بالا، لبهٔ اکسیدشده"],
        ["نیتروژن (N₂)", "استنلس، آلومینیوم، لبهٔ جوش‌پذیر", "۱۰ تا ۲۰ بار", "لبهٔ بدون اکسید، هزینهٔ بالاتر"],
        ["هوای فشرده", "ورق نازک و کارهای غیرحساس", "۸ تا ۱۶ بار", "ارزان؛ کیفیت لبهٔ کمتر"],
        ["آرگون", "جوش و کارهای حساس", "۱۰ تا ۲۰ لیتر بر دقیقه", "محافظت بهتر، سرعت کمتر"],
      ],
      note: "هزینهٔ گاز و کیفیت لبه، دو سر یک ترازو هستند؛ تصمیم درست با نمونهٔ کار خودتان گرفته می‌شود.",
    },
    {
      id: "gx-ref-compare",
      kicker: "08 · TECHNOLOGY",
      title: "مقایسهٔ فناوری‌های لیزر صنعتی",
      intro: "هر فناوری برای بخشی از کارها ساخته شده؛ «بهترین» بدون تعریف کاربرد، معنی ندارد.",
      cols: ["فناوری", "طول موج", "نقطهٔ قوت", "محدودیت"],
      rows: [
        ["فایبر", "۱۰۶۴ تا ۱۰۸۰ نانومتر", "بازده بالا، نگهداری کم، انتقال با فیبر نوری", "جذب کمتر در مس و آلومینیوم نازک"],
        ["CO₂", "۱۰٫۶ میکرومتر", "غیرفلزات: چوب، آکریلیک، شیشه و پارچه", "بازده کمتر، مسیر نوری با آینه"],
        ["دیود", "۹۰۰ تا ۹۸۰ نانومتر", "قیمت و ابعاد کمتر، بازده بالا", "کیفیت پرتو پایین​تر؛ کاربرد محدود"],
        ["سبز / UV", "۵۳۲ و ۳۵۵ نانومتر", "مس، طلا، برد مدار و حکاکی ظریف", "هزینهٔ خرید و نگهداری بالاتر"],
      ],
    },
    {
      id: "gx-ref-safety",
      kicker: "09 · SAFETY & STANDARDS",
      title: "ایمنی و استانداردها",
      intro:
        "لیزر صنعتی روباز معمولاً در کلاس ۴ قرار می‌گیرد. ایمنی، بخشی از راه‌اندازی است، نه ضمیمهٔ آن.",
      cols: ["موضوع", "الزام/نکته"],
      rows: [
        ["طبقه‌بندی", "دستگاه‌های روباز فایبر معمولاً کلاس ۴ (IEC/EN 60825-1 و ANSI Z136.1)"],
        ["حفاظت چشم", "عینک مخصوص همان طول موج با چگالی نوری (OD) کافی؛ شیشهٔ معمولی جای آن را نمی‌گیرد"],
        ["محفظه و اینترلاک", "پوشش محافظ، کلید اینترلاک درِ کابین و محدودسازی دسترسی به ناحیهٔ پرتو"],
        ["پرتو بازتابی", "آینه، فلز صیقلی و سطوح طلا/مس را از مسیر پرتو دور کنید"],
        ["مکش دود", "استخراج دود و بخار در برش/حکاکی مواد پلیمری و پوشش‌دار ضروری است"],
        ["سازمان", "آموزش کاربر، تعیین مسئول ایمنی لیزر و ثبت بازرسی دوره‌ای"],
        ["زیرساخت", "برق و ارت استاندارد، خنک‌کاری پایدار و تهویهٔ محل نصب"],
      ],
      note:
        "این بخش خلاصهٔ عمومی است. ارزیابی ریسک نهایی باید با فرد صلاحیت‌دار و بر پایهٔ دفترچهٔ همان دستگاه انجام شود.",
    },
    {
      id: "gx-ref-terms",
      kicker: "10 · PARAMETERS",
      title: "واژه‌نامهٔ پارامترها",
      intro: "اصطلاح‌هایی که در گفت‌وگوی فنی با فروشنده و در تنظیم دستگاه بیشترین کاربرد را دارند.",
      terms: [
        ["فلوئنس", "انرژی پالس تقسیم بر سطح؛ با ژول بر سانتی‌متر مربع سنجیده می‌شود و مرز «حکاکی» و «تمیزکاری» را تعیین می‌کند."],
        ["عمق فوکوس (DOF)", "فاصله‌ای که لکه در آن تقریباً ریز می‌ماند؛ با لنز بلندتر زیاد می‌شود و برای برش ضخیم لازم است."],
        ["‎M²", "ضریب کیفیت پرتو؛ به ۱ نزدیک‌تر باشد، پرتو بهتر و لکه ریزتر می‌شود."],
        ["BPP", "حاصل‌ضرب پارامتر پرتو؛ معیار متمرکزشدن پرتو، خصوصاً وقتی لنز بلند لازم است."],
        ["نرخ تکرار", "تعداد پالس در ثانیه؛ در حکاکی و تمیزکاری تعیین‌کننده است."],
        ["چرخهٔ کاری", "نسبت زمان روشن بودن به کل زمان در دستگاه‌های پالسی."],
        ["هچ", "فاصلهٔ خطوط پُرکننده در حکاکی؛ کوچک‌تر = سطح یکنواخت‌تر و کندتر."],
        ["زاویهٔ پرتی", "اختلاف عرض شیار در بالا و پایین برش؛ از نشانه‌های کیفیت یک دستگاه است."],
      ],
    },
  ];

  function refTable(cols, rows) {
    if (!rows?.length) return "";
    const head = cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("");
    const body = rows
      .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join("")}</tr>`)
      .join("");
    return `<div class="gx-ref-table"><table class="gx-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }

  function refBlock(s) {
    const formulas = s.formulas?.length
      ? `<div class="gx-ref-formulas">${s.formulas
          .map(([n, e, note]) => `<div><b>${esc(n)}</b><code dir="ltr">${esc(e)}</code><span>${esc(note)}</span></div>`)
          .join("")}</div>`
      : "";
    const terms = s.terms?.length
      ? `<dl class="gx-gloss-list">${s.terms.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>`
      : "";
    const list = s.list?.length ? `<ul class="gx-ref-list">${s.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    return `<article class="gx-ref-block" id="${esc(s.id)}">
      <span class="eyebrow">${esc(s.kicker)}</span>
      <h3>${esc(s.title)}</h3>
      ${s.intro ? `<p class="gx-ref-intro">${esc(s.intro)}</p>` : ""}
      ${s.cols ? refTable(s.cols, s.rows) : ""}
      ${formulas}
      ${terms}
      ${list}
      ${s.note ? `<p class="gx-note">${esc(s.note)}</p>` : ""}
    </article>`;
  }

  const laserReference = () => `
<section class="gx-section gx-ref" data-gx="reference" id="gx-reference"><div class="shell">
  ${heading("TECHNICAL REFERENCE", "مرجع فنی لیزر سهند", REF_INTRO, "book")}
  <nav class="gx-ref-toc" aria-label="فهرست مرجع فنی">${REF_DOCS.map((s) => `<a href="#${esc(s.id)}">${esc(s.kicker.split("· ")[1] || s.title)}</a>`).join("")}</nav>
  ${REF_DOCS.map(refBlock).join("")}
  <p class="gx-note">این اعداد بازهٔ راهنما برای فهم و مقایسه‌اند؛ تنظیم نهایی هر دستگاه با آزمون روی قطعهٔ واقعی و دفترچهٔ همان مدل انجام می‌شود.</p>
</div></section>`;

  const referenceCta = () => `
<section class="gx-section gx-ref-cta" data-gx="reference-cta"><div class="shell">
  ${heading("OPEN TECHNICAL LIBRARY", "دانش فنی را پنهان نمی‌کنیم", "اعداد، فرمول‌ها و منطق کار را منتشر می‌کنیم تا بتوانید مستقل تصمیم بگیرید.", "book")}
  <div class="gx-ref-cta-grid">
    <a href="atlas.html#gx-ref-physics">${icon("target")}<b>فیزیک پرتو</b><span>طول موج، قطر لکه، عمق فوکوس و چگالی توان با فرمول‌های پایه</span></a>
    <a href="atlas.html#gx-ref-cutting">${icon("cut")}<b>جدول‌های فرایند</b><span>پارامترهای راهنمای برش، جوش، حکاکی و تمیزکاری</span></a>
    <a href="atlas.html#gx-ref-gas">${icon("layers")}<b>انتخاب گاز کمکی</b><span>اکسیژن، نیتروژن و هوای فشرده؛ کِی و چرا</span></a>
    <a href="atlas.html#gx-ref-compare">${icon("swap")}<b>مقایسهٔ فناوری‌ها</b><span>فایبر در برابر CO₂، دیود و سبز/UV</span></a>
    <a href="atlas.html#gx-ref-safety">${icon("shield")}<b>ایمنی و استاندارد</b><span>کلاس لیزر، حفاظت چشم، مکش دود و مسئول ایمنی</span></a>
  </div>
  <div class="button-row"><a class="button primary" href="atlas.html#gx-reference">${icon("book", "gx-ico gx-ico-inline")}ورود به مرجع فنی لیزر</a></div>
</div></section>`;

  // A condensed, honest "science spot" for the home page: real reference numbers
  // pulled from the same REF_DOCS source so there is a single source of truth.
  const homeScience = () => {
    const physics = REF_DOCS.find((d) => d.id === "gx-ref-physics");
    const absorption = REF_DOCS.find((d) => d.id === "gx-ref-absorption");
    return `
<section class="gx-section gx-ref gx-ref-home" data-gx="science" id="gx-science"><div class="shell">
  ${heading("WHY IT WORKS", "علمِ پشت دستگاه، نه شعار", "پیش از خرید، فیزیکِ فرایند را ببینید. چند عددِ کلیدی که کیفیت برش، جوش، حکاکی و تمیزکاری را تعیین می‌کند.", "target")}
  ${refBlock(physics)}
  ${refBlock(absorption)}
  <div class="button-row"><a class="button primary" href="atlas.html#gx-reference">${icon("book", "gx-ico gx-ico-inline")}مرجع کامل فنی لیزر</a></div>
</div></section>`;
  };

  // Adds a visible route to the technical reference from the footer, since the
  // navigation itself is generated by app.js and is not edited here.
  function addFooterReference() {
    const footer = document.querySelector(".site-footer") || document.querySelector("footer");
    if (!footer || footer.querySelector("[data-gx-ref-link]")) return;
    const link = document.createElement("a");
    link.href = "atlas.html#gx-reference";
    link.textContent = "مرجع فنی لیزر";
    link.setAttribute("data-gx-ref-link", "1");
    const atlas = footer.querySelector('a[href^="atlas.html"]');
    if (atlas) atlas.after(link);
    else {
      const col = footer.querySelector(".footer-grid > div:nth-child(2)") || footer.querySelector(".footer-grid > div");
      if (col) col.appendChild(link);
    }
  }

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
    bar.innerHTML = `<a href="tel:${TEL}">${icon("phone", "gx-ico gx-ico-inline")}تماس: ${esc(TEL_FA)}</a><a href="${WHATSAPP}" target="_blank" rel="noopener">${icon("message", "gx-ico gx-ico-inline")}واتساپ</a><button type="button" data-gx-quote>${icon("sparkles", "gx-ico gx-ico-inline")}درخواست مشاوره</button>`;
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
  const BRAND_IMAGE = PUBLIC_BASE + "/preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg";

  function absolute(path) {
    return SITE + "/" + String(path || "").replace(/^\.\//, "").replace(/^(\.\.\/)+/, "");
  }

  // Exactly one node per head key. If a node already holds an absolute social
  // image (e.g. the per-product image app.js writes) it wins and is left alone;
  // a relative preview-19 leftover is corrected in place instead of duplicated.
  function applyHead(entries) {
    for (const entry of entries) {
      const nodes = Array.from(document.head.querySelectorAll(entry.sel));
      let keep = null;
      if (nodes.length) {
        keep = entry.preferAbsolute
          ? nodes.find((n) => /^https?:\/\//i.test(n.getAttribute(entry.attr) || "")) || nodes[0]
          : nodes[0];
        const current = keep.getAttribute(entry.attr) || "";
        const locked = entry.preferAbsolute && /^https?:\/\//i.test(current);
        if (!locked && current !== entry.value) keep.setAttribute(entry.attr, entry.value);
      } else {
        const isLink = entry.sel.startsWith("link");
        keep = document.createElement(isLink ? "link" : "meta");
        const m = entry.sel.match(/\[(property|name|rel)="([^"]+)"\]/);
        if (m) keep.setAttribute(m[1] === "rel" ? "rel" : m[1], m[2]);
        keep.setAttribute(entry.attr, entry.value);
        document.head.appendChild(keep);
      }
      keep.setAttribute(HEAD_ATTR, "1");
      for (const n of nodes) if (n !== keep) n.remove();
    }
  }

  function headEntries() {
    const path = location.pathname.replace(PREVIEW_ROOT_RE, "");
    // Two duplication patterns exist in the template. The catalogue links to
    // product.html?code=XXX while an identical static twin lives at
    // products/XXX.html, so the pretty static URL is declared canonical.
    // media.html is a byte-for-byte twin of films.html and both are routed,
    // so they share one canonical instead of competing as two pages.
    const code = (new URLSearchParams(location.search).get("code") || "").trim();
    const CANONICAL_ALIAS = { "media.html": "films.html" };
    const canonicalPath =
      /^product\.html$/i.test(path) && /^[A-Za-z0-9_-]+$/.test(code)
        ? "products/" + code + ".html"
        : CANONICAL_ALIAS[String(path).toLowerCase()] || path;
    const url = absolute(canonicalPath);
    const desc = document.head.querySelector('meta[name="description"]')?.getAttribute("content") || "";
    const title = document.title;
    return [
      { sel: 'link[rel="canonical"]', attr: "href", value: url },
      { sel: 'meta[property="og:site_name"]', attr: "content", value: BRAND },
      { sel: 'meta[property="og:locale"]', attr: "content", value: "fa_IR" },
      { sel: 'meta[property="og:url"]', attr: "content", value: url },
      { sel: 'meta[property="og:image"]', attr: "content", value: BRAND_IMAGE, preferAbsolute: true },
      { sel: 'meta[property="og:image:width"]', attr: "content", value: "1200" },
      { sel: 'meta[property="og:image:height"]', attr: "content", value: "1200" },
      { sel: 'meta[property="og:image:alt"]', attr: "content", value: BRAND },
      { sel: 'meta[name="twitter:card"]', attr: "content", value: "summary_large_image" },
      { sel: 'meta[name="twitter:title"]', attr: "content", value: title },
      { sel: 'meta[name="twitter:description"]', attr: "content", value: desc },
      { sel: 'meta[name="twitter:image"]', attr: "content", value: BRAND_IMAGE, preferAbsolute: true },
    ];
  }

  function seo() {
    applyHead(headEntries());
  }

  function headNeedsFix() {
    const og = document.head.querySelector('meta[property="og:image"]')?.getAttribute("content") || "";
    if (!og || !/^https?:\/\//i.test(og)) return true;
    return [
      'link[rel="canonical"]',
      'meta[property="og:url"]',
      'meta[property="og:image"]',
      'meta[name="twitter:card"]',
      'meta[name="twitter:image"]',
    ].some((s) => document.head.querySelectorAll(s).length !== 1);
  }

  let headGuardStarted = false;
  function startHeadGuard() {
    if (headGuardStarted) return;
    headGuardStarted = true;
    let timer = 0;
    new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (headNeedsFix()) seo(); }, 150);
    }).observe(document.head, { childList: true, attributes: true, attributeFilter: ["content", "href"] });
  }

  // Messenger icons and the app.js template placeholder ship without alt.
  // A missing alt attribute is the actual a11y/SEO defect, so every image gets one.
  function fixAlts(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("img:not([alt])").forEach((img) => {
      const host = img.closest("[data-name]") || img.closest("a, li, figure");
      const label = (img.getAttribute("data-alt") || img.getAttribute("title") || (host && host.dataset ? host.dataset.name : "") || "").trim();
      img.setAttribute("alt", label);
    });
  }

  // Some technical drawings are SVG documents rendered through <object>, which
  // has no text or alt of its own; the surrounding zoom button then has no
  // accessible name. Its data-alt already carries the right label.
  function fixNames(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("button:not([aria-label]):not([aria-labelledby]), a:not([aria-label]):not([aria-labelledby])").forEach((el) => {
      if ((el.textContent || "").trim()) return;
      // An <img alt> already gives the control a name; an <object>/inline SVG does
      // not, so those still need an explicit aria-label on the control itself.
      if (el.querySelector("img[alt]:not([alt=''])")) return;
      const label = (el.getAttribute("data-alt") || el.getAttribute("title") || "").trim();
      if (label) el.setAttribute("aria-label", label);
    });
  }

  // The baseline markup repeats a heading inside the mega menu (before the page
  // H1) and jumps from H1 straight to card H3s. Decorative menu headings are
  // removed from the outline and card headings get an explicit aria-level, so the
  // accessibility outline stays sequential without touching any styling.
  function fixHeadings() {
    if (!document.body) return;
    document
      .querySelectorAll("nav h1, nav h2, nav h3, nav h4, .mega-panel h1, .mega-panel h2, .mega-panel h3, .mega-panel h4")
      .forEach((h) => {
        if (h.getAttribute("role") !== "presentation") h.setAttribute("role", "presentation");
      });
    const heads = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).filter(
      (h) => h.getAttribute("role") !== "presentation" && !h.closest("[aria-hidden='true']")
    );
    let prev = 0;
    for (const h of heads) {
      let level = Number(h.getAttribute("aria-level")) || Number(h.tagName[1]);
      if (prev && level > prev + 1) {
        level = prev + 1;
        h.setAttribute("aria-level", String(level));
      }
      prev = level;
    }
  }
  let altGuardStarted = false;
  function startAltGuard() {
    if (altGuardStarted || !document.body) return;
    altGuardStarted = true;
    let timer = 0;
    new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        fixAlts(document);
        fixNames(document);
      }, 200);
    }).observe(document.body, { childList: true, subtree: true });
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
    fixAlts(document);
    fixNames(document);
    fixHeadings();

    const graph = baseGraph();
    let faqItems = GENERAL_FAQ.slice(0, 5);

    if (r === "index") {
      insert(site, "trust", trustRow());
      insert(site, "science", homeScience());
      insert(site, "cases", caseStudies());
      insert(site, "terms", buyingFlow());
      insert(site, "standards", standards());
      insert(site, "downloads", downloads());
      insert(site, "glossary", glossary());
      insert(site, "reference-cta", referenceCta());
      faqItems = GENERAL_FAQ;
    } else if (r === "catalog") {
      faqItems = [...(CATEGORY_FAQ[cat] || []), ...GENERAL_FAQ.slice(0, 4)];
      if (cat === "cutting" || !cat) {
        insert(site, "calculator", calculator());
        insert(site, "price", priceFactors());
      }
      insert(site, "cases", caseStudies());
      insert(site, "terms", buyingFlow());
    } else if (r === "product" || r === "sku") {
      faqItems = [...(CATEGORY_FAQ[cat] || []), ...GENERAL_FAQ.slice(0, 4)];
      insert(site, "prep", beforeOrder());
      insert(site, "terms", buyingFlow());
      const p = productGraph();
      if (p) graph.push(p);
    } else if (r === "services" || r === "service") {
      insert(site, "standards", standards());
      insert(site, "terms", buyingFlow());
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
      insert(site, "terms", buyingFlow());
    } else if (r === "contact") {
      insert(site, "terms", buyingFlow());
      graph.push({ "@type": "ContactPage", name: "تماس با سهند لیزر", url: absolute(location.pathname.replace(PREVIEW_ROOT_RE, "")) });
    } else if (r === "applications" || r === "chooser" || r === "compare") {
      insert(site, "cases", caseStudies());
    } else if (r === "atlas") {
      insert(site, "reference", laserReference());
      insert(site, "glossary", glossary());
      faqItems = GENERAL_FAQ.slice(0, 4);
    } else {
      faqItems = null;
    }

    if (faqItems?.length) {
      insert(site, "faq", faqBlock(faqItems));
      graph.push(faqGraph(faqItems));
    }

    jsonLd(graph);
    stickyBar();
    addFooterReference();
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
    startHeadGuard();
    startAltGuard();
    return true;
  };
  if (!boot()) {
    const t = setInterval(() => {
      if (boot()) clearInterval(t);
    }, 100);
    setTimeout(() => clearInterval(t), 15000);
  }
})();
