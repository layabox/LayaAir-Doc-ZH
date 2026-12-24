---
title: "演示如何调整旧项目以适应 WeChat 与 3D 的小型游戏"
description: "LayaAir 1.x 文档，介绍演示如何调整旧项目以适应 WeChat 与 3D 的小型游戏。"
slug: "wechat/minigame/3d-adapter"
draft: true
---

根据3D游戏和一般老项目的一些开发商的发展需要,本篇文章将介绍3D样项目是如何创建的,并详细调整旧项目。

#### 必须知道的提示:

> 1. 在正式的1.7.14版《LayaAir IDE》中,它支持创建WeChat3D微型游戏样本项目。
>
> 2. 在阅读这篇文章之前,请先看“创造WeChat迷你Games”,这样,配置环境的基本内容不再重复。
>
> 3. 这个小型游戏适应进程也适用于旧版的IDE, 用于创建和开发项目。



### A. 创建一个3D示范项目(旧项目适应可以跳过这一步)

打开LayaAirIDE, 输入新工程界面。 选择 LayaAir 3D 样本项目 。

![ư1](/zh/1.x/wechat/minigame-3d-adapter-1-ae50230b.png) 

输入工程名称、路径、选择 AS3 语言工程类型、引擎1.7.14贝塔版本。

单击创建以完成 3D 工程的创建 。

### B. 与WeChat的小型游戏比赛

创建 3D 样本项目后,单击 **运行运行** (或 F5) 来查看三维立方体。 它显示我们的 3D 示例项目可以正常运行 。

![瓦2](/zh/2.x/minigame/wechat-ts-old-adapter-2-4efe8377.png) 

关闭运行调试弹出窗口, 我们处于编码模式 ** 文件文件 ** 单击文件菜单 ** 新窗口 ** (ctrl+ Shift + N) 创建新工程。 选择 WeChat 微型游戏项目创建, 打开游戏演示工程的“ bin\ h5” 目录, 并将四个文件游戏. js、 game.json、 project. config.json 和 weapp- adopter. js 复制到 3D 样板工程的“ bin\ h5 ” 目录。 复制的效果显示在下图中 。

![ư3](/zh/1.x/wechat/minigame-3d-adapter-3-91716583.png) 

> 提示 : 复制迷你游戏的匹配文件, 如果您不想创建新的迷你游戏项目, 您也可以直接在 LayaAirIDE 根目录下的“ 资源\ app\ out\ vs\ klayaEditor\laya\ ccode\ as\ wxminigame\ bin\ h5\” 目录下复制它们 。

适应器文件副本完成后, 您需要修改游戏的主要程序 。 js

要打开游戏. js 编辑, 您需要首先推荐小型游戏来匹配库文件 weapp- adpter. js, 然后导入项目的游戏输入程序( 这个例子就是 LayaAir3D.max. js ) 。

游戏js 修改如下:

```javascript
require("weapp-adapter.js");
require("LayaAir3D.max.js");
```

然后修改游戏输入程序 添加适应代码

打开 src 目录, 进入 LayaAir3D. 程序样本

第一次导入适应器库

```java
import laya.wx.mini.MiniAdpter;
```

然后,在启动引擎之前, 小型游戏被启动。

```javascript
//微信小游戏适配
MiniAdpter.init();
```

下图显示了效果:

![a. 和](/zh/2.x/minigame/wechat-ts-old-adapter-6-645f971f.png) 

当您添加适配代码时,单击编译或运行调试按钮,并在没有错误信息的情况下进行迷你游戏。


### C. 创建一个WeChat游戏

打开 WeChat 开发工具, 在项目创建的界面中选择小型游戏程序项目。 运行调试按钮, 然后完成工程目录, 设置为 3D 样本工程的 bin/ h5 目录 。

![ 4](/zh/1.x/wechat/minigame-3d-adapter-4-11a6f4a2.png) 

AppID 此列, 是否有一个企业的微型程序开发者ID 需要填写 。 如果没有, 请单击迷你游戏的 ID 输入框 。 如下图所示 。

![下午 5](/zh/1.x/wechat/minigame-3d-adapter-5-47d358a5.png) 

**提示提示提示**：

如果您看不到一个小游戏的单词, 请将前一份文件中的开发工具链接到一起, 这一定是错的 。
> 1. 如果看不到迷你游戏的显示词,请在开发工具下的前一份文件中按链接,一定是错误的。
>
> 2. 如果不是企业的AppID,则个人AppID不支持微型游戏项目的发展渠道。

工程完成后, 游戏开发界面将被输入。 默认情况下, 模拟器是打开的, 如果您看到 LayaAirIDE 效果, 则没有问题 。 如下图所示 。 ( 除非工程配置错误, 通常不是一个问题 )

![a. 和](/zh/1.x/wechat/minigame-3d-adapter-7-84203133.png) 

> 提示: 在状态顶端有一个真实环境模拟器, 真正的游戏是全屏显示的。 所以不要控制, 如果您觉得业绩统计小组的影响, 您可以降低统计小组在项目代码中的位置 。


### #4. 理解日常发展和调试的过程

由于我们刚刚在创建 WeChat 游戏, 我们使用了LayaAirIDE 项目的发布目录。 所以, 每次编译后, 迷你游戏开发工具将自动刷新编译的显示效果 。

如果,让我们把 3D 立方体调高, 并修改输入程序 LayaAir3D. 和示例项目。

添加到代码的末端

```javascript
//旋转方向与角度设置
var vect:Vector3 = new Vector3(1,1,0);
//每10毫秒旋转一次
Laya.timer.loop(10,null,function():void{
	box.transform.rotate(vect,true,false)
})
```

然后,在LayaAirIDE汇编并打开WeChat开发工具时,我们可以看到转立立方体,如下图所示:

![a. 和](/zh/1.x/wechat/minigame-3d-adapter-8-4be52e16.gif) 

在此情况下,我们通过 WeChat 扫描代码来点出预览按钮, 可以在 WeChat 直接进行真实的经验和测试。

然而,当我们的工程超过4M时,预览将提示“上限为4096kb,请删除文件并再次试一次”,如下图所示:

![a. 和](/zh/1.x/wechat/minigame-3d-adapter-9-273e050a.png) 

问题在于,4M大游戏的4M以上, 那么如何处理和解决这个问题?

首先,我们希望将游戏项目置于 4M 软件包中, 并用动态静态装入云端服务器 。

在上个例子中, 我们使用本地路径, 这样我们就可以直接访问本地资源, 所以让我们来看看如何处理官方开发。 我们建议将本地 4M 软件包中的资源放入外源目录, 包括条目 JS 和工程配置文件。 因此, 我们使用统一、 动态装入的 URL 路径比较方便。 游戏调整时, 引擎已被处理过。 当引擎在外源目录中时, 即使它使用 URL 动态路径, 它也会从本地目录中装入 。

从官方开发中, 如果您想要在真正的机器测试中使用预览功能, 创建一个动态装入资源游戏项目, 支持的本地软件包内容只少于 4M 。 复制到游戏的工程目录中, 其它资源会以动态方式装入 。
