import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

await import("./build-site.mjs");

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "_site");
const requiredFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "exokern.svg",
  "favicon.svg",
  "apple-touch-icon.png",
  "data/entries.csv",
  "favicon.png",
  "social-preview.png",
  "readme-light.png",
  "readme-dark.png",
  "fonts/Inter-Regular.woff2",
  "fonts/Inter-Medium.woff2",
  "fonts/Inter-LICENSE.txt",
  ".nojekyll",
  "data/index.json",
];
const failures = [];

for (const relativePath of requiredFiles) {
  if (!existsSync(join(output, relativePath))) failures.push(`Missing site artifact: ${relativePath}`);
}

const html = readFileSync(join(output, "index.html"), "utf8");
const app = readFileSync(join(output, "app.js"), "utf8");
const data = JSON.parse(readFileSync(join(output, "data", "index.json"), "utf8"));

for (const marker of ["id=\"search\"", "id=\"results\"", "id=\"category-filter\"", "social-preview.png", "data/index.json"]) {
  if (!html.includes(marker) && !app.includes(marker)) failures.push(`Site is missing required marker: ${marker}`);
}

if (!Array.isArray(data.entries) || data.entries.length === 0) failures.push("Site data contains no entries");
if (!Array.isArray(data.categories) || data.categories.length === 0) failures.push("Site data contains no categories");

for (const [, id] of app.matchAll(/document\.querySelector\("#([\w-]+)"\)/g)) {
  if (!html.includes(`id="${id}"`)) failures.push(`Missing element in the directory: ${id}`);
}
if (!html.includes('id="directory"') || html.includes("{{reviewWindowDays}}")) {
  failures.push("Missing directory anchor or unresolved review window");
}
for (const [source, download] of [["data/index.json", "data/index.json"], ["dist/entries.csv", "data/entries.csv"]]) {
  const published = join(output, download);
  if (!existsSync(published) || !readFileSync(published).equals(readFileSync(join(root, source)))) {
    failures.push(`Download diverges from ${source}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Valid Pages artifact: ${data.entries.length} entries across ${data.categories.length} categories`);
