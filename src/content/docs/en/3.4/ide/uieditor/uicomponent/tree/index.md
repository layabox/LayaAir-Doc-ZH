---
title: "Tree list component (Tree)"
description: "Tree component displays tree structure. Users can view the hierarchical structure data that are arranged as scalable trees. The Trecomonent interface is referred to as Tree API."
slug: "ide/uieditor/uicomponent/tree"
---

<span id="一通过layaair-ide创建tree组件"></span>

## 1. Create Tree component through LayaAir IDE

The Tree Component displays tree structure. Users can view the hierarchical structure data that are arranged as scalable trees. The Free Component interface is referred to in [Tree API](/docs/en/3.4/api/Tree.html). 

<span id="11-tree的组成"></span>

### 1.1 Composition of Tree

<span id="111-tree-组件主要由两个部分组成"></span>

#### 1.1.1 Tree component mainly consists of two parts:

**Item 1. Cells** (possibly Box, custom page)

Item cells usually consist of four parts:

(1) A cell selection status slice animation Clip;

(2) A folding arrow slice animation Clip;

(3) A file status slice animation Clip;

(4) Other content elements of the cell;

**2. Vertical scrollbars** VScrollBar



<span id="112-tree-组件的图像资源示例"></span>

#### 1.1.2 Image resource example of Tree component

- Cell Select Status Slice Animation Clip Resource (clip_selectBox.png:

  The slice number is 2, and the slice index represents the cell suspension (white) and cell selection status maps from 0.

![1-1](/zh/3.0/ide/uieditor-uicomponent-tree-1-1.png)

(Figures 1-1)

- Collapse arrow slice animated Clip resource (clip_tree_arrow.png:

  The number of slices is 2, and the slice index starts from 0 and represents in order: the folder node folded state diagram, and the folder node expanded state diagram.

![1-2](/zh/3.0/ide/uieditor-uicomponent-tree-1-2.png)

(Figures 1-2)

- File State Slicing Animation Clip Resource (clip_tree_folder.png:

  The number of slices is 3, and the slice index starts from 0 and represents in order: the folder node collapsed state diagram, the folder node expanded state diagram, and the non-folder node state diagram;

![1-3](/zh/3.0/ide/uieditor-uicomponent-tree-1-3.png)

(Figures 1-3)



<span id="12-创建-tree-组件"></span>

### 1.2 Create Tree component

<span id="121-编辑-tree-组件的列表项"></span>

####  1.2.1 Edit the list items of the Tree component

(1) First create a Clip component in Snce2D, set the name attribute value of this Clip component object to selectBox, set the value of the attribute ClipY to 2, and then animate the slice of a cell selection state from the project resource panel (clip_selectBox. png), drag it into the Skin property of the Clip component you just created, as shown in Figure 1-4.

> Note: The name value of the Clip caption animated object here must be set to selectBox so that it can be identified and the function of the Clip caponent object is changed by the selected status of the cell entry. Otherwise, the Clip object will be identified as the normal display object for the unit entry.

![1-4](/zh/3.0/ide/uieditor-uicomponent-tree-1-4.png)

(Figures 1-4)

(2) Create a Clip component in Snce2D, set the name attribute value of this Clip component object to arrow, set the value of the attribute ClipY to 2, and then animate the folding arrow slice of a cell from the project resource panel (clip_tree_arrow.png ) and drag it into the Skin property of the Clip component just created, as shown in Figure 1-5.

> Note: The name value of the folding arrow slice animated (Clip component) here must be set to anarrow, so that it can be recognized and the function of clicking on this Clip object to open or fold a tree node. Otherwise, the Clip object will be recognized as a normal display object for this unit entry.

![1-5](/zh/3.0/ide/uieditor-uicomponent-tree-1-5.png)

(Figures 1-5)

(3) Create a Clip component in Scene2D, set the name attribute value of this Clip component object to folder, set the value of the attribute ClipY to 3, and then slicing the file status of a cell from the project resource panel (clip_tree_folder.png ) and drag it into the Skin property of the Clip component just created, as shown in Figure 1-6.

> Note: The file state slice animated (Clip component) value here must be set to a filer so that it can be recognized and the display status of this Clip component object can be changed by folding, expanding, node type (if there is a subnode). Otherwise, the Clip object will be recognized as a normal display object for this unit entry.

![1-6](/zh/3.0/ide/uieditor-uicomponent-tree-1-6.png)

(Figures 1-6)

(4) Drag in the normal display object of this unit item. Here we take Label as an example. Select and drag a Label component object from the resource panel. Here, set the attribute name value of this Label object to label (note that "l" is lowercase) to facilitate assigning it in the script. Then set the display-related properties of the Label object to make it look more beautiful.

> N.B. This name custom value is sufficient (but it is the same name as the one given to the Tre object).

![1-7](/zh/3.0/ide/uieditor-uicomponent-tree-1-7.png)

(Figures 1-7)

Then, drag the nodes created in steps (1) to (4) into a Box container component, and arrange them reasonably, as shown in Figure 1-8.

![1-8](/zh/3.0/ide/uieditor-uicomponent-tree-1-8.png)

(Figures 1-8)



<span id="122-指定-tree-组件的列表渲染项"></span>

#### 1.2.2 Specify the list rendering items of the Tree component

Create a Tree component and set the Item Template property of the Tree component to the Box just created in 1.2.1, as shown in Figure 1-9.

![1-9](/zh/3.0/ide/uieditor-uicomponent-tree-1-9.png)

(Figures 1-9)



<span id="123-为-tree-组件添加滚动条"></span>

#### 1.2.3 Add scroll bars to the Tree component

When the Tree has too many list items, you need to add a scroll bar. As shown in Figure 1-10, add a scroll bar skin to the Tree component property scrollBarSkin.

![1-10](/zh/3.0/ide/uieditor-uicomponent-tree-1-10.png)

(Figures 1-10)

> The background colours, etc., are also set here. Details of the background colours are provided in section 1.3.



<span id="124-在代码里给-tree-对象赋值"></span>

#### 1.2.4 Assigning values ​​to Tree objects in code

In the Scene2D property settings panel, add a custom component script. Then drag the Tree node into its exposed property entrance. An example of assigning a value to the Tree object in the code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Tree })
    public tree: Laya.Tree;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        //Data source for the initialized tree list
        let treeData: string = "<data>";
        //Give value to the Tree List
        treeData +=
            "<dir label='box1' isOpen='true'>" +
            "<file label='child1 ' />" +
            "<file label='child2 ' />" +
            "<file label='child3 ' />" +
            "<file label='child4 ' />" +
            "<file label='child5 ' />" +
            "</dir>" +
            "<dir label='box2' isOpen='false'>" +
            "<file label='child1 ' />" +
            "<file label='child2 ' />" +
            "<file label='child3 ' />" +
            "<file label='child4 ' />" +
            "<file label='child5 ' />" +
            "</dir>" +
            "<dir label='box3' isOpen='true'>" +
            "<file label='child1 ' />" +
            "<file label='child2 ' />" +
            "<file label='child3 ' />" +
            "<file label='child4 ' />" +
            "<file label='child5 ' />" +
            "</dir>" ;
        //Data source Data tag, one end tab to be combed
        treeData += "</data>";

        //Resolve string to xml objects and return
        this.tree.xml = new Laya.XML(treeData);

    }
}
```
The values ​​assigned to the Tree list here are hard-coded simulation data. Among them, splicing simulation data can only have a two-layer structure at most, and deep-level structures are not supported.

In the code above, the `<dir></dir>` label is a folder and `<file />` indicates a file. `isOpen='true'` indicates whether the initial status of the folder is open. `label='XXX'` assigns value to the Labor Compont in step (4) of 1.2.1.

> Note: The code in section II can be used to deepen the understanding of xml data rules by reference to the component of the simulation data created by the program.



<span id="125-在ide中运行查看效果"></span>

#### 1.2.5 Run in IDE to see the effect

The effect of operation is as follows:

![1-11](/zh/3.0/ide/uieditor-uicomponent-tree-1-11.webp)

(Animation 1-11)

It can be seen that the display selection status slice changes with the selection status of the unit item, the folding arrow slice changes with the opening or collapsing of the tree node, and the file status slice changes with the folding or expansion of the unit item.



<span id="13-tree-组件常用属性"></span>

### 1.3 Common properties of Tree component

The unique properties of the Tree component are as follows:

![1-12](/zh/3.0/ide/uieditor-uicomponent-tree-1-12.png)

(Figures 1-12)

| **Attributes**                     | **Function description**                                                 |
| ---------------------------- | ------------------------------------------------------------ |
| Background Colour **bgColor**           | Background colours, which you can enter directly after ticking, e.g. `#ffffff`, or click on the right side of the input bar to select the colour. |
| Sub-alert **itemTemplate**    | Rendering units, the use of which is given in the steps in section 1.2.                    |
| Scroll strip skin **scrollBarSkin** | Scroll strip skin.                                                 |
| Index of selected entries **selectedIndex** | index of the currently selected item. -1 indicates no selection under the initial state.                 |
| Sub-Spacing **spaceBottom**    | The distance between each of them. The units are pixels.                           |
| Subindent Distance **spaceLeft**   | left side indentation distance for sub-items. In pixels.                             |



<span id="二通过代码创建tree组件"></span>

##  2. Create Tree component through code

When developers write code, they inevitably control the UI through code. In LayaAir IDE, create a custom component script, name it UI_Tree, and then set Tree-related properties through code.

**Run example effects:**

![2-1](/zh/3.0/ide/uieditor-uicomponent-tree-2-1.webp)

(Animation 2-1)

**Sample code:**

```typescript
const { regClass, property } = Laya;

@regClass()
export class UI_Tree extends Laya.Script {

    constructor() {
        super();
    }

    // Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {

        var res: any[] = ["atlas/comp/vscroll.png",
            "atlas/comp/vscroll$bar.png",
            "atlas/comp/vscroll$down.png",
            "atlas/comp/vscroll$up.png",
            "resources/tree/clip_selectBox.png",
            "resources/tree/clip_tree_folder.png",
            "resources/tree/clip_tree_arrow.png"];

        Laya.loader.load(res).then(() => {
            this.onLoadComplete();
        });
    }

    private onLoadComplete(e: any = null): void {
        // Data source for the initialized tree list
        var treeData: string = "<data>";

        //Simulation data created by the program, simulation of tree list data, synthesizing the data sources of the list
        for (let i: number = 0; i < 5; i++) {
            //Collapse directory data structures (item labels can define label names by themselves and end with whatever they start with, but here, title, you must match the list of label text node name)
            treeData += "<item title='目录" + (i + 1) + "' isOpen='true'>";
            for (let j: number = 0; j < 5; j++) {
                //The structure of the collating sub-items (i.e., there will no longer be an expansion), (the subpage label here can define its own name, here title, must correspond to the list of label text node name)
                treeData += "<subpage title='子项标题" + (j + 1) + "' />";
            }
            //The outer layer of each sub-subsection ends with a complete end label, and the directory ends with what label name it starts with.
            treeData += "</item>";
        }

        //Data source Data tag, one end tab to be combed
        treeData += "</data>";
        

        var tree: Laya.Tree = new Laya.Tree();
        tree.scrollBarSkin = "atlas/comp/vscroll.png";
        // Add List Rendering Entry
        tree.itemRender = Item;
        // parsing tree data
        tree.xml = new Laya.XML(treeData);
        tree.size(300, 300);
        tree.x = (Laya.stage.width - tree.width) / 2;
        tree.y = (Laya.stage.height - tree.height) / 2;
        tree.bgColor = "#d25454";
        this.owner.addChild(tree);
    }
}


class Item extends Laya.Box {
    constructor() {
        super();
        this.right = 0;
        this.left = 0;

        var selectBox: Laya.Clip = new Laya.Clip("resources/tree/clip_selectBox.png", 1, 2);
        selectBox.name = "selectBox";//Settings selectBox with the name of 'selectBox, the background of the item to be identified as the tree structure.
        selectBox.height = 32;
        selectBox.x = 13;
        selectBox.left = 12;
        this.addChild(selectBox);

        var folder: Laya.Clip = new Laya.Clip("resources/tree/clip_tree_folder.png", 1, 3);
        folder.name = "folder";//Sets the name of the folder when you want to use the name "older ". The folder that is recognized as a tree structure opens the status chart.
        folder.x = 14;
        folder.y = 4;
        this.addChild(folder);

        var label: Laya.Label = new Laya.Label;
        label.name = "title";//Sets the name of a label to "title ", which is used to assign value to tree structure data.
        label.fontSize = 20;
        label.color = "#FFFFFF";
        label.padding = "6,0,0,13";
        label.width = 150;
        label.height = 30;
        label.x = 33;
        label.y = 1;
        label.left = 33;
        label.right = 0;
        this.addChild(label);

        var arrow: Laya.Clip = new Laya.Clip("resources/tree/clip_tree_arrow.png", 1, 2);
        arrow.name = "arrow";//Sets the name of anarrow to "arrow ", and the folder that is identified as a tree structure opens a status chart.
        arrow.x = 0;
        arrow.y = 5;
        this.addChild(arrow);
    }
}
```



 