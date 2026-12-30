import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2] || "preview-34/BOM-INTAKE-40-DEVICES.csv";
const lines = readFileSync(file, "utf8").replace(/^\ufeff/, "").trimEnd().split(/\r?\n/);
const header = lines.shift();
const normalized = lines.filter(Boolean).map((line) => {
  const parts = line.split(",");
  const values = [parts[0] || "", parts[1] || "", parts[2] || ""];
  values.push(...Array(16).fill(""), "pending");
  return values.join(",");
});
writeFileSync(file, `${header}\n${normalized.join("\n")}\n`, "utf8");
console.log(JSON.stringify({ file, rows: normalized.length, columns: header.split(",").length }));
