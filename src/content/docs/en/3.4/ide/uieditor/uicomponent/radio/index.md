---
title: "Radio button component (Radio)"
description: "Radio inherits from Button, and many of its property also inherits from Button, so this is not too much to talk about here, as we described earlier in Button. API。"
slug: "ide/uieditor/uicomponent/radio"
---

Radio inherits from Button, and many of its property inherits from Button, so the place that was introduced in Button before is not much much. Radio's detailed usage is a good idea.[Radio API](/docs/en/3.4/api/Radio.html)。



<span id="一通过layaair-ide创建radio组件"></span>

## 1. Create Radio components through LayaAir IDE

<span id="11-创建radio"></span>

### 1.1 Create Radio

It is very simple to create Radio using LayaAir IDE. Through the visual operation of IDE, you can realize the creation and layout of components, which is also the recommended way to create components. You can create it by right-clicking on the hierarchy panel, or you can select the Radio component in the widget panel and drag and drop to add it, as shown in Figure 1-1.

<img src="/zh/3.0/ide/uieditor-uicomponent-radio-1-1.png" alt="1-1" style="zoom:80%;" />

(Figures 1-1)



<span id="12-radio属性"></span>

### 1.2 Radio attribute

The unique properties of the Radio component are as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-radio-1-2.png" alt="1-2" style="zoom: 100%;" />

(Figures 1-2)

| Attributes                               | Function description                                                     |
| ---------------------------------- | ------------------------------------------------------------ |
| Default selection **selected**              | Whether the single box is selected or not, defaults to false. When set to True, the single box will remain selected (continuing) without changing other states (unless the status changes are made in the code) |
| texture  **skin**                      | The skin texture resource of the single box. The skin state of state is set to the skin resource. |
| Text Label **label**                 | Text tab for single box                                             |
| Tab Fonts **labelFont**             | Fonts for text labels                                               |
| Tab font size **labelSize**         | Font Size of Text Tab                                           |
| Coarse tabs **labelBold**             | Whether text labels are thicker by default                                |
| Label Status Colour **labelColors**       | When the mouse moves to the element when the element is released (up), the mouse moves to the element (over), the mouse presses the text tab colour under each status (down) when the mouse is released |
| Label Horizontal Alignment **labelAlign**        | Horizontal alignment mode for text tabs: left,center,right, default left alignment  |
| Tab Vertical Alignment **labelVAlign**       | Vertical alignment model for text tabs: Top, Middle, bottom, default top alignment  |
| Tab margin **labelPadding**          | Text tab. Format: Top margin, right margin, lower margin, left margin         |
| Width on Tab **labelStroke**       | Text tab in pixels. default value 0 means no side      |
| Tabside Color **labelStrokeColor** | Colours on which the text tab is drawn, expressed in string, with default value of #000000 (black)    |
| Tab State Edge **strokeColors**    | Check to set the side colour of the text according to the status setting. Set the side colours in three states: when the mouse is released (up), when the mouse is moved to the element (over), when the mouse is pressed down (down), and the side colours are set differently. |

Radio inherits from Button and is a radio button component. Compared with the button component, the characteristic of the radio button component is that the state will not be restored after clicking, as shown in the animation 1-3.

![1-3](/zh/3.0/ide/uieditor-uicomponent-radio-1-3.webp)

(Animation 1-3)

> The rest of the program is the same as Button, and can be understood by the document [button](/ide/uieditor/uicomponent/button/).



<span id="13-脚本控制radio"></span>

### 1.3 Script control Radio

In the Scene2D property settings panel, add a custom component script. Then, drag the Radio component into its exposed property entry. You need to add the following sample code to implement script control of Radio:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Radio })
    public radio: Laya.Radio;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.radio.skin = "atlas/comp/radio.png"; //Skin
        this.radio.stateNum = 3; //Skin state

        this.radio.label = "确定"; //Text Label
        this.radio.labelFont = "宋体"; //Text Tab Fonts
        this.radio.labelSize = 20; //Text Tab Font Size
        this.radio.labelBold = true; //Text tabs thick
        this.radio.labelVAlign = "middle"; //Vertical centering of text labels

        this.radio.labelStroke = 3; //Text Tab Font Edge
        this.radio.labelStrokeColor = "#ffffff"; //Colour of the side
        this.radio.strokeColors = "#000000, #c6ff00, #001aff"; //Colour of the side of the picture under each state
        this.radio.labelColors = "#0100ff, #16fa0e, #ff0000"; //Text colours under each state

        // this.radio.selected = true; / / whether selected
    }
}
```



<span id="二通过代码创建radio组件"></span>

## 2. Create Radio component through code

When writing the code, it is necessary to control UI by code, create the `UI_Radio` class and set the relevant product by code. The following example shows how to create a radio code and set it up by code.

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Radio extends Laya.Script {

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        let radio: Laya.Radio = new Laya.Radio();
        radio.pos(200, 200);
        radio.size(160, 64);
        radio.stateNum = 3;
        radio.selected = false;
        radio.skin = "atlas/comp/radio.png";
        radio.label = "LayaAir";
        radio.labelSize = 20;
        radio.labelBold = true;
        radio.labelVAlign = "top";
        this.owner.addChild(radio);
    }
}
```

The effect is shown in the animation 2-1:

![2-1](/zh/3.0/ide/uieditor-uicomponent-radio-2-1.webp)

(Animation 2-1)

