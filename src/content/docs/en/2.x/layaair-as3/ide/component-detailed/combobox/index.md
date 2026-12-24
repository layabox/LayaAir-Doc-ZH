---
title: "ComboBox Attribute Details"
description: "LayaAir 2.x tutorial on ComboBox Attribute Details."
slug: "layaair-as3/ide/component-detailed/combobox"
draft: true
---

## 1. Creating ComboBox Components through LayaAirIDE
### 1.1 Create ComboBox
ComboBox is a drop-down list option box component.
Click on the ComboBox component in the Resource Panel and drag it into the page editing area to add the ComboBox component to the page.
ComboBox script for interface reference[ComboBox API](/docs/en/2.x/api/ComboBox.html)。

Examples of image resources for ComboBox components:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-1-24cea618.png)<br/>
(Fig. 1)

After setting the labels value of ComboBox's attribute to "label 1, label 2", the display effect is as follows:
Normal:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-2-856072cd.png)<br/>

(Figure 2)

Click to display a list of drop-down options:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-3-3a8946cf.png)<br/>
(Figure 3)

After selecting Item1 in the drop-down option:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-4-54fdca50.png)<br/>
(Figure 4)



### 1.2 Common attributes of ComboBox components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-5-91668255.png)<br/>
(Fig. 5)

A kind of**attribute**A kind of**Function description**A kind of
| ---------------------------------------------------------------------------------------------------------------------------------------------------|
| The labels | drop-down box's label text content collection string, separated by commas. A kind of
| scroll BarSkin | scroll bar image resource in drop-down list. A kind of
| Selected Index | represents the index of the currently selected item. A kind of
| sizeGrid | Effective scaling of grid data (nine-grid data) for image resources in drop-down lists. A kind of
| Skin | Drop-down list of image resources. A kind of
| runtime||
| visible||



 



### 1.3 ComboBox Component Dropdown Options Related Properties
![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-6-03185e7d.png)<br/>
(Fig. 6)

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-7-97ff40ed.png)<br/>
(Figure 7)

A kind of**attribute**A kind of**Function description**A kind of
| -----------------------------------------------------------------------------------------------------------------------------------------------------|
| itemColors | Set of label text color values for each state of a drop-down list item. Refer to API for details. A kind of
| itemSize | The font size of the label text of the drop-down list item. A kind of



 

 



### 1.4 properties related to combobox component pull-down button

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-8-26ea409a.png)<br/>
(Figure 8)



![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-combobox-9-076bf7cf.png)<br/>
(Figure 9)

A kind of**attribute**A kind of**Function description**A kind of
| -----------------------------------------------------------------------------------------------------------------------------------------------------|
| The label text of the label Bold | drop-down button is shown in bold. A kind of
| labelColor | Set of text color values in various states of the drop-down button. Refer to API for details. A kind of
| LabelFont | Drop-down button text font. A kind of
| label Padding | Text margin of drop-down button. Refer to API for details.|
| The text font size of the labelSize | drop-down button. A kind of



 



## 2. Creating ComboBox Components through Code

When we write code, we inevitably control UI through code and create it.`UI_ComboBox`Class, imported in code`laya.ui.ComboBox`The package of ComboBox and the properties related to ComboBox are set by code.

**Run the example effect:**
![1](/zh/2.x/layaair-ts/ide-component-detailed-combobox-1-cf51a710.gif)<br/>
(Fig. 10)

Other attributes of ComboBox can also be set by code. The following example demonstrates how to create drop-down options in the check box by code and get which option you click on by clicking. Interested readers can set up ComboBox by their own code and create drop-down boxes that meet their needs.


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
		/*** List of art resources below ***/
		private var skin:String = "../../../../res/ui/combobox.png";
		/*** Drop-down list**/
		private var comboBox:ComboBox 
		/***Note text box**/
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
		
		/*** Loaded resources complete***/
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
		
		/*** Create hint information***/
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
		
		/*** Drop-down list selection event return***/
		private function onSelect(comboBox:ComboBox):void
		{
			promptText.text="您的选择是： " + comboBox.selectedLabel;
		}
	}
}
```
