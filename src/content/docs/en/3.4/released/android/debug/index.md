---
title: "Debugging JavaScript Code on the Android Real Machine"
description: "LayaAir The code after the IDE public will eventually be used by the compile as JS. The version of JavaScript code was debugled using the Chramebrowser on the debugger. At the start of the LayaNative on the Android test machine, a WebSocket server will be activated simultaneously. Chrome Brownser connects to LayNative through WebSocket..."
slug: "released/android/debug"
---

<span id="一调试的原理"></span>

## 1. Debugging Principle

The code published by LayaAir-IDE will eventually be compiled into JS. The debugging of JavaScript code is carried out using the Chrome browser on the debugging machine. When LayaNative on the Android test machine starts, a WebSocket server will also be started simultaneously. The Chrome browser connects and communicates with LayaNative through WebSocket, thereby enabling the debugging of the project's JavaScript using Chrome.


When debugging the JavaScript code in the project, there are two debugging modes to choose from:

(1) Debug/Normal mode

In this mode, the project on the Android test machine can be started and run directly, and the Chrome browser can be connected for debugging after the project is run.

(2) Debug/Wait mode

In this mode, after the project on the Android test machine is started, it will wait for the connection of the Chrome browser. The JavaScript script will continue to execute only when the Chrome connection is successful. When it is necessary to debug the JavaScript script loaded at startup, please give priority to this mode.

**N.B. In the debugging project, ensure that the debugger is in the same local area network as the Android test machine.**



<span id="二调试layaair-ide构建的android项目"></span>

## 2. Debugging the Android Project Built by LayaAir-IDE

<span id="步骤1---构建项目"></span>

### Step 1: Build the Project

Use LayaAir-IDE to build the project and generate the Android project.

> Reference [Andre/ iOS build](/released/native/build-tool/).

<span id="步骤2修改调试模式"></span>

### Step 2: Modify the Debugging Mode

Use Android Studio to open the built project.

Opens `android_studio/app/src/main/assets/config.ini`, changes the value of `JSDebugMode`, sets the debugging mode required. As shown in Figure 2-1,

![2-1](/zh/3.0/released/native-real_device_debugging-android_debugmode.png)

(Figure 2-1)

The values and meanings of JSDebugMode are as follows:

|Value|Meaning|
|:--:|:--:|
|0|Close Debug|
|1|Debug/Nomal mode|
|2|Debug/Wait Mode|

> When the project is officially released, please set the value of JSDebugMode to 0, otherwise it will affect the performance of the project during runtime.

<span id="步骤3编译并运行项目"></span>

### Step 3: Compile and Run the Project

Use Android Studio to compile the project.

- If the Debug/Nomal model is selected, wait for the Android tester to succeed with Project **Start and run**.

<img src="/zh/3.2/released/native-real_device_debugging-2-2.png" alt="2-2" style="zoom:70%;" />

(Figures 2-2)

- If the Debug/Wait model is selected, the Android tester is expected to succeed on Project **Start**.


<img src="/zh/3.2/released/native-real_device_debugging-2-3.png" alt="2-3" style="zoom:150%;" />

(Figures 2-3)

<span id="步骤4使用chrome连接工程"></span>

### Step 4: Use Chrome to connect to the project

Connection debugging is done in two ways, **Recommended Priority Use Mode I**, faster. Mode II (`chrome://inspect`) is slower.

<span id="方式一直接通过devtools-url连接推荐338版本起支持"></span>

#### Mode I: Connect directly through DevTools URL (recommended, version 3.3.8 supports)

Starting with version 3.3.8, the following URL format can be entered directly in the Chrome Brownser address bar to connect to debugging:

```
devtools://devtools/bundled/js_app.html?v8only=true&ws=<设备IP或localhost>:5959/laya
```

The following two scenarios are used depending on the debugging environment:

**Scenario I: Connected through localhost (for USB connections and port relays)**

When the Android tester connects to the debugger through USB and the port relay is carried out using `adb forward tcp:5959 tcp:5959`, it can be entered directly in Chrome Brownser:

```
devtools://devtools/bundled/js_app.html?v8only=true&ws=localhost:5959/laya
```

**Scenario II: Connected through device IP (scenario applicable to the same local area network)**

When the debugger is in the same local area network as the Android tester, replace the device IP in the URL with the actual IP address of the Android tester. For example, the IP address of the tester is 192.168.31.43, enter in the Chrome Brownser:

```
devtools://devtools/bundled/js_app.html?v8only=true&ws=192.168.31.43:5959/laya
```

<span id="方式二通过chromeinspect连接"></span>

#### Mode two: Connect through chrome://inspect

Turn on the Chrome browser on the debugger and enter the web site `chrome://inspect/#devices` and see LayaNative, indicating that the connection is successful.

<img src="/zh/3.2/released/native-real_device_debugging-2-4.png" alt="2-4" style="zoom:80%;" />

(Figures 2-4)

Note that in `Configure` the device address is configured, in figure 2-5 the address 192.168.31.43 is the pip of the test machine and port number 5959 is the JSDebugPort value in the Config.ini file (figure 2-1).

![2-5](/zh/3.2/released/native-real_device_debugging-2-5.png)

(Figures 2-5)





<span id="步骤5进行调试"></span>

<span id="step-5-debug"></span>


### Step 5: Debugging

Clicking on map 2-4`inspect` to debug JavaScript in the project using Chrome.

<img src="/zh/3.2/released/native-real_device_debugging-2-6.png" alt="2-6" style="zoom:80%;" />

(Figures 2-6)

















