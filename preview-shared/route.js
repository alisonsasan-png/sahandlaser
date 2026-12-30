(function () {
  "use strict";
  var root = document.querySelector("[data-preview-theme]");
  if (!root) return;
  var theme = root.getAttribute("data-preview-theme") || "35";
  var frame = document.querySelector(".route-frame");
  var toolbar = document.querySelector(".skin-toolbar");
  toolbar.dataset.theme = theme;
  var route = /\/products\.html$/i.test(location.pathname) ? "products.html" : /\/product\.html$/i.test(location.pathname) ? "product.html" : "index.html";
  frame.src = new URL("../preview-34/" + route + location.search + location.hash, location.href).href;
  var base = "body{background:var(--bg)!important;color:var(--ink)!important}#site,.site-header{background:var(--surface)!important;color:var(--ink)!important;border-color:var(--line)!important}.utility,footer,.site-footer{background:var(--dark)!important;color:var(--on-accent)!important}.pv32-explorer-section{background:var(--bg)!important;color:var(--ink)!important}.pv32-explorer-stage{background:var(--surface)!important;border-color:var(--accent)!important}.pv32-explorer-item{background:var(--surface-2)!important;border-color:var(--line)!important;color:var(--ink)!important}.pv32-explorer-detail{background:var(--surface-2)!important;color:var(--ink)!important}.pv32-explorer-detail h3,.pv32-explorer-detail p,.pv32-explorer-detail small{color:var(--ink)!important}";
  var palettes = {
    "35": "--bg:#f5f8fc;--surface:#fff;--surface-2:#edf3f8;--ink:#17324c;--muted:#52697e;--line:#d6e1ed;--accent:#2868b2;--on-accent:#fff;--dark:#15304a;color-scheme:light",
    "36": "--bg:#161b20;--surface:#202a34;--surface-2:#2c3944;--ink:#f1f4f8;--muted:#c1cbd2;--line:#475660;--accent:#e6b640;--on-accent:#f8f7f2;--dark:#10171d;color-scheme:dark",
    "38": "--bg:#f1f7f9;--surface:#fff;--surface-2:#e6f2f5;--ink:#12374b;--muted:#4d6e7c;--line:#bbd9e1;--accent:#1597b8;--on-accent:#fff;--dark:#103650;color-scheme:light",
    "39": "--bg:#faf5ef;--surface:#fffaf5;--surface-2:#f2e8df;--ink:#382c27;--muted:#715f55;--line:#e4cbbb;--accent:#a84e39;--on-accent:#fff;--dark:#382c27;color-scheme:light",
    "40": "--bg:#f2faf8;--surface:#fff;--surface-2:#e3f4ef;--ink:#153c3d;--muted:#4d6a68;--line:#b6e5dc;--accent:#148777;--on-accent:#fff;--dark:#153f43;color-scheme:light"
  };
  function applyTheme() {
    try {
      var doc = frame.contentDocument;
      if (!doc || !doc.head) return;
      var old = doc.getElementById("sahand-preview-skin");
      if (old) old.remove();
      var style = doc.createElement("style");
      style.id = "sahand-preview-skin";
      style.textContent = ":root{" + (palettes[theme] || palettes["35"]) + "}" + base;
      doc.head.appendChild(style);
    } catch (_) {}
  }
  frame.addEventListener("load", function () { setTimeout(applyTheme, 100); });
})();
