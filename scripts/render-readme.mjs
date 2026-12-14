import { readFileSync, writeFileSync } from "node:fs";

const indexPath = new URL("../data/index.json", import.meta.url);
const readmePath = new URL("../README.md", import.meta.url);

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function formatList(items) {
  return items.join(", ");
}

function formatStatus(value) {
  return value.replace(/-/g, " ");
}

function countBy(entries, key) {
  const counts = new Map();
  for (const entry of entries) {
    const value = entry[key] || "unknown";
    counts.set(value, (counts.get(value) || 0) + 1);
  }
  return counts;
}

function markdownTable(headers, rows) {
  const tableRows = [headers, ...rows];
  const widths = headers.map((_, columnIndex) => (
    Math.max(...tableRows.map((row) => String(row[columnIndex] ?? "").length))
  ));
  const formatRow = (row) => `| ${row.map((cell, columnIndex) => String(cell ?? "").padEnd(widths[columnIndex])).join(" | ")} |`;
  const divider = `| ${widths.map((width) => "-".repeat(Math.max(3, width))).join(" | ")} |`;

  return [
    formatRow(headers),
    divider,
    ...rows.map(formatRow),
  ].join("\n");
}

function renderEntry(entry) {
  return [
    `- [${entry.name}](${entry.url}) - ${entry.description}`,
    `  - Hardware: ${formatList(entry.hardware)}.`,
    `  - Check: ${entry.notes}`,
    `  - Metadata: ${formatStatus(entry.source_status)} · ${formatStatus(entry.review_status)} · ${entry.license} · checked ${entry.last_checked}.`,
  ].join("\n");
}

function renderQuickSearch() {
  return [
    "## Quick Search",
    "",
    "Try [UR5e](https://exokern.github.io/awesome-ros2-robot-drivers/?q=UR5e#directory), [FR3](https://exokern.github.io/awesome-ros2-robot-drivers/?q=FR3#directory) or [D455](https://exokern.github.io/awesome-ros2-robot-drivers/?q=D455#directory) in the directory. For local searches, use the following commands.",
    "",
    "```bash",
    "npm run find -- --q realsense",
    "npm run find -- --category lidar",
    "npm run find -- --hardware \"Universal Robots\"",
    "```",
  ].join("\n");
}

function renderProjectHealth(data, entriesByCategory) {
  const sourceCounts = countBy(data.entries, "source_status");
  const reviewCounts = countBy(data.entries, "review_status");
  const licenseFollowUps = data.entries.filter((entry) => entry.license === "NOASSERTION").length;

  const signalRows = [
    ["Curated entries", String(reviewCounts.get("curated") || 0)],
    ["Legacy entries", String(reviewCounts.get("legacy") || 0)],
    ["Hardware categories", String(data.categories.length)],
    ["Official upstream sources", String(sourceCounts.get("official") || 0)],
    ["Community sources", String(sourceCounts.get("community") || 0)],
    ["License follow-ups", String(licenseFollowUps)],
    ["Review freshness gate", "180 days"],
  ];

  const coverageRows = data.categories.map((category) => {
    const entries = entriesByCategory.get(category.id) || [];
    const categorySourceCounts = countBy(entries, "source_status");
    const curatedCount = entries.filter((entry) => entry.review_status === "curated").length;
    const categoryLicenseFollowUps = entries.filter((entry) => entry.license === "NOASSERTION").length;
    return [
      category.name,
      String(entries.length),
      String(curatedCount),
      String(categorySourceCounts.get("official") || 0),
      String(categorySourceCounts.get("community") || 0),
      String(categoryLicenseFollowUps),
    ];
  });

  return [
    "## Project Health",
    "",
    "These metrics are generated from the same metadata as the list. They are here for maintainers and downstream tools, not because users need to read them first.",
    "",
    markdownTable(["Signal", "Current"], signalRows),
    "",
    "### Coverage",
    "",
    markdownTable(["Category", "Entries", "Curated", "Official", "Community", "License Follow-Up"], coverageRows),
  ].join("\n");
}

export function renderReadme(data) {
  const entriesByCategory = new Map(data.categories.map((category) => [category.id, []]));
  for (const entry of data.entries) entriesByCategory.get(entry.category)?.push(entry);

  const categoryLinks = data.categories.map((category) => `[${category.name}](#${slugify(category.name)})`).join(" | ");
  const sections = data.categories.map((category) => {
    const entries = entriesByCategory.get(category.id) || [];
    return [
      `## ${category.name}`,
      "",
      category.description,
      "",
      entries.map(renderEntry).join("\n\n"),
    ].join("\n");
  }).join("\n\n");

  return `# Awesome ROS 2 Robot Drivers [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

[![Validate](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/validate.yml/badge.svg)](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/validate.yml) [![Metadata audit](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/audit.yml/badge.svg)](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/audit.yml) [![CC0](https://img.shields.io/badge/data-CC0--1.0-161b22.svg)](LICENSE)

An evidence-backed directory of ROS 2 drivers for real robot hardware.

Search ${data.entries.length} indexed upstream repositories across ${data.categories.length} hardware categories before buying hardware or planning bringup. Every entry records the target hardware, upstream ownership, license evidence, review date, and the first deployment risk to verify.

**[Search the directory](https://exokern.github.io/awesome-ros2-robot-drivers/)** · [Download JSON](dist/index.json) · [Download CSV](dist/entries.csv) · [Suggest a driver](#suggest-a-driver)

${markdownTable(["Scope", "Current index"], [
    ["Indexed repositories", String(data.entries.length)],
    ["Hardware categories", String(data.categories.length)],
    ["Official upstream sources", String(data.entries.filter((entry) => entry.source_status === "official").length)],
    ["Latest index review", data.reviewed_at],
  ])}

This is a public discovery and decision-support index, not a compatibility guarantee, endorsement, or hardware test report. A listed repository remains subject to its upstream documentation, version support, licensing, and local workcell validation.

${renderQuickSearch()}

## Categories

${categoryLinks}

## How To Read Entries

- Prefer current upstream drivers for new projects. Legacy entries help maintain existing installations.
- Open the cited upstream branch before choosing hardware. Search matches do not establish compatibility.
- Read the license field as a repository or primary package signal. Individual components can have different terms.
- Use \`Hardware\` to check whether the entry matches your device family.
- Use \`Check\` as the first bringup risk to verify upstream.
- Use \`Metadata\` for ownership signal, license signal, and review freshness.

${sections}

## Before Bringup

This list is not a compatibility guarantee, hardware test report, safety certification, or vendor endorsement. Before building around any driver, verify:

- The upstream repository targets your exact robot, sensor, actuator, controller, or interface.
- The branch or release supports your ROS 2 distribution.
- Firmware, controller options, networking, fieldbus, SDK, and safety requirements are documented upstream.
- The license is visible and acceptable for your use case.
- The project is active enough for your risk profile, or stable enough that low activity is reasonable.

Use [docs/selection-guide.md](docs/selection-guide.md) for a more detailed selection workflow.

## Suggest A Driver

Good suggestions are narrow, evidence-backed, and tied to ROS 2 hardware bringup. Use the [suggest-driver issue template](https://github.com/Exokern/awesome-ros2-robot-drivers/issues/new?template=suggest-driver.md) for quick proposals.

## Curation Rules

Main-list entries must have:

- A public GitHub repository root URL.
- A clear ROS 2 driver, wrapper, bridge, hardware-interface, or controller role.
- A visible hardware target or generic hardware-interface role.
- Recent activity, or a specific reason to keep a stable but slow-moving driver.
- A visible license, \`NOASSERTION\`, or a clear upstream licensing caveat.
- Package-level license evidence when GitHub does not expose a repository SPDX value.
- Structured \`evidence\` links in \`data/index.json\`, including the repository and at least one supporting upstream source.
- No claim that EXOKERN or this list has tested the driver on hardware.

Entries that are ROS 1 only, archived, experimental, or unclear should be labeled with a caveat instead of being presented as production-ready.

Use [docs/curation-policy.md](docs/curation-policy.md) for acceptance rules, category selection, status semantics, license evidence, stale-entry handling, and merge expectations.

${renderProjectHealth(data, entriesByCategory)}

## Data And Maintenance

The canonical metadata lives in [data/index.json](data/index.json) and is documented by [data/schema.json](data/schema.json). The README, curation report, and export files are generated from that file so contributors only maintain one source of truth.

Use Node.js 22 in a clone or an extracted GitHub archive. Run the local checks from the repository root.

\`\`\`bash
npm ci
npm run check
\`\`\`

After editing the index, run \`npm run generate\` before repeating the checks. The following commands run individual tasks.

\`\`\`bash
npm run generate
npm run validate
npm run smoke
npm run lint:awesome
npm run find -- --q lidar
npm run audit:freshness
npm run audit:github
npm run audit:evidence
npm run audit:github:artifacts
npm run audit:evidence:artifacts
npm run site:check
\`\`\`

\`npm run validate\` checks schema version, category coverage, duplicate repositories, GitHub root URLs, clean metadata fields, README drift, curation-report drift, and export drift. \`npm run smoke\` checks package exports, search output, JSON query output, and the hardware lookup map. \`npm run lint:awesome\` checks README conformance with Awesome-list rules. \`npm run site:check\` builds and verifies the GitHub Pages directory. \`npm run export\` refreshes only the machine-readable \`dist/\` outputs. \`npm run find\` queries the canonical index locally by text, category, hardware, source status, review status, and license. \`npm run audit:github\` checks that upstream repositories are still reachable, unarchived, and aligned with indexed license metadata. \`npm run audit:evidence\` checks that every structured evidence link resolves through GitHub. The \`:artifacts\` audit variants also write JSON and CSV snapshots under \`audit-results/\`.

## Maintenance Model

The source of truth is \`data/index.json\`. The README, curation report, and \`dist/\` exports are generated from that metadata.

The weekly audit checks current review age, repository metadata and evidence links. It flags empty source files and catkin-only manifests. Each link still needs a review of what it actually supports. Run \`npm run audit:freshness\` to check today's UTC date locally.

The generated report describes a dated snapshot. A successful link check never updates an entry’s review date.

## Quality Gates

\`npm run validate\` fails if any standard gate falls out of range:

- Every category must have at least 3 curated entries.
- The index may have at most 5 \`NOASSERTION\` license follow-ups.
- Every entry must have been checked within 180 days of \`reviewed_at\`.
- Every entry must include repository evidence plus at least one supporting upstream link.

## Curation Report

The generated [curation report](docs/curation-report.md) summarizes category coverage, source mix, review status, license follow-up work, and aging review queues. Use it to decide where the next curated entries or metadata fixes should go.

## Machine-Readable Exports

Generated exports live in \`dist/\`:

\`dist/index.json\` is the generated copy of the canonical index for consumers that should not read source files directly.

\`dist/categories.json\` contains category metadata with entry counts and license follow-up counts.

\`dist/summary.json\` contains aggregate counts, quality gates, evidence metrics, license follow-up repositories, and low-coverage categories.

\`dist/entries.csv\` is the spreadsheet-friendly entry table with evidence links.

\`dist/search-index.json\` contains compact search records for client-side search, registry overlays, and downstream tooling.

\`dist/hardware-map.json\` is the hardware-target lookup map for finding all indexed entries tied to a robot, sensor, actuator, controller, or interface.

## Local Search

Use \`npm run find -- --q realsense\`, \`npm run find -- --category lidar\`, or \`npm run find -- --hardware "Universal Robots"\` to query the index before choosing hardware or adding duplicate entries. Add \`--json\` for scripts and downstream tools.

## Related EXOKERN Spec

The [EXOKERN Robot Skill Spec](https://github.com/Exokern/robot-skill-spec) defines review metadata for task, compatibility, interfaces, evidence, and operating limits. The two public projects are complementary; neither executes robot software. This awesome list should not duplicate that schema. If an upstream project ships a \`robot_skill.yaml\`, link it in the entry metadata or pull request evidence; if not, use [templates/robot_skill.yaml](templates/robot_skill.yaml) as a starting point for a future overlay.

## Contributing

See \`CONTRIBUTING.md\` and \`docs/curation-policy.md\`. Pull requests should update \`data/index.json\`, run \`npm run generate\`, and pass \`npm run validate\`.
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const data = JSON.parse(readFileSync(indexPath, "utf8"));
  writeFileSync(readmePath, renderReadme(data));
  console.log("Generated README.md from data/index.json");
}
