# Local search and maintenance

Use Node.js 22 in a clone or an extracted GitHub archive. Start in the repository root.

```bash
npm ci
npm run find -- --q realsense
npm run find -- --hardware "Universal Robots" --json
npm run find -- --category lidar
```

## Editing the index

Update [data/index.json](../data/index.json) according to the [schema](../data/schema.json) and [curation policy](curation-policy.md). Keep branch, package and license caveats in the source entry. The README shows the short description. The [directory](https://exokern.github.io/awesome-ros2-robot-drivers/) shows the full record.

Every entry gets its own page at `/drivers/<slug>/`. An entry with a `compatibility` field gets a version table there. The rules for it are in [CONTRIBUTING.md](../CONTRIBUTING.md#version-tables) and are enforced by [compatibility.mjs](../scripts/compatibility.mjs).

```bash
npm run generate
npm run check
```

Generation updates the README, [curation report](curation-report.md) and [exports](../dist/). It preserves the review dates supplied by the reviewer. The README layout lives in [render-readme.mjs](../scripts/render-readme.mjs), the driver pages in [render-driver-pages.mjs](../scripts/render-driver-pages.mjs).

## Checks

| Command | Scope |
| --- | --- |
| `npm run validate` | Source data, version tables, duplicate repositories, [quality thresholds](../scripts/quality-gates.mjs) and generated files |
| `npm test` | Regression cases for the review tools |
| `npm run audit:freshness` | Review age against the current UTC date |
| `npm run smoke` | Package exports, queries and hardware lookup |
| `npm run lint:awesome` | Local README conformance |
| `npm run site:check` | Pages build, driver pages, links inside the site, sitemap and index data |
| `npm run audit:github` | Live repository metadata, archive state and licensing signals |
| `npm run audit:evidence` | Reachability of sources and version table links, missing lines, empty files and catkin-only manifests |

The [weekly audit](../.github/workflows/audit.yml) also runs the live checks. Use `npm run audit:github:artifacts` and `npm run audit:evidence:artifacts` for JSON and CSV snapshots in `audit-results/`. A working link still needs a human review of what it supports.

### README linter dependency

`awesome-lint@2.3.0` uses `rmfr` only to remove a temporary clone by its directory path. The scoped npm override supplies the compatible single-path function from `@zkochan/rimraf@3.0.2`, which uses Node's built-in `fs.rm` and drops the old `glob` dependency. Recheck the cleanup call and run `npm ci`, `npm audit` and `npm run lint:awesome` when upgrading the linter.

## Exports

- [Index](../dist/index.json) contains the entries, evidence links and version tables.
- [CSV](../dist/entries.csv) contains the entries, evidence links and the address of each driver page.
- [Category counts](../dist/categories.json) and [summary](../dist/summary.json) capture coverage and license follow-ups.
- [Search records](../dist/search-index.json) and [hardware map](../dist/hardware-map.json) support lookups.

Use `npm run export` to refresh only these exports. A [manifest template](../templates/robot_skill.yaml) is available for contributors documenting a driver with the [Robot Skill Spec](https://github.com/Exokern/robot-skill-spec).
