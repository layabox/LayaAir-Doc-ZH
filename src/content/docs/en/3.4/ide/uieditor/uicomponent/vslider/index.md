---
title: "Vertical slider component (VSlider)"
description: "HSlider and VSlider component are sub-categories of Slider component, which represent both horizontal slider and vertical slider bars. Users can select values by moving slider blocks between slider orbits. They are often used for, for example, player progress control, volume size control, value adjustment on some UI. VSlider details are available for API."
slug: "ide/uieditor/uicomponent/vslider"
---

<span id="一通过layaair-ide创建vslider组件"></span>

## 1. Create VSlider component through LayaAir IDE

HSlider and VSlider component are sub-categories of Slider component, which means both horizontal slider and vertical slider, respectively. Users can select values by moving slider blocks between slider orbits. They are often used for, for example, player progress control, volume size control, value adjustment on some UI. VSlider 's detailed profile can be viewed at [API](/docs/en/3.4/api/VSlider.html).

<span id="11-创建vslider"></span>

### 1.1 Create VSlider

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-vslider-1-1.png" alt="1-1" style="zoom: 50%;" />

(Figures 1-1)

The slider may consist of two or three parts. In the case of two parts, it includes base map resources `vslider.png` and slide resources `vslider$bar.png`, as shown in figure 1-2. The resources should have at least two of them, otherwise the slide function cannot be achieved.

![1-2](/zh/3.0/ide/uieditor-uicomponent-vslider-1-2.png)

(Figures 1-2)

In the case of three-part slide bars, there are slide resources `vslider$bar.png`, progress bar resources `vslider$progress.png`, and base chart resources `vslider.png`, as shown in figure 1-3. If there is a lack of progress line resources, the component will not be wrong to report, but will not show progress.

![1-3](/zh/3.0/ide/uieditor-uicomponent-vslider-1-3.png)

(Figures 1-3)

>Progress bar resources `vslider$progress.png` can be swapped to base map resources `vslider.png` and the progress can be shown in reverse.

The VSlider component created by LayaAir by default is composed of two parts. As shown in the animation 1-4, the VSlider component is arranged vertically. The slider track expands from top to bottom, and dragging the slider with the mouse will display numerical labels.

<img src="/zh/3.0/ide/uieditor-uicomponent-vslider-1-4.webp" alt="1-4" style="zoom:50%;" />

(Animation 1-4)



<span id="12-vslider属性"></span>

### 1.2 VSlider properties

The unique properties of VSlider are as follows:

![1-5](/zh/3.0/ide/uieditor-uicomponent-vslider-1-5.png)

(Figures 1-5)

| **Attributes**                        | **Function description**                                                 |
| ------------------------------- | ------------------------------------------------------------ |
| Maximum value **max**                  | The default value for slider to bottom is 100                        |
| Minimum value **min**                  | The default value for slider to the top is 0                          |
| Show Label **showLabel**          | Whether to show tabs. Default is True, and value is shown when running a drag slider        |
| Show progress bar **showProgress**     | Whether to display the progress bar. Default is false, and if there is a progress bar resource `vslider$progress.png`, this can be ticked |
| texture  **skin**                   | Bottom resource for the slider                                             |
| 9th Mt. **sizeGrid**             | Effective scale mesh data for slider baseline resources (Nix mesh data)               |
| Temperature Change Unit **tick**           | The smallest unit of the tic value of the slider. The amount of change in the value of the slider slider value is 1 for each slider. |
| Current scale **value**            | The current scale, the current value of the slider, should be equal to or between max or min |
| Allow click Jump **allowClickBack** | Whether to allow the value to change by clicking a slider. Default is true. The slider can change the value by clicking on the target area of the slide bar so that the slider can quickly jump to the current scale. For false, it is prohibited to change the value by clicking the slider, and only the drag slider changes the value. |

After setting the value of attribute max of VSlider to 20, the value of attribute min to 0, and the value of attribute value to 5, the display effect is as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-vslider-1-6.png" alt="1-6" style="zoom: 50%;" />

(Figures 1-6)

Set the attribute showLabel to true, the attribute showProgress to true, and the attribute tick value to 3. The effect is as shown in the following animation:

<img src="/zh/3.0/ide/uieditor-uicomponent-vslider-1-7.webp" alt="1-7" style="zoom:80%;" />

(Animation 1-7)

Progress bar resources `vslider$progress.png` can be exchanged with base map resources `vslider.png`, with the following effects:

<img src="/zh/3.0/ide/uieditor-uicomponent-vslider-1-8.webp" alt="1-8" style="zoom:80%;" />

(Animation 1-8)



<span id="13-脚本控制vslider"></span>

### 1.3 Script control VSlider

In the Scene2D property settings panel, add a custom component script. Then, drag the VSlider into its exposed property entry. You need to add the following sample code to implement script control VSlider:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({type:Laya.VSlider})
    public vslider: Laya.VSlider;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.vslider.pos(300,300);//Slide bar position
        this.vslider.skin = "resources/vslider.png";//Slider Bottom Chart Skin
        this.vslider.value = 0.5;
        this.vslider.max = 50;
        this.vslider.min = 0;
        this.vslider.tick = 1;
        this.vslider.showProgress = true;//vslider$progress.png resources must exist, otherwise they will be misreported.
    }
}
```



<span id="二通过代码创建vslider组件"></span>

## 2. Create VSlider component through code

Sometimes, you need to control UI components with code, create the UI_VSlider class, and set the VSlider through code. The following example creates a VSlider component using code and outputs its value on the console.

Sample code:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_VSlider extends Laya.Script {

    constructor() {
        super();
    }

    onAwake(): void {
		let skins: any[] = [];
		skins.push("vslider.png", "vslider$bar.png");//Photo resource from "Examples of Engine API Use"
		Laya.loader.load(skins, Laya.Handler.create(this, this.placeVSlider));
	}

	private placeVSlider(): void {
		let vs: Laya.Slider = new Laya.VSlider();
		vs.skin = "vslider.png";

		vs.height = 300;
		vs.pos(400, 50);
		vs.min = 0;
		vs.max = 100;
		vs.value = 50;
		vs.tick = 1;

		vs.changeHandler = new Laya.Handler(this, this.onChange);
		this.owner.addChild(vs);
	}

	private onChange(value: number): void {
		console.log("滑块的位置：" + value);
	}
}
```

running result:

<img src="/zh/3.0/ide/uieditor-uicomponent-vslider-2-1.webp" alt="2-1" style="zoom: 50%;" />

(Animation 2-1)

