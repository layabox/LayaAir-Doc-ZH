---
title: "List component (List)"
description: "List component displays a list of items, defaulting to a list of vertical directions. Each list in List is usually the same, and a list content entry for different styles can be customised using an editor. List component interface refers to List API."
slug: "ide/uieditor/uicomponent/list"
---

List component displays a list of items, defaulting to a list of vertical directions. Each list in List is usually the same, and a list content entry for different styles can be customised using the editor. List component interfaces are referred to.[List API](/docs/en/3.4/api/List.html)。

<span id="一通过layaair-ide创建list组件"></span>

##  1. Create List component through LayaAir IDE

<span id="11-list的组成"></span>

### 1.1 Composition of List

List usually consists of two parts: list rendering items (cells) and scroll bars.

List rendering items can be Box objects or other custom page objects, also known as sub-item templates (Item Template). Label, Image and other components can be placed in sub-item templates.

The scroll bar can be set to a vertical scroll bar, a horizontal scroll bar, or both at the same time.



<span id="12-创建list"></span>

### 1.2 Create List

<span id="121-添加list组件"></span>

#### 1.2.1 Add List component

As shown in figure 1-1, it can be created by the right key in window `Hierarchy`. It can also be added from window `Widgets` to drag.

<img src="/zh/3.0/ide/uieditor-uicomponent-list-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)



<span id="122-添加并指定list的列表项"></span>

#### 1.2.2 Add and specify list items of List

Here we take the Box object as an example. As shown in Figure 1-2, add a Box component under the List component and adjust the size of the Box. Then add a Label component under the Box, name it m_label, and set the display effect of the Label to make it look better.

<img src="/zh/3.0/ide/uieditor-uicomponent-list-1-2.png" alt="1-2" style="zoom: 80%;" />

(Figures 1-2)

Then drag the created Box node into the Item Template property of the List, as shown in Figure 1-3, so that the list item of the List is designated as the child node Box.

![1-3](/zh/3.0/ide/uieditor-uicomponent-list-1-3.png)

(Figures 1-3)



<span id="123-添加滚动条皮肤"></span>

#### 1.2.3 Add scroll bar skin

Select the Scroll Type of the List property to scroll vertically. The V Scroll Bar Skin property is used to set the skin of the vertical scroll bar. Select vscroll.png from the resource panel to this property, and the scroll bar skin will be generated immediately.

<img src="/zh/3.0/ide/uieditor-uicomponent-list-1-4.png" alt="1-4" style="zoom:100%;" />

(Figures 1-4)

> Note: When Scroll Type is not rolling, even if the scrollbar skin is set, it does not have a rolling effect when running.

Set Repeat Y to 6, which means that when the list item exceeds 6, it will start scrolling.

<img src="/zh/3.0/ide/uieditor-uicomponent-list-1-5.png" alt="1-5" style="zoom:0%;" />

(Figures 1-5)



<span id="124-设置数据源"></span>

#### 1.2.4 Set data source

The data source must be set for the List component in code.

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {

    @property({ type: Laya.List })
    list: Laya.List

    constructor() {
        super();
    }

    // Execute when component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        // Give value to List objects
        var data: Array<any> = [];
        for (var m: number = 0; m < 20; m++) {
            data.push({ m_label: "No." + m });
        }
        this.list.array = data;
    }
}
```

> code, the name of m_label is the same as the name of the Label component under List.



<span id="125-运行查看效果"></span>

#### 1.2.5 Run to see the effect

Mount the script to the Scene2D scene, and then drag the List component into the properties exposed by the script, as shown in Figure 1-6.

<img src="/zh/3.0/ide/uieditor-uicomponent-list-1-6.png" alt="1-6" style="zoom:80%;" />

(Figures 1-6)

The running effect is as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-list-1-7.webp" alt="1-7" style="zoom:80%;" />

(Animation 1-7)



<span id="126-设置list效果"></span>

#### 1.2.6 Set List effect

You can also add code to the code in 1.2.4 to set the effect of the List component. For example, hide the scroll bar, set the dragging rubber band effect, etc. Please refer to Section 1.3 for specific attributes.

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {

    @property({ type: Laya.List })
    list: Laya.List

    constructor() {
        super();
    }

    // Execute when component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        // Give value to List objects
        var data: Array<any> = [];
        for (var m: number = 0; m < 20; m++) {
            data.push({ m_label: "No." + m });
        }
        this.list.array = data;

        // Set List effect
        this.list.scrollType = Laya.ScrollType.Vertical;//Use vertical scrolling of the settings list
        this.list.vScrollBarSkin = "";//Scroll strip skin to hide the list
        this.list.elasticEnabled = true;//Set the rubber band as sure
        this.list.scrollBar.elasticBackTime = 200;//Sets the rubber band time to bounce. In milliseconds.
        this.list.scrollBar.elasticDistance = 50;//Set the rubber band limit distance
        // this.list.scrollBar.autoHide = true;///or hidden list of scrollbar skins when not rolling (set with scrollbar skin)
    }
}
```

The effect is as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-list-1-8.webp" alt="1-8" style="zoom:80%;" />

(Figures 1-8)



<span id="13-list组件常用属性"></span>

### 1.3 Common properties of List component

The unique properties of List are as follows:

![1-9](/zh/3.0/ide/uieditor-uicomponent-list-1-9.png)

(Figures 1-9)  

| **Attributes**                             | **Function description**                                                 |
| ------------------------------------ | ------------------------------------------------------------ |
| Background Colour **bgColor**                   | Background colour. Check to enter a color value directly, e. g. `#ffffff`, or click on a picker of the input bar right side to select a color |
| Sub-alert **itemTemplate**            | Subdirection template, which is the renderable sub-items of the list. This profile specifies any sub-child node under List as a sub-item template, usually Box |
| X number of directional entries **repeatX**              | horizontally. When the list data exceed that value, horizontal scrollbars are displayed |
| Number of y-directional entries **repeatY**              | The vertically-directed list of the maximum number of units rendered. When the list data exceeds that value, if a vertical scrollbar is set, the vertical scrolling effect is shown |
| Enable rubber band effects **elasticEnabled**    | Whether to turn on the rubber band bouncer defaults to false                          |
| X-directional entry interval **spaceX**               | Spacing between cells shown in horizontal direction (in pixels)               |
| Y-directional entry interval **spaceY**               | Spacing between cells shown in vertical direction (in pixels)               |
| Scroll bar type **scrollType**            | Scroll type, which needs to be matched to the corresponding scrollbar skin. There are four types: none: no scroll (default), horizontal: horizontally rolling, vertical: vertically rolling, both horizontally and vertically. |
| Vertical scroll strip skin **vScrollBarSkin**    | Scroll strip skin vertically                                           |
| Horizontal Scroll Bar Skin **hScrollBarSkin**    | Scroll strip skin horizontally                                           |
| Enable selection **selectEnable**        | . When enabled, the list is selected to render the module, showing the effects of the selected custom option box |
| Index of selected entries **selectedIndex**       | The index of the selected rendering module in the current list                             |
| Disable scrollbar stop **disableStopScroll** | Disables the scrollbar. To control whether the scrollbar stops while the aray is updated, default stops the scrollbar when the data is updated. Set as True allows the smooth flow of the list to roll when the list is dynamically updated by slide scrollbars |



<span id="二通过代码创建list组件"></span>

## 2. Create List component through code

When writing code, it is inevitable to control the UI through code, create the UI_List class, and set List-related properties through code.

**Sample code:**

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_List extends Laya.Script {

    public _list: Laya.List;

    constructor() { super(); }

    onAwake(): void {
        var list: Laya.List = new Laya.List();

        list.itemRender = Item;
        list.repeatX = 1;
        list.repeatY = 4;

        list.x = (Laya.stage.width - Item.WID) / 2;
        list.y = (Laya.stage.height - Item.HEI * list.repeatY) / 2;

        // Set a vertical scroll for List
        list.scrollType = Laya.ScrollType.Vertical;
        // Sets the vertical scrolling skin of List, without setting or "no roller skin"
        list.vScrollBarSkin = "";
        // Turn on the rubber band effect.
        list.elasticEnabled = true;
        // Set rubber band times in milliseconds
        list.scrollBar.elasticBackTime = 300;
        // Set the rubber band limit distance
        list.scrollBar.elasticDistance = 50;
        // Whether settings can be selected
        list.selectEnable = true;
        list.selectHandler = new Laya.Handler(this, this.onSelect);
        // Cell Rendering Process
        list.renderHandler = new Laya.Handler(this, this.updateItem);
        this.owner.addChild(list);

        // Set the data source as the path to the picture
        var data: any[] = [];
        for (var i: number = 0; i < 10; ++i) {
            data.push("resources/res/ui/listskins/1.jpg");
            data.push("resources/res/ui/listskins/2.jpg");
            data.push("resources/res/ui/listskins/3.jpg");
            data.push("resources/res/ui/listskins/4.jpg");
            data.push("resources/res/ui/listskins/5.jpg");
        }
        list.array = data;
        this._list = list;
    }

    private updateItem(cell: Item, index: number): void {
        cell.setImg(cell.dataSource);
    }

    private onSelect(index: number): void {
        console.log("当前选择的索引：" + index);
    }

}

class Item extends Laya.Box {
    static WID: number = 373;
    static HEI: number = 85;

    private img: Laya.Image;
    constructor() {
        super();
        this.size(Item.WID, Item.HEI);
        this.img = new Laya.Image();
        this.addChild(this.img);
    }

    setImg(src: string): void {
        this.img.skin = src;
    }
}
```

**running result:**

<img src="/zh/3.0/ide/uieditor-uicomponent-list-2-1.webp" alt="2-1" style="zoom: 50%;" />

(Figure 2-1)



Other properties of List can also be set through code. Interested readers can set List through code themselves to create a list that meets their own needs.

