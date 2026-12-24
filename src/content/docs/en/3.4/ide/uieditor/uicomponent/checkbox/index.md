---
title: "Multiple selection box component (CheckBox)"
description: "CheckBox is a multi-choice box that inherits from Button. It consists of two parts, selecting the status box and the content label. The status box is selected as a photo resource, and the content label is a text. For a description of the policy interface for the CheckBox component, please refer to CheckBox API."
slug: "ide/uieditor/uicomponent/checkbox"
---

CheckBox is a multi-choice box that inherits from Button. It consists of two parts, selecting the status box and the content label. The status box is selected as a photo resource, and the content label is a text. For a description of the shellBox interface, please refer to [CheckBox API](/docs/en/3.4/api/CheckBox.html).

<span id="一通过layaair-ide创建checkbox组件"></span>

## 1. Create the CheckBox component through LayaAir IDE

<span id="11-创建checkbox"></span>

### 1.1 Create CheckBox

As shown in Figure 1-1, click to select the CheckBox component in the widget panel, drag it to the page editing area, or create it by right-clicking in the hierarchy window to add the CheckBox component to the page.

<img src="/zh/3.0/ide/uieditor-uicomponent-checkbox-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

The selection state box of the CheckBox component is an image resource, usually a three-state or two-state image resource. The default skin resources are as shown below:

![1-2](/zh/3.0/ide/uieditor-uicomponent-checkbox-1-2.png)

(Figures 1-2)



<span id="12-checkbox属性"></span>

### 1.2 CheckBox attribute

The unique properties of CheckBox are as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-checkbox-1-3.png" alt="1-3" style="zoom:100%;" />

(Figures 1-3)

| **Property Name**                        | **Function description**                                                 |
| --------------------------------- | ------------------------------------------------------------ |
| Switch Switches **toggle**               | Press whether to switch the display state of the component when you want to turn. The display state can be changed by clicking on the display state. When you want to click on the page, the initial state can be restored directly. The profile does not normally change to false, otherwise it will never be selected. |
| Default selection **selected**             | Whether the multi-bar is selected is defaulted to False. When set to True, the multi-bar initial state becomes the selected state. |
| texture  **skin**                     | Select the image resource for the box, set up to set the stateNum skin status according to the skin resource |
| Text Label **label**                | Text tab for multiple boxes                                             |
| Tab Fonts **labelFont**            | Fonts for text labels                                               |
| Tab font size **labelSize**        | Font Size of Text Tab                                           |
| Coarse tabs **labelBold**            | Whether the text label is bold, default is False                              |
| Label Status Colour **labelColors**      | The colour of the text tabs in each state when the mouse moves out (up), the mouse is suspended (over), and the mouse presses (down) |
| Tab Vertical Alignment **labelVAlign**      | Vertical alignment mode for text tabs:top, middle, bottom, default top alignment  |
| Tab margin **labelPadding**         | Text tab. Format: Top margin, right margin, lower margin, left margin         |
| Label edge width **labelStroke**       | Text tab in pixels. default value 0 means no side      |
| Tabside Color **labelStrokeColor** | Colours on which the text tab is drawn, expressed in string, with default value of #000000 (black)    |
| Tab State Edge **strokeColors**   | Check to set the side colour of the text according to the status. Set the side colour in three states: mouse moveout (up), mouse suspend (over), mouse pressdown (down), three states can set different side colours |

Compared with the radio button component, the feature of the multi-select box component is that the state can be restored after selection, as shown in the animation 1-4.

![1-4](/zh/3.0/ide/uieditor-uicomponent-checkbox-1-4.webp)

(Animation 1-4)

> The rest of the program is the same as Button, and can be understood by the document [button](/ide/uieditor/uicomponent/button/).



<span id="13-脚本控制checkbox"></span>

### 1.3 Script control CheckBox

In the Scene2D property settings panel, add a custom component script. Then, drag the CheckBox component into its exposed property entry. You need to add the following sample code to implement script control CheckBox:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.CheckBox })
    public checkbox: Laya.CheckBox;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.checkbox.pos(300, 300);
        // this.checkbox.selected = true;
        this.checkbox.label = "多选框";
        this.checkbox.labelBold = true;
        this.checkbox.labelSize = 30;
        this.checkbox.labelColors = "#0100ff, #16fa0e, #ff0000"; //Text colours under each state
        this.checkbox.labelStroke = 3;
        this.checkbox.strokeColors = "#000000, #c6ff00, #001aff"; //Colour of the side of the picture under each state
    }
}
```



<span id="二代码创建checkbox"></span>

## 2. Code to create CheckBox

When writing the code, it is necessary to control the UI by code, create the `UI_CheckBox` class and set the code with the relevant CheckBox compliance. The following example shows how to create a ChuckBox code and set it with the policy.

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_CheckBox extends Laya.Script {

    private COL_AMOUNT: number = 2;
    private ROW_AMOUNT: number = 3;
    private HORIZONTAL_SPACING: number = 200;
    private VERTICAL_SPACING: number = 100;
    private X_OFFSET: number = 100;
    private Y_OFFSET: number = 50;

    // Photo resource from "Examples of Engine API Use"
    private skins: any[] = [
        "resources/res/ui/checkbox (1).png",
        "resources/res/ui/checkbox (2).png",
        "resources/res/ui/checkbox (3).png",
        "resources/res/ui/checkbox (4).png",
        "resources/res/ui/checkbox (5).png",
        "resources/res/ui/checkbox (6).png"
    ];
    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        Laya.loader.load(this.skins).then(() => {
            this.onCheckBoxSkinLoaded();
        });
    }

    private onCheckBoxSkinLoaded(e: any = null): void {
        let cb: Laya.CheckBox;
        for (let i: number = 0; i < this.COL_AMOUNT; ++i) {
            for (let j: number = 0; j < this.ROW_AMOUNT; ++j) {
                cb = this.createCheckBox(this.skins[i * this.ROW_AMOUNT + j]);
                cb.selected = true;

                cb.x = this.HORIZONTAL_SPACING * i + this.X_OFFSET;
                cb.y += this.VERTICAL_SPACING * j + this.Y_OFFSET;

                // Add an event to the left of the three CheckBox to enable it to switch tabs
                if (i == 0) {
                    cb.y += 20;
                    cb.on("change", this, this.updateLabel, [cb]);
                    this.updateLabel(cb);
                }
            }
        }
    }

    private createCheckBox(skin: string): Laya.CheckBox {
        let cb: Laya.CheckBox = new Laya.CheckBox(skin);
        this.owner.addChild(cb);

        cb.labelColors = "white";
        cb.labelSize = 20;
        cb.labelFont = "Microsoft YaHei";
        cb.labelPadding = "3,0,0,5";

        return cb;
    }

    private updateLabel(checkBox: Laya.CheckBox): void {
        checkBox.label = checkBox.selected ? "已选中" : "未选中";
    }
}
```

The running effect is shown in the following animation:

![2-1](/zh/3.0/ide/uieditor-uicomponent-checkbox-2-1.webp)

(Animation 2-1)









