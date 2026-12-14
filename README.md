# Awesome ROS 2 Robot Drivers [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

[![Validate](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/validate.yml/badge.svg)](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/validate.yml) [![Metadata audit](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/audit.yml/badge.svg)](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/audit.yml) [![CC0](https://img.shields.io/badge/data-CC0--1.0-161b22.svg)](LICENSE)

An evidence-backed directory of ROS 2 drivers for real robot hardware.

Search 50 indexed upstream repositories across 8 hardware categories before buying hardware or planning bringup. Every entry records the target hardware, upstream ownership, license evidence, review date, and the first deployment risk to verify.

**[Search the directory](https://exokern.github.io/awesome-ros2-robot-drivers/)** · [Download JSON](dist/index.json) · [Download CSV](dist/entries.csv) · [Suggest a driver](#suggest-a-driver)

| Scope                     | Current index |
| ------------------------- | ------------- |
| Indexed repositories      | 50            |
| Hardware categories       | 8             |
| Official upstream sources | 34            |
| Latest index review       | 2026-12-14    |

This is a public discovery and decision-support index, not a compatibility guarantee, endorsement, or hardware test report. A listed repository remains subject to its upstream documentation, version support, licensing, and local workcell validation.

## Quick Search

Try [UR5e](https://exokern.github.io/awesome-ros2-robot-drivers/?q=UR5e#directory), [FR3](https://exokern.github.io/awesome-ros2-robot-drivers/?q=FR3#directory) or [D455](https://exokern.github.io/awesome-ros2-robot-drivers/?q=D455#directory) in the directory. For local searches, use the following commands.

```bash
npm run find -- --q realsense
npm run find -- --category lidar
npm run find -- --hardware "Universal Robots"
```

## Categories

[Industrial Manipulators](#industrial-manipulators) | [Mobile Bases And Robots](#mobile-bases-and-robots) | [Cameras And RGB-D](#cameras-and-rgb-d) | [LiDAR](#lidar) | [IMU And Positioning](#imu-and-positioning) | [Grippers And End Effectors](#grippers-and-end-effectors) | [Actuators And Motor Controllers](#actuators-and-motor-controllers) | [Control And Hardware Interfaces](#control-and-hardware-interfaces)

## How To Read Entries

- Prefer current upstream drivers for new projects. Legacy entries help maintain existing installations.
- Open the cited upstream branch before choosing hardware. Search matches do not establish compatibility.
- Read the license field as a repository or primary package signal. Individual components can have different terms.
- Use `Hardware` to check whether the entry matches your device family.
- Use `Check` as the first bringup risk to verify upstream.
- Use `Metadata` for ownership signal, license signal, and review freshness.

## Industrial Manipulators

Robot-arm drivers, controller bridges, and ros2_control integrations for industrial and collaborative manipulators.

- [Universal Robots ROS 2 Driver](https://github.com/UniversalRobots/Universal_Robots_ROS2_Driver) - Official Universal Robots driver for CB3, PolyScope 5 and PolyScope X controllers.
  - Hardware: Universal Robots CB3, Universal Robots e-Series, UR5e, UR10e, Universal Robots PolyScope X.
  - Check: Match the controller generation and PolyScope version to the selected ROS 2 branch. Check the robot-side prerequisites for that configuration.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [Franka ROS 2](https://github.com/frankarobotics/franka_ros2) - ROS 2 integration packages for Franka research robots.
  - Hardware: Franka research robots, Franka Research 3 (FR3).
  - Check: The cited Jazzy configuration includes FR3. Match the robot generation, system version and libfranka release before choosing a branch.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [FANUC ROS 2 Driver](https://github.com/FANUC-CORPORATION/fanuc_driver) - FANUC ros2_control streaming driver for real and virtual robots.
  - Hardware: FANUC robots.
  - Check: The main branch targets Jazzy. Use the separate humble branch for Humble and check controller options for the exact arm.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [Kinova ROS 2 Kortex](https://github.com/Kinovarobotics/ros2_kortex) - ROS 2 driver packages for Kinova Gen3 arms using the Kortex API.
  - Hardware: Kinova Gen3.
  - Check: Match ROS 2 and Kortex firmware versions. Check the distro branch if the application depends on Gazebo Classic, which was removed from main.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [xArm ROS 2](https://github.com/xArm-Developer/xarm_ros2) - ROS 2 packages for UFACTORY xArm robot arms.
  - Hardware: UFACTORY xArm.
  - Check: Check the UFACTORY model and firmware against the selected branch. The mbot_demo manifest still has a license placeholder.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [Doosan Robot 2](https://github.com/DoosanRobotics/doosan-robot2) - ROS 2 packages for Doosan robot arms.
  - Hardware: Doosan robots.
  - Check: Jazzy uses Apache-2.0. The Humble root license is BSD-3-Clause, but its dsr_controller2 package declares Apache 2.0. Check the selected package and branch.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [MotoROS2](https://github.com/Yaskawa-Global/motoros2) - ROS 2 node for MotoPlus-compatible Yaskawa Motoman robot controllers.
  - Hardware: Yaskawa Motoman controllers.
  - Check: Check controller generation and MotoPlus requirements. The README identifies Apache-2.0 for MotoROS2 itself. The LICENSES directory covers additional components and documentation.
  - Metadata: official · curated · NOASSERTION · checked 2026-12-14.

- [KUKA RSI Driver](https://github.com/fzi-forschungszentrum-informatik/kuka_rsi_driver) - ros2_control driver for KUKA arms using the Robot Sensor Interface.
  - Hardware: KUKA industrial arms.
  - Check: FZI describes this driver as experimental and reports limited robot coverage. Check the tested models and availability of the KUKA RSI option.
  - Metadata: community · curated · BSD-3-Clause · checked 2026-12-14.

- [TM ROS 2](https://github.com/TechmanRobotInc/tmr_ros2) - Techman ROS 2 driver and vision integration for TMflow.
  - Hardware: Techman TM robots.
  - Check: This Humble branch covers TMflow with TM robots. For TMflow 2 and S-Series, consult the separate tm2_ros2 project and its support matrix.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [AUBO ROS 2 Driver](https://github.com/AuboRobot/aubo_ros2_driver) - ROS 2 driver repository for AUBO robot arms.
  - Hardware: AUBO robot arms.
  - Check: Check the model submodule and controller profile. The three cited driver and message packages declare BSD-3-Clause, while ros_joints_plan has a license placeholder.
  - Metadata: official · curated · NOASSERTION · checked 2026-12-14.

## Mobile Bases And Robots

Drivers and platform package stacks for mobile robots and base platforms.

- [TurtleBot3](https://github.com/ROBOTIS-GIT/turtlebot3) - ROS packages for TurtleBot3 mobile robots, including ROS 2 branches and platform bringup.
  - Hardware: TurtleBot3.
  - Check: Match the TurtleBot3 model, OpenCR firmware and installed LiDAR to the packages for your ROS 2 distribution.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [Clearpath Common](https://github.com/clearpathrobotics/clearpath_common) - Shared ROS 2 packages used across Clearpath robot platforms.
  - Hardware: Clearpath robot platforms.
  - Check: Map the generated platform configuration to the robot. The repository uses BSD-3-Clause, while clearpath_bms_broadcaster declares Apache 2.0.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [Clearpath Robot](https://github.com/clearpathrobotics/clearpath_robot) - ROS 2 platform stack for Clearpath robots, paired with Clearpath configuration and common packages.
  - Hardware: Clearpath robot platforms.
  - Check: Check which motor driver the platform configuration selects. Clearpath distinguishes current Lynx hardware from the legacy Puma driver.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [TurtleBot 4 Robot](https://github.com/turtlebot/turtlebot4_robot) - ROS 2 robot packages for TurtleBot 4 platform bringup.
  - Hardware: TurtleBot 4.
  - Check: Match the TurtleBot 4 robot image and Create 3 firmware to the ROS 2 release. This entry covers the robot-side packages.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [LinoRobot 2](https://github.com/linorobot/linorobot2) - ROS 2 platform packages for custom 2WD, 4WD, and mecanum mobile robots.
  - Hardware: 2WD mobile robots, 4WD mobile robots, Mecanum mobile robots.
  - Check: Check wheel geometry and sensor positions against the provided robot model. Select the branch for the target ROS 2 distribution.
  - Metadata: community · curated · Apache-2.0 · checked 2026-12-14.

- [ROSbot ROS](https://github.com/husarion/rosbot_ros) - ROS packages for Husarion ROSbot mobile robots.
  - Hardware: Husarion ROSbot XL, Husarion ROSbot 3, Husarion ROSbot 2.
  - Check: On Jazzy, Husarion switched the MCU link to MAVLink with firmware v2.2.0-jazzy. Older micro-ROS configurations require a matching release.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [Scout ROS 2](https://github.com/agilexrobotics/scout_ros2) - ROS 2 support package for AgileX Scout UGV platforms.
  - Hardware: AgileX Scout.
  - Check: Check the CAN connection and Scout protocol generation. The repository uses Apache-2.0, while the three linked ROS packages declare BSD.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [Hunter ROS 2](https://github.com/agilexrobotics/hunter_ros2) - ROS 2 support package for AgileX Hunter UGV platforms.
  - Hardware: AgileX Hunter.
  - Check: Match the Hunter variant and ugv_sdk version. The repository uses Apache-2.0, while both linked ROS packages declare BSD.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

## Cameras And RGB-D

Camera, RGB-D, and image pipeline packages used for perception bringup.

- [RealSense ROS](https://github.com/realsenseai/realsense-ros) - ROS 2 wrapper for RealSense cameras.
  - Hardware: RealSense cameras, RealSense D435, RealSense D455.
  - Check: Check the camera firmware, librealsense version and stream profiles. D435 and D455 have different calibration and sensing characteristics.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [ZED ROS 2 Wrapper](https://github.com/stereolabs/zed-ros2-wrapper) - ROS 2 wrapper for Stereolabs ZED cameras and the ZED SDK.
  - Hardware: Stereolabs ZED cameras.
  - Check: Check the ZED SDK and CUDA requirements for your camera and host. The zed_msgs interfaces are a separate dependency.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [DepthAI ROS](https://github.com/luxonis/depthai-ros) - Official ROS driver packages for Luxonis DepthAI and OAK sensors.
  - Hardware: Luxonis DepthAI sensors, Luxonis OAK cameras.
  - Check: Choose a release for the target OAK device and DepthAI generation. Check the upstream telemetry settings before use on a restricted network.
  - Metadata: official · curated · MIT · checked 2026-12-14.

- [Zivid ROS](https://github.com/zivid/zivid-ros) - Official ROS driver for Zivid 3D cameras.
  - Hardware: Zivid 3D cameras.
  - Check: Check the Zivid SDK and operating system requirements alongside the supported camera model and ROS 2 distribution.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [Orbbec SDK ROS 2](https://github.com/orbbec/OrbbecSDK_ROS2) - ROS 2 wrapper for Orbbec depth cameras using the Orbbec SDK.
  - Hardware: Orbbec depth cameras.
  - Check: Use v2-main as the starting point for current devices. Orbbec directs legacy OpenNI devices to main instead.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [USB Cam](https://github.com/ros-drivers/usb_cam) - ROS driver for Video4Linux USB cameras.
  - Hardware: V4L2 USB cameras.
  - Check: Check which V4L2 formats, resolutions and frame rates the camera actually exposes on the target Linux host.
  - Metadata: community · curated · BSD-3-Clause · checked 2026-12-14.

- [Image Pipeline](https://github.com/ros-perception/image_pipeline) - ROS 2 pipeline for calibration and image processing downstream of camera drivers.
  - Hardware: camera pipelines.
  - Check: These packages process camera data. Check image encodings and calibration inputs. Licensing varies by component, including BSD and Apache-2.0 for tracetools_image_pipeline.
  - Metadata: community · curated · NOASSERTION · checked 2026-12-14.

## LiDAR

Optical range sensors, including 2D and 3D LiDAR and single-point rangefinders.

- [Velodyne](https://github.com/ros-drivers/velodyne) - ROS support for Velodyne 3D LiDARs.
  - Hardware: Velodyne 3D LiDAR.
  - Check: Check the model-specific calibration and packet format against the selected ROS 2 release tag.
  - Metadata: community · curated · BSD-3-Clause · checked 2026-12-14.

- [Hokuyo URG Node](https://github.com/ros-drivers/urg_node) - ROS wrapper for the Hokuyo urg_c library and Hokuyo URG LiDAR devices.
  - Hardware: Hokuyo URG LiDAR.
  - Check: The ros2-devel branch points Humble and Jazzy users to the jazzy branch. Check the urg_c dependency and the laser frame for your sensor.
  - Metadata: community · curated · BSD-3-Clause · checked 2026-12-14.

- [YDLIDAR ROS 2 Driver](https://github.com/YDLIDAR/ydlidar_ros2_driver) - ROS 2 driver package for YDLIDAR 2D LiDAR sensors.
  - Hardware: YDLIDAR 2D LiDAR sensors.
  - Check: The package manifest declares MIT. The upstream LICENSE.txt file was empty at review. Check the required YDLidar SDK version and the sensor model.
  - Metadata: official · curated · MIT · checked 2026-12-14.

- [SICK Scan XD](https://github.com/SICKAG/sick_scan_xd) - Driver for a broad range of SICK LiDAR and radar devices with ROS support.
  - Hardware: SICK LiDAR sensors, SICK radar devices.
  - Check: SICK ended maintenance after v3.9 for several product lines, including TiM5xx and LMS1xx. Check the full device list before selecting a sensor.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [SLLIDAR ROS 2](https://github.com/Slamtec/sllidar_ros2) - ROS 2 driver repository for Slamtec SLLIDAR/RPLIDAR sensors.
  - Hardware: Slamtec SLLIDAR, Slamtec RPLIDAR.
  - Check: Choose the launch file for the exact model and confirm whether the sensor requires a serial or network interface.
  - Metadata: official · curated · BSD-2-Clause · checked 2026-12-14.

- [Livox ROS Driver 2](https://github.com/Livox-SDK/livox_ros_driver2) - ROS and ROS 2 driver repository for Livox LiDAR devices.
  - Hardware: Livox LiDAR sensors.
  - Check: Livox limits its recommendation to testing and debugging and advises against use in mass production. Check the matching SDK and device model.
  - Metadata: official · curated · MIT · checked 2026-12-14.

- [Ouster ROS](https://github.com/ouster-lidar/ouster-ros) - Official ROS drivers for Ouster OS and OSDome sensors.
  - Hardware: Ouster OS0, Ouster OS1, Ouster OS2, Ouster OSDome.
  - Check: Use the ros2 branch for current ROS 2 packages. The root license assigns BSD-3-Clause to the main code and BSL-1.0 to optional-lite. Check sensor firmware.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [RoboSense LiDAR SDK](https://github.com/RoboSense-LiDAR/rslidar_sdk) - SDK repository for RoboSense LiDAR devices with ROS and ROS 2 support.
  - Hardware: RoboSense LiDAR sensors.
  - Check: The manifest selects dependencies by ROS version. Check the ROS 2 message package, device model and packet source before choosing a build.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [ROS 2 Ouster Drivers](https://github.com/ros-drivers/ros2_ouster_drivers) - Legacy community driver for Ouster OS-series LiDAR sensors.
  - Hardware: Ouster OS-series LiDAR.
  - Check: The maintainers describe this as a legacy driver for firmware 2.2–2.4 and recommend the official ouster-lidar/ouster-ros project for new applications.
  - Metadata: community · legacy · Apache-2.0 · checked 2026-12-14.

- [ERDI ROS 2 Rangefinder](https://github.com/ErdiTech/erdi_lrf_driver) - Standalone ROS 2 package publishing single-point measurements as sensor_msgs/msg/Range.
  - Hardware: ERDI rangefinder modules.
  - Check: The standalone package supersedes erdi_lrf_ros2. Upstream CI passed on Humble and Jazzy using simulated serial input. EXOKERN has not verified physical hardware.
  - Metadata: official · curated · MIT · checked 2026-12-14.

## IMU And Positioning

IMU, GNSS, inertial, and positioning sensor drivers used in robot state estimation.

- [MicroStrain Inertial](https://github.com/LORD-MicroStrain/microstrain_inertial) - ROS driver for MicroStrain inertial and positioning products.
  - Hardware: MicroStrain inertial sensors, MicroStrain GQ7.
  - Check: Use the ros2 branch. The driver and message packages use MIT, while the RQT plugin has its own BSD license. Check the device model and required ports.
  - Metadata: official · curated · MIT · checked 2026-12-14.

- [NMEA NavSat Driver](https://github.com/ros-drivers/nmea_navsat_driver) - ROS driver for NMEA GPS and GNSS devices that output satellite navigation data.
  - Hardware: NMEA GPS receivers, NMEA GNSS receivers.
  - Check: Choose the ros2 branch for the ament_python package and check the receiver sentences. BSD-3-Clause is the repository signal on master. The ROS 2 manifest declares BSD.
  - Metadata: community · curated · BSD-3-Clause · checked 2026-12-14.

- [SBG ROS 2 Driver](https://github.com/SBG-Systems/sbg_ros2_driver) - ROS 2 driver for SBG Systems IMU, AHRS, and INS products.
  - Hardware: SBG Systems Ellipse, SBG Systems Quanta, SBG Systems IMU/AHRS/INS units.
  - Check: Available configuration options vary by SBG product. Confirm which outputs and transport the selected sensor supports.
  - Metadata: official · curated · MIT · checked 2026-12-14.

- [Fixposition Driver](https://github.com/fixposition/fixposition_driver) - ROS driver for Fixposition Vision-RTK visual inertial GNSS positioning sensors with ROS 2 support.
  - Hardware: Fixposition Vision-RTK 2.
  - Check: Use fixposition_driver_ros2 for Vision-RTK 2 on Linux. The same repository also contains a separate ROS 1 node.
  - Metadata: official · curated · MIT · checked 2026-12-14.

## Grippers And End Effectors

Drivers for grippers, end effectors, and related actuator interfaces.

- [Robotiq ROS 2 Grippers](https://github.com/robotiq/robotiq-ros) - Official ros2_control integration for Robotiq adaptive grippers.
  - Hardware: Robotiq 2F-85, Robotiq 2F-140, Robotiq Hand-E, Robotiq Hand-E C10.
  - Check: The gripper action type differs between Humble and Jazzy or Lyrical. Check the upstream migration guide when replacing the PickNik packages.
  - Metadata: official · curated · BSD-3-Clause · checked 2026-12-14.

- [PickNik Robotiq Gripper](https://github.com/PickNikRobotics/ros2_robotiq_gripper) - Legacy community integration for Robotiq grippers.
  - Hardware: Robotiq grippers.
  - Check: PickNik has stopped maintaining this driver. Check the migration guide in robotiq/robotiq-ros before moving an existing installation.
  - Metadata: community · legacy · BSD-3-Clause · checked 2026-12-14.

- [Robotiq Hand-E Driver](https://github.com/AGH-CEAI/robotiq_hande_driver) - ROS 2 driver for the Robotiq Hand-E gripper.
  - Hardware: Robotiq Hand-E.
  - Check: Check the Hand-E serial connection and the separate description package. The upstream example targets Humble with a Universal Robots e-Series arm.
  - Metadata: community · curated · Apache-2.0 · checked 2026-12-14.

- [DH AG95 Gripper ROS 2](https://github.com/ian-chuang/dh_ag95_gripper_ros2) - ROS 2 driver for the DH Robotics AG95 gripper.
  - Hardware: DH Robotics AG95.
  - Check: The repository license is MIT, while both linked ROS packages declare Apache-2.0. Check package terms and hardware revision before reuse.
  - Metadata: community · curated · MIT · checked 2026-12-14.

## Actuators And Motor Controllers

Actuator SDKs, smart-servo interfaces, and motor-controller packages used in ROS 2 hardware bringup.

- [DYNAMIXEL Hardware Interface](https://github.com/ROBOTIS-GIT/dynamixel_hardware_interface) - ROS 2 hardware interface for controlling ROBOTIS DYNAMIXEL motors through ros2_control.
  - Hardware: ROBOTIS DYNAMIXEL smart servos.
  - Check: Check actuator control tables and transport for the exact DYNAMIXEL series. This interface is designed for ros2_control.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [DYNAMIXEL SDK](https://github.com/ROBOTIS-GIT/DynamixelSDK) - ROS 2 wrapper for ROBOTIS DYNAMIXEL SDK packet communication and actuator control.
  - Hardware: ROBOTIS DYNAMIXEL smart servos.
  - Check: The SDK exposes packet communication. For ros2_control integration check dynamixel_hardware_interface. Confirm your actuator protocol and transport.
  - Metadata: official · curated · Apache-2.0 · checked 2026-12-14.

- [ODrive ros2_control](https://github.com/Factor-Robotics/odrive_ros2_control) - ros2_control hardware interface for ODrive motor controllers.
  - Hardware: ODrive motor controllers.
  - Check: The upstream branch matrix pairs ROS distributions with specific firmware versions, including v0.5.1 and v0.5.3. Verify the exact pair.
  - Metadata: community · curated · Apache-2.0 · checked 2026-12-14.

## Control And Hardware Interfaces

Core ROS 2 control frameworks, controllers, and generic hardware-interface packages.

- [ros2_control](https://github.com/ros-controls/ros2_control) - Generic framework for ROS 2 controllers and hardware interfaces.
  - Hardware: generic hardware interfaces.
  - Check: Select a hardware plugin and framework release compatible with your ROS distribution. The controller_manager_msgs manifest declares BSD alongside the Apache-2.0 repository license.
  - Metadata: community · curated · Apache-2.0 · checked 2026-12-14.

- [ros2_controllers](https://github.com/ros-controls/ros2_controllers) - Generic controller packages that accompany ros2_control.
  - Hardware: generic ROS 2 controllers.
  - Check: Match the controller to the command and state interfaces exported by the hardware plugin and to the installed ros2_control release.
  - Metadata: community · curated · Apache-2.0 · checked 2026-12-14.

- [gz_ros2_control](https://github.com/ros-controls/gz_ros2_control) - Gazebo integration layer that exposes simulated hardware to ros2_control.
  - Hardware: Gazebo simulated hardware interfaces.
  - Check: This is a simulation bridge. Confirm the ROS and Gazebo pairing, such as Jazzy with Harmonic. Physical bringup needs a separate hardware interface.
  - Metadata: community · curated · Apache-2.0 · checked 2026-12-14.

- [ROS 2 CANopen](https://github.com/ros-industrial/ros2_canopen) - CANopen driver framework and ros2_control integration for ROS 2 hardware bringup.
  - Hardware: CANopen devices, CANopen motor controllers.
  - Check: ROS-Industrial describes the stack as still under development and unsuitable for production. Check the selected packages. The core uses Apache-2.0 and canopen_402_driver declares LGPL-v3.
  - Metadata: community · curated · NOASSERTION · checked 2026-12-14.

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
- A visible license, `NOASSERTION`, or a clear upstream licensing caveat.
- Package-level license evidence when GitHub does not expose a repository SPDX value.
- Structured `evidence` links in `data/index.json`, including the repository and at least one supporting upstream source.
- No claim that EXOKERN or this list has tested the driver on hardware.

Entries that are ROS 1 only, archived, experimental, or unclear should be labeled with a caveat instead of being presented as production-ready.

Use [docs/curation-policy.md](docs/curation-policy.md) for acceptance rules, category selection, status semantics, license evidence, stale-entry handling, and merge expectations.

## Project Health

These metrics are generated from the same metadata as the list. They are here for maintainers and downstream tools, not because users need to read them first.

| Signal                    | Current  |
| ------------------------- | -------- |
| Curated entries           | 48       |
| Legacy entries            | 2        |
| Hardware categories       | 8        |
| Official upstream sources | 34       |
| Community sources         | 16       |
| License follow-ups        | 4        |
| Review freshness gate     | 180 days |

### Coverage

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

## Data And Maintenance

The canonical metadata lives in [data/index.json](data/index.json) and is documented by [data/schema.json](data/schema.json). The README, curation report, and export files are generated from that file so contributors only maintain one source of truth.

Use Node.js 22 in a clone or an extracted GitHub archive. Run the local checks from the repository root.

```bash
npm ci
npm run check
```

After editing the index, run `npm run generate` before repeating the checks. The following commands run individual tasks.

```bash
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
```

`npm run validate` checks schema version, category coverage, duplicate repositories, GitHub root URLs, clean metadata fields, README drift, curation-report drift, and export drift. `npm run smoke` checks package exports, search output, JSON query output, and the hardware lookup map. `npm run lint:awesome` checks README conformance with Awesome-list rules. `npm run site:check` builds and verifies the GitHub Pages directory. `npm run export` refreshes only the machine-readable `dist/` outputs. `npm run find` queries the canonical index locally by text, category, hardware, source status, review status, and license. `npm run audit:github` checks that upstream repositories are still reachable, unarchived, and aligned with indexed license metadata. `npm run audit:evidence` checks that every structured evidence link resolves through GitHub. The `:artifacts` audit variants also write JSON and CSV snapshots under `audit-results/`.

## Maintenance Model

The source of truth is `data/index.json`. The README, curation report, and `dist/` exports are generated from that metadata.

The weekly audit checks current review age, repository metadata and evidence links. It flags empty source files and catkin-only manifests. Each link still needs a review of what it actually supports. Run `npm run audit:freshness` to check today's UTC date locally.

The generated report describes a dated snapshot. A successful link check never updates an entry’s review date.

## Quality Gates

`npm run validate` fails if any standard gate falls out of range:

- Every category must have at least 3 curated entries.
- The index may have at most 5 `NOASSERTION` license follow-ups.
- Every entry must have been checked within 180 days of `reviewed_at`.
- Every entry must include repository evidence plus at least one supporting upstream link.

## Curation Report

The generated [curation report](docs/curation-report.md) summarizes category coverage, source mix, review status, license follow-up work, and aging review queues. Use it to decide where the next curated entries or metadata fixes should go.

## Machine-Readable Exports

Generated exports live in `dist/`:

`dist/index.json` is the generated copy of the canonical index for consumers that should not read source files directly.

`dist/categories.json` contains category metadata with entry counts and license follow-up counts.

`dist/summary.json` contains aggregate counts, quality gates, evidence metrics, license follow-up repositories, and low-coverage categories.

`dist/entries.csv` is the spreadsheet-friendly entry table with evidence links.

`dist/search-index.json` contains compact search records for client-side search, registry overlays, and downstream tooling.

`dist/hardware-map.json` is the hardware-target lookup map for finding all indexed entries tied to a robot, sensor, actuator, controller, or interface.

## Local Search

Use `npm run find -- --q realsense`, `npm run find -- --category lidar`, or `npm run find -- --hardware "Universal Robots"` to query the index before choosing hardware or adding duplicate entries. Add `--json` for scripts and downstream tools.

## Related EXOKERN Spec

The [EXOKERN Robot Skill Spec](https://github.com/Exokern/robot-skill-spec) defines review metadata for task, compatibility, interfaces, evidence, and operating limits. The two public projects are complementary; neither executes robot software. This awesome list should not duplicate that schema. If an upstream project ships a `robot_skill.yaml`, link it in the entry metadata or pull request evidence; if not, use [templates/robot_skill.yaml](templates/robot_skill.yaml) as a starting point for a future overlay.

## Contributing

See `CONTRIBUTING.md` and `docs/curation-policy.md`. Pull requests should update `data/index.json`, run `npm run generate`, and pass `npm run validate`.
