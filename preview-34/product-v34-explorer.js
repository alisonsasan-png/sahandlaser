(function () {
  "use strict";
  if (window.__SAHAND_PV34_EXPLORER === "real-components-v1") return;
  window.__SAHAND_PV34_EXPLORER = "real-components-v1";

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
      if (product.asset) {
        var assetScript = document.querySelector('script[src*="product-v34-explorer.js"]');
        return new URL(product.asset, assetScript ? new URL(".", assetScript.src) : document.baseURI).href;
      }
      var script = document.querySelector('script[src*="product-v34-explorer.js"]');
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
    if (product && product.code) return previewLink("product.html?code=" + encodeURIComponent(product.code));
    return previewLink("products.html?cat=" + encodeURIComponent(category || "parts") + "&component=" + encodeURIComponent(title || ""));
  }

  function row(title, role, note, candidate, kind, place) {
    return { title: title, role: role, note: note, candidate: candidate, kind: kind, place: place };
  }

  function catalogPhoto(name, asset, category) {
    return { name: name, asset: asset, cat: category, image: asset };
  }

  function photoFor(candidate) {
    if (!candidate) return candidate;
    var photos = {
      "FS004": "assets/real-components/raycus-c1500-supplier.jpg",
      "CC003": "assets/real-components/sna-cwfl3000-supplier.jpg",
      "CC006": "assets/real-components/hanli-hl3000-supplier.jpg",
      "CH-S&A-6000": "assets/real-components/sna-cwfl6000-supplier.jpg",
      "CH-S&A-12000": "assets/real-components/sna-cwfl12000-supplier.jpg",
      "CH-S&A-20000": "assets/real-components/sna-cwfl20000-supplier.jpg",
      "CH-HANLI-6000": "assets/real-components/hanli-hl6000-supplier.jpg",
      "CH-HANLI-12000": "assets/real-components/hanli-hl12000-supplier.jpg",
      "CTRL-FSCUT2000E": "assets/real-components/fscut2000e-supplier-artwork.jpg",
      "CTRL-FSCUT4000E": "assets/real-components/fscut4000e-supplier-artwork.jpg",
      "CP-CERAMIC": "assets/real-components/ceramic-ring-supplier.jpg",
      "CN001": "assets/real-components/cutting-nozzle-supplier.jpg",
      "CP-LENS-BLT": "assets/real-components/lens-blt-supplier.jpg",
      "CP-LENS-RAY": "assets/real-components/lens-raytools-supplier.jpg",
      "CP-LENS-WSX": "assets/real-components/lens-wsx-supplier.jpg"
    };
    return photos[candidate.code] ? Object.assign({}, candidate, { asset: photos[candidate.code] }) : candidate;
  }

  function explain(part) {
    var details = {
      source: ["سورس، انرژی لیزر را با طول موج و کیفیت پرتو مشخص تولید می‌کند؛ انتخاب اشتباه می‌تواند کیفیت، پایداری و هزینهٔ نگهداری را تحت‌تأثیر بگذارد.", "پمپ نوری در محیط فعال، پرتو را تقویت می‌کند و مدارهای حفاظتی/خنک‌کاری شرایط کار را پایش می‌کنند. توان، نوع خروجی و رابط باید از پلاک و دیتاشیت همان قطعه خوانده شود."],
      head: ["هد، پرتو را به ناحیهٔ کار می‌رساند و در برش، اپتیک و نازل روی کیفیت لبه و پایداری فاصله اثر دارند.", "پرتو از ورودی هد عبور می‌کند، با اپتیک متمرکز می‌شود و از نازل به ناحیهٔ برش می‌رسد؛ مدل، رابط، پنجرهٔ محافظ و محدودهٔ توان باید با نسخهٔ دقیق هد تطبیق داده شوند."],
      chiller: ["کنترل دما برای حفظ کارکرد پایدار و جلوگیری از هشدار یا آسیب حرارتی اجزای مجاز لازم است.", "چیلر سیال را در مدار به گردش درمی‌آورد و گرما را دفع می‌کند. ظرفیت، تعداد مدار و نوع سیال باید طبق دفترچهٔ سورس/هد و پلاک چیلر تعیین شود."],
      controller: ["کنترلر، مسیر حرکت و هماهنگی فرآیند را مدیریت می‌کند؛ ناسازگاری نسخه یا سیم‌بندی می‌تواند راه‌اندازی را مختل کند.", "فایل مسیر و فرمان‌های اپراتور را به حرکت محورها و ورودی/خروجی‌های سامانه تبدیل می‌کند. خانواده، نسخهٔ سخت‌افزار و نرم‌افزار باید در فهرست تحویل مشخص باشند."],
      lens: ["پنجرهٔ محافظ از اپتیک داخلی در برابر پاشش و آلودگی محافظت می‌کند؛ قطعهٔ نامتناسب می‌تواند جذب یا افت کیفیت ایجاد کند.", "پنجرهٔ اپتیکی در محفظهٔ تعریف‌شده نصب می‌شود و به‌صورت مصرفی بازرسی/تعویض می‌شود. قطر، ضخامت، پوشش، طول موج و جایگاه بالا/پایین فقط با مدل و نسخهٔ هد تعیین می‌شوند."],
      nozzle: ["نازل جریان گاز را پیرامون ناحیهٔ برش هدایت می‌کند و باید با هد و فرآیند سازگار باشد.", "گاز کمکی از دهانهٔ نازل عبور می‌کند تا مذاب و آلودگی از شیار برش خارج شود. رزوه، قطر دهانه، شکل و هم‌محوری را با هد، جنس و پارامترهای تأییدشده تطبیق دهید."],
      "welding-head": ["هد/تفنگ، پرتو و در برخی پیکربندی‌ها گاز محافظ را به اتصال می‌رساند؛ ظاهر مشابه به‌تنهایی سازگاری را ثابت نمی‌کند.", "اپراتور فاصله و زاویه را طبق دستور سازنده نگه می‌دارد و سامانهٔ نوری پرتو را به درز می‌رساند. مدل تفنگ، فیبر، توان مجاز، نازل و خنک‌کاری باید از دفترچهٔ همان مجموعه تأیید شود."],
      "marking-head": ["اسکنر گالوو آینه‌ها را برای هدایت پرتو در میدان مارکینگ حرکت می‌دهد؛ مدل و دهانه روی میدان و سرعت اثر می‌گذارند.", "فرمان کنترلر به گالوانومترها می‌رسد، آینه‌ها زاویهٔ پرتو را تغییر می‌دهند و لنز میدان آن را روی سطح متمرکز می‌کند. مدل، رابط، میدان، طول موج و توان باید با هم تطبیق شوند."],
      "f-theta": ["لنز F-Theta پرتو را در میدان کاری متمرکز می‌کند؛ طول موج و فاصلهٔ کانونی آن باید با سورس و میدان انتخاب‌شده یکی باشد.", "پرتو خروجی اسکنر از مجموعهٔ عدسی عبور می‌کند تا در محدودهٔ تعریف‌شده روی سطح فوکوس شود. تصویر حاضر نمونهٔ 1064nm است و برای UV قابل تعمیم نیست."],
      "marking-controller": ["کنترلر مارکینگ طرح و فرمان‌های اسکنر/سورس را هماهنگ می‌کند؛ کارت برش جایگزین کنترلر مارکینگ نیست.", "نرم‌افزار طرح را به فرمان‌های زمان‌بندی‌شده برای اسکنر و منبع لیزر تبدیل می‌کند. برد، نرم‌افزار، رابط و نوع سورس باید از مدارک همان دستگاه مشخص شود."],
      cleaning: ["هد تمیزکاری پرتو را روی سطح پخش/اسکن می‌کند؛ شکل پرتو و تنظیم نامناسب ممکن است به زیرلایه آسیب بزند.", "اپراتور آلودگی و جنس پایه را مشخص می‌کند، سپس نوع اسکن، توان و سرعت را با آزمون کنترل‌شده روی نمونه می‌سنجد. اعداد عمومی جای دستور سازنده و آزمون سطح را نمی‌گیرند."],
      parts: ["کابل، فیبر و اتصالات، سیگنال یا انرژی را میان زیرسامانه‌ها منتقل می‌کنند؛ استاندارد اتصال و حداقل شعاع خمش مهم است.", "قطعه طبق نقشهٔ همان سازنده و نسخه نصب می‌شود. طول، کانکتور، مسیر حرکتی و شرایط محیطی را پیش از سفارش کنترل کنید."],
      consumables: ["قطعهٔ مصرفی مستقیماً در تماس با پرتو، گاز یا سطح کار است و انتخاب اشتباه می‌تواند کیفیت و هزینهٔ توقف را بالا ببرد.", "شناسه و ابعاد قطعه را با نمونهٔ قبلی، نقشهٔ هد و کاتالوگ همسان‌سازی کنید؛ فقط شباهت ظاهری برای سفارش کافی نیست."]
    };
    return details[part.kind] || details.parts;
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
    var markingScanner = catalogPhoto("هد اسکن گالوو مارکینگ؛ تصویر مرجع کاتالوگ Sino-Galvo", "assets/real-components/sinogalvo-marking-scan-head.jpg", "marking");
    var markingFTheta = catalogPhoto("لنز F-Theta با طول موج مرجع 1064 نانومتر؛ کاتالوگ Sino-Galvo", "assets/real-components/sinogalvo-f-theta-1064.jpg", "marking");
    var cleaningHead = catalogPhoto("هد دستی تمیزکاری 300 وات؛ مرجع کاتالوگ Sino-Galvo", "assets/real-components/sinogalvo-cleaning-head-300w.jpg", "cleaning");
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
      var weldingSource = source || (power >= 1000 ? fixed(power <= 1500 ? "FS004" : power <= 2000 ? "FS005" : "FS006") : power > 0 && power <= 500 ? fixed("SRC-RAY-QCW150") : null);
      var weldingCooler = cooler || (power >= 1000 ? fixed(power <= 1500 ? "CC001" : power <= 2000 ? "CC002" : "CC003") : null);
      var weldingNozzle = catalogPhoto("نازل دستی جوش؛ تصویر واقعی خانوادهٔ مصرفی SUP", "assets/real-components/welding-nozzle-supplier.webp", "welding");
      list = [
        row("سورس لیزر جوش", "تولید انرژی نوری فرایند جوش", "تصویر واقعی سورس مرجع از کاتالوگ است؛ توان، CW/QCW، برند و نصب این مدل فقط با پلاک یا BOM تأیید می‌شود.", weldingSource, "source", "واحد مستقل یا یکپارچه؛ وابسته به مدل"),
        row("هد یا مشعل جوش", "هدایت پرتو و گاز محافظ", "تصویر واقعی خانوادهٔ هد دستی SUP از کاتالوگ تأمین‌کننده است؛ نصب یا سازگاری آن با این مدل جوش تأیید نشده است.", catalogPhoto("تصویر کاتالوگ خانوادهٔ هد دستی جوش SUP", "assets/real-components/welding-head-supplier.jpg", "welding"), "welding-head", "متصل به مجموعهٔ جوش؛ محل دقیق وابسته به مدل"),
        row("خنک‌کاری", "پایدار نگه‌داشتن دمای اجزای وابسته", "از روی تصویر خانواده نمی‌توان آب‌خنک یا هواخنک بودن این دستگاه را تعیین کرد؛ عکس چیلر فقط پس از تأیید دفترچهٔ مدل نشان داده می‌شود.", null, "chiller", "وابسته به مدل"),
        row("فیبر و کابل‌ها", "انتقال پرتو و سیگنال میان اجزا", "طول، رابط و حداقل شعاع خمش باید از راهنمای سازندهٔ همین دستگاه خوانده شود.", null, "parts", "مسیر نصب‌شده روی دستگاه")
      ];
    } else if (product.cat === "marking") {
      var markingSource = [30, 50].includes(power) && ["FS001", "FS002"].includes(source && source.code) ? source : power === 5 ? catalogPhoto("منبع UV مدل JPT SEAL-355-3SE؛ مرجع 355 نانومتر، نه مدل نصب‌شده", "assets/real-components/jpt-seal-355-uv-reference.png", "source") : power === 100 ? catalogPhoto("منبع MOPA مدل JPT M7 100W؛ نمونهٔ واقعی کاتالوگ", "assets/real-components/jpt-m7-100w-mopa-reference.png", "source") : power === 60 ? catalogPhoto("منبع MOPA مدل JPT M7 60W؛ نمونهٔ واقعی کاتالوگ", "assets/real-components/jpt-m7-60w-mopa-reference.png", "source") : catalogPhoto("نمونهٔ واقعی منبع MOPA مدل JPT M7 60W؛ توان/مدل این دستگاه تأیید نشده", "assets/real-components/jpt-m7-60w-mopa-reference.png", "source");
      list = [
        row("سورس مارکینگ", "تولید پرتو متناسب با نوع مارکینگ", "تصویر واقعی محصول سازنده یا کاتالوگ است و فقط نمونهٔ مرجع به‌شمار می‌آید؛ طول موج، توان، پالس و برند نصب‌شده باید از پلاک و BOM همین دستگاه تأیید شود.", markingSource, "source", "داخل یا کنار بدنه؛ وابسته به مدل"),
        row("اسکنر و هد گالوو", "هدایت پرتو روی میدان حکاکی", "تصویر مرجع واقعی از کاتالوگ Sino-Galvo است؛ مدل، دهانه، میدان کاری و سازگاری با سورس این دستگاه تأیید نشده است.", markingScanner, "marking-head", "روی ستون یا داخل کابین"),
        row("لنز میدان F-Theta", "تمرکز پرتو و تعیین میدان کاری", "تصویر واقعی لنز 1064nm از کاتالوگ سازنده است؛ برای دستگاه UV مناسب فرض نشده و فاصلهٔ کانونی/میدان باید با طول موج و سورس تطبیق داده شود.", power === 5 ? null : markingFTheta, "f-theta", "روی هد گالوو"),
        row("کنترلر مارکینگ", "اجرای طرح و تنظیم پارامترها", "عکس واقعی کنترلر فیبر LMCV4 از کاتالوگ JCZ است؛ کنترلر/نسخهٔ نصب‌شده در این دستگاه تأیید نشده و با کنترلر برش یکی فرض نمی‌شود.", catalogPhoto("کنترلر مارکینگ فیبر JCZ LMCV4؛ تصویر مرجع", "assets/real-components/jcz-lmcv4-fiber-controller.jpg", "head"), "marking-controller", "داخل بدنه یا کابین")
      ];
    } else if (product.cat === "cleaning") {
      var cleaningSource = power === 200 ? catalogPhoto("منبع JPT CL2 200W؛ مرجع سازنده و نه تأیید سورس نصب‌شده", "assets/real-components/jpt-cl2-200-cleaning-source.png", "source") : null;
      var cleaningCooler = power >= 1500 ? cooler : null;
      list = [
        row("سورس تمیزکاری", "تولید پرتو مناسب پاک‌سازی سطح", "برای توان 200W یک تصویر واقعی از منبع JPT CL2 به‌عنوان مرجع سازنده نشان داده می‌شود؛ برند و نصب روی CL-001 تأیید نشده است. برای توان‌های دیگر سورس قطعی در مخزن نیست.", cleaningSource, "source", "داخل یا کنار بدنه؛ وابسته به مدل"),
        row("هد تمیزکاری", "اسکن و هدایت پرتو روی سطح", "تصویر واقعی هد دستی 300W از کاتالوگ Sino-Galvo است؛ مدل/توان و سازگاری آن با این دستگاه تأیید نشده و صرفاً مرجع شناخت قطعه است.", cleaningHead, "cleaning", "دستی یا نصب‌شده؛ وابسته به مدل"),
        row("خنک‌کاری", "مدیریت دمای مجموعه در کار مداوم", "این تصویر چیلر هم‌ردهٔ کاتالوگی است؛ نوع مدار، ظرفیت و نصب باید از کاتالوگ و فهرست تحویل مشخص شود.", cleaningCooler, "chiller", "وابسته به مدل"),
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

    if (product.cat === "welding") {
      list[2].candidate = weldingCooler;
      list[2].note = "عکس چیلر واقعی هم‌ردهٔ کاتالوگی است؛ نوع آب‌خنک/هواخنک، مدار و سازگاری با این دستگاه از روی تصویر تأیید نمی‌شود.";
      list[3].title = "نازل و متعلقات مشعل";
      list[3].role = "هدایت گاز محافظ و شکل‌دهی ناحیهٔ فرایند";
      list[3].note = "عکس واقعی خانوادهٔ نازل SUP است؛ مدل مشعل، رزوه و سازگاری نازل باید از فهرست همان مجموعه تأیید شود.";
      list[3].candidate = weldingNozzle;
      list[3].kind = "consumables";
      list[3].place = "انتهای مشعل؛ وابسته به مدل";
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
      candidate = photoFor(candidate);
      var src = photoUrl(candidate);
      return '<button type="button" class="pv32-exploded-part pv32-exploded-' + placements[index] + '" data-pv32-part="' + index + '" aria-pressed="' + (!index) + '" aria-label="' + esc(part.title) + (candidate ? "؛ عکس واقعی مرجع کاتالوگ" : "؛ عکس واقعی موجود نیست") + '">' +
        '<span class="pv32-exploded-index">' + fa(String(index + 1).padStart(2, "0")) + '</span>' +
        (src ? '<span class="pv32-exploded-photo"><img src="' + esc(src) + '" alt="' + esc(candidate.name) + '" loading="lazy" draggable="false"><i>عکس واقعی · مرجع کاتالوگ</i></span>' : '<span class="pv32-exploded-photo pv32-exploded-missing"><b>عکس واقعی این قطعه در مخزن نیست</b></span>') +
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
    var html = '<section id="pv34-parts" class="pv32-explorer-section" data-pv34-ready="real-components-v1"><div class="pv32-wrap">' +
      '<header class="pv32-explorer-head"><div><span class="pv32-explorer-kicker">ENGINEERING EXPLORER / 03 · PREVIEW 34</span><h2>نمای اجزای دستگاه با تصاویر واقعی کاتالوگ</h2></div><p>روی هر جزء بزنید تا محل‌نما، وضعیت تطبیق، شرح فنی و پیوند دسته یا صفحهٔ فروش را ببینید.</p></header>' +
      '<div class="pv32-explorer-layout"><aside class="pv32-explorer-sidebar"><div class="pv32-explorer-list" role="group" aria-label="اجزای دستگاه">' +
      list.map(function (part, index) { return '<button type="button" class="pv32-explorer-item' + (!index ? ' is-active' : '') + '" data-pv32-part="' + index + '" aria-pressed="' + (!index) + '"><span>' + fa(String(index + 1).padStart(2, "0")) + '</span><span><b>' + esc(part.title) + '</b><small>' + esc(part.role) + '</small></span><span aria-hidden="true">＋</span></button>'; }).join("") +
      '</div><article class="pv32-explorer-detail" aria-live="polite"><span>شرح قطعه</span><h3 data-pv32-title>' + esc(list[0] && list[0].title || "اجزای محصول") + '</h3><p data-pv32-role>' + esc(list[0] && list[0].role || "") + '</p><small data-pv32-note>' + esc(list[0] && list[0].note || "") + '</small><h4>اهمیت</h4><p data-pv32-importance></p><h4>هدف و نحوهٔ کار</h4><p data-pv32-how></p><div class="pv32-explorer-sales" data-pv32-link></div></article></aside>' +
      '<div class="pv32-explorer-stage"><div class="pv32-explorer-stage-head"><b>نمای انفجاری با عکس‌های واقعی قطعات</b><span>REAL CATALOG PHOTOS · ' + esc(product.code) + '</span></div>' + explodedStage(product, list, image) +
      '<div class="pv32-explorer-rotation"><label for="pv32-angle">چرخش نمای ترکیبی (نمایشی)</label><button type="button" data-pv32-angle="-4" aria-label="چرخش به چپ">−</button><input id="pv32-angle" type="range" min="-8" max="8" value="0" data-pv32-angle-slider aria-label="چرخش نمای ترکیبی"><button type="button" data-pv32-angle="4" aria-label="چرخش به راست">＋</button><output data-pv32-angle-value>۰°</output></div>' +
      '<p class="pv32-explorer-note">تصاویر قطعات از فایل‌های کاتالوگی موجود در پروژه‌اند؛ نمایش کنار دستگاه به‌تنهایی نصب یا سازگاری را ثابت نمی‌کند. مواردی که BOM یا پلاک مدل آن‌ها در دسترس نیست با عنوان «تطبیق‌نشده» عرضه می‌شوند و جای دقیق نصب باید با نقشهٔ سازنده و فهرست تحویل همان دستگاه تأیید شود.</p><p class="pv32-explorer-catalog-link"><a href="official-component-catalog.html">کاتالوگ مرجع برندها و تصاویر قطعات ↗</a><span aria-hidden="true"> · </span><a href="bom-intake-40-devices.html">ثبت BOM و عکس پلاک دستگاه ↗</a></p></div></div>' +
      '<div class="pv32-zoom" data-pv32-modal hidden role="dialog" aria-modal="true" aria-label="بزرگ‌نمایی تصویر"><div class="pv32-zoom-card"><button type="button" class="pv32-zoom-close" data-pv32-close aria-label="بستن">×</button><img data-pv32-modal-image alt=""><p data-pv32-modal-title></p></div></div></div></section>';
    var wrapper = document.createElement("div");
    wrapper.innerHTML = html;
    var section = wrapper.firstElementChild;
    if (oldSection) oldSection.replaceWith(section);
    else {
      var footer = document.querySelector("footer");
      if (footer) footer.before(section);
      else document.body.appendChild(section);
    }
    bindSection(section, product, list, image);
  }

  function bindSection(section, product, list, mainImage) {
    var title = section.querySelector("[data-pv32-title]");
    var role = section.querySelector("[data-pv32-role]");
    var note = section.querySelector("[data-pv32-note]");
    var importance = section.querySelector("[data-pv32-importance]");
    var how = section.querySelector("[data-pv32-how]");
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
      var longDescription = explain(part);
      importance.textContent = longDescription[0];
      how.textContent = longDescription[1];
      var href = productLink(part.candidate, part.kind === "source" ? "source" : part.kind === "head" ? "head" : part.kind === "chiller" || part.kind === "controller" || part.kind === "parts" ? "parts" : part.kind === "lens" || part.kind === "nozzle" || part.kind === "consumables" ? "consumables" : categoryOf(product), part.title);
      link.innerHTML = '<a href="' + esc(href) + '">' + (part.candidate && part.candidate.code ? "مشاهدهٔ صفحهٔ فروش " + esc(part.candidate.code) : "مشاهدهٔ دستهٔ فروش و استعلام") + ' ↗</a>';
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
    if (!/\/preview-34(?:\/|$)/i.test(location.pathname)) return false;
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
    var existing = document.querySelector("#pv31-parts, #pv32-parts, #pv34-parts, #components");
    if (!existing && !/\/preview-34\/products\/CT-004\.html$/i.test(location.pathname)) return false;
    if (existing && existing.dataset.pv34Ready === "real-components-v1") return false;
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
      if (document.querySelector("#pv34-parts") || retries > 160) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
