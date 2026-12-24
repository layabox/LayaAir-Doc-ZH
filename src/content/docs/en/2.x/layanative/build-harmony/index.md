---
title: "Build a HarmonyOS NEXT Project with the IDE"
description: "LayaAir 2.x tutorial on Build a HarmonyOS NEXT Project with the IDE."
slug: "layanative/build-harmony"
---

LayaAir supports publishing HarmonyOS NEXT projects starting with version 2.13.5.

## 1. Requirements

Install [HUAWEI DevEco Studio](https://developer.huawei.com/consumer/cn/deveco-studio/) and register and verify a [Huawei developer account](https://developer.huawei.com/consumer/cn/doc/start/introduction-0000001053446472).

## 2. Open App Build in LayaAir IDE

Download [LayaAir IDE 2.13.5 or later](https://ldc2.layabox.com/layadownload/?type=layaairide-LayaAir%20IDE%202.13.5). In the IDE, select **Tools → App Build**.

![App Build in the Tools menu](/zh/2.x/layanative/build-tool-1-5e359213.jpg)

The IDE downloads the SDK the first time you use App Build. Once the download finishes, select App Build again to open the build dialog.

## 3. Build the project

Select HarmonyOS NEXT (`ohos`) as the platform in the build dialog.

![HarmonyOS NEXT platform in the App Build dialog](/zh/2.x/layanative/build-harmony-1-e1ee48e6.png)

The remaining settings follow the same conventions as other LayaNative platforms. See [Build a LayaNative project with the IDE](/layanative/build-tool/) for details.

## 4. Open the generated project

Open the generated HarmonyOS NEXT project in DevEco Studio to develop and package it. Connect a device in DevEco Studio to build and run the app.

![Generated HarmonyOS NEXT project files](/zh/2.x/layanative/build-harmony-2-5d1835ff.png)

![Running the HarmonyOS NEXT project in DevEco Studio](/zh/2.x/layanative/build-harmony-3-2448751e.png)
