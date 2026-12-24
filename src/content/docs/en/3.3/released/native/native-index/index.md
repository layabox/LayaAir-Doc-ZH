---
title: "LayaNative entrance instructions"
slug: "released/native/native-index"
---

**LayaNative is not a browser!**

**LayaNative is not a browser!**

**LayaNative is not a browser!**

Starting with the LayaAir3.2 version, support is given to auto-packaging as an installation package for each platform (e.g. exe, apk, ipa) and to provide options for the developer to choose the environment for the platform itself and then to automatically install the environment required for the packing, so that the developer need no longer feel sorry for what environment is installed to be able to successfully package.

For the senior developer, if the traditional Development Environment is used more frequently to install the package, the public is retained as the original package project.

PC simulators are provided at the PC end. As with the mobile end runners, you can modify them immediately in the project and view the running effects of packing directly on the PC simulator.

<span id="1layanative的启动入口"></span>

## 1. LayaNative startup entrance

Since LayaNative is not a browser, it does not run HTML content by encapsulating controls such as browsers or webkit.

Therefore, LayaNative cannot start and run html page files.

**The start-up entrance for LayaNative is by default:**

Through LayaAir-IDE menu bar `File`--> `Build and Publish` , open window,`Asset Server URL`. In figure 1-1, the entry is defaulted as index.js.

![1-1](/zh/3.2/released/native-native_index-1-1.png)

(Figures 1-1)



<span id="2layanative的启动文件配置说明"></span>

## 2. LayaNative startup file configuration instructions

The entry documents primarily determine the screen direction of the project and the information that the js file is to be loaded at the time of its operation.

If you use project index.js as a LayaNative start-up portal file, you can find index.js under the resources directory after clicking on build public,

![2-1](/zh/3.2/released/native-native_index-2-1.png)

(Figure 2-1)

When open, the following code can be added to change the horizontal screen settings:

> Parameter Settings Reference for Pane Screen [Here.](/released/native/screen-orientation/)。

```javascript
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
window.screenOrientation = "reversePortrait"; // Set screen as a screen

//
loadLib("libs/laya.core.js"); 
......
```

> Please do not prepare any logical code in the index.js document, if this could lead to an unknown error.