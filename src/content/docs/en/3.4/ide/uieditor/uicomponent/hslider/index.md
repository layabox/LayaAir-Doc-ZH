---
title: "Horizontal slider component (HSlider)"
description: "HSlider and VSlider component are sub-categories of Slider component, which means both horizontal slider and vertical slider, respectively. Users can select values by moving slider blocks between slider orbits. They are often used for, for example, player progress control, volume size control, value adjustment on some UI. HSlider's detailed profile allows for API."
slug: "ide/uieditor/uicomponent/hslider"
---

<span id="一通过layaair-ide创建hslider组件"></span>

## 1. Create HSlider component through LayaAir IDE

HSlider and VSlider component are sub-categories of Slider component, which means both horizontal slider and vertical slider. Users can select values by moving slider blocks between slider orbits. They are often used for, for example, player progress control, volume size control, value adjustment on some UI. HSlider's detailed profile can be viewed at [API](/docs/en/3.4/api/HSlider.html).

<span id="11-创建hslider"></span>

### 1.1 Create HSlider

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-hslider-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

The slider may consist of two or three parts. In the case of two parts, it includes base map resources `hslider.png` and slide resources `hslider$bar.png`, as shown in figure 1-2. The resources should have at least two of them, otherwise the slide function cannot be achieved.

![1-2](/zh/3.0/ide/uieditor-uicomponent-hslider-1-2.png)

(Figures 1-2)

In the case of three-part slide bars, there are slide resources `hslider$bar.png`, progress bar resources `hslider$progress.png`, and base chart resources `hslider.png`, as shown in figure 1-3. If there is a lack of progress line resources, the component will not be wrong to report, but will not show progress.

<img src="/zh/3.0/ide/uieditor-uicomponent-hslider-1-3.png" alt="1-3" style="zoom:80%;" />

(Figures 1-3)

> Progress bar resources `hslider$progress.png` can be swapped to base map resources `hslider.png` and the progress can be shown in reverse.

The HSlider component created by LayaAir by default is composed of two parts. As shown in the animation 1-4, the HSlider component adopts the horizontal direction. The slider track expands from left to right, and dragging the slider with the mouse will display numerical labels.

<img src="/zh/3.0/ide/uieditor-uicomponent-hslider-1-4.webp" alt="1-4" style="zoom:50%;" />

(Animation 1-4)



<span id="12-hslider属性"></span>

### 1.2 HSlider properties

The unique properties of HSlider are as follows:

![1-5](/zh/3.0/ide/uieditor-uicomponent-hslider-1-5.png)

(Figures 1-5)

| **Attributes**                        | **Function description**                                                 |
| ------------------------------- | ------------------------------------------------------------ |
| Maximum value **max**                  | The default value for slider to the right is 100                        |
| Minimum value **min**                  | The default value for slider to the leftmost value is 0                          |
| Show Label **showLabel**          | Whether to show tabs. Default is True, and value is shown when running a drag slider        |
| Show progress bar **showProgress**     | Whether to display the progress bar. Default is false, and if there is a progress bar resource `hslider$progress.png`, this can be ticked |
| texture  **skin**                   | Bottom resource for the slider                                             |
| 9th Mt. **sizeGrid**             | Effective scale mesh data for slider baseline resources (Nix mesh data)               |
| Temperature Change Unit **tick**           | The smallest unit of the tic value of the slider. The amount of change in the value of the slider slider value is 1 for each slider. |
| Current scale **value**            | The current scale, the current value of the slider, should be equal to or between max or min |
| Allow click Jump **allowClickBack** | Whether to allow the value to change by clicking a slider. Default is true. The slider can change the value by clicking on the target area of the slide bar so that the slider can quickly jump to the current scale. For false, it is prohibited to change the value by clicking the slider, and only the drag slider changes the value. |

After setting the value of attribute max of HSlider to 20, the value of attribute min to 0, and the value of attribute value to 5, the display effect is as follows:

![1-6](/zh/3.0/ide/uieditor-uicomponent-hslider-1-6.png)

(Figures 1-6)

Set the attribute showLabel to true, the attribute showProgress to true, and the attribute tick value to 3. The effect is as shown in the following animation:

![1-7](/zh/3.0/ide/uieditor-uicomponent-hslider-1-7.webp)

(Animation 1-7)

Progress bar resources `hslider$progress.png` can be exchanged with base map resources `hslider.png`, with the following effects:

![1-8](/zh/3.0/ide/uieditor-uicomponent-hslider-1-8.webp)

(Animation 1-8)



<span id="13-脚本控制hslider"></span>

### 1.3 Script control HSlider

In the Scene2D property settings panel, add a custom component script. Then, drag the HSlider into its exposed property entry. You need to add the following sample code to implement script control of HSlider:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.HSlider })
    public hslider: Laya.HSlider;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.hslider.pos(300, 300);//Slide bar position
        this.hslider.skin = "resources/hslider.png";//Slider Bottom Chart Skin
        this.hslider.value = 0.5;
        this.hslider.max = 50;
        this.hslider.min = 0;
        this.hslider.tick = 1;
        this.hslider.showProgress = true;//The hslider$press.png resource must exist, otherwise it will be misreported.
    }
}
```



<span id="二通过代码创建hslider组件"></span>

## 2. Create HSlider component through code

Sometimes, you need to control UI components with code, create the UI_HSlider class, and set the HSlider through code. The following example uses code to create an HSlider component and outputs its value on the console.

Sample code:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_HSlider extends Laya.Script {

    constructor() {
        super();
    }

    onAwake(): void {
        let skins: any[] = [];
        skins.push("hslider.png", "hslider$bar.png");//Photo resource from "Examples of Engine API Use"
        Laya.loader.load(skins, Laya.Handler.create(this, this.placeHSlider));
    }

    private placeHSlider(): void {
        let hs: Laya.Slider = new Laya.HSlider();
        hs.skin = "hslider.png";

        hs.width = 300;
        hs.pos(50, 500);
        hs.min = 0;
        hs.max = 100;
        hs.value = 50;
        hs.tick = 1;

        hs.changeHandler = new Laya.Handler(this, this.onChange);
        this.owner.addChild(hs);
    }

    private onChange(value: number): void {
        console.log("滑块的位置：" + value);
    }
}
```

running result:

![2-1](/zh/3.0/ide/uieditor-uicomponent-hslider-2-1.webp)

(Animation 2-1)