---
title: "Horizontal and vertical screen settings"
description: "This document provides further comprehensive information on the setting of the LayaNative screen orientation."
slug: "released/native/screen-orientation"
---

This document provides further comprehensive information on the setting of the LayaNative screen orientation.

<span id="一发布前在ide中设置"></span>

## i. Public setting in IDE

If you want to set the screen direction, you can use the build-publish panel of LayaAir-IDE, and in the Android/ iOS public option, as shown in figure 1-1, the screen direction is set here.

![1-1](/zh/3.2/released/native-screen_orientation-1-1.png)

(Figures 1-1)

Suggests that the direction of the developer set is the same as in Project Settings panel.

![1-2](/zh/3.2/released/native-screen_orientation-1-2.png)

(Figures 1-2)

`Landscape`: The device is placed horizontally, with a width greater than height. The screen contents are shown horizontally.

`Portrait`: Devices are placed vertically, with heights greater than width. The contents of the screen are shown vertically.

`Reverse Landscape`: Equipment is placed horizontally, but screen content rotates 180 degrees.

`Reverse Portrait`: Devices are placed vertically, but screen content rotates 180 degrees.

`Sensor Landscape`: Automatically switch between two horizontal screen directions based on the gravity sensors of the equipment.

`Sensor Portrait`: Automatically switch between the two vertical screen directions based on the gravity sensor of the equipment.

`Full Sensor`: Automatic switching between all four directions based on the gravity sensor of the equipment.



<span id="二项目构建后横竖屏的设置"></span>

<span id="1-horizontal-and-vertical-screen-settings-before-project-construction"></span>


## 2. Horizontal and vertical screen settings after project construction

After building public, you can modify the setup of the original project.

### 2.1 iOS

After the iOS project build was successful, the XCode project settings page was opened and the corresponding Device Organization options were ticked as required, as shown in figure 2-1:



<img src="/zh/3.0/released/native-screen_orientation-2.png" alt="2-2" style="zoom: 50%;" />

(Figure 2-1)


### 2.2 Android

After the success of the Android project builder, open the `AndroidManifest.xml` file with a screenOrientation parameter in the activity label, which can be modified according to its own needs, as shown in figure 2-3:

<img src="/zh/3.2/released/native-screen_orientation-2-3.png" alt="2-3" style="zoom:80%;" />

(Figures 2-3)

Landscape: Screen

portrait: screen

reverseLandscape: Inverted screen

reversePortrait: Reverse erection

sensorLandscape: Sensor screen rotation

sensorPortrait: Sensor screen rotation

fullSensor: Rotation with sensors


<span id="三通过代码动态设置横竖屏"></span>

## III. Pane screens through code dynamics

It is also possible to set up a horizontal screen through code dynamics, which is similar to the WeChat Mini Game interface:
> Version >= LayaAir 3.4

```typescript
    /**
    * Sets the LayaNative screen orientation to set the following values:
    * Landscape: Screen
    * portrait: screen
    * reverseLandscape: Inverted screen
    * reversePortrait: Reverse erection
    * sensorLandscape: Sensor screen rotation
    * sensorPortrait: Sensor screen rotation
    * fullSensor: Rotation with sensors
    */
    conch.setDeviceOrientation({
        value: value,
        success: function () {
            console.log("success");
        },
        fail: function () {
            console.log("fail");
        },
        complete: function () {
            console.log("complete");
        },
    });
```