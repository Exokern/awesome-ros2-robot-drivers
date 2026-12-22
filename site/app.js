import { compatibilityTerms, rowAnchor, rowForSearch } from "./compatibility.js?v=3";
import { replacements, skillExamples } from "./links.js?v=3";

function icon(id) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", `icon ${id}`);
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", `#${id}`);
  svg.append(use);
  return svg;
}

const elements = {
  search: document.querySelector("#search"),
  category: document.querySelector("#category-filter"),
  source: document.querySelector("#source-filter"),
  review: document.querySelector("#review-filter"),
  license: document.querySelector("#license-filter"),
  results: document.querySelector("#results"),
  count: document.querySelector("#result-count"),
  clear: document.querySelector("#clear-filters"),
  more: document.querySelector("#more"),
  filters: document.querySelector("#filters"),
  toggle: document.querySelector("#toggle-filters"),
};

let indexData;
let categoryNames = new Map();

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}.+#-]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function createOption(value, label) {
  const item = document.createElement("option");
  item.value = value;
  item.textContent = label;
  return item;
}

function populateFilters(data) {
  categoryNames = new Map(data.categories.map((category) => [category.id, category.name.replaceAll(" And ", " and ")]));
  for (const category of data.categories) {
    elements.category.append(createOption(category.id, categoryNames.get(category.id)));
  }
  for (const [control, field] of [[elements.source, "source_status"], [elements.review, "review_status"]]) {
    const statuses = [...new Set(data.entries.map((entry) => entry[field]))].sort();
    for (const status of statuses) {
      const label = status.charAt(0).toUpperCase() + status.slice(1).replaceAll("-", " ");
      control.append(createOption(status, label));
    }
  }
  const licenses = [...new Set(data.entries.map((entry) => entry.license))].sort();
  for (const license of licenses) elements.license.append(createOption(license, license === "NOASSERTION" ? "License unclear" : license));
}

function getUrlState() {
  const params = new URLSearchParams(window.location.search);
  return {
    query: params.get("q") ?? "",
    category: params.get("category") ?? "",
    source: params.get("source") ?? "",
    review: params.get("review") ?? "",
    license: params.get("license") ?? "",
  };
}

function getControlState() {
  return {
    query: elements.search.value.trim(),
    category: elements.category.value,
    source: elements.source.value,
    review: elements.review.value,
    license: elements.license.value,
  };
}

function setControls(state) {
  elements.search.value = state.query;
  elements.category.value = state.category;
  elements.source.value = state.source;
  elements.review.value = state.review;
  elements.license.value = state.license;
}

function updateUrl(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category) params.set("category", state.category);
  if (state.source) params.set("source", state.source);
  if (state.review) params.set("review", state.review);
  if (state.license) params.set("license", state.license);
  const url = new URL(location.href);
  url.search = params.toString();
  if (url.href !== location.href) history.replaceState(null, "", url);
}

function entryText(entry) {
  return normalize([
    entry.name,
    entry.repo,
    entry.description,
    categoryNames.get(entry.category),
    entry.hardware.join(" "),
    entry.source_status,
    entry.review_status,
    entry.license,
    entry.notes,
    ...compatibilityTerms(entry),
  ].join(" "));
}

function score(entry, terms) {
  if (!terms.length) return 0;
  const text = entryText(entry);
  const name = normalize(entry.name);
  const hardware = normalize(entry.hardware.join(" "));
  const repo = normalize(entry.repo);
  let result = 0;
  for (const term of terms) {
    if (!text.includes(term)) return -1;
    if (name.includes(term)) result += 6;
    if (hardware.includes(term)) result += 5;
    if (repo.includes(term)) result += 3;
    result += 1;
  }
  return result;
}

const searchWords = (state) => normalize(state.query).split(" ").filter(Boolean);

function findEntries(state) {
  const terms = searchWords(state);
  // Show one entry from each category first when browsing the full index.
  const all = !terms.length && !state.category;
  return indexData.entries
    .map((entry) => ({ entry, score: score(entry, terms) }))
    .filter(({ entry, score: entryScore }) => (
      entryScore >= 0
      && (!state.category || entry.category === state.category)
      && (!state.source || entry.source_status === state.source)
      && (!state.review || entry.review_status === state.review)
      && (!state.license || entry.license === state.license)
    ))
    .sort((left, right) => (
      Number(left.entry.review_status === "legacy") - Number(right.entry.review_status === "legacy")
      || right.score - left.score
      || (terms.length && Number(right.entry.review_status === "curated") - Number(left.entry.review_status === "curated"))
      || (terms.length && Number(right.entry.source_status === "official") - Number(left.entry.source_status === "official"))
      || (all && browseOrder.get(left.entry) - browseOrder.get(right.entry))
      || categoryNames.get(left.entry.category).localeCompare(categoryNames.get(right.entry.category))
      || left.entry.name.localeCompare(right.entry.name)
    ))
    .map(({ entry }) => entry);
}

function textNode(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  return node;
}

function externalLink(label, href, className = "") {
  const link = document.createElement("a");
  link.className = className;
  link.href = href;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.append(label, icon("external"));
  return link;
}

const reviewWindowDays = Number(document.querySelector("#review-alert").dataset.days);
function isOverdue(entry) {
  const now = new Date().toISOString().slice(0, 10);
  return (Date.parse(now) - Date.parse(entry.last_checked)) / 86_400_000 > reviewWindowDays;
}

const browseOrder = new Map();
function orderCategories() {
  const positions = new Map(indexData.categories.map(({ id }, position) => [id, position]));
  const total = positions.size;
  for (const entry of indexData.entries) {
    const category = entry.category;
    browseOrder.set(entry, positions.get(category));
    positions.set(category, positions.get(category) + total);
  }
}

function plus() {
  const mark = textNode("span", "plus", "");
  mark.setAttribute("aria-hidden", "true");
  return mark;
}

function createSources(entry) {
  const sources = document.createElement("details");
  sources.className = "result-sources";
  const items = entry.evidence.filter((item) => item.type !== "repository");
  const summary = textNode("summary", "", `Sources (${items.length})`);
  summary.append(plus());
  const list = document.createElement("ul");
  for (const item of items) {
    const row = document.createElement("li");
    const path = new URL(item.url).pathname.split(/\/(?:blob|tree)\//)[1]?.replace(/^([a-f0-9]{8})[a-f0-9]{32}\//, "$1/");
    row.append(externalLink(`${item.type} · ${path || item.url}`, item.url));
    list.append(row);
  }
  sources.append(summary, list);
  return sources;
}

function createResult(entry) {
  const row = document.createElement("details");
  row.className = "result-row";
  const summary = document.createElement("summary");
  const owner = entry.source_status.charAt(0).toUpperCase() + entry.source_status.slice(1);
  const warnings = [];
  if (entry.review_status !== "curated") warnings.push(entry.review_status.replaceAll("-", " "));
  if (isOverdue(entry)) warnings.push("review due");
  summary.append(
    textNode("span", "result-name", entry.name),
    textNode("span", "result-type", categoryNames.get(entry.category)),
    textNode("span", warnings.length ? "result-owner warning" : "result-owner", [owner, ...warnings].join(" · ")),
    plus(),
  );

  const body = textNode("div", "result-body", "");
  const notes = document.createElement("div");
  notes.append(
    textNode("p", "", entry.description),
    textNode("h3", "", "Verify first"),
    textNode("p", "", entry.notes),
  );

  const details = document.createElement("div");
  const facts = textNode("dl", "facts", "");
  for (const [label, value] of [
    ["Hardware", entry.hardware.join(", ")],
    ["Source", owner],
    ["License", entry.license === "NOASSERTION" ? "Unclear · check individual packages" : entry.license],
    ["Review", entry.review_status.charAt(0).toUpperCase() + entry.review_status.slice(1).replaceAll("-", " ")],
    ["Checked", entry.last_checked],
  ]) {
    const pair = document.createElement("div");
    pair.append(textNode("dt", "", label), textNode("dd", "", value));
    facts.append(pair);
  }
  details.append(facts, createSources(entry));

  const links = textNode("div", "links", "");
  const replacement = replacements.get(entry.repo);
  const page = textNode("a", entry.compatibility ? "button" : "", entry.compatibility ? "Find your version" : "Driver page");
  const versionRow = rowForSearch(entry, searchWords(getControlState()));
  page.href = `drivers/${entry.slug}/${versionRow ? `#${rowAnchor(versionRow)}` : ""}`;
  page.append(icon("arrow"));
  if (replacement) links.append(externalLink("Maintained alternative", replacement, "button"));
  if (entry.compatibility) links.append(page);
  links.append(externalLink("Open repository", entry.url, replacement || entry.compatibility ? "" : "button"));
  if (!entry.compatibility) links.append(page);
  const example = skillExamples.get(entry.repo);
  if (example) {
    links.append(externalLink("Review skill manifest",
      `https://exokern.github.io/robot-skill-spec/?example=${example}#manifest-explorer`));
  }
  body.append(notes, details, links);
  row.append(summary, body);
  return row;
}

function toggleFilters(open) {
  elements.filters.hidden = !open;
  elements.toggle.setAttribute("aria-expanded", String(open));
}

let matches = [];
function showNext(focusFirst = false) {
  const offset = elements.results.childElementCount;
  const batch = matches.slice(offset, offset + 8).map(createResult);
  elements.results.append(...batch);
  elements.more.hidden = elements.results.childElementCount >= matches.length;
  if (focusFirst) batch[0]?.querySelector("summary").focus({ preventScroll: true });
}

function render() {
  const state = getControlState();
  matches = findEntries(state);
  elements.count.textContent = String(matches.length);
  elements.results.setAttribute("aria-busy", "false");
  document.querySelector("#result-label").textContent = matches.length === 1 ? "repository" : "repositories";
  const active = [state.source, state.review, state.license].filter(Boolean).length;
  document.querySelector("#filter-count").textContent = active ? `(${active})` : "";
  elements.clear.hidden = !(active || state.query || state.category);
  elements.results.replaceChildren();
  if (!matches.length) {
    elements.more.hidden = true;
    elements.results.append(textNode("p", "empty", "No matches. Try another model or clear the filters."));
  } else {
    showNext();
  }
  updateUrl(state);
}

function reset() {
  setControls({ query: "", category: "", source: "", review: "", license: "" });
  toggleFilters(false);
  render();
  elements.search.focus();
}

function bindEvents() {
  elements.search.addEventListener("input", render);
  for (const select of [elements.category, elements.source, elements.review, elements.license]) {
    select.addEventListener("change", render);
  }
  elements.clear.addEventListener("click", reset);
  elements.more.addEventListener("click", () => showNext(true));
  elements.toggle.addEventListener("click", () => toggleFilters(elements.filters.hidden));
  document.addEventListener("keydown", (event) => {
    const typing = ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName);
    if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      elements.search.focus();
    }
    if (event.key === "Escape" && document.activeElement === elements.search) {
      elements.search.value = "";
      render();
    } else if (event.key === "Escape" && !elements.filters.hidden) {
      toggleFilters(false);
      elements.toggle.focus();
    }
  });
}

async function start() {
  try {
    const response = await fetch("data/index.json?v=3");
    if (!response.ok) throw new Error(`Index request failed with HTTP ${response.status}`);
    indexData = await response.json();
    populateFilters(indexData);
    orderCategories();
    const overdue = indexData.entries.filter(isOverdue).length;
    const alert = document.querySelector("#review-alert");
    alert.hidden = overdue === 0;
    alert.textContent = `${overdue} of ${indexData.entries.length} entries were last checked more than ${reviewWindowDays} days ago. Confirm current support upstream.`;
    for (const control of document.querySelectorAll("#directory [disabled]")) control.disabled = false;
    const state = getUrlState();
    setControls(state);
    toggleFilters(Boolean(elements.source.value || elements.review.value || elements.license.value));
    bindEvents();
    render();
  } catch (error) {
    console.error(error);
    const fallback = textNode("div", "empty", "");
    fallback.append(externalLink("Browse all drivers on GitHub", "https://github.com/Exokern/awesome-ros2-robot-drivers#readme"));
    elements.results.replaceChildren(fallback);
    elements.results.setAttribute("aria-busy", "false");
    document.querySelector("#result-label").textContent = "Directory unavailable";
  }
}

start();
