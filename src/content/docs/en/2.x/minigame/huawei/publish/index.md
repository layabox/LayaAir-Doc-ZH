---
title: "HW fast game access and release debugging guidelines"
description: "LayaAir 2.x tutorial on HW fast game access and release debugging guidelines."
slug: "minigame/huawei/publish"
---

> Date:  2020-08-18   LayaAirIDE-Version >=  2.8.1

## We're ready for fast game release, debugging environment

1. The brand's on the phone.

2. PC computers are connected to mobile phone data and are guaranteed to be connected at the time of release.

   > Since fast games do not generate two-dimensional release codes, it is necessary to guarantee that the data lines are connected at the time of release, otherwise, when LayaAirIDE is released, it will only produce a rpk package and eventually a connection to the data line, manually copying the rpk package under the relevant path.

3. Installation of the nodejs environment requires installation of a 10.x stabilization version, if not re-installation [node network:https://nodejs.org/download/release/latest-v10.x/]

4. LayaAirIDE Central Development Environment, LayaAir 2.8.1 or more [Regular Web download: https://ldc2.layabox.com/layadownload/?type=layaairide ]



## Wall-for-fast distribution and access complete

## 1. Pre-issuance inspection.

In order to make the launch a smoother game, there are some checks we have to do.

First, the Node environment, the LayaAirIDE and so on must be installed (ADB and OpenSSL need not be installed separately, and the LayaAir engine IDE is already in place).

Second, in the cell phone, open it."`Developer Mode`", USB is allowed to be debugled. As shown in the figure below.

<img src="/zh/2.x/minigame/huawei-publish-1-4cc96053.png" alt="img" style="zoom: 80%;" />  

> Open it."`Developer Mode`"In case of doubt, the operation may also refer to the Chinese official guidance document:
>
> https://developer.huawei.com/consumer/cn/doc/quickapp-open-developer-option



## Two, a fast game in LayaAirIDE

The release function of LayaAirIDE, which incorporates the release function of the flash game, requires the first project of the LayaAir engine to be.rpk suffixed by the release function.`Fast-forward game`, the minimum platform version is currently selected 1075 (for official documents if changed).

In the next picture, refresh it, if you don't have a cell phone, show it.`No cell phones found. Check the device connection`If it's connected, it'll identify the cell phone type.

![img](/zh/2.x/minigame/huawei-publish-3-7ad17dbf.png)  

As for the use of publishing functions, there is no repetition here because there is a dedicated publishing function to introduce documents.

Link:[Project release details (including command line release)](/layaair-as3/ide/code-mode/release3/)

## #3, about the fingerprint certificate

If the signature of the signature in the item exists, print the fingerprint of the signature certificate on the published page (it will be used when a fast-track game is submitted).

Here's what's important.`Print fingerprint for signature certificate`Only if it is valid, otherwise the reminder certificate does not exist, as shown in the figure below.

> **Caution: Please keep the certificate documents in good custody and if they are lost, they will not be recovered.**

![3-1](/zh/2.x/minigame/huawei-publish-3-1-8d1889a3.png) 



## 4. Real machine running and testing

When LayaAirIDE is released, the full screen running interface is automatically set up on the phone. You can run the test on the real machine. If you quit the game interface, you can also run it from`Quick application loader`Once APP enters, click directly on the name of the game to enter it twice.

![img](/zh/2.x/minigame/huawei-publish-4-7c4eee28.png)  



## 5. How to debug

The fast game does not provide a fast game environment debugging tool, so the developers need to guarantee that version H5 of the game is not problematic on the browser. Then debugging is fast.

Debugs are all logs for fast games, and one of the release functions of LayaAirIDE is a log level, which is the default option. This will include the log logs of console, and the error logs, as shown in the figure below. If you change to just error, only the logs for bug reporting will be displayed. Neither the logs will post the output information for the log level, and if it is ff, no information will be exported.

![img](/zh/2.x/minigame/huawei-publish-5-f1fe778f.png) 

For how to view the log, if we do not turn off the interface to publish the project, we can see the output log directly, as shown in the figure below:

<img src="/zh/2.x/minigame/huawei-publish-2-e0b1d72b.png" alt="图" style="zoom:80%;" /> 

In fact, you can also look at another interface under a PC command line so you can not have to keep IDE debugging.

Operation is entered under a PC command line

```
adb logcat -s jsLog
```

Then all the logs that are released after the release are displayed in the command line. The following graph shows.

<img src="/zh/2.x/minigame/huawei-publish-6-90d4b4a2.png" alt="img" style="zoom: 80%;" /> 

Normally, logs can be viewed in the command line, using a Chinese fast-appliance PC assistant if the developer wants to export the log.

The user uses the official reference address of the guide for the use of the PC assistant:

https://developer.huawei.com/consumer/cn/doc/development/quickApp-Guides/quickapp-pcassistant-user-guide
