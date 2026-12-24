---
title: "Panel uses documents"
description: "LayaAir 2.x tutorial on Panel uses documents."
slug: "layaair-ts/ide/component-detailed/panel"
---

Panel is a panel container class with clipping function, which is often used to set the display area of elements. The element to be displayed can be added directly to the Panel container, and the width of the Panel is the width of the element to be displayed.

### 1. Creating Panel Components through LayaAirIDE

**1.1 Drag and drop the Panel component into the page editing area**

Drag and drop the Panel component into the UI page from the UI folder of the component panel on the right side of IDE resource management. As shown in Figure 1:

![1](/zh/2.x/layaair-ts/ide-component-detailed-panel-1-4bbbcccc.gif)</br> (Fig. 1)

Set Panel width and height (e.g. 100*100). Double-click the Panel component in the UI interface and put in a picture. The display effect and hierarchical structure are shown in Figure 2.

![2](/zh/2.x/layaair-ts/ide-component-detailed-panel-2-90c5353c.png)</br> (Fig. 2)

As can be seen from Figure 2, the image is clipped, and the width and height shown by the image is the width and height of the Panel container. In this way, we can directly adjust the coordinates of the picture so that the content of its display changes.



**1.2 Converts display elements directly to Panel containers**

Prepare an image on the UI interface, select the image and press Ctrl + B to convert it into a Panel container. As shown in Figure 1-1:

![1-1](/zh/2.x/layaair-ts/ide-component-detailed-panel-1-1-ca0cc3cc.png)</br>(Figures 1-1)


After clicking on the confirmation, set the width and height of the Panel to 100*100 (after conversion, the image will automatically be converted to a sub-level of the Panel). The display effect and hierarchical structure are shown in Figure 2.

**1.3 Add scrollbar display**

Panel components can also set scrollbars;**Apart from the list component, Panel is the only container component that can set scrollbars.**。 Here we can set a scroll bar for Panel to see the effect.

Set the scroll bar for Panel, as shown in Figure 3:

![3](/zh/2.x/layaair-ts/ide-component-detailed-panel-3-6306da96.png)</br> (Fig. 3)

Ctrl + F12 (or F12) exports the UI interface, preloads resources in the code and instantiates the UI interface. The final display effect is shown in Figure 4.

![4](/zh/2.x/layaair-ts/ide-component-detailed-panel-4-c0b8d9ce.gif)</br> (Fig. 4)



## 2. Creating Panel Components by Code

In addition to the operation that can be directly visualized in the UI interface, panel components can also achieve the above effect in the code is very simple.

The effect of code implementation is shown in Figure 5.

![5](/zh/2.x/layaair-ts/ide-component-detailed-panel-5-9698e30c.gif)</br> (Fig. 5)

**Sample code:**


```typescript

class PanelTest {
    constructor() {
        //Initialize Engine
        Laya.init(800, 600);
        //Preloaded resource requirements
        Laya.loader.load("res/atlas/comp.atlas", Laya.Handler.create(this, this.onLoaded));
    }
    private onLoaded(): void {
        //Example Panel Component
        var panel: Laya.Panel = new Laya.Panel();
        //Add background color to panel
        panel.graphics.drawRect(0, 0, 100, 100, "#ffcccc");
        //Set panel wide
        panel.size(100, 100);
        //Set a scroll strip to panel's skin
        panel.vScrollBarSkin = "comp/vscroll.png";
        //Add panel to stage
        Laya.stage.addChild(panel);

        //Example Image Component
        var img: Laya.Image = new Laya.Image();
        //Add skin to image
        img.skin = "comp/image.png";
        //Add image to panel component
        panel.addChild(img);
    }
}
new PanelTest();
```
