---
title: "Font slice component (FontClip)"
description: "FontClip component is essentially an equivalency cutting of the bitmap in direction, and FontClip inherits to Clip. For FontClip's component screen interface refer to FontClip API."
slug: "ide/uieditor/uicomponent/fontclip"
---

FontClip component is essentially an equivalency cutting of the bitmap from direction, and FontClip inherits to Clip. For FontClip's Compont screen interface refer to [FontClip API](/docs/en/3.4/api/FontClip.html).



<span id="1使用layaair-ide创建fontclip"></span>

## 1. Use LayaAir IDE to create FontClip

<span id="11-创建fontclip"></span>

### 1.1 Create FontClip

The creation of FontClip is very simple and can be achieved only with the mouse through IDE visualization. As shown in figure 1-1, it can be created by the right button of window `Hierarchy` or added from window `Widgets`.

<img src="/zh/3.0/ide/uieditor-uicomponent-fontclip-1-1.png" alt="1-1" style="zoom: 50%;" />

(Figures 1-1)

In LayaAir, it comes with a font slice image resource (fontClip.png), as shown in Figure 1-2.

![1-2](/zh/3.0/ide/uieditor-uicomponent-fontclip-1-2.png)

(Figures 1-2)



<span id="12-fontclip属性介绍"></span>

### 1.2 Introduction to FontClip properties

The unique properties of FontClip are as follows:

![1-3](/zh/3.0/ide/uieditor-uicomponent-fontclip-1-3.png)

(Figures 1-3)

| Attributes                   | Function description                                                     |
| ---------------------- | ------------------------------------------------------------ |
| texture  **skin**          | Texture of font slices requires the addition of image resources.                       |
| 9th Mt. **sizeGrid**    | Effective scale mesh data for the bitmap: upper margin, right distance, lower margin, left margin, whether to fill again. |
| Layout orientation **direction** | Bitmap content is arranged in two options. Horizontal: horizontal, vertical: vertical. The following two applications are also switched after the switch. |
| Horizontal Spacing **spaceX**    | An X-direction interval in pixels. **A horizontal direction is valid only in the layout direction.** |
| Vertical Spacing **spaceY**    | Y-direction interval, in pixels. **It is valid to open vertically only in the layout direction.** |
| Horizontal alignment **align** | Horizontal alignment, there are three ways. Left: Left, Enter: Centre, Right: Right. |
| Slice Character Table **sheet**   | Bitmap content range, the bitmap content needs to be filled in the line break position when there is a line break.   |
| Slice display content **value** | Bitmap numerical content.                                               |
| Resource Group **group**     | Load groups, which can be set up to manage resources by group.                           |

FontClip is more suitable for font slicing than Clip, so it is called FontClip. FontClip is used more and more widely than Clip in games. FontClip is also recommended by us. FontClip will be used for some special texts or fonts.

<span id="1sheet和value属性使用方法"></span>

#### 1. How to use sheet and value attributes

FontClip If the bitmap content is a graphic, it can be cut into equal parts into independent units and processed according to index.

Demonstrate the use of the sheet attribute, as shown in Figure 1-4. The sheet value is filled in with the 15 characters shown in Figure 1-2 according to the bitmap content. The word "sheep" and the word "monkey" are divided into segments, so a space must be added between these two words to let the engine know that the bitmap text is arranged in multiple lines. Then enter the content you want to display in value to display it.

![1-4](/zh/3.0/ide/uieditor-uicomponent-fontclip-1-4.png)

(Figures 1-4)

In short, the sheet is equivalent to a bitmap slicing template, and the value will be directly compared with the content in the sheet. The value is very convenient and flexible.



<span id="2spacex和spacey属性使用方法"></span>

#### 2. How to use SpaceX and SpaceY attributes

Horizontal spacing (SpaceX) is used to adjust the interval between directions X and is used in conjunction with the layout direction (direction), setting the direction at a horizontal level, as shown in figures 1-5.

![1-5](/zh/3.0/ide/uieditor-uicomponent-fontclip-1-5.png)

(Figures 1-5)

Vertical spacing (SpaceY), which is used to adjust the distance between the direction of Y, needs to be used in conjunction with the layout direction (direction), which is set to be vertical, as shown in Figure 1-6.

![1-6](/zh/3.0/ide/uieditor-uicomponent-fontclip-1-6.png)

(Figures 1-6)



<span id="13-脚本控制fontclip"></span>

### 1.3 Script control FontClip

In the Scene2D property settings panel, add a custom component script. Then, drag the FontClip into its exposed property entry. Here is a sample code to implement script control of FontClip:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property( { type : Laya.FontClip } )
    public fontclp: Laya.FontClip;

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.fontclp.pos(Laya.stage.width >> 1, Laya.stage.height >> 1); //Location
        this.fontclp.size(500, 60); //Size
        this.fontclp.pivot(this.fontclp.width/2, this.fontclp.height/2); //Axis Point

        this.fontclp.skin = "atlas/comp/fontClip_num.png";
        this.fontclp.sheet = "0123456789"; 
        this.fontclp.value = "5201314"; 

        this.fontclp.direction = "horizontal"; //Bitmap Arrange Orientation
        this.fontclp.spaceX = 50; //Horizontal

        // this.fontclp.direction = "vertical"; / / bitmap ranking direction
        // this.fontclp.spaceY = 10; // vertical interval

    }
}
```



<span id="2代码创建fontclip"></span>

## 2. Code to create FontClip

Sometimes, you don't want the FontClip component to be on the stage from the beginning, but add it when you need it. This needs to be created through code. In the property settings panel of Scene2D, add a custom component script and run the code example:

![2-1](/zh/3.0/ide/uieditor-uicomponent-fontclip-2-1.png)

(Figure 2-1)

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_FontClip extends Laya.Script {

    private TestClipNum: string = "atlas/comp/fontClip_num.png";
    private _ClipNum: string = "atlas/comp/fontClip_num.png";
    private _ClipNum1: string = "atlas/comp/fontClip_num.png";
    private TestFontClip: string = "atlas/comp/fontClip.png";
    private _FontClip: string = "atlas/comp/fontClip.png";

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        Laya.loader.load([this.TestClipNum, this.TestFontClip, this._ClipNum, this._FontClip, this._ClipNum1]).then( ()=>{
            this.ShowContent();
        } );
    }

    private ShowContent(): void {
        var clipnum: Laya.FontClip = new Laya.FontClip(this._ClipNum);
        var fontClip: Laya.FontClip = new Laya.FontClip(this._FontClip);
        var testFontClip: Laya.FontClip = new Laya.FontClip(this.TestFontClip);
        var testClipNum: Laya.FontClip = new Laya.FontClip(this.TestClipNum);
        var clipnum1: Laya.FontClip = new Laya.FontClip(this._ClipNum1);

        clipnum.pos(240, 400);
        clipnum.size(250, 50);
        clipnum.sheet = "0123456789";
        clipnum.value = "114499";
        clipnum.spaceY = 10;

        testClipNum.pos(200, 300);
        testClipNum.sheet = "0123456789";
        testClipNum.value = "0123456789";

        clipnum1.pos(150, 100);
        clipnum1.direction = "vertical";
        clipnum1.sheet = "0123456789";
        clipnum1.value = "223388";

        fontClip.pos(240, 200);
        fontClip.sheet = "鼠牛虎兔龙蛇马羊 猴鸡狗猪年快乐";
        fontClip.value = "猪年快乐";
        fontClip.spaceY = 10;

        testFontClip.pos(200, 100);
        testFontClip.sheet = "鼠牛虎兔龙蛇马羊猴鸡狗猪年快乐";
        testFontClip.value = "鼠牛虎兔龙蛇马羊猴鸡狗猪年快乐";
        testFontClip.spaceY = 10;

        this.owner.addChild(clipnum);
        this.owner.addChild(fontClip);
        this.owner.addChild(testFontClip);
        this.owner.addChild(testClipNum);
        this.owner.addChild(clipnum1);
    }
}
```



> Usually FontClip already meets the basic needs of a developer. If there is a special case, it can be done by BitmapFont fonts.
>
> Please refer to the text of the bitmap font [Text in Progress](/2d/advanced/usetext/).