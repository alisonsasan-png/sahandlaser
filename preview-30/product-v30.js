/* preview-30 — صفحهٔ محصول مهندسی V14 + پیکربندی هوشمند (به‌جای جدول‌های توان)
   برای همهٔ محصولات کاتالوگ؛ داده‌ها از data.js + selection-data.js + tech-data.js */
(function () {
  "use strict";
  if (window.__SAHAND_PV30_LOADED) return;
  window.__SAHAND_PV30_LOADED = true;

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

  function build(p){
    return hero(p) + intro(p) + idCard(p) + components(p) + configuratorBlock(p) + applications(p) + guide(p) + install(p) + services(p) + faq(p) + related(p) + cta(p);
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
    bindConfigurator(p);
    return true;
  }
  var tries = 0;
  var t = setInterval(function () {
    tries++;
    if (mount() && document.getElementById("pv14-root")) clearInterval(t);
    else if (tries >= 60) clearInterval(t);
  }, 100);
})();
