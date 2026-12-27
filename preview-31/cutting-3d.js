/* ---------------------------------------------------------------------------
 * Preview 28 — 3D educational animation: fiber laser cutting machine
 * ---------------------------------------------------------------------------
 * Classic script. Loads the vendored three.js UMD build on demand, builds a
 * procedural gantry-style fiber cutting machine (table, slats, sheet, rails,
 * rack & pinion, gantry, carriage, Z axis, cutting head, fiber source,
 * chiller, controller, fiber and hoses) and walks through 11 teaching steps
 * with camera moves, part highlights, 3D labels, pause and prev/next.
 * ------------------------------------------------------------------------- */
(function () {
  "use strict";

  var THREE_URL = "assets/vendor/three.min.js?v=152";
  var GX0 = -0.55, GZ0 = -0.30, ZL_UP = 0.14, ZL_CUT = 0.0;
  var SHEET_TOP = 0.809;

  /* ------------------------------------------------------------- steps ---- */
  var STEPS = [
    {
      id: "overview",
      title: "نمای کلی — اجزای دستگاه برش لیزری فایبر",
      text: "دستگاه برش لیزری فایبر از چند زیرسامانه تشکیل شده است: میز کاری، سورس (منبع لیزر)، چیلر، کنترلر، هد برش و محورهای حرکت. در ادامه مرحله‌به‌مرحله می‌بینیم هر جزء چه می‌کند و پرتو چگونه به ورق می‌رسد.",
      points: ["میز کاری: محلی که ورق روی آن قرار می‌گیرد", "سورس: تولید پرتو لیزر", "هد برش: متمرکزکردن پرتو روی ورق"],
      duration: 11,
      cam: { pos: [3.7, 2.8, 4.3], target: [0, 0.85, -0.25] },
      labels: [
        { t: "میز کاری", p: [1.05, 0.95, 0.85] },
        { t: "دکل (پل)", p: [0, 1.30, 0.95] },
        { t: "هد برش", p: [0, 1.16, 0] },
        { t: "سورس", p: [-1.15, 0.80, -1.25] },
        { t: "چیلر", p: [0, 1.00, -1.25] },
        { t: "کنترلر", p: [1.15, 1.20, -1.25] }
      ],
      glow: ["table", "sheet"]
    },
    {
      id: "table",
      title: "میز کاری و ورق فلزی",
      text: "ورق فلزی روی تیغه‌های تکیه‌گاه قرار می‌گیرد. میز کاری محدودهٔ کار دستگاه است و با ابعاد کل دستگاه فرق دارد؛ مثلاً میز ۳×۱٫۵ متر می‌تواند روی دستگاهی ۳٫۵ تا ۴ متری سوار باشد.",
      points: ["ملاک طبقه‌بندی، ابعاد میز کاری است نه ابعاد کل بدنه", "تیغه‌های زیر ورق فقط تکیه‌گاه‌اند و ابزار برش نیستند"],
      duration: 11,
      cam: { pos: [1.9, 1.9, 2.9], target: [0, 0.82, 0.05] },
      labels: [
        { t: "ورق فلزی", p: [0.0, 0.93, 0.15] },
        { t: "تیغه‌های تکیه‌گاه", p: [0.95, 0.84, 0.55] },
        { t: "میز ۳ × ۱٫۵ متر", p: [-0.9, 0.90, -0.55] }
      ],
      glow: ["table", "sheet"]
    },
    {
      id: "source",
      title: "سورس (منبع لیزر)",
      text: "سورس، پرتو لیزر را تولید می‌کند. در دستگاه‌های برش فایبر، نور لیزر در فیبر نوری تولید می‌شود (طول موج حدود ۱۰۷۰ تا ۱۰۸۰ نانومتر) و توان آن بر اساس جنس و ضخامت ورق انتخاب می‌شود.",
      points: ["سورس معمولاً پشت دستگاه یا داخل کابین است", "توان و مدل سورس باید با ضخامت ورق و ردهٔ هد سازگار باشد"],
      duration: 11,
      cam: { pos: [-2.55, 1.25, 0.35], target: [-1.15, 0.45, -1.25] },
      labels: [
        { t: "سورس لیزر", p: [-1.15, 0.80, -1.25] },
        { t: "خروجی فیبر", p: [-1.15, 0.68, -1.05] }
      ],
      glow: ["source"]
    },
    {
      id: "fiber",
      title: "مسیر فیبر تا هد برش",
      text: "فیبر نوری، پرتو تولیدشده در سورس را به هد برش می‌رساند. در هد، مجموعهٔ اپتیکی (لنز و آینه‌ها) پرتو را روی سطح ورق متمرکز می‌کند تا چگالی انرژی کافی برای برش ایجاد شود.",
      points: ["فیبر = مسیر انتقال انرژی", "هد = متمرکزکنندهٔ پرتو روی ورق"],
      duration: 11,
      cam: { pos: [1.9, 2.1, 2.4], target: [-0.1, 1.05, -0.35] },
      labels: [
        { t: "فیبر نوری", p: [-0.45, 1.34, -0.85] },
        { t: "هد برش", p: function (m) { return [m.gantryX, 1.14, m.carriageZ]; } }
      ],
      glow: ["fiber", "head"]
    },
    {
      id: "head",
      title: "هد برش، نازل و گاز کمکی",
      text: "هد برش پرتو را از میان نازل به ورق می‌رساند و هم‌زمان گاز کمکی (اکسیژن یا نیتروژن) را روی نقطهٔ برش می‌دمد. فاصلهٔ نازل تا ورق و تنظیم فوکوس، مستقیماً روی کیفیت لبه اثر می‌گذارد.",
      points: ["گاز کمکی، مادهٔ مذاب را از شیار بیرون می‌راند", "فاصلهٔ نازل تا ورق باید در محدودهٔ توصیه‌شدهٔ سازنده بماند"],
      duration: 11,
      cam: { pos: function (m) { return [m.gantryX + 0.85, 1.22, m.carriageZ + 1.0]; }, target: function (m) { return [m.gantryX, 0.93, m.carriageZ]; } },
      labels: [
        { t: "نازل", p: function (m) { return [m.gantryX, 0.86, m.carriageZ]; } },
        { t: "گاز کمکی", p: function (m) { return [m.gantryX + 0.22, 0.82, m.carriageZ + 0.14]; } },
        { t: "لنز و فوکوس", p: function (m) { return [m.gantryX - 0.22, 1.02, m.carriageZ]; } }
      ],
      glow: ["head", "gas"]
    },
    {
      id: "chiller",
      title: "چیلر و مدار خنک‌کاری",
      text: "چیلر، آب خنک را در مدار سورس و هد می‌گرداند تا دمای قطعات گرم‌شونده در محدودهٔ مجاز بماند. معمولاً دو شلنگ قطور به سورس و دو شلنگ باریک‌تر به هد می‌رود.",
      points: ["هشدار خنک‌کاری یعنی توقف کار و اطلاع به مسئول", "کندانسور چیلر باید هواگیری مناسب داشته باشد"],
      duration: 11,
      cam: { pos: [1.75, 1.45, 0.35], target: [0, 0.55, -1.25] },
      labels: [
        { t: "چیلر", p: [0, 1.00, -1.25] },
        { t: "شلنگ سورس", p: [-0.62, 0.55, -1.25] },
        { t: "شلنگ هد", p: [0.5, 0.92, -1.02] }
      ],
      glow: ["chiller", "hoses"]
    },
    {
      id: "controller",
      title: "کنترلر و محورهای حرکت",
      text: "کنترلر، مغز دستگاه است: مسیر برش را می‌خواند و فرمان حرکت محورها را صادر می‌کند. سرووموتورها و درایوها محور X (طول میز)، محور Y (جابه‌جایی دکل) و محور Z (بالا و پایین هد) را حرکت می‌دهند.",
      points: ["X: حرکت دکل در طول میز", "Y: حرکت عرضی (دو موتور هم‌زمان دو سر دکل)", "Z: حرکت عمودی هد"],
      duration: 12,
      cam: { pos: [3.0, 2.4, 3.6], target: [0.15, 0.9, -0.3] },
      labels: [
        { t: "کنترلر", p: [1.15, 1.20, -1.25] },
        { t: "محور X (دکل)", p: function (m) { return [m.gantryX, 1.30, 0.95]; } },
        { t: "محور Z", p: function (m) { return [m.gantryX, 1.0, m.carriageZ]; } }
      ],
      glow: ["controller", "gantry"]
    },
    {
      id: "gantry",
      title: "دکل، پینیون و رک",
      text: "دکل (پل) هد را نگه می‌دارد و روی ریل‌های دو طرف میز حرکت می‌کند. موتور هر سمت از طریق گیربکس، شافت و پینیون، در رک درگیر می‌شود و حرکت چرخشی را به حرکت خطی تبدیل می‌کند.",
      points: ["دو موتور Y باید هم‌زمان حرکت کنند تا پل کج نشود", "پینیون و رک، حرکت چرخشی را به خطی تبدیل می‌کنند"],
      duration: 12,
      cam: { pos: function (m) { return [m.gantryX + 1.25, 1.25, 1.85]; }, target: function (m) { return [m.gantryX, 0.9, 0.78]; } },
      labels: [
        { t: "موتور Y", p: function (m) { return [m.gantryX + 0.12, 1.02, 0.86]; } },
        { t: "پینیون", p: function (m) { return [m.gantryX, 0.87, 0.92]; } },
        { t: "رک", p: function (m) { return [m.gantryX + 0.55, 0.85, 0.92]; } }
      ],
      glow: ["pinion", "rack", "gantry"]
    },
    {
      id: "zaxis",
      title: "محور Z و حسگر ارتفاع",
      text: "محور Z هد را به ورق نزدیک یا از آن دور می‌کند. موتور محور Z معمولاً ترمزدار است تا هد در قطع برق پایین نیفتد و حسگر خازنی، فاصلهٔ نازل تا سطح ورق را ثابت نگه می‌دارد.",
      points: ["موتور Z ترمزدار، برای جلوگیری از سقوط هد", "حسگر ارتفاع، فاصلهٔ نازل تا ورق را کنترل می‌کند"],
      duration: 11,
      cam: { pos: function (m) { return [m.gantryX + 0.95, 1.25, m.carriageZ + 1.05]; }, target: function (m) { return [m.gantryX, 0.95, m.carriageZ]; } },
      labels: [
        { t: "محور Z", p: function (m) { return [m.gantryX - 0.2, 1.06, m.carriageZ]; } },
        { t: "حسگر ارتفاع", p: function (m) { return [m.gantryX + 0.18, 0.87, m.carriageZ]; } }
      ],
      glow: ["head", "sensor"]
    },
    {
      id: "cutting",
      title: "برش: پرتو، گاز کمکی و جرقه",
      text: "پرتو متمرکز، فلز را در نقطهٔ برش ذوب می‌کند و گاز کمکی مادهٔ مذاب را از شیار بیرون می‌راند. هد روی مسیر دلخواه حرکت می‌کند و برش شکل می‌گیرد؛ سرعت و توان باید با ضخامت ورق هماهنگ باشد.",
      points: ["مسیر برش را کنترلر تعیین می‌کند", "کیفیت لبه به توان، سرعت، گاز کمکی و فوکوس بستگی دارد"],
      duration: 16,
      cam: { pos: [1.9, 2.0, 2.5], target: [0, 0.82, 0] },
      labels: [
        { t: "پرتو لیزر", p: function (m) { return [m.gantryX, 0.86, m.carriageZ]; } },
        { t: "گاز کمکی", p: function (m) { return [m.gantryX + 0.24, 0.82, m.carriageZ + 0.14]; } },
        { t: "جرقه و مذاب", p: function (m) { return [m.gantryX - 0.24, 0.82, m.carriageZ - 0.12]; } }
      ],
      glow: ["beam", "head"]
    },
    {
      id: "summary",
      title: "جمع‌بندی: دو مسیر جدا از هم",
      text: "در این دستگاه دو مسیر جدا از هم کار می‌کنند: مسیر انرژی (سورس ← فیبر ← هد ← ورق) و مسیر حرکت (کنترلر ← درایو ← موتور ← گیربکس ← پینیون و رک ← محور). خرابی در هر کدام، نشانهٔ متفاوتی روی کیفیت برش می‌گذارد.",
      points: ["مسیر انرژی: سورس ← فیبر ← هد ← قطعه", "مسیر حرکت: کنترلر ← درایو ← موتور ← رک ← محور"],
      duration: 12,
      cam: { pos: [3.7, 2.8, 4.3], target: [0, 0.85, -0.25] },
      labels: [
        { t: "مسیر انرژی", p: [-0.75, 1.36, -0.95] },
        { t: "مسیر حرکت", p: [0.85, 1.36, 0.95] }
      ],
      glow: ["fiber", "controller", "gantry", "head"]
    }
  ];

  /* --------------------------------------------------------- path ---------- */
  function roundedRectPoints(x0, x1, z0, z1, r, seg) {
    var pts = [];
    var cs = [
      { cx: x1 - r, cz: z0 + r, a0: -Math.PI / 2, a1: 0 },
      { cx: x1 - r, cz: z1 - r, a0: 0, a1: Math.PI / 2 },
      { cx: x0 + r, cz: z1 - r, a0: Math.PI / 2, a1: Math.PI },
      { cx: x0 + r, cz: z0 + r, a0: Math.PI, a1: Math.PI * 1.5 }
    ];
    for (var c = 0; c < 4; c++) {
      var cc = cs[c];
      for (var i = 0; i <= seg; i++) {
        var a = cc.a0 + (cc.a1 - cc.a0) * i / seg;
        pts.push({ x: cc.cx + Math.cos(a) * r, z: cc.cz + Math.sin(a) * r });
      }
    }
    return pts;
  }
  var PATH = roundedRectPoints(-0.55, 0.55, -0.35, 0.35, 0.12, 10);
  var PATH_LEN = [0];
  for (var pi = 1; pi < PATH.length; pi++) {
    PATH_LEN.push(PATH_LEN[pi - 1] + Math.hypot(PATH[pi].x - PATH[pi - 1].x, PATH[pi].z - PATH[pi - 1].z));
  }
  var PATH_TOTAL = PATH_LEN[PATH_LEN.length - 1];
  function pathAt(u) {
    u = Math.max(0, Math.min(1, u));
    var d = u * PATH_TOTAL;
    var lo = 0, hi = PATH.length - 1;
    while (lo < hi - 1) {
      var mid = (lo + hi) >> 1;
      if (PATH_LEN[mid] <= d) lo = mid; else hi = mid;
    }
    var f = (d - PATH_LEN[lo]) / Math.max(1e-6, PATH_LEN[hi] - PATH_LEN[lo]);
    return { x: PATH[lo].x + (PATH[hi].x - PATH[lo].x) * f, z: PATH[lo].z + (PATH[hi].z - PATH[lo].z) * f };
  }

  /* --------------------------------------------------------- math ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }

  /* ----------------------------------------------------- three loader ------ */
  var threePromise = null;
  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (threePromise) return threePromise;
    threePromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = THREE_URL;
      s.async = true;
      s.onload = function () { window.THREE ? resolve(window.THREE) : reject(new Error("three.js missing")); };
      s.onerror = function () { reject(new Error("three.js failed to load")); };
      document.head.appendChild(s);
    });
    return threePromise;
  }

  /* ----------------------------------------------------- build machine ----- */
  function buildMachine(THREE) {
    var root = new THREE.Group();
    var M = {
      frame: new THREE.MeshStandardMaterial({ color: 0x2a3543, metalness: 0.55, roughness: 0.5 }),
      frameDark: new THREE.MeshStandardMaterial({ color: 0x1b232d, metalness: 0.5, roughness: 0.6 }),
      rail: new THREE.MeshStandardMaterial({ color: 0x4b5a6b, metalness: 0.85, roughness: 0.32 }),
      gantry: new THREE.MeshStandardMaterial({ color: 0x3c4d61, metalness: 0.65, roughness: 0.4 }),
      head: new THREE.MeshStandardMaterial({ color: 0x56687d, metalness: 0.7, roughness: 0.35 }),
      nozzle: new THREE.MeshStandardMaterial({ color: 0xc6cfd8, metalness: 0.95, roughness: 0.22 }),
      slat: new THREE.MeshStandardMaterial({ color: 0x232d39, metalness: 0.5, roughness: 0.6 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x151c25, metalness: 0.4, roughness: 0.7 })
    };
    function glowMat(base, emissive) {
      return new THREE.MeshStandardMaterial({ color: base, metalness: 0.5, roughness: 0.42, emissive: emissive || 0x22d3ee, emissiveIntensity: 0 });
    }
    var G = {
      table: glowMat(0x2a3543),
      slat: glowMat(0x232d39),
      sheet: glowMat(0x9aa6b4),
      source: glowMat(0x2f3b4b),
      sourcePort: glowMat(0x1c2530),
      chiller: glowMat(0x2f3b4b),
      chillerFan: glowMat(0x3a4758),
      head: glowMat(0x56687d),
      headRing: glowMat(0x1c2530),
      sensor: glowMat(0x1c2530, 0xffc857),
      fiber: new THREE.MeshStandardMaterial({ color: 0x24384a, metalness: 0.4, roughness: 0.5, emissive: 0x22d3ee, emissiveIntensity: 0.12 }),
      hoseA: new THREE.MeshStandardMaterial({ color: 0x1f4f7a, metalness: 0.3, roughness: 0.5, emissive: 0x3b82f6, emissiveIntensity: 0 }),
      hoseB: new THREE.MeshStandardMaterial({ color: 0x7a2f2f, metalness: 0.3, roughness: 0.5, emissive: 0xef4444, emissiveIntensity: 0 }),
      controller: glowMat(0x2f3b4b),
      gantry: glowMat(0x3c4d61),
      pinion: glowMat(0x4b5a6b),
      rack: glowMat(0x232d39),
      screen: new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.55 }),
      gas: new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }),
      beam: new THREE.MeshBasicMaterial({ color: 0x8ff4ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    };
    var glowMats = {
      table: [G.table, G.slat], sheet: [G.sheet], source: [G.source, G.sourcePort], chiller: [G.chiller, G.chillerFan],
      head: [G.head, G.headRing], fiber: [G.fiber], hoses: [G.hoseA, G.hoseB], controller: [G.controller],
      gantry: [G.gantry], pinion: [G.pinion], rack: [G.rack], sensor: [G.sensor], gas: [G.gas], beam: [G.beam]
    };

    function sh(m) { m.castShadow = true; m.receiveShadow = true; return m; }
    function add(m, parent, x, y, z) { m.position.set(x, y, z); (parent || root).add(m); return m; }
    function box(w, h, d, mat) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); }
    function cyl(rt, rb, h, mat, seg) { return new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 20), mat); }

    /* table frame */
    [[-1.45, -0.72], [-1.45, 0.72], [1.45, -0.72], [1.45, 0.72]].forEach(function (c) {
      sh(add(box(0.10, 0.78, 0.10, G.table), root, c[0], 0.39, c[1]));
    });
    sh(add(box(3.05, 0.09, 0.11, G.table), root, 0, 0.745, 0.76));
    sh(add(box(3.05, 0.09, 0.11, G.table), root, 0, 0.745, -0.76));
    sh(add(box(0.11, 0.09, 1.60, G.table), root, 1.48, 0.745, 0));
    sh(add(box(0.11, 0.09, 1.60, G.table), root, -1.48, 0.745, 0));
    sh(add(box(0.07, 0.07, 1.5, M.frameDark), root, -0.7, 0.72, 0));
    sh(add(box(0.07, 0.07, 1.5, M.frameDark), root, 0.0, 0.72, 0));
    sh(add(box(0.07, 0.07, 1.5, M.frameDark), root, 0.7, 0.72, 0));
    /* slats */
    for (var si = 0; si < 11; si++) {
      sh(add(box(2.95, 0.07, 0.014, G.slat), root, 0, 0.765, -0.62 + si * 0.124));
    }
    /* sheet */
    var sheet = add(box(2.86, 0.006, 1.36, G.sheet), root, 0, 0.806, 0);
    sheet.receiveShadow = true;
    /* rails */
    sh(add(box(3.0, 0.05, 0.09, M.rail), root, 0, 0.825, 0.78));
    sh(add(box(3.0, 0.05, 0.09, M.rail), root, 0, 0.825, -0.78));
    /* rack strips + teeth */
    sh(add(box(3.0, 0.022, 0.026, G.rack), root, 0, 0.828, 0.88));
    sh(add(box(3.0, 0.022, 0.026, G.rack), root, 0, 0.828, -0.88));
    var teeth = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.03, 0.03), G.rack, 124);
    var dummy = new THREE.Object3D();
    var ti = 0;
    for (var side = -1; side <= 1; side += 2) {
      for (var k = 0; k < 62; k++) {
        dummy.position.set(-1.48 + k * 0.0485, 0.846, side * 0.88);
        dummy.updateMatrix();
        teeth.setMatrixAt(ti++, dummy.matrix);
      }
    }
    teeth.instanceMatrix.needsUpdate = true;
    root.add(teeth);

    /* gantry (moves along X) */
    var gantry = new THREE.Group();
    root.add(gantry);
    sh(add(box(0.14, 0.13, 1.80, G.gantry), gantry, 0, 1.02, 0));
    sh(add(box(0.20, 0.20, 0.19, M.gantry), gantry, 0, 0.95, 0.765));
    sh(add(box(0.20, 0.20, 0.19, M.gantry), gantry, 0, 0.95, -0.765));
    sh(add(box(0.13, 0.13, 0.10, M.dark), gantry, 0, 0.965, 0.955));
    sh(add(box(0.13, 0.13, 0.10, M.dark), gantry, 0, 0.965, -0.955));
    function makePinion() {
      var g = new THREE.Group();
      var body = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.036, 18), G.pinion);
      body.rotation.x = Math.PI / 2;
      g.add(body);
      for (var t = 0; t < 8; t++) {
        var a = t / 8 * Math.PI * 2;
        var tooth = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.022, 0.038), G.pinion);
        tooth.position.set(Math.cos(a) * 0.044, Math.sin(a) * 0.044, 0);
        tooth.rotation.z = a;
        g.add(tooth);
      }
      return g;
    }
    var pinionR = makePinion(); pinionR.position.set(0, 0.868, 0.88); gantry.add(pinionR);
    var pinionL = makePinion(); pinionL.position.set(0, 0.868, -0.88); gantry.add(pinionL);

    /* carriage (moves along Z on the gantry) */
    var carriage = new THREE.Group();
    gantry.add(carriage);
    sh(add(box(0.26, 0.20, 0.24, M.gantry), carriage, 0, 1.10, 0));
    sh(add(box(0.09, 0.30, 0.09, M.dark), carriage, 0, 1.02, 0));

    /* head group (moves along Y for Z axis) */
    var head = new THREE.Group();
    carriage.add(head);
    sh(add(cyl(0.055, 0.055, 0.18, G.head, 20), head, 0, 0.97, 0));
    sh(add(box(0.13, 0.07, 0.13, M.head), head, 0, 1.09, 0));
    add(cyl(0.062, 0.062, 0.022, G.headRing, 20), head, 0, 1.005, 0);
    sh(add(cyl(0.012, 0.042, 0.09, M.nozzle, 20), head, 0, 0.845, 0));
    add(cyl(0.017, 0.017, 0.012, G.sensor, 16), head, 0, 0.806, 0);
    var gas = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.05, 0.09, 12, 1, true), G.gas);
    gas.position.set(0, 0.755, 0);
    head.add(gas);

    /* fiber source */
    sh(add(box(0.55, 0.60, 0.45, G.source), root, -1.15, 0.30, -1.25));
    add(box(0.42, 0.10, 0.012, M.dark), root, -1.15, 0.50, -1.022);
    add(box(0.16, 0.08, 0.014, G.screen), root, -1.15, 0.50, -1.012);
    add(cyl(0.035, 0.035, 0.06, G.sourcePort, 16), root, -1.15, 0.63, -1.15);

    /* chiller */
    sh(add(box(0.62, 0.78, 0.48, G.chiller), root, 0, 0.40, -1.25));
    var fan = new THREE.Group();
    fan.position.set(0, 0.46, -1.002);
    root.add(fan);
    var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.035, 16), G.chillerFan);
    hub.rotation.x = Math.PI / 2;
    fan.add(hub);
    for (var bi = 0; bi < 5; bi++) {
      var ba = bi / 5 * Math.PI * 2;
      var blade = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.13, 0.012), G.chillerFan);
      blade.position.set(Math.cos(ba) * 0.075, Math.sin(ba) * 0.075, 0);
      blade.rotation.z = ba;
      blade.rotation.y = 0.5;
      fan.add(blade);
    }
    var grille = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.014, 8, 28), M.dark);
    grille.position.set(0, 0.46, -1.0);
    root.add(grille);

    /* controller cabinet */
    sh(add(box(0.50, 1.04, 0.45, G.controller), root, 1.15, 0.52, -1.25));
    add(box(0.34, 0.22, 0.012, G.screen), root, 1.15, 0.78, -1.022);
    var leds = [];
    for (var li = 0; li < 3; li++) {
      var led = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
      led.position.set(1.02 + li * 0.06, 0.60, -1.022);
      root.add(led);
      leds.push(led);
    }

    /* floor + grid */
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x0b1420, metalness: 0.2, roughness: 0.9 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    root.add(floor);
    var grid = new THREE.GridHelper(40, 40, 0x1d3348, 0x13253a);
    grid.position.y = 0.002;
    root.add(grid);

    /* static hoses: chiller -> source */
    function tube(points, radius, mat, seg) {
      var curve = new THREE.CatmullRomCurve3(points.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
      var mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, seg || 24, radius, 8, false), mat);
      root.add(mesh);
      return mesh;
    }
    tube([[-0.31, 0.55, -1.25], [-0.62, 0.54, -1.20], [-0.875, 0.52, -1.25]], 0.02, G.hoseA, 20);
    tube([[-0.31, 0.42, -1.25], [-0.62, 0.36, -1.20], [-0.875, 0.38, -1.25]], 0.02, G.hoseB, 20);

    /* dynamic tubes: fiber + head hoses (rebuilt when the gantry moves) */
    var fiberMesh = new THREE.Mesh(new THREE.BufferGeometry(), G.fiber);
    root.add(fiberMesh);
    var hoseHeadA = new THREE.Mesh(new THREE.BufferGeometry(), G.hoseA);
    var hoseHeadB = new THREE.Mesh(new THREE.BufferGeometry(), G.hoseB);
    root.add(hoseHeadA); root.add(hoseHeadB);

    /* beam, cut glow, sparks, groove */
    var beam = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.032, 1, 12, 1, true), G.beam);
    beam.visible = false;
    root.add(beam);
    var beamLight = new THREE.PointLight(0x66e0ff, 0, 1.4, 2);
    root.add(beamLight);
    var cutGlow = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), new THREE.MeshBasicMaterial({ color: 0xffb066, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    cutGlow.rotation.x = -Math.PI / 2;
    cutGlow.position.y = 0.813;
    root.add(cutGlow);

    var SPARK_N = 140;
    var sparkPos = new Float32Array(SPARK_N * 3);
    var sparkVel = new Float32Array(SPARK_N * 3);
    var sparkLife = new Float32Array(SPARK_N);
    for (var spi = 0; spi < SPARK_N; spi++) { sparkPos[spi * 3 + 1] = -10; sparkLife[spi] = 0; }
    var sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
    var sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: 0xffb347, size: 0.022, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    sparks.frustumCulled = false;
    root.add(sparks);

    var grooveGeo = new THREE.BufferGeometry();
    var gpos = new Float32Array(PATH.length * 3);
    for (var gi = 0; gi < PATH.length; gi++) { gpos[gi * 3] = PATH[gi].x; gpos[gi * 3 + 1] = 0.812; gpos[gi * 3 + 2] = PATH[gi].z; }
    grooveGeo.setAttribute("position", new THREE.BufferAttribute(gpos, 3));
    grooveGeo.setDrawRange(0, 0);
    var groove = new THREE.Line(grooveGeo, new THREE.LineBasicMaterial({ color: 0xff9a4d, transparent: true, opacity: 0.95 }));
    root.add(groove);

    /* pulse dot travelling along the fiber */
    var pulseDot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), new THREE.MeshBasicMaterial({ color: 0x8ff4ff, transparent: true, opacity: 0 }));
    root.add(pulseDot);

    return {
      root: root, gantry: gantry, carriage: carriage, head: head, pinionL: pinionL, pinionR: pinionR,
      fan: fan, leds: leds, fiberMesh: fiberMesh, hoseHeadA: hoseHeadA, hoseHeadB: hoseHeadB,
      beam: beam, beamLight: beamLight, cutGlow: cutGlow, sparks: sparks, sparkPos: sparkPos, sparkVel: sparkVel, sparkLife: sparkLife,
      groove: groove, pulseDot: pulseDot, glowMats: glowMats, G: G, fiberCurve: null
    };
  }

  /* ------------------------------------------------------------ app -------- */
  var rootEl, stageEl, canvasEl, labelsEl, badgeEl, titleEl, textEl, pointsEl, barEl, progressEl, dotsEl, playBtn, playTxt, playIco, prevBtn, nextBtn, resetBtn, loadingEl;
  var renderer, scene, camera, machine, clock;
  var state, glowVal = {}, stepIndex = 0, stepT = 0, playing = false, ready = false, booted = false;
  var camGoalPos, camGoalTgt, userYaw = 0, userPitch = 0, userZoom = 1;
  var labelItems = [], reduceMotion = false, tmpV = null, sphTmp = null;

  function faNum(n) { return Number(n).toLocaleString("fa-IR"); }

  function buildDom() {
    rootEl.innerHTML =
      '<div class="c3d" dir="rtl">' +
        '<div class="c3d-stage">' +
          '<canvas class="c3d-canvas" aria-label="انیمیشن سه‌بعدی دستگاه برش لیزری فایبر"></canvas>' +
          '<div class="c3d-labels" aria-hidden="true"></div>' +
          '<div class="c3d-top"><span class="c3d-badge">مرحلهٔ ۱ از ۱۱</span><span class="c3d-hint">کشیدن برای چرخش نما · اسکرول برای زوم</span></div>' +
          '<div class="c3d-loading">در حال بارگذاری نمایش سه‌بعدی…</div>' +
        '</div>' +
        '<div class="c3d-panel">' +
          '<div class="c3d-head" aria-live="polite">' +
            '<h3 class="c3d-title"></h3>' +
            '<p class="c3d-text"></p>' +
            '<ul class="c3d-points"></ul>' +
          '</div>' +
          '<div class="c3d-controls">' +
            '<button type="button" class="c3d-btn c3d-prev" aria-label="مرحلهٔ قبلی"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg><span>قبلی</span></button>' +
            '<button type="button" class="c3d-btn c3d-play is-primary" aria-label="پخش"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="c3d-play-ico" d="M8 5v14l11-7z"/></svg><span class="c3d-play-txt">پخش</span></button>' +
            '<button type="button" class="c3d-btn c3d-next" aria-label="مرحلهٔ بعدی"><span>بعدی</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>' +
            '<button type="button" class="c3d-btn c3d-reset" aria-label="بازنشانی نما"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg><span>بازنشانی نما</span></button>' +
            '<div class="c3d-progress" role="progressbar" aria-label="پیشرفت مرحله" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="c3d-bar"></div></div>' +
          '</div>' +
          '<div class="c3d-dots" role="tablist" aria-label="مرحله‌ها"></div>' +
          '<div class="c3d-keys">کلیدها: <kbd>Space</kbd> پخش/توقف · <kbd>←</kbd> مرحلهٔ بعد · <kbd>→</kbd> مرحلهٔ قبل</div>' +
        '</div>' +
      '</div>';
    stageEl = rootEl.querySelector(".c3d-stage");
    canvasEl = rootEl.querySelector(".c3d-canvas");
    labelsEl = rootEl.querySelector(".c3d-labels");
    badgeEl = rootEl.querySelector(".c3d-badge");
    titleEl = rootEl.querySelector(".c3d-title");
    textEl = rootEl.querySelector(".c3d-text");
    pointsEl = rootEl.querySelector(".c3d-points");
    barEl = rootEl.querySelector(".c3d-bar");
    progressEl = rootEl.querySelector(".c3d-progress");
    dotsEl = rootEl.querySelector(".c3d-dots");
    playBtn = rootEl.querySelector(".c3d-play");
    playTxt = rootEl.querySelector(".c3d-play-txt");
    playIco = rootEl.querySelector(".c3d-play-ico");
    prevBtn = rootEl.querySelector(".c3d-prev");
    nextBtn = rootEl.querySelector(".c3d-next");
    resetBtn = rootEl.querySelector(".c3d-reset");
    loadingEl = rootEl.querySelector(".c3d-loading");

    prevBtn.addEventListener("click", function () { if (ready) setStep(stepIndex - 1); });
    nextBtn.addEventListener("click", function () { if (ready) setStep(stepIndex + 1); });
    playBtn.addEventListener("click", function () { if (ready) togglePlay(); });
    resetBtn.addEventListener("click", function () { userYaw = 0; userPitch = 0; userZoom = 1; });

    for (var i = 0; i < STEPS.length; i++) {
      (function (idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "c3d-dot";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-label", "مرحلهٔ " + faNum(idx + 1));
        b.addEventListener("click", function () { if (ready) setStep(idx); });
        dotsEl.appendChild(b);
      })(i);
    }

    document.addEventListener("keydown", function (e) {
      if (!ready) return;
      var t = e.target;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.code === "Space") { e.preventDefault(); togglePlay(); }
      else if (e.code === "ArrowLeft") { e.preventDefault(); setStep(stepIndex + 1); }
      else if (e.code === "ArrowRight") { e.preventDefault(); setStep(stepIndex - 1); }
    });

    var dragging = false, lx = 0, ly = 0;
    canvasEl.addEventListener("pointerdown", function (e) {
      dragging = true; lx = e.clientX; ly = e.clientY;
      try { canvasEl.setPointerCapture(e.pointerId); } catch (err) {}
    });
    canvasEl.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      userYaw += dx * 0.006;
      userPitch = clamp(userPitch + dy * 0.004, -0.6, 0.6);
    });
    function endDrag() { dragging = false; }
    canvasEl.addEventListener("pointerup", endDrag);
    canvasEl.addEventListener("pointercancel", endDrag);
    canvasEl.addEventListener("wheel", function (e) {
      e.preventDefault();
      userZoom = clamp(userZoom * (1 + e.deltaY * 0.0012), 0.5, 1.9);
    }, { passive: false });
  }

  function setLabels(step) {
    labelsEl.innerHTML = "";
    labelItems = [];
    (step.labels || []).forEach(function (lb) {
      var el = document.createElement("div");
      el.className = "c3d-label";
      el.textContent = lb.t;
      labelsEl.appendChild(el);
      labelItems.push({ el: el, p: lb.p });
    });
  }

  function updateLabels() {
    if (!labelItems.length || !camera) return;
    var w = stageEl.clientWidth, h = stageEl.clientHeight;
    for (var i = 0; i < labelItems.length; i++) {
      var it = labelItems[i];
      var p = typeof it.p === "function" ? it.p(state) : it.p;
      tmpV.set(p[0], p[1], p[2]).project(camera);
      var behind = tmpV.z > 1 || tmpV.z < -1;
      var x = (tmpV.x * 0.5 + 0.5) * w, y = (-tmpV.y * 0.5 + 0.5) * h;
      if (behind || x < -40 || x > w + 40 || y < -20 || y > h + 20) { it.el.style.opacity = "0"; continue; }
      it.el.style.opacity = "1";
      it.el.style.left = x.toFixed(1) + "px";
      it.el.style.top = y.toFixed(1) + "px";
    }
  }

  function setStep(i) {
    stepIndex = clamp(i, 0, STEPS.length - 1);
    stepT = 0;
    var st = STEPS[stepIndex];
    if (state && st.id === "cutting") state.cutU = 0;
    badgeEl.textContent = "مرحلهٔ " + faNum(stepIndex + 1) + " از " + faNum(STEPS.length);
    titleEl.textContent = st.title;
    textEl.textContent = st.text;
    pointsEl.innerHTML = (st.points || []).map(function (p) { return "<li>" + p + "</li>"; }).join("");
    for (var k = 0; k < dotsEl.children.length; k++) {
      var d = dotsEl.children[k];
      d.classList.toggle("is-active", k === stepIndex);
      d.classList.toggle("is-done", k < stepIndex);
      d.setAttribute("aria-selected", k === stepIndex ? "true" : "false");
    }
    prevBtn.disabled = stepIndex === 0;
    nextBtn.disabled = stepIndex === STEPS.length - 1;
    userYaw = 0; userPitch = 0; userZoom = 1;
    setLabels(st);
  }

  function setPlaying(v) {
    playing = v;
    playBtn.setAttribute("aria-label", v ? "توقف" : "پخش");
    playTxt.textContent = v ? "توقف" : "پخش";
    playIco.setAttribute("d", v ? "M9 5v14M15 5v14" : "M8 5v14l11-7z");
  }

  function togglePlay() {
    if (!ready) return;
    if (!playing && stepIndex === STEPS.length - 1 && stepT >= 1) {
      setStep(0);
      setPlaying(true);
      return;
    }
    setPlaying(!playing);
  }

  function goalFor(i, t) {
    var st = STEPS[i];
    var g = { gantryX: GX0, carriageZ: GZ0, zLift: ZL_UP, beam: 0, glow: st.glow || [] };
    if (st.id === "controller") {
      var s = smooth(t);
      g.gantryX = GX0 + 1.1 * s;
      g.carriageZ = GZ0 + 0.6 * s;
    } else if (st.id === "gantry") {
      var s2 = smooth(t);
      g.gantryX = 0.55 - 1.1 * s2;
      g.carriageZ = 0.30;
    } else if (st.id === "zaxis") {
      g.zLift = 0.14 - 0.10 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
    } else if (st.id === "cutting") {
      var p = pathAt(t);
      g.gantryX = p.x;
      g.carriageZ = p.z;
      g.zLift = ZL_CUT;
      g.beam = 1;
    } else if (st.id === "head") {
      g.zLift = 0.05;
    } else if (st.id === "fiber") {
      g.zLift = 0.10;
    }
    return g;
  }

  var lastTubeKey = "";
  function updateTubes() {
    var gx = state.gantryX, gz = state.carriageZ, hy = 1.13 + state.zLift;
    var tubeKey = gx.toFixed(3) + "|" + gz.toFixed(3) + "|" + state.zLift.toFixed(3);
    if (tubeKey === lastTubeKey) return;
    lastTubeKey = tubeKey;
    var fc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.15, 0.66, -1.15),
      new THREE.Vector3(-1.15, 1.32, -1.10),
      new THREE.Vector3(gx * 0.5 - 0.25, 1.40, -0.85),
      new THREE.Vector3(gx, 1.30, gz - 0.12),
      new THREE.Vector3(gx, hy, gz)
    ]);
    machine.fiberCurve = fc;
    machine.fiberMesh.geometry.dispose();
    machine.fiberMesh.geometry = new THREE.TubeGeometry(fc, 30, 0.011, 6, false);

    var hA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.15, 0.80, -1.25),
      new THREE.Vector3(0.15, 1.08, -1.10),
      new THREE.Vector3(gx * 0.6, 1.18, -0.85),
      new THREE.Vector3(gx + 0.05, 1.10, gz - 0.14)
    ]);
    machine.hoseHeadA.geometry.dispose();
    machine.hoseHeadA.geometry = new THREE.TubeGeometry(hA, 24, 0.012, 6, false);

    var hB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.22, 0.80, -1.25),
      new THREE.Vector3(0.22, 1.12, -1.08),
      new THREE.Vector3(gx * 0.6 + 0.06, 1.22, -0.85),
      new THREE.Vector3(gx + 0.11, 1.12, gz - 0.14)
    ]);
    machine.hoseHeadB.geometry.dispose();
    machine.hoseHeadB.geometry = new THREE.TubeGeometry(hB, 24, 0.012, 6, false);
  }

  function updateCut(dt) {
    var b = state.beam;
    var topY = 0.915 + state.zLift;
    var h = Math.max(0.01, topY - SHEET_TOP);
    machine.beam.visible = b > 0.02;
    if (b > 0.02) {
      machine.beam.position.set(state.gantryX, (topY + SHEET_TOP) / 2, state.carriageZ);
      machine.beam.scale.set(1, h, 1);
      machine.G.beam.opacity = b * (0.65 + 0.3 * Math.abs(Math.sin(state.time * 38)));
    }
    machine.beamLight.position.set(state.gantryX, SHEET_TOP + 0.05, state.carriageZ);
    machine.beamLight.intensity = b * (1.8 + 0.8 * Math.sin(state.time * 30));
    machine.cutGlow.position.x = state.gantryX;
    machine.cutGlow.position.z = state.carriageZ;
    machine.cutGlow.material.opacity = b * 0.8;
    machine.G.gas.opacity = b * 0.35 + (glowVal.gas || 0) * 0.3;

    var pos = machine.sparkPos, vel = machine.sparkVel, life = machine.sparkLife;
    for (var i = 0; i < life.length; i++) {
      if (life[i] > 0) {
        life[i] -= dt;
        pos[i * 3] += vel[i * 3] * dt;
        pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
        pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
        vel[i * 3 + 1] -= 2.8 * dt;
        if (life[i] <= 0) pos[i * 3 + 1] = -10;
      } else if (b > 0.05) {
        life[i] = 0.35 + Math.random() * 0.5;
        pos[i * 3] = state.gantryX + (Math.random() - 0.5) * 0.04;
        pos[i * 3 + 1] = SHEET_TOP + 0.01;
        pos[i * 3 + 2] = state.carriageZ + (Math.random() - 0.5) * 0.04;
        vel[i * 3] = (Math.random() - 0.5) * 1.1;
        vel[i * 3 + 1] = 0.4 + Math.random() * 1.1;
        vel[i * 3 + 2] = (Math.random() - 0.5) * 1.1;
      }
    }
    machine.sparks.geometry.attributes.position.needsUpdate = true;
  }

  function updateMachine(dt) {
    var st = STEPS[stepIndex];
    var goal = goalFor(stepIndex, stepT);
    var k = 1 - Math.exp(-dt * 3.2);
    state.gantryX += (goal.gantryX - state.gantryX) * k;
    state.carriageZ += (goal.carriageZ - state.carriageZ) * k;
    state.zLift += (goal.zLift - state.zLift) * k;
    state.beam += (goal.beam - state.beam) * (1 - Math.exp(-dt * 9));
    if (st.id === "cutting") state.cutU = stepT;

    var keys = Object.keys(machine.glowMats);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var target = goal.glow.indexOf(key) !== -1 ? 1 : 0;
      var cur = glowVal[key] || 0;
      glowVal[key] = cur + (target - cur) * (1 - Math.exp(-dt * 5));
    }
    var pulse = 0.78 + 0.22 * Math.sin(state.time * 5.5);
    for (var j = 0; j < keys.length; j++) {
      var kk = keys[j];
      var v = (glowVal[kk] || 0) * pulse;
      var arr = machine.glowMats[kk];
      for (var m = 0; m < arr.length; m++) {
        var mat = arr[m];
        if (mat.isMeshBasicMaterial) continue;
        mat.emissiveIntensity = v * 1.7;
      }
    }

    machine.gantry.position.x = state.gantryX;
    machine.carriage.position.z = state.carriageZ;
    machine.head.position.y = 0.035 + state.zLift;
    var pin = -state.gantryX / 0.045;
    machine.pinionL.rotation.z = pin;
    machine.pinionR.rotation.z = pin;
    state.fan += dt * (0.7 + (glowVal.chiller || 0) * 7);
    machine.fan.rotation.z = state.fan;

    updateTubes();
    updateCut(dt);

    var n = state.cutU <= 0 ? 0 : Math.min(PATH.length, Math.floor(state.cutU * (PATH.length - 1)) + 1);
    machine.groove.geometry.setDrawRange(0, n);

    var fv = glowVal.fiber || 0;
    machine.pulseDot.material.opacity = fv > 0.15 ? Math.min(1, fv * 1.2) : 0;
    if (fv > 0.15 && machine.fiberCurve) {
      machine.pulseDot.position.copy(machine.fiberCurve.getPointAt((state.time * 0.35) % 1));
    }
    machine.G.screen.opacity = 0.45 + 0.12 * Math.sin(state.time * 7) + (glowVal.controller || 0) * 0.25;
    for (var l = 0; l < machine.leds.length; l++) {
      machine.leds[l].visible = Math.sin(state.time * (3 + l) + l) > -0.3;
    }
  }

  function updateCamera(dt) {
    var cam = STEPS[stepIndex].cam;
    var gp = typeof cam.pos === "function" ? cam.pos(state) : cam.pos;
    var gt = typeof cam.target === "function" ? cam.target(state) : cam.target;
    var k = 1 - Math.exp(-dt * 2.6);
    camGoalPos.x += (gp[0] - camGoalPos.x) * k;
    camGoalPos.y += (gp[1] - camGoalPos.y) * k;
    camGoalPos.z += (gp[2] - camGoalPos.z) * k;
    camGoalTgt.x += (gt[0] - camGoalTgt.x) * k;
    camGoalTgt.y += (gt[1] - camGoalTgt.y) * k;
    camGoalTgt.z += (gt[2] - camGoalTgt.z) * k;
    var off = tmpV.copy(camGoalPos).sub(camGoalTgt);
    var sph = sphTmp.setFromVector3(off);
    sph.theta += userYaw;
    sph.phi = clamp(sph.phi + userPitch, 0.18, Math.PI * 0.48);
    sph.radius *= userZoom;
    off.setFromSpherical(sph);
    camera.position.copy(camGoalTgt).add(off);
    camera.lookAt(camGoalTgt);
  }

  function resize() {
    if (!renderer || !stageEl) return;
    var w = stageEl.clientWidth || 800, h = stageEl.clientHeight || 420;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function tick() {
    requestAnimationFrame(tick);
    if (!ready) return;
    var dt = Math.min(0.05, clock.getDelta());
    state.time += dt;
    if (playing) {
      stepT += dt / STEPS[stepIndex].duration;
      if (stepT >= 1) {
        if (stepIndex < STEPS.length - 1) setStep(stepIndex + 1);
        else { stepT = 1; setPlaying(false); }
      }
    }
    updateMachine(dt);
    updateCamera(dt);
    updateLabels();
    barEl.style.width = (Math.min(1, stepT) * 100).toFixed(1) + "%";
    progressEl.setAttribute("aria-valuenow", String(Math.round(Math.min(1, stepT) * 100)));
    renderer.render(scene, camera);
  }

  function start(THREE) {
    tmpV = new THREE.Vector3();
    sphTmp = new THREE.Spherical();
    renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a1220);
    scene.fog = new THREE.Fog(0x0a1220, 10, 28);

    camera = new THREE.PerspectiveCamera(40, 1, 0.05, 120);
    camera.position.set(3.7, 2.8, 4.3);

    scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x1a2330, 0.8));
    var key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(4.5, 6.5, 4.0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -4.5; key.shadow.camera.right = 4.5;
    key.shadow.camera.top = 4.5; key.shadow.camera.bottom = -4.5;
    key.shadow.camera.near = 0.5; key.shadow.camera.far = 20;
    scene.add(key);
    var fill = new THREE.DirectionalLight(0x22d3ee, 0.55);
    fill.position.set(-4, 2.5, -3);
    scene.add(fill);
    var rim = new THREE.DirectionalLight(0xffffff, 0.5);
    rim.position.set(-2, 3, 4);
    scene.add(rim);

    machine = buildMachine(THREE);
    scene.add(machine.root);

    state = { gantryX: GX0, carriageZ: GZ0, zLift: ZL_UP, beam: 0, cutU: 0, fan: 0, time: 0 };
    camGoalPos = new THREE.Vector3(3.7, 2.8, 4.3);
    camGoalTgt = new THREE.Vector3(0, 0.85, -0.25);
    clock = new THREE.Clock();

    resize();
    window.addEventListener("resize", resize);
    setStep(0);
    setPlaying(!reduceMotion);
    loadingEl.classList.add("is-hidden");
    ready = true;
    tick();
  }

  function boot() {
    if (booted) return true;
    rootEl = document.getElementById("cutting3d-root");
    if (!rootEl) return false;
    booted = true;
    buildDom();
    reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    loadThree().then(start).catch(function () {
      loadingEl.textContent = "بارگذاری نمایش سه‌بعدی ممکن نشد.";
    });
    return true;
  }

  function waitRoot() {
    if (boot()) return;
    var tries = 0;
    var iv = setInterval(function () {
      if (boot() || ++tries > 120) clearInterval(iv);
    }, 60);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", waitRoot);
  else waitRoot();
})();
