---
title: "3D动画概述"
description: "介绍 3D 模型动画的导入、时间轴编辑、动画状态机及骨骼约束。"
slug: "3d/animationoverview"
---

LayaAir 的 3D 动画可以来自导入的模型文件，也可以在 IDE 中编辑。使用 `Animator` 组件可以控制 Animation Clip 的播放，通过动画状态机管理不同动画状态之间的切换。

## 动画资源与编辑

- [3D模型与动画的导入使用](/3d/usemodel/)：介绍骨骼蒙皮动画和刚体动画的导入、材质关联及使用方式。
- [时间轴动画编辑详解](/ide/animationeditor/timelinegui/)：介绍在 IDE 中编辑动画、调整关键帧及管理动画片段。
- [动画状态机详解](/ide/animationeditor/anicontroller/)：介绍 Animator、状态机文件、动画状态、切换条件以及代码控制。

## 骨骼约束

需要控制骨骼之间的关系或实现反向动力学时，可参考 [3D动画组件](/ide/component/3danimation/) 中的 [骨骼约束](/ide/component/3danimation/boneconstraints/) 和 [IK动链](/ide/component/3danimation/chainsik/) 文档。
