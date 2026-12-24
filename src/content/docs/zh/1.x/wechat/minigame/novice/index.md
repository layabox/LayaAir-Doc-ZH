---
title: "创建 WeChat 迷你游戏"
description: "LayaAir 1.x 文档，介绍创建 WeChat 迷你游戏。"
slug: "wechat/minigame/novice"
draft: true
---

### A. 建立环境以促进发展

#### #1. 下载和安装LayaAirIDE综合发展环境

LayaAirIDE是LayaAir发动机的综合开发环境,与LayaAir发动机和示范项目、UI、动画和其他视觉编辑、项目代码开发和管理工具相结合。 **开发者可以直接使用 LayaAirIDE 来创建 Wechat 游戏的样本项目 。**

**要下载的官方网站** ：[http://ldc.layabox.com/layadownload/?type=layaairide type=layaairide http://ldc.layabox.com/layadownload/? type=layaairide type=layairide type=layaairide type=type=layaairide http://ldc.layabox.com/layadload/? type=type=layaairide type=layaaairide http://ldc.layabox.com/layaunload/? tyty=ty=layaairide type=layairide =layaairide http://ldc.laybox.box.com/box. http://ld.box.box/layad/layad/layad/box_ 和 http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http http://dc.layaboxbbboxboxboxboxboxboxbboxboxboxbboxboxboxb http http http http://](http://ldc.layabox.com/layadownload/?type=layaairide)

> 1.7.14版本开始整合微通道游戏开发

#### #2. 下载和安装 WeChat 游戏开发工具

WeChat 游戏开发工具是一个小游戏开发和测试环境,因为LayaAir 引擎开发者可以使用LayaAirIDE开发项目,安装这个游戏开发工具主要用于小型游戏项目的汇编、预览、真正的机器测试和调试、上传和发布。

![imig 内](/zh/1.x/wechat/minigame-novice-1-fdb69301.png)

在游戏开发文件的第一页,通过导航链接进入开发者工具下载网页下载开发工具。

![3,3 3,3 3,3](/zh/1.x/wechat/minigame-novice-3-a9a62f51.jpg) 

**开发工具下载地址**：
https://mp.weixin.qq.com/debug/wxagame/dev/devtools/download.html

#### #3. 为小型方案创建企业开发账户,获得开发者ID(AppID)

尽管调试可以在没有AppID的情况下开发,但功能是有限的。 因此,在开发之前,最好建立一个企业开发者小型方案,以考虑最佳条件。

登记地址: https://mp.weixin.qq.com/cgi-bin/registermidpage?action=index&lang=zh_CN

![imig 内](/zh/1.x/wechat/minigame-novice-2-47f55bd3.png) 

> Tips:WeChat 游戏不支持个人注册, 如果是个人开发者只能创建小程序, 个人开发者无法创建小游戏项目。 因此, 如果您想要体验, 个人开发者首先不输入 AppID, 点击此游戏下的输入框 **小型游戏** 单词。

## 

### B. 创建微型频道游戏项目

#### 1. 与LayaAirIDE 创建一个游戏演示项目

打开 LayaAirIDE 并构建一个新工程。 选择“ 网热微型游戏示例 ” , 设置工程名称、 项目路径、 开发语言类型、 引擎版本。 您可以创建一个小游戏, 如下图所示 。

![imig 内](/zh/1.x/wechat/minigame-novice-4-6fdc16d3.jpg)

> 提示:这个例子暂时是ActionScript3开发语言,TS项目和JS项目与AS3项目之间的差别将在稍后说明。

#### 2. 见抽样项目结果

创建此工程后, 我们可以单击调试按钮( 如以下所示 ) 。 您可以看到我们的例子 。

![imig 内](/zh/2.x/minigame/wechat-ts-novice-5-121df6ba.jpg)

> 提示:除了汇编联署材料之外,这一步骤主要是为了让你记住我们的例子长什么样。 稍后,如果小游戏的效果相同,结果就不应该是错误的。

#### 3 简单了解项目的发布目录。

![imig 内](/zh/1.x/wechat/minigame-novice-6-e4089b64.png)

LayaAir 开发者应该明白, 项目目录 / bin 下的 h5 目录是运行中的目录 。 LayaAirIDE 自动创建了一个小型游戏适配器和样本项目内的项目文件, 所以在开发阶段, 当创建游戏项目时, 将游戏项目目录引导到此样本运行目录 。 ( TS 和 JS 项目与 AS 项目不同 。 此外, 在我们的经验中, 当大型游戏项目正式发布时, 最好在游戏开发工具“ 具体相关介绍” 中创建一个单独的游戏项目, 以正式发布在高级文档中 。

**特别提醒 特别提醒 特别提醒** ：

> 因为引擎JS在TS和JS目录下的文件是多重的, 没有合并。 它不为 WeChat 游戏所支持。 如果它是 TS 或 JS 项目, 1.7.14 贝塔版本只能将JS与第三方JS合并工具( 如 WebPack) 合并, 然后复制到小游戏的项目目录中。 LayaAirIDE 计划1.7.14 的正式版本开始整合 WeChat 游戏自动合并发布功能。 LayaAirIDE 中的任何语言版本都可以作为小游戏项目的目标发布 。

### C. 创建一个小型游戏项目

#### 1. 开发者账户登录, 选择项目类型

打开“WeChat 网络开发工具”并登录开发者 WeChat 的“ WeChat 清除代码”。然后选择 **小型方案项目项目** 单击工程设置。

![imig 内](/zh/1.x/wechat/minigame-novice-7-da03d292.jpg)

#### 2. 建立一个小型方案项目

在微型游戏程序项目设置面板中, `project directory` 可以选择由 LayaAirIDE 创建的小型游戏示例项目运行目录。 (如果您想要创建额外的目录, 您可以在游戏调试和发布之前手动复制在 LayaAirIDE 中运行目录的内容 。)

![imig 内](/zh/1.x/wechat/minigame-novice-8-3102d63f.jpg)

AppID 在 App 开发器账户中( 如下所示) 。 如果没有的话, 您可以单击 AppID 输入框来体验游戏, 但函数将被限制 。

![imig 内](/zh/1.x/wechat/minigame-novice-9-2817f61a.jpg) 



**需要特别注意** 微型游戏不支持个人注册, 如果它是一个个人开发者, 那么输入 AppID 只能输入小程序的开发, 无法输入小游戏的开发。 所以如果个人开发者想要体验, 不要输入 AppID, 请单击输入框来体验游戏。 如果您看不到游戏中的几个字, 您的版本一定是错误的, 不要支持游戏。 重新下载到此文档提供的地址 。



#### #3. 汇编和调试WeChat开发工具

创建游戏工程, 点击编译器, 可以在预览和调试工具中, AS3 工程, JS 在编译时自动合并, 所以这个步骤应该非常顺利, 您可以看到调试结果中LayaAirIDE 模型的效果是一致的 。

![13 13](/zh/2.x/minigame/wechat-ts-novice-13-9082379d.png) 

如果它是 TS 或 JS 版本。 如果您不手动修改错误将会是错误。 我们可以在调试器中看到错误信息, 这个调试功能是铬调试, 所以它不详细 。

造成错误的原因基本上是两个问题造成的。

1. TS和JS版本尚未整合联署材料小型游戏的合并能力,因此多个联署材料档案将被误认为交叉文件执行领域问题。

2. 之所以发生同样的情况,是因为LayaAirIDE尚未整合联署材料的合并,因此游戏的进入游戏。js, 引擎不会自动导入游戏的导入文件。因此, 不要手动修改, 也找不到输入文档 。

**解决方案**:

1. 使用第三方联署材料合并工具将多个联署材料合并为单一联署材料,然后修改入境程序游戏。 js,可以采用合并js。

修改后的游戏。 js 引用 :

```javascript
require("./weapp-adapter.js");
require("./main.min.js");
```

2. 如果JS引擎不想合并,那么只有JS项目可以合并。 但在进口过程中,JS引擎的引用将不止一个。

游戏。 js- :

```javascript
require("./weapp-adapter.js");
require("./libs/min/laya.core.min.js");
require("./libs/min/laya.wxmini.min.js");
require("./libs/min/laya.webgl.min.js");
require("./libs/min/laya.ui.min.js");
require("./main.min.js");
```

3. 不存在非合并解决方案, 这是可能的, 因为执行JS错误造成的域性问题, 那么, 我们将将执行域设为全球域, 它可以解决。 例如, 我们的游戏演示程序, 您可以通过调试器看到无法找到 TestPageUI, 然后我们用外文UI. max.all.js 找到测试PageUI 。 测试PageUI (如下所示) , 然后修改进入程序游戏 。 js, 所有 JS 都可以参考 。

![imig 内](/zh/1.x/wechat/minigame-novice-12-b3f76f58.png) 

修改后的游戏。 js 引用 :

```javascript
require("./weapp-adapter.js");
require("./libs/min/laya.core.min.js");
require("./libs/min/laya.wxmini.min.js");
require("./libs/min/laya.webgl.min.js");
require("./libs/min/laya.ui.min.js");
require("./js/ui/layaUI.max.all.js");
require("./main.min.js");
```

需要提醒的是,如果项目规模更大,将有更多的地方可以改变。 **目前不建议这样做*因为在项目发布和更新时,IDE都会被覆盖,建议联署材料合并,将多个项目联署材料合并为联署材料。

#### 4. 原型的测试和调试

除非这是一些新手遇到兼容性问题的小游戏 否则LayaAirIDE也可以调试项目 基本上双方的效果会不同 ** 预览 ** 功能,通过移动 WeChat 扫描代码, 在 WeChat 真实的机器测试和调试中。

![imig 内](/zh/2.x/minigame/wechat-ts-novice-14-94401346.png) 

用 Wechat 扫描 QR 代码, 启动应用程序工程, 单击右上角的浮动窗口按钮, 您可以打开调试并打开性能监测面板 。

![imig 内](/zh/2.x/minigame/wechat-ts-novice-10-c105e938.png)

如下所示,打开设备调试和性能监测面板。

![imig 内](/zh/2.x/minigame/wechat-ts-novice-11-9d50531e.png) 



现在,一个小游戏开发的完整过程已经结束。 是不是很简单?由LayaAirIDE开发的小游戏基本上直观地释放了WeChat迷你游戏。
