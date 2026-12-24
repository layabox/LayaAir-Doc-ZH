---
title: "The old project fits the micro-message game."
description: "LayaAir 1.x documentation for The old project fits the micro-message game.."
slug: "wechat/as/old-adapter"
---

> author: charley

#### Since there are a number of old projects with the need to match small games, this section will provide details on the appropriate steps and components of the old projects.

**Tips:** The text starts with the creation of 3D projects and does not represent the appropriate match for a 3D project.

#### Read the hint:

> 1. Starting with version 1.7.15 Beta of LayaAir IDE, support will be given to the creation of an example 3D micro-play.
>
> Before reading this paper, please read The Creation of a Micro-Cultural Game and do not repeat the basics of the configuration environment.
>
> 3. A new game item suggests an example item for directly creating a small game. If an item is created as a normal item, it can be matched by learning the process of matching a small game in this chapter.
>
> 4- Once the old project is suitable, it is necessary to use LayaairIDE for the release of the microscopic game project, otherwise it may result in a situation where JS is not cited in the adaptor library.



### First step: create an example project (old projects already exist to skip this step)

Opens LayaAirIDE first and enters the new project interface. Select the LayaAir 3D example item.

> Tips: This step is intended to demonstrate old project matching processes to create a generic 3D example item.
>
> If you want to create a new 3D small game, choose directly.**Example of a micro-business 3D**, the little game is an example item that fits well.

![Figure 1](/zh/2.x/minigame/wechat-ts-old-adapter-1-89d71b02.png) 

Enter the name of the item, the path, and select a good language type and engine version.

> (This section is oriented towards developers in languages, as the process is generally consistent, but is captured using the TS project process, and if it is other language versions, differences will be explained in addition to non-presentables such as the path)

OK, go ahead.

Click to create, i.e. complete the creation of a 3D project.



### Step 2: Fit to the micro-trust game

#### 1. Preconditions for small games to fit

Engines and IDEs use the current latest version of Beta or stabilization, and LayaAirIDE supports the release of the older item by the key starting with version 1.7.15 Beta, so the old version of IDE and the engine library have not been upgraded, and do not forget to upgrade first.



#### 2. Reference to the small game fit library

##### TS and JS match method

Starting with 1.7.15 Beta, when the example items are created, the TS and JS projects will automatically introduce the small game adapter library JS`“libs/laya.wxmini.js”`, as shown in the figure below.

![Figure](/zh/2.x/minigame/wechat-ts-old-adapter-17-d5319cfb.png) 

The code in the figure:

```html
<!--提供了微信小游戏的适配-->
<script type="text/javascript" src="libs/laya.wxmini.js"></script>
```

If the old TS or JS project before 1.7.15 is needed by the developers,`bin/index.html`The code in the red frame is added manually in the graph, and it is also confirmed that the new version of the engine library after 1.7.15 is currently in use or, if not, is to be changed to the new engine library, it will be wrong to report when running for failure to find lata.wxmini.js.

##### AS3 project adaptation methodology

The AS3 project, after using the new version of the engine library after 1.7.15, only the developers are required to manually add this code to the entrance class, i.e. to complete the introduction of the small game fit.

```java
import laya.wx.mini.MiniAdpter;
```


#### 3. Initialization small game adaptor library

Since the old project was established without initialization of the adapter library at the project entrance, to guarantee the successful release of the micro-message version, we must start the adapter library within the game entrance.

**Tips**:*The initial microscopic game is suitable and needs to be preceded by the initialization engine.*

##### The TS and JS adaptation methodology is shown in the following graphs:

![Figure](/zh/2.x/minigame/wechat-ts-old-adapter-18-94569225.png) 

The appropriate code for TS or JS items in the figure is as follows:

```typescript
//Initialize small game adaptor library
Laya.MiniAdpter.init();
```

##### Project AS3 project adaptation methodology is illustrated in the following graphs:

![Figure](/zh/2.x/minigame/wechat-ts-old-adapter-6-645f971f.png) 

The appropriate code for AS3 projects in the figure is as follows:

```java
//The micro-game fits.
MiniAdpter.init();
```



#### 4. Compiling appropriate code

Completes the addition of the appropriate code, clicks on the compiler or run debugging button (F5) and, if you have no false hint, you can see a three-dimensional cube.

![Figure 2](/zh/2.x/minigame/wechat-ts-old-adapter-2-4efe8377.png) 

> Tips: The fitting code will not be effective unless it is compiled or debuggered.

Closes the running debugging window. You can enter the release section of the little game.

So, the fit-out for the little game is done.

To sum up briefly, when a new version of the engine is used, quotes the adapter library, initializing the adapter library, two core steps. It's still simple. And finally, don't forget to use the LayaAirIDE distribution tool to publish the micro-message project, otherwise there may be problems of detail such as the unquoted JS of the adapter library that could lead to a failure.

Other small games are common to new items. You can see other relevant documents.

If you have questions about this document, ask questions in the online community and send links to the official group of QQ

Community web site:https://ask.layabox.com/



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
