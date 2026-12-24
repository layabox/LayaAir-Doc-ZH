---
title: "Laya Air2.x Micro-Cultural Engine Plugin Use Description"
description: "LayaAir 2.x tutorial on Laya Air2.x Micro-Cultural Engine Plugin Use Description."
slug: "minigame/wechat/ts/engineplug-in"
---

*IDEversion：2.4.0beta        Date：2019-11-11*

Starting with version 7.0.7 of the micromail video game, the general engine plugin is open to developers and contains the formal version of the LayaAir 1.0 series and the LayaAir 2.0 series.

The product of the little game engine plugin is used, and when the first game experienced by the player includes the plugin, all games using the same version of the engine plugin are not reloaded and call directly on the engine version of the loaded micro-letter public plugin library.

The engine plugin mode will undoubtedly enhance the user's load experience when playing games, compared to the original model of loading the engines from local packages. And, with the introduction of micro-mails 7.0.7 and later versions, only engine plugins can be used in the future and the engine pool in local packages can no longer be used. This will also reduce engine space in local packages. This will certainly be a major benefit for local bags of geo-gold.

Here we will elaborate on the use of engine plugins.



## 1. Which engine versions are supported by the micro-mail engine plugins

In the micro-mail engine plugin, Layabox provides only the official version of the LayaAir engine.

LayaAir 2.x Engine, currently in support of 2.0.1, 2.0.2, 2.1, 2.1.1, 2.2.0.

The official version of the future network will be updated in two weeks in sync to the micro-letter plugin. The developers can also update the record by looking at the engine plugin in the micro-credit network to see if the engine version of the plugin has been updated.

**The log update query address for the LayaAir 2.x engine plugin is:**

https://mp.weixin.qq.com/wxopen/pluginbasicprofile?action=intro&appid=wx70d8aa25ec591f7a&token=&lang=zh_CN

When you open the link, you can find a column to update the record, as shown in the figure below.

![img](/zh/2.x/minigame/wechat-ts-engineplug-in-1-7097e94e.png) 

> Note: The earliest version of 1.0.0 in the record is used by engine-to-micro-letter plugin debugs, which the developers ignore.



## #2. The projects created by the old version IDE are suitable

The LayaAir engine plugin library is used, and is automatically equipped as long as the project was created using version 2.4.0 and above IDE, without any modification by the developers, and as long as the engine plugins were ticked at the time of release.

For old projects, the TS and JS language projects also do not require any modification by the developers, starting with version 2.4.0 of IDE, which is automatically matched when compiled and released.

The AS project created by the previous version of LayaAir IDE 2.2.0, because the engine library JS is linked to the project JS. The engine plugin is used on the premise that the engine library is separate from the project bank, so that for the old AS project, the compiler parameters are manually adjusted. Otherwise, it is wrong when it is released.

### Old AS version items fit

If your item was created before version 2.2.0 IDE, you need to open the item before version 2.4.0 or higher.`.laya/compile.js` Check it out.`asconfig.json;`Adding Configuration Parameters Later`outlaya=true;`As shown in the figure below.

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-10-c6fefcba.png) 

Once the information on the compilation configuration is saved and compiled again, the engine will be separated from the project JS.



## 3. How to use engine plugins

### #3.1 Download the IDE version of the support engine plugin

At the start of the LayaAir IDE 2.4.0 beta version, the IDE distribution function contains modules for engine plugins. To facilitate the developers ' quick access to engine plugins, the developers must upgrade the IDE to 2.4.0 beta or higher version.

The download address for LayaAir IDE is: [https://ldc2.layabox.com/layadownload/?type=layaairide](https://ldc2.layabox.com/layadownload/?type=layaairide) 

### #3.2 Ticking for release in LayaAirIDE

Check when the developers release a microscopic game in LayaAirIDE`Whether to use engine plugins`, which is shown in the figure below.

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-2-1f255685.png) 

Checks, and the release of the micro-mail version of the game automatically configures the relevant configuration of the engine plugins. Then it is as good as the normal release of the little game.

Here, let's explain to you what LayaAir IDE did after the check.

#### #3.2.1 Auto-generated local directory of engine plugins

We'll find that the post-distribution micro-play directory is one more than the non-engine plugin.`laya-libs`Catalogue. The figure below shows.

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-5-fccea0e2.png) 

This one's extra.`laya-libs`The directory is the local version of the engine plugin, which is used to accommodate the version below the micro-mail 7.07. If the player's micro-letter is a low version, the local package plugin directory is automatically used.`laya-libs`. This directory will not be used.

If we don't think about matching version users below 7.07, then can we delete the directory to reduce the size of the local package? Yes, if we delete the directory, put it in the game.`"path"`Delete the field. That would achieve the goal of reducing the package. But we would not suggest that you delete it at this stage, after all, the low version of micro-information is not as fast as it is, and for compatibility, keep it for a while.

#### 3.2.2 Modification of game.json

Except for one more.`laya-libs`, IDE also modified the game.json. The plugins are used here.

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-6-afeba8e2.png) 

We can see a lot of plugins (plugs) configuration in game.json.

```
version字段的内容是版本号，字段必须保留
provider是引擎插件提供者appId，千万不要动这里。
path字段，如果不考虑兼容7.0.7以下的用户和不需要使用本地版插件进行调试，可以删除本字段。
```

If you want to use engine plugins, it would be better if the information here in Plugins were not modified manually, and IDEs were generated automatically at the time of release, which would affect the use of engine plugins.



## #4, configuration in the micro-message developers tool

### 4.1 Debug Base Version

The CVD tool, which will allow the use of engine plugins in the CVD tool, will need at least 2.9.0 versions of the debugger base, and above, to enable the use of engine plugins in the CVD tool. 

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-7-ac70157c.png) 

### 4.2 When to use local plugins

There is one option in the local settings `Use local plugins`, normally not ticked. As shown in the figure below.

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-8-83709189.png) 

When not ticked, the default is the micro-width game built-in public-use engine plugin library provided by the engine, which is only read locally in version below 7.0.7`laya-libs`The engine bank under the directory.

Once ticked, it's only local.`laya-libs`The engine library under the directory is no longer used in the public version engine plugin library built into the micro-wire game.

Unless it is suspected that a public version may exist, a local plugin will have to be ticked to check the problem by comparing the local to the public version, or a locally modified version will be used by the BPG. (Regardlessly, the engine plugin library will only upload a steady version of the LayaAir engine and will not be synchronized to the engine plugin library until one or two weeks after the network is updated)





## 5、FAQ

### 5.1. Which engine reservoirs are included in the plugin engine?

The micro-letter plugin engine is not all of the engine library in the network.

The LayaAir 2.x engine includes a library of:

```typescript
laya.ani.js
laya.core.js
laya.d3.js
laya.html.js
laya.particle.js
laya.ui.js
laya.webgl.js 	//Only pre-LayaAir2.1.0 version exists
laya.d3Plugin.js	//Only pre-LayaAir 2.0 version exists
laya.filter.js 		//Only pre-LayaAir 2.0 version exists
```

For these purposes, developers know that the follow-up may change, and there is no need to worry about how to develop or how to do it without plug-in. Even if you do not know what the engine plugins contain, it does not affect their use. LayaAir automatically identifies which libraries belong to the engine plugin. If not in the plugin library, the engine also automatically handles reference relationships.

### 5.2. Can engine plugins be used in open domain?

Engine plugins are not currently available in the open domain. Perhaps in the future, the relevant staff of the micro-play support team are already measuring the functionality. The time of roll-out allows attention to the message and documentation of the micro-trust game.

### 5.3. Is there anything to notice about the old version of LayaAir engine using engine plugins?

With regard to engines, note must be taken of the need to use the official version, which version numbers are specified, as described here.

On IDE, it has to be upgraded to > = 2.4.0.

The other engines are well matched to IDE, and will operate on this document.
