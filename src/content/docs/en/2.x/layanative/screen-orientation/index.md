---
title: "Horizontal and Vertical Screen Settings"
description: "LayaAir 2.x tutorial on Horizontal and Vertical Screen Settings."
slug: "layanative/screen-orientation"
---

## I. Setting up the horizontal and vertical screen before the construction of the project

### 1. Set in index.js or runtime.json

* index.js

If you use index.js to set the screen orientation, you can modify the value of screen Orientation:


```javascript

window.screenOrientation = "sensor_landscape";
```


The configurable parameters are as follows:

| Value | Screen Direction|
|:::: |: ---::|
|Landscape|
|Portrait|
| sensor_landscape or sensor Landscape | horizontal screen (both directions)|
| sensor_portrait or sensor portrait | vertical screen (both directions)|

* runtime.json

If you use runtime.json to set the orientation of the screen, you can modify the value of screen Orientation:


```json

"screenOrientation":"sensor_landscape"
```


ScreOrientation takes the same value as window. screenOrientation in index. js.

## 2. Setting up of horizontal and vertical screen after project construction

### 1.iOS

After the iOS project is successfully built, open the resource/config.ini file and modify it`orientation=16`The values are shown in the following figure:

![Figure 1](/zh/3.0/released/native-screen_orientation-1.png)

The significance of the parameters is as follows:

```

orientation=2   //Screen: IOS home keys below
orientation=4   //Screen: IOS home key on top
orientation=8   //Screen: IOS home key left
orientation=16  //Screen: IOS home key to right
```

The orientation value can be used`Bitwise or`For example:

```

orientation=6   //It's a screen that rotates at any time.
orientation=24  //It's a screen that rotates at any time.
```


**Be careful:**The horizontal and vertical screen settings in iOS project are best consistent with config.ini settings. If the settings are inconsistent, an unknown situation may occur. Set as follows:

![Figure](/zh/3.0/released/native-screen_orientation-2.png)

### 2.android

The Android project is successfully built. Open the Android Manifest. XML file and have a screenOrientation parameter in the activity tag. The developer can modify it according to his own needs, as shown in the following figure:
![Figure 2](/zh/3.0/released/native-screen_orientation-3.jpg)

Configurable parameters are the Android standard, which is not explained too much here, as follows:


```

"landscape","portrait","full_sensor","sensor_landscape","sensor_portrait","reverse_landscape","reverse_portrait"
```


## III. Order of execution

When the application starts, it reads the screen orientation set in iOS config. ini or Android Manifest. xml. When parsing to index. JS or runtime. json, read the values set by the screen's horizontal and vertical screen and reset the screen orientation.

For example: Android Android Manifest. XML is set to portrait, index. JS is set to landscape, running process will find in the Android device, the screen will rotate, from the vertical screen to the horizontal screen.

**Tips: It is recommended that developers set the two values in the same order to avoid screen rotation during the execution of the program.**
