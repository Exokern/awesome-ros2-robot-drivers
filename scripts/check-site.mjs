import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { driverPageUrl, pageTitle, reportUrl, site } from "./render-driver-pages.mjs";

await import("./build-site.mjs");

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "_site");
const requiredFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "shell.js",
  "signet.js",
  "links.js",
  "compatibility.js",
  "sitemap.xml",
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
const shell = readFileSync(join(output, "shell.js"), "utf8");
const data = JSON.parse(readFileSync(join(output, "data", "index.json"), "utf8"));

for (const marker of ["id=\"search\"", "id=\"results\"", "id=\"category-filter\"", "social-preview.png", "data/index.json"]) {
  if (!html.includes(marker) && !app.includes(marker)) failures.push(`Site is missing required marker: ${marker}`);
}

if (!Array.isArray(data.entries) || data.entries.length === 0) failures.push("Site data contains no entries");
if (!Array.isArray(data.categories) || data.categories.length === 0) failures.push("Site data contains no categories");

for (const [, id] of (app + shell).matchAll(/document\.querySelector\("#([\w-]+)"\)/g)) {
  if (!html.includes(`id="${id}"`)) failures.push(`Missing element in the directory: ${id}`);
}
if (!html.includes('id="directory"')) failures.push("Missing directory anchor");

// Pages: every link inside the site leads somewhere, and every driver has a complete page of its own.
const decode = (value) => value.replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
const pages = new Map([["index.html", html]]);
for (const entry of data.entries) {
  const path = `drivers/${entry.slug}/index.html`;
  if (existsSync(join(output, path))) pages.set(path, readFileSync(join(output, path), "utf8"));
  else failures.push(`Missing driver page: ${path}`);
}

for (const [path, page] of pages) {
  if (/\{\{|\[object |undefined|NaN/.test(page)) failures.push(`${path}: unresolved value`);
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  if (new Set(ids).size !== ids.length) failures.push(`${path}: the same id is used twice`);
  for (const [, raw] of page.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const link = decode(raw);
    if (/^https:/.test(link)) continue;
    const [file, hash] = link.split("?")[0].split("#");
    if (!file) {
      if (hash && !ids.includes(hash)) failures.push(`${path}: no target for #${hash}`);
      continue;
    }
    const target = join(output, dirname(path), file.endsWith("/") ? `${file}index.html` : file);
    if (!target.startsWith(output) || !existsSync(target)) failures.push(`${path}: broken link ${link}`);
  }
}

// GitHub fills the form from the address, so the names must match the ids in the form.
const form = readFileSync(join(root, ".github/ISSUE_TEMPLATE/report-mistake.yml"), "utf8");
const formIds = new Set([...form.matchAll(/^ {4}id: ([\w-]+)$/gm)].map(([, id]) => id));
const sitemap = readFileSync(join(output, "sitemap.xml"), "utf8");
const titles = new Set();
for (const entry of data.entries) {
  const path = `drivers/${entry.slug}/index.html`;
  const page = decode(pages.get(path) ?? "");
  const title = pageTitle(entry);
  if (titles.has(title)) failures.push(`${path}: title is used twice`);
  titles.add(title);
  const checked = entry.compatibility?.checked_at ?? entry.last_checked;
  for (const [part, expected] of [
    ["title", `<title>${title}</title>`],
    ["address", `<link rel="canonical" href="${driverPageUrl(entry)}">`],
    ["check date", `<time datetime="${checked}">`],
    ["report button", `href="${reportUrl(entry)}"`],
    ["repository link", `href="${entry.url}"`],
  ]) {
    if (!page.includes(expected)) failures.push(`${path}: missing ${part}`);
  }
  for (const name of new URL(reportUrl(entry)).searchParams.keys()) {
    if (name !== "template" && name !== "title" && !formIds.has(name)) failures.push(`${path}: the report form has no field ${name}`);
  }
  if (entry.compatibility && !page.includes("not tested on a robot")) failures.push(`${path}: must say that nothing ran on a robot`);
  if (!html.includes(`href="drivers/${entry.slug}/"`)) failures.push(`Front page does not link to ${entry.slug}`);
}
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
const expectedPages = [site, ...data.entries.map(driverPageUrl)];
if (listed.length !== expectedPages.length || expectedPages.some((url) => !listed.includes(url))) {
  failures.push("Sitemap does not list every page exactly once");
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

console.log(`Valid Pages artifact: ${data.entries.length} entries across ${data.categories.length} categories, ${listed.length} pages in the sitemap`);
