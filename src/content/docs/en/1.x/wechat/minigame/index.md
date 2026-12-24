---
title: "LayaAir Micro-Cultural Fit-to-Teacher"
description: "LayaAir 1.x documentation for LayaAir Micro-Cultural Fit-to-Teacher."
slug: "wechat/minigame"
draft: true
---

We got a little video game coming up. The LayaAir engine is ready for the bottom.**Projects developed previously using LayaAir only need to initialize the fit-out program, without changing other project codes and seamlessly matching micro-trust games**Quick start the little game.

	It's not the first time that a person is in a state of emergency, but it's the only way.**The microscopic game operating environment is not a browser**The interface is compatible with most Canvas and WebGL, but there are also inconsistencies:

	Dom, Bom API not supported

	Only one canvas.

	Unsupported eval

	The network uses a secure domain name

	The package must not exceed 4M.

	Support file cache, but not more than 50M

	XML not supported (LayaAir engine provides a fit-out programme)

	For more details please refer to official documents Address:https://mp.weixin.qq.com/debug/wxadoc/dev/api/

	The LayaAir engine fits these differences in detail, and the developers need not pay particular attention, but simply use the LayaAir engine for normal development and then post it as a small game.



## The old project matching process:

**AS3 projects:**

1. Replace the AS3 engine library (in the case of versions 1.7.13 and above, simply copy the wx library separately)https://ldc.layabox.com/layadownload/?type=layaair-LayaAir

![img](/zh/1.x/wechat/minigame-res-1-aae87fff.png) 

2. Call MiniAdpter.init() Initial adaptation program before Laya.init.

![img](/zh/1.x/wechat/minigame-res-2-cca830cb.png) 



**JS, TS project:**

1. Downloads the latest library, citing lata.wxmini.js download address:https://ldc.layabox.com/layadownload/?type=layaair-LayaAir

2. Before Laya.init, call the Laya. MiniAdpter.init() initial adaptation program.

![img](/zh/1.x/wechat/minigame-res-3-34d96f92.png) 



## New project development

New game items with IDE

![img](/zh/1.x/wechat/minigame-res-4-b33e5172.png)



## Test little game

The application developed by LayaAir can be tested in a way (the microscopic game development tool may not yet be fully open): 

1. Download micro-web developers tool, select applet items

![img](/zh/1.x/wechat/minigame-res-5-eaa5a198.png) 

2. New Applet Item



![img](/zh/1.x/wechat/minigame-res-6-0e51111d.png) 

 

3. Delete all original files

4. Copy application and small game configuration files (for the time being, it is expected that the new version of the micro-mail tool will automatically be generated)

![img](/zh/1.x/wechat/minigame-res-7-9d091788.png) 

The document is structured as follows:
**res** It's some of the resources that the game uses, local resource directories, small programs that allow a 4M package for each game. We can put preloaded loads of slides in the local area. Most of the resources need to be loaded from the outer web, and then we can write the loaded files into the local storage and call on the second start.![img](/zh/1.x/wechat/minigame-res-8-a5638aec.png)
**game.js**It's a little game start-up entrance file.

![img](/zh/1.x/wechat/minigame-res-9-a2e60b91.png) 

**game.json**is a project configuration file that configures the game ' s horizontal screen, network request parameters, etc. (micro-supplied) 

![img](/zh/1.x/wechat/minigame-res-10-52f5fc0d.png) 

**MiniAS3.max.js**For applications, if it's a Ts and js project, it would be better to use tools to synthesize all js into a js, otherwise there might be a citation error.

**project.config.json**Project documents (officially provided by micro-credit)

**weapp-adapter.js**It's a little game library. 

 

The effects are as follows:

![img](/zh/1.x/wechat/minigame-res-11-ea0b474b.png) 



**If you can't show it sometimes, you can try to clear the cache.**

![img](/zh/1.x/wechat/minigame-res-12-cf032e7d.png)
