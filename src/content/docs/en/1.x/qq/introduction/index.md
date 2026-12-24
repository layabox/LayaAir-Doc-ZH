---
title: "QQQ play Basic Introduction and Game Release"
description: "LayaAir 1.x documentation for QQQ play Basic Introduction and Game Release."
slug: "qq/introduction"
---

![Figure](/zh/1.x/qq/introduction-1-f8834bb7.png)

The little game of micro-message is hot out in the world, but it's not much to know about QQ. This is going to be a basic introduction.

### 1. The socialization of the game

The QQQ game, which is preceded by a cell phone QQ, operates with a self-researched Runtime bottom engine, Bricks, with a distinctly socialized playlike feature from the current game positioning.

With 800 million eco-traffic mobile phone QQ. QQ plays a strong social relationship based on the cell QQ, basically 50 seed users can do 50,000 DAUs. Research and development firms that have come to the game have learned. On the way online, social relationships of seed users alone have quickly accumulated into tens of millions of users and millions of daily lives.

### Two or two heavy-weight entrances 

1.11 The QQQ on the cell phone opens the Greyscale entrance of [QQQ play play], which means that only lucky players can see it. When the portal is open, all QQ users can see it. According to the inside news, it's about March/April. Let's get to the bottom of the entrance by seeing the lucky players at the Greyscale entrance.

In the area of portals,**Have fun.**The entrance to the APP**Game**The entrance to the centre is at the same level, and the level of the entrance is also strong enough in the cell phone QQ.

![Figure](/zh/1.x/qq/introduction-2-9094dbf7.png) 

Besides, it's from the friendship meeting. **+** This is an important portal for social communication.

![Figure](/zh/1.x/qq/introduction-3-893d441a.png) 

### Three, play a little HTML5 game?

Play a game platform is run using the Runtime engine Bricks, self-researched by mobile QQ. By providing engine-level API, it is used on the upper level for JavaScript interfaces. While directly available through JS, these interfaces cannot be run in browsers because they are currently not compatible with HTML5. They can only be debuggered under the MAC system.

Layabox, who took the lead in completing full support for the Bricks engine in August 2017, has been actively communicating with the Bricks engine team to promote the integrity and optimization of the Bricks engine. Therefore, the developer of the LayaAir engine can safely use the LayaAir engine to develop a game with the IDE tool, conduct daily development calibrations in the HTML5 browser environment, and when the product is completed, the final version can be tested in the Bricks engine environment.

The national fun fight, which has now been online, and some of the forthcoming self-research and proxy products, have been developed directly from the LayaAir engine, culminating in the completion of the entire research and development process by replacing the appropriate library of the Bricks engine to achieve the full platform ' s online goal.

### Four, develop a game. What's the preparation?

- **Engines and development tools**

The development of the LayaAir engine and IDE is a necessity. The Bricks engine is currently available only at the engine interface level and the development tool is not yet available.

- **Certification Developer**

Prepare a publicly used developer QQ, which is the only document to manage the game. Then log into the game development platform.[http://hudong.qq.com/](http://hudong.qq.com/)) Certification becomes a developer. However, you have to open up a summary of the certification process until around Spring Festival.

### 5- Play a game using the LayaAir engine, whether or not it's different.

The current version of the game is fully supported by the LayaAir engine, such as the core package of the engine, the animation package (including spine and DragonBones animations, animated drawings, time-axis animations, etc.), the UI package, and even the frame synchronization of the Bricks engine, supported by the LayaAir engine.

Here in the Game Package, playing a game is also a local package + network dynamic load similar to the micro-wire game. But a micro-wire game can only be a local package of 4M, and playing a game allows a maximum of 10M, which means that all HTML5 pre-loadings can now be placed directly in the local package, because the current HTML5 first screen loads barely exceed 10M, which is also good news for the HTML5 game to be quickly transplanted to play a game.

### 6. Develop and disseminate workflow attention

- ## Develop the process

In the development process, it is sufficient to develop and debug daily and to use directly the development workflow of the LayaAir engine.

However, small partners developed using AS3 need to pay particular attention when developing a play game, and since the engine bank will be replaced by a suitable library supporting the Bricks engine at the time of release, any code that they write must be placed in a src directory, even if they add their own additional reference library. It must be placed in a src directory, otherwise the IDE distribution tool will be wrong in the process of replacing the appropriate library.

- # # release process

With regard to project publishing, the IDE built-in play-and-play game distribution function, whether new or old, can be posted directly to the Xcode project of the Bricks engine and automatically matched to play a game.

![img](/zh/1.x/qq/introduction-4-3be5ab87.png) 

> Since the Bricks engine debugging environment only supports the MAC system, in the windows environment, IDE can only be published in an empty directory, and all files in the manual coppy distribution directory are posted in the Xcode project of the Bricks engine under the MAC system.

- ## # modification in the Xcode project before debug

The project file and engine adapter library are posted in the Xcode project of the Bricks engine and cannot be debuged directly.

The appropriate library JS has two, one of which is the Leaforq.js, which is a mandatory adaptation library that supports the Bricks engine version. The other is domparserinone.js, which is introduced if the bitmap font is used, otherwise it is not quoted.

The TS and JS versions, in addition to the engine adaptor library, usually have an IDE-exported UI code JS, and a project JS.

![img](/zh/1.x/qq/introduction-5-0bcb08bc.png)

The AS3 version, in addition to the engine adaptor library, has only one JS file, as shown in the following graph:

![img](/zh/1.x/qq/introduction-6-36786e5a.png)

After all, you can debug the Bricks engine environment. Specific debugging methods allow you to view the official Bricks engine debugging documents:

[http://hudong.qq.com/docs/engine/introduce/safari_debug.html](http://hudong.qq.com/docs/engine/introduce/safari_debug.html)
