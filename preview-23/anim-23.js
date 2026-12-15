/* Preview 23 — motion layer for the "Neon Beam" theme.
 * Canvas beam particles, typing hero headline, scroll reveals, neon tilt and count-up.
 * Remove this script tag to keep the theme but drop the motion.
 */
(() => {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const faDigits = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  if (!reduce && "IntersectionObserver" in window) document.documentElement.classList.add("a23-reveal-ready");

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
    const colors = ["#29e7ff", "#ff3d81", "#ffd166"];
    const beams = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = Math.floor(innerWidth * dpr);
      h = canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
    };
    const spawn = (i) => ({
      x: Math.random() * w,
      y: h + Math.random() * h * 0.6,
      len: (60 + Math.random() * 190) * dpr,
      speed: (0.6 + Math.random() * 1.9) * dpr,
      color: colors[i % colors.length],
      alpha: 0.14 + Math.random() * 0.4,
      w: (0.7 + Math.random() * 1.6) * dpr,
    });
    for (let i = 0; i < 26; i++) beams.push(spawn(i));

    let last = 0;
    const draw = (now) => {
      if (now - last < 1000 / 40) {
        requestAnimationFrame(draw);
        return;
      }
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const b of beams) {
        b.y -= b.speed;
        if (b.y + b.len < 0) Object.assign(b, spawn(Math.floor(Math.random() * colors.length)));
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.len);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.6, b.color);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = b.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = b.w;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x, b.y + b.len);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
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

  function reveal(root) {
    const targets = root.querySelectorAll(
      ".section, .gx-section, .product-card, .category-tile, .service-card, .article-card, .gx-card, .gx-case, .gx-doc, .gx-trust > .shell > div, .project-card"
    );
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("a23-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;
          entry.target.style.setProperty("--a23-delay", `${Math.min(i, 8) * 55}ms`);
          entry.target.classList.add("a23-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    targets.forEach((el) => {
      if (!el.classList.contains("a23-in")) io.observe(el);
    });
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
