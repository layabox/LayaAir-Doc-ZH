---
title: "Multi-line input text component (TextArea)"
description: "Since TextArea inherits TextInput, the article is too much of the same, but it's just a different story, and the point that TextInput presents is no longer too much to explain. API。"
slug: "ide/uieditor/uicomponent/textarea"
---

Since TextArea inherits TextInput, the two have too many similarities, and this article describes only the difference between the two, and the point that TextInput presents is no longer too much to explain.[TextArea API](/docs/en/3.4/api/TextArea.html)。

 

<span id="1-layaair-ide中使用textarea"></span>

## 1. Using TextArea in LayaAir IDE

<span id="11-创建textarea"></span>

### 1.1 Create TextArea

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-textarea-1-1.png" alt="1-1" style="zoom: 80%;" />

(Figures 1-1)



<span id="12-textarea属性介绍"></span>

### 1.2 Introduction to TextArea properties

![1-2](/zh/3.0/ide/uieditor-uicomponent-textarea-1-2.png)

(Figures 1-2)

> property ：text、font、fontSize、color、style、syntax、align、bgColor、borderColor、overflow、wordWrap (Default True), leaving, padding, underlineColor、stroke、strokeColor、skin、sizeGrid、type、maxChars、restrict、prompt、promptColor,editable, multiline (default True);
>
> The above-mentioned property has been listed in [Enter text](/ide/uieditor/uicomponent/textinput/), and is not described in detail here, and the difference is shown in parentheses.

TextArea has more properties than TextInput as follows:

| Attributes                            | Function description                                                     |
| ------------------------------- | ------------------------------------------------------------ |
| Vertical Scroll Skin **vScrollBarSkin** | Add vertical scroll strip skin                                           |
| Horizontal Scroll Skin **hScrollBarSkin**  | Add horizontal scrollbar skin                                           |
| Scroll bar type **scrollType**       | The type of scrolling in the text field that needs to be used in conjunction with the corresponding scrollbar skin. There are four types: none: no scroll (default), horizontal: horizontal, vertical: vertical, both horizontal and vertical. |

TextArea is a text field for multiple lines. The difference compared to TextInput is that it can add vertical scroll bar skin and horizontal scroll bar skin. The horizontal scrolling effect is shown in the animation 1-3, and the vertical scrolling effect is shown in the animation 1-4.

![1-3](/zh/3.0/ide/uieditor-uicomponent-textarea-1-3.webp)

(Animation 1-3)

![1-4](/zh/3.0/ide/uieditor-uicomponent-textarea-1-4.gif)

(Animation 1-4)

 

<span id="13-脚本控制textarea"></span>

### 1.3 Script control TextArea

```typescript
const { regClass, property } = Laya;

@regClass()
export class TextAreaControl extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    @property( { type : Laya.TextArea } )
    public txtarea: Laya.TextArea;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        this.txtarea.pos(Laya.stage.width >> 1, Laya.stage.height >> 1); //Location
        this.txtarea.size(500, 200); //Size
        this.txtarea.pivot(this.txtarea.width/2, this.txtarea.height/2); //Axis Point
        this.txtarea.text = "大家好，欢迎各位开发者使用LayaAir IDE，这里是TextArea的文本内容，您可以基于此文本进行调试";
        this.txtarea.font = "宋体"; //Fonts
        this.txtarea.fontSize = 50; //Font Size
        this.txtarea.color = "#ff0000"; //Font Colour
        this.txtarea.bold = true; //Bold
        this.txtarea.italic = true; //Italic
        this.txtarea.underline = true; //Underline
        this.txtarea.underlineColor = "#ff0000"; //Underline Color
        this.txtarea.stroke = 5; //Width of the side
        this.txtarea.strokeColor = "#000000" ; //Colour of the side
        this.txtarea.wordWrap = true; //Automatic row wrapping
        this.txtarea.overflow = "scroll"; //Text Overflow
        this.txtarea.skin = "atlas/comp/textarea.png"; //Skin
        this.txtarea.borderColor = "#f6ff03" //边框颜色

        this.txtarea.scrollType = Laya.ScrollType.Vertical; //Scroll Through
        this.txtarea.vScrollBarSkin = "atlas/comp/vscroll.png"; //Scroll strip skin
    }

}
```

> Watch for scroller settings: `Laya.ScrollType.Vertical`, which is vertically rolling; `Laya.ScrollType.Horizontal`, which is horizontally rolling. Different scrollings require corresponding scrollbar skins.

<span id="2-通过代码创建textarea"></span>

## 2. Create TextArea through code

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_TextArea extends Laya.Script {
	
	private skin: string = "resources/res/ui/textarea.png";

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {

		Laya.loader.load(this.skin).then( ()=>{
            this.onLoadComplete();
        } );
	}

	private onLoadComplete(e: any = null): void {

		let ta: Laya.TextArea = new Laya.TextArea("");
		ta.skin = this.skin;

		ta.font = "Arial";
		ta.fontSize = 18;
		ta.bold = true;

		ta.color = "#3d3d3d";

		ta.pos(100, 15);
		ta.size(375, 355);

		ta.padding = "70,8,8,8";

		this.owner.addChild(ta);
	}
}
```

(The image resources in the code are from the "Engine API Usage Example" project, developers can create and download them by themselves)

operation result:

![2-1](/zh/3.0/ide/uieditor-uicomponent-textarea-2-1.png)

(Figure 2-1) 

