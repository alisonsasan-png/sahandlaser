/* Preview 22 — motion layer for the "Aurora Light" theme.
 * Scroll reveals, soft parallax, hover tilt and number count-up.
 * Remove this script tag to keep the theme but drop the motion.
 */
(() => {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const faDigits = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  if (!reduce && "IntersectionObserver" in window) document.documentElement.classList.add("a22-reveal-ready");

  function reveal(root) {
    const targets = root.querySelectorAll(
      ".section, .gx-section, .product-card, .category-tile, .service-card, .article-card, .gx-card, .gx-case, .gx-doc, .gx-trust > .shell > div, .project-card"
    );
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("a22-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;
          entry.target.style.setProperty("--a22-delay", `${Math.min(i, 8) * 55}ms`);
          entry.target.classList.add("a22-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    targets.forEach((el) => {
      if (!el.classList.contains("a22-in")) io.observe(el);
    });
  }

  function counters(root) {
    if (reduce) return;
    const nodes = [...root.querySelectorAll(".stat__number, .buying-summary strong, .category-count, .gx-calc-out b")]
      .filter((el) => /^[\d\u06F0-\u06F9.,\s]+$/.test(el.textContent.trim()))
      .filter((el) => !el.dataset.a22Done);
    nodes.forEach((el) => {
      const raw = el.textContent.trim();
      const value = Number(raw.replace(/[\u06F0-\u06F9]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[^\d.]/g, ""));
      if (!Number.isFinite(value) || value === 0 || value > 1e6) return;
      el.dataset.a22Done = "1";
      const start = performance.now();
      const dur = 950;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = faDigits(Math.round(value * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function tilt(root) {
    if (reduce || window.matchMedia("(hover: none)").matches) return;
    root.querySelectorAll(".product-card, .gx-card, .gx-case").forEach((card) => {
      if (card.dataset.a22Tilt) return;
      card.dataset.a22Tilt = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-6px) rotateX(${(-dy * 4).toFixed(2)}deg) rotateY(${(dx * 5).toFixed(2)}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  let raf = 0;
  function parallax() {
    if (reduce) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const y = window.scrollY;
      document.body.style.setProperty("--a22-scroll", `${Math.min(y, 1200)}px`);
      const stage = document.querySelector(".hero-image, .studio-stage, .origin-stage, .signal-feature img");
      if (stage) stage.style.transform = `translateY(${Math.min(y * 0.045, 26)}px)`;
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
    enhance();
    new MutationObserver(schedule).observe(root, { childList: true });
    window.addEventListener("scroll", parallax, { passive: true });
    return true;
  };
  if (!boot()) {
    const iv = setInterval(() => {
      if (boot()) clearInterval(iv);
    }, 100);
    setTimeout(() => clearInterval(iv), 15000);
  }
})();
