---
title: "Mini game release"
description: "Mini games first came from WeChat, and the popularity of WeChat mini games began to drive other platforms to follow suit."
slug: "released/minigame"
---

<span id="一什么是小游戏"></span>

## 1. What is a mini game?

Mini games first came from WeChat, and the popularity of WeChat mini games began to drive other platforms to follow suit.

So what exactly are mini-games?

The official explanation of WeChat Mini Games is:

:::note

WeChat Mini Game is a category of micro-programmes, which means play by dot, do not download installation, experience easy, and play with friends in the micro-letters, such as PK, Periscope, etc.
:::

The core of its apparent experience is: no need to download and install, just click and play. As for the friend relationship chain, not all mini-games on all platforms are suitable for promotion using relationship chains.

> Other features will be described in other sections.

What we need to know is that although most platforms continue the naming of WeChat mini games, also called XX mini games, there are also other names, such as Huawei and Xiaomi, both called XX quick games.

No matter what the name is, the basic experience and features of each platform are similar, so we can generally refer to these as small games.



<span id="二小游戏与html5的差异"></span>

## 2. Differences between mini games and HTML5

There is no need to download and install, just click and play. Isn’t it also possible with HTML5? How is it different from mini games?

<span id="21-运行底层的差异"></span>

### 2.1 Differences in running underlying layers

HTML5 links are usually run directly from the browser or webView.

When released into an APP, the LayaAir engine supports the self-developed Runtime underlying engine written in C++ to run the LayaAir engine project.

The principle of mini-games is similar to the mechanism of LayaAir releasing Native APP. It also uses the platform's built-in Runtime to be compatible with Canvas and WebGL interfaces, thereby achieving a click-and-play experience without downloading and installing HTML5.

Therefore, strictly speaking, mini-games are not HTML5 games because mini-games do not support all HTML5 standards and graphics API interfaces.

Of course, the LayaAir engine has been adapted to mainstream mini-game platforms. Developers using the LayaAir engine to develop projects can directly release them as mini-game products without modification.

<span id="22-包体的差异"></span>

### 2.2 Differences in package bodies

HTML5 resource packages and codes need to be loaded through the network before use.

The code package of the mini game must be placed on the mini game platform. By uploading and reviewing the code package of the mini game, the platform can strengthen the supervision of intellectual property rights and other benefits.

From a technical point of view, the size control of the mini-game code package and resource package allows developers to control the size of the project package according to the rules of the mini-game, ensuring that the game loading experience does not take too long.

<span id="23-缓存与其它小游戏接口"></span>

### 2.3 Cache and other mini-game interfaces

In addition to the above introduction that is closely related to the game itself, in fact, the greater benefit of mini-games is that they provide more open interfaces than HTML5, such as more device interfaces, AI interfaces, payment interfaces, advertising interfaces, cache file management interfaces, Friend relationship link interface and so on.

<span id="24-发布模板的设置"></span>

### 2.4 Publishing template settings

A developer can create a building-templates/platform name in the project directory, e. g. buld-templates/web, etc., where the contents are copied into the output directory. In the case of a json file, the contents are combined. For example, the buld-templates/ wxgames place a game. json, and the {showStatusBar: true}, the last key.json file will be added and the last key. json other key values in the engine template will be retained.



<span id="三layaair适配哪些小游戏平台"></span>

## 3. Which mini game platforms is LayaAir suitable for?

LayaAir 3.0 is currently adapted to the following platforms:

- #### [WeChat Mini Game](/released/minigame/wechat/)

- #### [Douyin mini games](/released/minigame/bytedance/)

- ####  [OPPO Mini Game](/released/minigame/oppo/)

- #### [vivo mini game](/released/minigame/vivo/)

- #### [Xiaomi Quick Game](/released/minigame/xiaomi/)

- #### [Alipay mini game](/released/minigame/alipaygame/)

- #### [Taobao Mini-Games](/released/minigame/tbgame/)

- #### [Chinese](/released/minigame/huawei/)

- #### [Beep, mini game.](/released/minigame/bilibili/)

