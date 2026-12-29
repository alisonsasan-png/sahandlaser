/* preview-31 — لایهٔ محتوای محصول (الگوی مدیریت: ۱۶ ردیف محتوا، فارسی + English)
   داده‌ها از data.js + selection-data.js + tech-data.js + translations/en.json */
(function () {
  "use strict";
  if (window.__SAHAND_CONTENT_LOADED) return;
  window.__SAHAND_CONTENT_LOADED = true;

  var D = window.SAHAND_DATA || {}, S = window.SAHAND_SELECTION || {}, T = window.SAHAND_TECH || {};
  var products = D.products || [];
  var EN_NAMES = {"CT-001":"SH3015 single table fiber laser cutting machine","CT-002":"SH3015 double table fiber laser cutting machine","CT-003":"Dumis fiber laser cutting machine with rotary SH3015R","CT-004":"SH6020 professional single table fiber laser cutting machine","CT-005":"SH6020 standard single table fiber laser cutting machine","CT-006":"SH6020R rotary fiber laser cutting machine","CT-007":"SH6020R single table fiber laser cutting machine with rotary","CT-008":"SH6020C cab fiber laser cutting machine","CT-009":"Standard series horizontal tube laser cutting machine QG-6024DZ","WL-001":"Smart Series / Mini 4-in-1 laser welding machine","WL-002":"Medium Series / Handheld laser welding machine","WL-003":"Air-Cooled Laser Welding Machine","WL-004":"Air Cooling Portable Laser Welding Machine","WL-005":"QCW Laser Spot Welding machine","WL-006":"HP Series laser welding machine","WL-007":"Modern Series laser welding machine","WL-008":"Robotic Laser Welding machine","WL-009":"Jewelry Laser Welding machine","WL-010":"Channel Letter Laser Welding machine","ML-001":"30 watt fiber marking machine","ML-002":"50 watt fiber marking machine","ML-003":"100 watt fiber marking machine","ML-004":"UV laser engraving machine","ML-005":"Portable laser engraving machine","ML-006":"Inline laser engraving machine","ML-007":"Desktop laser engraving machine","ML-008":"MOPA laser engraving machine","CL-001":"200 watt portable laser cleaning machine","CL-002":"500 watt pulsed laser cleaning machine","CL-003":"1000 watt pulse laser cleaning machine","CL-004":"1500 watt continuous laser cleaning machine","CN001":"Raytools original two-layer laser cutting head nozzle","CN002":"The original nozzle of the TRA laser cutting head of the Raytools brand","CN003":"Raytools original single-layer laser cutting head nozzle","CN004":"Raytools original single-layer laser cutting head nozzle","CN006":"Raytools original two-layer high-speed laser cutting head nozzle","CN007":"Raytools original two-layer full power laser cutting head nozzle","CN008":"Raytools original single layer laser cutting head nozzle for BT210/BT210S cutting head","CN009":"Original TRA laser cutting head nozzle suitable for BM111 cutting head","CN010":"Original TRA laser cutting head nozzle suitable for BM114S cutting head","CN011":"Raytools original two-layer laser cutting head nozzle","CN012":"Raytools original two-layer Full Power laser cutting head nozzle","CN013":"Original TRA laser cutting head nozzle FL200 and FL1501 brand Raytools","CC001":"S&A CWFL-1500 fiber chiller","CC002":"S&A CWFL-2000 fiber chiller","CC003":"S&A CWFL-3000 fiber chiller","CC004":"Hanli HL-1500 fiber chiller","CC005":"Hanli HL-2000 fiber chiller","CC006":"Hanli HL-3000 fiber chiller","FS001":"Q-Switched 30 watt pulse fiber laser source","FS002":"Q-Switched 50 watt pulse fiber laser source","FS003":"Raycus RFL-C1000 laser source","FS004":"Raycus RFL-C1500 fiber source","FS005":"Raycus RFL-C2000 laser source","FS006":"Source laser fiber 3000 watt Rickas","FS007":"Fiber laser source 4000 watt Rickas","FS008":"Laser fiber source 6000 watt Rickas","CH001":"Retools cutting head model BT240S","CH002":"RayTools BM109 cutting head","CH003":"RayTools BM111 fiber cutting head","CH004":"Retools cutting head model BM114","CH005":"Retools cutting head model BM115","CP-SMC-ITV1050":"Electropneumatic regulator SMC ITV1050","CP-SMC-ITV2050":"Electropneumatic regulator SMC ITV2050","CP-RAY-BM110":"RayTools BM110 fiber cutting head","CP-TRA":"TRA cutting head","CP-CERAMIC":"Ceramic fiber laser cutting head","CP-LENS-BLT":"BLT series lens protector","CP-LENS-RAY":"RayTools lens protector","CP-LENS-WSX":"WSX lens protector","CTRL-FSCUT2000C":"FSCUT2000C cutting control system","CTRL-FSCUT2000E":"FSCUT2000E cutting control system","CTRL-FSCUT4000E":"FSCUT4000E cutting control system","SRC-RAY-C3000S":"Raycus RFL-C3000S-HP fiber source","SRC-RAY-C6000S":"Raycus RFL-C6000S-HP fiber source","CH-S&A-6000":"S&A CWFL-6000 fiber chiller","CH-S&A-12000":"S&A CWFL-12000 fiber chiller","CH-S&A-20000":"S&A CWFL-20000 fiber chiller","CH-HANLI-6000":"Hanli HL-6000 fiber chiller","CH-HANLI-12000":"Hanli HL-12000 fiber chiller","MK-FIBER-GENERIC":"Sahand laser fiber engraving machine","WELD-1500":"1500 watt fiber welding machine","WELD-2000":"2000 watt fiber welding machine","WELD-3000":"3000 watt fiber welding machine","CLEAN-GENERIC":"Fiber laser cleaning machine","CP-RAY-BM114E":"RayTools BM114-E cutting head","CP-RAY-BM115":"RayTools BM115 cutting head","CP-RAY-BM115E":"RayTools BM115-E cutting head","CP-RAY-BM116E":"RayTools BM116-E cutting head","CP-RAY-BT220":"RayTools BT220 cutting head","CP-RAY-BT240":"RayTools BT240 cutting head","SRC-RAY-C4000S":"Raycus RFL-C4000S-HP laser source","SRC-RAY-QCW150":"Raycus RFL-QCW150/1500 laser source","CT-010":"Professional single table laser cutting machine 3015","CT-011":"Dumiz 3015 standard rotary laser cutting machine","CT-012":"Professional 3015 cabin laser cutting machine","CT-013":"Standard pipe laser cutting machine"};

  function fa(s){ return String(s == null ? "" : s).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[+d]; }); }
  function pmOf(p){ return (S.powerMap || {})[p.code] || null; }
  function modelOf(p){
    var pm = pmOf(p); if (pm && pm.model) return pm.model;
    var m = String(p.name || "").match(/(?:SH|DZ|QG|CWFL-|HL-|RFL-|FSCUT|BM|BT|ITV|QCW)[A-Z\d./-]*/i);
    return m ? m[0] : "";
  }
  function powerOf(p){
    var pm = pmOf(p); if (pm && pm.power) return pm.power;
    var n = String(p.name || "");
    var k = n.match(/(\d+(?:\.\d+)?)\s*(?:کیلو\s*وات|کیلووات)/);
    if (k) return Math.round(parseFloat(k[1]) * 1000);
    var w = n.match(/(\d[\d,]*)\s*(?:وات|W\b)/i);
    if (w) return parseInt(String(w[1]).replace(/,/g, ""), 10);
    var sp = (p.specs || []).filter(function (x) { return /توان/.test(x[0]); })[0];
    if (sp) { var m = String(sp[1]).match(/(\d[\d,]*)/); if (m) return parseInt(m[1].replace(/,/g, ""), 10); }
    return null;
  }
  function powerShort(p, lang){
    var w = powerOf(p);
    if (!w) return lang === "en" ? "custom configuration" : "طبق پیکربندی سفارش";
    if (w >= 1000) return lang === "en" ? (w / 1000) + " kW" : fa(w / 1000) + " کیلووات";
    return lang === "en" ? w + " W" : fa(w) + " وات";
  }
  function workingOf(p){
    if (p.cat !== "cutting") return "";
    var n = String(p.name || "");
    var m1 = n.match(/(\d{3,4})\s*[*x×]\s*(\d{3,4})/);
    if (m1) return m1[1] + " × " + m1[2];
    var md = modelOf(p);
    var m2 = md && md.match(/(\d{2})(\d{2})/);
    if (m2) {
      var L = parseInt(m2[1], 10) * 100, W = parseInt(m2[2], 10) * 100;
      if (L >= 1000 && W >= 500 && W <= 6000) return L + " × " + W;
    }
    var sp = (p.specs || []).filter(function (x) { return /محدوده|ابعاد|طول/.test(x[0]); })[0];
    return sp ? String(sp[1]).replace(/[^\d×x* .]/g, "").trim() : "";
  }
  var FAM_FA = { flatbed: "تختی", tube: "لوله‌بر", handheld: "دستی", jewelry: "جواهرات", gantry: "گنتری (حروف چنلی)", robot: "رباتیک", stand: "میزدار", cabinet: "کابینتی", markpack: "پرتابل", inline: "Inline", desktop: "رومیزی", cleanportable: "پرتابل", cart: "چرخ‌دار", source: "سورس", head: "هد", chiller: "چیلر" };
  var FAM_EN = { flatbed: "flatbed", tube: "tube", handheld: "handheld", jewelry: "jewelry", gantry: "gantry", robot: "robotic", stand: "stand", cabinet: "cabinet", markpack: "portable", inline: "inline", desktop: "desktop", cleanportable: "portable", cart: "cart", source: "source", head: "head", chiller: "chiller" };
  function famOf(p){ var pm = pmOf(p); return pm && pm.family ? pm.family : ""; }
  function famLabel(p, lang){ var f = famOf(p); return lang === "en" ? (FAM_EN[f] || "industrial") : (FAM_FA[f] || "صنعتی"); }
  var CAT_FA_LBL = { cutting: "برش لیزر فایبر", welding: "جوش لیزر فایبر", marking: "حکاکی و مارکینگ", cleaning: "تمیزکاری لیزری", source: "سورس لیزر", head: "هد و کنترلر", parts: "چیلر و قطعات", consumables: "نازل و مواد مصرفی" };
  var CAT_EN_LBL = { cutting: "Fiber Laser Cutting", welding: "Fiber Laser Welding", marking: "Laser Marking & Engraving", cleaning: "Laser Cleaning", source: "Laser Source", head: "Cutting Head & Controller", parts: "Chiller & Parts", consumables: "Nozzles & Consumables" };
  function catLabel(cat, lang){ return lang === "en" ? (CAT_EN_LBL[cat] || "Laser Equipment") : (CAT_FA_LBL[cat] || "تجهیزات لیزر"); }

  /* ---------- متن‌های پایهٔ هر خانواده (فارسی) ---------- */
  var CAT_FA = {
    cutting: {
      slogan: "{model}؛ برش دقیق ورق فلزی با تکرارپذیری صنعتی",
      positioning: "انتخاب درست زمانی است که دستگاه انتخاب‌شده با نیاز واقعی تولید شما هماهنگ باشد.",
      advisory: "برای انتخاب دستگاه برش لیزر، ابتدا جنس و ضخامت ورق، ابعاد قطعه و تیراژ تولید را مشخص کنید. سپس کیفیت دستگاه، هزینهٔ نگهداری و خدمات پس از فروش را در کنار قیمت بررسی کنید.",
      intro: "کیفیت برش فایبر حاصل هماهنگی توان، سرعت، فوکوس، فاصلهٔ هد، نازل و گاز کمکی است؛ تنظیمی که برای یک جنس و ضخامت جواب داده، نسخهٔ عمومی برای جنس یا دستگاه دیگر نیست.",
      audience: "کارگاه‌های شیت‌متال، واحدهای تولیدی، تابلو برق و قطعه‌سازی، صنایع ورق‌کاری و مراکز خدمات برش لیزری؛ با تأکید بر تناسب قیمت و عملکرد.",
      chassis: "شاسی فولادی جوش‌کاری‌شدهٔ صنعتی با تنش‌گیری حرارتی و ماشین‌کاری دقیق؛ تخت ثابت یا تعویض‌شونده متناسب با تیراژ و ابعاد ورق.",
      bridge: "پل آلومینیومی صنعتی با وزن بهینه برای افزایش سرعت و شتاب حرکت، کاهش لرزش و تکرارپذیری مسیر برش.",
      guide: "جنس و ضخامت ورق، ابعاد و تیراژ، نیاز به برش لوله یا مقاطع، نوع گاز کمکی و زیرساخت برق و تهویه را از قبل مشخص کنید.",
      faq: [
        ["چه توانی برای ورق من مناسب است؟", "توان را با جنس و ضخامت ورق و سرعت هدف انتخاب کنید؛ پیکربندی هوشمند همین صفحه نقطهٔ شروع است و انتخاب نهایی باید با بررسی فنی و آزمون نمونه انجام شود."],
        ["گاز اکسیژن یا نیتروژن؟", "اکسیژن برای ورق کربنی و سرعت بالا، نیتروژن برای لبهٔ تمیز و استیل و آلومینیوم. نوع و فشار گاز باید از جدول همان مدل گرفته شود."],
        ["محدودهٔ کاری و ابعاد ورق؟", "محدودهٔ کاری از مدل دستگاه تعیین می‌شود؛ برای ورق بزرگ‌تر از ۱۵۰۰×۳۰۰۰ مدل‌های دومیز یا فرمت بزرگ‌تر مناسب‌ترند."],
        ["تعویض نازل و پنجرهٔ محافظ هر چند وقت؟", "بازهٔ تعویض به کارکرد و آلودگی محیط بستگی دارد؛ در صورت افت کیفیت یا سوختگی لبه، نازل و اپتیک را بررسی کنید."],
        ["خدمات نصب و آموزش شامل چه چیزهایی است؟", "نصب و راه‌اندازی، آموزش اپراتور، تنظیم پارامترهای اولیه و تأمین قطعات و پشتیبانی فنی، بخشی از خدمات سهند لیزر است."]
      ]
    },
    welding: {
      slogan: "{model}؛ جوش دقیق و کم‌اعوجاج قطعات فلزی",
      positioning: "جوش لیزر، اتصال دقیق و کم‌حرارت را برای قطعات فلزی ممکن می‌کند.",
      advisory: "برای جوش، ابتدا ضخامت و جنس قطعه، نوع اتصال و نیاز به پرداخت ثانویه را مشخص کنید. سپس توان سورس، هد جوش، گاز محافظ و خنک‌کاری را تطبیق دهید.",
      intro: "جوش لیزر با تمرکز انرژی در ناحیهٔ کوچک، اعوجاج کمتر و نفوذ کنترل‌شده‌تری نسبت به روش‌های سنتی فراهم می‌کند؛ نتیجه به توان، سرعت حرکت، گاز محافظ و آماده‌سازی سطح بستگی دارد.",
      audience: "صنایع فلزی، قطعه‌سازی، تعمیرات و بازسازی، تابلو برق، قالب و ابزار، و کارگاه‌های جوش دقیق.",
      chassis: "ساختار جمع‌وجور و قابل جابه‌جایی یا نیمه‌صنعتی؛ بدنهٔ مقاوم برای کار پیوسته و امکان استقرار در میز کار یا بازو.",
      bridge: "هد جوش سبک با نازل و سیم تغذیهٔ قابل تنظیم؛ سیستم خنک‌کاری آبی برای کارکرد پیوسته.",
      guide: "ضخامت و جنس قطعه، نوع اتصال (دکمه‌ای، لب‌به‌لب، گوشه‌ای)، نیاز به سیم پرکننده و گاز محافظ را مشخص کنید.",
      faq: [
        ["جوش لیزر برای چه ضخامتی مناسب است؟", "بسته به توان و نوع اتصال، جوش لیزر برای ضخامت‌های نازک تا متوسط مناسب است؛ برای ضخامت بالاتر باید توان و روش اتصال با بررسی فنی تطبیق داده شود."],
        ["گاز محافظ چه گازی استفاده می‌شود؟", "بسته به جنس قطعه، نیتروژن یا آرگون و ترکیب‌های آن؛ انتخاب نهایی باید با نمونهٔ واقعی آزمون شود."],
        ["نیاز به پرداخت بعد از جوش هست؟", "جوش لیزر به‌دلیل تمرکز حرارت، اعوجاج و نیاز به پرداخت را کاهش می‌دهد؛ اما کیفیت نهایی به تنظیمات و آماده‌سازی سطح وابسته است."],
        ["دستی است یا رباتیک؟", "مدل‌های دستی برای کارهای متنوع و جابه‌جایی مناسب‌ترند؛ برای تولید انبوه می‌توان کنترل و بازوی مکانیکی را بررسی کرد."],
        ["خنک‌کاری چگونه تأمین می‌شود؟", "خنک‌کاری آبی داخلی یا چیلر بیرونی، بسته به توان سورس و کارکرد پیوسته؛ الزامات آن را از دستور کارخانه بگیرید."]
      ]
    },
    marking: {
      slogan: "{model}؛ نشانه‌گذاری پایدار بدون تماس",
      positioning: "نشانه‌گذاری پایدار بدون تماس، برای شناسایی و رهگیری محصول.",
      advisory: "برای حکاکی، جنس سطح، ابعاد طرح، عمق و سرعت موردنیاز را مشخص کنید. سپس توان سورس، لنز و هد اسکن و میز قطعه را تطبیق دهید.",
      intro: "حکاکی و مارکینگ لیزری بدون تماس با قطعه، نشانه‌گذاری دائمی و خوانا ایجاد می‌کند؛ کیفیت حاصل ترکیب توان، لنز، فاصلهٔ کانونی و تنظیمات نرم‌افزار است.",
      audience: "صنایع تولیدی و قطعه‌سازی، ابزار و یراق، تابلو برق و پلاک‌سازی، قطعات خودرو، و مراکز خدمات حکاکی.",
      chassis: "بدنهٔ رومیزی یا پرتابل با میز کار قابل تنظیم؛ ساختار پایدار برای تکرارپذیری طرح‌ها.",
      bridge: "هد اسکن (گالو) با لنز متناسب و کنترل‌کنندهٔ نرم‌افزاری؛ ارتفاع و فاصلهٔ کانونی قابل تنظیم.",
      guide: "جنس سطح (فلز، رنگ، پلاستیک، پوشش)، ابعاد و محتوای طرح، عمق و رنگ‌نتیجهٔ موردنیاز، و ابعاد قطعه را مشخص کنید.",
      faq: [
        ["حکاکی روی چه موادی انجام می‌شود؟", "روی فلزات و بسیاری از پوشش‌ها و سطوح صنعتی؛ برای مواد حساس، فناوری و طول موج مناسب باید بررسی شود."],
        ["تفاوت حکاکی و مارکینگ عمیق؟", "حکاکی سطحی برای نشانه‌گذاری و رهگیری، و مارکینگ عمیق برای اثر ماندگارتر؛ انتخاب به کاربرد و تنظیمات بستگی دارد."],
        ["لنز مناسب چگونه انتخاب می‌شود؟", "بر اساس اندازهٔ میدان کار و دقت موردنیاز؛ میدان بزرگ‌تر و دقت کمتر یا میدان کوچک‌تر و دقت بالاتر."],
        ["برای قطعات متعدد، میز یا فیکسچر لازم است؟", "برای تکرارپذیری در تیراژ، فیکسچر یا میز با قید ارتفاع به یکنواختی نتیجه کمک می‌کند."],
        ["نرم‌افزار چه ورودی‌هایی می‌گیرد؟", "معمولاً فایل‌های برداری/تصویری و متن؛ سازگاری نرم‌افزار با نیاز کار باید بررسی شود."]
      ]
    },
    cleaning: {
      slogan: "{model}؛ تمیزکاری دقیق و بدون سایش",
      positioning: "پاک‌سازی دقیق و بدون سایش برای سطوح صنعتی.",
      advisory: "برای تمیزکاری، نوع آلودگی، جنس پایه، حساسیت سطح و سرعت هدف را مشخص کنید. سپس توان پالسی، هد و روش حرکت را تطبیق دهید.",
      intro: "تمیزکاری لیزری با تبخیر یا جداکردن لایهٔ آلودگی، بدون سایش مکانیکی و مواد شیمیایی انجام می‌شود؛ نتیجه به نوع آلودگی، توان و سرعت حرکت بستگی دارد.",
      audience: "صنایع فلزی و قالب‌سازی، تعمیرات و نگهداری، آماده‌سازی سطح پیش از جوش یا رنگ، و پاک‌سازی قطعات صنعتی.",
      chassis: "بدنهٔ جمع‌وجور یا پرتابل با سیستم خنک‌کاری و قابلیت استقرار در کارگاه.",
      bridge: "هد تمیزکاری دستی با نازل و مکش دود؛ کنترل توان و الگوی حرکت اپراتور.",
      guide: "نوع آلودگی (زنگ، رنگ، روغن، اکسید)، جنس پایه، حساسیت سطح و سرعت موردنیاز را مشخص کنید.",
      faq: [
        ["تمیزکاری لیزری چه آلودگی‌هایی را پاک می‌کند؟", "زنگ، اکسید، روغن، رنگ و پوشش‌های سطحی؛ نوع و ضخامت آلودگی بر انتخاب توان اثر می‌گذارد."],
        ["آیا به سطح آسیب می‌زند؟", "با تنظیم توان و تعداد پاس مناسب، آسیب سطحی به حداقل می‌رسد؛ برای سطوح حساس باید با آزمون تنظیم شود."],
        ["نیاز به مواد شیمیایی دارد؟", "خیر؛ تمیزکاری لیزری بدون مواد شیمیایی و سایش مکانیکی انجام می‌شود."],
        ["مکش دود لازم است؟", "بله؛ مکش و تهویهٔ مناسب برای دود و ذرات جدا‌شده ضروری است."],
        ["برای سطوح بزرگ، سرعت چگونه است؟", "سرعت به توان و ضخامت آلودگی بستگی دارد؛ برای سطح بزرگ، توان بالاتر یا تعداد پاس بیشتر انتخاب می‌شود."]
      ]
    },
    source: {
      slogan: "سورس فایبر {power}؛ قلب پرتو دستگاه شما",
      positioning: "سورس، قلب کیفیت و پایداری دستگاه لیزر است.",
      advisory: "تطبیق توان، کیفیت پرتو، رابط و سیستم خنک‌کاری سورس با دستگاه و کاربرد، پیش از خرید ضروری است.",
      intro: "سورس فایبر انرژی الکتریکی را به پرتو لیزر تبدیل می‌کند و توان، کیفیت پرتو و پایداری آن، سقف عملکرد دستگاه را تعیین می‌کند.",
      audience: "سازندگان دستگاه، واحدهای نگهداری و تعمیر، و پروژه‌های ارتقا یا جایگزینی سورس.",
      chassis: "ماژول صنعتی با بدنهٔ فلزی، سیستم خنک‌کاری و رابط فیبر استاندارد.",
      bridge: "رابط فیبر و کانکتور استاندارد، همراه با ماژول کنترل و ارتباط با کنترلر دستگاه.",
      guide: "توان موردنیاز، رابط فیبر، سیستم خنک‌کاری، سازگاری با هد و کنترلر، و گارانتی و خدمات پس از فروش را بررسی کنید.",
      faq: [
        ["چگونه توان سورس مناسب را انتخاب کنیم؟", "بر اساس ضخامت و جنس کار و سرعت هدف؛ جدول توان برش و بررسی فنی، مبنای انتخاب است."],
        ["رابط فیبر باید چگونه باشد؟", "رابط سورس باید با هد و کابل فیبر سازگار باشد؛ نوع و اندازهٔ کانکتور را با مستندات مدل تطبیق دهید."],
        ["خنک‌کاری سورس چگونه تأمین می‌شود؟", "معمولاً با چیلر یا سیستم خنک‌کاری آبی؛ ظرفیت سرمایشی باید با توان و کارکرد پیوسته تطبیق داده شود."],
        ["گارانتی و خدمات پس از فروش؟", "بازهٔ گارانتی و شرایط آن به برند و مدل بستگی دارد؛ پیش از خرید، شرایط سرویس و تأمین قطعات را بپرسید."],
        ["امکان تعمیر یا جایگزینی ماژول هست؟", "بسته به مدل و برند؛ سرویس سورس فقط توسط واحد مجاز و با رعایت دستور کارخانه انجام می‌شود."]
      ]
    },
    head: {
      slogan: "هد برش {model}؛ تمرکز دقیق پرتو",
      positioning: "هد و کنترلر، دقت و تکرارپذیری مسیر لیزر را می‌سازند.",
      advisory: "سازگاری هد با توان سورس، رابط، اپتیک و کنترل ارتفاع، پیش از خرید یا جایگزینی باید تأیید شود.",
      intro: "هد پرتو را متمرکز و هدایت می‌کند و کنترلر، حرکت و پارامترها را هماهنگ می‌سازد؛ ظاهر یکسان کافی نیست و سازگاری فنی تعیین‌کننده است.",
      audience: "واحدهای نگهداری و تعمیر، سرویس‌کاران دستگاه لیزر، و پروژه‌های ارتقا.",
      chassis: "بدنهٔ فلزی هد با مسیر اپتیک، نازل و سنسور ارتفاع؛ کنترلر ماژولار با واحدهای HMI و IO.",
      bridge: "رابط فیبر، گروه لنز، موتور فوکوس و سنسور فاصله؛ ارتباط کنترلر با سروو و سورس.",
      guide: "توان سورس، رابط فیبر، اپتیک (طول کانونی و قطر)، کنترل ارتفاع، و سازگاری کنترلر با نرم‌افزار و سروو را بررسی کنید.",
      faq: [
        ["هد باید با چه مشخصاتی تطبیق داده شود؟", "توان و رابط سورس، طول کانونی لنز، قطر گروه لنز و نوع کنترل ارتفاع؛ همه باید با هم سازگار باشند."],
        ["شیشهٔ محافظ چه نقشی دارد؟", "شیشهٔ محافظ از اپتیک در برابر پاشش و آلودگی محافظت می‌کند؛ تعویض به‌موقع آن از افت کیفیت جلوگیری می‌کند."],
        ["کنترلر با سروو و سورس سازگار است؟", "سازگاری مدل دقیق باید از مستندات کنترلر و پلاک دستگاه تأیید شود."],
        ["اپتیک بازتابنده برای مس و برنج؟", "برای مواد بازتابنده، اپتیک و تنظیمات ویژه لازم است تا به هد و سورس آسیب نرسد."],
        ["نصب و کالیبراسیون هد چگونه انجام می‌شود؟", "طبق دستور کارخانه و توسط اپراتور یا سرویس‌کار مجاز؛ پس از نصب، مرکزیت نازل و فوکوس باید کالیبره شود."]
      ]
    },
    parts: {
      slogan: "{model}؛ خنک‌کاری پایدار سورس و هد",
      positioning: "قطعات جانبی، پایداری و عمر دستگاه را تضمین می‌کنند.",
      advisory: "ظرفیت سرمایشی، ابعاد، رابط و سازگاری قطعه با دستگاه باید با نیاز واقعی و مشخصات سازنده تطبیق داده شود.",
      intro: "چیلر، منبع تغذیه، مکنده و سایر قطعات جانبی، شرایط پایدار کارکرد دستگاه را فراهم می‌کنند؛ انتخاب نادرست آن‌ها می‌تواند به افت کیفیت و خرابی منجر شود.",
      audience: "واحدهای نگهداری، پروژه‌های نصب و راه‌اندازی، و جایگزینی قطعات فرسوده.",
      chassis: "بدنهٔ فلزی یا محفظهٔ صنعتی با اتصالات و مدار کنترل.",
      bridge: "رابط‌های آب/برق/سیگنال و سازگاری با مدل دستگاه؛ ظرفیت متناسب با توان.",
      guide: "توان و مدل دستگاه، ظرفیت سرمایشی، ابعاد و محل نصب، رابط‌ها و شرایط محیطی را بررسی کنید.",
      faq: [
        ["ظرفیت چیلر چگونه انتخاب می‌شود؟", "بر اساس توان سورس و کارکرد پیوسته؛ ظرفیت سرمایشی باید از مشخصات سازنده تأیید شود."],
        ["قطعه با مدل دستگاه سازگار است؟", "سازگاری باید از روی پلاک و مستندات مدل بررسی شود؛ ظاهر مشابه کافی نیست."],
        ["تعویض قطعه چه زمانی لازم است؟", "بر اساس برنامهٔ نگهداری، افت عملکرد یا نشانه‌های هشدار دستگاه."],
        ["قطعات مصرفی هم تأمین می‌کنید؟", "بله؛ نازل، شیشهٔ محافظ، لنز و مواد مصرفی مرتبط تأمین می‌شوند."],
        ["نصب قطعه نیاز به سرویس تخصصی دارد؟", "بسته به نوع قطعه؛ برای قطعات حساس، نصب و کالیبراسیون باید توسط سرویس‌کار مجاز انجام شود."]
      ]
    },
    consumables: {
      slogan: "قطعهٔ مصرفی اصل؛ نتیجهٔ پایدار برش",
      positioning: "مواد مصرفی باکیفیت، کیفیت برش را پایدار نگه می‌دارند.",
      advisory: "نازل و لنز و شیشهٔ محافظ باید با هد، توان و گاز کمکی تطبیق داده شوند؛ کیفیت مصرفی مستقیماً روی نتیجهٔ برش اثر می‌گذارد.",
      intro: "نازل، شیشهٔ محافظ و لنز، قطعات مصرفی حساس دستگاه‌اند؛ افت کیفیت برش یا سوختگی لبه، اغلب نخستین نشانهٔ فرسودگی این قطعات است.",
      audience: "اپراتورها، واحدهای نگهداری، و مراکز خدمات برش لیزری.",
      chassis: "قطعهٔ مصرفی با ابعاد و جنس دقیق؛ ساخته‌شده برای تحمل حرارت و فشار گاز.",
      bridge: "رابط نازل/لنز با هد؛ ابعاد و قطر باید با مدل هد سازگار باشد.",
      guide: "مدل هد، قطر و نوع نازل، ابعاد شیشهٔ محافظ و لنز، شمارهٔ قطعه و شرایط کار را مشخص کنید.",
      faq: [
        ["از کجا بفهمیم نازل فرسوده شده؟", "افت ناگهانی کیفیت برش، پلیسه یا سوختگی لبه و انحراف گاز می‌تواند نشانهٔ فرسودگی نازل باشد."],
        ["شیشهٔ محافظ هر چند وقت تعویض شود؟", "بسته به کارکرد و آلودگی؛ در صورت پاشش، بخار یا افت کیفیت باید بررسی و تعویض شود."],
        ["قطعات مصرفی اصلی و جایگزین؟", "برای حفظ کیفیت، استفاده از قطعات با ابعاد و مشخصات مطابق جدول سازنده توصیه می‌شود."],
        ["لنز باید با چه مشخصاتی انتخاب شود؟", "بر اساس طول کانونی، قطر و تعداد گروه لنز؛ تطبیق با هد و کاربرد."],
        ["قیمت و موجودی مصرفی‌ها؟", "برای استعلام قیمت و موجودی، کد قطعه و مدل هد را همراه درخواست ارسال کنید."]
      ]
    }
  };
﻿
  /* ---------- متن‌های پایهٔ هر خانواده (English) ---------- */
  var CAT_EN = {
    cutting: {
      slogan: "{model} — precise, repeatable fiber laser cutting",
      positioning: "The right choice is the machine that matches your real production need.",
      advisory: "Start with the material and thickness of the sheet, the part size and the production volume. Then compare cut quality, running cost and after-sales service alongside the price.",
      intro: "Fiber cutting quality comes from the harmony of power, speed, focus, stand-off, nozzle and assist gas; a setting that works for one material and thickness is not a universal recipe.",
      audience: "Sheet-metal workshops, manufacturing units, panel builders, metal fabrication shops and laser cutting service centres.",
      chassis: "Welded industrial steel frame, stress-relieved and precision machined; fixed or exchangeable table matched to volume and sheet size.",
      bridge: "Industrial aluminium gantry, weight-optimised for speed, acceleration, low vibration and path repeatability.",
      guide: "Define material and thickness, part size and volume, tube/profile needs, assist gas and the electrical and ventilation infrastructure first.",
      faq: [
        ["Which power fits my sheet?", "Choose power by material, thickness and target speed; the smart configurator on this page is a starting point and the final choice must be confirmed technically and by a test cut."],
        ["Oxygen or nitrogen?", "Oxygen for carbon steel and higher speed; nitrogen for a clean edge on stainless and aluminium. Type and pressure must come from the table of the exact model."],
        ["Working area and sheet size?", "The working area is set by the model; for sheets larger than 1500×3000, double-table or larger formats are more suitable."],
        ["How often to replace nozzle and protective window?", "It depends on duty and environment; check the nozzle and optics whenever cut quality drops or the edge burns."],
        ["What do installation and training include?", "Installation and commissioning, operator training, initial parameter setting, parts supply and technical support are part of Sahand Laser services."]
      ]
    },
    welding: {
      slogan: "{model} — precise, low-distortion metal welding",
      positioning: "Laser welding delivers precise, low-heat joints for metal parts.",
      advisory: "Start with part thickness and material, joint type and finishing needs. Then match source power, welding head, shielding gas and cooling.",
      intro: "Laser welding concentrates energy in a small zone, giving lower distortion and controlled penetration compared with conventional methods; the result depends on power, travel speed, shielding gas and surface preparation.",
      audience: "Metal industries, part manufacturers, repair and refurbishment shops, panel builders, tooling workshops and precision welding shops.",
      chassis: "Compact, movable or semi-industrial structure; rigid body for continuous work on a bench or arm.",
      bridge: "Light welding head with adjustable nozzle and wire feed; water cooling for continuous duty.",
      guide: "Define part thickness and material, joint type (spot, butt, corner), filler wire needs and shielding gas.",
      faq: [
        ["What thickness is laser welding suitable for?", "Depending on power and joint type, laser welding suits thin to medium thickness; for thicker sections power and joint design must be reviewed technically."],
        ["Which shielding gas is used?", "Nitrogen, argon or their mixtures depending on the material; the final choice should be tested on a real sample."],
        ["Is post-weld finishing needed?", "Laser welding reduces distortion and finishing thanks to concentrated heat, but final quality depends on settings and surface preparation."],
        ["Handheld or robotic?", "Handheld models suit varied work and mobility; for mass production a robotic arm and controller can be considered."],
        ["How is cooling provided?", "Internal water cooling or an external chiller depending on source power and duty cycle; follow the manufacturer instructions."]
      ]
    },
    marking: {
      slogan: "{model} — permanent, non-contact marking",
      positioning: "Permanent non-contact marking for identification and traceability.",
      advisory: "For marking, define surface material, artwork size, depth and speed. Then match source power, lens, scan head and part fixture.",
      intro: "Laser marking creates permanent, legible marks without contact; quality is the result of power, lens, focal distance and software settings.",
      audience: "Manufacturing and part industries, tools and hardware, panel and nameplate makers, automotive parts and marking service centres.",
      chassis: "Desktop or portable body with adjustable worktable; stable structure for repeatable artwork.",
      bridge: "Galvo scan head with matched lens and software controller; adjustable height and focal distance.",
      guide: "Define surface material (metal, paint, plastic, coating), artwork size and content, required depth and colour, and part dimensions.",
      faq: [
        ["Which materials can be marked?", "Metals and many industrial coatings and surfaces; for sensitive materials the technology and wavelength must be reviewed."],
        ["Surface marking vs deep engraving?", "Surface marking for identification and traceability, deep engraving for a more durable mark; the choice depends on the application and settings."],
        ["How to choose the lens?", "By working field size and required precision: larger field with lower resolution, or smaller field with higher resolution."],
        ["Is a fixture needed for batch parts?", "For repeatable batch work, a fixture or height-referenced table helps achieve uniform results."],
        ["What inputs does the software accept?", "Usually vector/image files and text; software compatibility with your workflow should be reviewed."]
      ]
    },
    cleaning: {
      slogan: "{model} — precise, abrasion-free cleaning",
      positioning: "Precise, abrasion-free cleaning for industrial surfaces.",
      advisory: "For cleaning, define contamination type, base material, surface sensitivity and target speed. Then match pulsed power, head and motion method.",
      intro: "Laser cleaning removes contamination by vaporising or detaching the layer, without mechanical abrasion or chemicals; the result depends on contamination type, power and travel speed.",
      audience: "Metal and mould industries, repair and maintenance, surface preparation before welding or painting, and industrial part cleaning.",
      chassis: "Compact or portable body with cooling system, ready to deploy in the workshop.",
      bridge: "Handheld cleaning head with nozzle and fume extraction; power control and operator motion pattern.",
      guide: "Define contamination type (rust, paint, oil, oxide), base material, surface sensitivity and required speed.",
      faq: [
        ["What contamination does laser cleaning remove?", "Rust, oxide, oil, paint and surface coatings; type and thickness of contamination affect power selection."],
        ["Does it damage the surface?", "With suitable power and pass count, surface damage is minimised; sensitive surfaces should be tuned by testing."],
        ["Are chemicals required?", "No; laser cleaning works without chemicals or mechanical abrasion."],
        ["Is fume extraction required?", "Yes; proper extraction and ventilation for fume and detached particles is essential."],
        ["How fast is it on large surfaces?", "Speed depends on power and contamination thickness; for large areas higher power or more passes are selected."]
      ]
    },
    source: {
      slogan: "Fiber source {power} — the heart of your beam",
      positioning: "The source is the heart of laser quality and stability.",
      advisory: "Matching power, beam quality, interface and cooling of the source with the machine and application is essential before purchase.",
      intro: "A fiber source converts electrical energy into a laser beam; its power, beam quality and stability define the performance ceiling of the machine.",
      audience: "Machine builders, maintenance and repair units, and upgrade or replacement projects.",
      chassis: "Industrial module with metal housing, cooling system and standard fiber interface.",
      bridge: "Standard fiber interface and connector, with control module and communication to the machine controller.",
      guide: "Review required power, fiber interface, cooling, compatibility with head and controller, and warranty and service.",
      faq: [
        ["How to choose the right source power?", "By material and thickness and target speed; the cutting power table and technical review are the basis."],
        ["What should the fiber interface be?", "The source interface must match the head and delivery fiber; verify connector type and size against the model documents."],
        ["How is the source cooled?", "Usually by a chiller or water cooling; cooling capacity must match power and continuous duty."],
        ["Warranty and after-sales service?", "Warranty period and terms depend on brand and model; ask about service and spare parts conditions before purchase."],
        ["Can the module be repaired or replaced?", "Depending on model and brand; source service must be done by an authorised unit following the manufacturer instructions."]
      ]
    },
    head: {
      slogan: "Cutting head {model} — precise beam focusing",
      positioning: "Head and controller build the precision and repeatability of the laser path.",
      advisory: "Compatibility of the head with source power, interface, optics and height control must be confirmed before purchase or replacement.",
      intro: "The head focuses and guides the beam while the controller coordinates motion and parameters; identical appearance is not enough and technical compatibility is decisive.",
      audience: "Maintenance and repair units, laser service technicians and upgrade projects.",
      chassis: "Metal head body with optical path, nozzle and height sensor; modular controller with HMI and IO units.",
      bridge: "Fiber interface, lens group, focus motor and distance sensor; controller communication with servo and source.",
      guide: "Review source power, fiber interface, optics (focal length and diameter), height control, and controller compatibility with software and servo.",
      faq: [
        ["What must the head match?", "Source power and interface, lens focal length, lens group diameter and height-control type; all must be compatible together."],
        ["What is the role of the protective window?", "It protects the optics from spatter and contamination; timely replacement prevents quality loss."],
        ["Is the controller compatible with servo and source?", "Exact compatibility must be confirmed from controller documents and the machine nameplate."],
        ["Reflective optics for copper and brass?", "Reflective materials need special optics and settings to protect head and source."],
        ["How is the head installed and calibrated?", "Per factory instructions by an authorised operator or technician; after installation, nozzle centring and focus must be calibrated."]
      ]
    },
    parts: {
      slogan: "{model} — stable cooling for source and head",
      positioning: "Auxiliary parts ensure stability and service life of the machine.",
      advisory: "Cooling capacity, dimensions, interfaces and compatibility of the part with the machine must match the real need and manufacturer specifications.",
      intro: "Chiller, power supply, extraction and other auxiliary parts provide stable operating conditions; a wrong selection can cause quality loss and failure.",
      audience: "Maintenance units, installation and commissioning projects, and replacement of worn parts.",
      chassis: "Metal body or industrial enclosure with connections and control circuit.",
      bridge: "Water/power/signal interfaces and compatibility with the machine model; capacity matched to power.",
      guide: "Review machine power and model, cooling capacity, dimensions and location, interfaces and ambient conditions.",
      faq: [
        ["How to select chiller capacity?", "By source power and continuous duty; cooling capacity must be confirmed from manufacturer specifications."],
        ["Is the part compatible with my machine?", "Compatibility must be verified from the nameplate and model documents; similar appearance is not enough."],
        ["When should the part be replaced?", "According to the maintenance plan, performance drop or machine warning signs."],
        ["Do you supply consumables too?", "Yes; nozzles, protective windows, lenses and related consumables are supplied."],
        ["Does installation need a specialist?", "Depending on the part; for sensitive parts, installation and calibration must be done by an authorised technician."]
      ]
    },
    consumables: {
      slogan: "Genuine consumable — stable cutting result",
      positioning: "Quality consumables keep cutting quality stable.",
      advisory: "Nozzle, lens and protective window must match the head, power and assist gas; consumable quality directly affects the cutting result.",
      intro: "Nozzle, protective window and lens are sensitive consumables; a sudden drop in cut quality or a burnt edge is often the first sign of wear.",
      audience: "Operators, maintenance units and laser cutting service centres.",
      chassis: "Consumable with precise dimensions and material, built for heat and gas pressure.",
      bridge: "Nozzle/lens interface with the head; dimensions and diameter must match the head model.",
      guide: "Define head model, nozzle type and diameter, protective window and lens size, part number and working conditions.",
      faq: [
        ["How do I know the nozzle is worn?", "A sudden drop in cut quality, dross or burnt edge and gas deviation can indicate nozzle wear."],
        ["How often to replace the protective window?", "Depending on duty and contamination; inspect and replace on spatter, haze or quality loss."],
        ["Original or alternative consumables?", "To keep quality, use parts with dimensions and specifications matching the manufacturer table."],
        ["How to choose the lens?", "By focal length, diameter and lens group; matched to head and application."],
        ["Price and availability?", "Send the part code and head model with your request for price and stock."]
      ]
    }
  };

  var INSTALL_FA_DEFAULT = [
    "تأمین برق سه‌فاز متناسب با توان دستگاه و اتصال زمین مستقل",
    "فضای نصب به‌اندازهٔ ابعاد دستگاه به‌همراه فضای سرویس و بارگیری",
    "تهویه و مکش مناسب برای دود و ذرات فرایند",
    "دمای محیط کنترل‌شده و دور از گردوغبار و رطوبت"
  ];
  var INSTALL_EN = {
    cutting: ["Three-phase power matched to source and chiller, with independent earth", "Floor space for the machine plus service and loading area", "Extraction and ventilation for cutting fume", "Assist gas (oxygen/nitrogen) or dry compressed air", "Controlled ambient temperature, free of dust and humidity"],
    welding: ["Single/three-phase power matched to the source and chiller", "Stable workbench or fixture area for parts", "Extraction for welding fume", "Shielding gas supply and regulator", "Controlled ambient temperature and clean environment"],
    marking: ["Mains power matched to the marking source", "Stable table or fixture for parts", "Extraction for marking fume (especially plastics and coatings)", "Controlled ambient temperature and low dust", "Adequate working distance and light for the operator"],
    cleaning: ["Mains power matched to the pulsed source", "Extraction and ventilation for detached contamination", "Stable platform for the part and operator", "Compressed air if required by the head", "Controlled ambient temperature and humidity"],
    source: ["Power and cooling matched to source power", "Adequate ventilation and clean environment", "Space for service access and fiber routing", "Compatibility with the existing head and controller", "Independent earth and surge protection"],
    head: ["Power, cooling and gas connections per model documents", "Compatible fiber interface with the source", "Nozzle centring and focus calibration after installation", "Clean, dry gas supply", "Controller and servo compatibility check"],
    parts: ["Space for installation and airflow around the unit", "Water/power connections per model documents", "Ambient temperature within the specified range", "Clean filters and periodic maintenance access", "Compatibility with source power and head"],
    consumables: ["Correct part number for the head model", "Clean handling and storage", "Proper tightening torque and seating", "Replacement per wear inspection", "Use with the specified assist gas"]
  };

  var BUY_FA = [
    ["مشاورهٔ تخصصی انتخاب پیکربندی", "پیش از فروش، پیکربندی متناسب با جنس، ضخامت و تیراژ کار شما بررسی می‌شود."],
    ["نصب و راه‌اندازی", "نصب، راه‌اندازی و تنظیم اولیهٔ دستگاه در محل کارگاه."],
    ["آموزش اپراتور", "آموزش کار با دستگاه، تنظیم پارامتر و ایمنی کار."],
    ["تأمین قطعات و مصرفی", "تأمین نازل، شیشهٔ محافظ، لنز و قطعات جانبی مرتبط."],
    ["پشتیبانی فنی", "پشتیبانی فنی و پیگیری خرابی بر پایهٔ شرایط گارانتی همان مدل."],
    ["گارانتی و خدمات پس از فروش", "خدمات پس از فروش، سرویس دوره‌ای و بازرسی بر اساس برنامهٔ نگهداری."]
  ];
  var BUY_EN = [
    ["Expert configuration advice", "Before the sale, the configuration matched to your material, thickness and volume is reviewed."],
    ["Installation and commissioning", "Installation, commissioning and initial setting at your workshop."],
    ["Operator training", "Training on machine operation, parameter setting and work safety."],
    ["Parts and consumables supply", "Nozzles, protective windows, lenses and related spare parts."],
    ["Technical support", "Technical support and fault follow-up under the warranty terms of the model."],
    ["Warranty and after-sales service", "After-sales service, periodic service and inspection per the maintenance plan."]
  ];
  var WARRANTY_FA = [
    ["گارانتی دستگاه", "بازه و شرایط گارانتی بر اساس مدل و پیکربندی اعلام می‌شود."],
    ["پشتیبانی فنی", "پاسخ‌گویی فنی و پیگیری خرابی در طول دورهٔ گارانتی."],
    ["سرویس دوره‌ای", "بازرسی، تمیزکاری و کالیبراسیون بر اساس برنامهٔ نگهداری."],
    ["تأمین قطعات", "دسترسی به قطعات و مصرفی مرتبط برای بهره‌برداری پیوسته."]
  ];
  var WARRANTY_EN = [
    ["Machine warranty", "Warranty period and terms are stated per model and configuration."],
    ["Technical support", "Technical response and fault follow-up during the warranty period."],
    ["Periodic service", "Inspection, cleaning and calibration per the maintenance plan."],
    ["Parts supply", "Access to related parts and consumables for continuous operation."]
  ];

  var COMP_EN = {
    cutting: ["Fiber source", "Cutting head", "CNC controller & software", "Frame & table", "Motion system (gantry & drives)", "Chiller", "Assist gas system", "Fume extraction & filtration", "Nozzle & consumable optics", "Rotary axis (R models)", "Safety & guarding"],
    welding: ["CW fiber source", "Handheld welding head", "Cooling system", "Wire feeder", "Shielding gas", "Controller & HMI", "Delivery fiber & optics", "Safety"],
    marking: ["Marking source (fiber/MOPA/UV)", "Galvo scanner", "F-Theta lens", "Controller & software", "Table/mount & Z axis", "Fume extraction & filter", "Safety"],
    cleaning: ["Pulsed fiber source", "Cleaning head", "Cooling system", "Controller", "Fume extraction & filter", "Safety"],
    source: ["Source module (fiber/CO2/diode)", "Internal power & control", "Internal cooling", "Output fiber & connector"],
    head: ["Cutting/welding head", "Optics (collimator, focus, protective)", "Distance sensor / autofocus", "Gas & cooling connections"],
    parts: ["Chiller", "Gas system & compressor", "Fume extraction & filter", "Table & accessories"],
    consumables: ["Nozzle", "Lens & protective window", "Welding wire & gas", "Gas-path consumables"]
  };
﻿
  function installFa(p){ var l = (S.install || {})[p.cat]; return (l && l.length) ? l : INSTALL_FA_DEFAULT; }
  function installEn(p){ return INSTALL_EN[p.cat] || INSTALL_EN.cutting; }
  function compsFa(p){ return ((S.components || {})[p.cat] || []); }
  function compsEn(p){ return COMP_EN[p.cat] || []; }

  function powerTextFa(p){
    var w = powerOf(p);
    if (!w) return "طبق پیکربندی سفارش";
    return w >= 1000 ? fa(w / 1000) + " کیلووات (" + fa(w) + " وات)" : fa(w) + " وات";
  }

  var AUD_SHORT_FA = { cutting: "واحدهای تولیدی و کارگاه‌های برش ورق فلزی", welding: "کارگاه‌های جوش دقیق و قطعه‌سازی", marking: "واحدهای تولیدی و مراکز حکاکی", cleaning: "کارگاه‌های آماده‌سازی سطح و تعمیرات", source: "پروژه‌های ساخت، ارتقا و تعمیر دستگاه", head: "واحدهای نگهداری و ارتقای دستگاه", parts: "پروژه‌های نصب و نگهداری", consumables: "اپراتورها و واحدهای نگهداری" };

  var CT010_ADVISORY = "انتخاب درست زمانی است که دستگاهی که انتخاب شده با نیاز واقعی تولید شما هماهنگ باشد. برای انتخاب دستگاه برش لیزر، ابتدا جنس و ضخامت ورق، تیراژ تولید را مشخص کنید. سپس کیفیت دستگاه، هزینه نگهداری و خدمات پس از فروش را در کنار قیمت بررسی کنید. دستگاه برش لیزر فایبر تک‌میز 3015 با توان ۳۰۰۰ وات، گزینه‌ای کاربردی برای واحدهای تولیدی و کارگاه‌های برش ورق فلزی است. پیکربندی مهندسی‌شده و قطعات باکیفیت، برای برش پایدار و دقیق در نظر گرفته شده‌اند. سهند لیزر این دستگاه را همراه با گارانتی، نصب و آموزش، تأمین قطعات و پشتیبانی تخصصی عرضه می‌کند؛ تا مشتری علاوه بر کیفیت دستگاه، از خدمات قابل اتکا نیز برخوردار باشد.";
  var CT010_AUDIENCE = "این دستگاه برای شرکت‌های تولیدی، صنایع ورق‌کاری و مراکز خدمات برش لیزری طراحی و تولید شده است که نیاز به برش ورق‌های نازک تا ضخامت متوسط داشته و قیمت دستگاه برش لیزر برای آن‌ها اهمیت دارد.";
  var CT010_CHASSIS = "شاسی یا میز دستگاه برش لیزر از پروفیل آهن ضخیم ساخته شده است. طراحی اصولی شاسی، جوشکاری مهندسی و مونتاژ دقیق قطعات، تضمین‌کنندهٔ دقت عملکرد دستگاه برای سال‌های طولانی است. شاسی توسط کوره‌های دقیق تنش‌گیری شده و به‌وسیلهٔ ماشین کف‌تراش ۵ محور با دقت ۰٫۰۲ میلی‌متر ماشین‌کاری می‌شود.";
  var CT010_BRIDGE = "استفاده از پروفیل آلومینیوم صنعتی با گرید هوایی، ماشین‌کاری‌شده و بسیار دقیق و محکم، به منظور کاهش وزن محور حرکتی و افزایش سرعت و شتاب حرکت دستگاه، بدون افت کیفیت و دقت دستگاه در طولانی‌مدت.";

  function advisoryFa(p, c, model, ps){
    if (p.code === "CT-010") return CT010_ADVISORY;
    return c.positioning + " " + c.advisory + " «" + p.name + "» با توان " + ps + " گزینه‌ای برای " + (AUD_SHORT_FA[p.cat] || "کاربرد صنعتی") + " است؛ سهند لیزر آن را همراه با گارانتی، نصب و آموزش، تأمین قطعات و پشتیبانی تخصصی عرضه می‌کند.";
  }
  function advisoryEn(p, c, model, ps){
    return c.positioning + " " + c.advisory + " The " + (EN_NAMES[p.code] || p.name) + " with " + ps + " is an option for " + catLabel(p.cat, "en").toLowerCase() + " users; Sahand Laser supplies it with warranty, installation, training, parts and technical support.";
  }

  function introFa(p, c, model, ps, work, fam){
    var p1 = p.summary || "";
    var p2;
    if (p.code === "CT-010") {
      p2 = "دستگاه برش لیزر فایبر تک‌میز 3015 با توان " + ps + (work ? " و محدودهٔ کاری " + fa(work) + " میلی‌متر" : "") + "، گزینه‌ای کاربردی برای واحدهای تولیدی و کارگاه‌های برش ورق فلزی است. پیکربندی مهندسی‌شده و قطعات باکیفیت، برای برش پایدار و دقیق در نظر گرفته شده‌اند.";
    } else {
      p2 = "این محصول با توان " + ps + (work ? " و محدودهٔ کاری " + fa(work) + " میلی‌متر" : "") + (fam ? " در ساختار " + fam : "") + " عرضه می‌شود. " + (p.detailDescription || "");
    }
    var p3 = c.intro;
    var p4 = "سهند لیزر این محصول را همراه با گارانتی، نصب و راه‌اندازی، آموزش اپراتور، تأمین قطعات و پشتیبانی تخصصی عرضه می‌کند.";
    return [p1, p2, p3, p4].filter(Boolean);
  }
  function introEn(p, c, model, ps, work, fam){
    var p1 = (EN_NAMES[p.code] || p.name) + " — " + catLabel(p.cat, "en") + ".";
    var p2 = "This product is offered with " + ps + (work ? " and a " + work + " mm working area" : "") + (fam ? " in a " + fam + " configuration" : "") + ".";
    var p3 = c.intro;
    var p4 = "Sahand Laser supplies this product with warranty, installation and commissioning, operator training, parts and technical support.";
    return [p1, p2, p3, p4];
  }

  function specsFa(p){
    var rows = [["کد محصول", p.code], ["نام محصول", p.name], ["خانواده", catLabel(p.cat, "fa")]];
    var m = modelOf(p); if (m) rows.push(["مدل", m]);
    rows.push(["توان", powerTextFa(p)]);
    var w = workingOf(p); if (w) rows.push(["محدودهٔ کاری", fa(w) + " میلی‌متر"]);
    var f = famOf(p); if (f) rows.push(["ساختار", famLabel(p, "fa")]);
    (p.specs || []).forEach(function (s) { rows.push([s[0], s[1]]); });
    return rows;
  }
  function specsEn(p){
    var rows = [["Product code", p.code], ["Product", EN_NAMES[p.code] || p.name], ["Family", catLabel(p.cat, "en")]];
    var m = modelOf(p); if (m) rows.push(["Model", m]);
    var w = powerOf(p); if (w) rows.push(["Power", w >= 1000 ? (w / 1000) + " kW" : w + " W"]);
    var wa = workingOf(p); if (wa) rows.push(["Working area", wa + " mm"]);
    var f = famOf(p); if (f) rows.push(["Configuration", famLabel(p, "en")]);
    rows.push(["Detailed datasheet", "Full manufacturer specifications available on request"]);
    return rows;
  }

  function docsFa(p){
    return [
      { t: "کاتالوگ و مستندات فنی", d: "دانلود کاتالوگ، دفترچه و فایل‌های فنی مرتبط", href: "downloads.html" },
      { t: "اطلس فنی و واژه‌نامه", d: "شناخت اجزا، عیب‌یابی و اصطلاحات تخصصی", href: "atlas.html" },
      { t: "راهنمای انتخاب دستگاه", d: "مسیر انتخاب مرحله‌ای بر اساس کاربرد", href: "chooser.html?use=" + p.cat },
      { t: "استعلام فنی این محصول", d: "ارسال نیاز و دریافت قیمت و پیکربندی", href: "contact.html?product=" + encodeURIComponent(p.code) }
    ];
  }
  function docsEn(p){
    return [
      { t: "Catalogue & technical documents", d: "Download catalogue, manuals and related technical files", href: "downloads.html" },
      { t: "Technical atlas & glossary", d: "Components, troubleshooting and technical terms", href: "atlas.html" },
      { t: "Selection guide", d: "Step-by-step selection path by application", href: "chooser.html?use=" + p.cat },
      { t: "Request a technical quote", d: "Send your requirement and receive price and configuration", href: "contact.html?product=" + encodeURIComponent(p.code) }
    ];
  }

  function faqFa(p, c){
    return c.faq.concat([["قیمت و شرایط خرید چگونه اعلام می‌شود؟", "قیمت بر اساس مدل، توان، پیکربندی و نرخ روز اعلام می‌شود؛ برای دریافت قیمت و موجودی، کد محصول و نیاز کارتان را ارسال کنید."]]);
  }
  function faqEn(p, c){
    return c.faq.concat([["How are price and purchase terms announced?", "Price depends on model, power, configuration and the current rate; send the product code and your requirement for price and availability."]]);
  }

  function buildFa(p){
    var c = CAT_FA[p.cat] || CAT_FA.cutting;
    var model = modelOf(p) || p.code, ps = powerShort(p, "fa"), work = workingOf(p), fam = famLabel(p, "fa");
    var isCT010 = p.code === "CT-010";
    var audience = isCT010 ? CT010_AUDIENCE : c.audience;
    var chassis = isCT010 ? CT010_CHASSIS : (c.chassis + (p.cat === "cutting" ? " ساختار این مدل: " + fam + (work ? " با محدودهٔ کاری " + fa(work) + " میلی‌متر" : "") + "." : ""));
    var bridge = isCT010 ? CT010_BRIDGE : c.bridge;
    var comps = compsFa(p).slice(0, 8).map(function (x) { return { t: x.name, d: x.role, k: x.pick }; });
    var slogan;
    if (p.cat === "parts" && !/CWFL|HL-/i.test(model)) slogan = "قطعهٔ جانبی " + model + "؛ سازگاری با دستگاه شما";
    else if (p.cat === "head" && /^CTRL/i.test(model)) slogan = "کنترلر " + model + "؛ هماهنگی حرکت و پارامترها";
    else if (p.cat === "head" && /^CP-CERAMIC/i.test(model)) slogan = "سرامیک هد برش؛ نگهدارندهٔ نازل و عایق";
    else slogan = c.slogan.replace("{model}", model).replace("{power}", ps).replace("{family}", fam);
    return {
      name: p.name,
      slogan: slogan,
      advisory: advisoryFa(p, c, model, ps),
      intro: introFa(p, c, model, ps, work, fam),
      audience: audience,
      chassis: chassis,
      bridge: bridge,
      guide: c.guide,
      infrastructure: installFa(p).join("؛ ") + ". رعایت دستور کارخانه و مقررات ایمنی محلی مقدم است.",
      specs: specsFa(p),
      features: comps,
      applications: (p.applications || []).slice(),
      install: installFa(p),
      warranty: WARRANTY_FA.map(function (x) { return { t: x[0], d: x[1] }; }),
      buy: BUY_FA.map(function (x) { return { t: x[0], d: x[1] }; }),
      docs: docsFa(p),
      faq: faqFa(p, c),
      seo: {
        title: p.name + " | " + catLabel(p.cat, "fa") + " | سهند لیزر",
        description: (p.name + "؛ " + p.summary + " مشخصات فنی، کاربردها، الزامات نصب و خدمات پس از فروش. سهند لیزر.").slice(0, 200),
        keywords: (p.keywords || []).concat([catLabel(p.cat, "fa"), "سهند لیزر"])
      }
    };
  }

  function buildEn(p){
    var c = CAT_EN[p.cat] || CAT_EN.cutting;
    var model = modelOf(p) || p.code, ps = powerShort(p, "en"), work = workingOf(p), fam = famLabel(p, "en");
    var names = compsEn(p).slice(0, 8).map(function (n) { return { t: n, d: "Key component of the " + catLabel(p.cat, "en").toLowerCase() + " system; selection must match the model and application.", k: "Verify compatibility with the exact model before ordering." }; });
    return {
      name: EN_NAMES[p.code] || p.name,
      slogan: c.slogan.replace("{model}", model).replace("{power}", ps).replace("{family}", fam),
      advisory: advisoryEn(p, c, model, ps),
      intro: introEn(p, c, model, ps, work, fam),
      audience: c.audience,
      chassis: c.chassis,
      bridge: c.bridge,
      guide: c.guide,
      infrastructure: installEn(p).join("; ") + ". Manufacturer instructions and local safety regulations take precedence.",
      specs: specsEn(p),
      features: names,
      applications: (p.applications || []).slice(0, 4),
      install: installEn(p),
      warranty: WARRANTY_EN.map(function (x) { return { t: x[0], d: x[1] }; }),
      buy: BUY_EN.map(function (x) { return { t: x[0], d: x[1] }; }),
      docs: docsEn(p),
      faq: faqEn(p, c),
      seo: {
        title: (EN_NAMES[p.code] || p.name) + " | " + catLabel(p.cat, "en") + " | Sahand Laser",
        description: ((EN_NAMES[p.code] || p.name) + " — " + catLabel(p.cat, "en") + " by Sahand Laser. Specifications, applications, installation requirements and after-sales service.").slice(0, 200),
        keywords: [EN_NAMES[p.code] || p.name, catLabel(p.cat, "en"), "Sahand Laser"]
      }
    };
  }

  var cache = {};
  function get(code){
    if (cache[code]) return cache[code];
    var p = products.filter(function (x) { return x.code === code; })[0];
    if (!p) return null;
    cache[code] = { fa: buildFa(p), en: buildEn(p) };
    return cache[code];
  }
  window.SAHAND_CONTENT = { get: get, build: function (p) { return { fa: buildFa(p), en: buildEn(p) }; }, names: EN_NAMES };
})();
