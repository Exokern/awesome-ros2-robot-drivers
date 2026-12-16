# ROS 2 Driver Curation Report

Generated from [data/index.json](../data/index.json). Use this report to see coverage health, license follow-ups, stale-entry risk, and the next useful maintenance work.

It is not an endorsement, compatibility claim, or hardware test report.

- Last reviewed: 2026-12-16
- Entries: 50
- Categories: 8

## Snapshot as of 2026-12-16

Run `npm run audit:freshness` for the current review age. This report uses the stored index date.

- Entries with visible SPDX-like license signal: 48
- Entries needing license follow-up: 2
- Entries older than 180 days since last check: 0
- Categories below 3 curated entries: 0

## Quality Gates

| Gate                              | Threshold                                                        | Current                             | Status |
| --------------------------------- | ---------------------------------------------------------------- | ----------------------------------- | ------ |
| Minimum curated category coverage | >= 3 curated entries per category                                | 0 categories below threshold        | pass   |
| License follow-up budget          | <= 5 NOASSERTION entries                                         | 2 NOASSERTION entries               | pass   |
| Review freshness                  | <= 180 days since last check                                     | 0 stale entries                     | pass   |
| Evidence completeness             | >= 2 evidence links per entry, including repository plus support | 0 entries missing required evidence | pass   |

## Category Coverage

| Category                        | Entries | Curated | Official | Community | License Follow-Up |
| ------------------------------- | ------- | ------- | -------- | --------- | ----------------- |
| Industrial Manipulators         | 10      | 10      | 9        | 1         | 1                 |
| Mobile Bases And Robots         | 8       | 8       | 7        | 1         | 0                 |
| Cameras And RGB-D               | 7       | 7       | 5        | 2         | 0                 |
| LiDAR                           | 10      | 9       | 7        | 3         | 0                 |
| IMU And Positioning             | 4       | 4       | 3        | 1         | 0                 |
| Grippers And End Effectors      | 4       | 3       | 1        | 3         | 0                 |
| Actuators And Motor Controllers | 3       | 3       | 2        | 1         | 0                 |
| Control And Hardware Interfaces | 4       | 3       | 0        | 4         | 1                 |

## Source Mix

| Status    | Entries  |
| --------- | -------- |
| community | 16 (32%) |
| official  | 34 (68%) |

## Review Mix

| Status       | Entries  |
| ------------ | -------- |
| curated      | 47 (94%) |
| legacy       | 2 (4%)   |
| needs review | 1 (2%)   |

## License Mix

| License                     | Entries  |
| --------------------------- | -------- |
| Apache-2.0                  | 22 (44%) |
| BSD-2-Clause                | 1 (2%)   |
| BSD-3-Clause                | 16 (32%) |
| BSD-3-Clause AND Apache-2.0 | 1 (2%)   |
| MIT                         | 8 (16%)  |
| NOASSERTION                 | 2 (4%)   |

## Review Age By Category

| Category                        | Oldest Last-Checked Age |
| ------------------------------- | ----------------------- |
| Industrial Manipulators         | 2 days                  |
| Mobile Bases And Robots         | 2 days                  |
| Cameras And RGB-D               | 2 days                  |
| LiDAR                           | 2 days                  |
| IMU And Positioning             | 2 days                  |
| Grippers And End Effectors      | 2 days                  |
| Actuators And Motor Controllers | 2 days                  |
| Control And Hardware Interfaces | 2 days                  |

## License Follow-Up Queue

- [AUBO ROS 2 Driver](https://github.com/AuboRobot/aubo_ros2_driver) - industrial-manipulators; Check the model submodule and controller profile. The driver and message manifests declare BSD-3-Clause. The ros_joints_plan manifest still says TODO. Confirm its license with AUBO before including that package.
- [ROS 2 CANopen](https://github.com/ros-industrial/ros2_canopen) - control-and-hardware-interfaces; ROS-Industrial describes the stack as under development and unsuitable for production. canopen_core declares Apache-2.0. For canopen_402_driver, the manifest and LICENSE indicate LGPLv3, while cia402_driver.hpp states GPLv3 or later. Check upstream issue #443 before using that package.

## Low-Coverage Categories

No entries currently need this follow-up.

## Aging Review Queue

No entries currently need this follow-up.
