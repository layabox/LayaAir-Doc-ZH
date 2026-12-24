---
title: "Input text component (TextInput)"
description: "Text input box is a UI component that is often used in the game. TextInput is used whenever you want to enter. TextInput class API can refer to this."
slug: "ide/uieditor/uicomponent/textinput"
---

<span id="1-layaair-ide中使用textinput"></span>

## 1. Using TextInput in LayaAir IDE

Text input box is a UI component that is often used in the game. TextInput is used whenever you want to enter. TextInput class API can refer to [Here.](/docs/en/3.4/api/TextInput.html).

<span id="11-创建textinput"></span>

### 1.1 Create TextInput
 
As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-textinput-1-1.png" alt="1-1" style="zoom:67%;" />

(Figures 1-1)

<span id="12-textinput属性"></span>

### 1.2 TextInput property

<img src="/zh/3.0/ide/uieditor-uicomponent-textinput-1-2.png" alt="1-2" style="zoom:80%;" />

(Figures 1-2)

| **Attributes**                        | Function description                                                     |
| ------------------------------- | ------------------------------------------------------------ |
| Text Contents **text**               | Text content initially displayed                                           |
| Fonts **font**                   | Font name of text, e.g. `Microsoft YaHei`, where you can manually enter the usual fonts, or [Bitmap Fonts](/2d/advanced/usetext/#二位图显示文本组件) |
| Font Size **fontSize**           | Text font size, e.g. `50`, direct to positive integer                    |
| Single character rendering **singleCharRender** | Cache text in character to shared textmap with a font number for the same style share a global cache, defaults to false, and this option can be ticked to enhance performance if fonts require frequent changes |
| Text Colour **color**              | text, you can enter a color value directly, e. g. `#ffffff`, or click on the right side of the input bar to select the colour |
| Styles **style**                  | "**B** (old) in bold, ***I*** (italic) in italics, and `<u> **U** </u> in underlined form" |
| Syntax **syntax**                 | [Multi-style mixed](/2d/displayobject/text/), supports some HTML and UBB syntax. You can also tick templates to use variables in string |
| Sub-alignment **align**              | Horizontal alignment is left (left alignment), centerer (central alignment), right (right alignment); vertical alignment is Top (top alignment), Middle (central alignment), bottomtop (bottom alignment) |
| Background Colour **bgColor**            | Background colour. Check to enter a color value directly, e. g. `#ffffff`, or click on a picker of the input bar right side to select a color |
| Text Box Colour **borderColor**      | Text border colour, and then check to enter a colour value directly, e. g. `#ffffff`, or click on the right color picker of the input bar |
| Text exceeds settings **overflow**       | text overflowing, there are five modes. Visible: no adjustments are made. Hidden (hidden): do not display characters beyond the text field. Scroll: default mode, do not display text-extra-territorial character pixels, and support Scroll interfaces. Shrink (auto-condensation): when exceeding the text field, the text as a whole is narrowed to fit the text box. |
| Automatic line break **wordWrap**           | Whether or not to switch lines automatically, boolean option defaults to `false`, and option `true` to open automatic lines |
| Paragraph Line Spacing **leading**          | Vertical line spacing, when an automatic line break is opened, the text is valid when it has more than one line. The spacing is in pixels, and a positive integer is sufficient. |
| Margins **padding**                | text margin, in pixels, consisting of an integer value of 4. "U" means distance from the upper border, "R" means distance from the right border, "D" means distance from the lower border, "L" means distance from the left border. |
| Underline Colours **underlineColor**   | Underline colour, you can enter a colour value directly, e. g. `#ffffff`, or click on the color picker of the input bar right side |
| Width of the frame **stroke**             | Width of profile, range 0~100                                        |
| Colour of the side **strokeColor**        | Text side colours, which you can enter directly, e. g. `#ffffff`, or click on the right side of the input bar to select the color |
| texture  **skin**                   | Sets the skin, and selects the image resource. The code indicates the address of the skin, and the string. |
| 9th Mt. **sizeGrid**             | Effective scale mesh data for the background map. Data format: "Up margin, right margin, lower margin, left margin, whether to double fill (value 0: no repeat fill, 1: repeated fill)" separated by comma. For example: "4,4,4,4,1" |
| Type **type**                   | Enteres a box type with 13 types: text, password, email, url, number, range, date, month,week,time,datetime-local,search. Effect equals HTML value [input](https://www.w3school.com.cn/html/html_form_input_types.asp) |
| Character Quantities Limit **maxChars**       | Max. Default is 100000. When setting a limit on the number of characters, a value less than or equal to 0 will limit the number of characters to 100000 |
| Limiting input characters **restrict**     | Limits the type of input. Only these can be entered in TextInput. It is not recommended to open. It applies to simple text. It does not support the backslash. |
| Hints **prompt**               | The text of the hint before entering                                             |
| Hint colour **promptColor**      | Color of the hint text                                               |
| Editable **editable**             | Set editable status, default to True                                   |
| Multiline Inputs **multiline**          | Whether the text field is a text domain, the value is true to indicate that the current text domain is a text domain and that more lines can be entered, otherwise it is not a text domain. The default is False |





<span id="13-脚本控制textinput"></span>

### 1.3 Script control TextInput

In the Scene2D property settings panel, add a custom component script. Then, drag the TextInput into its exposed property entry. Here is a sample code to implement script control of TextInput:

```typescript
const { regClass, property } = Laya;

@regClass()
export class TextInputControl extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    @property( { type : Laya.TextInput } )
    public txtin: Laya.TextInput;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        this.txtin.pos(Laya.stage.width >> 1, Laya.stage.height >> 1); //Location
        this.txtin.size(500, 60); //Size
        this.txtin.pivot(this.txtin.width/2, this.txtin.height/2); //Axis Point
        this.txtin.font = "宋体"; //Fonts
        this.txtin.fontSize = 50; //Font Size
        this.txtin.color = "#ff0000"; //Font Colour
        this.txtin.bold = true; //Bold
        this.txtin.italic = true; //Italic
        this.txtin.underline = true; //Underline
        this.txtin.underlineColor = "#ff0000"; //Underline Color
        this.txtin.stroke = 5; //Width of the side
        this.txtin.strokeColor = "#000000" ; //Colour of the side
        this.txtin.wordWrap = true; //Automatic row wrapping
        this.txtin.overflow = "scroll"; //Text Overflow
        // this.txtin.skin = "atlas/comp/textinput.png"; // dermal
        this.txtin.bgColor = "#19a4f1"; //Background Colour
        this.txtin.borderColor = "#f6ff03" //边框颜色

        this.txtin.editable = true; //Editable Status
        // this.txtin.type = "password"; / / entered box type
        // this.txtin.maxChars = 5; / / max. characters
        // this.txtin.restrict = "12345"; / / input restrictions
        // this.txtin.prompt = "Please enter"; / / enter a hint
        // this.txtin.promptColor = "#a9a9a9"; // hint colour
        // this.txtin.multiline = true; // text domain
    }

}
```

(In order to prevent cluttered effects, part of the code in the sample code is commented out first. Developers can uncomment themselves to observe the effect)



<span id="2-textinput代码创建"></span>

## 2. Textinput code creation

Sometimes, you don't want the Textinput component to be on the stage from the beginning, but to add it when you need it. This needs to be created through code. In the property settings panel of Scene2D, add a custom component script. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Input extends Laya.Script {

    private SPACING: number = 100;
	private Y_OFFSET: number = 50;

	private skins: any[];

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {


		this.skins = ["resources/res/ui/input (1).png", "resources/res/ui/input (2).png", "resources/res/ui/input (3).png", "resources/res/ui/input (4).png"];
		Laya.loader.load(this.skins).then( ()=>{
            this.onLoadComplete();
        } );
	}

	private onLoadComplete(): void {
		for (var i: number = 0; i < this.skins.length; ++i) {
			var input: Laya.TextInput = this.createInput(this.skins[i]);
			input.prompt = 'Type:';
			input.x = (Laya.stage.width - input.width) / 2;
			input.y = i * this.SPACING + this.Y_OFFSET;
		}
	}

	private createInput(skin: string): Laya.TextInput {
		var ti: Laya.TextInput = new Laya.TextInput();

		ti.skin = skin;
		ti.size(300, 50);
		ti.sizeGrid = "0,40,0,40";
		ti.font = "Arial";
		ti.fontSize = 30;
		ti.bold = true;
		ti.color = "#606368";

		this.owner.addChild(ti);

		return ti;
	}
}
```

(The image resources in the code are from the "Engine API Usage Example" project, developers can create and download them by themselves)

operation result:

 ![2-1](/zh/3.0/ide/uieditor-uicomponent-textinput-2-1.png)

(Figure 2-1)