import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let failures = 0;
let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) {
    failures += 1;
    process.stderr.write(`FAIL ${message}\n`);
  }
}

function validateRoute(theme, pathname, search, expectedRoute) {
  let loadHandler = null;
  let insertedStyle = null;
  const frame = {
    src: "",
    contentDocument: {
      head: { appendChild(element) { insertedStyle = element; } },
      getElementById() { return null; },
      createElement() { return { id: "", textContent: "" }; },
    },
    addEventListener(name, callback) { if (name === "load") loadHandler = callback; },
  };
  const toolbar = { dataset: {} };
  const document = {
    querySelector(selector) {
      if (selector === "[data-preview-theme]") return { getAttribute: () => theme };
      if (selector === ".route-frame") return frame;
      if (selector === ".skin-toolbar") return toolbar;
      return null;
    },
  };
  const href = `https://example.test${pathname}${search}`;
  const context = { document, location: { pathname, search, hash: "", href }, URL, setTimeout };
  vm.runInNewContext(fs.readFileSync(path.join(root, "preview-shared", "route.js"), "utf8"), context);
  const expected = new URL(`../preview-34/${expectedRoute}${search}`, href).href;
  check(frame.src === expected, `theme ${theme} route ${pathname} preserves path and query`);
  check(toolbar.dataset.theme === theme, `theme ${theme} toolbar state`);
  if (loadHandler) loadHandler();
  return new Promise((resolve) => setTimeout(() => {
    check(Boolean(insertedStyle?.textContent?.includes(":root{")), `theme ${theme} injects palette into same-origin page`);
    resolve();
  }, 120));
}

for (const theme of ["35", "36", "38", "39", "40"]) {
  for (const route of ["index.html", "product.html", "products.html"]) {
    const htmlPath = path.join(root, `preview-${theme}`, route);
    check(fs.existsSync(htmlPath), `preview-${theme}/${route} exists`);
    const html = fs.readFileSync(htmlPath, "utf8");
    check(html.includes('name="robots" content="noindex,follow"'), `preview-${theme}/${route} stays noindex`);
    check(html.includes("../preview-shared/route.js") && html.includes("route-frame"), `preview-${theme}/${route} uses shared route shell`);
  }
  await validateRoute(theme, `/sahand/preview-${theme}/product.html`, "?code=CT-004", "product.html");
  await validateRoute(theme, `/sahand/preview-${theme}/products.html`, "?cat=cleaning", "products.html");
}

const sharedTheme = fs.readFileSync(path.join(root, "preview-shared", "route.css"), "utf8");
for (const theme of ["35", "36", "38", "39", "40"]) check(sharedTheme.includes(`data-theme="${theme}"`), `preview-${theme} has distinct toolbar colors`);

const learning = fs.readFileSync(path.join(root, "preview-40", "learning.html"), "utf8");
const inlineScripts = [...learning.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
check(inlineScripts.length === 1, "preview-40 learning page has one inline controller");
if (inlineScripts[0]) {
  try { new vm.Script(inlineScripts[0][1]); check(true, "learning controller parses"); }
  catch (error) { check(false, `learning controller syntax: ${error.message}`); }
}
for (const control of ["data-mode=\"cutting\"", "id=\"play\"", "id=\"back\"", "id=\"next\""]) check(learning.includes(control), `learning control ${control}`);

const guide = path.join(root, "preview-40", "assets", "academy", "جزوه-کارشناس-فروش-لیزر.pdf");
check(fs.existsSync(guide) && fs.statSync(guide).size > 500_000, "10-page training PDF exists");
const academy = fs.readFileSync(path.join(root, "preview-40", "academy.html"), "utf8");
check(academy.includes("assets/academy/جزوه-کارشناس-فروش-لیزر.pdf"), "academy page links to the training PDF");
check(academy.includes("learning-lab.html") && academy.includes("academy/sources.html"), "academy page links to the interactive lab and source notes");

const lab = fs.readFileSync(path.join(root, "preview-40", "learning-lab.html"), "utf8");
const labScripts = [...lab.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
check(labScripts.length === 1, "learning lab has one inline controller");
if (labScripts[0]) {
  try { new vm.Script(labScripts[0][1]); check(true, "learning lab controller parses"); }
  catch (error) { check(false, `learning lab controller syntax: ${error.message}`); }
}
for (const mode of ["cutting", "welding", "marking", "cleaning"]) {
  check(lab.includes(`data-mode=\"${mode}\"`), `learning lab has ${mode} mode control`);
  check(lab.includes(`${mode}:[`), `learning lab has dedicated ${mode} scene and lesson`);
}
for (const control of ['id="play"', 'id="back"', 'id="next"', 'id="component-grid"']) check(lab.includes(control), `learning lab has ${control}`);
const sources = path.join(root, "preview-40", "academy", "sources.html");
check(fs.existsSync(sources), "official-source page exists");
if (fs.existsSync(sources)) {
  const sourceHtml = fs.readFileSync(sources, "utf8");
  for (const domain of ["en.raycuslaser.com", "en.jptoe.com", "teyuchiller.com", "trumpf.com", "osha.gov"]) check(sourceHtml.includes(domain), `source page lists ${domain}`);
}

const fitment = path.join(root, "preview-34", "component-fitment.html");
check(fs.existsSync(fitment), "component fitment audit page exists");
if (fs.existsSync(fitment)) {
  const fitmentHtml = fs.readFileSync(fitment, "utf8");
  for (const marker of ["BOM", "Raycus", "RayTools", "CWFL", "JPT", "Sino-Galvo", "data-filter", "مدرک لازم"]) check(fitmentHtml.includes(marker), `component fitment audit contains ${marker}`);
}
const dashboard = fs.readFileSync(path.join(root, "preview-41", "index.html"), "utf8");
check(dashboard.includes("component-fitment.html"), "preview-41 links to the component fitment audit");

if (labScripts[0]) {
  const handlers = new Map();
  const makeElement = (id, dataset = {}) => ({
    id,
    dataset,
    textContent: "",
    innerHTML: "",
    attributes: {},
    addEventListener(name, callback) { handlers.set(`${id}:${name}`, callback); },
    setAttribute(name, value) { this.attributes[name] = value; },
  });
  const modeButtons = ["cutting", "welding", "marking", "cleaning"].map((mode) => makeElement(`mode-${mode}`, { mode }));
  const elements = Object.fromEntries(["diagram", "scene-title", "step-label", "step-title", "step-text", "parts", "status", "play", "back", "next", "component-grid"].map((id) => [id, makeElement(id)]));
  let intervalCallback = null;
  let intervalCleared = false;
  const document = {
    getElementById(id) { return elements[id] || null; },
    querySelectorAll(selector) { return selector === "[data-mode]" ? modeButtons : []; },
  };
  const context = {
    document,
    setInterval(callback) { intervalCallback = callback; return 7; },
    clearInterval(id) { if (id === 7) intervalCleared = true; },
  };
  try {
    vm.runInNewContext(labScripts[0][1], context);
    const generatedLinksResolve = () => {
      const links = [...elements["component-grid"].innerHTML.matchAll(/href=\"([^\"]+)\"/g)].map((match) => match[1]);
      let valid = links.length === 4;
      for (const href of links) {
        const target = new URL(href, "https://example.test/sahand/preview-40/learning-lab.html");
        const relativePath = decodeURIComponent(target.pathname.replace(/^\/sahand\//, ""));
        if (!fs.existsSync(path.join(root, relativePath))) valid = false;
      }
      return valid;
    };
    check(elements["scene-title"].textContent === "برش لیزری", "learning lab renders cutting initially");
    check(elements["component-grid"].innerHTML.includes("FS008.html") && generatedLinksResolve(), "cutting scene links resolve to catalog pages");
    handlers.get("mode-welding:click")();
    check(elements["scene-title"].textContent === "جوش لیزری" && elements.diagram.innerHTML.includes("درز اتصال"), "welding scene changes text and visual");
    check(elements["component-grid"].innerHTML.includes("SRC-RAY-QCW150.html") && !elements["component-grid"].innerHTML.includes("WL-001.html") && generatedLinksResolve(), "welding scene links resolve and does not label a full machine as its head");
    handlers.get("mode-marking:click")();
    check(elements.diagram.innerHTML.includes("لنز میدان") && elements["component-grid"].innerHTML.includes("cat=consumables") && !elements["component-grid"].innerHTML.includes("CTRL-FSCUT2000C.html") && generatedLinksResolve(), "marking scene describes catalog gaps and links resolve without a cutting-controller mislabel");
    handlers.get("mode-cleaning:click")();
    check(elements.diagram.innerHTML.includes("آلودگی از سطح پایه جدا می‌شود") && elements["component-grid"].innerHTML.includes("cat=source") && !elements["component-grid"].innerHTML.includes("CL-001.html") && generatedLinksResolve(), "cleaning scene links resolve without claiming CL source fitment");
    handlers.get("next:click")();
    check(elements["step-label"].textContent === "مرحلهٔ 2", "next control advances the scene step");
    handlers.get("back:click")();
    check(elements["step-label"].textContent === "مرحلهٔ 1", "back control returns to the previous scene step");
    handlers.get("play:click").call(elements.play);
    check(typeof intervalCallback === "function" && elements.play.attributes["aria-pressed"] === "true", "play control starts the guided sequence");
    intervalCallback();
    check(elements["step-label"].textContent === "مرحلهٔ 2", "play timer advances the scene");
    handlers.get("play:click").call(elements.play);
    check(intervalCleared && elements.play.attributes["aria-pressed"] === "false", "play control pauses the guided sequence");
  } catch (error) {
    check(false, `learning lab interaction harness: ${error.message}`);
  }
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, "preview-34", "real-component-photo-manifest.json"), "utf8"));
for (const item of manifest.items || []) check(fs.existsSync(path.join(root, "preview-34", item.file)), `manifest image exists: ${item.file}`);

process.stdout.write(`${checks - failures}/${checks} checks passed\n`);
if (failures) process.exitCode = 1;
