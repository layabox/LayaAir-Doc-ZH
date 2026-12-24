---
title: "LayaNative home page description"
slug: "released/native/native-index"
---

Important things need to be said three times:

<span id="layanative不是浏览器"></span>

<span id="layanative-is-not-a-browser-1"></span>

<span id="layanative-is-not-a-browser-2"></span>


##### LayaNative is not a browser!

<span id="layanative不是浏览器-1"></span>

##### LayaNative is not a browser!

<span id="layanative不是浏览器-2"></span>

##### LayaNative is not a browser!

<span id="1layanative的启动入口"></span>

### 1. LayaNative startup entrance

Since LayaNative is not a browser, it does not run HTML content by encapsulating controls such as browsers or webkit.

Therefore, LayaNative cannot start and run html page files.

The index.html in the bin directory of the engine project can be used as the entry point in the browser, but cannot be used as the startup entry point for LayaNative.

**The start-up entrance for LayaNative is by default**

Through the LayaAirIDE menu bar `File` -- > `Build and Publish`, the open buld project window is well configured in URL, as shown in figure 1.

> The configuration of [General](/released/generalsetting/) is also required.

![1](/zh/3.0/released/native-native_index-1.png)

In Figure 1, the entry is index.js by default.

<span id="2layanative的启动文件配置说明"></span>

### 2. LayaNative startup file configuration instructions

The entry file mainly determines the screen orientation when the project is running and the information about the js files that need to be loaded.

If we use the project's index.js as the startup entry file of LayaNative, after clicking the version release

Examples are as follows:

```javascript
/**
 * Sets the LayaNative screen direction where the following values can be set
 * Landscape screen
 * portrait
 * Sensor_landscape screen (both sides)
 * Sensor_portrait (both sides)
 */
window.screenOrientation = "portrait"; // Set screen as a screen
//- The engine bank starts--
loadLib("libs/laya.core.js")
loadLib("libs/laya.ui.js")
loadLib("libs/laya.d3.js")
//-----------------------------
loadLib("js/bundle.js");//Project codejs
```

**Notice:** Please do not prepare any logical code in the index.js document, if this could result in an unknown error.