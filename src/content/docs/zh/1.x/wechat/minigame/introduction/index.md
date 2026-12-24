---
title: "WeWeChat 游戏简介"
description: "LayaAir 1.x 文档，介绍WeWeChat 游戏简介。"
slug: "wechat/minigame/introduction"
draft: true
---

##### 首先,我们需要知道什么 关于WeChat游戏?

Tencent的官方解释是:

> WeChat 迷你游戏是WeChat 组件的类别, 即主点目标游戏, 不需要下载和安装, 体验轻量级, 你可以和 WeChat 的朋友一起玩, 比如 PK, 现场直播等等 。

也就是说, 关键是要玩游戏, 不需要下载安装 。 这应该可以通过 H5 游戏技术实现 。 (参见HTML5 规格的导言章节)


WeChat 游戏的运行环境不是在浏览器上,而是在 WeChat APP 的运行时段运行。 WeChat 游戏的界面虽然与大多数 Canvas 和 Webgl 相容,但也有其特殊性。 显然,从严格的定义来看, WeChat 游戏与一些标准的 HTML5 游戏不符。

**苏 ** 可开发的游戏如何也可以在浏览器中运行?

##### 开发者能否只使用开放的 API 开发WeChat游戏?

我们将继续通过这两个问题介绍我们的主题。

我们都知道,LayaAir引擎 以基于 HTML5 的 HTML5 完整平台引擎为基础 以 HTML5 为基础。 因为想要成为跨平台, WeChat 游戏在我们的兼容性增强中得到了考虑!

由于 WeChat 游戏的正式真实性, LayaAir 引擎也为开发者启动了 WeChat 游戏支持。 从 LayaAir 1.7.14 版本,开发者可以下载最新的版本引擎或 IDE , 只需要根据适配器文档的初始化适应器程序, 这样 HTML5 游戏项目就可以简单地初始化为 WeChat 小游戏项目 。

这样,通过LayaAir引擎开发的项目不仅在浏览器或包装的APP(iOS和Android)上运行,还可以在WeChat小型游戏平台上运行。

开发者应警告 WeChat 游戏的工作方式不同于经典的 HTML5 浏览器,

##### 在发展进程中需要注意的差别是什么?

如果我们使用WeChat的官方API开发, 仍有一些事情值得关注, 例如不支持DOM和BOM, 只有一个画布, 没有Eval, XML问题等等。

然而,

对于使用 LayaAir 引擎的开发者来说, 没有必要知道什么是差异, 编码开发没有约束规则 。 即使开发时使用了 LayaAir 引擎来完成旧工程的替换, 也就是在入口前主程序( Laya. init) 中的最新版本的引擎库, 也可以使用 MiniAdpter. init () 的方法初始化匹配程序, 预装入本地包的内容进入外观NativeDir 目录, 也可以成为 WeChat 游戏的完美支持 。

**AS3 代码执行: **

```java
// AS3 Initialization WeChat game adapter
MiniAdpter.init();
// Initialize the engine
Laya.init(1136,640);
```

**类型Script 和 JavaScript 代码执行 : **

```javascript
// TS and JS Initialization WeChat game adapter
Laya.MiniAdpter.init();
// Initialize the engine
Laya.init(1136,640);
```



> Tips: 关于外观NativeDir 目录, 以及游戏的具体调整, 您可以看到其他相关文档
