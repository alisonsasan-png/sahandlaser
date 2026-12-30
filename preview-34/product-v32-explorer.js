(function () {
  "use strict";
  if (/\/preview-34(?:\/|$)/i.test(location.pathname)) {
    var ownScript = document.currentScript;
    var root = ownScript ? new URL(".", ownScript.src) : new URL("../", location.href);
    if (!document.querySelector('link[data-pv34-explorer]')) {
      var style = document.createElement("link");
      style.rel = "stylesheet";
      style.href = new URL("product-v34.css?v=7-real-components", root).href;
      style.dataset.pv34Explorer = "1";
      document.head.appendChild(style);
    }
    if (!document.querySelector('script[data-pv34-explorer]')) {
      var explorer = document.createElement("script");
      explorer.src = new URL("product-v34-explorer.js?v=7-real-components", root).href;
      explorer.dataset.pv34Explorer = "1";
      document.body.appendChild(explorer);
    }
    return;
  }
  if (window.__SAHAND_PV32_EXPLORER === "exploded-real-v2") return;
  window.__SAHAND_PV32_EXPLORER = "exploded-real-v2";

  var DATA = window.SAHAND_DATA || {};
  var SELECT = window.SAHAND_SELECTION || {};
  var products = DATA.products || [];
  var powerMap = SELECT.powerMap || {};
  var items = new Map(products.map(function (item) { return [item.code, item]; }));

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function fa(value) {
    return String(value).replace(/\d/g, function (digit) { return "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]; });
  }

  function codeFromLocation() {
    var queryCode = new URLSearchParams(location.search).get("code");
    if (queryCode) return queryCode;
    var match = location.pathname.match(/\/products\/([^/]+)\.html$/i);
    return match ? decodeURIComponent(match[1]) : "";
  }

  function powerOf(product) {
    if (product && Number(product.pv32Power)) return Number(product.pv32Power);
    var mapped = powerMap[product.code];
    if (mapped && Number(mapped.power)) return Number(mapped.power);
    var match = String(product.name || "").match(/([\d,]+)\s*(?:وات|W|کیلووات|kW)/i);
    if (!match) return 0;
    var amount = Number(match[1].replace(/,/g, ""));
    return /کیلووات|kW/i.test(match[0]) ? amount * 1000 : amount;
  }

  function photoUrl(product) {
    if (!product || !product.image) return "";
    try {
      var script = document.querySelector('script[src*="product-v32-explorer.js"]');
      var previewBase = script ? new URL(".", script.src) : document.baseURI;
      return new URL(product.image, previewBase).href;
    } catch (_) { return product.image; }
  }

  function bestByPower(category, target, predicate) {
    var pool = products.filter(function (product) {
      return product.cat === category && product.image && (!predicate || predicate(product));
    });
    if (!pool.length || !target) return null;
    pool.sort(function (a, b) {
      return Math.abs(powerOf(a) - target) - Math.abs(powerOf(b) - target);
    });
    var candidate = pool[0];
    var candidatePower = powerOf(candidate);
    var allowedDifference = Math.max(20, target * 0.12);
    return candidatePower && Math.abs(candidatePower - target) <= allowedDifference ? candidate : null;
  }

  function fixed(code) { return items.get(code) || null; }

  function previewLink(path) {
    return (/\/products\/[^/]+\.html$/i.test(location.pathname) ? "../" : "") + path;
  }

  function productLink(product, category, title) {
    if (product) return previewLink("product.html?code=" + encodeURIComponent(product.code));
    return previewLink("products.html?cat=" + encodeURIComponent(category || "parts") + "&component=" + encodeURIComponent(title || ""));
  }

  function row(title, role, note, candidate, kind, place) {
    return { title: title, role: role, note: note, candidate: candidate, kind: kind, place: place };
  }

  function makeRows(product) {
    var power = powerOf(product);
    var source = (product.cat === "marking" && ![30, 50].includes(power)) ? null : bestByPower("source", power, function (candidate) {
      if (product.cat === "marking") return ["FS001", "FS002"].includes(candidate.code);
      if (product.cat === "welding") return power >= 1000;
      return product.cat === "cutting" || product.cat === "source" || product.cat === "head" || product.cat === "parts";
    });
    var head = bestByPower("head", power, function (candidate) { return !/^CTRL-/i.test(candidate.code); });
    var cooler = bestByPower("parts", power, function (candidate) { return /^(CC\d|CH-S&A-|CH-HANLI-)/i.test(candidate.code); });
    var controller = power <= 3000 ? fixed("CTRL-FSCUT2000C") : power <= 6000 ? fixed("CTRL-FSCUT2000E") : fixed("CTRL-FSCUT4000E");
    var lens = fixed("CP-LENS-RAY");
    var nozzle = fixed("CN001");
    var list = [];

    if (product.cat === "cutting") {
      list = [
        row("سورس فایبر", "تولید پرتو لیزر", "واحد سورس معمولاً به‌صورت کابینت مستقل در کنار دستگاه نصب می‌شود. مدل و توان دقیق این تصویر فقط پس از تطبیق با مشخصات همان دستگاه قطعی است.", source, "source", "واحد مستقل کنار دستگاه"),
        row("هد برش RayTools", "تمرکز پرتو و هدایت گاز کمکی", "هد به مجموعهٔ حرکتی متصل می‌شود؛ مدل هد، توان و اتصالات باید با فهرست قطعات همان دستگاه تطبیق شود.", head, "head", "روی گنتری دستگاه"),
        row("کنترلر برش", "اجرای مسیر و فرمان حرکت", "عکس از کالای واقعی موجود در کاتالوگ است؛ مدل انتخابی، پیکربندی قطعی این دستگاه را ثابت نمی‌کند.", controller, "controller", "تابلو کنترل"),
        row("چیلر فایبر", "دفع گرمای مدارهای خنک‌کاری", "چیلر در تصویر به‌عنوان قطعهٔ مستقل نشان داده می‌شود. ظرفیت و مدارهای لازم باید با سورس و هد تأیید شود.", cooler, "chiller", "واحد مستقل کنار دستگاه"),
        row("محافظ لنز RayTools", "محافظت از اپتیک هد", "این تصویر، نمونهٔ واقعی محصول موجود است؛ قطر، ضخامت و پوشش اپتیک را با مدل دقیق هد بررسی کنید.", lens, "lens", "داخل مجموعهٔ هد"),
        row("نازل برش", "هدایت گاز کمکی در نوک هد", "تصویر از قطعهٔ موجود در کاتالوگ است؛ رزوه و قطر دهانه باید با هد و فرآیند واقعی تطبیق شود.", nozzle, "nozzle", "روی نوک هد")
      ];
    } else if (product.cat === "welding") {
      list = [
        row("سورس لیزر جوش", "تولید انرژی نوری فرایند جوش", "تنها وقتی نمونهٔ واقعی با محدودهٔ توان این صفحه در مخزن پیدا شود نمایش داده می‌شود؛ نوع CW یا QCW و توان نهایی را تأیید کنید.", source, "source", "واحد مستقل یا یکپارچه؛ وابسته به مدل"),
        row("هد یا مشعل جوش", "هدایت پرتو و گاز محافظ", "در مخزن عکس مجزای تأییدشده برای هد همین مدل ثبت نشده؛ برای جلوگیری از نمایش قطعهٔ نامرتبط، تصویر دیگری جایگزین نشده است.", null, "welding-head", "متصل به مجموعهٔ جوش"),
        row("خنک‌کاری", "پایدار نگه‌داشتن دمای اجزای وابسته", "از روی تصویر خانواده نمی‌توان آب‌خنک یا هواخنک بودن این دستگاه را تعیین کرد؛ عکس چیلر فقط پس از تأیید دفترچهٔ مدل نشان داده می‌شود.", null, "chiller", "وابسته به مدل"),
        row("فیبر و کابل‌ها", "انتقال پرتو و سیگنال میان اجزا", "طول، رابط و حداقل شعاع خمش باید از راهنمای سازندهٔ همین دستگاه خوانده شود.", null, "parts", "مسیر نصب‌شده روی دستگاه")
      ];
    } else if (product.cat === "marking") {
      var markingSource = [30, 50].includes(power) && ["FS001", "FS002"].includes(source && source.code) ? source : null;
      list = [
        row("سورس مارکینگ", "تولید پرتو متناسب با نوع مارکینگ", "فقط نمونه‌های واقعی ۳۰ و ۵۰ وات موجود در مخزن عکس دارند؛ برای UV، MOPA یا توان دیگر تصویر نامرتبط نشان داده نمی‌شود.", markingSource, "source", "داخل یا کنار بدنه؛ وابسته به مدل"),
        row("اسکنر و هد گالوو", "هدایت پرتو روی میدان حکاکی", "عکس قطعهٔ مستقل و مدل‌محور در مخزن ثبت نشده است؛ مدل و میدان کاری باید از برگهٔ فنی تأیید شود.", null, "head", "روی ستون یا داخل کابین"),
        row("لنز میدان F-Theta", "تمرکز پرتو و تعیین میدان کاری", "لنز محافظ RayTools برش جایگزین لنز F-Theta نیست؛ به همین علت در این بخش نمایش داده نمی‌شود.", null, "lens", "روی هد گالوو"),
        row("کنترلر مارکینگ", "اجرای طرح و تنظیم پارامترها", "تصویر و کد کنترلر مخصوص همین دستگاه در مخزن تأیید نشده است.", null, "controller", "داخل بدنه یا کابین")
      ];
    } else if (product.cat === "cleaning") {
      list = [
        row("سورس تمیزکاری", "تولید پرتو مناسب پاک‌سازی سطح", "مدل سورس مستقل و عکس تأییدشدهٔ هم‌خوان با این دستگاه در مخزن ثبت نشده است.", null, "source", "داخل یا کنار بدنه؛ وابسته به مدل"),
        row("هد تمیزکاری", "اسکن و هدایت پرتو روی سطح", "عکس واقعی و مدل‌محور هد تمیزکاری در مخزن موجود نیست؛ تصویر هد برش جایگزین نشده است.", null, "head", "دستی یا نصب‌شده؛ وابسته به مدل"),
        row("خنک‌کاری", "مدیریت دمای مجموعه در کار مداوم", "نوع خنک‌کاری این مدل باید از کاتالوگ و فهرست تحویل مشخص شود.", null, "chiller", "وابسته به مدل"),
        row("کنترلر و ایمنی", "تنظیم فرایند و حفاظت اپراتور", "عکس و نقشهٔ اختصاصی این زیرسامانه‌ها در مخزن ثبت نشده است.", null, "controller", "داخل بدنه یا کابین")
      ];
    } else if (product.cat === "head") {
      var isController = /^CTRL-/i.test(product.code);
      list = isController ? [
        row("کنترلر فعلی", "اجرای فرمان‌ها و مسیر برش", "محصول اصلی این صفحه است؛ نصب و سازگاری باید با نسخهٔ دستگاه بررسی شود.", null, "controller", "تابلو کنترل"),
        row("هد متناسب", "مجموعهٔ اپتیکی متصل به سامانه", "نمونهٔ واقعی هد از کاتالوگ؛ سازگاری نهایی با توان و کنترلر تأیید شود.", head, "head", "روی گنتری دستگاه"),
        row("محافظ لنز RayTools", "محافظت از اپتیک", "کد، قطر و ضخامت با مدل هد تطبیق داده شود.", lens, "lens", "داخل مجموعهٔ هد"),
        row("نازل برش", "هدایت گاز کمکی", "نمونهٔ واقعی کاتالوگ؛ رزوه و قطر باید با هد تطبیق شود.", nozzle, "nozzle", "روی نوک هد")
      ] : [
        row("هد اصلی", "مجموعهٔ متمرکزکنندهٔ پرتو", "محصول اصلی این صفحه؛ عکس کاتالوگی همین مدل در بالا نمایش داده شده است.", null, "head", "روی گنتری دستگاه"),
        row("سورس هم‌رده", "تولید پرتو متناسب با توان", "نمونهٔ واقعی موجود در کاتالوگ است و به‌معنای تأیید نصب روی این هد نیست.", source, "source", "واحد مستقل کنار دستگاه"),
        row("محافظ لنز", "محافظت از اپتیک هد", "قطر و پوشش محافظ را از روی نقشهٔ سازنده تأیید کنید.", lens, "lens", "داخل مجموعهٔ هد"),
        row("نازل", "هدایت گاز و پرتو در نقطهٔ کار", "سازگاری رزوه و دهانه با مدل هد باید قبل از خرید تأیید شود.", nozzle, "nozzle", "روی نوک هد")
      ];
    } else if (product.cat === "source") {
      list = [
        row("سورس اصلی", "تولید پرتو با توان و طول موج مشخص", "محصول اصلی صفحه؛ مشخصات واقعی را از برگهٔ فنی و پلاک دستگاه بخوانید.", null, "source", "واحد مستقل یا یکپارچه؛ وابسته به مدل"),
        row("هد متناسب با توان", "انتقال و تمرکز پرتو در فرایند", "نمونهٔ واقعی هد از کاتالوگ قطعات؛ نوع فرایند و رابط خروجی باید تطبیق داده شود.", head, "head", "روی دستگاه"),
        row("چیلر هم‌رده", "خنک‌کاری مدارهای مجاز", "نمونهٔ کاتالوگی نزدیک به توان ثبت‌شده؛ مدار و ظرفیت نهایی با سازنده تأیید شود.", cooler, "chiller", "واحد مستقل کنار دستگاه"),
        row("کنترلر", "هماهنگی فرمان و وضعیت سامانه", "مدل سازگار با سورس به نسخه و رابط دستگاه بستگی دارد.", controller, "controller", "تابلو کنترل")
      ];
    } else if (product.cat === "parts") {
      var isChiller = /^(CC\d|CH-S&A-|CH-HANLI-)/i.test(product.code);
      list = isChiller ? [
        row("چیلر اصلی", "حفظ دمای مدار خنک‌کاری", "محصول اصلی صفحه؛ تعداد مدار و ظرفیت طبق پلاک و کاتالوگ همین مدل بررسی شود.", null, "chiller", "واحد مستقل کنار دستگاه"),
        row("سورس هم‌رده", "تجهیز متصل به مدار خنک‌کاری", "نمونهٔ واقعی کاتالوگ است؛ اتصال مشترک این مدل و چیلر از روی توان به‌تنهایی تأیید نمی‌شود.", source, "source", "واحد مستقل کنار دستگاه"),
        row("کنترل فشار گاز", "تنظیم فشار در پیکربندی‌های مربوط", "این تصویر کاتالوگی فقط وقتی کاربرد دارد که مدل دستگاه، این رگولاتور را نیاز داشته باشد.", fixed("CP-SMC-ITV1050"), "parts", "خط گاز؛ فقط در پیکربندی مربوط")
      ] : [
        row("قطعهٔ اصلی", "محصول ثبت‌شده در این صفحه", "برای تعیین محل نصب، شمارهٔ قطعه و نقشهٔ سازندهٔ مدل مقصد را بررسی کنید.", null, "parts", "وابسته به مدل مقصد"),
        row("سورس مرجع", "جزء احتمالی در سامانهٔ لیزر", "نمونهٔ واقعی کاتالوگ؛ ارتباط با قطعهٔ این صفحه تأیید نشده است.", source, "source", "وابسته به دستگاه مقصد")
      ];
    } else if (product.cat === "consumables") {
      var linkedHead = null;
      if (/BM111/i.test(product.name || "")) linkedHead = fixed("CH003");
      else if (/BM114/i.test(product.name || "")) linkedHead = fixed("CH004");
      else if (/BM115/i.test(product.name || "")) linkedHead = fixed("CH005");
      list = [
        row("قطعهٔ مصرفی اصلی", "قطعهٔ ثبت‌شده برای فروش", "محصول اصلی صفحه؛ شباهت ظاهری قطعه، سازگاری با هد را ثابت نمی‌کند.", null, "consumables", "روی هد یا مسیر اپتیک"),
        row("هد مرجع", "بررسی ابعاد و رابط نصب", linkedHead ? "نام مدل در عنوان محصول با کد هد موجود تطبیق متنی دارد؛ رزوه و کد قطعه باز هم باید تأیید شود." : "مدل هد مناسب از داده‌های فعلی با اطمینان استخراج نشد؛ پیش از سفارش عکس و کد قطعه را تطبیق دهید.", linkedHead, "head", "روی دستگاه"),
        row("لنز محافظ RayTools", "محافظت از اپتیک", "فاصلهٔ کانونی، قطر و پوشش را با مدل هد و طول موج تطبیق دهید.", fixed("CP-LENS-RAY"), "lens", "داخل مجموعهٔ هد")
      ];
    }

    return list;
  }

  function categoryOf(product) {
    return product.cat === "source" ? "source" : product.cat === "head" ? "head" : product.cat === "parts" ? "parts" : product.cat === "consumables" ? "consumables" : product.cat;
  }

  function explodedStage(product, list, image) {
    var placements = list.length <= 2 ? ["left", "right"] : list.length <= 4 ? ["top-left", "top-right", "bottom-left", "bottom-right"] : ["top-left", "top-right", "middle-left", "middle-right", "bottom-left", "bottom-right"];
    var anchors = {
      "top-left": [14, 15, 36, 33], "top-right": [86, 15, 64, 33],
      "middle-left": [14, 50, 31, 50], "middle-right": [86, 50, 69, 50],
      "bottom-left": [14, 85, 36, 67], "bottom-right": [86, 85, 64, 67],
      left: [12, 50, 32, 50], right: [88, 50, 68, 50]
    };
    var lines = list.map(function (_, index) {
      var a = anchors[placements[index]];
      return '<path class="pv32-exploded-line" data-pv32-line="' + index + '" d="M ' + a[0] + ' ' + a[1] + ' L ' + a[2] + ' ' + a[3] + '"></path><circle class="pv32-exploded-anchor" data-pv32-anchor="' + index + '" cx="' + a[2] + '" cy="' + a[3] + '" r=".7"></circle>';
    }).join("");
    var components = list.map(function (part, index) {
      var candidate = part.candidate;
      var src = photoUrl(candidate);
      return '<button type="button" class="pv32-exploded-part pv32-exploded-' + placements[index] + '" data-pv32-part="' + index + '" aria-pressed="' + (!index) + '" aria-label="' + esc(part.title) + (candidate ? "؛ عکس واقعی کاتالوگ" : "؛ عکس واقعی موجود نیست") + '">' +
        '<span class="pv32-exploded-index">' + fa(String(index + 1).padStart(2, "0")) + '</span>' +
        (src ? '<span class="pv32-exploded-photo"><img src="' + esc(src) + '" alt="' + esc(candidate.name) + '" loading="lazy" draggable="false"><i>عکس واقعی کاتالوگ</i></span>' : '<span class="pv32-exploded-photo pv32-exploded-missing"><b>عکس واقعی این قطعه در مخزن نیست</b></span>') +
        '<b class="pv32-exploded-label">' + esc(part.title) + '</b><small>' + esc(part.place) + '</small></button>';
    }).join("");
    var productName = product.name || product.code;
    return '<div class="pv32-exploded-canvas" data-pv32-canvas>' +
      '<svg class="pv32-exploded-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + lines + '</svg>' +
      '<figure class="pv32-exploded-machine"><button type="button" data-pv32-zoom="machine" aria-label="بزرگ‌نمایی تصویر ' + esc(productName) + '"><img src="' + esc(image) + '" alt="تصویر واقعی دستگاه ' + esc(productName) + '" loading="eager" draggable="false"></button><figcaption><b>' + esc(productName) + '</b><span>' + esc(product.code) + '</span></figcaption></figure>' +
      components + '</div>';
  }

  function buildSection(product, oldSection) {
    var list = makeRows(product);
    var image = photoUrl(product);
    var category = categoryOf(product);
    var productName = product.name || product.code;
    var html = '<section id="pv32-parts" class="pv32-explorer-section" data-pv32-ready="exploded-real-v2"><div class="pv32-wrap">' +
      '<header class="pv32-explorer-head"><div><span class="pv32-explorer-kicker">ENGINEERING EXPLORER / 03 · PREVIEW 32</span><h2>نمای انفجاری دستگاه با عکس قطعات واقعی</h2></div><p>دستگاه در مرکز و قطعات واقعیِ موجود در کاتالوگ در اطراف آن جدا شده‌اند. روی هر جزء بزنید تا شرح و لینک فروش آن را ببینید.</p></header>' +
      '<div class="pv32-explorer-layout"><aside class="pv32-explorer-sidebar"><div class="pv32-explorer-list" role="group" aria-label="اجزای دستگاه">' +
      list.map(function (part, index) { return '<button type="button" class="pv32-explorer-item' + (!index ? ' is-active' : '') + '" data-pv32-part="' + index + '" aria-pressed="' + (!index) + '"><span>' + fa(String(index + 1).padStart(2, "0")) + '</span><span><b>' + esc(part.title) + '</b><small>' + esc(part.role) + '</small></span><span aria-hidden="true">＋</span></button>'; }).join("") +
      '</div><article class="pv32-explorer-detail" aria-live="polite"><span>COMPONENT DETAIL</span><h3 data-pv32-title>' + esc(list[0] && list[0].title || "اجزای محصول") + '</h3><p data-pv32-role>' + esc(list[0] && list[0].role || "") + '</p><small data-pv32-note>' + esc(list[0] && list[0].note || "") + '</small><div class="pv32-explorer-sales" data-pv32-link></div></article></aside>' +
      '<div class="pv32-explorer-stage"><div class="pv32-explorer-stage-head"><b>نمای انفجاری با عکس‌های واقعی قطعات</b><span>REAL CATALOG PHOTOS · ' + esc(product.code) + '</span></div>' + explodedStage(product, list, image) +
      '<div class="pv32-explorer-rotation"><label for="pv32-angle">چرخش نمای ترکیبی (نمایشی)</label><button type="button" data-pv32-angle="-4" aria-label="چرخش به چپ">−</button><input id="pv32-angle" type="range" min="-8" max="8" value="0" data-pv32-angle-slider aria-label="چرخش نمای ترکیبی"><button type="button" data-pv32-angle="4" aria-label="چرخش به راست">＋</button><output data-pv32-angle-value>۰°</output></div>' +
      '<p class="pv32-explorer-note">عکس‌های برچسب‌خوردهٔ «کاتالوگ» از تصاویر موجود محصولات قطعات هستند. نمایش کنار دستگاه، جای دقیق نصب یا سازگاری آن قطعه را تأیید نمی‌کند؛ محل و کد نهایی را با نقشهٔ سازنده و فهرست اقلام همان مدل تطبیق دهید. برای جزء فاقد عکس واقعی، تصویر ساختگی جایگزین نشده است.</p><p class="pv32-explorer-catalog-link"><a href="official-component-catalog.html">کاتالوگ مرجع برندها و تصاویر قطعات ↗</a></p></div></div>' +
      '<div class="pv32-zoom" data-pv32-modal hidden role="dialog" aria-modal="true" aria-label="بزرگ‌نمایی تصویر"><div class="pv32-zoom-card"><button type="button" class="pv32-zoom-close" data-pv32-close aria-label="بستن">×</button><img data-pv32-modal-image alt=""><p data-pv32-modal-title></p></div></div></div></section>';
    var wrapper = document.createElement("div");
    wrapper.innerHTML = html;
    var section = wrapper.firstElementChild;
    if (oldSection) oldSection.replaceWith(section);
    else document.body.appendChild(section);
    bindSection(section, product, list, image);
  }

  function bindSection(section, product, list, mainImage) {
    var title = section.querySelector("[data-pv32-title]");
    var role = section.querySelector("[data-pv32-role]");
    var note = section.querySelector("[data-pv32-note]");
    var link = section.querySelector("[data-pv32-link]");
    var modal = section.querySelector("[data-pv32-modal]");
    var modalImage = section.querySelector("[data-pv32-modal-image]");
    var modalTitle = section.querySelector("[data-pv32-modal-title]");
    function select(index) {
      var part = list[index];
      if (!part) return;
      section.querySelectorAll("[data-pv32-part]").forEach(function (button) {
        var active = Number(button.getAttribute("data-pv32-part")) === index;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
      section.querySelectorAll("[data-pv32-line],[data-pv32-anchor]").forEach(function (line) {
        line.classList.toggle("is-active", Number(line.getAttribute("data-pv32-line") || line.getAttribute("data-pv32-anchor")) === index);
      });
      title.textContent = part.title;
      role.textContent = part.role;
      note.textContent = part.note + (part.candidate ? " · محل‌نما: " + part.place : " · " + part.place);
      var href = productLink(part.candidate, part.kind === "source" ? "source" : part.kind === "head" ? "head" : part.kind === "chiller" || part.kind === "controller" || part.kind === "parts" ? "parts" : part.kind === "lens" || part.kind === "nozzle" || part.kind === "consumables" ? "consumables" : categoryOf(product), part.title);
      link.innerHTML = '<a href="' + esc(href) + '">' + (part.candidate ? "مشاهدهٔ صفحهٔ فروش " + esc(part.candidate.code) : "مشاهدهٔ دسته و استعلام قطعه") + ' ↗</a>';
    }
    function openImage(src, label) {
      if (!src || !modal) return;
      modalImage.src = src;
      modalImage.alt = label;
      modalTitle.textContent = label;
      modal.hidden = false;
    }
    section.addEventListener("click", function (event) {
      var button = event.target.closest("[data-pv32-part]");
      if (button) { select(Number(button.getAttribute("data-pv32-part"))); return; }
      if (event.target.closest("[data-pv32-zoom]") && mainImage) { openImage(mainImage, product.name || product.code); return; }
      if (event.target.closest("[data-pv32-close]") || event.target === modal) modal.hidden = true;
      var step = event.target.closest("[data-pv32-angle]");
      if (step) {
        var slider = section.querySelector("[data-pv32-angle-slider]");
        slider.value = String(Math.max(-8, Math.min(8, Number(slider.value) + Number(step.getAttribute("data-pv32-angle")))));
        slider.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });
    section.querySelectorAll(".pv32-exploded-part").forEach(function (tile, index) {
      var img = tile.querySelector("img");
      if (img) tile.addEventListener("dblclick", function () { openImage(img.currentSrc || img.src, img.alt); });
      tile.addEventListener("contextmenu", function (event) { event.preventDefault(); if (img) openImage(img.currentSrc || img.src, img.alt); });
      tile.setAttribute("aria-label", list[index].title + (img ? "؛ برای بزرگ‌نمایی کلیک راست یا دوبار کلیک کنید" : ""));
    });
    var slider = section.querySelector("[data-pv32-angle-slider]");
    slider.addEventListener("input", function () {
      var value = Number(slider.value) || 0;
      section.querySelector("[data-pv32-canvas]").style.transform = "perspective(1300px) rotateY(" + value + "deg)";
      section.querySelector("[data-pv32-angle-value]").value = fa(String(value)) + "°";
    });
    document.addEventListener("keydown", function closeOnEscape(event) {
      if (event.key === "Escape" && !modal.hidden) { modal.hidden = true; }
    });
    select(0);
  }

  function apply() {
    if (!/\/preview-32(?:\/|$)/i.test(location.pathname)) return false;
    if (!products.length) return false;
    var code = codeFromLocation();
    var product = items.get(code);
    if (!product || !["cutting", "welding", "marking", "cleaning"].includes(product.cat)) return false;
    if (code === "CT-004" && /\/products\/CT-004\.html$/i.test(location.pathname)) {
      var pageMachineImage = Array.prototype.find.call(document.images, function (image) {
        return /DZ3015S/i.test(image.alt || "");
      });
      product = Object.assign({}, product, {
        name: "دستگاه برش لیزر فایبر تک‌میز DZ3015S",
        image: pageMachineImage && pageMachineImage.currentSrc || product.image,
        pv32Power: 3000
      });
    }
    var existing = document.querySelector("#pv31-parts, #pv32-parts, #components");
    if (!existing || (existing.id === "pv32-parts" && existing.dataset.pv32Ready === "exploded-real-v2")) return false;
    if (existing.dataset.pv32Ready === "exploded-real-v2") return false;
    buildSection(product, existing);
    return true;
  }

  function start() {
    apply();
    var observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true, subtree: true });
    var retries = 0;
    var timer = setInterval(function () {
      retries++;
      apply();
      if (document.querySelector("#pv32-parts") || retries > 160) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
