---
title: "淘宝小游戏"
description: "LayaAir 2.x 开发教程，介绍淘宝小游戏。"
slug: "minigame/tbgame"
---

## 一、概述

淘宝小游戏是指开发者基于[淘宝开放平台](https://open.taobao.com/)开发，直接投放至手淘、猫客、淘特等消费者端为淘宝、淘特消费者提供各年龄段适用游戏，包含养成类、益智类、合成类、建造类等。

推荐开发者查看淘宝官方对于[小游戏的介绍](https://open.taobao.com/v2/doc#/abilityToOpen?docType=1&docId=121009&treeId=804)，能够了解应用场景、查看接入指南等。还可以浏览一下淘宝官方的[开发指南](https://open.taobao.com/v2/doc#/abilityToOpen?treeId=776&docId=119114&docType=1)。

**下载并安装淘宝开发者工具**

[淘宝开发者工具](https://developer.taobao.com/)主要用于小游戏产品的预览与调试、真机测试、上传提交等。是淘宝小游戏开发的必备工具。



## 二、发布为淘宝小游戏

### 2.1 下载并安装LayaAir IDE集成开发环境

LayaAir IDE是LayaAir引擎的集成开发环境，集成了LayaAir引擎与示例项目，UI、动画等可视化编辑，项目代码编写与管理等开发工具。**请下载最新版本的LayaAir IDE，下载后开发者可以发布淘宝小游戏项目。**

**官网下载地址** ：https://ldc2.layabox.com/layadownload/?type=layaairide-LayaAir%20IDE%202.13.4



### 2.2 选择目标平台

2.0以上的引擎只需将编译好的项目在发布时选择淘宝小游戏即可。

如图2-1，点击红色小方块发布按钮，在发布平台栏目选择淘宝小游戏。

<img src="/zh/2.x/minigame/tbgame-2-1-5a2dd63a.png" alt="2-1" style="zoom:80%;" />

（图2-1）

**Tips：**

>*点击发布平台右侧的问号图标，可以查看各选项的详细介绍说明。*

配置好发布需要的内容后。最终点击发布。即可生成淘宝小游戏项目。



## 三、使用淘宝开发者工具创建小游戏项目

### 3.1 账号准备

预览和调试淘宝小游戏时，需要进行入驻。开发者需要登录[淘宝开放平台](https://open.taobao.com/)，登录自己的开发者账号（淘宝账号）并创建应用。具体的操作可以参考官方的[文档](https://open.taobao.com/doc.htm?docId=121007&docType=1&spm=0.0.0.0.qtzgFm)，入驻成功后就可以进行后续的步骤。



### 3.2 导入项目

在LayaAir IDE中创建并发布淘宝小游戏项目后，打开淘宝开发者工具，在侧边栏选择小游戏，点击打开项目，如图3-1所示，

<img src="/zh/3.1/released/minigame-tbgame-3-1.png" alt="3-1" style="zoom:80%;" />

（图3-1）

然后，选择项目路径，项目类型选择“小游戏-新”一栏的选项，关联应用则是在3.1节中创建的应用，最后点击确定打开项目。

![3-2](/zh/3.1/released/minigame-tbgame-3-2.png)

（图3-2）



### 3.3 真机测试与调试

打开淘宝开发者工具后，一般预览时都要勾选云构建，如图3-3所示，

![3-3](/zh/3.1/released/minigame-tbgame-3-3.png)

（图3-3）

然后就可以进行预览和真机调试了。如图3-4所示，点击调试按钮，等待二维码生成，使用手机淘宝APP扫码即可。

![3-4](/zh/3.1/released/minigame-tbgame-3-4.png)

（图3-4）



## 四、Q&A

**1、真机与IDE表现不一致，或者IDE出现报错**

这个以真机预览为准，淘宝IDE出现报错可以反馈给淘宝。



**2、作用域问题**

由于淘宝小游戏与其他平台的作用域不同，淘宝小游戏作用域为`$global`，LayaAir已经在发布后的js内，使用`var window = $global`来替代使用，使用过程中如果存在“xx is undefined”的情况，可以排查下对应js内是否没有进行声明。



**3、分包**

发布后，如果进行了分包，game.json中会有分包名和路径，如图4-1所示，

![4-1](/zh/2.x/minigame/tbgame-4-1-52405a8f.jpg)

（图4-1）

但是，加载分包内的资源时，**不能使用分包的路径**进行加载，**需要使用分包名**的方式加载资源，如图4-2所示。

![4-2](/zh/2.x/minigame/tbgame-4-2-5da8f712.jpg)

（图4-2）
