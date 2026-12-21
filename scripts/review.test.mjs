import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluateQualityGates, evidenceProblem } from "./quality-gates.mjs";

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
