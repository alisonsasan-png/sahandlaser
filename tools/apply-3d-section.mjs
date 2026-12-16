#!/usr/bin/env node
/*
 * apply-3d-section.mjs
 * ---------------------------------------------------------------------------
 * Injects the 3D machine-model block into Preview 26:
 *   1. adds `machine3d(product)` to preview-26/app.js,
 *   2. renders it right before the "components" section of the product page,
 *   3. links model-3d.css / model-3d-specs.js / model-3d.js in product.html.
 *
 * Idempotent: running it twice changes nothing.  Run from the repo root.
 */

import { readFileSync, writeFileSync } from "node:fs";

const APP = "preview-26/app.js";
const HTML = "preview-26/product.html";
const MARK = "data-model3d-code";

const FN = `  function machine3d(p){
    const cats3d=['cutting','welding','marking','cleaning'];
    if(!cats3d.includes(p.cat)) return '';
    return \`<section class="section shell model3d-section" id="model3d"><span class="eyebrow">3D VIEWER</span><h2>مدل سه‌بعدی دستگاه</h2><p class="model3d-lead">این مدل بر پایهٔ ساختار و ابعاد واقعی همین دستگاه ساخته شده است. برای چرخاندن، با ماوس یا انگشت بکشید؛ با چرخ ماوس بزرگ‌نمایی کنید و از دکمه‌ها برای نماهای استاندارد، نمایش سیمی، چرخش خودکار و بازنشانی استفاده کنید. مدل فقط روی دستگاه‌های جوش، برش، حکاکی و تمیزکاری نمایش داده می‌شود.</p><div class="model3d-frame" data-model3d-code="\${E(p.code)}" data-model3d-cat="\${E(p.cat)}" dir="ltr"><div class="model3d-canvas"></div><div class="model3d-toolbar"></div><div class="model3d-badge"></div><div class="model3d-hint">کشیدن: چرخش &bull; چرخ ماوس: بزرگ‌نمایی</div><div class="model3d-loading">در حال ساخت مدل سه‌بعدی…</div></div><p class="model3d-note">این مدل شماتیک مهندسی است و برای درک ساختار، تناسبات و اجزای اصلی دستگاه ساخته شده است؛ در سفارش نهایی، آرایش اجزا بر پایهٔ پیکربندی محصول تحویل می‌شود.</p></section>\`;
  }
`;

let app = readFileSync(APP, "utf8");
if (app.indexOf(MARK) === -1) {
  const anchor = "  function productComponents(p){";
  if (app.indexOf(anchor) === -1) throw new Error("productComponents anchor not found in " + APP);
  app = app.replace(anchor, FN + anchor);
  const call = "${productComponents(p)}";
  if (app.indexOf(call) === -1) throw new Error("productComponents() call not found in " + APP);
  app = app.replace(call, "${machine3d(p)}" + call);
  writeFileSync(APP, app);
  console.log("app.js: 3D section injected");
} else {
  console.log("app.js: already present");
}

let html = readFileSync(HTML, "utf8");
const TAGS =
  '<link rel="stylesheet" href="model-3d.css?v=26-1">' +
  '<script defer src="model-3d-specs.js?v=26-1"></script>' +
  '<script defer src="model-3d.js?v=26-1"></script>';
if (html.indexOf("model-3d.js") === -1) {
  if (html.indexOf("</head>") === -1) throw new Error("</head> not found in " + HTML);
  html = html.replace("</head>", TAGS + "</head>");
  writeFileSync(HTML, html);
  console.log("product.html: 3D assets linked");
} else {
  console.log("product.html: already linked");
}
