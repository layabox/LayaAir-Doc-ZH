---
title: "Horizontal layout container component (HBox)"
description: "HBox is essentially a container class component, all of which are inherited from Box, and HBox. HBox is a container often used in horizontal layouts, which adds more detailed functions than Box. HBox is detailed and accessible to API."
slug: "ide/uieditor/uicomponent/hbox"
---

The essence of HBox is the container class component, which inherits all containers from Box and HBox. HBox is the container common to horizontal layout, which adds more detailed functions than Box. HBox ' s detailed product can be viewed at [API](/docs/en/3.4/api/HBox.html).



<span id="一通过layaair-ide创建hbox组件"></span>

<span id="1-creating-an-hbox-in-layaair-ide"></span>


## 1. Create HBox components through LayaAir IDE

<span id="11-创建hbox"></span>

<span id="11-creating-an-hbox"></span>


### 1.1 Create HBox

The visualization of IDE can be created directly in Hierarchy panel, or right-click in window `Hierarchy`, as shown in figure 1-1, or from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-hbox-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)



<span id="12-hbox属性"></span>

### 1.2 HBox properties

The unique properties of HBox are as follows:

![1-2](/zh/3.3/ide/uieditor-uicomponent-hbox-1-2.png)

(Figures 1-2)

| Attributes                          | Functions                                                         |
| ----------------------------- | ------------------------------------------------------------ |
| Background Colour **bgColor**            | Background colour. Check to enter a color value directly, e. g. `#ffffff`, or click on a picker of the input bar right side to select a color |
| Horizontal Spacing **space**            | Horizontal interval between sub-objects in pixels.                         |
| Alignment Mode **align**            | There are four options for vertical alignment of layout elements. None: No vertical alignment, Top: vertical alignment, Middle: vertical alignment, bottom: vertical alignment, default is None. |
| Skip Hide **skipHidden**   | Defaults are false, automatically skips hidden node when ticking and arranging.                |
| Auto Wide Mode **autoSizeMode** | There are three options that automatically adjust the width according to the option. None: no self-adaptation mode, both: wide-adaptive mode, width: wide self-adaptation mode. |

The space attribute is to set the horizontal interval between sub-objects in pixels. You can enter the number yourself, or you can enter the value by pressing and holding the left mouse button and sliding. Assume that HBox has three Button component sub-objects. The effect of adjusting the space attribute is as shown in the animation 1-3.

![1-3](/zh/3.0/ide/uieditor-uicomponent-hbox-1-3.webp)

(Animation 1-3)

No matter how the child nodes of HBox are arranged in the IDE, they will become the corresponding vertical sorting after setting the align attribute, as shown in the animation 1-4.

![1-4](/zh/3.0/ide/uieditor-uicomponent-hbox-1-4.webp)

(Animation 1-4)

Do not check to skip the hidden node effect as shown in moving diagrams 1-5, set the bitmap font "2" to True, and see that the middle of the line creates an empty slot.

![1-5](/zh/3.3/ide/uieditor-uicomponent-hbox-1-5.gif)

(Animation 1-5)

Tick to skip the hidden node effect as shown in moving figures 1-6. Sets the bitmap font "2" to True. You can see that "2" is not arranged during the lineup.

![1-6](/zh/3.3/ide/uieditor-uicomponent-hbox-1-6.gif)

(Animation 1-6)

The models of self-adaptation are mainly those of leniency and high self-adaptation, as shown in figure 1-7.

![1-8](/zh/3.3/ide/uieditor-uicomponent-hbox-1-8.png)

(Figures 1-7)

<span id="13-脚本控制hbox"></span>

<span id="13-controlling-hbox-with-script"></span>


### 1.3 Script control HBox

In the Scene2D property settings panel, add a custom component script. Then, drag the HBox into its exposed attribute entrance. Since there is only one HBox and the effect cannot be viewed, the developer can add some child nodes under the HBox. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.HBox })
    public hbox: Laya.HBox;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.hbox.pos(100, 100);
        this.hbox.bgColor = "#ffffff";
        this.hbox.space = 100;
        this.hbox.align = "middle";
    }
}
```



<span id="二通过代码创建hbox组件"></span>

## 2. Create HBox component through code

Sometimes, you need to manage the UI with code, and create the UI_HBox class to create HBox components. Since it doesn't make much sense to create an HBox component alone, three more Button components are created to demonstrate the effect. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_HBox extends Laya.Script {

    private hbox: Laya.HBox;
    private btn1: Laya.Button;
    private btn2: Laya.Button;
    private btn3: Laya.Button;

    // Button Skin Resource
    private skins: string = "atlas/comp/button.png";

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        Laya.loader.load(this.skins).then(() => {
            this.createBtn();
            this.createHbox();
            // Add HBox component
            this.owner.addChild(this.hbox);
        });
    }

    // Create Button Component
    private createBtn(): void {
        this.btn1 = new Laya.Button(this.skins);
        this.btn2 = new Laya.Button(this.skins);
        this.btn3 = new Laya.Button(this.skins);
    }

    // Create HBox component
    private createHbox(): void {
        this.hbox = new Laya.HBox;
        this.hbox.pos(100, 100);
        this.hbox.size(600, 300);
        this.hbox.bgColor = "#ffffff";
        this.hbox.addChild(this.btn1);
        this.hbox.addChild(this.btn2);
        this.hbox.addChild(this.btn3);
        this.hbox.space = 100;
        this.hbox.align = "middle";
    }
}
```

