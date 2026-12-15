// Minimal Chrome DevTools Protocol plumbing shared by the QA tools.
// No npm dependencies: uses a real Chrome/Edge binary + Node's global WebSocket.

import { spawn } from "node:child_process";
import { mkdtempSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium"
].filter(Boolean);

export const VIEWPORTS = [
  { label: "desktop", w: 1440, h: 900, mobile: false },
  { label: "tablet", w: 768, h: 1024, mobile: true },
  { label: "mobile", w: 390, h: 844, mobile: true }
];

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function findChrome() {
  for (const p of CHROME_CANDIDATES) if (existsSync(p)) return p;
  throw new Error("No Chrome/Edge binary found. Set CHROME_PATH.");
}

async function fetchJson(url, method = "GET") {
  const res = await fetch(url, { method });
  return res.json();
}

export function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    const events = [];
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(typeof ev.data === "string" ? ev.data : "{}");
      if (msg.id && pending.has(msg.id)) {
        const { resolve: res, reject: rej } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method) {
        events.push(msg);
      }
    });
    ws.addEventListener("error", (e) => reject(e));
    ws.addEventListener("open", () =>
      resolve({
        events,
        send(method, params = {}) {
          return new Promise((res, rej) => {
            const msgId = ++id;
            pending.set(msgId, { resolve: res, reject: rej });
            ws.send(JSON.stringify({ id: msgId, method, params }));
          });
        },
        close() { try { ws.close(); } catch (e) {} }
      })
    );
  });
}

/** Launches headless Chrome and returns a handle with the CDP port. */
export async function launchChrome({ port = 9333 } = {}) {
  const chrome = findChrome();
  const userDir = mkdtempSync(join(tmpdir(), "qa-chrome-"));
  const child = spawn(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-background-networking",
    "--remote-debugging-port=" + port,
    "--user-data-dir=" + userDir,
    "about:blank"
  ], { stdio: "ignore", windowsHide: true });

  let version = null;
  for (let i = 0; i < 80 && !version; i++) {
    try { version = await fetchJson(`http://127.0.0.1:${port}/json/version`); }
    catch (e) { await sleep(250); }
  }
  if (!version) {
    try { child.kill(); } catch (e) {}
    throw new Error("Chrome did not expose CDP on port " + port);
  }

  return {
    port,
    version,
    async newSession() {
      // Chrome 111+ requires PUT for /json/new; GET now returns 405.
      const target = await fetchJson(`http://127.0.0.1:${port}/json/new?${encodeURIComponent("about:blank")}`, "PUT")
        .catch(() => null);
      let wsUrl = target && target.webSocketDebuggerUrl;
      if (!wsUrl) {
        const list = await fetchJson(`http://127.0.0.1:${port}/json/list`);
        wsUrl = list[0] && list[0].webSocketDebuggerUrl;
      }
      if (!wsUrl) throw new Error("Chrome did not return a debuggable target on port " + port);
      const cdp = await connect(wsUrl);
      await cdp.send("Page.enable");
      await cdp.send("Runtime.enable");
      await cdp.send("Log.enable");
      return cdp;
    },
    async close() {
      try { child.kill(); } catch (e) {}
      await sleep(300);
      try { rmSync(userDir, { recursive: true, force: true }); } catch (e) {}
    }
  };
}

/** Navigates, waits for load + settle, and returns CDP events collected meanwhile. */
export async function goto(cdp, url, { width, height, mobile, settleMs = 2500 } = {}) {
  cdp.events.length = 0;
  if (width) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: 1, mobile: !!mobile
    });
  }
  await cdp.send("Page.navigate", { url });
  await sleep(600);
  for (let i = 0; i < 40; i++) {
    if (cdp.events.some((e) => e.method === "Page.loadEventFired")) break;
    await sleep(250);
  }
  await sleep(settleMs);
  return cdp;
}

export async function evaluate(cdp, expression, { awaitPromise = true } = {}) {
  const r = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || "evaluate failed");
  return r.result && r.result.value;
}

/** Errors worth reporting (drops the host app's own preload noise). */
export function pageErrors(cdp) {
  const js = cdp.events
    .filter((e) => e.method === "Runtime.exceptionThrown")
    .map((e) => (e.params.exceptionDetails.exception || {}).description || e.params.exceptionDetails.text)
    .filter((t) => !/preload script|crypto\.randomUUID/i.test(String(t)))
    .slice(0, 5);
  const log = cdp.events
    .filter((e) => e.method === "Log.entryAdded" && e.params.entry.level === "error")
    .map((e) => e.params.entry.text)
    .filter((t) => !/preload script|crypto\.randomUUID/i.test(t))
    .slice(0, 5);
  return { js, log };
}

/** Scrolls the whole page so lazy content loads and every section is measurable. */
export async function scrollAll(cdp, { step = 0.8, pause = 180 } = {}) {
  try {
    return await evaluate(cdp,
      "(async()=>{const s=Math.round(window.innerHeight*" + step + ")||600;let y=0;" +
      "const h=document.documentElement.scrollHeight;" +
      "for(;y<h;y+=s){window.scrollTo(0,y);await new Promise(r=>setTimeout(r," + pause + "));}" +
      "window.scrollTo(0,0);await new Promise(r=>setTimeout(r,400));" +
      "return document.documentElement.scrollHeight;})()"
    );
  } catch (e) { return null; }
}
