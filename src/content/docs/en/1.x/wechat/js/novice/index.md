---
title: "Create the first micro-game"
description: "LayaAir 1.x documentation for Create the first micro-game."
slug: "wechat/js/novice"
draft: true
---

> *Author: charley*

### I. READY FOR THE DEVELOPMENT ENVIRONMENT

#### #1 Download and install the LayaairIDE IDE

LayaAirIDE is an integrated development environment for the LayaAir engine, which brings together the LayaAir engine and example projects, visualizing editing such as UI, animation etc., and developing tools such as project code writing and management.**The developers can use LayaAirIDE directly to create an example of a micro-business game.**

**URL of the official web download** ：[http://ldc.layabox.com/layadownload/?type=layaairide](http://ldc.layabox.com/layadownload/?type=layaairide)

> Tips: It is recommended that the developers use version 1.7.17 or more, due to the addition of 3D adaptation and cache management from version 1.7.17.



#### 2. Download and install micro-width game development tools

The micro game development tool is an environment where small games are developed and tested. Since the developmenter of the LayaAir engine is fully able to use LayaairIDE for project development, the little game development tool is installed mainly for minor game items compilation, preview, real machine testing and debugging, uploading, etc.

**Develop tool download addresses**：
[https://developers.weixin.qq.com/minigame/dev/devtools/download.html](https://developers.weixin.qq.com/minigame/dev/devtools/download.html)

![3](/zh/2.x/minigame/wechat-ts-novice-3-c9658956.png)  



#### 3, Enterprise Developer account for creating a small program, get Developer ID

Although there is no AppID to develop debugs, the functionality is limited. So before developing, it is better to create a small program developer account.

Registered address:[https://mp.weixin.qq.com/wxopen/waregister?action=step1](https://mp.weixin.qq.com/wxopen/waregister?action=step1)

**Tips:**

*Personal developers do not need a copy number, but they cannot open payment functions. If a game involves a payment function, they must use the Enterprise Developer account number.*

Developer IDs are available in the development settings of the menu setup when the developers account is registered and login.

![Figure 2-2](/zh/2.x/minigame/wechat-ts-novice-2-2-0dbaf0b5.png)

**Tips:**

> *It is recommended that the developers register the developers' account and record the AppID.*

## 

### II. Create and distribute micro-cities with LayaAirIDE

#### #1 Create an example game with LayaAirIDE

Opens LayaAirIDE, and creates a new item. Selects the " Micro-Category Game Example ", sets the name of the item, the project path, develops the language type, the engine version. You can create the small game item, as shown in the figure below.

![img](/zh/2.x/minigame/wechat-ts-novice-5-6315501d.png)



#### 2. View the effects of the sample items

When you create the project, we can just click the debug button or F5. Let's see what the example looks like.

![img](/zh/2.x/minigame/wechat-ts-novice-5-121df6ba.jpg)  

> For AS and TS projects, you can also automatically start editing before opening debugging. So don't skip this step.

#### 3. Post as a micro-mail game

Click on the project release button to select the release platform as a micro-game in the ejection project interface. Then, if the directory does not want to change, just post it directly.

![img](/zh/2.x/minigame/wechat-ts-novice-7-1769ed3c.png) 

**Tips** ：

> Click to publish the question mark icon on the right side of the platform to see the presentation notes for each option.



### III. Create small game items with a micro-developing tool

#### 1. Developer account login, select project type

Opens the Micromail Web Developer Tool, logs in with the Developer's micro-mail sweeper.**Applet items**Click into the project settings.

![img](/zh/2.x/minigame/wechat-ts-novice-8-4a367c9a.png) 

#### 2. Create small game items

In the small program project settings panel,`项目目录`You can choose the directory where LayaAirIDE has just released a little game (at present, this is just to run the process, the new IDE version has a more suitable version for the release of a little game, and the subsequent documents will be changed). AppID will simply press the ID input that you have prepared, or you can develop a debugging, but the functionality will be limited.

![img](/zh/2.x/minigame/wechat-ts-novice-8-1-1c2b631d.png) 





#### 3. Compiler of the micro-producer tool

When you complete the creation of a small game, click on the compiler to preview and debugger the effects in the tool, and we can see that the effects in the moder are consistent with the debugging effects in LayaAirIDE.

![13](/zh/2.x/minigame/wechat-ts-novice-13-9082379d.png) 



#### 4. Real machine testing and debugging

Since there are also debugging effects in LayaAirIDE, there will be no differences between basically the two sides, except for the relevant matching issues. So the most important thing here is to click.**Preview**Function, live machine testing and debugging in micromails via cell phone micro-scan.

![img](/zh/2.x/minigame/wechat-ts-novice-14-94401346.png) 

**Tips:**

When you go on the fax machine, the default cannot exceed 4M, and the subcontract cannot exceed 8M, so the IDE launch directory can be deleted directly from the list of libs of the illustrative item. Because the example item can be used in code.js. Otherwise, it may be impossible to upload it. This problem is also optimized in the new version.







After the micro-mail scan, a small program project was launched, clicking on the floating window button at the top right corner, allowing debugging and performance monitoring panels to be opened.

![img](/zh/2.x/minigame/wechat-ts-novice-10-c105e938.png)

When the real machine debugging and performance monitoring panels are turned on, they are shown in the figure below.

![img](/zh/2.x/minigame/wechat-ts-novice-11-9d50531e.png) 



So, a complete little game development process is over. Is it simple? The little game project developed with LayaAirIDE is basically seamlessly used for microplay.
