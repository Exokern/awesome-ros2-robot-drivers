<h1><a href="https://exokern.github.io/awesome-ros2-robot-drivers/"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/readme-dark.png">
  <img alt="Awesome ROS 2 Robot Drivers by EXOKERN" src="site/readme-light.png" width="100%">
</picture></a></h1>

**Which ROS 2 driver fits your robot, and which version of it?** Search 51 drivers for arms, mobile bases, cameras, LiDAR and grippers. Every entry shows its source, license and the date of the last check.

**[Search by model ↗](https://exokern.github.io/awesome-ros2-robot-drivers/)** · [JSON](dist/index.json) · [CSV](dist/entries.csv) · [Suggest a driver](https://github.com/Exokern/awesome-ros2-robot-drivers/issues/new?template=suggest-driver.md)

### Versions matter

FAIRINO arms with software 4.0.1 are refused by the current driver. The message appears only in Chinese and asks for 4.0.1.1. [See the full table](https://exokern.github.io/awesome-ros2-robot-drivers/drivers/fairino/)

More version tables: [Universal Robots](https://exokern.github.io/awesome-ros2-robot-drivers/drivers/universal-robots/) · [Franka](https://exokern.github.io/awesome-ros2-robot-drivers/drivers/franka/) · [UFACTORY xArm](https://exokern.github.io/awesome-ros2-robot-drivers/drivers/ufactory/) · [Doosan](https://exokern.github.io/awesome-ros2-robot-drivers/drivers/doosan/)

## Hardware

<details>
<summary><a name="industrial-manipulators"></a><strong>Industrial Manipulators</strong> · 11</summary>

- [Universal Robots ROS 2 Driver](https://github.com/UniversalRobots/Universal_Robots_ROS2_Driver) - Official Universal Robots driver for CB3, PolyScope 5 and PolyScope X controllers.
- [Franka ROS 2](https://github.com/frankarobotics/franka_ros2) - ROS 2 integration packages for Franka research robots.
- [FANUC ROS 2 Driver](https://github.com/FANUC-CORPORATION/fanuc_driver) - FANUC ros2_control streaming driver for real and virtual robots.
- [Kinova ROS 2 Kortex](https://github.com/Kinovarobotics/ros2_kortex) - ROS 2 driver packages for Kinova Gen3 arms using the Kortex API.
- [xArm ROS 2](https://github.com/xArm-Developer/xarm_ros2) - ROS 2 packages for UFACTORY xArm robot arms.
- [Doosan Robot 2](https://github.com/DoosanRobotics/doosan-robot2) - ROS 2 packages for Doosan robot arms.
- [MotoROS2](https://github.com/Yaskawa-Global/motoros2) - ROS 2 node for MotoPlus-compatible Yaskawa Motoman robot controllers.
- [KUKA RSI Driver](https://github.com/fzi-forschungszentrum-informatik/kuka_rsi_driver) - ros2_control driver for KUKA arms using the Robot Sensor Interface.
- [TM ROS 2](https://github.com/TechmanRobotInc/tmr_ros2) - Techman ROS 2 driver and vision integration for TMflow.
- [AUBO ROS 2 Driver](https://github.com/AuboRobot/aubo_ros2_driver) - ROS 2 driver repository for AUBO robot arms. **(check package licenses)**
- [FAIRINO ROS 2 Driver](https://github.com/FAIR-INNOVATION/frcobot_ros2) - ROS 2 services and a ros2_control hardware interface for FAIRINO collaborative arms. **(needs review · check package licenses)**

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=industrial-manipulators#directory)

</details>

<details>
<summary><a name="mobile-bases-and-robots"></a><strong>Mobile Bases and Robots</strong> · 8</summary>

- [TurtleBot3](https://github.com/ROBOTIS-GIT/turtlebot3) - ROS packages for TurtleBot3 mobile robots, including ROS 2 branches and platform bringup.
- [Clearpath Common](https://github.com/clearpathrobotics/clearpath_common) - Shared ROS 2 packages used across Clearpath robot platforms.
- [Clearpath Robot](https://github.com/clearpathrobotics/clearpath_robot) - ROS 2 platform stack for Clearpath robots, paired with Clearpath configuration and common packages.
- [TurtleBot 4 Robot](https://github.com/turtlebot/turtlebot4_robot) - ROS 2 robot packages for TurtleBot 4 platform bringup.
- [LinoRobot 2](https://github.com/linorobot/linorobot2) - ROS 2 platform packages for custom 2WD, 4WD, and mecanum mobile robots.
- [ROSbot ROS](https://github.com/husarion/rosbot_ros) - ROS packages for Husarion ROSbot mobile robots.
- [Scout ROS 2](https://github.com/agilexrobotics/scout_ros2) - ROS 2 support package for AgileX Scout UGV platforms.
- [Hunter ROS 2](https://github.com/agilexrobotics/hunter_ros2) - ROS 2 support package for AgileX Hunter UGV platforms.

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=mobile-bases-and-robots#directory)

</details>

<details>
<summary><a name="cameras-and-rgb-d"></a><strong>Cameras and RGB-D</strong> · 7</summary>

- [RealSense ROS](https://github.com/realsenseai/realsense-ros) - ROS 2 wrapper for RealSense cameras.
- [ZED ROS 2 Wrapper](https://github.com/stereolabs/zed-ros2-wrapper) - ROS 2 wrapper for Stereolabs ZED cameras and the ZED SDK.
- [DepthAI ROS](https://github.com/luxonis/depthai-ros) - Official ROS driver packages for Luxonis DepthAI and OAK sensors.
- [Zivid ROS](https://github.com/zivid/zivid-ros) - Official ROS driver for Zivid 3D cameras.
- [Orbbec SDK ROS 2](https://github.com/orbbec/OrbbecSDK_ROS2) - ROS 2 wrapper for Orbbec depth cameras using the Orbbec SDK.
- [USB Cam](https://github.com/ros-drivers/usb_cam) - ROS driver for Video4Linux USB cameras.
- [Image Pipeline](https://github.com/ros-perception/image_pipeline) - ROS 2 pipeline for calibration and image processing downstream of camera drivers.

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=cameras-and-rgb-d#directory)

</details>

<details>
<summary><a name="lidar"></a><strong>LiDAR</strong> · 10</summary>

- [Velodyne](https://github.com/ros-drivers/velodyne) - ROS support for Velodyne 3D LiDARs.
- [Hokuyo URG Node](https://github.com/ros-drivers/urg_node) - ROS wrapper for the Hokuyo urg_c library and Hokuyo URG LiDAR devices.
- [YDLIDAR ROS 2 Driver](https://github.com/YDLIDAR/ydlidar_ros2_driver) - ROS 2 driver package for YDLIDAR 2D LiDAR sensors.
- [SICK Scan XD](https://github.com/SICKAG/sick_scan_xd) - Driver for a broad range of SICK LiDAR and radar devices with ROS support.
- [SLLIDAR ROS 2](https://github.com/Slamtec/sllidar_ros2) - ROS 2 driver repository for Slamtec SLLIDAR/RPLIDAR sensors.
- [Livox ROS Driver 2](https://github.com/Livox-SDK/livox_ros_driver2) - ROS and ROS 2 driver repository for Livox LiDAR devices.
- [Ouster ROS](https://github.com/ouster-lidar/ouster-ros) - Official ROS drivers for Ouster OS and OSDome sensors.
- [RoboSense LiDAR SDK](https://github.com/RoboSense-LiDAR/rslidar_sdk) - SDK repository for RoboSense LiDAR devices with ROS and ROS 2 support.
- [ROS 2 Ouster Drivers](https://github.com/ros-drivers/ros2_ouster_drivers) - Legacy community driver for Ouster OS-series LiDAR sensors. **(legacy)**
- [ERDI ROS 2 Rangefinder](https://github.com/ErdiTech/erdi_lrf_driver) - Standalone ROS 2 package publishing single-point measurements as sensor_msgs/msg/Range.

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=lidar#directory)

</details>

<details>
<summary><a name="imu-and-positioning"></a><strong>IMU and Positioning</strong> · 4</summary>

- [MicroStrain Inertial](https://github.com/LORD-MicroStrain/microstrain_inertial) - ROS driver for MicroStrain inertial and positioning products.
- [NMEA NavSat Driver](https://github.com/ros-drivers/nmea_navsat_driver) - ROS driver for NMEA GPS and GNSS devices that output satellite navigation data.
- [SBG ROS 2 Driver](https://github.com/SBG-Systems/sbg_ros2_driver) - ROS 2 driver for SBG Systems IMU, AHRS, and INS products.
- [Fixposition Driver](https://github.com/fixposition/fixposition_driver) - ROS driver for Fixposition Vision-RTK visual inertial GNSS positioning sensors with ROS 2 support.

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=imu-and-positioning#directory)

</details>

<details>
<summary><a name="grippers-and-end-effectors"></a><strong>Grippers and End Effectors</strong> · 4</summary>

- [Robotiq ROS 2 Grippers](https://github.com/robotiq/robotiq-ros) - Official ros2_control integration for Robotiq adaptive grippers.
- [PickNik Robotiq Gripper](https://github.com/PickNikRobotics/ros2_robotiq_gripper) - Legacy community integration for Robotiq grippers. **(legacy)**
- [Robotiq Hand-E Driver](https://github.com/AGH-CEAI/robotiq_hande_driver) - ROS 2 driver for the Robotiq Hand-E gripper.
- [DH AG95 Gripper ROS 2](https://github.com/ian-chuang/dh_ag95_gripper_ros2) - ROS 2 driver for the DH Robotics AG95 gripper.

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=grippers-and-end-effectors#directory)

</details>

<details>
<summary><a name="actuators-and-motor-controllers"></a><strong>Actuators and Motor Controllers</strong> · 3</summary>

- [DYNAMIXEL Hardware Interface](https://github.com/ROBOTIS-GIT/dynamixel_hardware_interface) - ROS 2 hardware interface for controlling ROBOTIS DYNAMIXEL motors through ros2_control.
- [DYNAMIXEL SDK](https://github.com/ROBOTIS-GIT/DynamixelSDK) - ROS 2 wrapper for ROBOTIS DYNAMIXEL SDK packet communication and actuator control.
- [ODrive ros2_control](https://github.com/Factor-Robotics/odrive_ros2_control) - ros2_control hardware interface for ODrive motor controllers.

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=actuators-and-motor-controllers#directory)

</details>

<details>
<summary><a name="control-and-hardware-interfaces"></a><strong>Control and Hardware Interfaces</strong> · 4</summary>

- [ros2_control](https://github.com/ros-controls/ros2_control) - Generic framework for ROS 2 controllers and hardware interfaces.
- [ros2_controllers](https://github.com/ros-controls/ros2_controllers) - Generic controller packages that accompany ros2_control.
- [gz_ros2_control](https://github.com/ros-controls/gz_ros2_control) - Gazebo integration layer that exposes simulated hardware to ros2_control.
- [ROS 2 CANopen](https://github.com/ros-industrial/ros2_canopen) - CANopen driver framework and ros2_control integration for ROS 2 hardware bringup. **(needs review · check package licenses)**

[Check hardware and sources](https://exokern.github.io/awesome-ros2-robot-drivers/?category=control-and-hardware-interfaces#directory)

</details>

## Before Bringup

EXOKERN reviews documentation. Confirm the model, ROS distribution, firmware and package licenses with the maintainer before use. [Selection guide](docs/selection-guide.md)

[Review report · 2026-12-21](docs/curation-report.md) · [Curation policy](docs/curation-policy.md) · [Local search and checks](docs/maintenance.md) · [Robot Skill Spec](https://github.com/Exokern/robot-skill-spec) · [BIRCH robotics engineer](https://github.com/Exokern/birch)

## Contributing

Edit [data/index.json](data/index.json), run `npm run generate`, then `npm run check`. [Contribution guide](CONTRIBUTING.md)

[![Awesome](https://awesome.re/badge-flat.svg)](https://github.com/sindresorhus/awesome) · [Checks](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/validate.yml) · [Metadata audit](https://github.com/Exokern/awesome-ros2-robot-drivers/actions/workflows/audit.yml) · [Data license · CC0](LICENSE)
