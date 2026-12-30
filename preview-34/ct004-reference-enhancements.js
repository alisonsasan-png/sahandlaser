(function () {
  "use strict";

  function mount() {
    var imageBox = document.querySelector("#components .component-image");
    var image = imageBox && imageBox.querySelector("img");
    var list = document.querySelector("#componentList");
    var detail = document.querySelector("#components .component-detail");
    if (!imageBox || !image || !list || !detail || imageBox.dataset.enhanced) return;
    imageBox.dataset.enhanced = "1";
    image.src = new URL("../assets/exploded-view/products/CT-004-DZ3015S-v1.webp", document.baseURI).href;
    image.alt = "نمای مفهومی اکسپلود دستگاه برش لیزر فایبر 3015 و اجزای آن";
    image.loading = "eager";
    image.draggable = false;

    var hotspots = [
      { key: "laser", left: 18, top: 80, label: "منبع لیزر فایبر" },
      { key: "head", left: 50, top: 32, label: "هد و اپتیک برش" },
      { key: "motion", left: 77, top: 82, label: "سامانه حرکتی" },
      { key: "cnc", left: 78, top: 19, label: "کنترلر و نرم‌افزار" },
      { key: "cooling", left: 12, top: 34, label: "چیلر و خنک‌کاری" },
      { key: "gas", left: 91, top: 68, label: "گاز کمکی و نازل" }
    ];
    var sales = {
      laser: ["../product.html?code=FS006", "صفحهٔ فروش سورس ۳ کیلووات"],
      head: ["../product.html?code=CH001", "صفحهٔ فروش هد برش BT240S"],
      motion: ["../products.html?cat=parts", "دیدن قطعات و سامانهٔ حرکتی"],
      cnc: ["../product.html?code=CTRL-FSCUT2000C", "صفحهٔ فروش کنترلر برش FSCUT2000C"],
      cooling: ["../product.html?code=CC003", "صفحهٔ فروش چیلر S&A CWFL-3000"],
      gas: ["../products.html?cat=consumables", "دیدن نازل و مواد مصرفی"]
    };
    var layer = document.createElement("div");
    layer.className = "component-hotspot-layer";
    layer.setAttribute("role", "group");
    layer.setAttribute("aria-label", "انتخاب قطعه روی نمای انفجاری");
    hotspots.forEach(function (part, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "component-hotspot";
      button.dataset.componentHotspot = part.key;
      button.style.left = part.left + "%";
      button.style.top = part.top + "%";
      button.setAttribute("aria-label", "نمایش " + part.label);
      button.textContent = String(index + 1).replace(/\d/g, function (digit) { return "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]; });
      layer.appendChild(button);
    });
    imageBox.appendChild(layer);

    var controls = document.createElement("div");
    controls.className = "component-rotation";
    controls.innerHTML = '<label for="component-rotation-range">چرخش نمای مفهومی</label><input id="component-rotation-range" type="range" min="-22" max="22" value="0" aria-label="چرخش نمای انفجاری"><output for="component-rotation-range">۰°</output>';
    var visualColumn = document.createElement("div");
    visualColumn.className = "component-visual-column";
    imageBox.parentNode.insertBefore(visualColumn, imageBox);
    visualColumn.appendChild(imageBox);
    visualColumn.appendChild(controls);
    var range = controls.querySelector("input");
    var output = controls.querySelector("output");
    function setAngle(angle) {
      var bounded = Math.max(-22, Math.min(22, Number(angle) || 0));
      imageBox.style.transform = "perspective(1100px) rotateY(" + bounded + "deg)";
      range.value = String(bounded);
      output.textContent = String(bounded).replace(/-/g, "−").replace(/\d/g, function (digit) { return "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]; }) + "°";
    }
    range.addEventListener("input", function () { setAngle(range.value); });

    var link = document.createElement("a");
    link.className = "component-sales-link";
    link.target = "_self";
    link.rel = "noopener";
    detail.appendChild(link);
    function select(key, activateList) {
      var button = list.querySelector('.component-item[data-key="' + key + '"]');
      if (!button) return;
      if (activateList) button.click();
      var route = sales[key];
      link.href = route[0];
      link.textContent = route[1] + " ↗";
      layer.querySelectorAll("[data-component-hotspot]").forEach(function (hotspot) {
        var active = hotspot.dataset.componentHotspot === key;
        hotspot.classList.toggle("active", active);
        hotspot.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
    layer.addEventListener("click", function (event) {
      var button = event.target.closest("[data-component-hotspot]");
      if (button) select(button.dataset.componentHotspot, true);
    });
    imageBox.addEventListener("click", function (event) {
      if (event.target.closest("[data-component-hotspot]") || !event.target.closest("img")) return;
      var nearest = null, distance = Infinity;
      layer.querySelectorAll("[data-component-hotspot]").forEach(function (button) {
        var rect = button.getBoundingClientRect();
        var dx = event.clientX - (rect.left + rect.width / 2);
        var dy = event.clientY - (rect.top + rect.height / 2);
        var next = dx * dx + dy * dy;
        if (next < distance) { distance = next; nearest = button; }
      });
      if (nearest) select(nearest.dataset.componentHotspot, true);
    });
    list.addEventListener("click", function (event) {
      var button = event.target.closest(".component-item[data-key]");
      if (button) select(button.dataset.key, false);
    });

    var drag = null;
    image.addEventListener("pointerdown", function (event) {
      if (event.target !== image) return;
      drag = { x: event.clientX, angle: Number(range.value) || 0 };
      image.setPointerCapture(event.pointerId);
    });
    image.addEventListener("pointermove", function (event) {
      if (drag) setAngle(drag.angle + (event.clientX - drag.x) * 0.12);
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (name) {
      image.addEventListener(name, function () { drag = null; });
    });

    select("laser", false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

(function () {
  "use strict";
  if (!/\/preview-34\/products\/CT-004\.html$/i.test(location.pathname)) return;
  var root = new URL("../", location.href);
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
})();
