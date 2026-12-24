---
title: "Navigation label group component (Tab)"
description: "Tab is the navigation tab group component that defines the tab button group, such as the multi-page switch display, as shown in moving figure 1. Tab 's detailed profile can refer to Tab API."
slug: "ide/uieditor/uicomponent/tab"
---

Tab is the navigation tab group component that defines the tab button group, such as the multi-page switch display, as shown in figure 1. Tab 's detailed profile can refer to [Tab API](/docs/en/3.4/api/Tab.html).

![1](/zh/3.0/ide/uieditor-uicomponent-tab-1.webp)

(Animation 1)



<span id="一通过layaair-ide创建tab组件"></span>

## 1. Create Tab component through LayaAir IDE

<span id="11-创建tab"></span>

### 1.1 Create Tab

It is very simple to create Tab using LayaAir IDE. Through the visual operation of IDE, you can realize the creation and layout of components, which is also the recommended way to create components. You can create it by right-clicking on the hierarchy panel, or you can select the Tab component in the widget panel and drag and drop to add it, as shown in Figure 1-1.

<img src="/zh/3.0/ide/uieditor-uicomponent-tab-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

The skin of the Tab component is generally a vertically divided two-state diagram or a three-state diagram. The default skin resource is three-state, as shown in Figure 1-2.

![1-2](/zh/3.0/ide/uieditor-uicomponent-tab-1-2.png)

(Figures 1-2)

> Note: Tab component's skin cannot use nine mesh cells, so the size of the actual application is determined when the resource is designed.



<span id="12-tab属性"></span>

### 1.2 Tab attribute

The unique properties of the Tab component are as follows:

<img src="/zh/3.0/ide/uieditor-uicomponent-tab-1-3.png" alt="1-3" style="zoom:80%;" />

(Figures 1-3)

| Attributes                              | illustrate                                                         |
| --------------------------------- | ------------------------------------------------------------ |
| Background Colour **bgColor**                | Background colour. Check to enter a color value directly, e. g. `#ffffff`, or click on a picker of the input bar right side to select a color |
| texture  skin                         | The skin texture resource for component. The skin state of state is set to the skin resource. |
| Texture Status **stateNum**             | Number of component skins in support of monolithic (1), binary (2) and trio (3)        |
| Tags Pool **labels**               | Text tabs set, separated by comma (English input method). The number of tags in the navigation tab group can be determined by the number of text labels. |
| Spacing **space**                    | Intervals between tabs in pixels                               |
| Arrange orientation **direction**            | Navigator tabs are arranged in both vertical (vertical) and horizontal (hierarchical) directions. |
| Index of selected entries **selectedIndex**      | Select the index, defaulting to 0. The navigation tab will remain selected after setting. The number of indexes will change according to the number of labels (number of labels). |
| Tab Fonts **labelFont**            | Fonts for text labels                                               |
| Tab font size **labelSize**        | Font Size of Text Tab                                           |
| Coarse tabs **labelBold**            | Whether text labels are thicker by default                                |
| Label Text Colour **labelColors**      | The colour of the text tabs in each state when the mouse moves out (up), the mouse is suspended (over), and the mouse presses (down) |
| Width on Tab **labelStroke**      | Text tab in pixels. default value 0 means no side      |
| Tabside Color **labelStrokeColor** | Colours on the text tab, expressed in string, valid for #000000 (black) edges greater than 0 |
| Tab margin **labelPadding**        | Text tab. Format: Top margin, right margin, lower margin, left margin         |
| Tab Horizontal Alignment                      | Horizontal alignment of text labels, left, center, right                   |
| Vertical alignment of tabs                      | Vertical alignment of text tabs, each at the top, middle, bottom               |

The Tab component can add labels through labels, as shown in the animation 1-4. There are only two labels in the default Tab component. If you want to add labels, just add them in the labels attribute, and modify the text content in the labels also set in this attribute.

![1-4](/zh/3.0/ide/uieditor-uicomponent-tab-1-4.webp)

(Animation 1-4)

To change the layout direction and spacing of the Tab component, you can set it by changing the direction attribute. The default is horizontal layout (horizontal), and the vertical layout is vertical. Setting the spacing between labels can be achieved through the space attribute. The operation is shown in the animation 1-5.

![1-5](/zh/3.0/ide/uieditor-uicomponent-tab-1-5.webp)

(Animation 1-5)

Use `selectedIndex` to set the default option of a Tab component. The property changes the selected tab index. By default, no option is selected; 0 selects the first tab, 1 selects the second, and so on. See Animation 1-6.

![1-6](/zh/3.0/ide/uieditor-uicomponent-tab-1-6.webp)

(Animation 1-6)



<span id="13-脚本控制tab"></span>

### 1.3 Script control Tab

In the Scene2D property settings panel, add a custom component script. Then, drag the Tab component into its exposed property entry. You need to add the following sample code to implement script control Tab:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Tab })
    public tab: Laya.Tab;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.tab.pos(200, 200);
        this.tab.labelBold = true;
        this.tab.labelSize = 20;
        this.tab.labelStrokeColor = "#000000";
        this.tab.labels = "Tab 1,Tab 2,Tab 3";
        this.tab.labelColors = "#32556b,#8FB299,#ff0000";
        this.tab.selectedIndex = -1;
    }
}
```



<span id="二通过代码创建tab组件"></span>

## 2. Create Tab component through code

When writing the code, it is necessary to control the UI by code, create the `UI_Tab` class and set the relevant Tab by code. The following example shows how to create a Tab code and set it up by code.

The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Tab extends Laya.Script {

	// Photo resource from "Examples of Engine API Use"
    private skins: any[] = ["resources/res/ui/tab1.png", "resources/res/ui/tab2.png"];

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
		Laya.loader.load(this.skins).then( ()=>{
            this.onLoadComplete();
        } );
	}

	private onLoadComplete(e: any = null): void {
		let tabA: Laya.Tab = this.createTab(this.skins[0]);
		tabA.pos(40, 120);
		tabA.labelColors = "#000000,#d3d3d3,#333333";

		let tabB: Laya.Tab = this.createTab(this.skins[1]);
		tabB.pos(40, 220);
		tabB.labelColors = "#FFFFFF,#8FB299,#FFFFFF";
	}

	private createTab(skin: string): Laya.Tab {
		let tab: Laya.Tab = new Laya.Tab();
		tab.skin = skin;
		tab.labelBold = true;
		tab.labelSize = 20;
		tab.labelStrokeColor = "#000000";
		tab.labels = "Tab Control 1,Tab Control 2,Tab Control 3";
		tab.selectedIndex = 1;
		this.onSelect(tab.selectedIndex);
		tab.selectHandler = new Laya.Handler(this, this.onSelect);
		this.owner.addChild(tab);
		return tab;
	}

	private onSelect(index: number): void {
		console.log("当前选择的标签页索引为 " + index);
	}
}
```

The running effect is shown in the following animation:

![2-1](/zh/3.0/ide/uieditor-uicomponent-tab-2-1.webp)

(Animation 2-1)



