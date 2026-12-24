---
title: "The old project fits the little Ali game."
description: "LayaAir 2.x tutorial on The old project fits the little Ali game.."
slug: "minigame/alipay/alipay/old-adapter"
draft: true
---

### Since there are a number of old projects with the need to match small games, this section will provide details on the appropriate steps and components of the old projects.

**Tips:** The text starts with the creation of 3D projects and does not represent the appropriate match for a 3D project.



## First step: create an example project (old projects already exist to skip this step)

Opens LayaAirIDE first and enters the new project interface. Select the LayaAir 3D example item.

> Tips: This step is intended to demonstrate old project matching processes to create a generic 3D example item.
>

![Figure 1](/zh/2.x/minigame/alipay-alipay-old-adapter-baidu3-9a955a50.png) 

Enter the name of the item, the path, and select a good language type and engine version.

> (This section is oriented towards developers in various languages, as the process is generally consistent, but is captured in the TS project process and if it is in other languages, differences will be explained)

OK, go ahead.

Click to create, i.e. complete the creation of a 3D project.



## Step 2: Fit to Little Ali Game

### 1. Preconditions for small games to fit

Engines and IDEs use the current latest version of Beta or the stable version, and LayaAirIDE supports the release of the old item by the key starting with the 1.8.5 beta version, so the old version of IDE and the engine library have not been upgraded, and do not forget to upgrade first.



### 2. Reference to the small game fit library

#### TS and JS match method

Starting with 1.8.5 Beta, when creating the example items, the TS and JS projects automatically introduce the small game adapter library JS`“libs/laya.Alipaymini.js”`, as shown in the figure below.

![Figure](/zh/2.x/minigame/alipay-alipay-old-adapter-baidu4-7f6367a0.png) 

The code in the figure:

```html
<!--提供了百度小游戏的适配-->
<script type="text/javascript" src="libs/laya.Alipaymini.js"></script>
```

If it's an old TS or JS project before 1.85, the developer is required.`bin/index.html`Add this code manually to the red box in the diagram, and confirm whether the new version of the engine library is currently in use after 1.8.5 or, if not, replace it with the new engine library, it will be wrong to report when running for failure to find lata. Alipaymini.js.

#### AS3 project adaptation methodology

The AS3 project, after using the new version of the engine library after 1.8.5, only requires the developers to manually add the code to the entrance class, i.e. to complete the introduction of the small game adapter library.

```java
import laya.ali.mini.ALIMiniAdapter;
```


### 3. Initialization small game adaptor library

Since the old project was not initialized at the project entrance at the time it was established, in order to guarantee the successful release of the Ali ' s version of the game, we must start the adaptation library at the game entrance.

**Tips**:*Initialization of the little Ali game is suitable and requires the initialization of the engine.*

#### The TS and JS adaptation methodology is shown in the following graphs:

![Figure](/zh/2.x/minigame/alipay-alipay-old-adapter-baidu5-33ebc466.png) 

The appropriate code for TS or JS items in the figure is as follows:

```typescript
//Initialize small game adaptor library
Laya.ALIMiniAdapter.init();
```

#### Project AS3 project adaptation methodology is illustrated in the following graphs:

![Figure](/zh/2.x/minigame/alipay-alipay-old-adapter-baidu6-d4f5c185.png) 

The appropriate code for AS3 projects in the figure is as follows:

```java
//Ali's little game fits.
ALIMiniAdapter.init(); 
```



### 4. Compiling appropriate code

Completes the addition of the appropriate code, clicks on the compiler or run debugging button (F5) and, if you have no false hint, you can see a three-dimensional cube.

![Figure 2](/zh/2.x/minigame/wechat-ts-old-adapter-2-4efe8377.png) 

> Tips: The fitting code will not be effective unless it is compiled or debuggered.

Closes the running debugging window. You can enter the release section of the little game.

So, the fit-out for the little game is done.

So, to sum up briefly, it's just that when you use the new engine, you can quote the adapter library, the initial adaptation library, the two core steps. Or is it simpler?

Other small games are common to new items. You can see other relevant documents.
