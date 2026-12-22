import { readFileSync, writeFileSync } from "node:fs";

const indexPath = new URL("../data/index.json", import.meta.url);
const readmePath = new URL("../README.md", import.meta.url);
const directory = "https://exokern.github.io/awesome-ros2-robot-drivers/";

function renderEntry(entry) {
  const flags = [];
  if (entry.review_status !== "curated") flags.push(entry.review_status.replaceAll("-", " "));
  if (entry.license === "NOASSERTION") flags.push("check package licenses");
  const caveat = flags.length ? ` **(${flags.join(" · ")})**` : "";
  return `- [${entry.name}](${entry.url}) - ${entry.description}${caveat}`;
}

function renderCategory(category, entries) {
  const title = category.name.replaceAll(" And ", " and ");
  const anchor = category.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `<details>
<summary><a name="${anchor}"></a><strong>${title}</strong> · ${entries.length}</summary>

${entries.map(renderEntry).join("\n")}

[Check hardware and sources](${directory}?category=${category.id}#directory)

</details>`;
}

export function renderReadme(data) {
  const sections = data.categories.map((category) =>
    renderCategory(category, data.entries.filter((entry) => entry.category === category.id)));
  const tables = data.entries.filter((entry) => entry.compatibility && entry.slug !== "fairino")
    .map((entry) => `[${entry.compatibility.vendor}](${directory}drivers/${entry.slug}/)`);
  return `<h1><a href="${directory}"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/readme-dark.png">
  <img alt="Awesome ROS 2 Robot Drivers by EXOKERN" src="site/readme-light.png" width="100%">
</picture></a></h1>

**Which ROS 2 driver fits your robot, and which version of it?** Search ${data.entries.length} drivers for arms, mobile bases, cameras, LiDAR and grippers. Every entry shows its source, license and the date of the last check.

**[Search by model ↗](${directory})** · [JSON](dist/index.json) · [CSV](dist/entries.csv) · [Suggest a driver](https://github.com/Exokern/awesome-ros2-robot-drivers/issues/new?template=suggest-driver.md)

### Versions matter

FAIRINO arms with software 4.0.1 are refused by the current driver. The message appears only in Chinese and asks for 4.0.1.1. [See the full table](${directory}drivers/fairino/)

More version tables: ${tables.join(" · ")}

## Hardware

${sections.join("\n\n")}

## Before Bringup

EXOKERN reviews documentation. Confirm the model, ROS distribution, firmware and package licenses with the maintainer before use. [Selection guide](docs/selection-guide.md)

[Review report · ${data.reviewed_at}](docs/curation-report.md) · [Curation policy](docs/curation-policy.md) · [Local search and checks](docs/maintenance.md) · [Robot Skill Spec](https://github.com/Exokern/robot-skill-spec) · [BIRCH robotics engineer](https://github.com/Exokern/birch)

## Contributing

Edit [data/index.json](data/index.json), run \`npm run generate\`, then \`npm run check\`. [Contribution guide](CONTRIBUTING.md)

[![Awesome](https://awesome.re/badge-flat.svg)](https://github.com/sindresorhus/awesome) · [Checks](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/validate.yml) · [Metadata audit](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/audit.yml) · [Data license · CC0](LICENSE)
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const data = JSON.parse(readFileSync(indexPath, "utf8"));
  writeFileSync(readmePath, renderReadme(data));
  console.log("Generated README.md from data/index.json");
}
