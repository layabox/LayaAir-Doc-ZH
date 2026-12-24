---
title: "Debug JavaScript on a HarmonyOS NEXT Device"
description: "LayaAir 2.x tutorial on Debug JavaScript on a HarmonyOS NEXT Device."
slug: "layanative/debug-harmony"
---

## 1. How debugging works

LayaAir IDE compiles published project code to JavaScript. When LayaNative starts on a HarmonyOS NEXT test device, it starts a WebSocket server. Chrome on your development computer connects to that server so you can debug the project's JavaScript.

- **Debug/Normal** starts and runs the project on the test device immediately. You can attach Chrome after the project starts.
- **Debug/Wait** pauses JavaScript until Chrome connects. Use this mode to debug scripts that run during startup.

**Note** Connect the development computer and the HarmonyOS NEXT device to the same local network.

## 2. Debug a HarmonyOS NEXT project built with LayaAir IDE

### Step 1. Build the project

Use LayaAir IDE to [build a HarmonyOS NEXT project](/layanative/build-harmony/).

### Step 2. Choose the debugging mode

Open the generated project in DevEco Studio. Open `ohos/entry/src/main/resources/rawfile/config.ini` and set `JSDebugMode`.

![JSDebugMode in config.ini](/zh/3.0/released/native-real_device_debugging-android_debugmode.png)

| Value | Meaning |
| --- | --- |
| 0 | Debugging disabled |
| 1 | Debug/Normal |
| 2 | Debug/Wait |

Set `JSDebugMode` to `0` for release builds to avoid the runtime overhead of debugging.

### Step 3. Build and run the project on the device

Build the project in DevEco Studio.

- In Debug/Normal mode, wait for the project to launch and run on the device.

<img src="/zh/3.2/released/native-real_device_debugging-2-2.png" alt="Application running in Debug/Normal mode" style="zoom:70%;" />

- In Debug/Wait mode, wait for the project to launch and pause.

<img src="/zh/3.2/released/native-real_device_debugging-2-3.png" alt="Application waiting for a debugger in Debug/Wait mode" style="zoom:150%;" />

### Step 4. Check the debug port on the device

Run `hdc shell "netstat -anp | grep 5959"` and check that port `5959` is in the `LISTEN` state.

<img src="/zh/3.3/released/harmony-debug-14.png" alt="Device port 5959 listening" style="zoom:80%;" />

### Step 5. Forward the port

Run `hdc fport tcp:5959 tcp:5959` to forward port `5959` from the development computer to the device. Verify that the result is `Forwardport result:OK`.

<img src="/zh/3.3/released/harmony-debug-10.png" alt="Port forwarding result" style="zoom:120%;" />

### Step 6. Connect in Chrome

Open `localhost:5959/json` in Chrome to see the debugger connection details.

<img src="/zh/3.3/released/harmony-debug-12.png" alt="Debugger connection details in Chrome" style="zoom:100%;" />

### Step 7. Debug JavaScript

Copy the value of `devtoolsFrontendUrl` into Chrome's address bar. DevTools opens the JavaScript source and pauses execution at its first line. In the Sources panel, you can set breakpoints, step through the application, and inspect variables.

<img src="/zh/3.3/released/harmony-debug-13.png" alt="JavaScript source in Chrome DevTools" style="zoom:70%;" />
