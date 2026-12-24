---
title: "Spine skeleton animation"
slug: "ide/uieditor/uicomponent/skeleton/spine"
---

<span id="一概述"></span>

## 1. Overview

Spine skeletal animation is one of the skeletal animations often used in games. Spine tools are used to bind pictures to bones and then control the bones to achieve animation.

How to make the Spine Bones is not introduced here, and interested developer can check it out at [Spine Network](http://zh.esotericsoftware.com/).

LayaAir IDE supports adding, previewing and running Spine animation. Before use, you need to check the class library in the IDE and select the Spine version

![1-1](/zh/3.0/ide/uieditor-uicomponent-skeleton-spine-1-1.png)

(Figures 1-1)

1, Tick Library laya.ani

2. Check laya.spine Library

3, select the Spine version to use for this item

At present, LayaAir supports version 3.7, 3.8, 4.0, 4.1, and we're going to explain the use of IDE using the 3.8 version of Spine animation.



<span id="二ide中使用spine动画"></span>

## II. IDE use of Spine animation

<span id="21-将spine资源复制到项目中"></span>

<span id="21-copy-spine-resources-to-the-project"></span>


### 2.1 Reproduction of spine resources to projects

As figure 2-1 shows, we'll put the Spine Animation Resource into the setup of the setts, where we'll show the examples downloaded from the Spine network.

![2-1](/zh/3.0/ide/uieditor-uicomponent-skeleton-spine-2-1.png)

(Figure 2-1)



<span id="22-添加spine动画组件"></span>

<span id="22-add-spine-animation-component-to-the-scene"></span>


### 2.2 Add animated spine

In LayaAir IDE, a skelletal animation can be achieved by adding a component. First create a 2D node and then add a spine component to the component, as shown in figure 2-2 below.

![2-2](/zh/3.0/ide/uieditor-uicomponent-skeleton-spine-2-2.webp)

(Animation 2-2)



<span id="23-属性"></span>

<span id="23-set-animation-resources"></span>


### 2.3  property

Let's see if there's anything else in the Spine animation, as shown in figure 2-3. 

![2-3](/zh/3.2/ide/uieditor-uicomponent-skeleton-spine-2-3.png)

(Figures 2-3)

`Source`: configuration file for the skin animation, i. e..skel file

`Skin Name`: skelletal animation name

`Animation Name`: Play animated name

`Loop`: Whether to play in loop

`Preview`: Whether or not to preview in IDE



Then you can drag into the animation resource. First, drag the.skel file into the `Source` profile, tick the `preview` profile, and see the animation in the IDE. Tick the Loop to set whether to loop the animation, or choose the animated name to switch the animation, as shown in the animation 2-4.

![2-4](/zh/3.2/ide/uieditor-uicomponent-skeleton-spine-2-4.webp)

 (Animation 2-4)



<span id="三代码中spine动画"></span>

<span id="2-using-spine-animation-in-ide"></span>


## 3. Spine animation in code

When used in the code, first load the Spine animation resource and then add the spine component.

Code example:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Sprite })
    public sprite: Laya.Sprite;

    private spine: Laya.Spine2DRenderNode;
    private index: number = -1;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {

        //Load Spine Animated Resources
        Laya.loader.load("resources/boy/spineboy-pma.skel").then(() => {
            //Add spine component
            this.spine = this.sprite.addComponent(Laya.Spine2DRenderNode);
            this.spine.source = "resources/boy/spineboy-pma.skel";
            this.spine.animationName = "walk";
        });
    }
}
```

In addition, the spine ' s GPU rendering optimization is enabled by default and does not require extra operations. If you want to turn it off for testing, the following code can be used:

```typescript
// Close GPU skelletal animation optimization
Laya.SketonOptimise.normalRenderSwitch = true;
```



