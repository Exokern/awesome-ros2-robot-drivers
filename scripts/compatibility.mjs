// Rules for the optional version table of a driver: what it may contain and which sources count.

// Manuals change without notice, so only these manufacturer sites are allowed next to GitHub permalinks.
export const MANUFACTURER_SITES = new Set([
  "docs.ufactory.cc",
  "docs.universal-robots.com",
  "doosanrobotics.github.io",
  "fairino-doc-en.readthedocs.io",
  "frankarobotics.github.io",
]);

const permalink = /^https:\/\/github\.com\/([^/\s]+)\/[^/\s]+\/(?:blob|tree)\/[0-9a-f]{40}(?:\/[^\s?#]+)?(?:\?plain=1)?(?:#L\d+(?:-L\d+)?)?$/;
const rosDistributions = new Set(["Foxy", "Galactic", "Humble", "Iron", "Jazzy", "Kilted", "Lyrical", "Rolling"]);
const rowStatuses = new Set(["listed", "blocked", "none"]);

const isText = (value) => typeof value === "string" && value.length > 0 && value.trim() === value && !/[\r\n\t]/.test(value);
const isTextOrNull = (value) => value === null || isText(value);

export function sourceProblem(url, owner) {
  if (!isText(url)) return "source must be a clean URL";
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return `invalid source URL ${url}`;
  }
  if (parsed.protocol !== "https:") return `source must use https: ${url}`;
  if (parsed.hostname !== "github.com") {
    return MANUFACTURER_SITES.has(parsed.hostname) ? "" : `not a known manufacturer site: ${url}`;
  }
  const match = url.match(permalink);
  if (!match) return `GitHub source must be a file or folder link with a full commit: ${url}`;
  return match[1] === owner ? "" : `source must belong to ${owner}: ${url}`;
}

// A link to #L10-L20 proves nothing if the file is shorter.
export function linkedLinesProblem(url, text) {
  const lines = [...new URL(url).hash.matchAll(/L(\d+)/g)].map((match) => Number(match[1]));
  if (!lines.length) return "";
  if (lines[0] > lines.at(-1)) return "linked lines run backwards";
  const length = text.replace(/\r?\n$/, "").split("\n").length;
  return lines[0] > 0 && lines.at(-1) <= length ? "" : `linked line ${lines.at(-1)} does not exist, the file has ${length}`;
}

// Every address in a version table, once, in reading order.
export function compatibilitySources(entry) {
  const table = entry.compatibility;
  if (!table) return [];
  return [...new Set([
    ...table.rows.flatMap((row) => [...row.drivers.map((v) => v.url), ...row.sdks.map((v) => v.url), ...row.sources]),
    ...table.commands.map((command) => command.source),
    table.guide,
    ...table.functions.map((item) => item.source),
    ...table.notes.flatMap((note) => note.sources),
  ].filter(Boolean))];
}

// Address of a table row on the driver page.
export const rowAnchor = (row) => `robot-${row.robot_software[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "")}`;

// The row for a robot software version that is one of the search words.
export function rowForSearch(entry, words) {
  return entry.compatibility?.rows.find((row) => row.robot_software.some((robot) => words.includes(robot.toLowerCase())));
}

// Versions, packages and error messages, so a search for any of them finds the driver.
export function compatibilityTerms(entry) {
  const table = entry.compatibility;
  if (!table) return [];
  return [...new Set([
    table.vendor,
    ...table.rows.flatMap((row) => [
      ...row.robot_software,
      ...row.drivers.flatMap((driver) => [driver.package, driver.version, driver.ros_distribution, driver.ubuntu]),
      ...row.sdks.flatMap((sdk) => [sdk.name, sdk.version]),
    ]),
    ...table.notes.map((note) => note.message),
  ].filter(Boolean))];
}

export function compatibilityProblems(entry, reviewedAt) {
  const table = entry.compatibility;
  if (table === undefined) return [];
  const problems = [];
  const check = (condition, message) => { if (!condition) problems.push(message); };
  const owner = String(entry.repo).split("/")[0];
  const checkSource = (url, where) => {
    const problem = sourceProblem(url, owner);
    check(!problem, `${where}: ${problem}`);
  };
  const list = (value, where) => {
    check(Array.isArray(value), `${where} must be an array`);
    return Array.isArray(value) ? value : [];
  };

  for (const key of ["vendor", "software_name", "summary"]) check(isText(table?.[key]), `missing clean string ${key}`);
  check(/^\d{4}-\d{2}-\d{2}$/.test(table?.checked_at) && Number.isFinite(Date.parse(table.checked_at)), "checked_at must be YYYY-MM-DD");
  check(!(table?.checked_at > reviewedAt), "checked_at cannot be later than reviewed_at");
  check(list(table?.rows, "rows").length > 0, "rows must not be empty");

  const seen = new Set();
  for (const [index, row] of list(table?.rows, "rows").entries()) {
    const robots = list(row?.robot_software, `rows[${index}].robot_software`);
    const where = `row ${robots.join(", ") || index + 1}`;
    for (const robot of robots) {
      check(isText(robot), `${where}: robot_software must be clean strings`);
      check(!seen.has(robot), `${where}: ${robot} is listed twice`);
      seen.add(robot);
    }
    check(rowStatuses.has(row?.status), `${where}: unknown status ${row?.status}`);
    const drivers = list(row?.drivers, `${where}: drivers`);
    const sdks = list(row?.sdks, `${where}: sdks`);
    const sources = list(row?.sources, `${where}: sources`);
    check(sources.length > 0, `${where}: needs at least one source`);
    for (const url of sources) checkSource(url, where);
    if (row?.status !== "listed") {
      check(drivers.length === 0, `${where}: a ${row?.status} row cannot list a driver`);
      check(isText(row?.note), `${where}: a ${row?.status} row must say why`);
    }
    check(row?.note === "" || isText(row?.note), `${where}: note must be a clean string or empty`);
    for (const driver of drivers) {
      check(isTextOrNull(driver?.package), `${where}: package must be a clean string or null`);
      check(isText(driver?.version), `${where}: driver needs a version, tag or branch`);
      check(driver?.ros_distribution === null || rosDistributions.has(driver?.ros_distribution), `${where}: unknown ROS 2 distribution ${driver?.ros_distribution}`);
      check(driver?.ubuntu === null || /^\d{2}\.04$/.test(driver?.ubuntu), `${where}: ubuntu must look like 24.04 or be null`);
      checkSource(driver?.url, where);
    }
    for (const sdk of sdks) {
      check(isText(sdk?.name) && isTextOrNull(sdk?.version), `${where}: SDK needs a name and a version or null`);
      checkSource(sdk?.url, where);
    }
  }

  for (const [index, item] of list(table?.commands, "commands").entries()) {
    check(isText(item?.label) && isText(item?.command), `commands[${index}] needs a label and a command`);
    if (item?.source !== null) checkSource(item?.source, `commands[${index}]`);
  }
  if (table?.guide !== null) checkSource(table?.guide, "guide");
  for (const [index, item] of list(table?.functions, "functions").entries()) {
    check(isText(item?.name) && isText(item?.robot_software), `functions[${index}] needs a name and a robot software version`);
    checkSource(item?.source, `functions[${index}]`);
  }
  for (const [index, note] of list(table?.notes, "notes").entries()) {
    check(isText(note?.title) && isText(note?.text) && isTextOrNull(note?.message), `notes[${index}] needs a title, a text and a message or null`);
    const sources = list(note?.sources, `notes[${index}].sources`);
    check(sources.length > 0, `notes[${index}] needs at least one source`);
    for (const url of sources) checkSource(url, `notes[${index}]`);
  }
  return problems;
}
