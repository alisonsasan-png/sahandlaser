// Search the web and print candidate result URLs (url \t title, one per line).
// DuckDuckGo's HTML endpoint now serves a bot challenge, so Bing is the default
// engine and DDG stays as a fallback.
// Usage: node tools/research/search.mjs "query" [max] [engine]
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36";

const query = process.argv[2] || "";
const max = Number(process.argv[3] || 20);
const engine = (process.argv[4] || "bing").toLowerCase();

function strip(html) {
  return String(html).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}
function decodeDdg(u) {
  try {
    const i = u.indexOf("uddg=");
    if (i >= 0) return decodeURIComponent(u.slice(i + 5).split("&")[0]);
  } catch {}
  return u;
}
function host(u) {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

async function bing(q) {
  const res = await fetch("https://www.bing.com/search?q=" + encodeURIComponent(q) + "&count=30&setlang=fa", {
    headers: { "User-Agent": UA, "Accept-Language": "fa,en;q=0.8" },
  });
  const html = await res.text();
  const rows = [];
  for (const m of html.matchAll(/<li class="b_algo"[\s\S]*?<h2>\s*<a[^>]+href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    rows.push({ url: m[1], title: strip(m[2]) });
  }
  if (!rows.length) {
    for (const m of html.matchAll(/<h2><a[^>]+href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) rows.push({ url: m[1], title: strip(m[2]) });
  }
  return { rows, status: res.status, len: html.length };
}

async function ddg(q) {
  const res = await fetch("https://html.duckduckgo.com/html/?q=" + encodeURIComponent(q), {
    headers: { "User-Agent": UA, "Accept-Language": "fa,en;q=0.8" },
  });
  const html = await res.text();
  const rows = [];
  for (const m of html.matchAll(/<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const url = decodeDdg(m[1]);
    if (!/duckduckgo\.com\/y\.js|ad_domain/.test(url)) rows.push({ url, title: strip(m[2]) });
  }
  return { rows, status: res.status, len: html.length };
}

const engines = engine === "ddg" ? [ddg] : engine === "both" ? [bing, ddg] : [bing, ddg];
let last = { status: 0, len: 0 };
const seen = new Set();
for (const fn of engines) {
  let r;
  try {
    r = await fn(query);
  } catch (e) {
    last = { status: 0, len: 0, err: String(e.message) };
    continue;
  }
  last = r;
  for (const row of r.rows) {
    const h = host(row.url);
    if (!h || seen.has(row.url)) continue;
    seen.add(row.url);
    console.log(`${row.url}\t${row.title}`);
  }
  if (seen.size >= max) break;
}
if (!seen.size) console.log("(no results) engine=" + engine + " status=" + last.status + " len=" + last.len + (last.err ? " err=" + last.err : ""));
