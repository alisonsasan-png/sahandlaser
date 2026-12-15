/* Preview 24 — motion layer for the "Lava Forge" theme.
 * Rising ember particles, molten shimmer reveals, forged-frame draw and count-up.
 * Remove this script tag to keep the theme but drop the motion.
 */
(() => {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const faDigits = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  if (!reduce && "IntersectionObserver" in window) document.documentElement.classList.add("a24-reveal-ready");

  // --- ember field ------------------------------------------------------------
  function emberField() {
    if (reduce) return;
    const canvas = document.createElement("canvas");
    canvas.id = "a24-embers";
    Object.assign(canvas.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      zIndex: "-1",
      pointerEvents: "none",
      opacity: ".62",
    });
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = 1;
    const colors = ["#ffc93c", "#ff6a1a", "#ff2f0a", "#ffe0a3"];
    const embers = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = Math.floor(innerWidth * dpr);
      h = canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
    };
    const spawn = (i) => ({
      x: Math.random() * w,
      y: h + Math.random() * h * 0.5,
      r: (0.8 + Math.random() * 2.4) * dpr,
      vy: (0.35 + Math.random() * 1.5) * dpr,
      drift: (Math.random() - 0.5) * 0.5 * dpr,
      color: colors[i % colors.length],
      alpha: 0.18 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    });
    for (let i = 0; i < 60; i++) embers.push(spawn(i));

    let last = 0;
    const draw = (now) => {
      if (now - last < 1000 / 40) {
        requestAnimationFrame(draw);
        return;
      }
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const e of embers) {
        e.y -= e.vy;
        e.phase += 0.05;
        e.x += e.drift + Math.sin(e.phase) * 0.35 * dpr;
        if (e.y + e.r < 0) Object.assign(e, spawn(Math.floor(Math.random() * colors.length)));
        const flicker = 0.72 + Math.sin(e.phase * 2.3) * 0.28;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 5);
        grad.addColorStop(0, e.color);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = e.alpha * flicker;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      requestAnimationFrame(draw);
    };
    resize();
    addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(draw);
  }

  // --- molten reveal + forged-frame draw --------------------------------------
  const REVEAL_SEL =
    ".section, .gx-section, .product-card, .category-tile, .service-card, .article-card, .gx-card, .gx-case, .gx-doc, .gx-trust > .shell > div, .project-card";
  let revealWired = false;

  function reveal(root) {
    const all = () => [...root.querySelectorAll(REVEAL_SEL)];
    if (reduce) {
      all().forEach((el) => el.classList.add("a24-in"));
      return;
    }
    const mark = (el, i) => {
      if (el.classList.contains("a24-in")) return;
      el.style.setProperty("--a24-delay", `${Math.min(i, 8) * 65}ms`);
      el.classList.add("a24-in");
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
    // Some engines deliver IntersectionObserver notifications late (or skip them
    // while a long task runs), which would leave the page invisible. A cheap,
    // rAF-throttled viewport sweep keeps the reveal reliable either way.
    if (revealWired) return;
    revealWired = true;
    const sweep = () => {
      const vh = innerHeight || 900;
      all().forEach((el, i) => {
        if (el.classList.contains("a24-in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) mark(el, i);
      });
    };
    // Run the sweep straight from scroll (throttled by timestamp) rather than
    // through requestAnimationFrame, which can be starved while a long task runs.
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
      .filter((el) => !el.dataset.a24Done);
    nodes.forEach((el) => {
      const value = Number(
        el.textContent
          .trim()
          .replace(/[\u06F0-\u06F9]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
          .replace(/[^\d.]/g, "")
      );
      if (!Number.isFinite(value) || value === 0 || value > 1e6) return;
      el.dataset.a24Done = "1";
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
      if (card.dataset.a24Tilt) return;
      card.dataset.a24Tilt = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) translateY(-6px) rotateX(${(-dy * 6).toFixed(2)}deg) rotateY(${(dx * 7).toFixed(2)}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  function enhance() {
    const root = document.getElementById("site");
    if (!root || !root.children.length) return;
    reveal(root);
    counters(root);
    tilt(root);
  }

  let t = 0;
  const schedule = () => {
    clearTimeout(t);
    t = setTimeout(enhance, 90);
  };
  const boot = () => {
    const root = document.getElementById("site");
    if (!root) return false;
    emberField();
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
