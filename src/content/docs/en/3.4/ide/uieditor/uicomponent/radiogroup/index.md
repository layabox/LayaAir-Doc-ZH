---
title: "Radio group component (RadioGroup)"
description: "RadioGroup is a radio button button group. The component options within the button group are mutually exclusive. The user can only select one radio button (Radio) component at a time, as shown in animation 1."
slug: "ide/uieditor/uicomponent/radiogroup"
---

RadioGroup is a radio button button group. The component options within the button group are mutually exclusive. The user can only select one radio button (Radio) component at a time, as shown in animation 1.

![1](/zh/3.0/ide/uieditor-uicomponent-radiogroup-1.webp)

(Animation 1)

Unlike RadioGroup, RadioGroup is a single box, while RadioGroup can add a single box by modifying Labors compliance. The detailed usage of RadioGroup component may be consulted [RadioGroup API](/docs/en/3.4/api/RadioGroup.html)。



<span id="一通过layaair-ide创建radiogroup组件"></span>

## 1. Create RadioGroup component through LayaAir IDE

<span id="11-创建radiogroup"></span>

### 1.1 Create RadioGroup

As shown in Figure 1-1, click to select the RadioGroup component in the widget panel, drag and drop it into the page editing area, or create it by right-clicking in the hierarchy window to add the RadioGroup component to the page.

<img src="/zh/3.0/ide/uieditor-uicomponent-radiogroup-1-1.png" alt="1-1" style="zoom:80%;" />

(Figures 1-1)

The default skin resources of the RadioGroup component are as shown below:

![1-2](/zh/3.0/ide/uieditor-uicomponent-radiogroup-1-2.png)

(Figures 1-2)

> RadioGroup component is unable to use nine-modear cells for skin use, so the size of the actual application is determined when the resource is designed.



<span id="12-radiogroup属性"></span>

### 1.2 RadioGroup properties

The unique properties of RadioGroup are as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-radiogroup-1-3.png" alt="1-3" style="zoom:100%;" />

(Figures 1-3)

| Attributes                               | Function description                                                     |
| ---------------------------------- | ------------------------------------------------------------ |
| Background Colour **bgColor**                 | Single box group background colours, which you can type directly after ticking, e. g. `#ffffff`, or click on the right side of the input bar to select the colour |
| texture  **skin**                      | The skin texture resource of the single box. The skin state of state is set to the skin resource. |
| Texture Status **stateNum**              | Number of single box skins supported single (1), two (2) and three (3)      |
| Tags Pool **labels**                | box group. Depending on the number of text labels, you can determine the number of boxes in the box group. |
| Label interval **space**                 | Interval between single boxes in pixels                               |
| Arrange orientation **direction**             | Single box. There are vertical (vertical) and horizontal (hierarchical) |
| Index of selected entries **selectedIndex**       | Select the index, default being -1. Once set, the single box will remain selected. The number of indexes will change according to the number of labels (number of single boxes). |
| Tab Fonts **labelFont**             | Fonts for text labels                                               |
| Tab font size **labelSize**         | Font Size of Text Tab                                           |
| Labels and Coarses **labelBold**              | Whether text labels are thicker by default                                |
| Label text colour **labelColors**        | When the mouse moves to the element when the element is released (up), the mouse moves to the element (over), the mouse presses the text tab colour under each status (down) when the mouse is released |
| Width on Tab **labelStroke**       | Text tab in pixels. default value 0 means no side      |
| Textside Colour **labelStrokeColor** | Colours on which the text tab is drawn, expressed in string, with default value of #000000 (black)    |
| Tab margin **labelPadding**         | Text tab. Format: Top margin, right margin, lower margin, left margin         |
| Line break **lineWrap**                  | Defaults to false, and after ticking, sub-items are displayed beyond the current node width for line breaks          |
| Line Breaks **lineSpace**             | Distance after line break                                             |

You can increase the number of radio button boxes by setting the labels attribute. As shown in the animation 1-4, there are only two radio button boxes in the default radio button group. If you want to add a radio button, just add a new label in the labels attribute, and modify the content of the text label also set in this attribute.

<img src="/zh/3.0/ide/uieditor-uicomponent-radiogroup-1-4.webp" alt="1-4" style="zoom:80%;" />

(Animation 1-4)

You can also change the layout direction and spacing of the radio group RadioGroup. The default layout of RadioGroup is horizontal (horizontal). By changing the direction attribute, vertical layout (vertical) is achieved. Setting the spacing can be achieved through the space attribute, as shown in Figure 1-5.

<img src="/zh/3.0/ide/uieditor-uicomponent-radiogroup-1-5.png" alt="1-5" style="zoom:80%;" />

(Figures 1-5)

To set the default selected options of the radio group RadioGroup, you need to set it through the selectedIndex attribute. This property changes the index value of the radio button group. When the default setting is -1, no option box is selected. Set to 0 for the 1st radio button, 1 for the 2nd...and so on. Assume that when the attribute value is set to 1, the effect is as shown in Figure 1-6.

<img src="/zh/3.0/ide/uieditor-uicomponent-radiogroup-1-6.png" alt="1-6" style="zoom:80%;" />

(Figures 1-6)



<span id="13-脚本控制radiogroup"></span>

### 1.3 Script control RadioGroup

In the Scene2D property settings panel, add a custom component script. Then, drag the RadioGroup into its exposed property entry. You need to add the following sample code to implement script control of RadioGroup:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.RadioGroup })
    public radiogroup: Laya.RadioGroup;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.radiogroup.pos(100, 100);
        this.radiogroup.labels = "label0,label1,label2";
        this.radiogroup.space = 20;
        this.radiogroup.selectedIndex = 0;
        this.radiogroup.direction = "vertical";
    }
}
```



<span id="二创建自定义的radiogroup组件"></span>

## 2. Create a custom RadioGroup component

In the previous section, the same radio button resource was used, and three radio button boxes were generated by setting labels in RadioGroup. However, in actual games, there are different requirements for radio button styles in the same RadioGroup component, so this requirement cannot be fulfilled by setting labels. At this time, you need to use a custom RadioGroup component. Here are the specific steps:


<span id="21-准备美术资源"></span>

### 2.1 Prepare art resources

Use three different Raido radio button art resources to form a custom RadioGroup component. The resources are shown in Figure 2-1.

![2-1](/zh/3.0/ide/uieditor-uicomponent-radiogroup-2-1.png)

(Figure 2-1)

**Tips**：

Particular attention is paid here to the rules for naming skin pictures, which cannot be used in custom RadioGroup component.`RadioGroup` or `RadioGroup_` Named for prefixes. The image resource in this example is named because it uses the Radio Single Box component as its sub-item `radio_` For the prefix.



<span id="22-在ide中创建radio组件"></span>

### 2.2 Create Radio component in IDE

Copy the resources to the resource folder of the project, and then in the IDE, drag the Radio components to the scene editor one by one, from left to right (or from top to bottom). Then modify the name attribute of each Radio component to "item0, item1, item2..." in order (if the name attribute is not added according to this rule, the generated RadioGroup component will be an invalid component and cannot run normally) .

After setting the skin, text, size, position and other properties of each Radio component, the effect is as shown in Figure 2-2.

![2-2](/zh/3.0/ide/uieditor-uicomponent-radiogroup-2-2.png)

(Figures 2-2)



<span id="23-转换成radiogroup容器"></span>

### 2.3 Convert to RadioGroup container

Select all subcomponent, right click to move out of the setup panel and click `转换为容器->RadioGroup`, which is eventually converted to the RadioGroup packaging type, as shown in figure 2-3.

<img src="/zh/3.0/ide/uieditor-uicomponent-radiogroup-2-3.webp" alt="2-3" style="zoom:80%;" />

(Animation 2-3)

After the conversion is successful, as shown in Figure 2-4, you need to ensure that the value of the skin attribute of RadioGroup is empty. In this way, the three radio button styles in the same RadioGroup component are all different.

![2-4](/zh/3.0/ide/uieditor-uicomponent-radiogroup-2-4.png)

(Figures 2-4)

Developers can also adjust the properties of the RadioGroup component, and the final effect is as shown in the following animation:

![2-5](/zh/3.0/ide/uieditor-uicomponent-radiogroup-2-5.webp)

(Animation 2-5)



<span id="三通过代码创建radiogroup"></span>

## 3. Create RadioGroup through code

When writing code, it is necessary to control UI by code, create class `UI_RadioGroup` and set by code the RadioGroup-related program. Example:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_RadioGroup extends Laya.Script {

    private SPACING: number = 150;
    private X_OFFSET: number = 200;
    private Y_OFFSET: number = 80;

    private skins: any[];

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.skins = ["resources/res/ui/radioButton (1).png", "resources/res/ui/radioButton (2).png", "resources/res/ui/radioButton (3).png"];
        Laya.loader.load(this.skins).then(() => {
            this.onLoadComplete();
        });
    }

    private onLoadComplete(e: any = null): void {
        for (let i: number = 0; i < this.skins.length; ++i) {
            let rg: Laya.RadioGroup = this.createRadioGroup(this.skins[i]);
            rg.selectedIndex = i;
            rg.x = i * this.SPACING + this.X_OFFSET;
            rg.y = this.Y_OFFSET;
        }
    }

    private createRadioGroup(skin: string): Laya.RadioGroup {
        let rg: Laya.RadioGroup = new Laya.RadioGroup();
        rg.skin = skin;
        rg.space = 70;
        rg.direction = "vertical";
        rg.labels = "Item1, Item2, Item3";
        rg.labelColors = "#787878,#d3d3d3,#FFFFFF";
        rg.labelSize = 20;
        rg.labelBold = true;
        rg.selectHandler = new Laya.Handler(this, this.onSelectChange);
        this.owner.addChild(rg);
        return rg;
    }

    private onSelectChange(index: number): void {
        console.log("你选择了第 " + (index + 1) + " 项");
    }

}
```

The effect is as shown in the figure:

![3-1](/zh/3.0/ide/uieditor-uicomponent-radiogroup-3-1.webp)

(Figure 3-1)



