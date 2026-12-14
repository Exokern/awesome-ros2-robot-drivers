import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { QUALITY_GATE_THRESHOLDS } from "./quality-gates.mjs";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = join(root, "site");
const output = join(root, "_site");
const data = JSON.parse(readFileSync(join(root, "data", "index.json"), "utf8"));

rmSync(output, { recursive: true, force: true });
mkdirSync(join(output, "data"), { recursive: true });
cpSync(source, output, { recursive: true });
const html = readFileSync(join(source, "index.html"), "utf8");
writeFileSync(join(output, "index.html"), html.replace("{{reviewWindowDays}}", String(QUALITY_GATE_THRESHOLDS.maximumLastCheckedAgeDays)));
writeFileSync(join(output, "data", "index.json"), `${JSON.stringify(data, null, 2)}\n`);
cpSync(join(root, "dist/entries.csv"), join(output, "data/entries.csv"));
writeFileSync(join(output, ".nojekyll"), "");

console.log(`Built GitHub Pages directory with ${data.entries.length} entries in _site/`);
