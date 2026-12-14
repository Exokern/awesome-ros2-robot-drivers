const elements = {
  search: document.querySelector("#search"),
  category: document.querySelector("#category-filter"),
  source: document.querySelector("#source-filter"),
  review: document.querySelector("#review-filter"),
  license: document.querySelector("#license-filter"),
  results: document.querySelector("#results"),
  count: document.querySelector("#result-count"),
  clear: document.querySelector("#clear-filters"),
  entryStat: document.querySelector("#entry-stat"),
  categoryStat: document.querySelector("#category-stat"),
  officialStat: document.querySelector("#official-stat"),
  reviewStat: document.querySelector("#review-stat"),
};

let indexData;
let categoryNames = new Map();

function resolvedTheme(preference) {
  return preference === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : preference;
}

function applyTheme(preference) {
  const theme = resolvedTheme(preference);
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themePreference = preference;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#171713" : "#f7f7f4");
  document.querySelectorAll("[data-theme-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeOption === preference));
  });
}

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9.+#-]+/g, " ")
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
  categoryNames = new Map(data.categories.map((category) => [category.id, category.name]));
  for (const category of data.categories) {
    elements.category.append(createOption(category.id, category.name));
  }
  const licenses = [...new Set(data.entries.map((entry) => entry.license))].sort();
  for (const license of licenses) elements.license.append(createOption(license, license));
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
  window.history.replaceState(null, "", `${window.location.pathname}${params.size ? `?${params}` : ""}${window.location.hash}`);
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

function findEntries(state) {
  const terms = normalize(state.query).split(" ").filter(Boolean);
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
      || (terms.length && Number(right.entry.source_status === "official") - Number(left.entry.source_status === "official"))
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
  link.textContent = label;
  return link;
}

const reviewWindowDays = Number(document.querySelector("#review-alert").dataset.days);
function isOverdue(entry) {
  const now = new Date().toISOString().slice(0, 10);
  return (Date.parse(now) - Date.parse(entry.last_checked)) / 86_400_000 > reviewWindowDays;
}

const replacements = new Map([
  ["PickNikRobotics/ros2_robotiq_gripper", "https://github.com/robotiq/robotiq-ros#migrating-from-pickniks-ros2_robotiq_gripper"],
  ["ros-drivers/ros2_ouster_drivers", "https://github.com/ouster-lidar/ouster-ros/tree/ros2"],
]);

const skillExamples = new Map([
  ["UniversalRobots/Universal_Robots_ROS2_Driver", "universal-robots-ros2-driver"],
  ["realsenseai/realsense-ros", "realsense-ros2-camera"],
]);

function createSources(entry) {
  const sources = document.createElement("details");
  sources.className = "result-sources";
  const items = entry.evidence.filter((item) => item.type !== "repository");
  sources.append(textNode("summary", "", `Sources (${items.length})`));
  const list = document.createElement("ul");
  for (const item of items) {
    const row = document.createElement("li");
    const path = new URL(item.url).pathname.split("/blob/")[1]?.replace(/^([a-f0-9]{8})[a-f0-9]{32}\//, "$1/");
    row.append(externalLink(`${item.type} · ${path || item.url} ↗`, item.url));
    list.append(row);
  }
  sources.append(list);
  return sources;
}

function createMetadata(entry) {
  const list = document.createElement("dl");
  const pairs = [
    ["License", entry.license],
    ["Review", isOverdue(entry) ? "review due" : entry.review_status.replaceAll("-", " ")],
    ["Checked", entry.last_checked],
  ];
  for (const [term, value] of pairs) {
    const row = document.createElement("div");
    row.append(textNode("dt", "", term), textNode("dd", "", value));
    list.append(row);
  }
  return list;
}

function createResult(entry, index) {
  const article = document.createElement("article");
  article.className = "result-row";
  article.style.setProperty("--order", String(index));
  article.append(textNode("div", "result-index", String(index + 1).padStart(2, "0")));

  const body = document.createElement("div");
  const kicker = document.createElement("div");
  kicker.className = "result-kicker";
  kicker.append(textNode("span", "", categoryNames.get(entry.category)));
  kicker.append(textNode("span", `source-badge ${entry.source_status}`, entry.source_status.replaceAll("-", " ")));

  if (entry.review_status === "legacy") kicker.append(textNode("span", "source-badge legacy", "legacy"));
  const heading = document.createElement("h3");
  heading.append(externalLink(entry.name, entry.url));
  body.append(kicker, heading, textNode("p", "result-description", entry.description));

  const hardware = document.createElement("ul");
  hardware.className = "hardware-list";
  hardware.setAttribute("aria-label", "Hardware targets");
  for (const target of entry.hardware) hardware.append(textNode("li", "", target));
  body.append(hardware);
  const links = document.createElement("div");
  links.className = "result-links";
  links.append(createSources(entry));
  const replacement = replacements.get(entry.repo);
  if (replacement) links.append(externalLink("Maintained alternative ↗", replacement));
  const example = skillExamples.get(entry.repo);
  if (example) {
    links.append(externalLink("Review skill manifest ↗",
      `https://exokern.github.io/robot-skill-spec/?example=${example}#manifest-explorer`));
  }
  body.append(links);
  article.append(body);

  const side = document.createElement("div");
  side.className = "result-side";
  side.append(createMetadata(entry));
  const repoLink = externalLink("Open repository", entry.url, "repo-link");
  repoLink.append(textNode("span", "", "↗"));
  side.append(repoLink);
  article.append(side);

  const caveat = document.createElement("div");
  caveat.className = "caveat";
  caveat.append(textNode("strong", "", "Verify first"), textNode("span", "", entry.notes));
  article.append(caveat);
  return article;
}

function renderEmpty() {
  const empty = document.createElement("div");
  empty.className = "empty-state";
  empty.append(
    textNode("h3", "", "No driver matches this search."),
    textNode("p", "", "Try a hardware family, vendor name, or fewer filters."),
  );
  elements.results.replaceChildren(empty);
}

function render() {
  const state = getControlState();
  const entries = findEntries(state);
  elements.count.textContent = String(entries.length);
  document.querySelector("#result-label").textContent = entries.length === 1 ? "matching driver" : "matching drivers";
  elements.results.setAttribute("aria-busy", "false");
  updateUrl(state);
  if (!entries.length) return renderEmpty();
  const fragment = document.createDocumentFragment();
  entries.forEach((entry, index) => fragment.append(createResult(entry, index)));
  elements.results.replaceChildren(fragment);
}

function reset() {
  setControls({ query: "", category: "", source: "", review: "", license: "" });
  render();
  elements.search.focus();
}

function bindEvents() {
  elements.search.addEventListener("input", render);
  for (const select of [elements.category, elements.source, elements.review, elements.license]) {
    select.addEventListener("change", render);
  }
  elements.clear.addEventListener("click", reset);
  document.addEventListener("keydown", (event) => {
    const typing = ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName);
    if (event.key === "/" && !typing) {
      event.preventDefault();
      elements.search.focus();
    }
    if (event.key === "Escape" && document.activeElement === elements.search) {
      elements.search.value = "";
      render();
    }
  });
}

function setStats(data) {
  elements.entryStat.textContent = String(data.entries.length);
  elements.categoryStat.textContent = String(data.categories.length);
  elements.officialStat.textContent = String(data.entries.filter((entry) => entry.source_status === "official").length);
  elements.reviewStat.textContent = data.reviewed_at;
  const overdue = data.entries.filter(isOverdue).length;
  const alert = document.querySelector("#review-alert");
  alert.hidden = overdue === 0;
  alert.textContent = `${overdue} of ${data.entries.length} entries were last checked more than ${reviewWindowDays} days ago. Confirm current support upstream.`;
}

async function start() {
  try {
    const response = await fetch("data/index.json");
    if (!response.ok) throw new Error(`Index request failed with HTTP ${response.status}`);
    indexData = await response.json();
    populateFilters(indexData);
    setStats(indexData);
    setControls(getUrlState());
    bindEvents();
    render();
  } catch (error) {
    console.error(error);
    const failure = document.createElement("div");
    failure.className = "load-error";
    failure.append(
      textNode("h3", "", "The driver index could not be loaded."),
      textNode("p", "", "Use the GitHub README while the directory data is unavailable."),
    );
    elements.results.replaceChildren(failure);
    elements.results.setAttribute("aria-busy", "false");
  }
}

document.querySelectorAll("[data-theme-option]").forEach((button) => {
  button.addEventListener("click", () => {
    const preference = button.dataset.themeOption;
    try {
      window.localStorage.setItem("exokern-theme", preference);
    } catch {
      // Keep the selection in this document when the browser blocks persistence.
    }
    applyTheme(preference);
  });
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (document.documentElement.dataset.themePreference === "system") applyTheme("system");
});
applyTheme(document.documentElement.dataset.themePreference || "system");
start();
