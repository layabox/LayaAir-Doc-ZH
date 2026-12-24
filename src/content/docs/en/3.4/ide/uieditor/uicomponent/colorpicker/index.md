---
title: "Color picker component (ColorPicker)"
description: "ColorPicker inherits from UIComponent, and ColorPicker component displays a list of multiple colour samples from which users can choose a colour. ColorPicker uses details to refer to ColorPicker API."
slug: "ide/uieditor/uicomponent/colorpicker"
---

ColorPicker inherits from UIComponent, and ColorPicker component displays a list of multiple colour samples from which users can select a colour. The detailed usage of ColorPicker can be referenced.[ColorPicker API](/docs/en/3.4/api/ColorPicker.html)。



<span id="一通过layaair-ide创建colorpicker"></span>

## 1. Create ColorPicker through LayaAir IDE

<span id="11-创建colorpicker"></span>

### 1.1 Create ColorPicker

As shown in Figure 1-1, click to select the ColorPicker component in the widget panel, drag and drop it into the page editing area, or create it by right-clicking in the hierarchy window to add the ColorPicker component to the page.

<img src="/zh/3.0/ide/uieditor-uicomponent-colorpicker-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)



<span id="12-colorpicker属性"></span>

### 1.2 ColorPicker properties

The unique properties of ColorPicker are as follows:

![1-2](/zh/3.0/ide/uieditor-uicomponent-colorpicker-1-2.png)

(Figures 1-2)

| Attributes                           | Functions                                                 |
| ------------------------------ | ---------------------------------------------------- |
| Default background colour **bgColor**       | Colour pane background colour                                   |
| Colour Borders **borderColor**   | Colours for pane border colours                                   |
| Enter box background color **inputBgColor**  | Background colour for the colour pane text box                           |
| Enter box text colour **inputColor**    | Colour of text fonts in the colour pane text box                   |
| Selected Colours **selectedColor**   | Color Picker's currently selected colour                          |
| texture  **skin**                  | The skin texture resource of the component will change according to the selected colour |

After the ColorPicker component gets the color value, it can be assigned in the project. It is very simple under the visual operation of the IDE. Just click on the color that needs to be adjusted and select it in the color panel.



<span id="二通过代码创建colorpicker"></span>

## 2. Create ColorPicker through code

When writing code, it is necessary to control UI by code, create class `UI_ColorPicker` and set the relevant ColorPicker by code. Example:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_ColorPicker extends Laya.Script {

	private skin: string = "atlas/comp/colorPicker.png";

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
		Laya.loader.load(this.skin).then( ()=>{
            this.onColorPickerSkinLoaded();
        } );
	}

	private onColorPickerSkinLoaded(e: any = null): void {
		let colorPicker: Laya.ColorPicker = new Laya.ColorPicker();
		colorPicker.selectedColor = "#ff0033";
		colorPicker.skin = this.skin;
		colorPicker.pos(100, 100);
		colorPicker.changeHandler = new Laya.Handler(this, this.onChangeColor, [colorPicker]);
		this.owner.addChild(colorPicker);

		this.onChangeColor(colorPicker);
	}

	private onChangeColor(colorPicker: Laya.ColorPicker, e: any = null): void {
		console.log(colorPicker.selectedColor);
	}
}
```

The running effect is shown in the following animation:

![2-1](/zh/3.0/ide/uieditor-uicomponent-colorpicker-2-1.webp)

(Animation 2-1)



