import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  compatibilityProblems, compatibilitySources, compatibilityTerms, linkedLinesProblem, rowAnchor, rowForSearch, sourceProblem,
} from "./compatibility.mjs";
import { evaluateQualityGates, evidenceProblem } from "./quality-gates.mjs";
import { renderDriverPage, reportUrl } from "./render-driver-pages.mjs";
import { renderReadme } from "./render-readme.mjs";

const data = JSON.parse(readFileSync(new URL("../data/index.json", import.meta.url), "utf8"));

test("FAIRINO distinguishes driver, SDK and MoveIt license evidence", () => {
  const matches = data.entries.filter((e) => e.repo === "FAIR-INNOVATION/frcobot_ros2");
  assert.equal(matches.length, 1);
  const [entry] = matches;
  assert.ok(entry.hardware.some((h) => h.includes("FR5")));
  assert.equal(entry.category, "industrial-manipulators");
  if (entry.license === "NOASSERTION") {
    assert.match(entry.notes, /SDK/);
    assert.match(entry.notes, /TODO/);
    assert.match(entry.notes, /MoveIt/);
    for (const file of ["fairino_hardware_v4_0_2/package.xml", "fairino_msgs/package.xml",
                        "fairino5_v6_moveit2_config/package.xml", "fairino_hardware_v4_0_2/CMakeLists.txt"]) {
      assert.ok(entry.evidence.some((e) => e.url.endsWith("/" + file) && /\/blob\/[a-f0-9]{40}\//.test(e.url)), file);
    }
  }
});

test("a live audit catches expired reviews without changing the snapshot", () => {
  const snapshot = structuredClone(data);
  snapshot.reviewed_at = "2026-06-02";
  for (const entry of snapshot.entries) entry.last_checked = snapshot.reviewed_at;
  const stale = (day) => evaluateQualityGates(snapshot, day).metrics.stale_entry_repos;
  assert.equal(stale("2026-11-29").length, 0);
  assert.equal(stale("2026-11-30").length, snapshot.entries.length);
  assert.equal(stale().length, 0);
});

test("known ROS 1 package paths do not return as ROS 2 evidence", () => {
  const manifestURLs = data.entries.flatMap((entry) => entry.evidence.filter((v) => v.type === "manifest").map((v) => v.url));
  for (const path of [
    "ouster-lidar/ouster-ros/blob/ros2/ouster-ros/package.xml",
    "ros-drivers/nmea_navsat_driver/blob/ros2/package.xml",
    "fixposition/fixposition_driver/blob/main/fixposition_driver_ros2/package.xml",
    ...["driver", "msgs", "description"].map((pkg) =>
      "LORD-MicroStrain/microstrain_inertial/blob/ros2/microstrain_inertial_" + pkg + "/package.xml"),
  ]) assert.ok(manifestURLs.includes("https://github.com/" + path), path);
});

test("retired integrations point users to maintained alternatives", () => {
  const statuses = new Map(data.entries.map((entry) => [entry.repo, entry.review_status]));
  assert.equal(statuses.get("PickNikRobotics/ros2_robotiq_gripper"), "legacy");
  assert.equal(statuses.get("ros-drivers/ros2_ouster_drivers"), "legacy");
  assert.equal(statuses.get("robotiq/robotiq-ros"), "curated");
  assert.equal(statuses.get("ouster-lidar/ouster-ros"), "curated");
});

test("audit catches empty files and catkin-only manifests", () => {
  const check = evidenceProblem;
  assert.ok(check("license", "   "));
  assert.ok(check("manifest", "<package><buildtool_depend>catkin</buildtool_depend></package>"));
  assert.ok(check("manifest", "<package><buildtool_depend>catkin</buildtool_depend><!-- ament_cmake --></package>"));
  assert.equal(check("manifest", "<package><buildtool_depend>ament_cmake_ros</buildtool_depend></package>"), "");
  assert.equal(check("manifest", "<package><buildtool_depend>catkin</buildtool_depend><buildtool_depend>ament_cmake</buildtool_depend></package>"), "");
  assert.equal(check("manifest", "<package><export><build_type>ament_python</build_type></export></package>"), "");
  assert.equal(check("readme", "ROS 1 users need catkin."), "");
});

const entryBySlug = (slug) => data.entries.find((entry) => entry.slug === slug);
const problemsAfter = (change) => {
  const entry = structuredClone(entryBySlug("fairino"));
  change(entry.compatibility, entry);
  return compatibilityProblems(entry, data.reviewed_at);
};

test("the FAIRINO claim in the README matches the version table", () => {
  const row = entryBySlug("fairino").compatibility.rows.find((item) => item.robot_software.includes("4.0.1"));
  assert.equal(row.status, "blocked");
  assert.equal(row.drivers.length, 0);
  assert.match(row.note, /4\.0\.1\.1/);
  const message = entryBySlug("fairino").compatibility.notes.find((note) => note.title.includes("4.0.1")).message;
  assert.match(message, /\p{Script=Han}/u);
  assert.match(message, /4\.0\.1\.1/);
  const readme = renderReadme(data);
  assert.match(readme, /software 4\.0\.1 are refused/);
  assert.ok(readme.includes(`Search ${data.entries.length} drivers`));
});

test("version tables accept only fixed manufacturer sources", () => {
  const commit = "37a337b2cec40256389a0c342b1a7727d2c7159f";
  const allowed = (url) => sourceProblem(url, "FAIR-INNOVATION") === "";
  assert.ok(allowed(`https://github.com/FAIR-INNOVATION/frcobot_ros2/blob/${commit}/README.md#L3`));
  assert.ok(allowed(`https://github.com/FAIR-INNOVATION/frcobot_ros2/tree/${commit}`));
  assert.ok(allowed("https://fairino-doc-en.readthedocs.io/latest/"));
  assert.ok(!allowed("https://github.com/FAIR-INNOVATION/frcobot_ros2/blob/main/README.md"), "branch");
  assert.ok(!allowed("https://github.com/FAIR-INNOVATION/frcobot_ros2/blob/37a337b/README.md"), "short commit");
  assert.ok(!allowed("https://github.com/FAIR-INNOVATION/frcobot_ros2/issues/45"), "issue");
  assert.ok(!allowed(`https://github.com/someone/frcobot_ros2/blob/${commit}/README.md`), "fork");
  assert.ok(!allowed("https://example.com/fairino"), "unknown site");
  assert.ok(!allowed("http://fairino-doc-en.readthedocs.io/latest/"), "http");
  assert.ok(!allowed(" https://fairino-doc-en.readthedocs.io/latest/"), "space");
  for (const entry of data.entries) {
    for (const url of compatibilitySources(entry)) assert.equal(sourceProblem(url, entry.repo.split("/")[0]), "", url);
  }
});

test("version tables never hide a gap", () => {
  assert.deepEqual(problemsAfter(() => {}), []);
  const rejected = {
    "blocked row without a reason": (table) => { table.rows.find((row) => row.status === "blocked").note = ""; },
    "blocked row with a driver": (table) => { table.rows.find((row) => row.status === "blocked").drivers = table.rows[0].drivers; },
    "row without a source": (table) => { table.rows[0].sources = []; },
    "same version twice": (table) => { table.rows[1].robot_software = table.rows[0].robot_software; },
    "empty text instead of null": (table) => { table.rows[0].drivers[0].ubuntu = ""; },
    "unknown distribution": (table) => { table.rows[0].drivers[0].ros_distribution = "Noble"; },
    "check date after the review date": (table) => { table.checked_at = "2999-01-01"; },
    "table without rows": (table) => { table.rows = []; },
    "note without a source": (table) => { table.notes[0].sources = []; },
  };
  for (const [name, change] of Object.entries(rejected)) assert.ok(problemsAfter(change).length > 0, name);
});

test("an old version table counts as a stale review", () => {
  const snapshot = structuredClone(data);
  const entry = snapshot.entries.find((item) => item.slug === "fairino");
  entry.compatibility.checked_at = "2026-01-01";
  assert.deepEqual(evaluateQualityGates(snapshot, "2026-12-21").metrics.stale_entry_repos, [entry.repo]);
});

test("the audit notices links to lines that do not exist", () => {
  const url = "https://github.com/a/b/blob/c/d.txt";
  assert.equal(linkedLinesProblem(url, "one"), "");
  assert.equal(linkedLinesProblem(`${url}#L2-L3`, "one\ntwo\nthree\n"), "");
  assert.ok(linkedLinesProblem(`${url}#L2-L4`, "one\ntwo\nthree\n"));
  assert.ok(linkedLinesProblem(`${url}#L3-L2`, "one\ntwo\nthree\n"));
});

test("search finds a driver by version, tag and error message", () => {
  const terms = compatibilityTerms(entryBySlug("fairino")).join(" ");
  for (const term of ["4.0.1.1", "V3.0.0_RobotV3.9.2", "fairino_hardware_v4_0_2", "Python SDK"]) assert.ok(terms.includes(term), term);
  assert.deepEqual(compatibilityTerms({}), []);
  assert.equal(rowAnchor(rowForSearch(entryBySlug("fairino"), ["fr5", "4.0.1.1"])), "robot-4-0-1-1");
  assert.equal(rowForSearch(entryBySlug("fairino"), ["fr5"]), undefined);
  assert.equal(rowForSearch(entryBySlug("kinova"), ["4.0.1"]), undefined);
});

test("driver pages escape their data and prefill the report form", () => {
  const index = readFileSync(new URL("../site/index.html", import.meta.url), "utf8");
  const entry = structuredClone(entryBySlug("kinova"));
  entry.name = 'Arm <img src=x onerror="alert(1)"> & Co';
  const page = renderDriverPage(entry, data, index);
  assert.ok(!page.includes("<img src=x"));
  assert.ok(page.includes("Arm &lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; Co"));
  const report = new URL(reportUrl(entry));
  assert.equal(report.searchParams.get("driver"), entry.name);
  assert.equal(report.searchParams.get("checked"), entry.last_checked);
  assert.equal(report.searchParams.get("page"), "https://exokern.github.io/awesome-ros2-robot-drivers/drivers/kinova/");
});
