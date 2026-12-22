// Repositories that a driver should be replaced with, and drivers with an example skill manifest.
export const replacements = new Map([
  ["PickNikRobotics/ros2_robotiq_gripper", "https://github.com/robotiq/robotiq-ros#migrating-from-pickniks-ros2_robotiq_gripper"],
  ["ros-drivers/ros2_ouster_drivers", "https://github.com/ouster-lidar/ouster-ros/tree/ros2"],
]);

export const skillExamples = new Map([
  ["UniversalRobots/Universal_Robots_ROS2_Driver", "universal-robots-ros2-driver"],
  ["realsenseai/realsense-ros", "realsense-ros2-camera"],
]);
