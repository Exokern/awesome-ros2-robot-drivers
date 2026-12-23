// One page per driver, plus the lists and the sitemap that lead to them.
// Header, footer and head tags come from site/index.html, so there is only one copy.
import { replacements } from "../site/links.js";
import { rowAnchor } from "./compatibility.mjs";

export const site = "https://exokern.github.io/awesome-ros2-robot-drivers/";
const repository = "https://github.com/Exokern/awesome-ros2-robot-drivers";

export const driverPageUrl = (entry) => `${site}drivers/${entry.slug}/`;
const checkedAt = (entry) => entry.compatibility?.checked_at ?? entry.last_checked;

class Markup extends String {}
const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (character) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character]
));
function text(value) {
  if (Array.isArray(value)) return value.map(text).join("");
  return value instanceof Markup ? String(value) : escapeHtml(value ?? "");
}
// Every inserted value is escaped unless it was built by html itself.
function html(strings, ...values) {
  return new Markup(strings.map((part, index) => (index ? text(values[index - 1]) : "") + part).join(""));
}

const icon = (id) => html`<svg class="icon ${id}" aria-hidden="true"><use href="#${id}"/></svg>`;
const external = (label, url, className = "") => html`<a${className ? html` class="${className}"` : ""} href="${url}">${label} ${icon("external")}</a>`;
const unknown = html`<span class="unknown">Not stated</span>`;
// Keeps names like "ROS 2" on one line.
const prose = (value) => value.replace(/\b(ROS|PolyScope|Ubuntu|MoveIt) (?=[\dX])/g, "$1\u00a0");
// Long tags and package names break after an underscore, not inside a number.
const breakable = (value) => new Markup(escapeHtml(value).replace(/\S{20,}/g, (word) => word.replaceAll("_", "_<wbr>")));
const sentence = (value) => value.charAt(0).toUpperCase() + value.slice(1).replaceAll("-", " ");
const categoryTitle = (category) => category.name.replaceAll(" And ", " and ");

function longDate(date) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${date}T00:00:00Z`));
}

export function pageTitle(entry) {
  return entry.compatibility
    ? `${entry.compatibility.vendor} ROS 2 driver: which version fits your robot`
    : `${entry.name}: hardware, license and sources`;
}

function pageDescription(entry) {
  return entry.compatibility
    ? `${entry.compatibility.vendor} ROS 2 driver versions by robot software, with ROS 2 distribution, Ubuntu, SDK and source. Checked ${checkedAt(entry)}.`
    : `${entry.description} Supported hardware, license, sources and check date.`;
}

// Field names must match the ids in .github/ISSUE_TEMPLATE/report-mistake.yml.
export function reportUrl(entry) {
  const fields = new URLSearchParams({
    template: "report-mistake.yml",
    title: `Mistake: ${entry.name}`,
    driver: entry.name,
    page: driverPageUrl(entry),
    checked: checkedAt(entry),
  });
  return `${repository}/issues/new?${fields}`;
}

function sourceLinks(urls, subject) {
  return urls.map((url, index) => html`<a href="${url}">Source${urls.length > 1 ? ` ${index + 1}` : ""}<span class="visually-hidden"> for ${subject}</span></a> `);
}

function driverCells(driver) {
  return html`<td role="cell" class="release" data-label="Driver"><a href="${driver.url}">${breakable(driver.version)}</a>${driver.package ? html`<span class="package">${breakable(driver.package)}</span>` : ""}</td>
            <td role="cell" data-label="ROS 2">${driver.ros_distribution ?? unknown}</td>
            <td role="cell" data-label="Ubuntu">${driver.ubuntu ?? unknown}</td>`;
}

function versionRow(row, softwareName) {
  const robots = row.robot_software;
  const subject = robots.join(", ") || softwareName;
  const span = Math.max(row.drivers.length, 1);
  // Without a driver the state and its reason use the three driver columns.
  const state = { blocked: html`<strong>Blocked.</strong>`, none: html`<strong>No matching release.</strong>`, listed: unknown }[row.status];
  const [first, ...more] = row.drivers.map(driverCells);
  const noteBelow = row.note && row.drivers.length;
  return html`
        <tbody role="rowgroup"${robots.length ? html` id="${rowAnchor(row)}"` : ""} class="${row.status}">
          <tr role="row">
            <th role="rowheader" scope="rowgroup" rowspan="${span + (noteBelow ? 1 : 0)}">${robots.length ? robots.map((robot) => html`<span>${robot}</span>`) : unknown}</th>
            ${first ?? html`<td role="cell" class="release" colspan="3"${row.status === "listed" ? html` data-label="Driver"` : ""}>${state} ${row.note}</td>`}
            <td role="cell" class="sdk" rowspan="${span}">${row.sdks.map((sdk) => html`<a href="${sdk.url}">${sdk.name}${sdk.version ? ` ${sdk.version}` : ""}</a>${sdk.version ? "" : html` <span class="unknown">version not stated</span>`}`)}</td>
            <td role="cell" class="source" rowspan="${span}">${sourceLinks(row.sources, subject)}</td>
          </tr>${more.map((cells) => html`
          <tr role="row">
            ${cells}
          </tr>`)}${noteBelow ? html`
          <tr role="row">
            <td role="cell" class="note" colspan="5">${row.note}</td>
          </tr>` : ""}
        </tbody>`;
}

const headRow = (names) => html`<thead role="rowgroup"><tr role="row">${names.map((name) => html`<th role="columnheader" scope="col">${name}</th>`)}</tr></thead>`;

function versionSections(table) {
  const message = (value) => html`
          <p class="message" lang="${/\p{Script=Han}/u.test(value) ? "zh-Hans" : "en"}">${value}</p>`;
  return html`
      <h2 id="versions">Versions</h2>
      <table class="versions" role="table" aria-labelledby="versions">
        ${headRow([table.software_name, "Driver", "ROS 2", "Ubuntu", "SDK", "Source"])}${table.rows.map((row) => versionRow(row, table.software_name))}
      </table>${table.functions.length ? html`

      <h2 id="functions">Functions that need newer software</h2>
      <table class="versions functions" role="table" aria-labelledby="functions">
        ${headRow(["Function", "From version", "Source"])}
        <tbody role="rowgroup">${table.functions.map((item) => html`
          <tr role="row">
            <th role="rowheader" scope="row">${item.name}</th>
            <td role="cell" data-label="From">${item.robot_software}</td>
            <td role="cell" class="source">${sourceLinks([item.source], item.name)}</td>
          </tr>`)}
        </tbody>
      </table>` : ""}

      <h2 id="notes">Good to know</h2>
      <div class="pairs">${table.notes.map((note) => html`
        <div>
          <h3>${note.title}</h3>${note.message ? message(note.message) : ""}
          <p>${prose(note.text)}</p>
          <p class="source">${sourceLinks(note.sources, note.title)}</p>
        </div>`)}
      </div>

      <h2 id="get">Get the driver</h2>
      <div class="pairs commands">${table.commands.map((item) => html`
        <div>
          <h3>${item.label}</h3>
          <pre><code>${item.command}</code></pre>${item.source ? html`
          <p class="source">${sourceLinks([item.source], item.label)}</p>` : ""}
        </div>`)}
      </div>${table.guide ? html`
      <p class="links">${external("Build and setup steps by the manufacturer", table.guide)}</p>` : ""}

      <h2 id="method">How we checked</h2>
      <p class="prose">We read the files behind the source links and compared every row with them. We did not run anything on a robot. If the manufacturer does not state a value, the field says so. GitHub links point to one fixed version of a file. Web manuals can change after the check date.</p>
`;
}

function aboutSection(entry) {
  const sources = entry.evidence.filter((item) => item.type !== "repository");
  const replacement = replacements.get(entry.repo);
  const facts = [
    ["Hardware", entry.hardware.join(", ")],
    ["Source", sentence(entry.source_status)],
    ["License", entry.license === "NOASSERTION" ? "Unclear. Check the individual packages." : entry.license],
    ["Review", sentence(entry.review_status)],
    ["Entry checked", entry.last_checked],
  ];
  return html`
      <h2 id="about">About this driver</h2>
      <div class="pairs">
        <div>
          ${entry.compatibility ? html`<p>${prose(entry.description)}</p>` : ""}
          <h3>Verify first</h3>
          <p>${prose(entry.notes)}</p>
          <div class="links">
            ${replacement ? external("Maintained alternative", replacement, "button") : ""}
            ${external("Open repository", entry.url, replacement ? "" : "button")}
          </div>
        </div>
        <div>
          <dl class="facts">${facts.map(([label, value]) => html`
            <div><dt>${label}</dt><dd>${value}</dd></div>`)}
          </dl>
          <details class="result-sources">
            <summary>Sources (${sources.length})<span class="plus" aria-hidden="true"></span></summary>
            <ul>${sources.map((item) => html`
              <li>${external(`${item.type} · ${new URL(item.url).pathname.split("/").slice(3).join("/").replace(/^(?:blob|tree)\/(?:([a-f0-9]{8})[a-f0-9]{32}|([^/]+))\//, "$1$2/")}`, item.url)}</li>`)}
            </ul>
          </details>
        </div>
      </div>`;
}

function between(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`site/index.html no longer contains ${start} … ${end}`);
  return source.slice(from, to + end.length);
}

export function renderDriverPage(entry, data, index) {
  const category = data.categories.find((item) => item.id === entry.category);
  const table = entry.compatibility;
  const url = driverPageUrl(entry);
  const report = external("Report a mistake", reportUrl(entry), "button");
  // Pages sit two folders below the front page.
  const shared = (start, end) => new Markup(between(index, start, end)
    .replace(/\b(href|src)="(?!https?:|#)([^"]*)"/g, '$1="../../$2"')
    .replace('aria-current="page"', 'aria-current="true"'));

  return String(html`<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#ffffff">
    <title>${pageTitle(entry)}</title>
    <noscript><style>.themes, .menu-toggle { display: none !important; }</style></noscript>
    <meta name="description" content="${pageDescription(entry)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${pageTitle(entry)}">
    <meta property="og:description" content="${pageDescription(entry)}">
    <meta property="og:url" content="${url}">
    ${shared('<meta property="og:image" ', '<link rel="stylesheet" href="styles.css?v=4">')}
  </head>
  <body>
    <a class="skip" href="#content">Skip to content</a>
    ${shared('<svg class="symbols"', "</svg>")}
    ${shared('<header class="wrap topbar">', "</header>")}
    <main class="wrap driver" id="content">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="../../">All drivers</a><span aria-hidden="true">/</span><a href="../../?category=${entry.category}#directory">${categoryTitle(category)}</a></nav>
      <h1>${table ? pageTitle(entry) : entry.name}</h1>
      <p class="lead">${prose(table ? table.summary : entry.description)}</p>
      <div class="checked">
        <p><strong>Checked on <time datetime="${checkedAt(entry)}">${longDate(checkedAt(entry))}</time>.</strong> ${table ? "Read from the manufacturer's files, not tested on a robot." : "Read from the repository, not tested on hardware. No version table yet."}</p>
        ${report}
      </div>
${table ? versionSections(table) : ""}${aboutSection(entry)}
${table ? html`
      <div class="checked">
        <p><strong>Something wrong or missing?</strong> A link to the manufacturer's file helps us fix it.</p>
        ${report}
      </div>
` : ""}    </main>
    ${shared("<footer>", "</footer>")}
    <script type="module" src="../../shell.js?v=4"></script>
  </body>
</html>
`);
}

// Plain links on the front page, for readers without JavaScript and for search engines.
export function renderTableLinks(data) {
  return String(html`${data.entries.filter((entry) => entry.compatibility).map((entry) => html`
            <a href="drivers/${entry.slug}/">${entry.compatibility.vendor}</a>`)}`);
}

export function renderAllDrivers(data) {
  return String(html`${data.categories.map((category) => html`
          <div>
            <h3>${categoryTitle(category)}</h3>
            <ul>${data.entries.filter((entry) => entry.category === category.id).map((entry) => html`
              <li><a href="drivers/${entry.slug}/">${entry.name}</a></li>`)}
            </ul>
          </div>`)}`);
}

export function renderSitemap(data) {
  const pages = [[site, data.reviewed_at], ...data.entries.map((entry) => [driverPageUrl(entry), [entry.last_checked, checkedAt(entry)].sort().at(-1)])];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([url, date]) => `  <url><loc>${url}</loc><lastmod>${date}</lastmod></url>`).join("\n")}
</urlset>
`;
}
