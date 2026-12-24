---
title: "Panel"
description: "LayaAir 1.x documentation for Panel."
slug: "layaair-ts/ide/component-detailed/panel"
---

Panel is a panel container class with a clipping function that is often used to set up the display area of the element. The elements to be displayed can be added directly to the Panel container, and the width of the Panel is the width of the element which will display.

### A. Create Panel components through LayaAirIDE

**1.1 Drag and drop the Panel component to the page editing area**

Drag and drop the Panel component into the UI page from the UI folder in the right component panel of the IDE resource management. As shown by the dynamic graph 1:

![1](/zh/1.x/layaair-as3/ide-component-detailed-panel-1-6871ce9f.gif)</br>(Picture 1)

Set the Panel wide (for example: 100*100). Double click the Panel component in the UI interface and put a picture into it. The display effect and the hierarchical structure diagram are shown in Figure 2.

![2](/zh/1.x/layaair-as3/ide-component-detailed-panel-2-44e5925b.png)</br>(Picture 2)

From Figure 2, it can be seen that the images that are placed are cut, and the width of the picture at the end of the picture is the width of the Panel container. In this way, we can adjust the coordinates of the picture to change the content of the display.


**1.2 Convert the display element directly to the Panel container**

In the UI interface to prepare a picture, select the picture press the shortcut key Ctrl + B into a Panel container. As shown in Figure 1-1:

![1-1](/zh/1.x/layaair-as3/ide-component-detailed-panel-1-1-2dfd2255.png)</br>(Picture 1-1)

When the click is determined, the Panel is set to a width of 100*100 (the picture will automatically turn to the Panel sublevel after the conversion). Display effect and hierarchical structure as shown in Figure 2

**1.3 Add scrollbar display**

Panel components can also set the scroll bar: **In addition to the list component, Panel is the only container component that can set the scroll bar**. Here we can set a scrollbar Panel look under the effect.

Set the scroll bar for Panel, as shown in Figure 3:

![3](/zh/2.x/layaair-ts/ide-component-detailed-panel-3-6306da96.png)</br>(figure 3)

Ctrl+F12 (or F12) export the UI interface, preload the resource in the code and instantiate the UI interface. The final display effect is shown as shown in Figure 4.

![4](/zh/2.x/layaair-ts/ide-component-detailed-panel-4-c0b8d9ce.gif)</br>(figure 4)



## 2. Create Panel components through code

In addition to the visual operations that can be visualized directly in the UI interface, the panel component is also simple to implement the above effect in the code.

The effect that is implemented in code is as shown in Figure 5:

![5](/zh/2.x/layaair-ts/ide-component-detailed-panel-5-9698e30c.gif)</br>(figure 5)

**Sample code : **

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
