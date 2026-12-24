---
title: "Navigation container component (ViewStack)"
description: "ViewStack component is the navigation container component, which is used mainly for multi-page view switching. It contains multiple sub-pages, but only shows one by default, and displays the switch via sub-page index. Normally, it is used to make tab switching pages with Tab tag combinations, as shown in figure 1. For more details about ViewStack component, see ViewStack API."
slug: "ide/uieditor/uicomponent/viewstack"
---

> Some Tab knowledge is covered in this section. Read the document [Tab component](/ide/uieditor/uicomponent/tab/).

ViewStack component is the navigation vessel component, which is used mainly for multi-page view switching. It contains multiple sub-pages, but it is shown only by default, and displays the switch via sub-page indexing. Normally, it is used to make tab switching pages with Tab tag combinations, as shown in moving figure 1. For more details about ViewStack component, see [ViewStack API](/docs/en/3.4/api/ViewStack.html).

![1](/zh/3.0/ide/uieditor-uicomponent-viewstack-1.webp)

(Animation 1) 



<span id="1-创建viewstack"></span>

## 1. Create ViewStack

<span id="11-准备美术资源"></span>

### 1.1 Prepare art resources

Prepare the page background image and the page art resources that need to be switched, as shown in Figure 1-1, and place them in the project directory of LayaAir IDE.

![1-1](/zh/3.0/ide/uieditor-uicomponent-viewstack-1-1.png)

(Figures 1-1)

> The resources in the figure are derived from the "2D getting started example".

Then set the background’s Jiugongge attribute, as shown in Figure 1-2.

<img src="/zh/3.0/ide/uieditor-uicomponent-viewstack-1-2.png" alt="1-2" style="zoom:80%;" />

(Figures 1-2)



<span id="12-创建页面"></span>

### 1.2 Create page

As shown in Figure 1-3, drag the background image with the nine-square grid just set into the scene, then create the sub-node ViewStack page, and then drag the basic UI components involved in the page to the ViewStack component as its sub-page. And adjust the UI layout of the page.

<img src="/zh/3.0/ide/uieditor-uicomponent-viewstack-1-3.png" alt="1-3" style="zoom:80%;" />

(Figures 1-3)

The ViewStack component is a container component and does not have independent component resource specifications. In this example, the Image component resource is used directly. In actual game development, various UI components can be used according to actual development needs.



<span id="13-设置viewstack组件子页面的name属性"></span>

### 1.3 Set the name attribute of the ViewStack component subpage

The naming rules for the name attribute of ViewStack subpages are item0, item1, item2...." If there are more pages, the same applies, as shown in Figure 1-4.

![1-4](/zh/3.0/ide/uieditor-uicomponent-viewstack-1-4.png)

(Figures 1-4)

> The generated ViewStack component is invalid if you do not add the name compliance to this rule.



<span id="14-设置viewstack的页面索引selectedindex"></span>

### 1.4 Set ViewStack’s page index selectedIndex

The ViewStack component displays item0 by default. You can change the default display page of the ViewStack component by adjusting the selectedIndex attribute value. The effect is as shown in animation 1-5.

<img src="/zh/3.0/ide/uieditor-uicomponent-viewstack-1-5.webp" alt="1-5" style="zoom:80%;" />

(Animation 1-5)



<span id="15-创建控制用的tab标签"></span>

### 1.5 Create control Tab tags

Usually, the ViewStack component requires a corresponding control label, and a Tab label is created to control the switching display of ViewStack's subpages.

Click to select the Tab resource in the resource panel and drag it to the scene to generate the Tab component. Then, adjust the position to align with the background image. Set labels to "Page 0, Page 1, Page 2", and set the selected button index selectedIndex to 0. Finally, set the font size, boldness, font status color and other properties. The display effect after setting is shown in Figure 1-6:

<img src="/zh/3.0/ide/uieditor-uicomponent-viewstack-1-6.png" alt="1-6" style="zoom:80%;" />

(Figures 1-6)



<span id="16-通过代码控制viewstack组件切换显示"></span>

### 1.6 Control ViewStack component switching display through code

Creates Tab by linking the Tab tag to the ViewStack subpage switch display. Adds a custom component screent to the Scene2D Inspector and then drags ViewStack and Tab component into its exposed portal.

There are two options for linking Tab to ViewStack:

<span id="方案一使用-setindexhandler-直接关联推荐"></span>

#### Option I: use setIndexHandler direct association (recommended)

If you just need a simple page switch, the simplest thing is to get Tab's. `selectHandler` Directly towards ViewStack. `setIndexHandler`, so that Tab selects an index that will automatically switch to the corresponding sub-page, without the need for hand-written logic:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.ViewStack })
    public viewstack: Laya.ViewStack;

    @property({ type: Laya.Tab })
    public tab: Laya.Tab;

    onAwake(): void {
        // Direct association: When Tab selects an index change, ViewStack automatically switches to the corresponding page
        this.tab.selectHandler = this.viewstack.setIndexHandler;
    }
}
```

<span id="方案二自定义处理函数"></span>

#### Option II: Custom processing functions

If the page switch is accompanied by other logic (e.g. data loading before and after page switching, animation play, etc.), a custom processing function can be used:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.ViewStack })
    public viewstack: Laya.ViewStack;

    @property({ type: Laya.Tab })
    public tab: Laya.Tab;

    onAwake(): void {
        this.tab.selectHandler = new Laya.Handler(this, this.onSelecte);
    }

    private onSelecte(index: number): void {
        //Toggle ViewStack Subpage
        this.viewstack.selectedIndex = index;
        // Here we can add other logic, such as data loading, animation playing, etc.
    }
}
```

The two programmes have the same effect in the end, as shown in figure 1-8:

<img src="/zh/3.0/ide/uieditor-uicomponent-viewstack-1-7.webp" alt="1-8" style="zoom:80%;" />

(Animation 1-8)



<span id="2-viewstack属性"></span>

## 2. ViewStack property

The unique properties of ViewStack are as follows:

![2-1](/zh/3.0/ide/uieditor-uicomponent-viewstack-2-1.png)

(Figure 2-1)

| Attributes                         | illustrate                                                         |
| ---------------------------- | ------------------------------------------------------------ |
| Background Colour **bgColor**           | Background colour. Check to enter a color value directly, e. g. `#ffffff`, or click on a picker of the input bar right side to select a color |
| Index of selected entries **selectedIndex** | Select the index, defaulting to -1, indicating that there is no sub-item selected. 0 indicates the first item. The number of indexes changes according to the number of sub-items (number of item). |







