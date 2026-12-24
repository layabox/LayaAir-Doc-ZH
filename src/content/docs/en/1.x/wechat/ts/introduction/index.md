---
title: "Introduction to the micro-game"
description: "LayaAir 1.x documentation for Introduction to the micro-game."
slug: "wechat/ts/introduction"
draft: true
---

> Author: charley

##### First of all, what do we need to know about the microscopic game?

The official explanation for the little game is:

> The micro-wet game is a kind of micro-programme, which is a game of dots, which does not have to be downloaded for installation, which is easy to experience, and can be played with friends in the micro-wet, such as PK, perimeter view, etc.

It's a game of H5.

How do you explain that? It starts with the definition of H5...

Usually, H5 is considered to be the acronym of HTML5, but in the eyes of the developers, HTML5 is just a WEB technical standard, which meets this standard, and the game that can be run in a browser is HTML5. More people know little about technology. For ease of understanding, games that are called H5 games that do not have to be downloaded and people call mobile page tours.

The operating environment of the micro-wire game is not a browser, nor can it run in the browser, but rather a Runtime in the micro-mail APP. Although the interfaces of the micro-width game are compatible with most Canvas and WebGL, they have instant-to-play HTML5 features that do not need to be downloaded. Clearly, micro-widden games are not standard HTML5 games by definition.

**Well,**How can a game that can be developed still run in a browser?

#### Can the developers only use the open API of the micro-wire game?

With these two questions in mind, we will continue with the presentation.

As you know, the LayaAir engine is a full platform engine based on HTML5, and since it's a full platform, it certainly doesn't miss the little game!

So, on the day of the release of the micro-Credit Game, the LayaAir engine also launched a suitable collection of micro-Certificate games for developers. Starting with version 1.7.14, developers download the latest version of the engine or IDE, and only need to initialize the fit-out program according to the appropriate curriculum document to match the HTML5 game with the micro-Certificate.

In this way, projects developed through the LayaAir engine can run not only in the browser, but also in the platform of the micro-wite game, or packaged into the APP (iOS and Android).

Perhaps the developers want to know that since the micro-game is not HTML5,

#### What difference does development require attention?

If we use the official API development, there's something to be noticed, such as not supporting Dom and BOM, having only one canvas for the little game, not Eval, not XML, etc....

But,

For the developers of the LayaAir engine, it is not necessary to deliberately understand what the difference is, but to develop it in accordance with normal LayaAir engine development rules. Once the development is complete, you can click directly on the project release button and post one key to the micro-record. As shown in figure 1.

![Figure 1](/zh/2.x/minigame/wechat-ts-novice-7-1769ed3c.png)  

(Figure 1)

So the LayaAir engine project, after a key release, all of which can run in the micro-fiche environment? Theoretically, it can be supported unless a third-party library that does not support a small game is used, or if the bottom of the micro-wire game itself has a BUG, such as a mask that is not initially supported by cacheAs, and is supported by official communication with small game technology, but some machine micro-record versions are not updated to the restored version, and there may be problems, and if there is a flower screen, it is mostly because cacheAs is used, so caution is recommended to use the mask and cacheAs.

Also because the microsatellite game does not allow engines to control the size of Canvas. The size of the small game canvas is automatically stretched. This will result in invalidity of the LayaAir component matching mode, which is recommended to use a crossedauto or full matching mode.

For old projects that have been developed using the LayaAir engine, the project is now in the process of being launched.**Replace the latest version of the engine library**, by calling MiniAdpter.init() before the main program entrance, to initialize the fit-out program, you can perfectly support the micro-message game.

**Adapting initialization of AS3**

```java
//Fits for the initial micro-message game for version AS3
MiniAdpter.init();
//Initialize Engine
Laya.init(1136,640);
```

**TypeScript or JavaScript versions fit for initialization:**

```javascript
//Fits for TS or JS versions of initial microscopic games
Laya.MiniAdpter.init();
//Initialize Engine
Laya.init(1136,640);
```

> Tips: The old project is suitable for presentation with a dedicated document and is welcome to visit.



For other information about the game itself, go directly to the game's official file.

[https://developers.weixin.qq.com/minigame/dev/index.html](https://developers.weixin.qq.com/minigame/dev/index.html)

It is strongly recommended to look at the minor game official files, and the LayaAir engine documents are more engine-related, and of course they mix some of the minor game interfaces with the application descriptions, but a closer look at the official files is certainly correct.
