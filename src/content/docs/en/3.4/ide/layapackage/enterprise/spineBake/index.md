---
title: "Spine Animated baker plugin"
description: "The Spine Animated baker plugin is an efficient tool designed for the game developer to optimize and enhance the performance of the Spine Animation in the LayaAir engine. By baking the Spine Animation data, it can significantly reduce performance consumption while the game is running and increase overall rewrite efficiency."
slug: "ide/layapackage/enterprise/spinebake"
---

The Spine Animated baker plugin is an efficient tool designed for the game developer to optimize and enhance the performance of the Spine Animation in the LayaAir engine. By baking the Spine Animation data, it can significantly reduce performance consumption while the game is running and increase overall rewrite efficiency.

<span id="一安装插件"></span>

## I. Installation of plugins

In LayaAir-IDE, an animated Spine baker plugins are installed from the package manager, as shown in Figure 1-1,

![1-1](/zh/3.2/ide/layapackage-enterprise-spinebake-1-1.png)

(Figures 1-1)

When installed, the tool panel will be opened.

![1-2](/zh/3.2/ide/layapackage-enterprise-spinebake-1-2.png)

(Figures 1-2)



<span id="二烘焙动作"></span>

## Two, baking action.

Target node: you can select a spine resource (.skel or.json format).

Storage path: Select a custom directory under the Resources directory.

![2-1](/zh/3.2/ide/layapackage-enterprise-spinebake-2-1.png)

(Figure 2-1)

Click on the `烘焙动作` button and there will be a window tip to bake.

![2-2](/zh/3.2/ide/layapackage-enterprise-spinebake-2-2.png)

(Figures 2-2)

If the selected spine and IDE-set version of the spine do not match, or if the spine file is damaged, the bug box will be prompted. The spine version is set in Project Settings as shown in Figure 2-3.

![2-3](/zh/3.2/ide/layapackage-enterprise-spinebake-2-3.png)

(Figures 2-3)

When baked successfully, a.ktx compressed texture file and a.hh prefab file are generated in the target folder.



![2-4](/zh/3.2/ide/layapackage-enterprise-spinebake-2-4.png)

(Figures 2-4)

Generated prefab file added a baked component (parameter not exposed) and spine component.

![2-5](/zh/3.2/ide/layapackage-enterprise-spinebake-2-5.png)

(Figures 2-5)

And, you know,

1. Which actions of the control board would fail to produce (currently not baked with the resources of the crop only).

2- What is exported during baking that meets the instance conditions (no change to vb ib, i. e. spine, no change to slot, no display of hidden, no change to blend).

![2-6](/zh/3.2/ide/layapackage-enterprise-spinebake-2-6.png)

(Figures 2-6)



<span id="三预制体的使用"></span>

## Use of prefab

Method I:

In IDE, drag prefab into the scene, tick the preview, select skin animation, and you can preview it in IDE.

![3-1](/zh/3.2/ide/layapackage-enterprise-spinebake-3-1.png)

(Figure 3-1)

Option two:

Add the code by the code in Script, the example code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class SpineTest extends Laya.Script {

    //Execute when component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        //Load prefab files
        Laya.loader.load("resources/spine3.8/boy/spineboy-pma_bake.lh").then((res) => {
            // Create prefab
            let spineboy: Laya.Sprite = res.create();
            // Fetch Spine2DRenderNode component 
            let spine2dRender: Laya.Spine2DRenderNode = spineboy.getComponent(Laya.Spine2DRenderNode);
            // Sets to play animations
            spine2dRender.animationName = "walk";
            // Add prefab to scene
            this.owner.addChild(spineboy);
        });
    }

}
```









