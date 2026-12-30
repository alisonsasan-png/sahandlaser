import { readFileSync } from "node:fs";

const file = process.argv[2] || "preview-34/BOM-INTAKE-40-DEVICES.csv";
const expected = [
  ...Array.from({ length: 13 }, (_, i) => `CT-${String(i + 1).padStart(3, "0")}`),
  ...Array.from({ length: 10 }, (_, i) => `WL-${String(i + 1).padStart(3, "0")}`),
  "WELD-1500", "WELD-2000", "WELD-3000",
  ...Array.from({ length: 8 }, (_, i) => `ML-${String(i + 1).padStart(3, "0")}`),
  "MK-FIBER-GENERIC",
  ...Array.from({ length: 4 }, (_, i) => `CL-${String(i + 1).padStart(3, "0")}`),
  "CLEAN-GENERIC"
];

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (ch === "," && !quoted) {
      row.push(cell); cell = "";
    } else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.length));
}

const rows = parseCsv(readFileSync(file, "utf8").replace(/^\ufeff/, ""));
const headers = rows.shift() || [];
const rowShapeErrors = rows.filter((values) => values.length !== headers.length).map((values, i) => `row ${i + 2} has ${values.length} columns; expected ${headers.length}`);
const records = rows.map((values) => Object.fromEntries(headers.map((h, i) => [h, (values[i] || "").trim()])));
const errors = [];
const warnings = [];
errors.push(...rowShapeErrors);
const required = ["code", "category", "status"];
for (const h of required) if (!headers.includes(h)) errors.push(`missing header: ${h}`);
const seen = new Set();
for (const record of records) {
  if (!record.code) errors.push("row without code");
  if (seen.has(record.code)) errors.push(`duplicate code: ${record.code}`);
  seen.add(record.code);
  if (record.status && !["pending", "review", "confirmed", "rejected"].includes(record.status)) errors.push(`invalid status ${record.code}: ${record.status}`);
  if (record.status === "confirmed") {
    for (const field of ["source_model", "head_model", "chiller_model", "controller_model", "technical_approval"]) {
      if (!record[field]) errors.push(`confirmed row missing ${field}: ${record.code}`);
    }
  } else if (record.status === "pending") warnings.push(`pending: ${record.code}`);
}
for (const code of expected) if (!seen.has(code)) errors.push(`missing expected code: ${code}`);
for (const code of seen) if (!expected.includes(code)) errors.push(`unexpected code: ${code}`);
console.log(JSON.stringify({ file, rows: records.length, expectedRows: expected.length, errors: errors.length, warnings: warnings.length, errorDetails: errors.slice(0, 50), warningDetails: warnings.slice(0, 10) }, null, 2));
process.exitCode = errors.length ? 1 : 0;
