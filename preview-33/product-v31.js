/* preview-31 — صفحهٔ محصول مهندسی مطابق مرجع مدیریت
   برای همهٔ محصولات کاتالوگ؛ داده‌ها از data.js + selection-data.js + tech-data.js */
(function () {
  "use strict";
  if (window.__SAHAND_PV31_LOADED) return;
  window.__SAHAND_PV31_LOADED = true;

  var D = window.SAHAND_DATA || {};
  var S = window.SAHAND_SELECTION || {};
  var T = window.SAHAND_TECH || {};
  var products = D.products || [];
  var TEL = "+983131320012", TEL_FA = "۰۳۱ ۳۱۳۲ ۰۰۱۲", WA = "https://wa.me/989125855548";
  var EXPLODED_VIEWS = { cutting:"assets/exploded-view/cutting-v1.jpg", welding:"assets/exploded-view/welding-v1.jpg", marking:"assets/exploded-view/marking-v1.jpg", cleaning:"assets/exploded-view/cleaning-v1.jpg", source:"assets/exploded-view/source-v1.jpg", head:"assets/exploded-view/head-v1.jpg", parts:"assets/exploded-view/chiller-v1.jpg", consumables:"assets/exploded-view/consumables-v1.jpg" };
  var EXPLODED_PRODUCT_VIEWS = {
    "CT-001":"assets/exploded-view/products/CT-001-v1.jpg", "CT-002":"assets/exploded-view/products/CT-002-v1.jpg", "CT-003":"assets/exploded-view/products/CT-003-v1.jpg", "CT-004":"assets/exploded-view/products/CT-004-DZ3015S-v1.webp", "CT-005":"assets/exploded-view/products/CT-005-v1.jpg", "CT-006":"assets/exploded-view/products/CT-006-v1.jpg", "CT-007":"assets/exploded-view/products/CT-007-v1.jpg", "CT-008":"assets/exploded-view/products/CT-008-v1.jpg", "CT-009":"assets/exploded-view/products/CT-009-v1.jpg", "CT-010":"assets/exploded-view/products/CT-010-v1.jpg", "CT-011":"assets/exploded-view/products/CT-011-v1.jpg", "CT-012":"assets/exploded-view/products/CT-012-v1.jpg", "CT-013":"assets/exploded-view/products/CT-013-v1.jpg",
    "WL-001":"assets/exploded-view/products/WL-001-v1.jpg", "WL-002":"assets/exploded-view/products/WL-002-v1.jpg", "WL-003":"assets/exploded-view/products/WL-003-v1.jpg", "WL-004":"assets/exploded-view/products/WL-004-v1.jpg", "WL-005":"assets/exploded-view/products/WL-005-v1.jpg", "WL-006":"assets/exploded-view/products/WL-006-v1.jpg", "WL-007":"assets/exploded-view/products/WL-007-v1.jpg", "WL-008":"assets/exploded-view/products/WL-008-v1.jpg", "WL-009":"assets/exploded-view/products/WL-009-v1.jpg", "WL-010":"assets/exploded-view/products/WL-010-v1.jpg", "WELD-1500":"assets/exploded-view/products/WELD-1500-v1.jpg", "WELD-2000":"assets/exploded-view/products/WELD-2000-v1.jpg", "WELD-3000":"assets/exploded-view/products/WELD-3000-v1.jpg"
  };
  var EXPLODED_PRODUCT_SPOTS = {
    cutting:[[14,60],[55,14],[85,20],[20,18],[50,62],[87,68],[42,90],[89,50]],
    welding:[[18,24],[48,12],[84,72],[86,25],[61,14],[85,50],[18,70],[50,51]]
  };
  var EXPLODED_PRODUCT_SPOTS_BY_CODE = {
    "CT-003":[[12,20],[35,10],[13,44],[60,16],[52,54],[13,78],[88,20],[74,80]],
    "CT-006":[[14,60],[51,12],[90,16],[20,20],[52,50],[86,67],[50,83]],
    "CT-007":[[14,58],[53,17],[87,16],[22,18],[53,52],[86,68],[70,48]],
    "CT-009":[[14,75],[50,14],[84,20],[24,19],[53,53],[86,71],[42,82],[86,44]],
    "CT-011":[[14,66],[51,11],[86,18],[21,20],[52,52],[86,71],[41,82],[49,48]],
    "CT-008":[[14,58],[52,12],[88,20],[20,18],[50,54],[86,70],[42,89],[51,52]],
    "CT-012":[[14,58],[52,12],[88,20],[20,18],[50,54],[86,70],[42,89],[51,52]],
    "WL-003":[[16,24],[48,12],[16,70],[86,25],[61,14],[85,50],[18,70]],
    "WL-005":[[18,27],[84,26],[18,66],[51,17],[65,84],[86,51],[84,42]],
    "WL-008":[[15,35],[80,22],[16,72],[86,50],[50,84],[86,79],[50,54]],
    "WL-009":[[16,23],[51,18],[16,51],[86,52],[26,83],[82,44],[82,78]]
  };
  var EXPLODED_SPOTS = {
    cutting:[[7,37],[50,42],[82,44],[50,54],[69,79],[21,48],[91,51],[12,80]],
    welding:[[50,31],[17,71],[28,61],[71,62],[89,62],[41,76],[57,83],[88,79]],
    marking:[[43,31],[18,74],[72,29],[25,84],[87,39],[62,83],[82,79],[51,48]],
    cleaning:[[50,37],[17,75],[20,45],[77,40],[44,85],[82,78],[62,75],[36,58]],
    source:[[43,45],[25,76],[57,79],[79,78],[80,37],[49,85],[16,50],[65,49]],
    head:[[16,51],[47,62],[63,61],[82,61],[70,79],[34,62],[54,77],[87,50]],
    parts:[[48,51],[18,53],[83,32],[81,75],[65,73],[21,53],[60,24],[50,81]],
    consumables:[[12,50],[40,50],[62,50],[88,50],[54,50],[29,50],[73,50],[48,50]]
  };

  function E(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fa(s){ return String(s == null ? "" : s).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[+d]; }); }
  function modelOf(p){
    var pm = S.powerMap && S.powerMap[p.code]; if (pm && pm.model) return pm.model;
    var m = String(p.name || "").match(/(?:SH|DZ|QG|CWFL-|HL-|RFL-|FSCUT|BM|BT|ITV|QCW)[A-Z\d./-]*/i);
    return m ? m[0] : "";
  }
  function powerText(p){
    var pm = S.powerMap && S.powerMap[p.code];
    if (pm && pm.power) return pm.power >= 1000 ? fa(pm.power / 1000) + " کیلووات (" + fa(pm.power) + " وات)" : fa(pm.power) + " وات";
    var m = String(p.name || "").match(/(\d[\d,]*)\s*وات/);
    if (m) return fa(m[1]) + " وات";
    var sp = (p.specs || []).filter(function (x) { return /توان/.test(x[0]); })[0];
    return sp ? sp[1] : "طبق پیکربندی سفارش";
  }
  function powerOf(p){
    var pm = S.powerMap && S.powerMap[p.code];
    if (pm && Number(pm.power)) return Number(pm.power);
    var match = String(p.name || "").match(/(\d[\d,]*)\s*(?:کیلووات|kW)/i);
    if (match) return Number(match[1].replace(/,/g, "")) * 1000;
    match = String(p.name || "").match(/(\d[\d,]*)\s*وات/i);
    return match ? Number(match[1].replace(/,/g, "")) : 0;
  }
  function workingText(p){
    if (p.cat !== "cutting") { var a = (p.applications || [])[0]; return a || "طبق کاربرد"; }
    var n = String(p.name || "");
    var m1 = n.match(/(\d{3,4})\s*[*x×]\s*(\d{3,4})/);
    if (m1) return fa(m1[1]) + " × " + fa(m1[2]) + " میلی‌متر";
    var md = modelOf(p);
    var m2 = md && md.match(/(\d{2})(\d{2})/);
    if (m2) {
      var L = parseInt(m2[1], 10) * 100, W = parseInt(m2[2], 10) * 100;
      if (L >= 1000 && W >= 500 && W <= 6000) return fa(L) + " × " + fa(W) + " میلی‌متر";
    }
    var sp = (p.specs || []).filter(function (x) { return /محدوده|ابعاد|طول/.test(x[0]); })[0];
    return sp ? sp[1] : "طبق پیکربندی سفارش";
  }
  function structureText(p){
    var n = String(p.name || "");
    var pick = [["ترکیبی","ترکیبی ورق و لوله"],["روتاری","روتاری"],["لوله","لوله‌بر"],["کابین","کابین‌دار"],["دومیز","دومیز"],["دو میز","دومیز"],["تک‌میز","تک‌میز"],["تک میز","تک‌میز"],["پرتابل","پرتابل"],["رومیزی","رومیزی"],["دستی","دستی"],["اوتوماتیک","اوتوماتیک"],["نیمه‌خودکار","نیمه‌خودکار"]];
    for (var i = 0; i < pick.length; i++) if (n.indexOf(pick[i][0]) !== -1) return pick[i][1];
    if (p.cat === "cutting") return "تک‌میز/دومیز";
    if (p.cat === "welding") return "دستی و تجهیزاتی";
    if (p.cat === "marking") return "میزدار/پرتابل";
    return "ماژول صنعتی";
  }
  function catLabel(cat){ var pm = {cutting:"برش لیزر فایبر",welding:"جوش لیزر فایبر",marking:"حکاکی و مارکینگ",cleaning:"تمیزکاری لیزری",source:"سورس لیزر",head:"هد و کنترلر",parts:"چیلر و قطعات",consumables:"نازل و مواد مصرفی"}; return pm[cat] || "تجهیزات لیزر"; }

  /* ---------------- محتوای تخصصی هر خانواده ---------------- */
  var CAT = {
    cutting: {
      en: "FIBER LASER CUTTING",
      positioning: "انتخاب درست زمانی است که دستگاه با نیاز واقعی تولید شما هماهنگ باشد.",
      advisory: "برای انتخاب دستگاه برش لیزر، ابتدا جنس و ضخامت ورق و تیراژ تولید را مشخص کنید؛ سپس کیفیت برش، پایداری عملکرد، هزینهٔ نگهداری و خدمات پس از فروش را در کنار قیمت بررسی کنید.",
      intro: "کیفیت برش فایبر حاصل هماهنگی توان، سرعت، فوکوس، فاصلهٔ هد، نازل و گاز کمکی است. یک تنظیم که برای یک جنس و ضخامت جواب داده، نسخهٔ عمومی برای جنس یا دستگاه دیگر نیست.",
      audience: "کارگاه‌های شیت‌متال، واحدهای تولیدی، تابلو برق و قطعه‌سازی، صنایع ورق‌کاری و مراکز خدمات برش لیزری؛ با تأکید بر تناسب قیمت و عملکرد.",
      chassis: "شاسی فولادی جوش‌کاری‌شدهٔ صنعتی با تنش‌گیری حرارتی و ماشین‌کاری دقیق؛ تخت ثابت یا تعویض‌شونده متناسب با تیراژ و ابعاد ورق.",
      bridge: "پل آلومینیومی صنعتی با وزن بهینه برای افزایش سرعت و شتاب حرکت، کاهش لرزش و تکرارپذیری مسیر برش.",
      speedTitle: "جداول سرعت و توان برش",
      speedLead: "جدول‌های پارامتر برش فولاد کربنی و مستیل برای دستگاه‌های ۳ تا ۲۰ کیلووات، بر پایهٔ دفترچهٔ راهنمای دستگاه برش لیزر فایبر سهند. این مقادیر «کمینهٔ تنظیمات» و نقطهٔ شروع هستند و باید با آزمون روی قطعهٔ واقعی تأیید شوند.",
      guide: "جنس و ضخامت ورق، ابعاد و تیراژ، نیاز به برش لوله یا مقاطع، نوع گاز کمکی و زیرساخت برق و تهویه را از قبل مشخص کنید. برای ضخامت‌های بالا، توان، فوکوس و گاز باید با هم تنظیم شوند.",
      faq: [
        ["چه توانی برای ورق من مناسب است؟", "توان را با جنس و ضخامت ورق و سرعت هدف انتخاب کنید؛ جدول توان همین صفحه نقطهٔ شروع است و انتخاب نهایی باید با بررسی فنی و آزمون نمونه انجام شود."],
        ["گاز اکسیژن یا نیتروژن؟", "اکسیژن برای ورق کربنی و سرعت بالا، نیتروژن برای لبهٔ تمیز و استیل و آلومینیوم. نوع و فشار گاز باید از جدول همان مدل گرفته شود."],
        ["محدودهٔ کاری و ابعاد ورق؟", "محدودهٔ کاری از مدل دستگاه تعیین می‌شود؛ برای ورق بزرگ‌تر از ۱۵۰۰×۳۰۰۰ مدل‌های دومیز یا فرمت بزرگ‌تر مناسب‌ترند."],
        ["تعویض نازل و پنجرهٔ محافظ هر چند وقت؟", "بازهٔ تعویض به کارکرد و آلودگی محیط بستگی دارد؛ در صورت افت کیفیت یا سوختگی لبه، نازل و اپتیک را بررسی کنید."],
        ["خدمات نصب و آموزش شامل چه چیزهایی است؟", "نصب و راه‌اندازی، آموزش اپراتور، تنظیم پارامترهای اولیه و تأمین قطعات و پشتیبانی فنی، بخشی از خدمات سهند لیزر است."]
      ]
    },
    welding: {
      en: "FIBER LASER WELDING",
      positioning: "جوش لیزر، اتصال دقیق و کم‌حرارت را برای قطعات فلزی ممکن می‌کند.",
      advisory: "برای جوش، ابتدا ضخامت و جنس قطعه، نوع اتصال و نیاز به پرداخت ثانویه را مشخص کنید؛ سپس توان سورس، هد جوش، گاز محافظ و خنک‌کاری را تطبیق دهید.",
      intro: "جوش لیزر با تمرکز انرژی در ناحیهٔ کوچک، اعوجاج کمتر و نفوذ کنترل‌شده‌تری نسبت به روش‌های سنتی فراهم می‌کند. موفقیت کار به توان، سرعت حرکت، گاز محافظ و آماده‌سازی سطح بستگی دارد.",
      audience: "صنایع فلزی، قطعه‌سازی، تعمیرات و بازسازی، تابلو برق، قالب و ابزار، و کارگاه‌های جوش دقیق.",
      chassis: "ساختار جمع‌وجور و قابل جابه‌جایی یا نیمه‌صنعتی؛ بدنهٔ مقاوم برای کار پیوسته و امکان استقرار در میز کار یا بازو.",
      bridge: "هد دستی سبک با نازل و سیم تغذیهٔ قابل تنظیم؛ سیستم خنک‌کاری آبی برای کارکرد پیوسته.",
      speedTitle: "توان و مدل‌های همین خانواده",
      speedLead: "توان سورس جوش باید با ضخامت قطعه، نوع اتصال و سرعت هدف تطبیق داده شود.",
      guide: "ضخامت و جنس قطعه، نوع اتصال (دکمه‌ای، لب‌به‌لب، گوشه‌ای)، نیاز به سیم پرکننده و گاز محافظ را مشخص کنید؛ برای قطعات بازتابنده، آینه و اپتیک مناسب را بررسی کنید.",
      faq: [
        ["جوش لیزر برای چه ضخامتی مناسب است؟", "بسته به توان و نوع اتصال، جوش لیزر برای ضخامت‌های نازک تا متوسط مناسب است؛ برای ضخامت بالاتر باید توان و روش اتصال با بررسی فنی تطبیق داده شود."],
        ["گاز محافظ چه گازی استفاده می‌شود؟", "بسته به جنس قطعه، نیتروژن یا آرگون و ترکیب‌های آن؛ انتخاب نهایی باید با نمونهٔ واقعی آزمون شود."],
        ["نیاز به پرداخت بعد از جوش هست؟", "جوش لیزر به‌دلیل تمرکز حرارت، اعوجاج و نیاز به پرداخت را کاهش می‌دهد؛ اما کیفیت نهایی به تنظیمات و آماده‌سازی سطح وابسته است."],
        ["دستی است یا رباتیک؟", "مدل‌های دستی برای کارهای متنوع و جابه‌جایی مناسب‌ترند؛ برای تولید انبوه می‌توان کنترل و بازوی مکانیکی را بررسی کرد."],
        ["خنک‌کاری چگونه تأمین می‌شود؟", "خنک‌کاری آبی داخلی یا چیلر بیرونی، بسته به توان سورس و کارکرد پیوسته؛ الزامات آن را از دستور کارخانه بگیرید."]
      ]
    },
    marking: {
      en: "FIBER LASER MARKING",
      positioning: "نشانه‌گذاری پایدار بدون تماس، برای شناسایی و رهگیری محصول.",
      advisory: "برای حکاکی، جنس سطح، ابعاد طرح، عمق و سرعت موردنیاز را مشخص کنید؛ سپس توان سورس، لنز و هد اسکن و میز قطعه را تطبیق دهید.",
      intro: "حکاکی و مارکینگ لیزری بدون تماس با قطعه، نشانه‌گذاری دائمی و خوانا ایجاد می‌کند. کیفیت حاصل ترکیب توان، لنز، فاصلهٔ کانونی و تنظیمات نرم‌افزار است.",
      audience: "صنایع تولیدی و قطعه‌سازی، ابزار و یراق، تابلو برق و پلاک‌سازی، قطعات خودرو، و مراکز خدمات حکاکی.",
      chassis: "بدنهٔ رومیزی یا پرتابل با میز کار قابل تنظیم؛ ساختار پایدار برای تکرارپذیری طرح‌ها.",
      bridge: "هد اسکن (گالو) با لنز متناسب و کنترل‌کنندهٔ نرم‌افزاری؛ ارتفاع و فاصلهٔ کانونی قابل تنظیم.",
      speedTitle: "توان و مدل‌های همین خانواده",
      speedLead: "توان و لنز، سرعت و عمق نشانه‌گذاری را تعیین می‌کنند؛ برای سطوح حساس، توان کمتر و تنظیمات دقیق‌تر لازم است.",
      guide: "جنس سطح (فلز، رنگ، پلاستیک، پوشش)، ابعاد و محتوای طرح، عمق و رنگ‌نتیجهٔ موردنیاز، و ابعاد قطعه را مشخص کنید.",
      faq: [
        ["حکاکی روی چه موادی انجام می‌شود؟", "روی فلزات و بسیاری از پوشش‌ها و سطوح صنعتی؛ برای مواد حساس، فناوری و طول موج مناسب باید بررسی شود."],
        ["تفاوت حکاکی و مارکینگ عمیق؟", "حکاکی سطحی برای نشانه‌گذاری و رهگیری، و مارکینگ عمیق برای اثر ماندگارتر؛ انتخاب به کاربرد و تنظیمات بستگی دارد."],
        ["لنز مناسب چگونه انتخاب می‌شود؟", "بر اساس اندازهٔ میدان کار و دقت موردنیاز؛ میدان بزرگ‌تر و دقت کمتر یا میدان کوچک‌تر و دقت بالاتر."],
        ["برای قطعات متعدد، میز یا فیکسچر لازم است؟", "برای تکرارپذیری در تیراژ، فیکسچر یا میز با قید ارتفاع به‌دست‌آوردن نتیجهٔ یکنواخت کمک می‌کند."],
        ["نرم‌افزار چه ورودی‌هایی می‌گیرد؟", "معمولاً فایل‌های برداری/تصویری و متن؛ سازگاری نرم‌افزار با نیاز کار باید بررسی شود."]
      ]
    },
    cleaning: {
      en: "LASER CLEANING",
      positioning: "پاک‌سازی دقیق و بدون سایش برای سطوح صنعتی.",
      advisory: "برای تمیزکاری، نوع آلودگی، جنس پایه، حساسیت سطح و سرعت هدف را مشخص کنید؛ سپس توان پالسی، هد و روش حرکت را تطبیق دهید.",
      intro: "تمیزکاری لیزری با تبخیر یا جداکردن لایهٔ آلودگی، بدون سایش مکانیکی و مواد شیمیایی انجام می‌شود. نتیجه به نوع آلودگی، توان و سرعت حرکت بستگی دارد.",
      audience: "صنایع فلزی و قالب‌سازی، تعمیرات و نگهداری، آماده‌سازی سطح پیش از جوش یا رنگ، و پاک‌سازی قطعات صنعتی.",
      chassis: "بدنهٔ جمع‌وجور یا پرتابل با سیستم خنک‌کاری و قابلیت استقرار در کارگاه.",
      bridge: "هد تمیزکاری دستی با نازل و مکش دود؛ کنترل توان و الگوی حرکت اپراتور.",
      speedTitle: "توان و مدل‌های همین خانواده",
      speedLead: "توان تمیزکاری با نوع آلودگی و حساسیت سطح تطبیق داده می‌شود؛ برای سطوح حساس از توان کمتر و تعداد پاس بیشتر استفاده می‌شود.",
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
      en: "FIBER LASER SOURCE",
      positioning: "سورس، قلب کیفیت و پایداری دستگاه لیزر است.",
      advisory: "تطبیق توان، کیفیت پرتو، رابط و سیستم خنک‌کاری سورس با دستگاه و کاربرد، پیش از خرید ضروری است.",
      intro: "سورس فایبر انرژی الکتریکی را به پرتو لیزر تبدیل می‌کند و توان، کیفیت پرتو و پایداری آن، سقف عملکرد دستگاه را تعیین می‌کند.",
      audience: "سازندگان دستگاه، واحدهای نگهداری و تعمیر، و پروژه‌های ارتقا یا جایگزینی سورس.",
      chassis: "ماژول صنعتی با بدنهٔ فلزی، سیستم خنک‌کاری و رابط فیبر استاندارد.",
      bridge: "رابط فیبر و کانکتور استاندارد، همراه با ماژول کنترل و ارتباط با کنترلر دستگاه.",
      speedTitle: "توان و مدل‌های همین خانواده",
      speedLead: "توان سورس و کیفیت پرتو، سقف ضخامت و سرعت برش یا جوش را تعیین می‌کند.",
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
      en: "LASER HEAD & CONTROLLER",
      positioning: "هد و کنترلر، دقت و تکرارپذیری مسیر لیزر را می‌سازند.",
      advisory: "سازگاری هد با توان سورس، رابط، اپتیک و کنترل ارتفاع، پیش از خرید یا جایگزینی باید تأیید شود.",
      intro: "هد پرتو را متمرکز و هدایت می‌کند و کنترلر، حرکت و پارامترها را هماهنگ می‌سازد. ظاهر یکسان کافی نیست؛ سازگاری فنی تعیین‌کننده است.",
      audience: "واحدهای نگهداری و تعمیر، سرویس‌کاران دستگاه لیزر، و پروژه‌های ارتقا.",
      chassis: "بدنهٔ فلزی هد با مسیر اپتیک، نازل و سنسور ارتفاع؛ کنترلر ماژولار با واحدهای HMI و IO.",
      bridge: "رابط فیبر، گروه لنز، موتور فوکوس و سنسور فاصله؛ ارتباط کنترلر با سروو و سورس.",
      speedTitle: "سازگاری و مشخصات فنی",
      speedLead: "سازگاری هد و کنترلر با سورس، توان و اپتیک باید با مستندات همان مدل بررسی شود.",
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
      en: "CHILLER & COMPONENTS",
      positioning: "قطعات جانبی، پایداری و عمر دستگاه را تضمین می‌کنند.",
      advisory: "ظرفیت سرمایشی، ابعاد، رابط و سازگاری قطعه با دستگاه باید با نیاز واقعی و مشخصات سازنده تطبیق داده شود.",
      intro: "چیلر، منبع تغذیه، مکنده و سایر قطعات جانبی، شرایط پایدار کارکرد دستگاه را فراهم می‌کنند. انتخاب نادرست آن‌ها می‌تواند به افت کیفیت و خرابی منجر شود.",
      audience: "واحدهای نگهداری، پروژه‌های نصب و راه‌اندازی، و جایگزینی قطعات فرسوده.",
      chassis: "بدنهٔ فلزی یا محفظهٔ صنعتی با اتصالات و مدار کنترل.",
      bridge: "رابط‌های آب/برق/سیگنال و سازگاری با مدل دستگاه؛ ظرفیت متناسب با توان.",
      speedTitle: "سازگاری و مشخصات فنی",
      speedLead: "مشخصات قطعه باید با توان، ابعاد و شرایط کارکرد دستگاه تطبیق داده شود.",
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
      en: "NOZZLES & CONSUMABLES",
      positioning: "مواد مصرفی باکیفیت، کیفیت برش را پایدار نگه می‌دارند.",
      advisory: "نازل و لنز و شیشهٔ محافظ باید با هد، توان و گاز کمکی تطبیق داده شوند؛ کیفیت مصرفی مستقیماً روی نتیجهٔ برش اثر می‌گذارد.",
      intro: "نازل، شیشهٔ محافظ و لنز، قطعات مصرفی حساس دستگاه‌اند. افت کیفیت برش یا سوختگی لبه، اغلب نخستین نشانهٔ فرسودگی این قطعات است.",
      audience: "اپراتورها، واحدهای نگهداری، و مراکز خدمات برش لیزری.",
      chassis: "قطعهٔ مصرفی با ابعاد و جنس دقیق؛ ساخته‌شده برای تحمل حرارت و فشار گاز.",
      bridge: "رابط نازل/لنز با هد؛ ابعاد و قطر باید با مدل هد سازگار باشد.",
      speedTitle: "سازگاری و مشخصات فنی",
      speedLead: "ابعاد، جنس و شمارهٔ قطعهٔ مصرفی باید با هد و جدول قطعات همان مدل تطبیق داده شود.",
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
  function cat(c){ return CAT[c] || CAT.cutting; }

  /* ---------------- داده‌های کمکی ---------------- */
  function installOf(p){
    var list = (S.install || {})[p.cat];
    if (list && list.length) return list;
    return [
      "تأمین برق سه‌فاز متناسب با توان دستگاه و اتصال زمین مستقل",
      "فضای نصب به‌اندازهٔ ابعاد دستگاه به‌همراه فضای سرویس و بارگیری",
      "تهویه و مکش مناسب برای دود و ذرات فرایند",
      "دمای محیط کنترل‌شده و دور از گردوغبار و رطوبت"
    ];
  }
  function pvTable(caption, head, rows){
    if (!rows || !rows.length) return "";
    return '<div class="pv14-tablewrap"><table><caption style="caption-side:top;text-align:right;font-weight:700;color:#0b1727;padding:12px 14px">' + E(caption) + "</caption><thead><tr>" +
      head.map(function (h) { return "<th>" + E(h) + "</th>"; }).join("") +
      "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (c) { return '<td dir="auto">' + E(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }
  function familyRows(p){
    var pm = S.powerMap && S.powerMap[p.code];
    if (!pm) return null;
    var key = pm.family || pm.cat;
    var rows = Object.keys(S.powerMap).map(function (code) { return { code: code, v: S.powerMap[code] }; })
      .filter(function (x) { return x.v.cat === p.cat && ((x.v.family || x.v.cat) === key); })
      .sort(function (a, b) { return a.v.power - b.v.power; })
      .slice(0, 8)
      .map(function (x) { return [x.v.model || x.code, fa(x.v.power >= 1000 ? x.v.power / 1000 : x.v.power) + (x.v.power >= 1000 ? " کیلووات" : " وات"), catLabel(p.cat)]; });
    return rows.length > 1 ? rows : null;
  }
  function speedTableBlock(p){
    var c = cat(p.cat), html = "";
    var cp = p.cat === "cutting" ? (T.cuttingParams || null) : null;
    if (cp && cp.powers && cp.powers.length) {
      var chips = cp.powers.map(function (x) { return '<span class="pv14-power-chip">' + fa(x.kw) + " کیلووات</span>"; }).join("");
      var blocks = cp.powers.map(function (x) {
        var kw = fa(x.kw) + " کیلووات";
        return '<div class="pv14-speed-block"><details' + (x.kw === cp.powers[0].kw ? " open" : "") + "><summary>جدول پارامتر برش " + kw + "</summary><div class=\"pv14-speed-body\">" +
          pvTable(kw + " — فولاد کربنی (آهن)", cp.columns, x.carbon || []) +
          pvTable(kw + " — مستیل (استیل)", cp.columns, x.stainless || []) +
          "</div></details></div>";
      }).join("");
      var edge = cp.edge ? pvTable(cp.edge.caption, cp.edge.head, cp.edge.rows) : "";
      html = '<div class="pv14-speed-pick">' + chips + "</div>" + blocks + edge +
        (cp.note ? '<p class="pv14-note">' + E(cp.note) + "</p>" : "") +
        (cp.source ? '<p class="pv14-note">منبع: ' + E(cp.source) + "</p>" : "");
    } else if (S.powerTable && S.powerTable.rows) {
      html = pvTable("برآورد عمومی توان و ضخامت", S.powerTable.head, S.powerTable.rows.map(function (r) { return [fa(r.kw) + " کیلووات", fa(r.carbon), fa(r.stainless), fa(r.aluminum), fa(r.copper), fa(r.brass)]; })) +
        (S.powerTable.note ? '<p class="pv14-note">' + E(S.powerTable.note) + "</p>" : "") +
        (S.powerTable.source ? '<p class="pv14-note">منبع: ' + E(S.powerTable.source) + "</p>" : "");
    } else {
      var fam = familyRows(p);
      html = fam ? pvTable("توان و مدل‌های همین خانواده", ["مدل", "توان", "خانواده"], fam) : "";
    }
    if (!html) return "";
    return '<section id="pv14-speed"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">PERFORMANCE</span><h2>' + E(c.speedTitle) + "</h2><p>" + E(c.speedLead) + "</p></div>" + html + "</div></section>";
  }

  /* ---------------- بخش‌ها ---------------- */
﻿  function icon(name){
    var p = {
      power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
      area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="M4 9h16M9 4v16"/></svg>',
      structure: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 20V8l8-5 8 5v12"/><path d="M4 20h16M12 3v17"/></svg>',
      family: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>'
    };
    return p[name] || "";
  }
  function L(lang, f, e){ return lang === "en" ? e : f; }
  function contentOf(p){
    var c = window.SAHAND_CONTENT;
    if (c && c.get) { var x = c.get(p.code); if (x) return x; }
    return null;
  }
  function keySpecs(p, lang){
    return [
      [L(lang, "توان", "Power"), powerText(p), icon("power")],
      [p.cat === "cutting" ? L(lang, "محدودهٔ کاری", "Working area") : L(lang, "کاربرد اصلی", "Main use"), workingText(p), icon("area")],
      [L(lang, "ساختار", "Configuration"), structureText(p), icon("structure")],
      [L(lang, "خانواده", "Family"), catLabel(p.cat), icon("family")]
    ];
  }
  function langSwitch(lang){
    return '<div class="pv14-lang" role="group" aria-label="Language"><button type="button" data-pv-lang="fa"' + (lang === "fa" ? ' class="is-on"' : "") + '>فارسی</button><button type="button" data-pv-lang="en"' + (lang === "en" ? ' class="is-on"' : "") + '>English</button></div>';
  }
  function hero(p, C, lang){
    var c = cat(p.cat), model = modelOf(p) || p.code, specs = keySpecs(p, lang);
    var name = C && lang === "en" ? C.name : p.name;
    var slogan = C ? C.slogan : "";
    var lead = C && lang === "en" ? C.intro[0] : (c.positioning + " " + p.summary);
    return '<section class="pv14-hero"><div class="pv14-wrap"><div class="pv14-hero-grid">' +
      '<div class="pv14-hero-media"><div class="pv14-frame"><img src="' + E(p.image) + '" alt="' + E(name) + '" loading="eager" fetchpriority="high"></div>' +
        '<span class="pv14-model" style="margin-top:14px">' + E(model) + " <small>SAHAND LASER</small></span></div>" +
      '<div class="pv14-hero-copy"><div class="pv14-hero-top"><span class="pv14-eyebrow" style="color:#f5c518">' + E(c.en) + "</span>" + langSwitch(lang) + "</div>" +
      "<h1>" + E(name) + "</h1>" + (slogan ? '<p class="pv14-slogan">' + E(slogan) + "</p>" : "") +
      "<p>" + E(lead) + "</p>" +
      '<div class="pv14-hero-actions"><button class="pv14-btn pv14-btn-primary" data-quote="' + E(p.code) + '">' + L(lang, "استعلام و مشاورهٔ خرید", "Request a quote") + '</button><a class="pv14-btn pv14-btn-outline" href="#pv14-specs">' + L(lang, "مشاهدهٔ مشخصات فنی", "Technical specifications") + "</a></div>" +
      '<div class="pv14-hero-specs">' + specs.map(function (s) { return '<div class="pv14-hspec">' + s[2] + "<div><b>" + E(s[1]) + "</b><span>" + E(s[0]) + "</span></div></div>"; }).join("") + "</div></div>" +
      "</div></div>" +
      '<div class="pv14-hero-strip"><div class="pv14-wrap"><span>' + L(lang, "ساخت و پشتیبانی: ", "Built & supported by: ") + "<b>" + L(lang, "سهند لیزر", "Sahand Laser") + "</b></span><span>" + L(lang, "کد محصول: ", "Product code: ") + '<b dir="ltr">' + E(p.code) + "</b></span><span>" + L(lang, "خانواده: ", "Family: ") + "<b>" + E(catLabel(p.cat)) + "</b></span><span>" + L(lang, "مقادیر نهایی نیازمند تأیید فنی است", "Final values require technical confirmation") + "</span></div></div></section>";
  }
  function intro(p, C, lang){
    var c = cat(p.cat);
    var paras = C ? C.intro : [p.summary];
    var adv = C ? C.advisory : c.advisory;
    var points = lang === "en"
      ? ["Fit with your application and production flow before choosing a model", "Component quality and stable performance in daily operation", "Access to installation, training, parts and specialist service"]
      : ["تناسب با کاربرد و مسیر تولید شما، پیش از انتخاب مدل", "کیفیت قطعات و پایداری عملکرد در بهره‌برداری روزمره", "دسترسی به نصب، آموزش، قطعات و خدمات تخصصی"];
    return '<section id="pv14-intro"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">ABOUT THE MACHINE</span><h2>' + L(lang, "معرفی محصول و جایگاه آن", "Product introduction") + "</h2></div><div class=\"pv14-intro-grid\">" +
      '<div class="pv14-intro-text"><p class="lead">' + E(adv) + "</p>" +
      paras.slice(1).map(function (x) { return "<p>" + E(x) + "</p>"; }).join("") +
      '<ul class="pv14-pollist">' + points.map(function (x) { return "<li><i>✓</i><span>" + E(x) + "</span></li>"; }).join("") + "</ul></div>" +
      '<div class="pv14-intro-side"><div class="pv14-tagcard"><h3>' + L(lang, "جایگاه این محصول", "Positioning") + "</h3><p>" + E(lang === "en" && C ? C.intro[2] : c.intro) + "</p></div>" +
      '<div class="pv14-statrow"><div class="pv14-stat"><b>' + E(powerText(p)) + "</b><span>" + L(lang, "توان", "Power") + '</span></div><div class="pv14-stat"><b dir="ltr">' + E(modelOf(p) || p.code) + "</b><span>" + L(lang, "مدل", "Model") + '</span></div><div class="pv14-stat"><b>' + E(catLabel(p.cat)) + "</b><span>" + L(lang, "خانواده", "Family") + "</span></div></div></div>" +
      "</div></div></section>";
  }
  function idCard(p, C, lang){
    var c = cat(p.cat);
    var items = [
      [L(lang, "مشتریان هدف", "Target customers"), C ? C.audience : c.audience],
      [L(lang, "شاسی دستگاه", "Machine frame"), C ? C.chassis : c.chassis],
      [L(lang, "پل دستگاه", "Gantry"), C ? C.bridge : c.bridge],
      [L(lang, "زیرساخت و ایمنی", "Infrastructure & safety"), C ? C.infrastructure : installOf(p).join("؛ ")]
    ];
    var specs = C ? C.specs : [["کد محصول", p.code], ["خانواده", catLabel(p.cat)]];
    return '<section id="pv14-specs"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">ENGINEERING ID</span><h2>' + L(lang, "شناسنامهٔ فنی و مهندسی", "Engineering identity") + "</h2><p>" + L(lang, "مشخصات این دستگاه بر پایهٔ تجربهٔ تیم فنی سهند لیزر انتخاب شده است. امکان سفارش با قطعات و پیکربندی متفاوت، متناسب با نیاز مشتری، وجود دارد.", "These specifications are selected based on Sahand Laser engineering experience. The machine can be ordered with different parts and configurations to match customer needs.") + "</p></div>" +
      '<div class="pv14-id"><div class="pv14-id-top"><p>' + L(lang, "چهار محور اصلی شناسنامه را باز کنید؛ جدول مشخصات فنی در پایین همین بخش آمده است.", "Open the four identity axes; the technical specification table follows below.") + '</p></div><div class="pv14-id-items">' +
      items.map(function (x, i) { return '<div class="pv14-id-item"><details' + (i === 0 ? " open" : "") + "><summary><i>" + fa(i + 1) + "</i>" + E(x[0]) + "</summary><div class=\"pv14-id-body\">" + E(x[1]) + "</div></details></div>"; }).join("") +
      "</div></div>" +
      '<div class="pv14-specwrap"><h3>' + L(lang, "جدول مشخصات فنی", "Technical specifications") + "</h3>" + pvTable(L(lang, "مشخصات فنی ", "Specifications — ") + (lang === "en" && C ? C.name : p.name), [L(lang, "مشخصه", "Item"), L(lang, "مقدار", "Value")], specs) + "</div>" +
      "</div></section>";
  }
  function components(p, C, lang){
    var list = C ? C.features : ((S.components || {})[p.cat] || []).map(function (x) { return { t: x.name, d: x.role, k: x.pick }; });
    if (!list.length) return "";
    return '<section id="pv14-components"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">KNOW YOUR MACHINE</span><h2>' + L(lang, "اجزای دستگاه و مزایای آن‌ها", "Components and their advantages") + "</h2><p>" + L(lang, "تطبیق هر جزء با مدل، توان و کاربرد دستگاه، پیش از انتخاب اهمیت دارد.", "Matching each component with the model, power and application matters before selection.") + '</p></div><div class="pv14-comp">' +
      list.map(function (x, i) { return '<article class="pv14-comp-card"><span class="pv14-num">' + fa(String(i + 1).padStart(2, "0")) + "</span><h3>" + E(x.t) + "</h3><p>" + E(x.d) + '</p><div class="pv14-pick"><b>' + L(lang, "نکتهٔ انتخاب:", "Selection note:") + "</b> " + E(x.k || "") + "</div></article>"; }).join("") +
      "</div></div></section>";
  }
  function applications(p, C, lang){
    var apps = (C && C.applications && C.applications.length ? C.applications : (p.applications || []));
    if (!apps.length) apps = [L(lang, "کاربرد متناسب با این خانوادهٔ محصول", "Application matched to this product family")];
    var inds = (S.industries || []).filter(function (x) { return (x.cats || []).indexOf(p.cat) !== -1; }).slice(0, 6);
    return '<section id="pv14-applications"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">INDUSTRIAL USE</span><h2>' + L(lang, "کاربردهای صنعتی", "Industrial applications") + "</h2><p>" + L(lang, "این محصول در چه صنایع و کارهایی به‌کار می‌آید.", "Where this product is used in industry.") + '</p></div><div class="pv14-app">' +
      apps.map(function (a) { return '<article class="pv14-app-card"><h3>' + L(lang, "کاربرد", "Application") + "</h3><p>" + E(a) + "</p></article>"; }).join("") +
      inds.map(function (x) { return '<article class="pv14-app-card"><h3>' + E(x.name) + "</h3><p>" + E(x.lead) + "</p></article>"; }).join("") +
      "</div></div></section>";
  }
  function guide(p, C, lang){
    var c = cat(p.cat);
    var steps = lang === "en"
      ? [["STEP 1", "Understand part and job", "Define material, thickness/size, volume and target quality."], ["STEP 2", "Match the technology", "Choose the family, power and configuration that fit the job."], ["STEP 3", "Check the equipment", "Review components, warranty, consumables access and service."], ["STEP 4", "Test and record", "Confirm settings on a real sample and record them."]]
      : [["STEP 1", "شناخت قطعه و کار", "جنس، ضخامت/ابعاد، تیراژ و کیفیت هدف را مشخص کنید."], ["STEP 2", "تطبیق فناوری", "خانواده، توان و پیکربندی متناسب با کار را انتخاب کنید."], ["STEP 3", "بررسی تجهیزات", "قطعات، گارانتی، دسترسی به مصرفی و خدمات را بسنجید."], ["STEP 4", "آزمون و نتیجه", "تنظیمات را روی نمونهٔ واقعی تأیید و ثبت کنید."]];
    return '<section id="pv14-guide"><div class="pv14-wrap"><div class="pv14-guide"><span class="pv14-eyebrow" style="color:#f5c518">SELECTION GUIDE</span><h2>' + L(lang, "راهنمای انتخاب پیش از خرید", "Selection guide before purchase") + "</h2><p>" + E(C ? C.guide : c.guide) + '</p><div class="pv14-steps">' +
      steps.map(function (s) { return '<div class="pv14-step"><b>' + s[0] + "</b><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>"; }).join("") +
      '</div><div class="pv14-row" style="margin-top:24px;position:relative;z-index:1"><a class="pv14-btn pv14-btn-primary" href="chooser.html?use=' + E(p.cat) + '">' + L(lang, "راهنمای انتخاب مرحله‌ای", "Step-by-step chooser") + '</a><a class="pv14-btn pv14-btn-outline" href="power.html">' + L(lang, "جدول توان برش", "Cutting power table") + '</a><a class="pv14-btn pv14-btn-outline" href="contact.html?product=' + E(p.code) + '">' + L(lang, "ارسال نیاز فنی", "Send technical request") + "</a></div></div></div></section>";
  }
  function install(p, C, lang){
    var list = C ? C.install : installOf(p), drawings = (p.drawings || []);
    var drawingHtml = drawings.length ? '<div class="pv14-drawings">' + drawings.map(function (u) { return '<div class="pv14-drawing"><img src="' + E(u) + '" alt="' + L(lang, "نقشه و نمای ابعادی ", "Dimensional drawing — ") + E(p.name) + '" loading="lazy"><span>' + L(lang, "نقشه / نمای ابعادی", "Dimensional drawing") + "</span></div>"; }).join("") + "</div>" : '<div class="pv14-card"><p class="pv14-note" style="margin:0">' + L(lang, "نقشهٔ ابعادی این مدل در صورت نیاز از تیم فنی سهند لیزر دریافت می‌شود.", "Dimensional drawing of this model is available from the Sahand Laser technical team on request.") + "</p></div>";
    return '<section id="pv14-install"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">SITE REQUIREMENTS</span><h2>' + L(lang, "ابعاد و الزامات نصب", "Dimensions and installation requirements") + "</h2><p>" + L(lang, "پیش از سفارش، زیرساخت کارگاه را برای این دستگاه آماده کنید.", "Prepare the workshop infrastructure for this machine before ordering.") + '</p></div><div class="pv14-install-grid">' +
      '<ul class="pv14-install-list">' + list.map(function (x) { return "<li><i>✓</i><span>" + E(x) + "</span></li>"; }).join("") + "</ul>" + drawingHtml +
      "</div></div></section>";
  }
  function services(p, C, lang){
    var items = C ? C.warranty : [["گارانتی و پشتیبانی فنی", "پشتیبانی فنی و پیگیری خرابی بر پایهٔ شرایط گارانتی همان مدل."]];
    return '<section id="pv14-services"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">WARRANTY & SERVICE</span><h2>' + L(lang, "گارانتی و خدمات پس از فروش", "Warranty and after-sales service") + "</h2><p>" + L(lang, "در کنار دستگاه، خدمات نصب، آموزش، قطعات و پشتیبانی فنی ارائه می‌شود.", "Along with the machine, installation, training, parts and technical support are provided.") + '</p></div><div class="pv14-service">' +
      items.map(function (x) { return '<article class="pv14-service-card"><h3>' + E(x.t) + "</h3><p>" + E(x.d) + "</p></article>"; }).join("") + "</div></div></section>";
  }
  function buy(p, C, lang){
    var items = C ? C.buy : [];
    if (!items.length) return "";
    return '<section id="pv14-buy"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">WHY SAHAND LASER</span><h2>' + L(lang, "مزایای خرید از سهند لیزر", "Advantages of buying from Sahand Laser") + "</h2><p>" + L(lang, "خرید دستگاه فقط انتخاب یک مدل نیست؛ پشتیبانی و خدمات پس از فروش بخشی از ارزش خرید است.", "Buying a machine is not only choosing a model; support and after-sales service are part of the value.") + '</p></div><div class="pv14-buy">' +
      items.map(function (x, i) { return '<article class="pv14-buy-card"><span class="pv14-num">' + fa(String(i + 1).padStart(2, "0")) + "</span><h3>" + E(x.t) + "</h3><p>" + E(x.d) + "</p></article>"; }).join("") + "</div></div></section>";
  }
  function docs(p, C, lang){
    var items = C ? C.docs : [];
    if (!items.length) return "";
    return '<section id="pv14-docs"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">DOCUMENTS</span><h2>' + L(lang, "کاتالوگ و مستندات", "Catalogue and documents") + "</h2><p>" + L(lang, "فایل‌های فنی، راهنمای انتخاب و مسیر استعلام این محصول.", "Technical files, selection guide and quote path for this product.") + '</p></div><div class="pv14-docs">' +
      items.map(function (x) { return '<a class="pv14-doc-card" href="' + E(x.href) + '"><b>' + E(x.t) + "</b><span>" + E(x.d) + "</span></a>"; }).join("") + "</div></div></section>";
  }
  function faq(p, C, lang){
    var list = C ? C.faq : (cat(p.cat).faq || []);
    return '<section id="pv14-faq"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">FAQ</span><h2>' + L(lang, "پرسش‌های متداول", "Frequently asked questions") + "</h2><p>" + L(lang, "پاسخ کوتاه به پرسش‌هایی که پیش از خرید مطرح می‌شود.", "Short answers to questions asked before purchase.") + '</p></div><div class="pv14-faq">' +
      list.map(function (x, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + E(x[0]) + '</summary><div class="pv14-a">' + E(x[1]) + "</div></details>"; }).join("") + "</div></div></section>";
  }
  function related(p, lang){
    var list = products.filter(function (x) { return x.cat === p.cat && x.code !== p.code; }).slice(0, 4);
    if (!list.length) return "";
    return '<section id="pv14-related"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">RELATED EQUIPMENT</span><h2>' + L(lang, "در همین خانواده", "In the same family") + "</h2><p>" + L(lang, "مدل‌های مرتبط برای مقایسه و انتخاب دقیق‌تر.", "Related models for comparison and a more precise choice.") + '</p></div><div class="pv14-related">' +
      list.map(function (x) { return '<a class="pv14-related-card" href="product.html?code=' + encodeURIComponent(x.code) + '"><img src="' + E(x.image) + '" alt="' + E(x.name) + '" loading="lazy"><span class="pv14-rc-body"><b>' + E(x.name) + "</b><span dir=\"ltr\">" + E(x.code) + " · " + E(powerText(x)) + "</span></span></a>"; }).join("") + "</div></div></section>";
  }
  function cta(p, lang){
    return '<section class="pv14-cta"><div class="pv14-wrap"><div><span class="pv14-eyebrow" style="color:#ffd7d9">REQUEST A QUOTE</span><h2>' + L(lang, "برای این محصول، مشاورهٔ فنی و قیمت بگیرید", "Get technical advice and a quote for this product") + "</h2><p>" + L(lang, "کد محصول، جنس و ابعاد کار و شرایط کارگاه را ارسال کنید؛ کارشناس سهند لیزر پیکربندی متناسب را بررسی می‌کند.", "Send the product code, material and dimensions of your work and your site conditions; a Sahand Laser specialist reviews the right configuration.") + '</p></div><div><div class="pv14-cta-actions"><button class="pv14-btn pv14-btn-ghost" data-quote="' + E(p.code) + '">' + L(lang, "استعلام خرید", "Request a quote") + '</button><button class="pv14-btn pv14-btn-ghost" data-add-inquiry="' + E(p.code) + '">' + L(lang, "افزودن به سبد استعلام", "Add to inquiry basket") + '</button><label class="pv14-btn pv14-btn-ghost" style="cursor:pointer"><input type="checkbox" data-compare="' + E(p.code) + '"> ' + L(lang, "مقایسه", "Compare") + '</label></div><p style="margin-top:14px;color:#fff"><a href="tel:' + TEL + '" dir="ltr" style="color:#fff">' + TEL_FA + '</a> · <a href="' + WA + '" target="_blank" rel="noopener" style="color:#fff">' + L(lang, "واتساپ", "WhatsApp") + "</a></p></div></div></section>";
  }

  /* ================= پیکربندی هوشمند (preview-30) =================
     به‌جای جدول‌های توان/سرعت: مشتری کار خودش را انتخاب می‌کند و
     پیکربندی کاستومایز‌شدهٔ دستگاه (توان، سورس، هد، چیلر، کنترلر، نازل) را می‌بیند. */
  var CFG_MATS_CUT = [["carbon", "فولاد کربنی"], ["stainless", "استنلس استیل"], ["aluminum", "آلومینیوم"], ["copper", "مس"], ["brass", "برنج"]];
  var CFG_MATS_WELD = [["stainless", "استنلس استیل"], ["carbon", "فولاد کربنی"], ["aluminum", "آلومینیوم"], ["copper", "مس و برنج"], ["galvanized", "فولاد گالوانیزه"]];
  var CFG_MATS_MARK = [["steel", "استیل و فولاد"], ["aluminum", "آلومینیوم"], ["plastic", "پلاستیک"], ["glass", "شیشه و کریستال"], ["coating", "رنگ و پوشش"], ["medical", "قطعات پزشکی"]];
  var CFG_MARK_EFFECT = [["surface", "سطحی / تغییر رنگ"], ["deep", "عمیق / حکاکی"]];
  var CFG_CLEAN_CONTAM = [["rust", "زنگ و اکسید"], ["paint", "رنگ و پوشش"], ["oil", "روغن و گریس"], ["mold", "جرم قالب"], ["weld", "فلز جوش و لبهٔ برش"]];
  var CFG_CLEAN_LEVEL = [["light", "سبک"], ["medium", "متوسط"], ["heavy", "سنگین"], ["industrial", "صنعتی / پیوسته"]];
  var CFG_CLEAN_POWER = { light: 200, medium: 500, heavy: 1000, industrial: 1500 };
  var CFG_CLEAN_NOTE = {
    rust: "برای زنگ و اکسید روی فولاد، سطح بدون سایش آماده می‌شود.",
    paint: "برای پوشش‌های ضخیم، چند پاس کنترل‌شده لازم است.",
    oil: "برای روغن و گریس، توان پایین‌تر با سرعت اسکن متناسب کافی است.",
    mold: "برای جرم قالب، انرژی پالس باید با آزمون روی نمونه تنظیم شود.",
    weld: "برای پاک‌سازی موضعی پیش از رنگ یا جوش بعدی مناسب است."
  };
  var CFG_WELD_TABLE = [
    { w: 1000, stainless: 2.5, carbon: 3, aluminum: 1.5, copper: 1 },
    { w: 1500, stainless: 4, carbon: 4.5, aluminum: 2.5, copper: 1.5 },
    { w: 2000, stainless: 5, carbon: 5.5, aluminum: 3, copper: 2 },
    { w: 3000, stainless: 7, carbon: 8, aluminum: 4.5, copper: 3 }
  ];
  var CFG_WELD_GAS = {
    stainless: "آرگون یا آرگون + هلیوم",
    carbon: "آرگون",
    aluminum: "آرگون + هلیوم",
    copper: "آرگون (برای ضخامت کم، طول موج سبز/آبی بهتر است)",
    galvanized: "آرگون همراه با تهویهٔ مناسب"
  };
  var CFG_HEAD_MODELS = [["BT240S", "BT240S"], ["BM109", "BM109"], ["BM110", "BM110"], ["BM111", "BM111"], ["BM114", "BM114"], ["BM115", "BM115"]];
  var CFG_WELD_KIND = [["sheet", "ورق و قطعه (دستی)"], ["spot", "نقطه‌ای دقیق (QCW)"], ["jewelry", "جواهرات"], ["channel", "حروف چنلی"], ["robot", "رباتیک / خط تولید"]];
  var CFG_WELD_FAMILY = { sheet: "handheld", spot: "QCW", jewelry: "jewelry", channel: "gantry", robot: "robot" };
  var CFG_WELD_FIXED = { spot: 400, jewelry: 200, channel: 1500 };
  var CFG_MARK_FORM = [["stand", "میزدار"], ["portable", "پرتابل"], ["desktop", "رومیزی"], ["inline", "Inline / خط تولید"], ["cabinet", "کابینتی"]];
  var CFG_MARK_FAMILY = { stand: "stand", portable: "markpack", desktop: "desktop", inline: "inline", cabinet: "cabinet" };
  /* ردهٔ توان هدهای بدون رکورد در powerMap — بر پایهٔ اطلاعات سازنده (برآورد عمومی، نیازمند تأیید فنی) */
  var CFG_HEAD_EXTRA = [
    { code: "CH003", power: 3300 },
    { code: "CH004", power: 6000 },
    { code: "CH005", power: 12000 },
    { code: "CP-RAY-BM115", power: 12000 }
  ];
  function cfgHeadList() {
    var base = cfgList("head");
    var have = {};
    base.forEach(function (x) { have[x.code] = 1; });
    CFG_HEAD_EXTRA.forEach(function (x) { if (!have[x.code]) base.push({ code: x.code, cat: "head", power: x.power }); });
    return base;
  }
  function cfgHeadPower(code) {
    var pm = cfgPm(code);
    if (pm && pm.power) return pm.power;
    var ex = CFG_HEAD_EXTRA.filter(function (x) { return x.code === code; })[0];
    return ex ? ex.power : 0;
  }

  function cfgPm(code) { return (S.powerMap || {})[code] || null; }
  function cfgList(catName) {
    return Object.keys(S.powerMap || {}).map(function (code) {
      var v = S.powerMap[code];
      return { code: code, cat: v.cat, family: v.family, power: v.power, model: v.model, kind: v.kind };
    }).filter(function (x) { return x.cat === catName; });
  }
  function cfgPick(list, minPower) {
    var sorted = list.slice().sort(function (a, b) { return a.power - b.power; });
    var ok = sorted.filter(function (x) { return x.power >= minPower; });
    if (!ok.length) return { list: [], power: null };
    var pw = ok[0].power;
    return { list: ok.filter(function (x) { return x.power === pw; }), power: pw };
  }
  function cfgProd(code) { return products.filter(function (x) { return x.code === code; })[0] || null; }
  function cfgPower(w) { return w >= 1000 ? fa(w / 1000) + " کیلووات" : fa(w) + " وات"; }
  function cfgLink(code, note) {
    var pr = cfgProd(code);
    if (!pr) return "";
    return '<a class="pv14-cfg-link" href="product.html?code=' + encodeURIComponent(code) + '"><b dir="ltr">' + E(code) + '</b><span>' + E(pr.name) + '</span>' + (note ? '<small>' + E(note) + '</small>' : '') + '</a>';
  }
  function cfgModels(list) {
    return list.map(function (m) { return { code: m.code, note: m.power ? cfgPower(m.power) : "" }; });
  }
  function cfgLabel(opts, val) {
    for (var i = 0; i < opts.length; i++) if (opts[i][0] === val) return opts[i][1];
    return val;
  }

  function cfgCutting(st, p) {
    var pt = S.powerTable;
    if (!pt || !pt.rows) return { invalid: true };
    var t = Number(st.thk);
    if (!(t > 0)) return { invalid: true };
    var mat = st.mat || "carbon";
    var row = pt.rows.filter(function (r) { return r[mat] >= t; })[0];
    if (!row) return { beyond: true };
    var kw = row.kw, w = kw * 1000;
    var models = cfgPick(cfgList("cutting"), w);
    var src = cfgPick(cfgList("source"), w);
    var head = cfgPick(cfgHeadList(), w);
    var chill = cfgPick(cfgList("parts"), w);
    var ctrl = kw <= 3 ? "CTRL-FSCUT2000C" : (kw <= 6 ? "CTRL-FSCUT2000E" : "CTRL-FSCUT4000E");
    var cp = T.cuttingParams || null;
    var cpPower = null, cpRow = null;
    if (cp && cp.powers) {
      cpPower = cp.powers.filter(function (x) { return x.kw === kw; })[0] || null;
      if (cpPower && (mat === "carbon" || mat === "stainless")) {
        var rows = mat === "carbon" ? cpPower.carbon : cpPower.stainless;
        (rows || []).forEach(function (r) { if (parseFloat(r[0]) <= t) cpRow = r; });
        if (!cpRow && rows && rows.length) cpRow = rows[0];
      }
    }
    var parts = [];
    if (src.list.length) parts.push({ label: "سورس لیزر", code: src.list[0].code });
    if (head.list.length) parts.push({ label: "هد برش", code: head.list[0].code });
    if (chill.list.length) parts.push({ label: "چیلر", code: chill.list[0].code });
    parts.push({ label: "کنترلر", code: ctrl });
    var notes = [];
    if (src.power && src.power > w) notes.push("نزدیک‌ترین توان سورس کاتالوگ " + cfgPower(src.power) + " است.");
    if (cp && !cpPower) notes.push("برای این توان، جدول پارامتر برش در دفترچه ثبت نشده است؛ جدول عمومی مبنای انتخاب توان است.");
    if (cpPower && !cpRow) notes.push("برای این جنس، پارامتر شروع برش در دفترچه ثبت نشده است؛ جدول عمومی توان مبنای انتخاب است.");
    var params = null;
    if (cpPower && cpRow && cp && cp.columns) {
      params = {
        title: "نقطهٔ شروع تنظیمات برش — " + (mat === "carbon" ? "فولاد کربنی" : "استنلس استیل") + " " + fa(t) + " میلی‌متر (" + fa(kw) + " کیلووات)",
        columns: cp.columns,
        row: cpRow
      };
    }
    return {
      powerLabel: "توان پیشنهادی سورس",
      powerText: cfgPower(w),
      modelsLabel: "دستگاه برش پیشنهادی",
      models: cfgModels(models.list),
      parts: parts,
      params: params,
      notes: notes,
      match: models.list.some(function (m) { return m.code === p.code; }),
      summary: [
        "جنس ورق: " + cfgLabel(CFG_MATS_CUT, mat),
        "ضخامت اعلامی: " + fa(t) + " میلی‌متر",
        "توان پیشنهادی (برآورد عمومی): " + cfgPower(w),
        "مدل‌های پیشنهادی: " + models.list.map(function (m) { return m.code; }).join("، ")
      ]
    };
  }

  function cfgWelding(st, p) {
    var t = Number(st.thk);
    if (!(t > 0)) return { invalid: true };
    var mat = st.mat || "stainless";
    var kind = st.kind || "sheet";
    var key = mat === "galvanized" ? "carbon" : mat;
    var row = CFG_WELD_TABLE.filter(function (r) { return r[key] >= t; })[0];
    var w = CFG_WELD_FIXED[kind] || (row ? row.w : null);
    if (!w) return { beyond: true };
    var fam = CFG_WELD_FAMILY[kind] || "handheld";
    var all = cfgList("welding");
    var famList = fam === "QCW"
      ? all.filter(function (x) { return /QCW/i.test(x.model || ""); })
      : all.filter(function (x) { return x.family === fam; });
    var models = cfgPick(famList.length ? famList : all, w);
    if (famList.length && !models.list.length) {
      var maxP = famList.slice().sort(function (a, b) { return b.power - a.power; })[0].power;
      models = cfgPick(famList, maxP);
    }
    var src = cfgPick(cfgList("source"), w);
    var chill = cfgPick(cfgList("parts"), w);
    var parts = [];
    var integrated = (kind === "spot" || kind === "jewelry");
    if (integrated) {
      parts.push({ label: "سورس لیزر", text: "سورس " + cfgPower(w) + " یکپارچه با دستگاه" });
    } else if (src.list.length) {
      parts.push({ label: "سورس لیزر", code: src.list[0].code });
    }
    if (kind === "channel") parts.push({ label: "هد جوش", text: "هد جوش چنلی (گنتری) همراه دستگاه" });
    else if (kind === "spot") parts.push({ label: "هد جوش", text: "هد جوش نقطه‌ای QCW همراه دستگاه" });
    else if (kind === "jewelry") parts.push({ label: "هد جوش", text: "هد جوش نقطه‌ای دقیق همراه دستگاه" });
    else if (kind === "robot") parts.push({ label: "هد جوش", text: "هد جوش نصب‌شده روی بازوی ربات" });
    else parts.push({ label: "هد جوش", text: "هد جوش دستی همراه دستگاه" });
    if (integrated) parts.push({ label: "چیلر", text: "چیلر همراه دستگاه" });
    else if (chill.list.length) parts.push({ label: "چیلر", code: chill.list[0].code });
    var notes = ["گاز محافظ پیشنهادی: " + CFG_WELD_GAS[mat]];
    if (CFG_WELD_FIXED[kind]) notes.push("برای «" + cfgLabel(CFG_WELD_KIND, kind) + "» توان " + cfgPower(w) + " مبنای این خانوادهٔ دستگاه است و به ضخامت وابسته نیست.");
    if (integrated) notes.push("سورس و چیلر این خانواده به‌صورت یکپارچه با دستگاه ارائه می‌شود؛ مدل دقیق در استعلام فنی اعلام می‌شود.");
    else if (row && row.w !== w) notes.push("نزدیک‌ترین توان کاتالوگ " + cfgPower(w) + " است.");
    if (models.power && models.power > w) notes.push("برای این ضخامت، توان " + cfgPower(models.power) + " در این خانواده موجود است.");
    return {
      powerLabel: "توان پیشنهادی",
      powerText: cfgPower(w),
      modelsLabel: "دستگاه جوش پیشنهادی",
      models: cfgModels(models.list),
      parts: parts,
      notes: notes,
      match: models.list.some(function (m) { return m.code === p.code; }),
      summary: [
        "جنس قطعه: " + cfgLabel(CFG_MATS_WELD, mat),
        "ضخامت اعلامی: " + fa(t) + " میلی‌متر",
        "توان پیشنهادی (برآورد عمومی): " + cfgPower(w),
        "مدل‌های پیشنهادی: " + models.list.map(function (m) { return m.code; }).join("، ")
      ]
    };
  }

  function cfgMarkRule(mat, eff) {
    if (mat === "glass") return { code: "ML-004", why: "برای شیشه و کریستال، سورس UV کمترین آسیب حرارتی را می‌دهد.", src: "سورس UV" };
    if (mat === "plastic") return { code: "ML-004", why: "برای پلاستیک، سورس UV از ذوب و تغییر رنگ جلوگیری می‌کند.", src: "سورس UV" };
    if (mat === "steel" && eff === "surface") return { code: "ML-008", why: "برای مارکینگ رنگی روی استیل، سورس MOPA کنترل عرض پالس را ممکن می‌کند.", src: "سورس MOPA" };
    if (mat === "steel" && eff === "deep") return { code: "ML-003", why: "برای حکاکی عمیق روی فولاد، توان ۱۰۰ وات سرعت و عمق بیشتری می‌دهد.", src: "سورس فایبر ۱۰۰ وات" };
    if (mat === "aluminum") return { code: "ML-002", why: "برای آلومینیوم، توان ۵۰ وات کنتراست و سرعت مناسبی می‌دهد.", src: "سورس فایبر ۵۰ وات" };
    if (mat === "coating") return { code: "ML-001", why: "برای حذف لایهٔ رنگ، توان ۳۰ وات با کنترل عمق کافی است.", src: "سورس فایبر ۳۰ وات" };
    if (mat === "medical") return { code: "ML-008", why: "برای مارکینگ UDI روی قطعات پزشکی، سورس MOPA با پالس کوتاه مناسب است.", src: "سورس MOPA" };
    return { code: "ML-001", why: "توان ۳۰ وات نقطهٔ شروع عمومی برای مارکینگ است.", src: "سورس فایبر ۳۰ وات" };
  }
  function cfgMarking(st, p) {
    var mat = st.mat || "steel", eff = st.effect || "surface";
    var form = st.form || "stand";
    var rule = cfgMarkRule(mat, eff);
    var pm = cfgPm(rule.code);
    var fam = CFG_MARK_FAMILY[form] || "stand";
    var famList = cfgList("marking").filter(function (x) { return x.family === fam; }).sort(function (a, b) { return a.power - b.power; });
    var models = [];
    var notes = [rule.why];
    var parts = [];
    var powerLabel = "توان پیشنهادی";
    var powerText = pm ? cfgPower(pm.power) : "—";
    if ((pm && pm.family === fam) || !famList.length) {
      if (pm) models = [{ code: rule.code, note: cfgPower(pm.power) }];
      parts = [{ label: "سورس", text: rule.src }];
    } else {
      models = cfgModels(famList.slice(0, 4));
      powerLabel = "توان دستگاه در این فرم";
      powerText = cfgPower(famList[0].power);
      notes.push("برای این جنس و اثر، سورس " + rule.src + " (مدل مرجع " + rule.code + ") دقیق‌ترین گزینه است؛ در فرم «" + cfgLabel(CFG_MARK_FORM, form) + "» مدل‌های همین خانواده نمایش داده شده‌اند.");
    }
    return {
      powerLabel: powerLabel,
      powerText: powerText,
      modelsLabel: "دستگاه حکاکی پیشنهادی",
      models: models,
      parts: parts,
      notes: notes,
      match: models.some(function (m) { return m.code === p.code; }),
      summary: [
        "جنس سطح: " + cfgLabel(CFG_MATS_MARK, mat),
        "نوع اثر: " + cfgLabel(CFG_MARK_EFFECT, eff),
        "فرم دستگاه: " + cfgLabel(CFG_MARK_FORM, form),
        "مدل‌های پیشنهادی: " + models.map(function (m) { return m.code; }).join("، ")
      ]
    };
  }

  function cfgCleaning(st, p) {
    var cont = st.contam || "rust", lvl = st.level || "medium";
    var w = CFG_CLEAN_POWER[lvl] || 500;
    var models = cfgPick(cfgList("cleaning"), w);
    return {
      powerLabel: "توان پیشنهادی",
      powerText: cfgPower(w),
      modelsLabel: "دستگاه تمیزکاری پیشنهادی",
      models: cfgModels(models.list),
      parts: [],
      notes: [CFG_CLEAN_NOTE[cont]],
      match: models.list.some(function (m) { return m.code === p.code; }),
      summary: [
        "نوع آلودگی: " + cfgLabel(CFG_CLEAN_CONTAM, cont),
        "شدت کار: " + cfgLabel(CFG_CLEAN_LEVEL, lvl),
        "توان پیشنهادی (برآورد عمومی): " + cfgPower(w),
        "مدل‌های پیشنهادی: " + models.list.map(function (m) { return m.code; }).join("، ")
      ]
    };
  }

  function cfgSource(st, p) {
    var w = Number(st.power);
    if (!(w > 0)) return { invalid: true };
    var src = cfgPick(cfgList("source"), w);
    var notes = [];
    if (!src.list.length) {
      var allSrc = cfgList("source").sort(function (a, b) { return b.power - a.power; });
      if (!allSrc.length) return { beyond: true };
      src = { list: allSrc.filter(function (x) { return x.power === allSrc[0].power; }), power: allSrc[0].power };
      notes.push("بزرگ‌ترین سورس کاتالوگ " + cfgPower(src.power) + " است؛ برای توان بالاتر، استعلام فنی بگیرید.");
    }
    var parts = [];
    if (w >= 1000) {
      var head = cfgPick(cfgHeadList(), w);
      var chill = cfgPick(cfgList("parts"), w);
      if (head.list.length) parts.push({ label: "هد برش متناسب", code: head.list[0].code });
      if (chill.list.length) parts.push({ label: "چیلر متناسب", code: chill.list[0].code });
    }
    if (src.power && src.power > w) notes.push("نزدیک‌ترین توان کاتالوگ " + cfgPower(src.power) + " است.");
    if (w < 1000) notes.push("برای حکاکی و مارکینگ، سورس‌های پالسی Q-Switched با توان ۳۰ تا ۵۰ وات رایج‌اند.");
    return {
      powerLabel: "توان درخواستی",
      powerText: cfgPower(w),
      modelsLabel: "سورس پیشنهادی",
      models: cfgModels(src.list),
      parts: parts,
      notes: notes,
      match: src.list.some(function (m) { return m.code === p.code; }),
      summary: [
        "توان درخواستی: " + cfgPower(w),
        "سورس‌های پیشنهادی: " + src.list.map(function (m) { return m.code; }).join("، ")
      ]
    };
  }

  function cfgHead(st, p) {
    var kw = Number(st.power);
    if (!(kw > 0)) return { invalid: true };
    var w = kw * 1000;
    var head = cfgPick(cfgHeadList(), w);
    if (!head.list.length) return { beyond: true };
    return {
      powerLabel: "توان لیزر",
      powerText: cfgPower(w),
      modelsLabel: "هد برش پیشنهادی",
      models: cfgModels(head.list),
      parts: [],
      notes: [],
      match: head.list.some(function (m) { return m.code === p.code; }),
      summary: [
        "توان لیزر: " + cfgPower(w),
        "هدهای پیشنهادی: " + head.list.map(function (m) { return m.code; }).join("، ")
      ]
    };
  }

  function cfgParts(st, p) {
    var kw = Number(st.power);
    if (!(kw > 0)) return { invalid: true };
    var w = kw * 1000;
    var ch = cfgPick(cfgList("parts"), w);
    if (!ch.list.length) return { beyond: true };
    return {
      powerLabel: "توان سورس",
      powerText: cfgPower(w),
      modelsLabel: "چیلر پیشنهادی",
      models: cfgModels(ch.list),
      parts: [],
      notes: ["چیلر باید توان خنک‌کاری سورس و هد را پوشش دهد؛ ظرفیت دقیق با بررسی فنی تأیید می‌شود."],
      match: ch.list.some(function (m) { return m.code === p.code; }),
      summary: [
        "توان سورس: " + cfgPower(w),
        "چیلرهای پیشنهادی: " + ch.list.map(function (m) { return m.code; }).join("، ")
      ]
    };
  }

  function cfgConsumables(st, p) {
    var head = st.head || "BT240S";
    var t = Number(st.thk);
    if (!(t > 0)) return { invalid: true };
    var layer = t <= 3 ? "تک لایه" : "دو لایه";
    var all = products.filter(function (x) { return x.cat === "consumables" && /نازل/.test(x.name); });
    var exact = all.filter(function (x) { return x.name.indexOf(layer) !== -1 && x.name.indexOf(head) !== -1; });
    var byLayer = all.filter(function (x) { return x.name.indexOf(layer) !== -1; });
    var list = (exact.length ? exact : byLayer).slice(0, 6);
    return {
      powerLabel: "نوع نازل پیشنهادی",
      powerText: layer,
      modelsLabel: "نازل‌های سازگار",
      models: list.map(function (x) { return { code: x.code, note: "" }; }),
      parts: [],
      notes: ["برای ضخامت تا ۳ میلی‌متر نازل تک‌لایه و برای ضخامت بیشتر نازل دولایه پیشنهاد می‌شود.", "سازگاری نهایی نازل با مدل هد باید بررسی فنی شود."],
      match: list.some(function (x) { return x.code === p.code; }),
      summary: [
        "مدل هد: " + head,
        "ضخامت اعلامی: " + fa(t) + " میلی‌متر",
        "نوع نازل پیشنهادی: " + layer
      ]
    };
  }

  var CFG = {
    cutting: {
      title: "دستگاه را برای کار خودتان تنظیم کنید",
      lead: "جنس و ضخامت ورق را انتخاب کنید؛ توان سورس، مدل دستگاه، هد، چیلر و نقطهٔ شروع تنظیمات برش به‌صورت خودکار پیشنهاد می‌شود.",
      fields: [
        { id: "mat", label: "جنس ورق", type: "select", options: CFG_MATS_CUT, value: "carbon" },
        { id: "thk", label: "ضخامت ورق (میلی‌متر)", type: "number", min: 0.5, max: 40, step: 0.5, value: 3 }
      ],
      presets: [
        { label: "فولاد ۳ میلی‌متر", st: { mat: "carbon", thk: 3 } },
        { label: "استیل ۶ میلی‌متر", st: { mat: "stainless", thk: 6 } },
        { label: "فولاد ۱۲ میلی‌متر", st: { mat: "carbon", thk: 12 } }
      ],
      run: cfgCutting
    },
    welding: {
      title: "دستگاه جوش را برای کار خودتان تنظیم کنید",
      lead: "نوع کار، جنس و ضخامت قطعه را انتخاب کنید؛ توان، مدل دستگاه، سورس، چیلر و گاز محافظ پیشنهادی به‌صورت خودکار نمایش داده می‌شود.",
      fields: [
        { id: "kind", label: "نوع کار", type: "select", options: CFG_WELD_KIND, value: "sheet" },
        { id: "mat", label: "جنس قطعه", type: "select", options: CFG_MATS_WELD, value: "stainless" },
        { id: "thk", label: "ضخامت قطعه (میلی‌متر)", type: "number", min: 0.5, max: 12, step: 0.5, value: 3 }
      ],
      presets: [
        { label: "استیل ۲ میلی‌متر", st: { mat: "stainless", thk: 2 } },
        { label: "فولاد ۴ میلی‌متر", st: { mat: "carbon", thk: 4 } },
        { label: "آلومینیوم ۳ میلی‌متر", st: { mat: "aluminum", thk: 3 } },
        { label: "جواهرات", st: { kind: "jewelry", mat: "stainless", thk: 1 } },
        { label: "حروف چنلی", st: { kind: "channel", mat: "stainless", thk: 1.5 } },
        { label: "جوش نقطه‌ای QCW", st: { kind: "spot", mat: "stainless", thk: 1 } }
      ],
      run: cfgWelding
    },
    marking: {
      title: "دستگاه حکاکی را برای کار خودتان تنظیم کنید",
      lead: "جنس سطح، نوع اثر و فرم دستگاه را انتخاب کنید؛ توان و مدل دستگاه حکاکی به‌صورت خودکار پیشنهاد می‌شود.",
      fields: [
        { id: "mat", label: "جنس سطح", type: "select", options: CFG_MATS_MARK, value: "steel" },
        { id: "effect", label: "نوع اثر", type: "select", options: CFG_MARK_EFFECT, value: "surface" },
        { id: "form", label: "فرم دستگاه", type: "select", options: CFG_MARK_FORM, value: "stand" }
      ],
      presets: [
        { label: "استیل — مارکینگ رنگی", st: { mat: "steel", effect: "surface" } },
        { label: "استیل — حکاکی عمیق", st: { mat: "steel", effect: "deep" } },
        { label: "شیشه", st: { mat: "glass", effect: "surface" } },
        { label: "پرتابل", st: { mat: "steel", effect: "surface", form: "portable" } },
        { label: "رومیزی", st: { mat: "coating", effect: "surface", form: "desktop" } },
        { label: "Inline", st: { mat: "coating", effect: "surface", form: "inline" } }
      ],
      run: cfgMarking
    },
    cleaning: {
      title: "دستگاه تمیزکاری را برای کار خودتان تنظیم کنید",
      lead: "نوع آلودگی و شدت کار را انتخاب کنید؛ توان و مدل دستگاه تمیزکاری به‌صورت خودکار پیشنهاد می‌شود.",
      fields: [
        { id: "contam", label: "نوع آلودگی", type: "select", options: CFG_CLEAN_CONTAM, value: "rust" },
        { id: "level", label: "شدت کار", type: "select", options: CFG_CLEAN_LEVEL, value: "medium" }
      ],
      presets: [
        { label: "زنگ — متوسط", st: { contam: "rust", level: "medium" } },
        { label: "رنگ — سنگین", st: { contam: "paint", level: "heavy" } },
        { label: "روغن — سبک", st: { contam: "oil", level: "light" } }
      ],
      run: cfgCleaning
    },
    source: {
      title: "سورس متناسب با توان موردنیاز را پیدا کنید",
      lead: "توان موردنیاز (وات) را وارد کنید؛ سورس، هد و چیلر متناسب به‌صورت خودکار پیشنهاد می‌شود.",
      fields: [
        { id: "power", label: "توان موردنیاز (وات)", type: "number", min: 20, max: 20000, step: 50, value: 1500 }
      ],
      presets: [
        { label: "۳۰ وات (حکاکی)", st: { power: 30 } },
        { label: "۱۵۰۰ وات (برش/جوش)", st: { power: 1500 } },
        { label: "۳۰۰۰ وات (برش)", st: { power: 3000 } }
      ],
      run: cfgSource
    },
    head: {
      title: "هد برش متناسب با توان لیزر را پیدا کنید",
      lead: "توان لیزر (کیلووات) را وارد کنید؛ هد برش سازگار به‌صورت خودکار پیشنهاد می‌شود.",
      fields: [
        { id: "power", label: "توان لیزر (کیلووات)", type: "number", min: 0.5, max: 30, step: 0.5, value: 3 }
      ],
      run: cfgHead
    },
    parts: {
      title: "چیلر متناسب با توان سورس را پیدا کنید",
      lead: "توان سورس (کیلووات) را وارد کنید؛ چیلر سازگار به‌صورت خودکار پیشنهاد می‌شود.",
      fields: [
        { id: "power", label: "توان سورس (کیلووات)", type: "number", min: 0.5, max: 30, step: 0.5, value: 3 }
      ],
      run: cfgParts
    },
    consumables: {
      title: "نازل متناسب با هد و ضخامت کار را پیدا کنید",
      lead: "مدل هد و ضخامت ورق را انتخاب کنید؛ نوع نازل (تک‌لایه/دولایه) و نازل‌های سازگار پیشنهاد می‌شود.",
      fields: [
        { id: "head", label: "مدل هد", type: "select", options: CFG_HEAD_MODELS, value: "BT240S" },
        { id: "thk", label: "ضخامت ورق (میلی‌متر)", type: "number", min: 0.5, max: 30, step: 0.5, value: 3 }
      ],
      run: cfgConsumables
    }
  };

  function cfgDefaults(p, cfg) {
    var st = {};
    cfg.fields.forEach(function (f) { st[f.id] = f.value; });
    if (p.cat === "consumables") st.thk = /دو لایه/.test(p.name) ? 5 : 3;
    var pm = cfgPm(p.code);
    if (pm && pm.power) {
      if (p.cat === "cutting" && S.powerTable && S.powerTable.rows) {
        var row = S.powerTable.rows.filter(function (r) { return r.kw * 1000 === pm.power; })[0];
        if (row) { st.mat = "carbon"; st.thk = row.carbon; }
      } else if (p.cat === "welding") {
        var wr = CFG_WELD_TABLE.filter(function (r) { return r.w === pm.power; })[0];
        if (wr) { st.mat = "stainless"; st.thk = wr.stainless; }
        if (pm.family === "jewelry") { st.kind = "jewelry"; st.thk = 1; }
        else if (pm.family === "gantry") { st.kind = "channel"; st.thk = 1.5; }
        else if (pm.family === "robot") { st.kind = "robot"; }
        else if (/QCW/i.test(pm.model || "")) { st.kind = "spot"; st.thk = 1; }
        else st.kind = "sheet";
      } else if (p.cat === "marking") {
        if (pm.power === 30) { st.mat = "coating"; st.effect = "surface"; }
        else if (pm.power === 50) { st.mat = "aluminum"; st.effect = "surface"; }
        else if (pm.power === 100) { st.mat = "steel"; st.effect = "deep"; }
        else if (pm.power === 60) { st.mat = "steel"; st.effect = "surface"; }
        else if (pm.power === 5) { st.mat = "glass"; st.effect = "surface"; }
        var famToForm = { stand: "stand", markpack: "portable", desktop: "desktop", inline: "inline", cabinet: "cabinet" };
        st.form = famToForm[pm.family] || "stand";
      } else if (p.cat === "cleaning") {
        if (pm.power === 200) st.level = "light";
        else if (pm.power === 500) st.level = "medium";
        else if (pm.power === 1000) st.level = "heavy";
        else if (pm.power === 1500) st.level = "industrial";
      } else if (p.cat === "source") {
        st.power = pm.power;
      } else if (p.cat === "head" || p.cat === "parts") {
        st.power = pm.power / 1000;
      }
    }
    return st;
  }

  function cfgFormHtml(cfg, st) {
    var h = "";
    cfg.fields.forEach(function (f) {
      var id = "pv14-cfg-" + f.id;
      h += '<label class="pv14-cfg-field" for="' + id + '"><span>' + E(f.label) + '</span>';
      if (f.type === "select") {
        h += '<select id="' + id + '" data-cfg-field="' + f.id + '">' + f.options.map(function (o) {
          return '<option value="' + E(o[0]) + '"' + (String(st[f.id]) === String(o[0]) ? " selected" : "") + '>' + E(o[1]) + '</option>';
        }).join("") + '</select>';
      } else {
        h += '<input id="' + id + '" data-cfg-field="' + f.id + '" type="number" inputmode="decimal" min="' + f.min + '" max="' + f.max + '" step="' + f.step + '" value="' + E(st[f.id]) + '">';
      }
      h += '</label>';
    });
    if (cfg.presets && cfg.presets.length) {
      h += '<div class="pv14-cfg-presets"><span>نمونه‌های آماده:</span>' + cfg.presets.map(function (pr, i) {
        return '<button type="button" data-cfg-preset="' + i + '">' + E(pr.label) + '</button>';
      }).join("") + '</div>';
    }
    return h;
  }

  function cfgResultHtml(res, p) {
    if (res.invalid) return '<div class="pv14-cfg-empty">مقدار را وارد کنید تا پیکربندی پیشنهادی ساخته شود.</div>';
    if (res.beyond) return '<div class="pv14-cfg-empty"><b>فراتر از بازهٔ جدول عمومی</b><p>این مقدار از بازهٔ جدول عمومی بیشتر است؛ برای بررسی فنی و انتخاب دقیق، استعلام بگیرید.</p><button type="button" class="pv14-btn pv14-btn-red" data-quote="' + E(p.code) + '">استعلام فنی</button></div>';
    var h = '<div class="pv14-cfg-card">';
    h += '<div class="pv14-cfg-top"><span class="pv14-cfg-badge">پیکربندی پیشنهادی</span>' + (res.match ? '<span class="pv14-cfg-match">✓ این دستگاه با نیاز شما سازگار است</span>' : "") + '</div>';
    h += '<div class="pv14-cfg-power"><span>' + E(res.powerLabel || "توان پیشنهادی") + '</span><b>' + E(res.powerText) + '</b></div>';
    if (res.models && res.models.length) {
      h += '<div class="pv14-cfg-group"><h4>' + E(res.modelsLabel || "دستگاه پیشنهادی") + '</h4><div class="pv14-cfg-models">' + res.models.map(function (m) { return cfgLink(m.code, m.note); }).join("") + '</div></div>';
    }
    if (res.parts && res.parts.length) {
      h += '<div class="pv14-cfg-group"><h4>پیکربندی اجزا</h4><ul class="pv14-cfg-parts">' + res.parts.map(function (x) {
        return '<li><span>' + E(x.label) + '</span>' + (x.code ? cfgLink(x.code) : '<em>' + E(x.text) + '</em>') + '</li>';
      }).join("") + '</ul></div>';
    }
    if (res.params) {
      h += '<div class="pv14-cfg-group"><h4>' + E(res.params.title) + '</h4><dl class="pv14-cfg-params">' + res.params.columns.map(function (c, i) {
        return '<div><dt>' + E(c) + '</dt><dd dir="auto">' + E(res.params.row[i] || "—") + '</dd></div>';
      }).join("") + '</dl></div>';
    }
    if (res.notes && res.notes.length) {
      h += '<ul class="pv14-cfg-notes">' + res.notes.map(function (n) { return '<li>' + E(n) + '</li>'; }).join("") + '</ul>';
    }
    h += '<div class="pv14-cfg-actions"><button type="button" class="pv14-btn pv14-btn-red" data-cfg-quote>استعلام با همین پیکربندی</button><button type="button" class="pv14-btn pv14-btn-ghost" data-add-inquiry="' + E(p.code) + '">افزودن به سبد استعلام</button></div>';
    h += '</div>';
    return h;
  }

  function configuratorBlock(p) {
    var cfg = CFG[p.cat];
    if (!cfg) return "";
    var st = cfgDefaults(p, cfg);
    return '<section id="pv14-config"><div class="pv14-wrap">' +
      '<div class="pv14-head"><span class="pv14-eyebrow">SMART CONFIGURATOR</span><h2>' + E(cfg.title) + '</h2><p>' + E(cfg.lead) + '</p></div>' +
      '<div class="pv14-cfg" data-pv14-cfg data-cat="' + E(p.cat) + '" data-code="' + E(p.code) + '">' +
        '<div class="pv14-cfg-form">' + cfgFormHtml(cfg, st) + '</div>' +
        '<div class="pv14-cfg-result" aria-live="polite" data-pv14-cfg-result>' + cfgResultHtml(cfg.run(st, p), p) + '</div>' +
      '</div>' +
      '<p class="pv14-note">پیکربندی پیشنهادی «برآورد عمومی – نیازمند تأیید فنی» است؛ مشخصات نهایی پس از بررسی کارشناس سهند لیزر تأیید می‌شود.</p>' +
    '</div></section>';
  }

  function bindConfigurator(p) {
    var box = document.querySelector("[data-pv14-cfg]");
    if (!box || box.dataset.bound) return;
    box.dataset.bound = "1";
    var cfg = CFG[p.cat];
    if (!cfg) return;
    var out = box.querySelector("[data-pv14-cfg-result]");
    function state() {
      var st = {};
      box.querySelectorAll("[data-cfg-field]").forEach(function (el) { st[el.dataset.cfgField] = el.value; });
      return st;
    }
    function draw() {
      out.innerHTML = cfgResultHtml(cfg.run(state(), p), p);
    }
    box.addEventListener("input", draw);
    box.addEventListener("change", draw);
    box.addEventListener("click", function (e) {
      var pr = e.target.closest("[data-cfg-preset]");
      if (pr) {
        var preset = cfg.presets && cfg.presets[Number(pr.dataset.cfgPreset)];
        if (preset) {
          Object.keys(preset.st).forEach(function (k) {
            var el = box.querySelector('[data-cfg-field="' + k + '"]');
            if (el) el.value = preset.st[k];
          });
          draw();
        }
        return;
      }
      if (e.target.closest("[data-cfg-quote]")) {
        var res = cfg.run(state(), p);
        try { sessionStorage.setItem("sahand-preview-27-power", (res.summary || []).join("\n")); } catch (err) {}
        var tmp = document.createElement("button");
        tmp.setAttribute("data-quote", "POWER_ADVICE");
        tmp.style.display = "none";
        document.body.appendChild(tmp);
        tmp.click();
        tmp.remove();
      }
    });
  }

  function sectionTitle(n, en, title, subtitle, lang){
    return '<div class="pv31-section-title"><div><span class="pv31-index">' + E(en) + ' / ' + fa(n) + '</span><h2>' + E(title) + '</h2></div><p>' + E(subtitle) + '</p></div>';
  }
  function productNav(p, lang){
    var items = lang === "en"
      ? [["pv31-intro", "Overview"], ["pv31-specs", "Specifications"], ["pv31-parts", "Components"], ["pv31-performance", "Performance"], ["pv31-applications", "Applications"], ["pv31-guide", "Guide"], ["pv31-install", "Installation"], ["pv31-service", "Service"], ["pv31-faq", "Questions"], ["pv31-quote", "Inquiry"]]
      : [["pv31-intro", "معرفی"], ["pv31-specs", "مشخصات فنی"], ["pv31-parts", "اجزا"], ["pv31-performance", "عملکرد"], ["pv31-applications", "کاربردها"], ["pv31-guide", "راهنمای خرید"], ["pv31-install", "نصب"], ["pv31-service", "خدمات"], ["pv31-faq", "پرسش‌ها"], ["pv31-quote", "استعلام"]];
    return '<nav class="pv31-product-nav" aria-label="' + (lang === "en" ? "Product sections" : "بخش‌های صفحهٔ محصول") + '"><div class="pv31-nav-inner">' + items.map(function (x) { return '<a href="#' + x[0] + '">' + E(x[1]) + '</a>'; }).join("") + '</div></nav>';
  }
  function productHero(p, C, lang){
    var name = C && lang === "en" ? C.name : p.name;
    var specs = keySpecs(p, lang);
    var slogan = C ? C.slogan : "";
    var shortText = lang === "en" ? (C ? C.intro[1] : p.summary) : p.summary;
    return '<section class="pv14-hero pv31-hero"><div class="pv14-wrap"><div class="pv14-hero-grid">' +
      '<div class="pv14-hero-media"><div class="pv14-frame"><img src="' + E(p.image) + '" alt="' + E(name) + '" loading="eager" fetchpriority="high"></div><span class="pv14-model" style="margin-top:14px">' + E(modelOf(p) || p.code) + ' <small>SAHAND LASER</small></span></div>' +
      '<div class="pv14-hero-copy"><span class="pv14-eyebrow" style="color:#f5c518">' + E(cat(p.cat).en) + '</span>' + langSwitch(lang) + '<h1>' + E(name) + '</h1>' + (slogan ? '<p class="pv14-slogan">' + E(slogan) + '</p>' : '') + '<p>' + E(shortText) + '</p>' +
      '<div class="pv14-hero-actions"><a class="pv14-btn pv14-btn-primary" href="#pv31-quote">' + L(lang, "درخواست مشاوره ↗", "Request advice ↗") + '</a><a class="pv14-btn pv14-btn-outline" href="#pv31-specs">' + L(lang, "مشاهدهٔ مشخصات", "View specifications") + '</a></div>' +
      '<div class="pv14-hero-specs">' + specs.map(function (s) { return '<div class="pv14-hspec">' + s[2] + '<div><b>' + E(s[1]) + '</b><span>' + E(s[0]) + '</span></div></div>'; }).join("") + '</div></div></div></div></section>';
  }
  function introV31(p, C, lang){
    var c = cat(p.cat);
    var adv = C ? C.advisory : p.summary;
    var paras = C ? C.intro : [p.summary];
    var benefits = lang === "en" ? ["Fit the application and production route before model selection", "Review operating cost, maintenance and support", "Confirm the result on a real sample"] : ["تناسب کاربرد و مسیر تولید، پیش از انتخاب مدل", "بررسی کیفیت، هزینهٔ نگهداری و خدمات پس از فروش", "تأیید نتیجه روی نمونهٔ واقعی پیش از تصمیم نهایی"];
    return '<section id="pv31-intro" class="pv31-section"><div class="pv14-wrap">' + sectionTitle("01", "INTRODUCTION", L(lang, "معرفی محصول", "Product overview"), L(lang, "کاربرد، انتخاب درست و جایگاه این مدل در مسیر تولید.", "Application, selection criteria and the role of this model in production."), lang) +
      '<div class="pv31-intro-grid"><div class="pv31-intro-copy"><p class="pv31-advice">' + E(adv) + '</p>' + paras.slice(1).map(function (x) { return '<p>' + E(x) + '</p>'; }).join("") + '<ul>' + benefits.map(function (x) { return '<li><i>✓</i>' + E(x) + '</li>'; }).join("") + '</ul></div><aside class="pv31-position"><h3>' + L(lang, "جایگاه محصول", "Product positioning") + '</h3><p>' + E(C ? C.intro[2] : c.intro) + '</p><div class="pv31-mini-spec"><b>' + E(powerText(p)) + '</b><span>' + L(lang, "توان نامی", "Rated power") + '</span></div></aside></div></div></section>';
  }
  function specsV31(p, C, lang){
    var items = [[L(lang, "مشتریان هدف", "Target customers"), C ? C.audience : cat(p.cat).audience], [L(lang, "شاسی دستگاه", "Machine frame"), C ? C.chassis : cat(p.cat).chassis], [L(lang, "پل دستگاه", "Gantry"), C ? C.bridge : cat(p.cat).bridge], [L(lang, "زیرساخت و ایمنی", "Infrastructure & safety"), C ? C.infrastructure : installOf(p).join("؛ ")]];
    var rows = C ? C.specs : [["کد محصول", p.code], ["خانواده", catLabel(p.cat)]];
    return '<section id="pv31-specs" class="pv31-section pv31-soft"><div class="pv14-wrap">' + sectionTitle("02", "TECHNICAL ID", L(lang, "شناسنامهٔ فنی دستگاه", "Technical specifications"), L(lang, "مشخصات پایه و چهار محور فنی برای شناخت دقیق‌تر دستگاه.", "Core specifications and four engineering dimensions of the machine."), lang) +
      '<div class="pv31-id-grid">' + items.map(function (x, i) { return '<details class="pv31-id-card"' + (i === 0 ? ' open' : '') + '><summary><span>' + fa(i + 1) + '</span>' + E(x[0]) + '</summary><p>' + E(x[1]) + '</p></details>'; }).join("") + '</div><div class="pv31-table-title"><h3>' + L(lang, "جدول مشخصات فنی", "Technical specification table") + '</h3></div>' + pvTable((lang === "en" && C ? C.name : p.name), [L(lang, "مشخصه", "Specification"), L(lang, "مقدار", "Value")], rows) + '</div></section>';
  }
  function explorerKind(p, name){
    if (/نازل|لنز|شیشه|سرامیک|مصرفی|پنجره/.test(name)) return "consumables";
    if (p.cat === "parts") return "parts";
    if (p.cat === "welding" && /هد|مشعل|بازو/.test(name)) return "welding-head";
    if (/سورس|منبع لیزر|منبع پرتو/.test(name)) return "source";
    if (/کنترلر|نرم.?افزار|رابط کاربری/.test(name)) return "controller";
    if (/هد/.test(name)) return "head";
    if (/چیلر|خنک/.test(name)) return "chiller";
    if (/گاز|سیم جوش/.test(name)) return "parts";
    if (p.cat === "consumables") return "consumables";
    if (p.cat === "source") return "source";
    if (p.cat === "head") return /اپتیک/.test(name) ? "consumables" : "head";
    return "parts";
  }
  function explorerCandidates(kind, p, partName){
    var power = powerOf(p) || 3000, codes = [], candidates = [];
    if (p.cat === "parts" || p.cat === "cleaning" || p.cat === "source" || p.cat === "consumables") return [];
    if (p.cat === "marking" && kind !== "source") return [];
    if (p.cat === "head" && kind !== "consumables") return [];
    if (p.cat === "welding" && (kind === "welding-head" || kind === "controller")) return [];
    if (kind === "source" && !candidates.length) candidates = cfgPick(cfgList("source"), power).list;
    else if (kind === "head" && !candidates.length) candidates = cfgPick(cfgHeadList(), power).list;
    else if (kind === "controller") {
      if (p.cat !== "cutting") return [];
      codes = power <= 3000 ? ["CTRL-FSCUT2000C", "CTRL-FSCUT2000E"] : ["CTRL-FSCUT2000E", "CTRL-FSCUT4000E"];
      candidates = codes.map(cfgProd).filter(Boolean);
    } else if (kind === "chiller") candidates = cfgPick(cfgList("parts").filter(function (x) { return /^(CC\d|CH-S&A-|CH-HANLI-)/i.test(x.code); }), power).list;
    else if (kind === "consumables") {
      if (p.cat === "head" && /لنز|اپتیک|محافظ/.test(partName || "")) {
        var lensCode = /RayTools|ریتولز/i.test(p.name) ? "CP-LENS-RAY" : /WSX/i.test(p.name) ? "CP-LENS-WSX" : /BLT/i.test(p.name) ? "CP-LENS-BLT" : "";
        candidates = lensCode ? [cfgProd(lensCode)].filter(Boolean) : [];
      } else if (p.cat === "cutting" && /نازل/.test(partName || "")) {
        candidates = products.filter(function (x) { return /^CN\d/.test(x.code); });
      } else candidates = [];
    }
    else if (kind !== "consumables") candidates = [];
    candidates = candidates.map(function (x) { return typeof x === "string" ? cfgProd(x) : (x && x.image ? x : cfgProd(x && x.code)); })
      .filter(function (x) { return x && x.code !== p.code; });
    if (kind === "source" || kind === "chiller") candidates = candidates.filter(function (x) {
      var componentPower = powerOf(x);
      return !power || !componentPower || componentPower <= power * 1.5;
    });
    return candidates;
  }
  function explorerTarget(kind, p, partName){
    return explorerCandidates(kind, p, partName).filter(function (x) { return !!x.image; })[0] || null;
  }
  function explorerSalesHtml(kind, p, partName){
    var candidates = explorerCandidates(kind, p, partName).slice(0, 3), links = candidates.map(function (item) {
      return '<a href="product.html?code=' + encodeURIComponent(item.code) + '">مشاهدهٔ صفحهٔ فروش ' + E(item.code) + ' ↗</a>';
    });
    if (!links.length) {
      var category = {source:"source",head:"head",controller:"head",chiller:"parts",parts:"parts",consumables:"consumables","welding-head":"welding"}[kind] || p.cat;
      if (p.cat === "welding" && (kind === "controller" || kind === "welding-head")) category = "welding";
      var fallback = "products.html?cat=" + encodeURIComponent(category) + "&component=" + encodeURIComponent(partName);
      links.push('<a href="' + E(fallback) + '">مشاهدهٔ محصولات مرتبط و استعلام سازگاری ↗</a>');
    }
    return links.join("");
  }
  function componentLocation(item, p, index){
    var category = p.cat, kind = item.k;
    if (kind === "controller") return { key:"inside", label:"محل نصب: داخل تابلو یا بدنه", anchor:[49,48] };
    if (kind === "chiller") {
      if (category === "cleaning") return { key:"verify", label:"محل نصب: وابسته به پیکربندی؛ تأیید شود", anchor:[70,68] };
      return { key:"outside", label:"محل نصب: بیرون دستگاه؛ کنار یا پشت", anchor:[68,70] };
    }
    if (kind === "source") {
      if (category === "cutting") return { key:"outside", label:"محل نصب: بیرون محفظهٔ برش", anchor:[68,34] };
      if (category === "marking") return { key:"inside", label:"محل نصب: داخل کابین دستگاه", anchor:[49,48] };
      return { key:"verify", label:"محل نصب دقیق: نیازمند تأیید مدل", anchor:[50,50] };
    }
    if (kind === "head" || kind === "welding-head") {
      if (category === "cutting") return { key:"mounted", label:"محل نصب: روی هد متحرک؛ بیرون بدنه", anchor:[55,31] };
      if (category === "marking") return { key:"mounted", label:"محل نصب: بالای کابین؛ بیرون بدنه", anchor:[50,27] };
      if (category === "welding" || category === "cleaning") return { key:"outside", label:"محل نصب: بیرون بدنه؛ دست/بازوی کار", anchor:[65,48] };
      return { key:"verify", label:"محل نصب دقیق: نیازمند تأیید مدل", anchor:[50,50] };
    }
    if (kind === "consumables") {
      if (["cutting","welding","marking","cleaning"].indexOf(category) >= 0) return { key:"mounted", label:"محل نصب: روی هد یا ابزار فرایند", anchor:[55,31] };
      return { key:"verify", label:"محل نصب دقیق: نیازمند تطبیق مدل", anchor:[50,50] };
    }
    if (kind === "parts" && category === "cutting") return { key:"inside", label:"محل نصب: داخل سازه یا تابلو دستگاه", anchor:[46,57] };
    return { key:"verify", label:"محل نصب دقیق: نیازمند تأیید سازنده", anchor:[50,50] };
  }
  function realExplodedPartHtml(item, index, position, p){
    var candidate = explorerTarget(item.k, p, item.t), fallback = {source:"source",head:"head",controller:"head",chiller:"parts",parts:"parts",consumables:"consumables","welding-head":"welding"}[item.k] || p.cat;
    var location = componentLocation(item, p, index);
    return '<div class="pv33-real-exploded-part pv33-place-' + location.key + '" data-install-location="' + location.key + '" style="left:' + position[0] + '%;top:' + position[1] + '%"><button type="button" class="pv31-explorer-hotspot pv33-real-hotspot' + (index === 0 ? ' is-active' : '') + '" data-explorer-hotspot="' + index + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '" aria-label="نمایش توضیح ' + E(item.t) + '؛ ' + E(location.label) + '" title="' + E(item.t) + '">' + (candidate ? '<img src="' + E(candidate.image) + '" alt="عکس واقعی ' + E(candidate.name) + '" loading="lazy" decoding="async"><span class="pv33-real-code" dir="ltr">' + E(candidate.code) + '</span>' : '<span class="pv33-real-no-photo">عکس واقعی مستقل<br>ثبت نشده</span>') + '<b>' + E(item.t) + '</b></button><span class="pv33-location-badge">' + E(location.label) + '</span>' + (candidate ? '<a class="pv33-real-sale-link" href="product.html?code=' + encodeURIComponent(candidate.code) + '">صفحهٔ فروش قطعه ↗</a>' : '<a class="pv33-real-sale-link" href="products.html?cat=' + E(fallback) + '">استعلام قطعه ↗</a>') + '</div>';
  }
  function engineeringExplorerV31(p, C, lang){
    var catalogParts = (S.components || {})[p.cat] || [];
    var rows = catalogParts.map(function (x) { return { t:x.name, d:x.role, n:x.pick }; });
    if (!rows.length && C && C.features) rows = C.features.map(function (x) { return { t:x.t, d:x.d, n:x.k }; });
    if (p.cat === "parts" && /^(CC\d|CH-S&A-|CH-HANLI-)/i.test(p.code)) rows = [
      {t:"مدار خنک‌کاری",d:"چیلر با گردش سیال، گرمای تجهیزات متصل را دفع می‌کند.",n:"نوع سیال، دبی، فشار و مدارهای موردنیاز را از دفترچهٔ همین مدل تطبیق دهید."},
      {t:"پمپ و گردش آب",d:"پمپ، سیال را در مدار چیلر و تجهیزات متصل به گردش درمی‌آورد.",n:"مشخصات پمپ و اتصالات داخلی به مدل سازنده وابسته است؛ پیش از سرویس، دفترچه را بررسی کنید."},
      {t:"مبدل و دفع گرما",d:"مبدل حرارتی، گرمای سیال را به محیط منتقل می‌کند.",n:"ظرفیت سرمایش و شرایط محیطی را با بار واقعی سورس و هد تأیید کنید."},
      {t:"کنترل دما و هشدار",d:"سامانهٔ کنترل، وضعیت دما و خطاهای قابل‌نمایش دستگاه را پایش می‌کند.",n:"نوع کنترل، آلارم‌ها و روش سرویس را فقط بر اساس مستندات همین مدل قطعی بدانید."}
    ];
    if (p.cat === "consumables") rows = [
      {t:"بدنه و اتصال به هد",d:"هندسهٔ بدنه و رزوه یا رابط، تعیین می‌کند قطعه با چه هد یا نگهدارنده‌ای جفت شود.",n:"کد قطعه و مدل هد را پیش از سفارش با کاتالوگ سازنده تطبیق دهید."},
      {t:"دهانه و لایهٔ نازل",d:"قطر دهانه و تک‌لایه یا دولایه بودن، مسیر گاز و کاربرد قطعه را مشخص می‌کند.",n:"اندازه و نوع را از روی قطعهٔ فعلی یا دفترچه تأیید کنید؛ شباهت ظاهری کافی نیست."},
      {t:"مسیر گاز و محافظت اپتیک",d:"در قطعات مرتبط، مسیر گاز و پنجرهٔ محافظ باید تمیز و بدون آسیب باشند.",n:"این توضیح عمومی خانواده است و برای هر کد، اجزای داخلی جداگانه فرض نمی‌کند."},
      {t:"سازگاری و صفحهٔ فروش",d:"قطعات مصرفی باید با مدل هد، ابعاد و فرایند مشخص سازگار باشند.",n:"کد محصول را همراه مدل هد و عکس قطعه برای تأیید نهایی ارسال کنید."}
    ];
    if (p.cat === "cutting") {
      rows = [
        {t:"سورس فایبر",d:"سورس، پرتو لیزر موردنیاز فرایند برش را تولید می‌کند.",n:"توان و مدل سورس این تصویر مفهومی است؛ کد دقیق را در مشخصات همین محصول و پیش‌فاکتور تأیید کنید."},
        {t:"هد برش و اپتیک",d:"هد، پرتو را روی قطعه متمرکز می‌کند و با نازل و گاز کمکی در کیفیت برش نقش دارد.",n:"مدل هد، لنز و نازل باید با توان سورس و نسخهٔ دستگاه تطبیق داده شود."},
        {t:"کنترلر و رابط کاربری",d:"کنترلر مسیر حرکت و اجرای فایل برش را مدیریت می‌کند.",n:"برند و مدل کنترلر برای هر پیکربندی باید از برگهٔ فنی تأیید شود."},
        {t:"سامانهٔ حرکت و گنتری",d:"ریل‌ها و درایوها حرکت هد را در محدودهٔ کاری دستگاه انجام می‌دهند.",n:"آرایش دقیق محور، سروو و ریل در این تصویر شماتیک است و به مدل وابسته است."},
        {t:"شاسی و میز کار",d:"شاسی و میز، ورق و اجزای متحرک را نگه می‌دارند.",n:"ابعاد، نوع میز و ظرفیت بارگیری را با نقشهٔ رسمی همان مدل بررسی کنید."},
        {t:"چیلر و خنک‌کاری",d:"چیلر گرمای اجزای متصل را دفع می‌کند.",n:"ظرفیت و مدار خنک‌کاری باید با سورس و هد انتخاب‌شده سازگار باشد."},
        {t:"گاز کمکی و نازل",d:"گاز کمکی و نازل در خروج مذاب و کیفیت لبهٔ برش اثر می‌گذارند.",n:"نوع گاز، فشار و قطر نازل به جنس، ضخامت و جدول رسمی پارامترها وابسته است."}
      ];
      if (/CT-003|CT-006|CT-007|CT-011/.test(p.code)) {
        if (/CT-006|CT-007/.test(p.code)) rows = rows.filter(function (x) { return x.t !== "گاز کمکی و نازل"; });
        rows.push({t:"محور روتاری",d:"روتاری برای چرخاندن قطعهٔ لوله‌ای یا پروفیل در مدل‌های مجهز به این گزینه استفاده می‌شود.",n:"نوع فک، قطر مجاز و سازگاری روتاری را از کاتالوگ همین دستگاه تأیید کنید."});
      }
      if (/CT-009|CT-013/.test(p.code)) rows.push({t:"سه‌نظام و تکیه‌گاه لوله",d:"سامانهٔ نگهدارنده، لوله یا پروفیل را در راستای محور برش می‌چرخاند و نگه می‌دارد.",n:"قطر و طول مجاز قطعه باید از نقشه و برگهٔ فنی مدل دقیق خوانده شود."});
      if (/CT-008|CT-012/.test(p.code)) rows.push({t:"کابین و ایمنی",d:"محفظهٔ دستگاه به حفاظت نوری و کنترل دسترسی هنگام کار کمک می‌کند.",n:"ردهٔ ایمنی، اینترلاک‌ها و دستورالعمل بهره‌برداری را با مستندات سازنده بررسی کنید."});
    }
    if (p.cat === "welding") {
      var weldType = /WL-008/.test(p.code) ? "robot" : /WL-009/.test(p.code) ? "jewelry" : /WL-005/.test(p.code) ? "spot" : /WL-010/.test(p.code) ? "channel" : "handheld";
      rows = [
        {t:"سورس لیزر جوش",d:"سورس انرژی نوری لازم برای ایجاد حوضچهٔ جوش را فراهم می‌کند.",n:"نوع CW یا QCW و توان واقعی را از مشخصات رسمی همین مدل تأیید کنید."},
        {t:weldType === "robot" ? "بازوی ربات و هد جوش" : weldType === "jewelry" ? "هد نقطه‌جوش و میکروسکوپ" : weldType === "spot" ? "هد نقطه‌جوش QCW" : weldType === "channel" ? "هد و فیکسچر حروف کانالی" : "مشعل یا هد جوش دستی",d:weldType === "robot" ? "بازوی ربات مسیر هد را برای جوش خودکار کنترل می‌کند." : weldType === "jewelry" ? "میکروسکوپ و هد نقطه‌ای برای جانمایی و اتصال قطعات ظریف به‌کار می‌روند." : weldType === "spot" ? "هد نقطه‌ای برای جوش‌های موضعی و تکرارشونده به‌کار می‌رود." : weldType === "channel" ? "فیکسچر و هد، قطعات حروف و تابلو را در محل اتصال نگه می‌دارند." : "مشعل دستی پرتو را در طول اتصال هدایت می‌کند.",n:"شکل و اتصالات هد در تصویر مفهومی‌اند؛ مدل قطعه و سازگاری آن را قبل از خرید تأیید کنید."},
        {t:"سامانهٔ خنک‌کاری",d:"خنک‌کاری، دمای اجزای وابسته را در محدودهٔ کاری نگه می‌دارد.",n:"نوع هواخنک یا آب‌خنک و ظرفیت واقعی بر اساس دفترچهٔ مدل تعیین شود."},
        {t:"کنترلر و رابط کاربری",d:"کنترلر، پارامترهای فرایند و فرمان دستگاه را مدیریت می‌کند.",n:"نسخهٔ نرم‌افزار و کنترلر را در فهرست اقلام قرارداد ثبت کنید."},
        {t:"فیبر انتقال و کابل‌ها",d:"فیبر و کابل‌ها انرژی و سیگنال را میان سورس و هد منتقل می‌کنند.",n:"شعاع خمش، طول و اتصالات را طبق راهنمای سازنده رعایت کنید."},
        {t:"گاز محافظ و اتصالات",d:"گاز محافظ، بسته به جنس و فرایند، از ناحیهٔ جوش محافظت می‌کند.",n:"گاز، دبی و رگلاتور مناسب را از دستورالعمل فرایند تأیید کنید."}
      ];
      if (weldType === "handheld") rows.push({t:"تغذیه‌کنندهٔ سیم",d:"در پیکربندی‌های مجهز، سیم جوش را با نرخ تنظیم‌شده به حوضچه می‌رساند.",n:"وجود و سازگاری فیدر برای هر مدل باید جداگانه تأیید شود."});
      if (weldType === "robot") rows.push({t:"سلول و ایمنی رباتیک",d:"فیکسچر، محدودهٔ حرکت و تجهیزات حفاظتی برای اجرای چرخهٔ خودکار هماهنگ می‌شوند.",n:"چیدمان نهایی، حفاظ و اینترلاک‌ها باید در طراحی یکپارچهٔ پروژه تأیید شوند."});
      if (weldType === "jewelry" || weldType === "spot") rows.push({t:"میز و فیکسچر قطعه",d:"میز و فیکسچر قطعه را برای جوش نقطه‌ای دقیق و تکرارپذیر نگه می‌دارند.",n:"ابعاد و اقلام تحویلی میز را با فروشنده بررسی کنید."});
      if (weldType === "jewelry") rows = [
        {t:"سورس لیزر جوش",d:"سورس انرژی نوری موردنیاز برای جوش ظریف را فراهم می‌کند.",n:"نوع سورس و توان واقعی را از برگهٔ فنی همان محصول تأیید کنید."},
        {t:"هد نقطه‌جوش و میکروسکوپ",d:"میکروسکوپ و اپتیک برای جانمایی و اتصال قطعات ظریف به‌کار می‌روند.",n:"بزرگ‌نمایی، نوع پالس و تنظیمات واقعی دستگاه به دفترچهٔ مدل وابسته است."},
        {t:"سامانهٔ خنک‌کاری",d:"خنک‌کاری، دمای اجزای وابسته را در محدودهٔ کاری نگه می‌دارد.",n:"نوع و ظرفیت خنک‌کاری را از مشخصات سازنده بررسی کنید."},
        {t:"کنترلر و رابط کاربری",d:"کنترلر پارامترهای پالس و فرمان دستگاه را مدیریت می‌کند.",n:"مدل کنترلر و قابلیت‌های واقعی آن را از برگهٔ فنی تأیید کنید."},
        {t:"فیبر انتقال و کابل‌ها",d:"فیبر و کابل‌ها انرژی و سیگنال را میان سورس و هد منتقل می‌کنند.",n:"نوع اتصال و دستور نگهداری را طبق راهنمای سازنده رعایت کنید."},
        {t:"میز و فیکسچر قطعه",d:"میز قطعه را برای دسترسی و جوش ظریف نگه می‌دارد.",n:"ابعاد و متعلقات تحویلی را با فروشنده بررسی کنید."},
        {t:"ابزار و متعلقات کارگاه",d:"متعلقات کارگاهی برای نگهداری و جانمایی قطعات کوچک استفاده می‌شوند.",n:"این تصویر، محتویات بستهٔ فروش را تأیید نمی‌کند؛ اقلام را در پیش‌فاکتور ثبت کنید."}
      ];
    }
    rows = rows.slice(0, 8);
    var items = rows.map(function (x) {
      var kind = explorerKind(p, x.t);
      return { k:kind, t:x.t, d:x.d, n:x.n || "سازگاری را با مدل دقیق و مستندات سازنده بررسی کنید." };
    });
    var positions = [[12,18],[36,16],[64,16],[88,38],[84,72],[65,84],[35,84],[12,60]];
    var canUse3d = false;
    var productAlt = E(p.name + " — نمای محصول و قطعات واقعی مرتبط");
    return '<section id="pv31-parts" class="pv31-section pv31-explorer-section"><div class="pv14-wrap">' + sectionTitle("03", "ENGINEERING EXPLORER", L(lang, "از نمای کلی تا جزئیات قطعه", "From the full product to its components"), L(lang, "عکس قطعات بیرون از دستگاه چیده شده؛ نشانگر و برچسب هر کارت، محل نصب داخل یا بیرون دستگاه را توضیح می‌دهد.", "Components are laid out outside the machine; each badge identifies its installation location."), lang) +
      '<div class="pv31-explorer-layout"><div class="pv31-explorer-sidebar"><div class="pv31-explorer-list" role="group" aria-label="اجزای محصول">' + items.map(function (x, i) { return '<button type="button" class="pv31-explorer-item' + (i === 0 ? ' is-active' : '') + '" data-explorer-part="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '"><span>' + fa(String(i + 1).padStart(2, "0")) + '</span><b>' + E(x.t) + '</b><small>' + E(x.d) + '</small></button>'; }).join("") + '</div><article class="pv31-explorer-detail" aria-live="polite">' + items.map(function (x, i) { var location=componentLocation(x,p,i); return '<div data-explorer-detail="' + i + '"' + (i ? ' hidden' : '') + '><span>COMPONENT DETAIL</span><h3>' + E(x.t) + '</h3><p>' + E(x.d) + '</p><strong class="pv33-detail-location pv33-place-' + location.key + '">' + E(location.label) + '</strong><small>' + E(x.n) + '</small><div class="pv31-explorer-sales">' + explorerSalesHtml(x.k, p, x.t) + '</div></div>'; }).join("") + '</article></div>' +
      '<div class="pv31-explorer-stage"><div class="pv31-explorer-image-view" data-explorer-image><div class="pv31-explorer-visual pv33-real-exploded-view" data-explorer-visual><div class="pv31-explorer-visual-inner pv33-real-exploded-inner" data-explorer-inner><figure class="pv31-explorer-main pv33-real-machine"><img src="' + E(p.image) + '" alt="تصویر واقعی دستگاه ' + productAlt + '" loading="lazy" draggable="false"><figcaption><b>' + E(p.name) + '</b><span dir="ltr">' + E(p.code) + '</span></figcaption></figure><svg class="pv33-real-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + items.map(function (item,i) { var pos=positions[i%positions.length], loc=componentLocation(item,p,i); return '<line class="pv33-line-' + loc.key + '" x1="' + pos[0] + '" y1="' + pos[1] + '" x2="' + loc.anchor[0] + '" y2="' + loc.anchor[1] + '"></line><circle class="pv33-pin-' + loc.key + '" cx="' + loc.anchor[0] + '" cy="' + loc.anchor[1] + '" r="1.1"><title>' + E(loc.label) + '</title></circle>'; }).join("") + '</svg>' +
      items.map(function (x, i) { return realExplodedPartHtml(x, i, positions[i % positions.length], p); }).join("") + '</div><div class="pv33-location-legend" aria-label="راهنمای محل نصب"><span class="pv33-place-inside">داخل دستگاه</span><span class="pv33-place-outside">بیرون دستگاه</span><span class="pv33-place-mounted">روی هد یا ابزار</span><span class="pv33-place-verify">نیازمند تأیید</span></div><p class="pv31-explorer-visual-note">قطعات به‌صورت انفجاری بیرون دستگاه نمایش داده می‌شوند؛ نشانگرهای روی عکس، محل نصب را به‌شکل شماتیک نشان می‌دهند. موقعیت‌های نیازمند تأیید با برچسب مشخص شده‌اند.</p></div>' +
      '<div class="pv31-explorer-rotation"><label for="pv31-explorer-angle">چرخش نمای محصول</label><button type="button" data-explorer-angle-step="-8" aria-label="چرخش تصویر به چپ">−</button><input id="pv31-explorer-angle" type="range" min="-28" max="28" value="0" data-explorer-angle aria-label="تغییر زاویهٔ نمای محصول"><button type="button" data-explorer-angle-step="8" aria-label="چرخش تصویر به راست">+</button><output data-explorer-angle-value>۰°</output></div><p class="pv31-explorer-hint">برای مرور قطعات، نشانگرهای روی تصویر یا فهرست را انتخاب کنید؛ لغزنده یا کشیدن تصویر زاویهٔ دید را تغییر می‌دهد.</p></div>' + (canUse3d ? '<div class="pv31-explorer-model" data-explorer-model hidden><div class="pv31-explorer-model-toolbar"><button type="button" class="is-active" data-explorer-explode aria-pressed="true">نمای انفجاری</button><button type="button" data-explorer-assembled aria-pressed="false">نمای مونتاژشده</button><span>مدل سه‌بعدی مفهومی است و برای نمایش عملکرد کلی استفاده می‌شود.</span></div><canvas aria-label="مدل سه‌بعدی مفهومی دستگاه برش لیزر"></canvas><p data-explorer-model-status>مدل سه‌بعدی با انتخاب این نما بارگذاری می‌شود.</p></div>' : '') +
      '</div></div>' +
      '<p class="pv31-explorer-caution">تصاویر قطعات از رکوردهای واقعی کاتالوگ گرفته شده‌اند؛ برای قطعه‌ای که عکس واقعی مستقل ندارد، تصویر حدسی نمایش داده نمی‌شود. جای‌گذاری قطعات صرفاً برای معرفی است و نقشهٔ مونتاژ یا تأیید سازگاری نیست. مدل و BOM نهایی را پیش از سفارش با سازنده بررسی کنید.</p></div></section>';
  }
  function componentsV31(p, C, lang){
    return engineeringExplorerV31(p, C, lang);
  }
  function bindEngineeringExplorer(){
    var section = document.querySelector("#pv31-parts.pv31-explorer-section");
    if (!section || section.dataset.bound) return;
    section.dataset.bound = "1";
    var inner = section.querySelector("[data-explorer-inner]"), slider = section.querySelector("[data-explorer-angle]"), output = section.querySelector("[data-explorer-angle-value]"), angle = 0, dragStart = null;
    function select(index){
      section.querySelectorAll("[data-explorer-part]").forEach(function (button) { var on = Number(button.getAttribute("data-explorer-part")) === index; button.classList.toggle("is-active", on); button.setAttribute("aria-pressed", on ? "true" : "false"); });
      section.querySelectorAll("[data-explorer-hotspot]").forEach(function (button) { var on = Number(button.getAttribute("data-explorer-hotspot")) === index; button.classList.toggle("is-active", on); button.setAttribute("aria-pressed", on ? "true" : "false"); });
      section.querySelectorAll("[data-explorer-detail]").forEach(function (panel) { panel.hidden = Number(panel.getAttribute("data-explorer-detail")) !== index; });
      if (section.__pv31Model) section.__pv31Model.highlight(index);
    }
    section.__pv31SelectPart = select;
    section.querySelectorAll("[data-explorer-hotspot]").forEach(function (button) {
      var choose = function () { select(Number(button.getAttribute("data-explorer-hotspot"))); };
      button.addEventListener("pointerdown", choose);
      button.addEventListener("click", choose);
    });
    function setAngle(value){
      angle = Math.max(-28, Math.min(28, Number(value) || 0));
      if (inner) inner.style.transform = "perspective(1100px) rotateY(" + angle + "deg)";
      if (section.__pv31Model) section.__pv31Model.root.rotation.y = angle * Math.PI / 180;
      if (slider) slider.value = String(angle);
      if (output) output.value = fa(String(angle)) + "°";
    }
    section.addEventListener("click", function (event) {
      var part = event.target.closest && event.target.closest("[data-explorer-part],[data-explorer-hotspot]");
      if (part) { select(Number(part.getAttribute("data-explorer-part") || part.getAttribute("data-explorer-hotspot"))); return; }
      var step = event.target.closest && event.target.closest("[data-explorer-angle-step]");
      if (step) setAngle(angle + Number(step.getAttribute("data-explorer-angle-step")));
      var viewButton = event.target.closest && event.target.closest("[data-explorer-view]");
      if (viewButton) {
        var use3d = viewButton.getAttribute("data-explorer-view") === "3d";
        section.querySelector("[data-explorer-image]").hidden = use3d;
        section.querySelector("[data-explorer-model]").hidden = !use3d;
        section.querySelectorAll("[data-explorer-view]").forEach(function (button) { var active = button === viewButton; button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", active ? "true" : "false"); });
        if (use3d) initEngineeringModel(section);
      }
      var explodeButton = event.target.closest && event.target.closest("[data-explorer-explode],[data-explorer-assembled]");
      if (explodeButton && section.__pv31Model) {
        var explode = explodeButton.hasAttribute("data-explorer-explode");
        section.__pv31Model.setExploded(explode);
        section.querySelectorAll("[data-explorer-explode],[data-explorer-assembled]").forEach(function (button) { var active = button === explodeButton; button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", active ? "true" : "false"); });
      }
    });
    if (slider) slider.addEventListener("input", function () { setAngle(slider.value); });
    if (inner) {
      inner.addEventListener("pointerdown", function (event) { if (event.target.closest && event.target.closest(".pv31-explorer-hotspot")) return; dragStart = { x:event.clientX, angle:angle }; inner.setPointerCapture(event.pointerId); });
      inner.addEventListener("pointermove", function (event) { if (dragStart) setAngle(dragStart.angle + (event.clientX - dragStart.x) * .35); });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (name) { inner.addEventListener(name, function () { dragStart = null; }); });
      inner.addEventListener("click", function (event) {
        if (!event.target.closest || !event.target.closest(".pv31-explorer-main")) return;
        var x = event.clientX, y = event.clientY, nearest = null, distance = Infinity;
        section.querySelectorAll("[data-explorer-hotspot]").forEach(function (button) { var r = button.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = dx * dx + dy * dy; if (d < distance) { distance = d; nearest = button; } });
        if (nearest) select(Number(nearest.getAttribute("data-explorer-hotspot")));
      });
    }
  }
  function initEngineeringModel(section){
    if (section.__pv31Model || section.dataset.modelLoading) return;
    var host = section.querySelector("[data-explorer-model]"), canvas = host && host.querySelector("canvas"), status = host && host.querySelector("[data-explorer-model-status]");
    if (!host || !canvas) return;
    section.dataset.modelLoading = "1";
    function start(THREE){
      try {
        var renderer = new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:false,powerPreference:"low-power"});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        var scene = new THREE.Scene(); scene.background = new THREE.Color(0x111a21);
        var camera = new THREE.PerspectiveCamera(38,1,.1,100); camera.position.set(7.2,5.2,7.2); camera.lookAt(0,.65,0);
        scene.add(new THREE.HemisphereLight(0xd5e8ff,0x202a33,2.1));
        var key = new THREE.DirectionalLight(0xffffff,2.2); key.position.set(3,7,5); scene.add(key);
        var fill = new THREE.DirectionalLight(0x2bc6ea,1.1); fill.position.set(-5,3,-4); scene.add(fill);
        var root = new THREE.Group(); scene.add(root); var meshes = [], pickables = [], partGroups = [], anchors = [[-2.18,.8,-.42],[0,1.12,-.22],[0,1.25,0],[2.22,1.25,.65],[-2.18,.8,.72],[0,.66,0],[2.2,.74,-1.32],[2.73,1.1,-.62],[0,.82,-.22],[0,.3,0]], offsets = [[-1.2,.55,-.75],[0,1.05,-.25],[0,.28,1.15],[1.15,.45,.55],[-1.3,.45,.85],[0,-.7,0],[1.3,.6,-.9],[1.65,.7,-.35],[0,1.65,-.35],[-.2,.8,1.25]], links = [], explodeFactor = 0, explodeTarget = 1;
        for(var pg=0;pg<10;pg++){partGroups.push(new THREE.Group());root.add(partGroups[pg]);}
        function box(index,x,y,z,w,h,d,color){var mat=new THREE.MeshStandardMaterial({color:color,metalness:.52,roughness:.42,emissive:0x000000});var mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);mesh.userData.pv31Part=index;mesh.castShadow=true;mesh.receiveShadow=true;partGroups[index].add(mesh);meshes.push(mesh);pickables.push(mesh);return mesh;}
        var grid = new THREE.GridHelper(8,24,0x40505b,0x26333b); grid.position.y=-.04; root.add(grid);
        box(5,0,.66,0,3.5,.18,2.1,0x263746);
        for(var s=0;s<13;s++) box(5,0,.77,-.88+s*.145,3.28,.08,.025,0x111820);
        for(var leg=-1;leg<=1;leg+=2){box(9,leg*1.58,.32,0,.16,.66,.16,0x31485a);box(9,0,.28,leg*.92,3.32,.12,.14,0x31485a);}
        box(2,-1.48,1.12,0,.12,.16,2.18,0x536676);box(2,1.48,1.12,0,.12,.16,2.18,0x536676);
        box(2,0,1.42,-.22,3.2,.32,.25,0x43596b);
        box(1,0,1.27,-.22,.34,.38,.34,0x9cabb7);box(1,0,1.01,-.22,.14,.2,.14,0x52687a);
        var nozzle=new THREE.Mesh(new THREE.ConeGeometry(.08,.2,20),new THREE.MeshStandardMaterial({color:0xe6edf2,metalness:.8,roughness:.24}));nozzle.position.set(0,.82,-.22);nozzle.userData.pv31Part=8;partGroups[8].add(nozzle);meshes.push(nozzle);pickables.push(nozzle);
        box(0,-2.18,.55,-.42,.68,1.05,.72,0x273747);box(0,-2.18,1.12,-.42,.26,.08,.3,0x16212b);
        box(4,-2.18,.54,.72,.7,1.05,.65,0xc7d2da);for(var f=0;f<3;f++)box(4,-2.18,.66,.45+f*.24,.55,.018,.025,0x607481);
        box(3,2.22,.92,.65,.58,1.42,.16,0x3d5263);box(3,2.22,1.82,.65,.54,.56,.06,0x15242e);
        box(6,2.05,.74,-1.32,.16,1.4,.16,0x70aabc);box(6,2.33,.74,-1.32,.16,1.4,.16,0x4d85a0);
        box(7,2.73,.88,-.62,.72,1.68,.75,0x75838c);box(7,2.73,1.82,-.62,.44,.22,.44,0xaab4bb);
        box(9,1.76,.98,.8,.14,.26,.14,0xd02632);
        for(var li=0;li<10;li++){var startPoint=new THREE.Vector3(anchors[li][0],anchors[li][1],anchors[li][2]),endPoint=new THREE.Vector3(anchors[li][0]+offsets[li][0],anchors[li][1]+offsets[li][1],anchors[li][2]+offsets[li][2]),lineGeo=new THREE.BufferGeometry().setFromPoints([startPoint,endPoint]),line=new THREE.Line(lineGeo,new THREE.LineDashedMaterial({color:0xf5c518,dashSize:.1,gapSize:.07,transparent:true,opacity:.7}));line.computeLineDistances();line.visible=false;root.add(line);links.push(line);var badgeCanvas=document.createElement("canvas");badgeCanvas.width=128;badgeCanvas.height=128;var badgeCtx=badgeCanvas.getContext("2d");badgeCtx.beginPath();badgeCtx.arc(64,64,55,0,Math.PI*2);badgeCtx.fillStyle="#f5c518";badgeCtx.fill();badgeCtx.lineWidth=7;badgeCtx.strokeStyle="#ffffff";badgeCtx.stroke();badgeCtx.fillStyle="#111a21";badgeCtx.font="bold 58px Arial";badgeCtx.textAlign="center";badgeCtx.textBaseline="middle";badgeCtx.fillText(String(li+1),64,66);var badge=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(badgeCanvas),depthTest:false}));badge.position.set(anchors[li][0]+.3,anchors[li][1]+.42,anchors[li][2]);badge.scale.set(.34,.34,1);badge.renderOrder=10;badge.userData.pv31Part=li;partGroups[li].add(badge);pickables.push(badge);}
        function setExploded(on){explodeTarget=on?1:0;}
        function updateExplosion(){explodeFactor+=(explodeTarget-explodeFactor)*.16;if(Math.abs(explodeTarget-explodeFactor)<.003)explodeFactor=explodeTarget;for(var i=0;i<partGroups.length;i++){partGroups[i].position.set(offsets[i][0]*explodeFactor,offsets[i][1]*explodeFactor,offsets[i][2]*explodeFactor);}links.forEach(function(line){line.visible=explodeFactor>.02;});}
        function resize(){var r=host.getBoundingClientRect();if(r.width<1||r.height<1)return;renderer.setSize(r.width,Math.max(300,r.width*.68),false);camera.aspect=r.width/Math.max(300,r.width*.68);camera.updateProjectionMatrix();}
        var ro = window.ResizeObserver ? new ResizeObserver(resize) : null;if(ro)ro.observe(host);resize();
        var ray=new THREE.Raycaster(), pointer=new THREE.Vector2(), down=null;
        function pick(event){var r=canvas.getBoundingClientRect();pointer.x=((event.clientX-r.left)/r.width)*2-1;pointer.y=-((event.clientY-r.top)/r.height)*2+1;ray.setFromCamera(pointer,camera);var hit=ray.intersectObjects(pickables,false)[0];if(hit&&hit.object.userData.pv31Part!==undefined&&section.__pv31SelectPart)section.__pv31SelectPart(hit.object.userData.pv31Part);}
        canvas.addEventListener("pointerdown",function(e){down={x:e.clientX,y:e.clientY,rot:root.rotation.y};canvas.setPointerCapture(e.pointerId);});
        canvas.addEventListener("pointermove",function(e){if(down)root.rotation.y=down.rot+(e.clientX-down.x)*.012;});
        canvas.addEventListener("pointerup",function(e){if(down&&Math.abs(e.clientX-down.x)<5)pick(e);down=null;});canvas.addEventListener("pointercancel",function(){down=null;});
        function frame(){if(!document.body.contains(section))return;updateExplosion();renderer.render(scene,camera);requestAnimationFrame(frame);}requestAnimationFrame(frame);
        section.__pv31Model={root:root,setExploded:setExploded,highlight:function(index){meshes.forEach(function(mesh){mesh.material.emissive.setHex(mesh.userData.pv31Part===index ? 0x725200 : 0x000000);mesh.material.emissiveIntensity=mesh.userData.pv31Part===index ? .45 : 0;});}};
        setExploded(true);
        section.__pv31Model.highlight(0);section.dataset.modelLoading="";if(status)status.hidden=true;
      } catch(e) { section.dataset.modelLoading=""; if(status)status.textContent="مرورگر امکان نمایش مدل سه‌بعدی را نداد؛ تصویر برچسب‌دار همچنان در دسترس است."; }
    }
    if(window.THREE){start(window.THREE);return;}
    var script=document.createElement("script");script.src="assets/vendor/three.min.js?v=152";script.onload=function(){if(window.THREE)start(window.THREE);else if(status)status.textContent="مدل سه‌بعدی بارگذاری نشد؛ تصویر برچسب‌دار در دسترس است.";};script.onerror=function(){section.dataset.modelLoading="";if(status)status.textContent="مدل سه‌بعدی بارگذاری نشد؛ تصویر برچسب‌دار در دسترس است.";};document.head.appendChild(script);
  }
  function smartConfigPanel(p){
    var cfg = CFG[p.cat];
    if (!cfg) return "";
    var st = cfgDefaults(p, cfg);
    return '<div class="pv31-smart-chooser"><div class="pv31-smart-heading"><span>SMART MACHINE CONFIGURATION</span><h3>دستگاه را بر اساس کار واقعی‌تان انتخاب کنید</h3><p>جنس و ضخامت را مشخص کنید تا توان، دستگاه و اجزای پیشنهادی یک‌جا نمایش داده شوند.</p></div><div class="pv14-cfg" data-pv14-cfg data-cat="' + E(p.cat) + '" data-code="' + E(p.code) + '"><div class="pv14-cfg-form">' + cfgFormHtml(cfg, st) + '</div><div class="pv14-cfg-result" aria-live="polite" data-pv14-cfg-result>' + cfgResultHtml(cfg.run(st, p), p) + '</div></div><p class="pv31-caution">پیکربندی بالا پیشنهاد اولیه بر اساس داده‌های ثبت‌شده است؛ سازگاری نهایی سورس، هد، چیلر و پارامترها باید برای مدل دقیق توسط کارشناس تأیید شود.</p></div>';
  }
  function performanceV31(p, C, lang){
    var title = p.cat === "cutting" ? L(lang, "سرعت برش؛ بر اساس جنس، ضخامت و توان", "Cutting performance by material, thickness and power") : L(lang, "عملکرد و توانمندی", "Performance and capabilities");
    var lead = C ? C.guide : p.processNote || p.summary;
    var html = "";
    if (p.cat === "cutting" && T.cuttingParams && T.cuttingParams.powers && T.cuttingParams.powers.length) {
      var cp = T.cuttingParams, need = powerOf(p) || 3000;
      var sorted = cp.powers.slice().sort(function (a, b) { return Math.abs(a.kw * 1000 - need) - Math.abs(b.kw * 1000 - need); });
      var chosen = sorted[0];
      var mat = "carbon";
      var rows = chosen[mat] || [];
      html = '<div class="pv31-perf-toolbar"><div class="pv31-perf-modes" role="group" aria-label="' + L(lang, "حالت جدول عملکرد", "Performance table mode") + '"><button type="button" data-pv31-mode="reference" class="is-on">' + L(lang, "سرعت مرجع دستگاه ", "Machine reference speed ") + fa(need) + (lang === "en" ? " W" : " وات") + '</button><button type="button" data-pv31-mode="compare">' + L(lang, "مقایسه توان‌های مختلف", "Compare power ratings") + '</button></div><div class="pv31-power-tabs" data-pv31-power-tabs hidden role="group" aria-label="' + L(lang, "توان برای مقایسه", "Power for comparison") + '">' + cp.powers.map(function (x) { return '<button type="button" data-pv31-power="' + x.kw + '"' + (x.kw === chosen.kw ? ' class="is-on"' : '') + '>' + fa(x.kw) + ' kW</button>'; }).join("") + '</div></div><div class="pv31-material-tabs" role="group" aria-label="' + L(lang, "جنس ورق", "Sheet material") + '"><button type="button" data-pv31-mat="carbon" class="is-on">' + L(lang, "فولاد کربنی", "Carbon steel") + '</button><button type="button" data-pv31-mat="stainless">' + L(lang, "استنلس استیل", "Stainless steel") + '</button><button type="button" data-pv31-mat="aluminum">' + L(lang, "آلومینیوم", "Aluminum") + '</button><button type="button" data-pv31-mat="brass">' + L(lang, "برنج", "Brass") + '</button></div>' +
        '<div class="pv31-perf-table" data-pv31-table>' + pvTable(L(lang, "توان مرجع دستگاه ", "Machine reference power ") + fa(chosen.kw) + (lang === "en" ? " kW" : " کیلووات") + " — " + L(lang, "فولاد کربنی", "Carbon steel"), cp.columns, rows) + '</div>' +
        '<p class="pv31-caution">' + E(cp.note || L(lang, "مقادیر مرجع‌اند و باید با شرایط واقعی دستگاه تأیید شوند.", "Reference values must be confirmed under real machine conditions.")) + '</p><p class="pv31-source">' + L(lang, "منبع:", "Source:") + ' ' + E(cp.source || "") + '</p>';
    } else {
      var params = (T.guides && T.guides[p.cat] && T.guides[p.cat].parameters) || [];
      if (params.length) html = pvTable(title, [L(lang, "پارامتر", "Parameter"), L(lang, "مقدار مرجع", "Reference"), L(lang, "نکته", "Note")], params.map(function (r) { return lang === "en" ? [r[0], r[1], r[2]] : r; }));
      else html = pvTable(title, [L(lang, "مشخصه", "Specification"), L(lang, "مقدار", "Value")], (C ? C.specs : []).slice(0, 8));
      html += '<p class="pv31-caution">' + L(lang, "این بخش فقط اطلاعات ثبت‌شده برای همین خانواده را نشان می‌دهد؛ پارامترهای نهایی با مدل دقیق و آزمون نمونه تأیید می‌شوند.", "This section shows recorded information for this product family; final parameters must be confirmed for the exact model and by sample testing.") + '</p>';
    }
    if (CFG[p.cat]) html += smartConfigPanel(p);
    return '<section id="pv31-performance" class="pv31-section"><div class="pv14-wrap">' + sectionTitle("04", "PERFORMANCE", title, lead, lang) + html + '</div></section>';
  }
  function applicationArt(catName, index){
    var art = [
      '<svg viewBox="0 0 260 180" aria-hidden="true"><path d="M45 145V52h170v93M58 67h144v78H58zM72 86h47v32H72zM142 86h45v6h-45zm0 17h45v6h-45zM70 130h118M35 145h190M90 52V37h80v15"/><circle cx="76" cy="157" r="7"/><circle cx="184" cy="157" r="7"/></svg>',
      '<svg viewBox="0 0 260 180" aria-hidden="true"><path d="M42 139h176M59 139V65h142v74M76 65V48h108v17M75 84h110M77 103h44v25H77zM139 104h45v5h-45zm0 14h45v5h-45zM50 148h160"/><path d="M120 65v74M127 65l18 24-18 22 18 28"/><circle cx="67" cy="151" r="6"/><circle cx="193" cy="151" r="6"/></svg>',
      '<svg viewBox="0 0 260 180" aria-hidden="true"><path d="M52 144V62h156v82M66 75h128v56H66zM87 75v56M108 75v56M129 75v56M150 75v56M171 75v56M42 144h176M77 62V43h105v19M92 43V30h75v13"/><path d="M72 143v12m116-12v12M105 89h43v8h-43zm0 18h43v8h-43z"/></svg>',
      '<svg viewBox="0 0 260 180" aria-hidden="true"><path d="M49 142V75l36-22h91l35 22v67H49zM62 79h136v51H62zM82 53V38h98v15M70 96h34v24H70zM119 98h60m-60 15h60m-60 15h60M38 142h184"/><circle cx="72" cy="151" r="6"/><circle cx="188" cy="151" r="6"/></svg>'
    ];
    var shift = ({cutting:0,welding:1,marking:2,cleaning:3,source:2,head:1,parts:3,consumables:0})[catName] || 0;
    return art[(index + shift) % art.length];
  }
  function applicationsV31(p, C, lang){
    var apps = (C && C.applications || []).slice();
    var inds = (S.industries || []).filter(function (x) { return (x.cats || []).indexOf(p.cat) !== -1; });
    inds.forEach(function (x) { if (apps.length < 4 && apps.indexOf(x.name) === -1) apps.push(x.name); });
    if (!apps.length) apps = [catLabel(p.cat)];
    return '<section id="pv31-applications" class="pv31-section"><div class="pv14-wrap">' + sectionTitle("05", "APPLICATIONS", L(lang, "در چه صنایعی کاربرد دارد؟", "Where is it used?"), L(lang, "نمونه‌ای از کاربردها و مسیرهایی که این محصول در آن‌ها استفاده می‌شود.", "Examples of applications and production paths for this product."), lang) +
      '<div class="pv31-app-grid">' + apps.slice(0, 4).map(function (x, i) { return '<article class="pv31-app-card"><div class="pv31-app-art">' + applicationArt(p.cat, i) + '</div><div class="pv31-app-copy"><span>' + fa(String(i + 1).padStart(2, "0")) + ' / APPLICATION</span><h3>' + E(x) + '</h3><p>' + E((C && C.advisory || p.summary).split(".")[0] + ".") + '</p></div></article>'; }).join("") + '</div></div></section>';
  }
  function guideV31(p, C, lang){
    var production = p.selectionCriteria || (C ? C.guide : p.summary);
    var needs = lang === "en" ? ["Power supply and independent grounding", "Installation space, loading and service access", "Assist/shielding gas and clean air", "Fume extraction and filtration", "Operator training and maintenance plan"] : ["برق سه‌فاز و ارت متناسب با پیکربندی", "فضای نصب، بارگیری و دسترسی سرویس", "گاز کمکی یا محافظ و هوای تمیز", "مکش دود و فیلتراسیون مناسب", "آموزش اپراتور و برنامهٔ نگهداری"];
    return '<section id="pv31-guide" class="pv31-section pv31-guide-band"><div class="pv14-wrap">' + sectionTitle("06", "PURCHASING GUIDE", L(lang, "قبل از انتخاب، این موارد را مشخص کنید", "Before choosing, define these items"), L(lang, "این بخش به گفت‌وگوی فنی دقیق‌تر پیش از خرید کمک می‌کند.", "Use these points to prepare a precise technical discussion before purchase."), lang) +
      '<div class="pv31-guide-grid"><article class="pv31-guide-card"><h3>' + L(lang, "اطلاعات فرایند تولید شما", "Your production process") + '</h3><p>' + E(production) + '</p><ul>' + [L(lang,"جنس و ضخامت قطعه","Part material and thickness"),L(lang,"ابعاد قطعه و محدودهٔ کار","Part size and working area"),L(lang,"تیراژ و ساعت کارکرد روزانه","Volume and daily operating hours"),L(lang,"کیفیت و نوع نتیجهٔ نهایی","Required quality and finish")].map(function(x){return '<li>'+E(x)+'</li>';}).join("") + '</ul></article><article class="pv31-guide-card pv31-guide-dark"><h3>' + L(lang, "زیرساخت و خدمات موردنیاز", "Infrastructure and service needs") + '</h3><ul>' + needs.map(function(x){return '<li>'+E(x)+'</li>';}).join("") + '</ul></article></div></div></section>';
  }
  function installDrawing(p, lang){
    if (p.drawings && p.drawings.length) return '<div class="pv31-drawing"><img src="' + E(p.drawings[0]) + '" alt="' + L(lang, "نقشهٔ ابعادی ", "Dimensional drawing — ") + E(p.name) + '" loading="lazy"><small>' + L(lang, "نقشهٔ ثبت‌شدهٔ محصول", "Product drawing on file") + '</small></div>';
    var work = workingText(p);
    var isCut = p.cat === "cutting" && work && /\d/.test(work);
    var dims = isCut ? work.replace(/\s/g, "") : "";
    var svg = '<svg viewBox="0 0 560 330" role="img" aria-label="' + L(lang,"نمای شماتیک نصب","Installation schematic") + '"><rect x="78" y="66" width="404" height="210" rx="2"/><rect x="106" y="88" width="348" height="166"/><path d="M106 171h348M280 88v166M78 54v-18m404 18v-18M66 66H48m18 210H48"/><path d="M90 42h380m-8-6 8 6-8 6M90 42l8-6m-8 6 8 6"/><path d="M42 76v190m-6-8 6 8 6-8m-6-182 6 8m-6-8-6 8"/><circle cx="118" cy="273" r="10"/><circle cx="440" cy="273" r="10"/><text x="280" y="30" text-anchor="middle">' + (isCut ? L(lang,"محدودهٔ کاری ","Working area ")+E(dims)+" mm" : L(lang,"شماتیک نصب — ابعاد دقیق از کاتالوگ مدل","Installation schematic — exact dimensions per model")) + '</text><text x="280" y="307" text-anchor="middle">' + (isCut ? L(lang,"نمای شماتیک محدودهٔ کار — نه ابعاد خارجی دستگاه","Working-area schematic — not the machine footprint") : L(lang,"نمای شماتیک / بدون مقیاس","Schematic / not to scale")) + '</text></svg>';
    return '<div class="pv31-drawing pv31-generated-drawing">' + svg + '<small>' + L(lang, "نمای راهنمای نصب؛ برای ابعاد خارجی دستگاه، نقشهٔ مدل را از سهند لیزر دریافت کنید.", "Installation guide only; request the model drawing for the machine footprint.") + '</small></div>';
  }
  function installV31(p, C, lang){
    var list = C ? C.install : installOf(p);
    return '<section id="pv31-install" class="pv31-section"><div class="pv14-wrap">' + sectionTitle("07", "INSTALLATION", L(lang, "آماده‌سازی محل نصب", "Prepare the installation site"), L(lang, "پیش از تحویل، زیرساخت محل با پیکربندی نهایی دستگاه تطبیق داده شود.", "Confirm site infrastructure against the final machine configuration before delivery."), lang) +
      '<div class="pv31-install-grid"><div><h3>' + L(lang, "الزامات اصلی", "Key requirements") + '</h3><ul class="pv31-requirements">' + list.map(function(x){return '<li><i>✓</i><span>'+E(x)+'</span></li>';}).join("") + '</ul></div>' + installDrawing(p, lang) + '</div></div></section>';
  }
  function serviceV31(p, C, lang){
    var items = C ? C.buy.slice(0, 3) : [];
    var warranty = C ? C.warranty[0] : {t:"گارانتی دستگاه",d:"شرایط گارانتی بر اساس مدل و پیکربندی اعلام می‌شود."};
    var docs = C ? C.docs[0] : {t:"مستندات محصول",d:"کاتالوگ و راهنمای فنی از تیم سهند لیزر دریافت می‌شود.",href:"downloads.html"};
    var cards = [
      {t: L(lang,"نصب و آموزش","Installation & training"), d: L(lang,"راه‌اندازی دستگاه و آموزش اپراتور متناسب با پیکربندی خرید.","Commissioning and operator training matched to the purchased configuration.")},
      {t: warranty.t, d: warranty.d},
      {t: L(lang,"چرا سهند لیزر؟","Why Sahand Laser?"), d: L(lang,"شفافیت در معرفی قطعات، مشاورهٔ متناسب با نیاز تولید و پشتیبانی مهندسی در طول بهره‌برداری.","Transparent component details, advice matched to production needs and engineering support throughout operation.")},
      {t: docs.t, d: docs.d, href: docs.href}
    ];
    return '<section id="pv31-service" class="pv31-section pv31-service-band"><div class="pv14-wrap">' + sectionTitle("08", "SERVICE", L(lang,"تخصص در لیزر، تعهد در خدمات","Laser expertise, service commitment"), L(lang,"نصب، آموزش، قطعات و پشتیبانی؛ جزئیات نهایی طبق قرارداد و پیکربندی محصول تأیید می‌شود.","Installation, training, parts and support; final terms are confirmed for the product configuration."), lang) +
      '<div class="pv31-service-grid">' + cards.map(function(x){var body='<h3>'+E(x.t)+'</h3><p>'+E(x.d)+'</p>';return x.href?'<a class="pv31-service-card" href="'+E(x.href)+'">'+body+'</a>':'<article class="pv31-service-card">'+body+'</article>';}).join("") + '</div></div></section>';
  }
  function faqV31(p, C, lang){
    var list = C ? C.faq.slice(0, 4) : cat(p.cat).faq.slice(0, 4);
    return '<section id="pv31-faq" class="pv31-section"><div class="pv14-wrap">' + sectionTitle("09", "FAQ", L(lang,"پرسش‌های متداول","Frequently asked questions"), L(lang,"پاسخ کوتاه به پرسش‌های مهم پیش از خرید و بهره‌برداری.","Short answers to key questions before purchase and operation."), lang) +
      '<div class="pv31-faq-layout"><div class="pv31-faq-list">' + list.map(function(x,i){return '<details'+(i===0?' open':'')+'><summary>'+E(x[0])+'</summary><p>'+E(x[1])+'</p></details>';}).join("") + '</div><div class="pv31-faq-side"><h3>'+L(lang,"سؤال فنی دیگری دارید؟","Have another technical question?")+'</h3><p>'+L(lang,"مدل دستگاه و جنس و ضخامت قطعه را بفرستید تا کارشناس پاسخ دقیق‌تری بدهد.","Send the model and part material and thickness for a more precise answer.")+'</p><a href="contact.html?product='+encodeURIComponent(p.code)+'">'+L(lang,"تماس با کارشناس","Talk to a specialist")+'</a></div></div></div></section>';
  }
  function quoteV31(p, C, lang){
    return '<section id="pv31-quote" class="pv31-section pv31-quote-band"><div class="pv14-wrap">' + sectionTitle("10", "INQUIRY", L(lang,"پیکربندی مناسب خط تولیدتان را بررسی کنیم","Let us review a configuration for your production line"), L(lang,"اطلاعات پایه را ثبت کنید؛ این فرم در پیش‌نمایش نمایشی است و به سامانهٔ فروش متصل نیست.","Enter basic details; this preview form is demonstrative and is not connected to the sales system."), lang) +
      '<form class="pv31-quote-form" data-pv31-quote><input type="hidden" name="product" value="'+E(p.code)+'"><label>'+L(lang,"نام و نام شرکت","Name and company")+'<input name="name" autocomplete="name"></label><label>'+L(lang,"شماره تماس","Phone")+'<input name="phone" inputmode="tel" autocomplete="tel"></label><label>'+L(lang,"شهر","City")+'<input name="city"></label><label>'+L(lang,"جنس و ضخامت ورق / قطعه","Material and thickness")+'<input name="material"></label><label class="pv31-quote-wide">'+L(lang,"توضیحات","Details")+'<textarea name="details" rows="3"></textarea></label><button type="submit">'+L(lang,"ثبت درخواست مشاوره (نمایشی)","Submit inquiry (preview)")+'</button><p data-pv31-status role="status">'+L(lang,"فرم نمونه بدون اتصال به سامانهٔ فروش.","Demo form; no connection to sales software.")+'</p></form></div></section>';
  }
  function bindV31(p, lang){
    var root = document.getElementById("pv14-root");
    if (!root) return;
    var form = root.querySelector("[data-pv31-quote]");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector("[data-pv31-status]");
      if (status) status.textContent = L(lang, "این فرم نمایشی است؛ برای ثبت درخواست واقعی با سهند لیزر تماس بگیرید.", "This is a preview form; contact Sahand Laser to submit a real request.");
    });
    if (root.dataset.v31Bound) return;
    root.dataset.v31Bound = "1";
    var currentPower = powerOf(p) || 3000, currentMat = "carbon", currentMode = "reference";
    root.addEventListener("click", function (e) {
      var powerButton = e.target.closest ? e.target.closest("[data-pv31-power]") : null;
      var materialButton = e.target.closest ? e.target.closest("[data-pv31-mat]") : null;
      var modeButton = e.target.closest ? e.target.closest("[data-pv31-mode]") : null;
      if (powerButton || materialButton || modeButton) {
        if (powerButton) currentPower = Number(powerButton.getAttribute("data-pv31-power")) * 1000;
        if (materialButton) currentMat = materialButton.getAttribute("data-pv31-mat");
        if (modeButton) currentMode = modeButton.getAttribute("data-pv31-mode");
        var cp = T.cuttingParams;
        if (cp && cp.powers) {
          if (currentMode === "reference") currentPower = powerOf(p) || currentPower;
          var chosen = cp.powers.filter(function (x) { return x.kw * 1000 === currentPower; })[0] || cp.powers[0];
          currentPower = chosen.kw * 1000;
          root.querySelectorAll("[data-pv31-mode]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-pv31-mode") === currentMode); });
          var powerTabs = root.querySelector("[data-pv31-power-tabs]");
          if (powerTabs) powerTabs.hidden = currentMode !== "compare";
          root.querySelectorAll("[data-pv31-power]").forEach(function (b) { b.classList.toggle("is-on", Number(b.getAttribute("data-pv31-power")) === chosen.kw); });
          root.querySelectorAll("[data-pv31-mat]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-pv31-mat") === currentMat); });
          var box = root.querySelector("[data-pv31-table]");
          var currentLang = window.__PV31_LANG || "fa";
          var materialNames = {carbon:L(currentLang,"فولاد کربنی","Carbon steel"),stainless:L(currentLang,"استنلس استیل","Stainless steel"),aluminum:L(currentLang,"آلومینیوم","Aluminum"),brass:L(currentLang,"برنج","Brass")};
          if (box) box.innerHTML = pvTable(L(currentLang, "توان مرجع دستگاه ", "Machine reference power ") + fa(chosen.kw) + (currentLang === "en" ? " kW" : " کیلووات") + " — " + materialNames[currentMat], cp.columns, chosen[currentMat] || []);
        }
        return;
      }
      var languageButton = e.target.closest ? e.target.closest("[data-pv-lang]") : null;
      if (languageButton) {
        var nextLang = languageButton.getAttribute("data-pv-lang");
        if (nextLang && nextLang !== (window.__PV31_LANG || "fa")) { window.__PV31_LANG = nextLang; render(p, nextLang); }
      }
    });
  }
  function build(p, lang){
    var cs = contentOf(p);
    var C = cs ? (cs[lang] || cs.fa) : null;
    return productHero(p, C, lang) + productNav(p, lang) + introV31(p, C, lang) + specsV31(p, C, lang) +
      componentsV31(p, C, lang) + performanceV31(p, C, lang) + applicationsV31(p, C, lang) +
      guideV31(p, C, lang) + installV31(p, C, lang) + serviceV31(p, C, lang) + faqV31(p, C, lang) + quoteV31(p, C, lang);
  }
  function isProductRoute(){
    return location.pathname.indexOf("/products/") !== -1 || /product\.html$/i.test(location.pathname);
  }
  function currentCode(){
    var m = new URLSearchParams(location.search).get("code");
    if (!m) m = decodeURIComponent(location.pathname.split("/").pop().replace(/\.html$/i, ""));
    return m;
  }
  function setMeta(p, lang){
    try {
      var cs = contentOf(p);
      var seo = cs ? (cs[lang] || cs.fa).seo : null;
      document.title = seo ? seo.title : (p.name + " | " + catLabel(p.cat) + " | سهند لیزر");
      var d = document.head.querySelector('meta[name="description"]');
      if (!d) { d = document.createElement("meta"); d.name = "description"; document.head.appendChild(d); }
      d.content = seo ? seo.description : (p.name + "؛ " + p.summary + " مشخصات فنی، کاربردها، الزامات نصب و خدمات پس از فروش. سهند لیزر.").slice(0, 200);
    } catch (e) {}
  }
  function render(p, lang){
    var root = document.getElementById("pv14-root");
    if (!root) return;
    root.dir = lang === "en" ? "ltr" : "rtl";
    root.lang = lang === "en" ? "en" : "fa";
    root.innerHTML = build(p, lang);
    bindV31(p, lang);
    bindConfigurator(p);
    bindEngineeringExplorer();
    setMeta(p, lang);
  }
  function mount(){
    if (!isProductRoute()) return true;
    var main = document.getElementById("main");
    if (!main) return false;
    var p = products.filter(function (x) { return x.code === currentCode(); })[0];
    if (!p) return true;
    if (!document.getElementById("pv33-real-exploder-css")) {
      var explorerCss = document.createElement("link");
      explorerCss.id = "pv33-real-exploder-css";
      explorerCss.rel = "stylesheet";
      explorerCss.href = (/\/products\//i.test(location.pathname) ? "../" : "") + "product-v31.css?v=pv33-install-location-1";
      document.head.appendChild(explorerCss);
    }
    if (document.getElementById("pv14-root")) return true;
    if (p.code === "CT-010") document.body.classList.add("pv31-manager-reference");
    document.querySelectorAll("#site [data-gx-host]").forEach(function (el) { el.remove(); });
    window.__SAHAND_PV14 = p.code;
    var lang = window.__PV31_LANG || "fa";
    main.innerHTML = '<div class="pv14" id="pv14-root"></div>';
    var root = document.getElementById("pv14-root");
    render(p, lang);
    root.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-pv-lang]") : null;
      if (!b) return;
      var nl = b.getAttribute("data-pv-lang");
      if (nl === (window.__PV31_LANG || "fa")) return;
      window.__PV31_LANG = nl;
      render(p, nl);
    });
    return true;
  }
  var tries = 0;
  var t = setInterval(function () {
    tries++;
    if (mount() && document.getElementById("pv14-root")) clearInterval(t);
    else if (tries >= 60) clearInterval(t);
  }, 100);
})();
