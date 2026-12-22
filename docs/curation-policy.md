# Curation Policy

This repository is a curated engineering index for ROS 2 hardware bringup. It should help a robotics engineer find driver candidates, understand risk, and decide what to verify next.

It is not a complete robotics directory, a vendor catalog, a course list, or a marketing surface.

## Curation Principles

- Keep the scope narrow: real ROS 2 driver, wrapper, bridge, controller, hardware-interface, and platform-stack repositories.
- Prefer evidence over popularity: a famous repository still needs clear ROS 2 hardware relevance.
- Make uncertainty useful: every caveat should tell a user what to verify before hardware work.
- Preserve trust: do not claim hardware testing, compatibility, safety certification, or vendor endorsement without upstream evidence.
- Keep generated output generated: contributors should edit metadata and renderers, not patch derived files by hand.

## Acceptance Rules

Accept an entry only when the upstream repository has:

- A public GitHub repository root URL.
- A clear ROS 2 driver, wrapper, bridge, controller, hardware-interface, or platform-stack role.
- A visible hardware target, or a generic hardware-interface role such as `ros2_control`.
- Evidence from upstream README files, package manifests, releases, documentation, license files, or repository metadata.
- A concise caveat that names the main uncertainty a user still needs to check upstream.

Do not accept entries only because they are popular, vendor-branded, or useful in robotics generally. The repository must help bring up robot hardware, sensors, actuators, controllers, or hardware-interface stacks in ROS 2.

## Category Selection

Choose the narrowest category that describes the hardware bringup role:

- `industrial-manipulators` - robot-arm drivers, controller bridges, and ros2_control integrations.
- `mobile-bases-and-robots` - mobile robot platform stacks and base drivers.
- `cameras-and-rgb-d` - camera, RGB-D, and image pipeline packages.
- `lidar` - 2D and 3D LiDAR drivers and single-point optical range sensors.
- `imu-and-positioning` - IMU, GNSS, inertial, and positioning drivers.
- `grippers-and-end-effectors` - grippers, end effectors, and related actuator interfaces.
- `actuators-and-motor-controllers` - smart-servo, actuator, and motor-controller packages.
- `control-and-hardware-interfaces` - generic ROS 2 control frameworks and hardware-interface packages.

If a repository spans multiple categories, place it where users would look first during hardware selection. Do not duplicate the same repository across categories.

## Status Semantics

Use `source_status` to describe upstream ownership:

- `official` - maintained by the vendor or original hardware owner.
- `community` - maintained by the ROS community, a lab, an integrator, or an independent contributor.
- `vendor-adjacent` - maintained by a partner, integrator, or organization closely tied to the hardware.
- `legacy` - retained for continuity even though upstream status is old or unclear.

Use `review_status` to describe this index's review state:

- `curated` - reviewed against this policy.
- `candidate` - plausible, but evidence is incomplete.
- `needs-review` - useful entry whose metadata or upstream state needs attention.
- `legacy` - retained for historical or still-useful reasons despite weak activity.

## Evidence Standard

Every entry stores structured `evidence` links in `data/index.json`. Evidence must include the repository URL and at least one supporting upstream source such as README, license, documentation, release, or `package.xml`.

Use the smallest useful set of links. A strong entry usually has repository, README, license, and one to three package manifests. Avoid unrelated marketing pages or generic vendor websites unless they directly document driver support.

## Version Tables

A driver can have a version table in its `compatibility` field. It answers one question: which driver release fits the software on the robot.

- Only the manufacturer counts as a source. Forum posts, issues by users and our own guesses do not.
- GitHub sources are links to one commit, so the text behind them cannot change. Manuals on manufacturer sites can change. The check date tells when we read them.
- A value the manufacturer does not state stays empty. The page shows it as Not stated.
- Every table carries its own check date. The freshness gate covers it like `last_checked`.
- A table is not a hardware test. The driver page says so.

## License Evidence

Prefer the SPDX value exposed by GitHub when it exists. If GitHub reports `NOASSERTION`, inspect upstream `LICENSE`, `COPYING`, and `package.xml` files.

Record the repository license or the clearly identified primary package license. Describe other component terms in the entry notes and cite the relevant files. SPDX `OR` means the user can choose a license for the same material. Different packages carrying different licenses do not establish that choice. Use `NOASSERTION` when a single signal would mislead or evidence is incomplete.

## Writing Caveats

Good caveats are specific and useful:

- "Confirm firmware and controller software requirements upstream."
- "Check supported ROS 2 distro, branch, and model coverage before deployment."
- "Framework entry, not a device-specific driver; verify the target hardware integration."

Weak caveats should be rewritten:

- "Works great."
- "Best driver."
- "Supports everything."
- "Should be fine."

## Stale Or Broken Entries

Move an entry toward `needs-review` or `legacy` when:

- The repository becomes archived, disabled, or unreachable.
- The default branch no longer contains clear ROS 2 support.
- The license evidence becomes contradictory or disappears.
- The package targets hardware no longer described by the entry.
- The entry has not been rechecked within the freshness gate.

Do not delete a useful but old entry without replacing it or explaining why it no longer belongs. Stable, slow-moving drivers can stay when the caveat is explicit.

## GitHub Metadata Audit

Run `npm run audit:github` to check that indexed upstream repositories are still reachable, unarchived, not disabled, and aligned with GitHub repository-level license metadata when GitHub exposes it.

Run `npm run audit:freshness` to compare entry dates to today in UTC. A passing network audit does not refresh these dates. Review the hardware, package metadata, branch, maintenance status, license evidence and caveats before changing `last_checked`.

Run `GITHUB_TOKEN="$(gh auth token)" npm run audit:evidence` to check that every structured evidence URL still resolves through GitHub. This catches stale README, license, manifest, branch, and repository links that schema validation cannot prove. It also opens every source of the version tables and checks that the linked lines exist.

Run `npm run audit:github:artifacts` and `npm run audit:evidence:artifacts` when you need auditable snapshots. They write JSON and CSV files under `audit-results/`. The scheduled GitHub Action uploads those files as workflow artifacts instead of committing time-dependent audit output.

## Merge Expectations

Every pull request that changes curation data should:

- Update `data/index.json`.
- Run `npm run generate`.
- Pass `npm run validate`.
- Include upstream evidence links in the PR body.
- Improve or preserve the generated quality gates.

The generated README, curation report, and `dist/` exports should not be edited by hand.

## Review history

On 2026-12-21 we added version tables for FAIRINO, Franka, Universal Robots, Doosan and UFACTORY. Each row was compared with the manufacturer files it links to. FAIRINO's README names no ROS 2 distribution for Ubuntu 24.04, and the Universal Robots files name no driver release for older PolyScope versions. Those values stay empty. The hardware lists of Universal Robots, UFACTORY, Doosan and FAIRINO now name the arm models from the manufacturer files. No hardware test was performed.

On 2026-12-21 we reviewed [FAIRINO’s ROS 2 platform](https://github.com/FAIR-INNOVATION/frcobot_ros2/tree/37a337b2cec40256389a0c342b1a7727d2c7159f). The [hardware manifest](https://github.com/FAIR-INNOVATION/frcobot_ros2/blob/37a337b2cec40256389a0c342b1a7727d2c7159f/fairino_hardware_v4_0_2/package.xml) and [messages](https://github.com/FAIR-INNOVATION/frcobot_ros2/blob/37a337b2cec40256389a0c342b1a7727d2c7159f/fairino_msgs/package.xml) contain license placeholders. The [MoveIt configuration](https://github.com/FAIR-INNOVATION/frcobot_ros2/blob/37a337b2cec40256389a0c342b1a7727d2c7159f/fairino5_v6_moveit2_config/package.xml) lists BSD for that package. The [build](https://github.com/FAIR-INNOVATION/frcobot_ros2/blob/37a337b2cec40256389a0c342b1a7727d2c7159f/fairino_hardware_v4_0_2/CMakeLists.txt) links a bundled SDK binary. Keep the overall license unresolved until applicable terms are available. No hardware test was performed.

On 2026-12-16 we checked four license records. [MotoROS2](https://github.com/Yaskawa-Global/motoros2/blob/main/README.md) identifies Apache-2.0 for the node. [Image Pipeline](https://github.com/ros-perception/image_pipeline/blob/rolling/LICENSE) carries both BSD-3-Clause and Apache-2.0 for different components. Two records retain `NOASSERTION` until upstream clarifies the following points.

- AUBO's [ros_joints_plan manifest](https://github.com/AuboRobot/aubo_ros2_driver/blob/main/ros_joints_plan/package.xml) still lists `TODO`. Recheck when AUBO supplies license terms for that package.
- ROS 2 CANopen's [issue #443](https://github.com/ros-industrial/ros2_canopen/issues/443) tracks conflicting license notices in `canopen_402_driver`. Recheck the manifest, license file and source headers together before restoring curated status.

On 2026-12-14 the review covered hardware targets, upstream maintenance notes, package manifests and license files. The index now distinguishes legacy drivers from current integrations. The official Robotiq project and the standalone ERDI ROS 2 package were added. Ouster, MicroStrain, NMEA and Fixposition now cite ROS 2 manifests. This was a source review without device testing.

## Retired Entries

- 2026-10-04: Removed [DYNAMIXEL Workbench](https://github.com/ROBOTIS-GIT/dynamixel-workbench) from the active index after upstream archived it. The actuator category now includes the vendor's [DYNAMIXEL SDK ROS 2 wrapper](https://github.com/ROBOTIS-GIT/DynamixelSDK/blob/main/ros/dynamixel_sdk/package.xml). This is a lower-level integration option, not a drop-in controller replacement; the existing DYNAMIXEL Hardware Interface entry covers ros2_control integration. Workbench remains available upstream for historical reference.

## Audit cadence

The GitHub metadata workflow runs after relevant changes to main, on relevant pull requests and on Mondays at 12:53 UTC. On pushes, manual runs and scheduled runs it also warns if the last successful scheduled audit was more than eight days ago. This check can report a gap only when a workflow runs. If GitHub disables the schedule during inactivity, re-enable the workflow in Actions.

The freshness, metadata and evidence checks run independently. A repository-level license mismatch must not prevent the remaining sources from being checked. A manifest that only declares catkin is a reason to recheck the selected branch. A successful network check alone provides no evidence of runtime behavior.
