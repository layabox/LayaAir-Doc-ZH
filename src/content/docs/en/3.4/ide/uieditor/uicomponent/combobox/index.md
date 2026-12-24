---
title: "Drop-down option box component (ComboBox)"
description: "ComboBox is a drop-down box for component. The ComboBox's script refers to ComboBox API."
slug: "ide/uieditor/uicomponent/combobox"
---

<span id="一通过layaair-ide创建combobox组件"></span>

## 1. Create ComboBox component through LayaAir IDE

ComboBox is a drop-down option box. For ComboBox's script, please refer to the interface [ComboBox API](/docs/en/3.4/api/ComboBox.html).

<span id="11-创建combobox"></span>

### 1.1 Create ComboBox

As shown in Figure 1-1, click to select the ComboBox component in the widget panel, drag it to the page editing area, or create it by right-clicking in the hierarchy window to add the ComboBox component to the page.

<img src="/zh/3.0/ide/uieditor-uicomponent-combobox-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

An example of the image resource of the ComboBox component is shown below:

![1-2](/zh/3.0/ide/uieditor-uicomponent-combobox-1-2.png)

(Figures 1-2)

ComboBox component consists of **Pull the button.** (part 1 above Figure 1-3) and **Drop-down Options** (part 2 below Figure 1-3), which are set separately in the Property settings when running by clicking on the drop-down button.

![1-3](/zh/3.0/ide/uieditor-uicomponent-combobox-1-3.png)

(Figures 1-3)



<span id="12-combobox属性"></span>

### 1.2 ComboBox properties

The unique properties of ComboBox are as follows:

![1-4](/zh/3.0/ide/uieditor-uicomponent-combobox-1-4.png)

(Figures 1-4)

| **Attributes**                        | **Function description**                                                 |
| ------------------------------- | ------------------------------------------------------------ |
| Texture Status **skin**               | Image resource for component                                               |
| 9th Mt. **sizeGrid**             | valid scale mesh data for component image resources (Nix mesh data)                 |
| Texture Status **stateNum**           | State value for drop buttons                                             |
| Options Label **labels**             | Component's tab text setup string separated by comma (English input method)       |
| Options Tab Fonts **labelFont**      | The font for the text when the drop button is drawn                                       |
| Options tab size **labelSize**      | The size of the fonts when pulling down buttons                                       |
| Options tabs thick **labelBold**      | If the text is bold in the drop button                                 |
| Select Label Colour **labelColors**    | drop button, the text colour values of each state are set. UP: Mouse is released at element(s); OVER: Mouse is moved above element; DOWN: Mouse is pressed below element |
| Select Tab Margin **labelPadding**   | button. U: Upper margin; R: Right distance; D: Lower margin; L: Left margin |
| Font Size **itemSize**         | Drop down option, font size                                       |
| Item height **itemHeight**           | Drop down option, the height of the box                                     |
| Item Text Margin **itemPadding**      | tab. U: upper margin; R: right distance; D: lower margin; L: left margin |
| Item Colour **itemColors**           | you can set a colour for three parts.`Background Color`，UP: Mouse at element release (lift and move away); OVER: When the mouse is moved above the element.`Label Color`，UP: Mouse at element release (lift and move away); OVER: When the mouse is moved above the element.`Border Color`, with only one status color |
| Visible number of items **visibleNum**       | to show the maximum number of rows (maximum number of options)             |
| Scroll bar type **scrollType**       | The type of scrolling of the list of drop-down options that can only be set: no scrolling, vertical scrolling     |
| Scroll strip skin **scrollBarSkin**    | Scrollbar image resource for the drop-down options list, only to set vertical scrollbar skin       |
| Default Options Index **selectedIndex**  | Index to the currently selected item                                       |
| Default Options Label **selectedLabel** | Set the drop-down list default option value, i.e., the option shown by the drop-down button, in line with tab textlabels |
| Default Label **defaultLabel**      | Show text for tips in drop-down buttons when no drop-down list option value is set (seletedIndex is -1) |

> Of which, labelFont、labelSize、labelBold、labelColors,labelPadding Property for pulling the buttons, itemSize、itemHeight、itemPadding、itemColors、visibleNum、scrollType,crollBarSkin progress is associated with the dropout option.

Use the default skin production to set stateNum to 3,labels production set to "item0, item1, item2, item 3, item 4, item 5, item 6, item 7, item 8. Once you have set the setup of the selected Index zero, the effect will change to item 0, as shown in Figure 1-5.

<img src="/zh/3.0/ide/uieditor-uicomponent-combobox-1-5.png" alt="1-5" style="zoom:80%;" />

(Figures 1-5)

Since visibleNum is set to 6, up to 6 options are displayed.

Next Settings**Drop-down Options**Relevant properties, as shown in figures 1-6, set the font size of the drop down option at 30, the height of the box at 50, and set the text margin of the drop down option to the appropriate size. The itemColors progress is defaulted, and the developer can be observed accordingly, with the item 1 option being the OVER state. Add a vertical scrollbar to show the item 6, item 7, item 8.

<img src="/zh/3.0/ide/uieditor-uicomponent-combobox-1-6.png" alt="1-6" style="zoom: 80%;" />

(Figures 1-6)

Then set**Pull the button.**Relevant product, as shown in moving figure 1-7, sets the font size of 50 in the drop-down button, and the Song body fonts are shown with a rough display.**Select Tab Colour**Keep default,**Select Tab Margins**Sets the appropriate size.

<img src="/zh/3.0/ide/uieditor-uicomponent-combobox-1-7.webp" alt="1-7" style="zoom:80%;" />

(Animation 1-7)



<span id="13-脚本控制combobox"></span>

### 1.3 Script control ComboBox

In the Scene2D property settings panel, add a custom component script. Then, drag the ComboBox into its exposed property entry. You need to add the following sample code to implement script control ComboBox:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.ComboBox })
    public combobox: Laya.ComboBox;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.combobox.pos(100, 100);
        this.combobox.labels = "item0,item1,item2,item3,item4,item5,item6,item7";
        this.combobox.labelColors = "#32556b,#32cc6b,#ff0000";
        this.combobox.itemHeight = 60;
        // Format: "Face colour when suspended or selected, tab colour when suspended or selected, label colour, border colour, background colour"
        this.combobox.itemColors = "#5e95b6,#ffffff,#000000,#ff0000,#ffffff";
        this.combobox.selectedIndex = 1;
        this.combobox.scrollBarSkin = "atlas/comp/vscroll.png";
    }
}
```



<span id="二通过代码创建combobox组件"></span>

## 2. Create ComboBox component through code 

When writing the code, it is necessary to control the UI by the code, create the `UI_ComboBox` class and set the relevant program by the code for ComboBox. The following example shows how to pull the option down by the code setting and get the option by clicking.

**Run example effects:**

![2-1](/zh/3.0/ide/uieditor-uicomponent-combobox-2-1.webp)

(Animation 2-1)

**Sample code:**

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_ComboBox extends Laya.Script {

    private skin: string = "resources/res/ui/combobox.png";//Resources from "Examples of Engine API Use"
    pageWidth: number;

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        Laya.loader.load(this.skin).then(() => {
            let ComboBox: Laya.ComboBox = new Laya.ComboBox(this.skin, "item0,item1,item2,item3,item4,item5");
            ComboBox.labelSize = 30;
            ComboBox.itemSize = 25
            this.owner.addChild(ComboBox);
            ComboBox.autoSize = true;
            ComboBox.pos(200, 200);
        });
    }
}
```



