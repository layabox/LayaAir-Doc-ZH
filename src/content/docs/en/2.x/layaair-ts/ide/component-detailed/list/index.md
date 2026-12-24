---
title: "List Attribute Details"
description: "LayaAir 2.x tutorial on List Attribute Details."
slug: "layaair-ts/ide/component-detailed/list"
---

## 1. Creating List Components through LayaAirIDE

The List component displays a list of items. The default is a vertical list. You can customize the list through the UI editor. Each list in a List list is usually the same, or you can customize different types of list content items using an editor.
Lists usually consist of two parts: list rendering items (cells) and scrollbars.
Refer to the script interface for List components[List API](/docs/en/2.x/api/List.html)。



 



### 1.1 Create List Components

#### 1. Edit list items.

List items can be Box objects or Views (pages) or other custom page objects. Take the Box object as an example.
**A.**Select and drag a Label component from the resource panel to the interface of the editing area. Set the value of the Label attribute name to m_label. In addition, set Label's display-related properties to make it look better.
**B.**Select the Label object, use the shortcut key Ctrl + B or select**Menu Bar - > Edit - > Convert to Container**Options, open the Conversion to Container Settings panel, select the container type as Box, and click the OK button to complete the addition of Box containers.

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-1-1ed00c75.png)<br/>
(Fig. 1)





 #### 2. Convert to a List container.

Select the list rendering item object, use the shortcut key Ctrl + B or select**Menu Bar - > Edit - > Convert to Container**Option, open the convert to container settings panel, select the container type as list, and click OK to finish adding the container list.

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-2-6a13c9ac.png)<br/>
(Figure 2)
#### 3. Specify the list rendering entry for the List.
Method 1: Double-click the List object and enter the List. Set the value of the attribute name of the List rendering item to render.**Note: The value of the list render item attribute name here must be render.**

Method 2: Double-click the List object and enter the List. Set the renderType value of the renderType attribute of the List rendering item to render.


![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-3-e9433019.png)<br/>
(Figure 3)

#### 4. Add a scrollbar component to the List.
Method 1: Select and drag a VScrollBar component from the resource panel to the inside of the List component, and set the value of the attribute name of the VScrollBar component object to scrollBar.***Note: the value of the property name of the scroll bar here must be scrollbar.***

Method 2: Select list component, vScrollBarrSkin will appear in the right attribute panel. Selecting and dragging a VScrollBarr component from the resource panel into the skin attribute will immediately generate a scrollbar.

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-4-5db3318b.png)<br/>
(Figure 4)

#### 5. Drag to set the width and height of the list
Set the value of repeatX to 1 and repeatY to 6. Set the global reference name of the List object, that is, set the value of the property VaR to m_list.

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-5-ac72eb47.png)<br/>
(Fig. 5)

#### 6. Apply values to List objects in the code.



```javascript

  var data: Array<string> = [];

   for(var m:number =0;m<20;m++){

        data.push({m_label:"No."+m});
}
m_list.array = data;
```



#### 7. Run the program to see the effect.

![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-list-1-24798197.gif)<br/>

(Fig. 6)

#### 8. Add scripts to the code, hide scrollbars, and set drag-and-drop rubber band effects.

```javascript

 m_list.scrollBar.hide = true;//Hides the scrollbar of the list.
 m_list.scrollBar.elasticBackTime = 200;//Sets the time for a rubber band to bounce. In milliseconds.
 m_list.scrollBar.elasticDistance = 50;//Sets the limit distance of the rubber band.
```


#### 9. Run the program to see the effect.
![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-list-1-24798197.gif)<br/>
(Figure 7)


### 1.2 Common attributes of List components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-6-dbfbe818.png)<br/>
(Figure 8)

A kind of**attribute**A kind of**Function description**A kind of
| ----------------------------------------------------------------------------------------------------------------------------------------------------|
| repeatX | Number of cells displayed horizontally. A kind of
| repeatY | Number of cells displayed vertically. A kind of
| SpaceX | Spacing between cells displayed horizontally (in pixels). A kind of
|Spacey | the space in pixels between cells displayed vertically. A kind of
| vScrollBarSkin | Vertical scroll bar skin. A kind of
| hScrollBarSkin | Horizontal scroll bar skin. A kind of



  



### 1.3 Tips:

1. There are two ways to add a scrollbar to a List: one is to drag and drop a scrollbar directly inside the List and set the name of the scrollbar to scrollBar, the other is to set the value of the attribute vScrollBarSkin and hScrollBarSkin to the resource address of the scrollbar.

2. List's list rendering item can be either a Box object or a page object.




## 2. Creating List Components through Code

When we write code, we inevitably control UI through code, create UI_List class, and set List-related attributes through code.

**Run the example effect:**
![5](/zh/2.x/layaair-ts/ide-component-detailed-list-3-3c5e9efe.gif)<br/>
(Figure 9) Create a List from code

Other attributes of List can also be set by code. The following sample code demonstrates how to create lists with different skin (styles) through code. Interested readers can set lists themselves by code to create lists that meet their needs.

**Sample code:**


```javascript

module laya {
    import Stage = Laya.Stage;
    import List = Laya.List;
    import Handler = Laya.Handler;
    import WebGL = Laya.WebGL;

    export class UI_List {
        constructor() {
            // Switch to Canvas automatically when WebGL is not supported
            Laya.init(800, 600, WebGL);

            Laya.stage.alignV = Stage.ALIGN_MIDDLE;
            Laya.stage.alignH = Stage.ALIGN_CENTER;

            Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
            Laya.stage.bgColor = "#232628";

            this.setup();
        }

        private setup(): void {
            var list: List = new List();

            list.itemRender = Item;

            list.repeatX = 1;
            list.repeatY = 4;

            list.x = (Laya.stage.width - Item.WID) / 2;
            list.y = (Laya.stage.height - Item.HEI * list.repeatY) / 2;

            // Use but hide scrollbars
            list.vScrollBarSkin = "";

            list.selectEnable = true;
            list.selectHandler = new Handler(this, this.onSelect);

            list.renderHandler = new Handler(this, this.updateItem);
            Laya.stage.addChild(list);

            // Sets the path for the data items to match the picture
            var data: Array<string> = [];
            for (var i: number = 0; i < 10; ++i) {
                data.push("res/ui/listskins/1.jpg");
                data.push("res/ui/listskins/2.jpg");
                data.push("res/ui/listskins/3.jpg");
                data.push("res/ui/listskins/4.jpg");
                data.push("res/ui/listskins/5.jpg");
            }
            list.array = data;
        }

        private updateItem(cell: Item, index: number): void {
            cell.setImg(cell.dataSource);
        }

        private onSelect(index: number): void {
            console.log("当前选择的索引：" + index);
        }
    }

    import Box = Laya.Box;
    import Image = Laya.Image;
    class Item extends Box {
        public static WID: number = 373;
        public static HEI: number = 85;

        private img: Image;

        constructor(){
            super();
            this.size(Item.WID, Item.HEI);
            this.img = new Image();
            this.addChild(this.img);
        }

        public setImg(src: string): void {
            this.img.skin = src;
        }
    }
}
new laya.UI_List();
```
