---
title: "Introduction to the small game distribution tool and small game directory"
description: "LayaAir 1.x documentation for Introduction to the small game distribution tool and small game directory."
slug: "wechat/js/publishing-tools"
draft: true
---

> Author: charley
>
> This document is based on the LayaAirIDE 1.7.19.1beta version

### 1. IDE release function introduction

Click the release button and select the micro-mail game, as shown in figure 1.

![Figure 1](/zh/2.x/minigame/wechat-ts-publishing-tools-1-58594d48.png) 

(Figure 1)

##### About publishing directories

The source directory is easier to understand than the release directory, usually by default. If the directory changes by copying the directory, check if the directory is correct.**The directory path does not allow spaces, Chinese and Chinese symbols, etc., otherwise the release will fail.**

##### Exclude the role of documents

There are often developers who don't understand. When you select a list that is good for exclusion, the files in the directory are not not published, but not compressed. When you do, all the compressed options are ticked and then you skip the files in the list.

##### Compress and Version Management

The compressed options are enabled by ticking and using them specifically because they are more intuitive and can be tried on their own, with less introduction. It needs to be explained that once enabled, it takes time. The entire release time is extended. And, without ticking the option to enable version management, every release is compressed for all files that are not excluded. So, if only partial updates are made.**, it is recommended that version management be enabled, so that only updated versions are compressed.**

If there are developers with better third-party compression tools, you can not check IDE own compression tools through the bottom.`后续执行脚本`Function, to perform custom command line tools or scripts, to compress with tools that you like.*You can also recommend a very good tool to Charlie.*）

##### About copying files

For example, a local package directory has been planned in the project, so the local package directory can be copied directly into the project directory of the little game by copying the two options. Of course, the files in the root directory are still processed manually. For this, the tool group is still optimizing and the subsequent version can be solved.

### 2. Introduction to the little game after the release

![img](/zh/2.x/minigame/wechat-ts-publishing-tools-2-31072c5e.png)  

(Figure 2)

#### `code.js`Project document and `libs` Engine Bank Directory

The libs directory is usually not copied into the play directory, because, for the window domain, the entire game item and the reference library have been combined in code.js. But if TS and JS projects are not quoted in index.html, they are cited in the project or in the AS project in require. That doesn't fit in code.js. At this point, it is done manually for the library that you use, especially for third parties.

#### `res`Resource Directory

Res is the default resource directory, and due to the limitations of the initial package, it is recommended that the content of the initial package be planned and preferably placed under a single directory to facilitate the removal of the initial package.

This document will merge js into a JS.

#### `game.js`The entry file for the micro-mail game

This is where you want to introduce the JPS files and the adaptor library. The IDE project was created well, and normally there is no need to move.

#### `game.json` Profile for small game

Developer tools and clients need to read this configuration to complete the interface rendering and attribute settings. For example, the vertical screen direction of the screen, the display of the status bar, the sub-package of the little game, etc. are all configured here.[View development documents for the micro-message game](https://mp.weixin.qq.com/debug/wxagame/dev/index.html?t=2018115)。

#### `project.config.json`Project Profile for Small Game

The document includes some information on the small game items, which can be edited directly here if you wish to modify information such as psid.

> The project parameter libVersion must be game value, and this is usually not wrong. But, in the event of a normal release in LayaAirIDE, and also citing the right mixer library, it is possible to check if the value in libVersion is game value, if it is still wrong in the developers ' tool.

#### `weapp-adapter.js` A microplayer library file

The release tool of LayaAirIDE is automatically quoted when it is issued.
