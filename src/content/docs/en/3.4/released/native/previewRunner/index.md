---
title: "APP Scanner"
description: "When using the LayaAir engine to develop a mobile game, the developer needs to pack the engine 's build public function, and then the public goes to the corresponding platform on the cell phone. This process is usually not problematic, but if the developer wants to adjust the game frequently and to view it on the cell phone, the process that requires repackaging each time the game content is updated will be slow."
slug: "released/native/previewrunner"
---

<span id="一前言"></span>

## 1. Preface

When using the LayaAir engine to develop a mobile game, the developer needs to pack the engine 's build public function, and then the public goes to the corresponding platform on the cell phone. This process is usually not problematic, but if the developer wants to adjust the game frequently and to view it on the cell phone, the process that requires repackaging each time the game content is updated will be slow.

In order to address this problem, LayaAirIDE provides a sweeper function, and develpper installs a sweeper in the cell phone, so that it can run directly.

**Tips: Ensure that testers and computers are tested in the same local area network**

<span id="二安装扫码运行器"></span>

## II. Installation of a sweeper

Click on the mobile end preview button, and then click on the operator to open the two-dimensional code used to install the operator:

<img src="/zh/3.4/released/native-previewrunner-2-0-1.png" alt="2-0-1" width="400">

Two-dimensional code after opening:

<img src="/zh/3.4/released/native-previewrunner-2-0-2.png" alt="2-0-2" width="400">

The processes installed at the Andreend and ios end are different and are described separately.



<span id="21-安卓端"></span>

### 2.1 Andreti

A direct android scan is done, and apk will be enough for installation.

**Tips: If micromail scans are used, because of the security settings of the micromails, a copy of the link address needs to be copied and downloaded from the cellular browser.**

<span id="22-ios版本的下载和安装"></span>

### 2.2 iOS version downloads and installation

　　After micromailing, click on "Open in Safari" and click on the **Install** button when opened in Safari Brownser, and then click on the installation, as shown in the figure below:

**Step 1:**

<img src="/zh/3.4/released/native-previewrunner-2-3.png" alt="2-3" width="400">

 Figure 1

**Step 2:**

<img src="/zh/3.4/released/native-previewrunner-2-4.png" alt="2-4" width="400">

Figure 2

**Step 3:**

<img src="/zh/3.4/released/native-previewrunner-2-5.png" alt="2-5" width="400">

Figure 3

**Tips：**

After clicking on the installation, there is no automatic jump feature here, and a manual check is required on the system desktop to see if there are any Layabox applications being installed and, if installed, to wait for the next step after installation.

**Step 4:**

When the installation is successful, clicking on running will eject "untrusted enterprise developer". This time it will be necessary to developer set itself up.

Click "Setup"-->"-" Device Management"--" click on "LayaBox Network Technology."

Then you can use the LayaBox test App properly, as follows:

**Step 5:**

<img src="/zh/3.4/released/native-previewrunner-2-6.png" alt="2-6" width="400">

 Figure 4

**Step 6:**

<img src="/zh/3.4/released/native-previewrunner-2-7.png" alt="2-7" width="400">

 Figure 5

**Step 7:**

<img src="/zh/3.4/released/native-previewrunner-2-8.png" alt="2-8" width="400">

Figure 6

**Step 8**

<img src="/zh/3.4/released/native-previewrunner-2-9.png" alt="2-9" width="400">

 Figure 7

**Step 9**

<img src="/zh/3.4/released/native-previewrunner-2-10.png" alt="2-10" width="400">



<span id="三使用测试app进行项目的测试"></span>

## III. Testing the project using test App

**Step 1:**

When the application is open, you will see an interface as shown in figure 8:

<img src="/zh/3.4/released/native-previewrunner-3-1.png" alt="3-1" width="400">

Figure 8

**Step 2:**

Open case items using LayaAirIDE, click on the two-dimensional icon of the menu bar that is the right side of the menu<img src="/zh/3.4/released/native-previewrunner-3-2.png" alt="3-2" width="40"> to show the two-dimensional code of the item interface (e. g. figure 9).

<img src="/zh/3.4/released/native-previewrunner-3-3.png" alt="3-3" width="300">

Figure 9

**Step 3:**

Click the click-scan in the test APP (figure 10),**Make sure the test cell phone is under the same local area network as the project computer.**, to open the test.

<img src="/zh/3.4/released/native-previewrunner-3-4.png" alt="3-4" width="300">

Figure 10

Once the scan has been successful, test App will run the case project.

<img src="/zh/3.4/released/native-previewrunner-3-5.png" alt="3-5" width="500">



<span id="四建议"></span>

## IV. Recommendations

　　It is recommended that the developer learn the basics of the development of android and ios, which can be used to connect mobile devices to computers, view logs at any time, and have a lot of important information in the logs that can help with developer positioning problems. For example, file names that are not coded in utf8 formats, network errors, download errors, etc.

















