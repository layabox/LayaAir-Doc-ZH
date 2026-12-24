---
title: "Laya Air1.x Micro-Cultural Engine Plugin Use Description"
description: "LayaAir 1.x documentation for Laya Air1.x Micro-Cultural Engine Plugin Use Description."
slug: "wechat/ts/engineplug-in"
---

*IDEversion：1.8.6        Date：2019-11-11*

Starting with version 7.0.7 of the micromail video game, the general engine plugin is open to developers and contains the formal version of the LayaAir 1.0 series and the LayaAir 2.0 series.

The product of the little game engine plugin is used, and when the first game experienced by the player includes the plugin, all games using the same version of the engine plugin are not reloaded and call directly on the engine version of the loaded micro-letter public plugin library.

The engine plugin mode will undoubtedly enhance the user's load experience when playing games, compared to the original model of loading the engines from local packages. And, with the introduction of micro-mails 7.0.7 and later versions, only engine plugins can be used in the future and the engine pool in local packages can no longer be used. This will also reduce engine space in local packages. This will certainly be a major benefit for local bags of geo-gold.

Here we will elaborate on the use of engine plugins.



### 1. Which engine versions are supported by the micro-mail engine plugins

In the micro-mail engine plugin, Layabox provides only the official version of the LayaAir engine.

LayaAir 1.x engine currently supports 1.7.22, 1.8.0, 1.8.1, 1.8.2, 1.83, 1.8.4.

The official version of the future network will be updated in two weeks in sync to the micro-letter plugin. The developers can also update the record by looking at the engine plugin in the micro-credit network to see if the engine version of the plugin has been updated.

**The log update query address for the LayaAir 1.x engine plugin is:**

https://mp.weixin.qq.com/wxopen/pluginbasicprofile?action=intro&appid=wx9170ca1ff6f31088&token=&lang=zh_CN

When you open the link, you can find a column to update the record, as shown in the figure below.

![img](/zh/1.x/wechat/ts-engineplug-in-1-dce104da.png)  

> Note: The earliest version of 1.0.0 in the record is used by engine-to-micro-letter plugin debugs, which the developers ignore.

### #2. The projects created by the old version IDE are suitable

The LayaAir engine plugin library is used and automatically fits whenever the IDE, TS and JS language versions 1.8.6 and above are used, no changes are required from the developers, and the engine plugins are checked for use at the time of publication.

For the AS language project, because the engine library JS is with the project JS. The engine plugin is used on the premise that the engine library is separate from the project library, so for the old AS project, a manual adjustment of the compiler parameters is made. Otherwise, the engine plugin is ticked and the release is misreported.

#### Old AS version items fit

Needs a LayaAirIDE 1.8.6 or higher to open`.laya/tasks.json` Found it. `"args"` field, add a new configuration parameter after the configuration parameters of the field`outlaya=true`, as shown in the figure below.

![Figure](/zh/1.x/wechat/ts-engineplug-in-10-e433dbd4.png) 

Once the information on the compilation configuration is saved and compiled again, the engine will be separated from the project JS.



### 3. How to use engine plugins

#### #3.1 Download the IDE version of the support engine plugin

At the start of the LayaAir IDE 1.8.6 beta version, the IDE distribution function contains modules for engine plugins. To facilitate rapid use of engine plugins by developers, developers must upgrade versions of IDE to 1.8.6 beta or higher.

The download address for LayaAir IDE is: [https://ldc.layabox.com/layadownload/?type=layaairide](https://ldc.layabox.com/layadownload/?type=layaairide) 

#### #3.2 Ticking for release in LayaAirIDE

Check when the developers release a microscopic game in LayaAirIDE`是否使用引擎插件`, which is shown in the figure below.

![Figure](/zh/1.x/wechat/ts-engineplug-in-2-0e119b66.png) 

Checks, and the release of the micro-mail version of the game automatically configures the relevant configuration of the engine plugins. Then it is as good as the normal release of the little game.

Here, let's explain to developers what we've done with IDE after the ticking.

##### #3.2.1 Auto-generated local directory of engine plugins

We'll find that the post-distribution micro-play directory is one more than the non-engine plugin.`laya-libs`Catalogue. The figure below shows.

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-5-fccea0e2.png) 

This one's extra.`laya-libs`The directory is the local directory of the engine plugins, which is used to accommodate the version below the micro-mail 7.07. If the player's micro-mail is low, the engine plugin directory in the local package is automatically used.`laya-libs`, if it is a micromail version of 7.0.7 and above. This directory is not useful.

If we don't think about using a version below 7.07, would it be possible to delete the directory to reduce the size of the local package? If we want to delete the directory, we need to put it in the game.json.`"path"`Delete the field. This will achieve the goal of reducing the package. But we do not recommend that you delete it at this stage, after all, the low version of micro-broadcasting is not as fast as it is, and for compatibility, keep it for a while.

##### 3.2.2 Modification of game.json

Except for one more.`laya-libs`, IDE also modified the game.json. The plugins are used here.

![Figure](/zh/1.x/wechat/ts-engineplug-in-6-eff8e7f1.png) 

We can see a lot of plugins (plugs) configuration in game.json.

```
version字段的内容是版本号，字段必须保留
provider是引擎插件提供者appId，千万不要动这里。
path字段，如果不考虑兼容7.0.7以下的用户和不需要使用本地版插件进行调试，可以删除本字段。
```

If you want to use engine plugins, it would be better if the information here in Plugins were not modified manually, and IDEs were generated automatically at the time of release, which would affect the use of engine plugins.



### #4, configuration in the micro-message developers tool

#### 4.1 Debug Base Version

The CVD tool, which will allow the use of engine plugins in the CVD tool, will need at least 2.9.0 versions of the debugger base, and above, to enable the use of engine plugins in the CVD tool. 

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-7-ac70157c.png) 

#### 4.2 When to use local plugins

There is one option in the local settings `使用本地的插件`, normally not ticked. As shown in the figure below.

![Figure](/zh/2.x/minigame/wechat-ts-engineplug-in-8-83709189.png) 

When not ticked, the default is the micro-width game built-in public-use engine plugin library provided by the engine, which is only read locally in version below 7.0.7`laya-libs`The engine bank under the directory.

Once ticked, it's only local.`laya-libs`The engine library under the directory is no longer used in the public version engine plugin library built into the micro-wire game.

Unless it is suspected that a public version may exist, a local plugin will have to be ticked to check the problem by comparing the local to the public version, or a locally modified version will be used by the BPG. (Regardlessly, the engine plugin library will only upload a steady version of the LayaAir engine and will not be synchronized to the engine plugin library until one or two weeks after the network is updated)





### 5、FAQ

#### 5.1. Which engine reservoirs are included in the plugin engine?

The micro-letter plugin engine is not all of the engine library in the network.

The LayaAir 1.x engine includes a library of:

```
laya.ani.min.js
laya.core.min.js
laya.d3.min.js
laya.d3Plugin.min.js
laya.device.min.js
laya.filter.min.js
laya.html.min.js
laya.particle.min.js
laya.pathfinding.min.js
laya.tiledmap.min.js
laya.ui.min.js
laya.webgl.min.js
laya.wxmini.min.js
```

For these, developers know that there is no need for too much to do, how to develop or how to develop without plug-in. Even if they don't know what the engine plugins contain, they don't affect their use. LayaAir automatically identifies which libraries belong to the engine plugin.

#### 5.2. Can engine plugins be used in open domain?

Engine plugins are not currently available in the open domain. Perhaps in the future, the game team associated staff are already checking the functions. The time of rollout allows attention to the information and documentation of the micro-play.

#### 5.3. Is there anything to notice about the old version of LayaAir engine using engine plugins?

With regard to engines, note must be taken of the need to use the official version, which version numbers are specified, as described here.

On IDE, it has to be upgraded to > = 1.8.6 version.

1. The release of the micro-letter engine plugin project, which may encounter a MD5 validation problem on the micro-letter developers tool, requires the developers themselves to manually modify the library references in the index.html file under the bin directory of the laca project, which was originally modified to libs/min/laya.core.js.

2. To avoid the same problem with QQ, reference changes are also recommended when issuing the QQ Engine Plugin project.

3. Please refer to this if there is a problem with the distribution of the catalogue structure[Solutions](https://ask.layabox.com/question/47984)Please provide feedback at the Forum to see if problems encountered can be solved and if not solved

The other engines are well matched to IDE, and will operate on this document.
