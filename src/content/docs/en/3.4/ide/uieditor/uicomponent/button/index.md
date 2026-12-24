---
title: "Button component (Button)"
description: "button (Button) component is one of the most commonly used components to display text labels, icons, or both. The button image (skin) resources in Layair IDE are usually named after btn. For a description of the prupty interface of Button component, refer to Button API."
slug: "ide/uieditor/uicomponent/button"
---

<span id="1layaair-ide中使用button组件"></span>

## 1. Use Button component in LayaAir IDE

Button component is one of the most common components to display text labels, icons, or both. Buttons in LayaAir IDE are also displayed.[Resource Naming](/ide/uieditor/uicomponent/) The prefix is usually btn. Information about the Button interface is available. [Button API](/docs/en/3.4/api/Button.html)。



<span id="11-创建button组件"></span>

### 1.1 Create Button component

Creates Button using LayaAir IDE is very simple and, by visualizing IDE, the creation and layout of component is achieved without any need for a program base, as well as the recommended component creation. As shown in Figure 1-1, it can be created by the middle right button of the`Hierarchy` window, or by adding drag from the `Widgets` window.

<img src="/zh/3.0/ide/uieditor-uicomponent-button-1-1.png" alt="1-1" style="zoom:80%;" />

(Figures 1-1)

This process does not require any programming and can be completely left to the artist or planner to implement. This reduces communication costs with programmers and speeds up game development efficiency.



<span id="12-button属性"></span>

### 1.2 Button properties

The unique properties of the Button component are as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-button-1-2.png" alt="1-2" style="zoom: 80%;" />

(Figures 1-2)

| Attributes                              | Function description                                                     |
| --------------------------------- | ------------------------------------------------------------ |
| Switch Switches **toggle**               | Whether to switch the display status of the buttons. Defaults are false, and the button clicks directly to restore the initial state. Ticking is True, you can display the status by clicking on the switch button, which, when clicking on the button, will remain in the selected (continuous) state, and click again to restore the status. |
| Texture Status **stateNum**             | buttons the state of the skin supports the single (1), two (2) and three (3) buttons.  |
| Default selection **selected**             | buttons are selected, defaults to false. When set to True, the buttons will remain selected (continuously press) without changing the other state (unless the status changes are made in the code). |
| texture  **skin**                     | button. Sets the skin state of state according to the skin resource. |
| 9th Mt. **sizeGrid**               | Effective scale mesh data for the bitmap: upper margin, right distance, lower margin, left margin, whether to fill again. |
| Text Label **label**                | button.                                             |
| Tab Fonts **labelFont**            | font for text labels.                                             |
| Tab font size **labelSize**        | Font size of the text label.                                         |
| Coarse tabs **labelBold**            | Whether the text label is thicker by default.                              |
| Label Status Colour **labelColors**      | The mouse sets the colour of the text tabs in each state (down) when the element is released (up), and when the mouse moves to the element (over). |
| Label Horizontal Alignment **labelAlign**       | Text label horizontal alignment mode: left,center,right, by default. |
| Tab Vertical Alignment **labelVAlign**      | Vertical alignment mode for text tabs: Top, Middle, bottom, by default. |
| Tab margin **labelPadding**         | Text tab. Format: Top margin, right margin, lower margin, left margin.       |
| Label Stroke Width **labelStroke** | The stroke width of the text label in pixels. Default is 0, meaning no stroke. |
| Tabside Color **labelStrokeColor** | The colour on which the text label is drawn is expressed as a string and the value is #000000 (black).  |
| Tab State Edge **strokeColors**   | Check to set the side colour of the text based on the status setting. Sets the side colour in three states: when the mouse moves to the element (up), when the mouse moves to the element (over), when the mouse presses (down), the side colours are set differently. |

The following will focus on the properties of the Button component that are difficult to understand through text.

<span id="121-按钮皮肤skin"></span>

#### 1.2.1 Button skin (skin)

The skin of the button is divided into single state (1), two states (2) and three states (3) due to different cutting methods. The state here refers to the state of the button skin.

Three-state is often used in PC browsers, which divides skin pictures into three parts in equal proportions in the vertical direction. Figure 1-3 shows the button skin (button.png) that comes with LayaAir. From top to bottom: the status skin when the mouse bounces up or leaves, the status skin when the mouse passes by, and the status skin when the mouse is pressed and selected. status skin.

![1-3](/zh/3.0/ide/uieditor-uicomponent-button-1-3.png)

(Figures 1-3)

On mobile devices, only two states are usually used. The picture is cut into two parts in the vertical direction in equal proportions. The upper part is the state skin when the button is popped up or unselected, and the lower part is the skin when the button is selected and pressed. Status skin.

Single-state buttons do not cut images. No matter what the state is, the button has only one skin and remains unchanged.

<span id="122-指定按钮皮肤的切割状态statenum"></span>

#### 1.2.2 Specify the cutting state of the button skin (stateNum)

The attribute value of stateNum determines the cutting method of the skin resource image. The default value is 3, which means that by default, you press the 3-state button to cut and divide it into 3 equal parts. If it is a two-state button, you need to set the attribute value of stateNum to 2 and cut it into two parts proportionally. The singleton button is set to 1 and no cutting is performed.

What needs to be noted here is that the specified button state needs to correspond to the button skin. If it is a three-state button skin, stateNum is set to 2. After cutting, as shown in Figure 1-4, it is wrong.

![1-4](/zh/3.0/ide/uieditor-uicomponent-button-1-4.png)

(Figures 1-4)

<span id="123-根据状态设置按钮的文本描边颜色strokecolors"></span>

#### 1.2.3 Set the text stroke color of the button according to the state (strokeColors)

labelStrokeColor can set a uniform color for the text stroke of the button (the color is consistent in different states). The strokeColors property can set the stroke text color of the button according to different states.

As shown in Figure 1-5, the sequence format for setting strokeColors colors is: upColor (the color of the pop-up or leaving state), overColor (the color of the passing state), downColor (the color of the pressed and selected states).

![1-5](/zh/3.0/ide/uieditor-uicomponent-button-1-5.png)

(Figures 1-5)

If you want to feel the change of stroke color more clearly, you can set the attribute values ​​such as button size, text label font size and stroke width to be larger. The effect is as shown in the animation 1-6.

<img src="/zh/3.0/ide/uieditor-uicomponent-button-1-6.webp" alt="1-6" style="zoom:80%;" />

(Animation 1-6)



<span id="13-脚本控制button"></span>

### 1.3 Script Control Button

Sometimes, to set Button-related properties through code, you need to use scripts. In the Scene2D property settings panel, add a custom component script. Then, drag the Button component into its exposed property entry. Add the following sample code to the script file:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Button })
    public btn: Laya.Button;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.btn.scale(5, 5); //Zoom in five times.
        this.btn.skin = "atlas/comp/button.png"; //Skin
        this.btn.stateNum = 3; //Skin state

        this.btn.label = "确定"; //Text Label
        this.btn.labelFont = "宋体"; //Text Tab Fonts
        this.btn.labelSize = 20; //Text Tab Font Size
        this.btn.labelBold = true; //Text tabs thick
        this.btn.labelAlign = "center"; //Align text label horizontally

        this.btn.labelStroke = 3; //Text Tab Font Edge
        this.btn.labelStrokeColor = "#ffffff"; //Colour of the side
        this.btn.strokeColors = "#000000, #c6ff00, #001aff"; //Colour of the side of the picture under each state
        this.btn.labelColors = "#0100ff, #16fa0e, #ff0000"; //Text colours under each state

        // this.btn.toggle = true; / / Whether to keep the click status
        // this.btn.selected = true; / / whether selected
    }
}
```



<span id="2button代码创建"></span>

## 2. Button code creation

Creating a Button component using the LayaAir engine is relatively simple. It usually only requires a few steps, loading resources, creating a Button instance, adding the Button to the current scene, and finally setting the properties of the Button component. For specific implementation, please refer to the following code and comments:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Button extends Laya.Script {

    private COLUMNS: number = 2;
    private BUTTON_WIDTH: number = 147;
    private BUTTON_HEIGHT: number = 165 / 3;
    private HORIZONTAL_SPACING: number = 200;
    private VERTICAL_SPACING: number = 100;

    private xOffset: number;
    private yOffset: number;

    private skins: any[];

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        // The following photo resources are from the Engine API Use Example project:
        this.skins = ["resources/res/ui/button-1.png", "resources/res/ui/button-2.png", "resources/res/ui/button-3.png",
            "resources/res/ui/button-4.png", "resources/res/ui/button-5.png", "resources/res/ui/button-6.png"];

        // Calculate the deviation from Button to the center of the stage.
        this.xOffset = (Laya.stage.width - this.HORIZONTAL_SPACING * (this.COLUMNS - 1) - this.BUTTON_WIDTH) / 2;
        this.yOffset = (Laya.stage.height - this.VERTICAL_SPACING * (this.skins.length / this.COLUMNS - 1) - this.BUTTON_HEIGHT) / 2;

        Laya.loader.load(this.skins).then(() => {
            this.onUIAssetsLoaded();
        });
    }

    private onUIAssetsLoaded(e: any = null): void {
        for (var i: number = 0, len: number = this.skins.length; i < len; ++i) {
            var btn: Laya.Button = this.createButton(this.skins[i]);
            var x: number = i % this.COLUMNS * this.HORIZONTAL_SPACING + this.xOffset;
            var y: number = (i / this.COLUMNS | 0) * this.VERTICAL_SPACING + this.yOffset;
            btn.pos(x, y);
            console.log(x, y);
        }
    }

    private createButton(skin: string): Laya.Button {
        var btn: Laya.Button = new Laya.Button(skin);
        this.owner.addChild(btn);
        return btn;
    }
}
```

The running effect of the above code is shown in Figure 2-1:

![2-1](/zh/3.0/ide/uieditor-uicomponent-button-2-1.webp)

 (Animation 2-1)



