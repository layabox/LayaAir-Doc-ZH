---
title: "脚本的生命周期"
description: "LayaAir 2.x 开发教程，介绍脚本的生命周期。"
slug: "layaair-as3/3d/script3d/script-lifecycle"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-26*

脚本组件有一套完整的生命周期，脚本需要挂在任何游戏对象上，并且同一个对象可以挂不同的脚本，各自执行自己的生命周期，它们之间相互组合又互不干扰。脚本生命周期内的所有方法都是LayaAir3D系统自己调的，不需要手动调用，主要有初始化，物理事件，更新回调，渲染和销毁等。

在下面的生命周期函数图中，红色的生命周期函数是开发者可以自己接管的。

![](/zh/2.x/layaair-ts/3d-script3d-script-lifecycle-1-2653ce39.png)<br>

(图1) 生命周期函数
