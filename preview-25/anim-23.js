/* Preview 23 — motion layer for the "Neon Beam" theme.
 * Canvas beam particles, typing hero headline, scroll reveals, neon tilt and count-up.
 * Remove this script tag to keep the theme but drop the motion.
 */
(() => {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const faDigits = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  if (!reduce && "IntersectionObserver" in window) document.documentElement.classList.add("a23-reveal-ready");
  let revealWired = false;

  // --- background beam field -------------------------------------------------
  function beamField() {
    if (reduce) return;
    const canvas = document.createElement("canvas");
    canvas.id = "a23-beams";
    Object.assign(canvas.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      zIndex: "-1",
      pointerEvents: "none",
      opacity: ".55",
    });
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = 1;
    const colors = ["#29e7ff", "#7ef0ff", "#ff3d81", "#ffd166"];
    const beams = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = Math.floor(innerWidth * dpr);
      h = canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
    };
    // Slower, thinner and softer than v1: a wide faint halo plus a crisp core,
    // with a small constant drift so the field never looks like a hard scanline.
    const spawn = (i, fresh) => ({
      x: Math.random() * w,
      y: h + (fresh ? Math.random() * h * 0.4 : Math.random() * h * 0.12),
      len: (110 + Math.random() * 300) * dpr,
      speed: (0.28 + Math.random() * 0.86) * dpr,
      drift: (Math.random() - 0.5) * 0.26 * dpr,
      color: colors[i % colors.length],
      alpha: 0.06 + Math.random() * 0.19,
      w: (0.4 + Math.random() * 0.85) * dpr,
    });
    for (let i = 0; i < 30; i++) beams.push(spawn(i, true));

    let last = 0;
    const draw = (now) => {
      // Frame-rate independent stepping keeps the motion equally smooth on
      // 60/90/120 Hz displays instead of speeding up on faster screens.
      const step = Math.min(2.2, last ? (now - last) / 16.7 : 1);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const b of beams) {
        b.y -= b.speed * step;
        b.x += b.drift * step;
        if (b.y + b.len < 0 || b.x < -24 * dpr || b.x > w + 24 * dpr) {
          Object.assign(b, spawn(Math.floor(Math.random() * colors.length), false));
        }
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.len);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.22, b.color);
        grad.addColorStop(0.78, b.color);
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        // Three drawn passes build a soft Gaussian-like falloff: a very faint wide
        // halo, a mid glow, then a thin crisp core. The core stays a fraction of a
        // pixel wide so the beam reads as precise instead of a blurry smear.
        ctx.globalAlpha = b.alpha * 0.14;
        ctx.lineWidth = b.w * 6.6;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x, b.y + b.len);
        ctx.stroke();
        ctx.globalAlpha = b.alpha * 0.38;
        ctx.lineWidth = b.w * 2.3;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x, b.y + b.len);
        ctx.stroke();
        ctx.globalAlpha = b.alpha * 0.92;
        ctx.lineWidth = Math.max(0.32 * dpr, b.w * 0.38);
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x, b.y + b.len);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      requestAnimationFrame(draw);
    };
    resize();
    addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(draw);
  }

  // --- typing headline ---------------------------------------------------------
  function typeHero(root) {
    if (reduce) return;
    const h1 = root.querySelector(".hero h1, .sahand-hero h1, .portfolio-hero h1, .buying-hero h1");
    if (!h1 || h1.dataset.a23Typed) return;
    const text = h1.textContent.replace(/\s+/g, " ").trim();
    if (!text || text.length > 90) return;
    h1.dataset.a23Typed = "1";
    const caret = document.createElement("span");
    caret.className = "a23-caret";
    caret.setAttribute("aria-hidden", "true");
    h1.textContent = "";
    h1.appendChild(caret);
    let i = 0;
    const step = () => {
      if (i <= text.length) {
        caret.before(document.createTextNode(text.slice(i, i + 1)));
        i++;
        setTimeout(step, 26);
      } else {
        setTimeout(() => caret.remove(), 1400);
      }
    };
    setTimeout(step, 260);
  }

  // --- four laser applications, shown under the site header ------------------
  const APPS = [
    ["welding", "جوش لیزر", "اتصال قطعات فلزی با تغییر شکل کم", "weld"],
    ["cutting", "برش لیزر", "برش دقیق ورق با گاز کمکی", "cut"],
    ["marking", "حکاکی و مارکینگ", "نشان‌گذاری و کدگذاری بدون تماس", "mark"],
    ["cleaning", "تمیزکاری لیزری", "زدودن زنگ، رنگ و روغن بدون سایش", "clean"],
  ];

  function appArt(kind) {
    if (kind === "weld") {
      // torch draws a molten seam; a bright pool glows under it and sparks fly off
      const sparks = [
        [-18, -12, 0], [-26, -9, 0.28], [-13, -16, 0.56],
        [-30, -15, 0.84], [-20, -20, 1.12], [-24, -11, 1.4],
      ]
        .map(([x, y, d]) => `<span class="w-sp" style="--x:${x}px;--y:${y}px;--d:${d}s"></span>`)
        .join("");
      return '<span class="a23-art a23-art--weld"><span class="w-seam"></span><span class="w-glow"></span><span class="w-pool"></span><span class="w-sparks">' + sparks + '</span><span class="w-head"></span></span>';
    }
    if (kind === "cut") {
      // nozzle + plasma beam ride the sheet, spatter falls, a kerf is left behind
      const sparks = [
        [-9, 20, 0], [-4, 26, 0.35], [-13, 22, 0.7], [-2, 30, 1.05],
      ]
        .map(([x, y, d]) => `<span class="c-sp" style="--x:${x}px;--y:${y}px;--d:${d}s"></span>`)
        .join("");
      return '<span class="a23-art a23-art--cut"><span class="c-plate"></span><span class="c-kerf"></span><span class="c-sparks">' + sparks + '</span><span class="c-beam"></span><span class="c-nozzle"></span><span class="c-head"></span></span>';
    }
    if (kind === "mark") {
      // a travelling head writes a 8x3 dot-matrix mark, cell by cell
      const cells = Array.from({ length: 24 }, (_, i) => '<span style="--i:' + i + '"></span>').join("");
      return '<span class="a23-art a23-art--mark">' + cells + '<span class="m-head"></span></span>';
    }
    // a bright sweep lifts the grime left-to-right and dust puffs rise off it
    const puffs = [
      [4, 0], [-3, 0.6], [8, 1.1], [0, 1.6],
    ]
      .map(([x, d]) => `<span class="cl-puff" style="--x:${x}px;--d:${d}s"></span>`)
      .join("");
    return '<span class="a23-art a23-art--clean"><span class="cl-dirt"></span><span class="cl-sweep"></span><span class="cl-puffs">' + puffs + '</span></span>';
  }

  // Which laser application is the current page about? Category pages and product
  // detail pages must show only the matching scene, never all four at once.
  function activeCat() {
    const hasApp = (c) => APPS.some(([k]) => k === c);
    const q = /[?&]cat=([a-z]+)/i.exec(location.search);
    if (q && hasApp(q[1].toLowerCase())) return q[1].toLowerCase();
    const code = /[?&]code=([A-Za-z0-9&_-]+)/i.exec(location.search);
    if (code && window.SAHAND_DATA && window.SAHAND_DATA.products) {
      const p = window.SAHAND_DATA.products.find((x) => x.code === code[1]);
      if (p && hasApp(p.cat)) return p.cat;
    }
    const fromBody = [...document.body.classList]
      .map((c) => (/^cat-(.+)$/.exec(c) || [])[1])
      .find((c) => c && hasApp(c));
    return fromBody || null;
  }

  function appsStrip() {
    const site = document.getElementById("site");
    if (!site || document.getElementById("a23-apps")) return;
    const header = site.querySelector(".site-header") || site.querySelector("header");
    if (!header) return;
    const cat = activeCat();
    const list = cat ? APPS.filter(([c]) => c === cat) : APPS;
    const strip = document.createElement("section");
    strip.id = "a23-apps";
    strip.className = "a23-apps-wrap" + (cat ? " a23-apps-wrap--single" : "");
    strip.setAttribute("aria-label", cat ? "کاربرد لیزر مرتبط با این دسته" : "چهار کاربرد اصلی لیزر صنعتی");
    strip.innerHTML =
      '<div class="shell"><div class="a23-apps' + (cat ? " a23-apps--single" : "") + '">' +
      list.map(([c, name, desc, kind]) =>
        '<a class="a23-app" href="products.html?cat=' + c + '">' + appArt(kind) +
        "<b>" + name + "</b><small>" + desc + "</small></a>"
      ).join("") +
      "</div></div>";
    header.after(strip);
  }

  // --- per-product motion: tag the page and the catalogue cards by process ----
  const CAT_CLASSES = ["cutting", "welding", "marking", "cleaning", "source", "head", "parts", "consumables"].map((c) => "cat-" + c);

  function markCats(root) {
    const eyebrow = root.querySelector(".product-detail .eyebrow, .detail-copy .eyebrow, .detail-copy a[href*='cat=']");
    const match = eyebrow && /cat=([a-z]+)/.exec(eyebrow.getAttribute("href") || "");
    document.body.classList.remove(...CAT_CLASSES);
    if (match && CAT_CLASSES.includes("cat-" + match[1])) document.body.classList.add("cat-" + match[1]);

    const products = window.SAHAND_DATA && window.SAHAND_DATA.products;
    if (!products) return;
    const byCode = new Map(products.map((p) => [p.code, p.cat]));
    root.querySelectorAll(".product-card").forEach((card) => {
      if (card.dataset.a23Cat) return;
      const code = (card.querySelector('b[dir="ltr"]') || {}).textContent || "";
      const cat = byCode.get(code.trim());
      if (!cat) return;
      card.dataset.a23Cat = cat;
      const fx = document.createElement("span");
      fx.className = "a23-catfx a23-catfx--" + cat;
      fx.setAttribute("aria-hidden", "true");
      card.prepend(fx);
    });
  }

  function reveal(root) {
    const sel =
      ".section, .gx-section, .product-card, .category-tile, .service-card, .article-card, .gx-card, .gx-case, .gx-doc, .gx-trust > .shell > div, .project-card";
    const all = () => [...root.querySelectorAll(sel)];
    if (reduce) {
      all().forEach((el) => el.classList.add("a23-in"));
      return;
    }
    const mark = (el, i) => {
      if (el.classList.contains("a23-in")) return;
      el.style.setProperty("--a23-delay", `${Math.min(i, 8) * 55}ms`);
      el.classList.add("a23-in");
      if (io) io.unobserve(el);
    };
    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, i) => {
            if (entry.isIntersecting) mark(entry.target, i);
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );
      all().forEach((el) => io.observe(el));
    }
    // IntersectionObserver notifications can arrive late (or be skipped while a
    // long task runs); this cheap viewport sweep keeps content from staying hidden.
    if (revealWired) return;
    revealWired = true;
    const sweep = () => {
      const vh = innerHeight || 900;
      all().forEach((el, i) => {
        if (el.classList.contains("a23-in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) mark(el, i);
      });
    };
    let lastSweep = 0;
    const onScroll = () => {
      const now = performance.now();
      if (now - lastSweep < 120) return;
      lastSweep = now;
      sweep();
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    sweep();
    setTimeout(sweep, 700);
  }

  function counters(root) {
    if (reduce) return;
    const nodes = [...root.querySelectorAll(".stat__number, .buying-summary strong, .category-count, .gx-calc-out b")]
      .filter((el) => /^[\d\u06F0-\u06F9.,\s]+$/.test(el.textContent.trim()))
      .filter((el) => !el.dataset.a23Done);
    nodes.forEach((el) => {
      const value = Number(
        el.textContent
          .trim()
          .replace(/[\u06F0-\u06F9]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
          .replace(/[^\d.]/g, "")
      );
      if (!Number.isFinite(value) || value === 0 || value > 1e6) return;
      el.dataset.a23Done = "1";
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 900);
        el.textContent = faDigits(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function tilt(root) {
    if (reduce || window.matchMedia("(hover: none)").matches) return;
    root.querySelectorAll(".product-card, .gx-card, .gx-case").forEach((card) => {
      if (card.dataset.a23Tilt) return;
      card.dataset.a23Tilt = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) translateY(-6px) rotateX(${(-dy * 7).toFixed(2)}deg) rotateY(${(dx * 8).toFixed(2)}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  function enhance() {
    const root = document.getElementById("site");
    if (!root || !root.children.length) return;
    markCats(root);
    appsStrip();
    reveal(root);
    counters(root);
    tilt(root);
    typeHero(root);
  }

  let t = 0;
  const schedule = () => {
    clearTimeout(t);
    t = setTimeout(enhance, 90);
  };
  const boot = () => {
    const root = document.getElementById("site");
    if (!root) return false;
    beamField();
    enhance();
    new MutationObserver(schedule).observe(root, { childList: true });
    return true;
  };
  if (!boot()) {
    const iv = setInterval(() => {
      if (boot()) clearInterval(iv);
    }, 100);
    setTimeout(() => clearInterval(iv), 15000);
  }
})();
