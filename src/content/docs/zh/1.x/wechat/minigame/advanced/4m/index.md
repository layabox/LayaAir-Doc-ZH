---
title: "WeWChat 游戏 4M 本地软件包使用"
description: "LayaAir 1.x 文档，介绍WeWChat 游戏 4M 本地软件包使用。"
slug: "wechat/minigame/advanced/4m"
draft: true
---

通常当我们开发项目时,我们将直接使用本地路径。例如,示例中引用的本地路径。

```javascript
Laya.Texture2D.load("res/layabox.png");
```

如果一个项目的目录大小不超过 4MB, 获取本地资源会很好 。

然而,

一旦超过此限制, 便不再允许上传, 且不进行真正的机器预览 。

那么,如果我们的 **项目大于4M?**

我们需要规划资源目录,该目录分为两种模式:当地装货和网络动态装货。

在当地装载计划中,我们只放一些预先加载的必要材料,例如加载页面使用的背景和图形,以及条目文件和必要的配置文件。一句话,它不超过4M。

> 提示:应该指出的是,WeChat游戏不允许联署材料被动态装入。 因此,联署材料必须放在 4M 套件中。 也就是说,联署材料加上基本配置文件必须低于 4M 。 应该优化/简化。



**如何处理网络的动态装入**当地与 `load()` 使用该方法之后 `URL.basePath` .

例如:

```javascript
material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
box.meshRender.material = material;
Laya.URL.basePath = "https://XXXX.com";//Please change XXXX to your real Web site :
//Under this, use load function resource again. URL will be add automatically. Dynamic loading from the network.
```

调 调 `URL.basePath` 方法, 然后使用负载函数获取本地路径。 全部将自动填入 URL. basePath 。 这可以实现本地和网络加载的组合 。



**我们是否已经提到所有的事情?**

按照简单的写法 `res/layabox.png` 显然,它已被上传到 WeChat 游戏的本地目录。 但如果您使用 `URL.basePath` 在那日之后,你再装填 `res/layabox.png` 它不会从本地使用中装入, 而是动态地从网络中装入。 这不是我们想要的结果 。



所以,发动机使用 `URL.basePath`。之后,如何再次使用本地负荷,Carry **处理特殊目录和档案**,这就是本地包白列表机制。如下示例所示:

```javascript
MiniAdpter.nativefiles =  [
    "wxlocal",
    "res/atlas/houzi.atlas",
    "res/atlas/houzi.png",
    "common/tishi.png",
    "common/bg.png",
    "ui.json",
    "newLb/bg031.png"
];
```

**只要它是 MiniAdpter. natimptfile , 即含有目录名称或文件, 引擎将自动将目录视为本地目录**。即使使用 URL.basePath ,对于本地文件白列表中包含的目录名称或文件。不会从网络上动态装入,但只会从本地上载。
