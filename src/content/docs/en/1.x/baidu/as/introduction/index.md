---
title: "Introduction to 100-degree little games"
description: "LayaAir 1.x documentation for Introduction to 100-degree little games."
slug: "baidu/as/introduction"
draft: true
---

> Author: charley

##### First of all, what do we need to know about a 100-degree game?

The official explanation for the little game is:

> A 100-degree game is a class of 100-degree small programs that play by the point, without downloading the installation, and experience easy, and can play with people within 100-degrees, such as PKs, perimeters, etc.

It's a game of H5.

How do you explain that? It starts with the definition of H5...

Usually, H5 is considered to be the acronym of HTML5, but in the eyes of the developers, HTML5 is just a WEB technical standard, which meets this standard, and the game that can be run in a browser is HTML5. More people know little about technology. For ease of understanding, games that are called H5 games that do not have to be downloaded and people call mobile page tours.

A 100-degree game does not run in a browser, nor in a browser, but in a 100-degree APP, Runtime. Although the 100-degree game interfaces fit most Canvas and WebGL, they have instantaneous features of HTML5 that do not need to be downloaded. Clearly, 100-degree games are not standard HTML5 games by definition.

**Well,**How can a game that can be developed still run in a browser?

#### Can developers only develop with an open API with a 100-degree game?

With these two questions in mind, we will continue with the presentation.

As you know, the LayaAir engine is a full platform engine based on HTML5, and since it's a full platform, it certainly doesn't miss the 100-degree game!

So, on the day the 100-degree game is released, the LayaAir engine has also launched a suitable mix for developers. Since version 1.8.0, developers have downloaded the latest version of the engine or IDE, and only need to initialize the matching program by following the appropriate curriculum document to match the HTML5 game project seamlessly with the 100-degree game.

In this way, projects developed through the LayaAir engine can run not only in the browser, but also in the platform of 100-degree games, or packaged into the APP (iOS and Android).

Perhaps the developers would like to know that since 100-degree games are not HTML5,

#### What difference does development require attention?

If it's developed using 100% official API, there's something to note, such as not supporting Dom and BOM, having only one canvas for the little game, not Eval, not XML, etc....

But,

For the developers of the LayaAir engine, it is not necessary to deliberately understand what the difference is, but to develop it according to the normal LayaAir engine development rules.

> Note: A 100-degree game, although a small program, is not equivalent to a small program, and API is different. The LayaAir engine does not support the development of a 100-degree program.

#### **The development of small games requires a few attentions:**

##### 1, unlike LayaAir 1.X, LayaAir 2.X no longer needs manual play-combin code

##### 2. When the development is complete, click directly on the project release button, which can be posted on one key to the 100-degree small game item.

![Figure 1](/zh/2.x/minigame/baidu-as-novice-baidu-000e95bc.png)  

Highlights, through file extraction, you can extract files from the project ' s 5M or 10M100-degree local package directly to the 100-degree play item directory at the time of release.



For other little game development notes and related experiences, please see other LayaAir small game files.



Also, it is strongly recommended to look at 100-degree video games official documents, and the LayaAir engine documents are more engine-related, and of course mixes some of the applications of the little game interfaces, but a closer look at the 100-degree official files is certainly correct.



The links are as follows:

[https://smartprogram.baidu.com/docs/game/tutorials/tutorials/tutorials/](https://smartprogram.baidu.com/docs/game/tutorials/tutorials/tutorials/)
