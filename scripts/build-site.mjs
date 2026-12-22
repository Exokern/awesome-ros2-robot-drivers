import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { QUALITY_GATE_THRESHOLDS } from "./quality-gates.mjs";
import { renderAllDrivers, renderDriverPage, renderSitemap, renderTableLinks } from "./render-driver-pages.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = join(root, "site");
const output = join(root, "_site");
const data = JSON.parse(readFileSync(join(root, "data", "index.json"), "utf8"));

rmSync(output, { recursive: true, force: true });
mkdirSync(join(output, "data"), { recursive: true });
cpSync(source, output, { recursive: true });
const html = readFileSync(join(source, "index.html"), "utf8");
const values = {
  reviewWindowDays: QUALITY_GATE_THRESHOLDS.maximumLastCheckedAgeDays,
  entryCount: data.entries.length,
  versionTables: renderTableLinks(data),
  allDrivers: renderAllDrivers(data),
};
writeFileSync(join(output, "index.html"), html.replace(/{{(\w+)}}/g, (_, name) => String(values[name])));
for (const entry of data.entries) {
  mkdirSync(join(output, "drivers", entry.slug), { recursive: true });
  writeFileSync(join(output, "drivers", entry.slug, "index.html"), renderDriverPage(entry, data, html));
}
writeFileSync(join(output, "sitemap.xml"), renderSitemap(data));
cpSync(join(root, "scripts/compatibility.mjs"), join(output, "compatibility.js"));
writeFileSync(join(output, "data", "index.json"), `${JSON.stringify(data, null, 2)}\n`);
cpSync(join(root, "dist/entries.csv"), join(output, "data/entries.csv"));
writeFileSync(join(output, ".nojekyll"), "");

console.log(`Built GitHub Pages directory with ${data.entries.length} driver pages in _site/`);
