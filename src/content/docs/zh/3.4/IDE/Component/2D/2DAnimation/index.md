---
title: "2D动画组件概述"
description: "介绍 Animator2D 和 FrameAnimation 两种 2D 动画组件的使用场景。"
slug: "ide/component/2d/2danimation"
---

LayaAir 提供 `Animator2D` 和 `FrameAnimation` 两种 2D 动画组件。可以根据动画资源的类型以及是否需要管理动画状态来选择相应的组件。

## Animator2D

[Animator2D](/ide/component/2d/2danimation/animator2d/) 用于播放时间轴动画，通过动画状态机管理动画状态以及切换条件。它适用于需要对节点属性进行动画编辑或在多个动画状态之间切换的场景。相关编辑操作见 [时间轴动画编辑详解](/ide/animationeditor/timelinegui/) 和 [动画状态机详解](/ide/animationeditor/anicontroller/)。

## FrameAnimation

[FrameAnimation](/ide/component/2d/2danimation/frameanimation/) 通过依次显示图集或图片数组中的帧产生动画效果，适用于角色、特效及 UI 等逐帧动画。组件支持播放顺序、循环、播放速度和帧间隔等设置。
