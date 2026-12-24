---
title: "Display text component (Label)"
description: "Label component is used to display a text. For the Sabel component interface, please refer to Label API."
slug: "ide/uieditor/uicomponent/label"
---

<span id="一通过layaair-ide创建label组件"></span>

## 1. Create Label component through LayaAir IDE

Label component is used to display a text. The script interface of the Label component is available for reference [Label API](/docs/en/3.4/api/Label.html).

<span id="11-创建label"></span>

###     1.1 Create Label

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-label-1-1.png" alt="1-1" style="zoom:67%;" />

(Figures 1-1)

After dragging the Label component into the editing area and setting the value of the text attribute to LayaAir IDE, the display effect is as follows:

![1-2](/zh/3.0/ide/uieditor-uicomponent-label-1-2.png)

(Figures 1-2)

<span id="12-label-属性"></span>

###  1.2 Label attribute

<img src="/zh/3.0/ide/uieditor-uicomponent-label-1-3.png" alt="1-3" style="zoom:100%;" />

(Figures 1-3)

| **Attributes**                        | Function description                                                     |
| ------------------------------- | ------------------------------------------------------------ |
| Text Contents **text**               | Practical content of the text                                               |
| Fonts **font**                   | Font name of text, e.g. `Microsoft YaHei`, where you can manually enter the usual fonts, or [Bitmap Fonts](/2d/advanced/usetext/#二位图显示文本组件) |
| Font Size **fontSize**           | Text font size, e.g. `50`, direct to positive integer                    |
| Single character rendering **singleCharRender** | Cache text in character to shared textmap with a font number for the same style share a global cache, defaults to false, and this option can be ticked to enhance performance if fonts require frequent changes |
| Text Colour **color**              | text, you can enter a color value directly, e. g. `#ffffff`, or click on the right side of the input bar to select the colour |
| Adapting from size **fitContent**      | No ("no"): no action; height and width ("yes"): the Label border can automatically be adjusted to the appropriate size depending on the size and volume of the text; height ("height"): the Label border only automatically adjusts heights. |
| Styles **style**                  | "**B** (old) in bold, ***I*** (italic) in italics, and `<u> **U** </u> in underlined form" |
| Syntax **syntax**                 | [Multi-style mixed](/2d/displayobject/text/), supports some HTML and UBB syntax. You can also tick templates to use variables in string |
| Alignment **align**                  | Horizontal alignment is left (left alignment), centerer (central alignment), right (right alignment); vertical alignment is Top (top alignment), Middle (central alignment), bottomtop (bottom alignment) |
| Sub-alignment **alignItems**        | Sub-point alignment, image and text alignment when the script is mixed, top (top), middle (central), bottom (bottom) |
| Background Colour **bgColor**            | Background colour. Check to enter a color value directly, e. g. `#ffffff`, or click on a picker of the input bar right side to select a color |
| Text border colour **borderColor**    | Text border colour, and then check to enter a colour value directly, e. g. `#ffffff`, or click on the right color picker of the input bar |
| Text exceeds settings **overflow**       | text spilling process with five modes. Visible: default mode, no adjustments. Hidden (hidden): do not display characters beyond the text field. Scroll: do not display text-extra-territorial character pixels and support Scroll interfaces. Shrink (auto-condensation): when exceeding the text field, the text as a whole is narrowed to fit the text box. |
| Automatic line break **wordWrap**           | Whether or not to switch lines automatically, boolean option defaults to `false`, and option `true` to open automatic lines |
| Paragraph Line Spacing **leading**          | Vertical line spacing, when an automatic line break is opened, the text is valid when it has more than one line. The spacing is in pixels, and a positive integer is sufficient. |
| Margins **padding**                | text margin, in pixels, consisting of an integer value of 4. "U" means distance from the upper border, "R" means distance from the right border, "D" means distance from the lower border, "L" means distance from the left border. |
| Underline Colours **underlineColor**   | Underline colour, you can enter a colour value directly, e. g. `#ffffff`, or click on the color picker of the input bar right side |
| Width of the frame **stroke**             | Width of profile, range 0~100                                        |
| Colour of the side **strokeColor**        | Text side colours, which you can enter directly, e. g. `#ffffff`, or click on the right side of the input bar to select the color |

 

<span id="13-脚本控制label"></span>

### 1.3 Script control Label

In the Scene2D property settings panel, add a custom component script. Then, drag the Label into its exposed property entry. Here is a sample code to implement script control of Label:

```typescript
const { regClass, property } = Laya;

@regClass()
export class LabelControl extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    @property( { type : Laya.Label } )
    public lab: Laya.Label;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        this.lab.pos(Laya.stage.width >> 1, Laya.stage.height >> 1); //Location
        this.lab.size(500, 30); //Size
        this.lab.pivot(this.lab.width/2, this.lab.height/2); //Axis Point
        this.lab.text = "大家好，欢迎大家来到LayaAir IDE"; //Text Contents
        this.lab.font = "宋体"; //Fonts
        this.lab.fontSize = 50; //Font Size
        this.lab.color = "#ff0000"; //Font Colour
        this.lab.bold = true; //Bold
        this.lab.italic = true; //Italic
        this.lab.underline = true; //Underline
        this.lab.underlineColor = "#ff0000"; //Underline Color
        this.lab.stroke = 5; //Width of the side
        this.lab.strokeColor = "#000000" ; //Colour of the side
        this.lab.wordWrap = true; //Automatic row wrapping
        this.lab.leading = 10; //Vertical line spacing
        this.lab.align = "left"; //Horizontal Alignment
        this.lab.valign = "top"; //Vertical Alignment
        this.lab.overflow = "visible"; //Text Overflow
        // this.lab.fitContent = "yes";// from size

        this.lab.bgColor = "#19a4f1"; //Background Colour
        this.lab.borderColor = "#f6ff03" //边框颜色
    }

}
```



<span id="二通过代码创建label组件"></span>

## 2. Create Label component through code

In project development, there are times when it does not want Label to be on the stage from the outset, but to be added when it is needed, which is created by code. In Scene2D, a custom component screent is added, creating the `UI_Label` class, creating Label by code, and its other property can also be set by code. The following examples illustrate how to create different skins by code, the developer can create text effects that fit its own needs by setting Labor.

**Sample code:**

```typescript
const { regClass, property } = Laya;
const Label = Laya.Label;
@regClass()
export class UI_Label extends Laya.Script {

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        this.setup();        
	}

	private setup(): void {
		this.createLabel("#FFFFFF", null).pos(30, 50);
		this.createLabel("#00FFFF", null).pos(290, 50);
		this.createLabel("#FFFF00", "#FFFFFF").pos(30, 100);
		this.createLabel("#000000", "#FFFFFF").pos(290, 100);
		this.createLabel("#FFFFFF", "#00FFFF").pos(30, 150);
		this.createLabel("#0080FF", "#00FFFF").pos(290, 150);
	}

	private createLabel(color: string, strokeColor: string): Laya.Label {
		const STROKE_WIDTH: number = 4;

		var label: Laya.Label = new Label();
		label.font = "Microsoft YaHei";
		label.text = "SAMPLE DEMO";
		label.fontSize = 30;
		label.color = color;

		if (strokeColor) {
			label.stroke = STROKE_WIDTH;
			label.strokeColor = strokeColor;
		}

		this.owner.addChild(label);

		return label;
	}
}
```

**Effects preview:**

![2-1](/zh/3.0/ide/uieditor-uicomponent-label-2-1.png)

(Figure 2-1)

 	