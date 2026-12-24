---
title: "List Attribute Details"
description: "LayaAir 2.x tutorial on List Attribute Details."
slug: "layaair-as3/ide/component-detailed/list"
draft: true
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

Select the list rendering item object, use the shortcut key Ctrl + B or select**Menu bar - > Edit - > Convert to container**Options, open the Conversion to Container Settings panel, select the Container Type as List, and click the OK button to complete the addition of Container List.
![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-2-6a13c9ac.png)<br/>
(Figure 2)
#### 3. Specify a list render entry for the list.
Method 1: Double-click the List object and enter the List. Set the value of the attribute name of the List rendering item to render.**Note: The value of the list render item attribute name here must be render.**

Method 2: Double-click the List object and enter the List. Set the renderType value of the renderType attribute of the List rendering item to render.


![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-3-e9433019.png)<br/>
(Figure 3)

#### 4. Add a scrollbar component to the List.
Method 1: Select and drag a VScrollBar component from the resource panel to the inside of the List component, and set the value of the attribute name of the VScrollBar component object to scrollBar.***Note: The value of the property name of the scrollbar here must be scrollBar.***

Method 2: Select list component, vScrollBarrSkin will appear in the right attribute panel. Selecting and dragging a VScrollBarr component from the resource panel into the skin attribute will immediately generate a scrollbar.



![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-4-5db3318b.png)<br/>
(Figure 4)

#### 5. Drag to set the width of the List
Set the value of repeatX to 1 and repeatY to 6. Set the global reference name of the List object, that is, set the value of the property VaR to m_list.
![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-5-ac72eb47.png)<br/>
(Fig. 5)

#### 6. Apply values to List objects in the code.



```javascript

 var data:Array =[];

   for(var m:int =0;m<20;m++){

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
![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-list-2-0c6ee99a.gif)<br/>
(Figure 7)


### 1.2 Common attributes of List components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-list-6-dbfbe818.png)<br/>
(Figure 8)

A kind of**Function description**A kind of**attribute**A kind of
| ----------------------------------------------------------------------------------------------------------------------------------------------------|
| The number of cells displayed horizontally. | repeatX|
| The number of cells displayed vertically. | repeatY|
| Spacing (in pixels) between cells displayed horizontally. | SpaceX|
| Spacing between cells displayed vertically (in pixels). | spaceY|
| Vertical scroll bar skin. | vScrollBarSkin|
| Horizontal scroll bar skin. | hScrollBarSkin|



  



### 1.3 Tips:

1. There are two ways to add a scrollbar to a List: one is to drag and drop a scrollbar directly inside the List and set the name of the scrollbar to scrollBar, the other is to set the value of the attribute vScrollBarSkin and hScrollBarSkin to the resource address of the scrollbar.

2. List's list rendering item can be either a Box object or a page object.




## 2. Creating List Components through Code

When we write code, we inevitably control UI through code, create UI_List class, and import it into code.`laya.ui.List`Set List-related properties through code.

**Run the example effect:**
![5](/zh/2.x/layaair-ts/ide-component-detailed-list-3-3c5e9efe.gif)<br/>
(Figure 9) Create a List from code

Other attributes of List can also be set by code. The following sample code demonstrates how to create lists with different skin (styles) through code. Interested readers can set lists themselves by code to create lists that meet their needs.

**Sample code:**


```javascript

package
{
	import laya.display.Stage;
	import laya.ui.Box;
	import laya.ui.Image;
	import laya.ui.List;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	public class UI_List
	{
		//Path to the list for pictures
		private var data:Array = [  "../../../../res/ui/listskins/1.jpg",
									"../../../../res/ui/listskins/2.jpg",
									"../../../../res/ui/listskins/3.jpg",
									"../../../../res/ui/listskins/4.jpg",
									"../../../../res/ui/listskins/5.jpg",
									"../../../../res/ui/listskins/1.jpg",
									"../../../../res/ui/listskins/2.jpg",
									"../../../../res/ui/listskins/3.jpg",
									"../../../../res/ui/listskins/4.jpg",
									"../../../../res/ui/listskins/5.jpg",
									"../../../../res/ui/listskins/1.jpg",
									"../../../../res/ui/listskins/2.jpg",
									"../../../../res/ui/listskins/3.jpg",
									"../../../../res/ui/listskins/4.jpg",
									"../../../../res/ui/listskins/5.jpg"];
		
		public function UI_List()
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(800, 600, WebGL);
			//Draw canvass to centre vertically
			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			//Draw canvas horizontally centred
			Laya.stage.alignH = Stage.ALIGN_CENTER;
			//Equivalent Zoom
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Background Colour
			Laya.stage.bgColor = "#232628";

			//Create List
			createList();			
		}
		
		/*** Createlist list**/
		private function createList():void
		{
			//Example List
			var list:List = new List();
			//Sets the list to render cells to the Item class (Note: must be class, cannot be an executable object, Item needs class to inherit to Box)
			list.itemRender =Item;
			//Number of rows in the list of cells in the area
			list.repeatX = 1;
			//Number of rows in the list of cells in the area
			list.repeatY = 4;
			//Set List Position
			list.x = (Laya.stage.width - Item.WID) / 2;
			list.y = (Laya.stage.height - Item.HEI * list.repeatY) / 2;
			
			// Use but hide vertical scrollbars
			list.vScrollBarSkin = "";
			//Scroll in head or bottom time
			list.scrollBar.elasticBackTime = 500;
			//Scroll at maximum distance at head or bottom
			list.scrollBar.elasticDistance = 200;
			
			//Set as Selectable
			list.selectEnable = true;
			//Returns when selecting cells
			list.selectHandler = new Handler(this, onSelect);
			//Recall method when rendering cells
			list.renderHandler = new Handler(this, updateItem);
			//Gives value to the list
			list.array = data;
			//Load to stage.
			Laya.stage.addChild(list);
		}
		
		/*** Rewinding method when rendering cells***/
		private function updateItem(cell:Item, index:int):void 
		{
			//Replace skin with the data obtained
			cell.img.skin=cell.dataSource;
		}
		
		/*** Select cellback***/
		private function onSelect(index:int):void
		{
			trace("当前选择的索引：" + index);
		}
	}
}


//Cell class, inherited from Box
import laya.ui.Box;
import laya.ui.Image;

class Item extends Box
{
	/*** Cell width***/
	public static var WID:int = 375;
	/*** Cell height***/
	public static var HEI:int = 85;
	/*** Pictures in cells***/
	public var img:Image;
	
	public function Item()
	{
		//Set Size
		size(WID, HEI);
		//Example Pictures
		img = new Image();
		//Loading into Cells
		addChild(img);
	}
}

```
