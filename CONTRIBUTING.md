# Contributing

This repository curates ROS 2 driver repositories for real robot, sensor, actuator, controller, and hardware-interface bringup.

The best contribution is not just another link. It is a clearer hardware decision for the next robotics engineer.

## Good Contributions

Helpful contributions usually do one of these:

- Add a missing ROS 2 driver, wrapper, bridge, controller, hardware-interface, or platform stack.
- Correct a stale hardware target, license, branch, distro, firmware, SDK, or controller detail.
- Move an entry to `needs-review` or `legacy` when upstream state changed.
- Improve evidence links so a user can verify the entry faster.
- Add or correct a version table, so a user finds the driver release for the software on the robot.
- Improve tooling, exports, docs, or curation reports without weakening the review standard.

Out of scope:

- Broad robotics courses, papers, newsletters, generic AI demos, or marketing pages.
- Simulation libraries unless they are directly tied to driver bringup.
- Claims that EXOKERN or this list tested hardware unless there is explicit evidence.
- Bulk AI-generated submissions without manual review.

## Suggest A Driver

If you know a driver that is missing but do not want to edit the index, open a [driver suggestion issue](https://github.com/Exokern/awesome-ros2-robot-drivers/issues/new?template=suggest-driver.md).

Useful suggestions include:

- Upstream GitHub repository root URL.
- Target hardware.
- ROS 2 role: driver, wrapper, bridge, hardware interface, controller, or platform stack.
- License evidence.
- Supported distro, branch, release, firmware, SDK, or controller notes.
- One caveat a user should verify before bringup.

## Report A Mistake

Every [driver page](https://exokern.github.io/awesome-ros2-robot-drivers/) has a Report a mistake button. It opens a [form](https://github.com/Exokern/awesome-ros2-robot-drivers/issues/new?template=report-mistake.yml) with the driver, the page and the check date filled in. A link to the manufacturer's file helps most.

## Open A Pull Request

Use Node.js 22 and run `npm ci` from the repository root. The local checks work in both a clone and an extracted GitHub archive. The README linter reads the local file and checks the canonical repository listed in `package.json`.

Edit the canonical metadata:

- `data/index.json`

Then regenerate derived files:

```bash
npm run generate
npm run check
```

Do not edit generated README, curation-report, or `dist/` export output by hand. If generated output is wrong, fix the metadata or the renderer.

Before adding a driver, search for duplicates:

```bash
npm run find -- --q <hardware-or-repo>
npm run find -- --category lidar
npm run find -- --hardware "Universal Robots"
```

Prefer one focused change per pull request: one new driver, one stale-entry update, one license fix, or one documentation/tooling improvement.

## Entry Requirements

Entries should have:

- A public GitHub repository root URL with no trailing slash.
- A unique `slug` in lowercase letters, digits and hyphens. It is the address of the driver page and stays the same once published.
- A clear ROS 2 driver, wrapper, bridge, hardware-interface, controller, or platform-stack role.
- A visible hardware target, or a generic hardware-interface role such as `ros2_control`.
- Recent activity, or a specific reason to keep a stable but slow-moving driver.
- A visible license, `NOASSERTION`, or a direct caveat when licensing is unclear.
- A concise caveat covering branch, distro, firmware, controller, hardware, license, or maintenance uncertainty.
- Structured `evidence` links, including the repository and at least one supporting upstream source such as README, license, documentation, release, or `package.xml`.
- No compatibility, safety, endorsement, or hardware-test claim without upstream evidence.

Use [docs/curation-policy.md](docs/curation-policy.md) for category placement, status fields, stale-entry handling, and merge readiness.

## Version Tables

The optional `compatibility` field says which driver release fits which robot software. The build turns it into the table on the driver page, for example for [FAIRINO](https://exokern.github.io/awesome-ros2-robot-drivers/drivers/fairino/). The [schema](data/schema.json) describes every field.

- Use manufacturer sources only. GitHub links need the full commit and must belong to the owner of the driver repository. Other sites must be on the list in [scripts/compatibility.mjs](scripts/compatibility.mjs).
- Link the lines that prove a row. The table must not say more than its source.
- Use `null` or an empty list for anything the manufacturer does not state. Never guess, and never copy a value from the row above.
- Set `status` to `listed`, `blocked` or `none`. A blocked or missing version needs a note that says why.
- Set `checked_at` to the day you compared every row with its source.

A table repeats what the files say. It is not a test on a robot.

## Status Fields

Use `review_status` carefully:

- `candidate` - plausible entry, but not yet fully reviewed.
- `curated` - reviewed against the entry requirements.
- `legacy` - retained for historical or still-useful reasons despite low activity.
- `needs-review` - known useful, but current metadata or upstream state needs attention.

Use `source_status` to describe upstream ownership:

- `official` - maintained by the vendor or original hardware owner.
- `community` - maintained by the ROS community, a lab, an integrator, or an independent contributor.
- `vendor-adjacent` - maintained by a partner, integrator, or organization closely tied to the hardware.
- `legacy` - retained for continuity even though upstream status is old or unclear.

## Evidence And Caveats

Use upstream README files, package manifests, releases, official documentation, license files, and repository metadata as evidence. The first evidence item should be the repository URL, followed by the most relevant upstream README, license, documentation, release, or `package.xml` links.

Run `npm run audit:freshness` to compare entry dates to today in UTC. A passing network audit does not refresh these dates. Review the hardware, package metadata, branch, maintenance status, license evidence and caveats before changing `last_checked`.

Run `GITHUB_TOKEN="$(gh auth token)" npm run audit:evidence` after adding or changing evidence links. The audit verifies every structured evidence URL and every source in the version tables. It fails on missing files, missing lines, stale branches, or unreachable pages.

For `license`, prefer the SPDX value exposed by GitHub when it exists. If GitHub reports `NOASSERTION`, inspect upstream `LICENSE`, `COPYING`, and `package.xml` files. Record the repository license or the clearly identified primary package license. Describe other component terms in the entry notes and cite the relevant files. SPDX `OR` means the user can choose a license for the same material. Different packages carrying different licenses do not establish that choice. Use `NOASSERTION` when a single signal would mislead or evidence is incomplete.

Good notes are specific:

- "Confirm firmware and controller software requirements upstream."
- "GitHub API did not expose an SPDX license; inspect package-level license files."
- "Framework entry, not a device-specific driver."

Weak notes should be rewritten:

- "Works great."
- "Best driver."
- "Should support all robots."

## Checks

`npm run check` enforces the standard gates:

- Every category needs at least 3 curated entries.
- The index may have at most 5 `NOASSERTION` license follow-ups.
- Every entry must be within 180 days both at the stored snapshot and on the current UTC date.
- Every entry needs repository evidence plus at least one supporting upstream link.
- Local search/package smoke tests must pass.
- The README must stay Awesome-list compliant.

Use [docs/curation-report.md](docs/curation-report.md) to find weak categories, license follow-ups, and aging entries before proposing broad additions.

## Relationship To Robot Skill Spec

For detailed compatibility metadata, use the EXOKERN Robot Skill Spec:

https://github.com/Exokern/robot-skill-spec

This list may link to upstream `robot_skill.yaml` files or curated overlays, but it does not redefine that schema.

The Validate workflow checks the driver overlay template with a pinned commit of the public Robot Skill Spec validator. When the draft changes, review the new schema, update the pin in `.github/workflows/validate.yml` and validate the template with that revision. With a built spec checkout next to this repository, run `node ../robot-skill-spec/dist/cli.js validate templates/robot_skill.yaml`.
