---
title: "Building the HarmonyOS NEXT Project"
description: "Since the LayaAir 3.2.0 version, support for publishing HarmonyOS NEXT projects has been added."
slug: "released/harmony"
---

Since the LayaAir 3.2.0 version, support for publishing HarmonyOS NEXT projects has been added.

<span id="1-基础开发环境"></span>

## 1. Basic Development Environment

To build a HarmonyOS NEXT project, a well-prepared development environment is required. In building a HarmonyOS NEXT project, we need to prepare the HarmonyOS App development tool DevEco Studio. Besides, we also need to register a Huawei developer account and complete the certification.

Reference links:

[HUAWEI DevEco Studio](https://developer.huawei.com/consumer/cn/deveco-studio/)

[A developer account](https://developer.huawei.com/consumer/cn/doc/start/introduction-0000001053446472)

<span id="2-在layaair-ide中添加鸿蒙next构建模块"></span>

## 2. Adding the HarmonyOS NEXT Build Module in LayaAir-IDE

Download LayaAir-IDE from the [official website](https://layaair.com/download/index.html) (LayaAirIDE 3.2.0beta3 or later). Open LayaAirIDE → File → Add Module, select HarmonyOS NEXT build support, and click Install. Wait for the module to download and extract, as shown in Figure 1:

![](/zh/3.2/released/native-build_harmony-1.png) 

(Figure 1)

<span id="3-项目构建"></span>

## 3. Project Building

On the LayaAirIDE->file - > Build public, open the build public window and select the public platform as HarmonyOS NEXT, as shown in figure 2:

![](/zh/3.2/released/native-build_harmony-2.png) 

(Figure 2)

Other parameters in the project building settings are the same as those of other platforms of LayaNative, and developers can publish directly.

Link to reference: [IDE Build LayaNative Project](/released/native/build-tool/)

<span id="4-构建好的鸿蒙项目工程的使用"></span>

## 4. Use of the Built HarmonyOS Project Engineering

The HarmonyOS NEXT project engineering built through the above app builder, as shown in Figure 3, needs to be opened using the HarmonyOS developer tool DevEco Studio for secondary development, packaging and other operations, as shown in Figure 4. Use the DevEco Studio tool to open and connect the device to build and run the App.

![](/zh/3.2/released/native-build_harmony-3.png) 

(Figure 3)

![](/zh/3.2/released/native-build_harmony-4.png)

(Figure 4)

<span id="5-申请jit权限"></span>

## 5. Application for JIT permission

HarmonyOS NEXT is not allowed to use JIT (Just-In-Time) commandile by default, which affects the performance of JavaScript engines. To get better performance, developer needs to apply JIT permissions to enable JIT commandile to be enabled, which can significantly improve the efficiency of the JS code.

Link to reference: [Application for access to JIT resources](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/jsvm-apply-jit-profile)