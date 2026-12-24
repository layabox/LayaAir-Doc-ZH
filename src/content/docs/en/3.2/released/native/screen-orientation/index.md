---
title: "Horizontal and vertical screen settings"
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

After building public, if public is original (XCode, Android Studio Project), all screens will be seen

```typescript
function setOrientation(s) {
    var nameToVal = {
        landscape: 0, portrait: 1, user: 2, behind: 3, sensor: 4, nosensor: 5, sensor_landscape: 6, sensorLandscape: 6,
        sensor_portrait: 7, sensorPortrait: 7, reverse_landscape: 8, reverseLandscape: 8, reverse_portrait: 9, reversePortrait: 9, full_sensor: 10, fullSensor: 10,
    };
    var nOri = (function (name) {
        try {
            var n = nameToVal[name];
            return n || 0;
        }
        catch (e) {
            return 0;
        }
    })(s);
    conchConfig.setScreenOrientation(nOri);
    ;
}
```

Déveloper can change the setup of the vertical screen by code in the development tool:

> In the case of directly packaged items, it is necessary to re-build public once in LayaAir-IDE.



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



<span id="三执行顺序"></span>

## 3. Execution sequence

When you start an application, you will read the screen orientation set in iOS config.ini or in AndroidManifest.xml. You will read the value of the screen orientation when you parse to the startup entry index.js.  

> Start-up entrance setting screen orientation reference [Here.](/released/native/native-index/).

For example: Android's AndroidManifest.xml is set to portrait, and the label in index.js is set to landscape. During operation, you will find that on the Android device, the screen will rotate from portrait to landscape.

> It is recommended that the two values be set together so as to avoid screen rotations in the process of implementation.