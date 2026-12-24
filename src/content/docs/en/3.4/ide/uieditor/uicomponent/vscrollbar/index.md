---
title: "Vertical scroll bar component (VScrollBar)"
description: "VScrollBar Component is a vertical scrollbar component. When the data is too much to show that the area cannot be contained, the end user can use the data section displayed by theVScrollBar component control.VScrollBar component interfaces are referred to VScrollBar API."
slug: "ide/uieditor/uicomponent/vscrollbar"
---

<span id="一通过layaair-ide创建vscrollbar组件"></span>

## 1. Create VScrollBar component through LayaAir IDE

VScrollBar Component is a vertical scrollbar. The end-user can use it when there is too much data to show that the area cannot be contained. VScrollBar Component controls the data part of the display. VScrollBar Script interface for component [VScrollBar API](/docs/en/3.4/api/VScrollBar.html)。

<span id="11-创建vscrollbar"></span>

### 1.1 Create VScrollBar

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

The scrollbar consists of four parts: an orbital chart, a slide button and two arrow buttons. The name of the VScrollBar image resource corresponds to [Resource Naming Rules](/ide/uieditor/uicomponent/), and the example of LayaAir 's own resource is given below:

![1-2](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-2.png)

(Figure 1-2) Orbital diagram

![1-3](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-3.png)

(Figure 1-3) Slider button

![1-4](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-4.png)

(Figure 1-4) Arrow Button 1

![1-5](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-5.png)

(Figure 1-5) Arrow Button 2

The display effect after creating VScrollBar is as follows:

![1-6](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-6.png)

(Figures 1-6)



<span id="12-vscrollbar属性"></span>

### 1.2 VScrollBar properties

The unique properties of VScrollBar are as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-7.png" alt="1-7" style="zoom:100%;" />

(Figures 1-7)

| **Attributes**                  | **Function description**                                                 |
| ------------------------- | ------------------------------------------------------------ |
| texture  **skin**             | An image resource address for the scroll bar orbital map.                                 |
| 9th Mt. **sizeGrid**       | Effective scale mesh data for scroll bar orbital chart resources (Nix Mural data).           |
| Maximum value **max**            | represents the maximum scrolling position of the slider (value value at the bottom).        |
| Minimum value **min**            | represents the minimum rolling position of the slider (value value at the highest point).        |
| Minimum scroll value **scrollSize** | Click on the number of buttons to scroll. Each time you click on the scrollbar arrow button, the value of the scrollbar changes (the amount of slider moves). |
| Current value **value**          | Scrollbar current progress value (current slider position).                           |
| mouseWheelEnable          | Whether to turn the mouse wheel on, default value is True. This property setup is effective after the rolling object target. |
| touchScrollEnable         | Whether to turn on the touch scroll, default value is true. This property setup is effective after the rolling object target. |
| hide                      | Whether to hide the scrollbar, defaults to false. Set it to True without displaying the scrollbar, but it can be properly scrolled. |
| autoHide                  | Whether to automatically hide the scrollbar, default value is false. Set it to True, to hide the scrollbar when you do not need to scroll, and to show the scrollbar when you need to scroll. |
| Show button **showButtons**  | Whether to display the arrow button, default value is true. When set to false, the arrow button will not be displayed. |
| rollRatio                 | Scroll decay factor, default 0.97.                                   |
| elasticDistance           | Rubber band effect limit distance, zero without rubber band effect.                      |
| elasticBackTime           | The rubber band bounces in milliseconds.                                 |

The following shows the effects of some scroll bar property settings:

After setting the value of attribute max of VScrollBar to 10, the value of attribute min to 0, and the value of attribute value to 3, the display effect is as follows:

![1-8](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-8.png)

(Figures 1-8)

At runtime, you can control the scroll bar's value by dragging the slider or clicking the arrow buttons. Set the property scrollSize to 1, then every time you click the scroll bar arrow button, the value of the scroll bar changes by 1. The effect is as follows:

![1-9](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-9.webp)

(Animation 1-9)

After setting the mouseWheelEnable attribute to true, you can enable mouse wheel scrolling. However, this property must be set to a scrolling object to be effective. The scrolling object here is Panel as an example. The effect is as shown in the animation 1-10. The vertical scroll bar is controlled through the mouse wheel.

![1-10](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-10.webp)

(Animation 1-10)

After setting the touchScrollEnable property to true, touch scrolling can be enabled. This property must also be set to a scroll object before it is valid. As shown in the animation 1-11, you can drag the Panel component and the vertical scroll bar will scroll accordingly.

![1-11](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-11.gif)

(Animation 1-11)

After setting the hide attribute to true, the scroll bar will not be displayed, but you can scroll normally. The effect is shown in the following animation:

![1-12](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-12.webp)

(Animation 1-12)

After setting the autoHide attribute to true, the scroll bar will be automatically hidden. When the operation content is scrolled, the scroll bar will be displayed, and when the scrolling is stopped, the scroll bar will be automatically hidden. The effect is as follows:

![1-13](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-13.webp)

(Animation 1-13)

Set the rollRatio attribute. The smaller the value, the smaller the change in scrolling speed. Animation 1-14 The left picture shows the effect of setting rollRatio to 1, and the right picture shows the effect of setting rollRatio to 0.1. Obviously, the larger the value of rollRatio, the faster the scrolling speed.

<img src="/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-14-1.webp" alt="1-14-1" style="zoom:50%;" /><img src="/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-14-2.webp" alt="1-14-2" style="zoom:50%;" />

(Animation 1-14)

Vertical scrollbar supports rubber band technology. Animation 1-15 demonstrates the effect of setting the limit distance of the rubber band effect to elasticDistance to 200 and the rubber band rebound time to 500 milliseconds.

![1-15](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-1-15.webp)

(Animation 1-15)



<span id="13-脚本控制vscrollbar"></span>

### 1.3 Script control VScrollBar

In the Scene2D property settings panel, add a custom component script. Then, drag the VScrollBar into its exposed property entry. You need to add the following sample code to implement script control of VScrollBar:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.VScrollBar })
    public vscroll: Laya.VScrollBar;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.vscroll.skin = "atlas/comp/vscroll.png";//Scroll strip skin
        this.vscroll.width = 300;//Width of scrollbars
        this.vscroll.pos(300, 300);//Location of scrollbar
        this.vscroll.min = 0;//Minimum scrolling position of slider
        this.vscroll.max = 10;//Maximum scroll position of slider
        this.vscroll.scrollSize = 1;//Number of scrolls to click on buttons
    }

}
```



<span id="二通过代码创建vscrollbar组件"></span>

##  2. Create VScrollBar component through code 

When writing code, it is inevitable that UI is controlled by code, `UI_VScrollBar` class is created and VScrollBar is set by code. The following example shows how VScrollBar is created by code and the value of the scrollbar is displayed by a Text component. Developer can create VScrollBar by setting the code itself.

**Sample code:**

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_VScrollBar extends Laya.Script {

    constructor() {
        super();
    }
    // Text component, value value to show scrollbars
    public text: Laya.Text;

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        // Create Text
        this.text = new Laya.Text();
        this.text.pos(300, 260);
        this.owner.addChild(this.text);

        // Scroll strip skin resources
        var skins: any[] = [];
        skins.push("atlas/comp/vscroll.png", "atlas/comp/vscroll$bar.png", "atlas/comp/vscroll$down.png", "atlas/comp/vscroll$up.png");

        Laya.loader.load(skins).then(() => {
            // Create Scrollbar
            var vs: Laya.VScrollBar = new Laya.VScrollBar();
            vs.skin = "atlas/comp/vscroll.png";
            vs.height = 300;
            vs.pos(300, 300);
            vs.min = 0;
            vs.max = 100;
            vs.changeHandler = new Laya.Handler(this, this.onChange);
            this.owner.addChild(vs);
        });
    }

    private onChange(value: number): void {
        this.text.text = "滚动条的位置： value=" + value;
    }

}
```

**running result:**

![2-1](/zh/3.0/ide/uieditor-uicomponent-vscrollbar-2-1.webp)

(Animation 2-1)



