---
title: "ComboBox"
description: "LayaAir 1.x documentation for ComboBox."
slug: "layaair-as3/ide/component-detailed/combobox"
draft: true
---

## 1. Creating ComboBox components through LayaAirIDE
### 1.1 Creating ComboBox
        ComboBox is a drop-down list Options box component.
        Click on the ComboBox component in the resource panel, drag and drop to the page edit area, and then add the ComboBox component to the page.
        ComboBox script, please refer to the interface [ComboBox API](/docs/en/1.x/api/ComboBox.html)。

        ComboBox examples of image resources for components:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-combobox-1-327df82a.png)<br/>
    （Picture 1）

        After setting the attribute of ComboBox, the value of labels is “label1,label2” , the display effect is as follows:
        Normal behavior ：

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-2-856072cd.png)<br/>
    （Picture 2）

        Click to show the drop-down options list：

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-3-3a8946cf.png)<br/>
    （Picture 3）

        After selecting Item1 in the drop down option：

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-4-54fdca50.png)<br/>
    （Picture 4）



### 1.2 ComboBox Common attributes of components

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-combobox-5-ae5b8ac5.png)<br/>
    （Picture 5）

 

| **attribute**        | **Functional description**                  |
| ------------- | ------------------------- |
| labels        | The label text collection string of the drop-down box, separated by commas   |
| visibleNum    | The maximum number of rows that can be displayed in a drop down list            |
| scrollBarSkin | Scrollbar image resource of drop-down list             |
| selectedIndex | Index representing the currently selected item              |
| sizeGrid      | Efficient scaling of grid data from drop-down list image resources (sizeGrid) |
| skin          | Dropdown list image resources                 |

 

### 1.3 ComboBox Component pull down options properties
        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-combobox-6-48c538a1.png)<br/>
    （Picture 6）

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-7-97ff40ed.png)<br/>
    （Picture 7）

 

| **attribute**     | **Function description**                      |
| ---------- | ----------------------------- |
| itemColors | The label text color value set of each state of the drop-down list item. For details, please refer to API. |
| itemSize   | The font size of the tag text for the drop-down list item              |

 

 

### 1.4 ComboBox Component pull down button properties

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-combobox-8-4ebf421d.png)<br/>
    （Picture 8）

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-9-076bf7cf.png)<br/>
    （Picture 9）

 

| **Attribute**       | **Functional description**                    |
| ------------ | --------------------------- |
| labelBold    | The label text of the drop down button is bold.             |
| labelColor   | The collection of text color values in each state of the drop button. For details, please refer to API. |
| labelFont    | The text font of the drop-down button.                 |
| labelPadding | Text margins of the drop down button. For details, please refer to API          |
| labelSize    | The size of the text font of the drop button.                |

 

## 2. Create ComboBox components through code

 	When we write code, we can't avoid creating UI by code `UI_ComboBox` Class, import in code `laya.ui.ComboBox` Package, and set ComboBox related attributes through code.

**Run example effect：**
	![1](/zh/2.x/layaair-ts/ide-component-detailed-combobox-1-cf51a710.gif)<br/>
	（Picture 10）

	Other properties of running ComboBox can also be set up by code. The following example demonstrates how to create a drop-down option in the selection box by code, and which option is clicked to get your own click. Interested readers can set up ComboBox by themselves to create a drop-down box that suits their own needs.

```javascript
package
{
	import laya.display.Stage;
	import laya.display.Text;
	import laya.ui.ComboBox;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	public class UI_ComboBox	
	{
		/***下边列表美术资源**/
		private var skin:String = "../../../../res/ui/combobox.png";
		/***下拉列表**/
		private var comboBox:ComboBox 
		/***提示信息文本框**/
		private var promptText:Text;
		
		public function UI_ComboBox() 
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
			
			//Loading Resources
			Laya.loader.load(skin, Handler.create(this, onLoadComplete));
		}
		
		/***加载资源完成***/
		private function onLoadComplete(e:*=null):void
		{
			//Example drop list
			comboBox= new ComboBox(skin, "item0,item1,item2,item3,item4,item5");
			//Button Tab Font Size
			comboBox.labelSize = 30;
			//Font Size of List Item Tab
			comboBox.itemSize = 25;
			//Dropdown List Select Trigger Process Back
			comboBox.selectHandler = new Handler(this, onSelect, [comboBox]);
			//Load to stage.
			Laya.stage.addChild(comboBox);
			//Automatically calculate width
			comboBox.autoSize = true;
			//Set Location
			comboBox.pos((Laya.stage.width - comboBox.width) / 2, 150);
			//Automatically calculate width closes (list width to be obtained when setting position, after acquiring)
			comboBox.autoSize = false;
			
			//Create Selection Tip Info Box
			createPromptText()
		}
		
		/***创建提示信息***/
		private function createPromptText():void
		{
			//Example tip information
			promptText=new Text();
			//Hint Box Fonts
			promptText.font="黑体";
			//The font size of the hint box
			promptText.fontSize=26;
			//The font color of the hint box
			promptText.color="#FFFFFF";
			//Initial text for the hint box
			promptText.text="您的选择是： ";
			//Load to stage.
			Laya.stage.addChild(promptText);
			//Set the position of the hint box
			promptText.pos(comboBox.x,comboBox.y-40);
		}
		
		/***下拉列表选择事件回调***/
		private function onSelect(comboBox:ComboBox):void
		{
			promptText.text="您的选择是： " + comboBox.selectedLabel;
		}
	}
}
```
