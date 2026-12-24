---
title: "The old project is worth a hundred-degree game."
description: "LayaAir 1.x documentation for The old project is worth a hundred-degree game.."
slug: "baidu/as/old-adapter"
draft: true
---

> author: charley

#### Since there are a number of old projects with the need to match small games, this section will provide details on the appropriate steps and components of the old projects.

**Tips:** The text starts with the creation of 3D projects and does not represent the appropriate match for a 3D project.

#### Read the hint:

> Before reading this paper, please read The Creation of a 100-degree Game and do not repeat the basics of the configuration environment.
>
> 2- New little game items, which are examples of direct creation of small games. If you create an item at the time of creation, you can match it by learning the process of matching the small game in this book.



### First step: create an example project (old projects already exist to skip this step)

Opens LayaAirIDE first and enters the new project interface. Select the LayaAir 3D example item.

> Tips: This step is intended to demonstrate old project matching processes to create a generic 3D example item.
>

![Figure 1](/zh/2.x/minigame/baidu-as-old-adapter-baidu3-dac85d21.png) 

Enter the name of the item, the path, and select a good language type and engine version.

> (This section is oriented towards developers in various languages, as the process is generally consistent, but is captured in the TS project process and if it is in other languages, differences will be explained)

OK, go ahead.

Click to create, i.e. complete the creation of a 3D project.



### Step 2: Fit to 100 degrees of small game

#### 1. Preconditions for small games to fit

Engines and IDEs are using the current latest version of the Beta or stabilization version, and Laya AirIDE has started with the 1.8.0 Beta version to support the release of the older item key, so the old version of IDE and the engine library have not been upgraded, so don't forget to upgrade first.



#### 2. Reference to the small game fit library

##### TS and JS match method

Starting with 1.8.0beta, when creating the example items, the TS and JS projects automatically introduce the small game adaptor library JS`“libs/laya.wxmini.js”`, as shown in the figure below.

![Figure](/zh/2.x/minigame/baidu-as-old-adapter-baidu4-b74ea1f3.png) 

The code in the figure:

```html
<!--提供了百度小游戏的适配-->
<script type="text/javascript" src="libs/laya.bdmini.js"></script>
```

If it's an old TS or JS project before 1.80, the developers are needed.`bin/index.html`Add this code manually to the red frame in the diagram, and confirm whether the new version of the engine library is currently in use after 1.80. If not, switch to the new engine library, it will be wrong to report when running for failure to find lata.bdmini.js.

##### AS3 project adaptation methodology

AS3 project, after using a new version of the engine library after 1.80, only the developers will be required to manually add the code to the entrance class, i.e. to complete the introduction of the small game adapter library.

```java
import laya.bd.mini.MiniAdapter;
```


#### 3. Initialization small game adaptor library

Since the old project was not initialized at the project entrance at the time it was established, in order to guarantee the successful release of 100-degree versions of the game, we must start the adaptation library at the game entrance.

**Tips**:*The initial 100-degree little game is suitable and requires the initial engine before it is started.*

##### The TS and JS adaptation methodology is shown in the following graphs:

![Figure](/zh/2.x/minigame/baidu-as-old-adapter-baidu5-33e192d1.png) 

The appropriate code for TS or JS items in the figure is as follows:

```typescript
//Initialize small game adaptor library
Laya.BMiniAdapter.init();
```

##### Project AS3 project adaptation methodology is illustrated in the following graphs:

![Figure](/zh/2.x/minigame/baidu-as-old-adapter-baidu6-4125d16f.png) 

The appropriate code for AS3 projects in the figure is as follows:

```java
//A hundred-degree game fits.
BMiniAdpter.init(); 
```



#### 4. Compiling appropriate code

Completes the addition of the appropriate code, clicks on the compiler or run debugging button (F5) and, if you have no false hint, you can see a three-dimensional cube.

![Figure 2](/zh/2.x/minigame/wechat-ts-old-adapter-2-4efe8377.png) 

> Tips: The fitting code will not be effective unless it is compiled or debuggered.

Closes the running debugging window. You can enter the release section of the little game.

So, the fit-out for the little game is done.

So, to sum up briefly, it's just that when you use the new engine, you can quote the adapter library, the initial adaptation library, the two core steps. Or is it simpler?

Other small games are common to new items. You can see other relevant documents.

If you have questions about this document, ask questions in the online community and send links to the official group of QQ

Community web site:https://ask.layabox.com/



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
