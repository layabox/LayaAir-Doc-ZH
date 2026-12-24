---
title: "Panel container component (Panel)"
description: "Panel is a panel container class with cropping features that are often used to set the display areas of the elements. The elements that can be displayed can be added directly to the Panel container, and Panel's width is the width of the elements that will be displayed. Panel's detailed profile allows you to view API."
slug: "ide/uieditor/uicomponent/panel"
---

Panel is a panel container class with a crop function, often used to set the display area of the element. The elements that can be displayed can be added directly to the Panel container, and the width of Panel is the width of the element that will be displayed. Panel's detailed profile allows you to view [API](/docs/en/3.4/api/Panel.html).



<span id="一通过layaair-ide创建panel组件"></span>

## 1. Create Panel component through LayaAir IDE

<span id="11-创建panel"></span>

### 1.1 Create Panel

Panel can be created directly in Hierarchy panel via IDE visualization, and can be created by right-clicking in window `Hierarchy`, as shown in figure 1-1, or added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-panel-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

Sets Panel 's width (e. g. `200*200`). Then adds a sub node to Panel component and puts a picture (`512*313`). Shows the effects and the hierarchy structure as shown in figure 1-2.

<img src="/zh/3.0/ide/uieditor-uicomponent-panel-1-2.png" alt="1-2" style="zoom:50%;" />

(Figures 1-2)

The picture that was put in can be seen in figure 1-2 is trimmed and the width of the Panel container (200*200) is eventually shown. Developer can directly adjust the coordinates of the picture to change the content of its display.



<span id="12-panel属性"></span>

### 1.2 Panel properties

The unique properties of the Panel component are as follows:

![1-3](/zh/3.0/ide/uieditor-uicomponent-panel-1-3.png)

(Figures 1-3)

| Attributes                              | illustrate                                                         |
| --------------------------------- | ------------------------------------------------------------ |
| Background Colour **bgColor**                | Background colour. Check to enter a color value directly, e. g. `#ffffff`, or click on a picker of the input bar right side to select a color |
| Scroll bar type **scrollType**         | scroll type, options are: no scroll, horizontally, vertically, horizontally and vertically. Different scroll type sets the corresponding scrollbar skin |
| Vertical scroll strip skin **vScrollBarSkin** | Vertical scroll strip skin, which is not set by default. Scroll strip skin resources are consistent with [Resource Naming Rules](/ide/uieditor/uicomponent/) **Show when selecting the corresponding scrollbar type** |
| Horizontal Scroll Bar Skin **hScrollBarSkin** | Horizontal scroll strip skin, default is not set. Scroll strip skin resources should match [Resource Naming Rules](/ide/uieditor/uicomponent/) **Show when selecting the corresponding scrollbar type** |
| Rubber band effect **elasticEnabled**      | Whether to use a rubber band to bounce back, defaults to false                          |

To set scroll bars for the Panel component, you can set only the vertical scroll bar VScrollBarSkin, only the horizontal scroll bar HScrollBarSkin, or both.

If you only set the vertical scroll bar, you need to set the ScrollType to vertical scrolling; if you set only the horizontal scroll bar, you need to set the ScrollType to horizontal scrolling; if you set both, you need to set the ScrollType to both horizontal and vertical scrolling. scroll.

**Panel is the only container that can set scrollbars apart from List component**. The effect of setting Panel horizontally and vertically is as follows:

![1-4](/zh/3.0/ide/uieditor-uicomponent-panel-1-4.webp)

(Animation 1-4)

After the rubber band rebound effect ElasticEnabled is turned on, when the slider scrolls to the boundary, the slider will continue to scroll for a certain distance and then rebound. The rubber band effect is shown in the animation 1-5, which can increase the smoothness of scrolling and user experience.

![1-5](/zh/3.0/ide/uieditor-uicomponent-panel-1-5.webp)

(Animation 1-5)



<span id="13-脚本控制panel"></span>

### 1.3 Script Control Panel

In the Scene2D property settings panel, add a custom component script. Then, drag the Panel component into its exposed property entrance. Since there is only one Panel component and the effect cannot be viewed, the developer can add some child nodes under the Panel. You need to add the following sample code to implement script control Panel:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Panel })
    public panel: Laya.Panel;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.panel.pos(100, 100);
        this.panel.size(200, 200);
        this.panel.scrollType = Laya.ScrollType.Both; //Scroll type: Both horizontal and vertical
        this.panel.vScrollBarSkin = "atlas/comp/vscroll.png";
        this.panel.hScrollBarSkin = "atlas/comp/hscroll.png";
        this.panel.elasticEnabled = true; //Rubber band effects
    }
}
```



<span id="二通过代码创建panel组件"></span>

## 2. Create Panel component through code

In addition to the direct visual operations in the UI interface, Panel components are also very simple to create in code. Create the UI_Panel class and implement the code to create the Panel component. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Panel extends Laya.Script {

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        // Create Panel component
        let panel: Laya.Panel = new Laya.Panel();
        panel.hScrollBarSkin = "atlas/comp/hscroll.png";
        panel.size(600, 275);
        panel.pos(150, 150);
        this.owner.addChild(panel);

        // Create Image component as Panel's son none
        let img: Laya.Image;
        for (var i: number = 0; i < 4; i++) {
            // Create 4 Image, Horizontally Arranged
            img = new Laya.Image("atlas/comp/image.png");
            img.x = i * 512;
            panel.addChild(img);
        }
    }
}
```

The effect is shown in the following animation:

![2-1](/zh/3.0/ide/uieditor-uicomponent-panel-2-1.webp)

(Animation 2-1)

