---
title: "Build a HarmonyOS NEXT Project"
description: "Build HarmonyOS NEXT projects with LayaAirIDE 1.8.16 or later."
slug: "layanative/build-harmony"
---

LayaAir supports publishing HarmonyOS NEXT projects starting with version 1.8.16.

## 1. Requirements

### 1.1 Development environment

Install DevEco Studio and register and verify a Huawei developer account before building a HarmonyOS NEXT project.

- [HUAWEI DevEco Studio](https://developer.huawei.com/consumer/cn/deveco-studio/)
- [Huawei developer account](https://developer.huawei.com/consumer/cn/doc/start/introduction-0000001053446472)

## 2. Open App Build in LayaAirIDE

Download [LayaAirIDE 1.8.16 or later](https://ldc.layabox.com/layadownload/?type=layaairide-LayaAir%20IDE%201.8.16) and choose **Tools → App Build**.

![App Build in the Tools menu](/zh/1.x/layanative/build-tool-1-a0a213b9.jpg)

The build tools download the SDK on first use. After the download completes, open App Build again to bring up the build dialog.

## 3. Build the project

In the build dialog, choose **HarmonyOS NEXT** (ohos) as the target platform.

![HarmonyOS NEXT target in the build dialog](/zh/1.x/layanative/build-harmony-1-c16e950a.png)

Configure the remaining parameters as you would for other LayaNative platforms. See [Build a LayaNative project in the IDE](/layanative/build-tool/).

## 4. Open the generated project

Open the generated project in DevEco Studio for further development and packaging. Connect a device, then build and run the app from DevEco Studio.

![Generated HarmonyOS NEXT project](/zh/1.x/layanative/build-harmony-2-81bcefff.png)

![Project opened in DevEco Studio](/zh/1.x/layanative/build-harmony-3-9c58c295.png)
