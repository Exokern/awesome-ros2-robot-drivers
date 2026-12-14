# ROS 2 Driver Curation Report

Generated from [data/index.json](../data/index.json). Use this report to see coverage health, license follow-ups, stale-entry risk, and the next useful maintenance work.

It is not an endorsement, compatibility claim, or hardware test report.

- Last reviewed: 2026-12-14
- Entries: 50
- Categories: 8

## Snapshot as of 2026-12-14

Run `npm run audit:freshness` for the current review age. This report uses the stored index date.

- Entries with visible SPDX-like license signal: 46
- Entries needing license follow-up: 4
- Entries older than 180 days since last check: 0
- Categories below 3 curated entries: 0

## Quality Gates

| Gate                              | Threshold                                                        | Current                             | Status |
| --------------------------------- | ---------------------------------------------------------------- | ----------------------------------- | ------ |
| Minimum curated category coverage | >= 3 curated entries per category                                | 0 categories below threshold        | pass   |
| License follow-up budget          | <= 5 NOASSERTION entries                                         | 4 NOASSERTION entries               | pass   |
| Review freshness                  | <= 180 days since last check                                     | 0 stale entries                     | pass   |
| Evidence completeness             | >= 2 evidence links per entry, including repository plus support | 0 entries missing required evidence | pass   |

## Category Coverage

| Category                        | Entries | Curated | Official | Community | License Follow-Up |
| ------------------------------- | ------- | ------- | -------- | --------- | ----------------- |
| Industrial Manipulators         | 10      | 10      | 9        | 1         | 2                 |
| Mobile Bases And Robots         | 8       | 8       | 7        | 1         | 0                 |
| Cameras And RGB-D               | 7       | 7       | 5        | 2         | 1                 |
| LiDAR                           | 10      | 9       | 7        | 3         | 0                 |
| IMU And Positioning             | 4       | 4       | 3        | 1         | 0                 |
| Grippers And End Effectors      | 4       | 3       | 1        | 3         | 0                 |
| Actuators And Motor Controllers | 3       | 3       | 2        | 1         | 0                 |
| Control And Hardware Interfaces | 4       | 4       | 0        | 4         | 1                 |

## Source Mix

| Status    | Entries  |
| --------- | -------- |
| community | 16 (32%) |
| official  | 34 (68%) |

## Review Mix

| Status  | Entries  |
| ------- | -------- |
| curated | 48 (96%) |
| legacy  | 2 (4%)   |

## License Mix

| License      | Entries  |
| ------------ | -------- |
| Apache-2.0   | 21 (42%) |
| BSD-2-Clause | 1 (2%)   |
| BSD-3-Clause | 16 (32%) |
| MIT          | 8 (16%)  |
| NOASSERTION  | 4 (8%)   |

## Review Age By Category

| Category                        | Oldest Last-Checked Age |
| ------------------------------- | ----------------------- |
| Industrial Manipulators         | 0 days                  |
| Mobile Bases And Robots         | 0 days                  |
| Cameras And RGB-D               | 0 days                  |
| LiDAR                           | 0 days                  |
| IMU And Positioning             | 0 days                  |
| Grippers And End Effectors      | 0 days                  |
| Actuators And Motor Controllers | 0 days                  |
| Control And Hardware Interfaces | 0 days                  |

## License Follow-Up Queue

- [MotoROS2](https://github.com/Yaskawa-Global/motoros2) - industrial-manipulators; Check controller generation and MotoPlus requirements. The README identifies Apache-2.0 for MotoROS2 itself. The LICENSES directory covers additional components and documentation.
- [AUBO ROS 2 Driver](https://github.com/AuboRobot/aubo_ros2_driver) - industrial-manipulators; Check the model submodule and controller profile. The three cited driver and message packages declare BSD-3-Clause, while ros_joints_plan has a license placeholder.
- [Image Pipeline](https://github.com/ros-perception/image_pipeline) - cameras-and-rgb-d; These packages process camera data. Check image encodings and calibration inputs. Licensing varies by component, including BSD and Apache-2.0 for tracetools_image_pipeline.
- [ROS 2 CANopen](https://github.com/ros-industrial/ros2_canopen) - control-and-hardware-interfaces; ROS-Industrial describes the stack as still under development and unsuitable for production. Check the selected packages. The core uses Apache-2.0 and canopen_402_driver declares LGPL-v3.

## Low-Coverage Categories

No entries currently need this follow-up.

## Aging Review Queue

No entries currently need this follow-up.
