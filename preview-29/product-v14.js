/* preview-29 — رندرکنندهٔ استاندارد صفحهٔ محصول (طرح مهندسی V14)
   برای همهٔ محصولات کاتالوگ؛ داده‌ها از data.js + selection-data.js + tech-data.js */
(function () {
  "use strict";
  if (window.__SAHAND_PV14_LOADED) return;
  window.__SAHAND_PV14_LOADED = true;

  var D = window.SAHAND_DATA || {};
  var S = window.SAHAND_SELECTION || {};
  var T = window.SAHAND_TECH || {};
  var products = D.products || [];
  var TEL = "+983131320012", TEL_FA = "۰۳۱ ۳۱۳۲ ۰۰۱۲", WA = "https://wa.me/989125855548";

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
  function icon(name){
    var p = {
      power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
      area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="M4 9h16M9 4v16"/></svg>',
      structure: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 20V8l8-5 8 5v12"/><path d="M4 20h16M12 3v17"/></svg>',
      family: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>'
    };
    return p[name] || "";
  }
  function keySpecs(p){
    return [
      ["توان", powerText(p), icon("power")],
      [p.cat === "cutting" ? "محدودهٔ کاری" : "کاربرد اصلی", workingText(p), icon("area")],
      ["ساختار", structureText(p), icon("structure")],
      ["خانواده", catLabel(p.cat), icon("family")]
    ];
  }
  function hero(p){
    var c = cat(p.cat), model = modelOf(p) || p.code, specs = keySpecs(p);
    return '<section class="pv14-hero"><div class="pv14-wrap"><div class="pv14-hero-grid">' +
      '<div class="pv14-hero-media"><div class="pv14-frame"><img src="' + E(p.image) + '" alt="' + E(p.name) + '" loading="eager" fetchpriority="high"></div>' +
        '<span class="pv14-model" style="margin-top:14px">' + E(model) + " <small>SAHAND LASER</small></span></div>" +
      '<div class="pv14-hero-copy"><span class="pv14-eyebrow" style="color:#f5c518">' + E(c.en) + "</span><h1>" + E(p.name) + "</h1><p>" + E(c.positioning) + " " + E(p.summary) + "</p>" +
      '<div class="pv14-hero-actions"><button class="pv14-btn pv14-btn-primary" data-quote="' + E(p.code) + '">استعلام و مشاورهٔ خرید</button><a class="pv14-btn pv14-btn-outline" href="#pv14-specs">مشاهدهٔ مشخصات فنی</a></div>' +
      '<div class="pv14-hero-specs">' + specs.map(function (s) { return '<div class="pv14-hspec">' + s[2] + "<div><b>" + E(s[1]) + "</b><span>" + E(s[0]) + "</span></div></div>"; }).join("") + "</div></div>" +
      "</div></div>" +
      '<div class="pv14-hero-strip"><div class="pv14-wrap"><span>ساخت و پشتیبانی: <b>سهند لیزر</b></span><span>کد محصول: <b dir="ltr">' + E(p.code) + "</b></span><span>خانواده: <b>" + E(catLabel(p.cat)) + "</b></span><span>مقادیر نهایی نیازمند تأیید فنی است</span></div></div></section>";
  }
  function intro(p){
    var c = cat(p.cat);
    return '<section id="pv14-intro"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">ABOUT THE MACHINE</span><h2>معرفی محصول و جایگاه آن</h2></div><div class="pv14-intro-grid">' +
      '<div class="pv14-intro-text"><p class="lead">' + E(c.positioning) + "</p><p>" + E(p.summary) + "</p><p>" + E(p.detailDescription || c.intro) + "</p><p>" + E(c.advisory) + "</p>" +
      '<ul class="pv14-pollist"><li><i>✓</i><span>تناسب با کاربرد و مسیر تولید شما، پیش از انتخاب مدل</span></li><li><i>✓</i><span>کیفیت قطعات و پایداری عملکرد در بهره‌برداری روزمره</span></li><li><i>✓</i><span>دسترسی به نصب، آموزش، قطعات و خدمات تخصصی</span></li></ul></div>' +
      '<div class="pv14-intro-side"><div class="pv14-tagcard"><h3>جایگاه این محصول</h3><p>' + E(c.intro) + "</p></div>" +
      '<div class="pv14-statrow"><div class="pv14-stat"><b>' + E(powerText(p)) + "</b><span>توان</span></div><div class=\"pv14-stat\"><b dir=\"ltr\">" + E(modelOf(p) || p.code) + "</b><span>مدل</span></div><div class=\"pv14-stat\"><b>" + E(catLabel(p.cat)) + "</b><span>خانواده</span></div></div></div>" +
      "</div></div></section>";
  }
  function idCard(p){
    var c = cat(p.cat), specs = [["کد محصول", p.code], ["خانواده", catLabel(p.cat)]];
    if (modelOf(p)) specs.push(["مدل", modelOf(p)]);
    specs.push(["توان", powerText(p)]);
    if (p.cat === "cutting") specs.push(["محدودهٔ کاری", workingText(p)]);
    (p.specs || []).forEach(function (s) { specs.push([s[0], s[1]]); });
    var items = [
      ["مشتریان هدف", c.audience],
      ["شاسی دستگاه", c.chassis],
      ["پل دستگاه", c.bridge],
      ["زیرساخت و ایمنی", installOf(p).join("؛ ") + ". رعایت دستور کارخانه و مقررات ایمنی محلی مقدم است."]
    ];
    return '<section id="pv14-specs"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">ENGINEERING ID</span><h2>شناسنامهٔ فنی و مهندسی</h2><p>مشخصات این دستگاه بر پایهٔ تجربهٔ تیم فنی سهند لیزر انتخاب شده است. امکان سفارش با قطعات و پیکربندی متفاوت، متناسب با نیاز مشتری، وجود دارد.</p></div>' +
      '<div class="pv14-id"><div class="pv14-id-top"><p>چهار محور اصلی شناسنامه را باز کنید؛ جدول مشخصات فنی در پایین همین بخش آمده است.</p></div><div class="pv14-id-items">' +
      items.map(function (x, i) { return '<div class="pv14-id-item"><details' + (i === 0 ? " open" : "") + "><summary><i>" + fa(i + 1) + "</i>" + E(x[0]) + "</summary><div class=\"pv14-id-body\">" + E(x[1]) + "</div></details></div>"; }).join("") +
      "</div></div>" +
      '<div class="pv14-specwrap"><h3>جدول مشخصات فنی</h3>' + pvTable("مشخصات فنی " + p.name, ["مشخصه", "مقدار"], specs) + "</div>" +
      "</div></section>";
  }
  function components(p){
    var list = (S.components || {})[p.cat] || [];
    if (!list.length) return "";
    return '<section id="pv14-components"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">KNOW YOUR MACHINE</span><h2>اجزای دستگاه و مزایای آن‌ها</h2><p>تطبیق هر جزء با مدل، توان و کاربرد دستگاه، پیش از انتخاب اهمیت دارد.</p></div><div class="pv14-comp">' +
      list.map(function (x, i) { return '<article class="pv14-comp-card"><span class="pv14-num">' + fa(String(i + 1).padStart(2, "0")) + "</span><h3>" + E(x.name) + "</h3><p>" + E(x.role) + '</p><div class="pv14-pick"><b>نکتهٔ انتخاب:</b> ' + E(x.pick) + "</div></article>"; }).join("") +
      "</div></div></section>";
  }
  function applications(p){
    var c = cat(p.cat);
    var apps = (p.applications || []).length ? p.applications : ["کاربرد متناسب با این خانوادهٔ محصول"];
    var inds = (S.industries || []).filter(function (x) { return (x.cats || []).indexOf(p.cat) !== -1; }).slice(0, 6);
    return '<section id="pv14-applications"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">INDUSTRIAL USE</span><h2>کاربردهای صنعتی</h2><p>این محصول در چه صنایع و کارهایی به‌کار می‌آید.</p></div><div class="pv14-app">' +
      apps.map(function (a) { return '<article class="pv14-app-card"><h3>کاربرد</h3><p>' + E(a) + "</p></article>"; }).join("") +
      inds.map(function (x) { return '<article class="pv14-app-card"><h3>' + E(x.name) + "</h3><p>" + E(x.lead) + "</p></article>"; }).join("") +
      "</div></div></section>";
  }
  function guide(p){
    var c = cat(p.cat);
    var steps = [["STEP 1", "شناخت قطعه و کار", "جنس، ضخامت/ابعاد، تیراژ و کیفیت هدف را مشخص کنید."], ["STEP 2", "تطبیق فناوری", "خانواده، توان و پیکربندی متناسب با کار را انتخاب کنید."], ["STEP 3", "بررسی تجهیزات", "قطعات، گارانتی، دسترسی به مصرفی و خدمات را بسنجید."], ["STEP 4", "آزمون و نتیجه", "تنظیمات را روی نمونهٔ واقعی تأیید و ثبت کنید."]];
    return '<section id="pv14-guide"><div class="pv14-wrap"><div class="pv14-guide"><span class="pv14-eyebrow" style="color:#f5c518">SELECTION GUIDE</span><h2>راهنمای انتخاب پیش از خرید</h2><p>' + E(c.guide) + "</p><div class=\"pv14-steps\">" +
      steps.map(function (s) { return '<div class="pv14-step"><b>' + s[0] + "</b><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>"; }).join("") +
      '</div><div class="pv14-row" style="margin-top:24px;position:relative;z-index:1"><a class="pv14-btn pv14-btn-primary" href="chooser.html?use=' + E(p.cat) + '">راهنمای انتخاب مرحله‌ای</a><a class="pv14-btn pv14-btn-outline" href="power.html">جدول توان برش</a><a class="pv14-btn pv14-btn-outline" href="contact.html?product=' + E(p.code) + '">ارسال نیاز فنی</a></div></div></div></section>';
  }
  function install(p){
    var list = installOf(p), drawings = (p.drawings || []);
    var drawingHtml = drawings.length ? '<div class="pv14-drawings">' + drawings.map(function (u) { return '<div class="pv14-drawing"><img src="' + E(u) + '" alt="نقشه و نمای ابعادی ' + E(p.name) + '" loading="lazy"><span>نقشه / نمای ابعادی</span></div>'; }).join("") + "</div>" : '<div class="pv14-card"><p class="pv14-note" style="margin:0">نقشهٔ ابعادی این مدل در صورت نیاز از تیم فنی سهند لیزر دریافت می‌شود.</p></div>';
    return '<section id="pv14-install"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">SITE REQUIREMENTS</span><h2>ابعاد و الزامات نصب</h2><p>پیش از سفارش، زیرساخت کارگاه را برای این دستگاه آماده کنید.</p></div><div class="pv14-install-grid">' +
      '<ul class="pv14-install-list">' + list.map(function (x) { return "<li><i>✓</i><span>" + E(x) + "</span></li>"; }).join("") + "</ul>" + drawingHtml +
      "</div></div></section>";
  }
  function services(p){
    var items = [["گارانتی و پشتیبانی فنی", "پشتیبانی فنی و پیگیری خرابی بر پایهٔ شرایط گارانتی همان مدل."], ["نصب و راه‌اندازی", "نصب، راه‌اندازی و تنظیم اولیهٔ دستگاه در محل کارگاه."], ["آموزش اپراتور", "آموزش کار با دستگاه، تنظیم پارامتر و ایمنی کار."], ["تأمین قطعات و مصرفی", "تأمین نازل، شیشهٔ محافظ، لنز و قطعات جانبی مرتبط."], ["سرویس دوره‌ای", "بازرسی، تمیزکاری و کالیبراسیون بر اساس برنامهٔ نگهداری."], ["مشاورهٔ بهینه‌سازی", "بهبود پارامتر و فرایند برای کیفیت و بهره‌وری بیشتر."]];
    return '<section id="pv14-services"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">SERVICE & SUPPORT</span><h2>خدمات و پشتیبانی سهند لیزر</h2><p>در کنار دستگاه، خدمات نصب، آموزش، قطعات و پشتیبانی فنی ارائه می‌شود.</p></div><div class="pv14-service">' +
      items.map(function (x) { return '<article class="pv14-service-card"><h3>' + x[0] + "</h3><p>" + x[1] + "</p></article>"; }).join("") + "</div></div></section>";
  }
  function faq(p){
    var c = cat(p.cat), list = c.faq.slice();
    list.push(["قیمت و شرایط خرید چگونه اعلام می‌شود؟", "قیمت بر اساس مدل، توان، پیکربندی و نرخ روز اعلام می‌شود؛ برای دریافت قیمت و موجودی، کد محصول و نیاز کارتان را ارسال کنید."]);
    return '<section id="pv14-faq"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">FAQ</span><h2>پرسش‌های متداول</h2><p>پاسخ کوتاه به پرسش‌هایی که پیش از خرید مطرح می‌شود.</p></div><div class="pv14-faq">' +
      list.map(function (x, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + E(x[0]) + '</summary><div class="pv14-a">' + E(x[1]) + "</div></details>"; }).join("") + "</div></div></section>";
  }
  function related(p){
    var list = products.filter(function (x) { return x.cat === p.cat && x.code !== p.code; }).slice(0, 4);
    if (!list.length) return "";
    return '<section id="pv14-related"><div class="pv14-wrap"><div class="pv14-head"><span class="pv14-eyebrow">RELATED EQUIPMENT</span><h2>در همین خانواده</h2><p>مدل‌های مرتبط برای مقایسه و انتخاب دقیق‌تر.</p></div><div class="pv14-related">' +
      list.map(function (x) { return '<a class="pv14-related-card" href="product.html?code=' + encodeURIComponent(x.code) + '"><img src="' + E(x.image) + '" alt="' + E(x.name) + '" loading="lazy"><span class="pv14-rc-body"><b>' + E(x.name) + "</b><span dir=\"ltr\">" + E(x.code) + " · " + E(powerText(x)) + "</span></span></a>"; }).join("") + "</div></div></section>";
  }
  function cta(p){
    return '<section class="pv14-cta"><div class="pv14-wrap"><div><span class="pv14-eyebrow" style="color:#ffd7d9">REQUEST A QUOTE</span><h2>برای این محصول، مشاورهٔ فنی و قیمت بگیرید</h2><p>کد محصول، جنس و ابعاد کار و شرایط کارگاه را ارسال کنید؛ کارشناس سهند لیزر پیکربندی متناسب را بررسی می‌کند.</p></div><div><div class="pv14-cta-actions"><button class="pv14-btn pv14-btn-ghost" data-quote="' + E(p.code) + '">استعلام خرید</button><button class="pv14-btn pv14-btn-ghost" data-add-inquiry="' + E(p.code) + '">افزودن به سبد استعلام</button><label class="pv14-btn pv14-btn-ghost" style="cursor:pointer"><input type="checkbox" data-compare="' + E(p.code) + '"> مقایسه</label></div><p style="margin-top:14px;color:#fff"><a href="tel:' + TEL + '" dir="ltr" style="color:#fff">' + TEL_FA + '</a> · <a href="' + WA + '" target="_blank" rel="noopener" style="color:#fff">واتساپ</a></p></div></div></section>';
  }

  function build(p){
    return hero(p) + intro(p) + idCard(p) + components(p) + speedTableBlock(p) + applications(p) + guide(p) + install(p) + services(p) + faq(p) + related(p) + cta(p);
  }
  function isProductRoute(){
    return location.pathname.indexOf("/products/") !== -1 || /product\.html$/i.test(location.pathname);
  }
  function currentCode(){
    var m = new URLSearchParams(location.search).get("code");
    if (!m) m = decodeURIComponent(location.pathname.split("/").pop().replace(/\.html$/i, ""));
    return m;
  }
  function setMeta(p){
    try {
      document.title = p.name + " | " + catLabel(p.cat) + " | سهند لیزر";
      var d = document.head.querySelector('meta[name="description"]');
      if (!d) { d = document.createElement("meta"); d.name = "description"; document.head.appendChild(d); }
      d.content = (p.name + "؛ " + p.summary + " مشخصات فنی، کاربردها، الزامات نصب و خدمات پس از فروش. سهند لیزر.").slice(0, 200);
    } catch (e) {}
  }
  function mount(){
    if (!isProductRoute()) return true;
    var main = document.getElementById("main");
    if (!main) return false;
    if (document.getElementById("pv14-root")) return true;
    var p = products.filter(function (x) { return x.code === currentCode(); })[0];
    if (!p) return true;
    document.querySelectorAll("#site [data-gx-host]").forEach(function (el) { el.remove(); });
    window.__SAHAND_PV14 = p.code;
    setMeta(p);
    main.innerHTML = '<div class="pv14" id="pv14-root">' + build(p) + "</div>";
    return true;
  }
  var tries = 0;
  var t = setInterval(function () {
    tries++;
    if (mount() && document.getElementById("pv14-root")) clearInterval(t);
    else if (tries >= 60) clearInterval(t);
  }, 100);
})();
