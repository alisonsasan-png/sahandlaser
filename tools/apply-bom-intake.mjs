import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const input = process.argv[2] || "preview-34/BOM-INTAKE-40-DEVICES.csv";
const apply = process.argv.includes("--apply");
const outArg = process.argv.find((arg) => arg.startsWith("--out="));
const output = outArg ? outArg.slice("--out=".length) : "preview-34/BOM-EVIDENCE-APPLIED.json";
const inputPath = resolve(root, input);
const outputPath = resolve(root, output);

if (!existsSync(inputPath)) throw new Error(`CSV not found: ${input}`);

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (ch === "," && !quoted) { row.push(cell); cell = ""; }
    else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((values) => values.some((value) => value.length));
}

function clean(value) { return String(value || "").trim(); }
function quote(value) { return JSON.stringify(clean(value)); }

const rows = parseCsv(readFileSync(inputPath, "utf8").replace(/^\ufeff/, ""));
const headers = rows.shift() || [];
const records = rows.map((values, index) => {
  if (values.length !== headers.length) throw new Error(`row ${index + 2} has ${values.length} columns; expected ${headers.length}`);
  return Object.fromEntries(headers.map((header, i) => [header, clean(values[i])]));
});
const allowed = new Set(["pending", "review", "confirmed", "rejected"]);
const invalid = records.filter((record) => !record.code || !allowed.has(record.status));
if (invalid.length) throw new Error(`invalid code/status in ${invalid.length} row(s)`);
const duplicate = new Set();
const seen = new Set();
for (const record of records) {
  if (seen.has(record.code)) duplicate.add(record.code);
  seen.add(record.code);
}
if (duplicate.size) throw new Error(`duplicate code(s): ${[...duplicate].join(", ")}`);

const evidence = records.filter((record) => record.status !== "pending").map((record) => {
  const values = {};
  for (const header of headers) if (record[header]) values[header] = record[header];
  return {
    code: record.code,
    category: record.category,
    status: record.status,
    values,
    evidence: ["nameplate_photo", "assembly_photo", "bom_or_invoice", "technical_approval"].filter((field) => Boolean(record[field]))
  };
});

const result = {
  version: 1,
  generatedAt: new Date().toISOString().slice(0, 10),
  sourceCsv: input.replaceAll("\\", "/"),
  policy: "Only non-pending rows are copied here. This file is evidence intake, not a claim that every listed component is installed unless technical approval is present.",
  summary: {
    total: records.length,
    pending: records.filter((r) => r.status === "pending").length,
    review: records.filter((r) => r.status === "review").length,
    confirmed: records.filter((r) => r.status === "confirmed").length,
    rejected: records.filter((r) => r.status === "rejected").length
  },
  records: evidence
};

console.log(JSON.stringify(result.summary, null, 2));
if (!apply) {
  console.log("dry-run: no file written; use --apply after the CSV has been reviewed");
  process.exit(0);
}
writeFileSync(outputPath, JSON.stringify(result, null, 2) + "\n", "utf8");
console.log(`written: ${output}`);
