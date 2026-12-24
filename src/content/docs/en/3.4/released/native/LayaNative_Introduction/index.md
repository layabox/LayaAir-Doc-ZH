---
title: "LayaNativeReview"
description: "LayaNative is a complete set of development solutions for the development, testing, and publication of the LayaAir engine for the mobile end-of-life App, but is not limited to the LayaAir engine. LayaNative uses the LayaPlayer core to provide a developer with a secondary open and channel interface on the original App and to provide testers, builder tools..."
slug: "released/native/layanative-introduction"
---

LayaNative is a complete development solution for the development, testing, and release of mobile native apps for the LayaAir engine, but it is not limited to the LayaAir engine. Based on LayaPlayer as the core runtime, LayaNative uses the reflection mechanism and channel docking solution to provide developers with secondary opening and channel docking on the native App, and provides testers and construction tools to package and publish HTML5 projects for developers. Conveniently turned into a native App.



<span id="一概述"></span>

## 1. Overview

**LayaNative includes the following:**


<span id="1-测试器"></span>

### 1. Tester:
After downloading the installed tester, help the developer quickly see the running effects on the mobile end by scanning the URL 2-D code, saving a lot of time to repackage the tests.

> The tester for version 3.x is accelerating development.



<span id="2-构建工具"></span>

### 2. Build tools:

The buld tool supports the automatic packing of packages to be installed for platforms (e.g. exe, apk, ipa), and the option is to use the fast builder port APP original project, and then to develop it using development tools such as Android Studio, XCode.



<span id="3-反射机制"></span>

### 3. Reflection mechanism:
Through reflective mechanisms, the developer can achieve the mutual use of JavaScript with native languages (Android/Java or iOS/Objective-C) and can easily expand the application twice through reflective mechanisms.



<span id="4-渠道对接工具内conchmarket"></span>

### 4. In the channel docking tool (conchMarket):
The channel docking tool embeds common channel docking APIs, such as: login, sharing, recharge, friend relationship chain, etc.;



### 5. LayaPlayer：
LayaPlayer is the most central part of LayaNative, a cross-platform engine based on the JavaScript Script engine + openGLES hardware acceleration, which is designed to speed up multimedia applications, games, etc. based on HTML5, WebGL and make its performance comparable to that of the native Native-APP. LayaPlayer is written in C++ language and can be embedded in the Brownser or operating system, and can also run independently.  



<span id="二layanative的原理和开发流程"></span>

## II. THE ROUND AND DEVELOPMENT PROCESS OF LAAYNATIVE
(1) Preparation of the public as APP version (iOS, Android, Windows) using the project developed by LayaAir.  

(2) LayaNative will use the core engine LayaPlayer to accelerate.  

(3) A developer can be installed quickly on a mobile device using a tester for a simple test.  

(4) The performance of the contract is ultimately carried out through the LayaAir-IDE, and the construction public works are the corresponding works.  

(5) Redevelopment through a reflection mechanism (i.e. docking SDK, login, charging, sharing, etc.) is required if public access is required to the main channels.  

(6) Final build is installed, tested, public.  

The process is shown in Figure 1:

![1](/zh/3.0/released/native-layanative_introduction-1.png)

(Figure 1)








