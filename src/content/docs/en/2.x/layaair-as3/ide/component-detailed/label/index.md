---
title: "Label Attribute Details"
description: "LayaAir 2.x tutorial on Label Attribute Details."
slug: "layaair-as3/ide/component-detailed/label"
draft: true
---

## 1. Creating Label Components through LayaAirIDE

### 1.1 Create Label

The Label component is used to display a paragraph of text, which can be a system font or a BMFont font.

Click on the Label component in the resource panel and drag it into the page editing area to add the Label component to the page.
Refer to the script interface for the Label component[Label API](/docs/en/2.x/api/Label.html)。

Resource examples of Label components:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-label-1-7b14a58c.png)<br/>
(Fig. 1)

After dragging and dropping the Label component into the editing area, setting the value of the text attribute to LayaAir IDE shows the following effect:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-label-2-87d2afbe.png)<br/>
(Figure 2)



 

 



### 1.2 label properties

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-label-3-3d6349b5.png)<br/>
(Figure)

A kind of**attribute**| Functional description|
| ------------------------------------------------------------------------------------------------------------------------------------------------------|
| Text | Text content string. A kind of
| Color | The color value of the text. The default is black. A kind of
| Whether the bold | text is shown in bold. A kind of
| font | text font name. A kind of
| fontSize | font size of text. A kind of
| Horizontal alignment of align | text. Optional values are left, center, right. A kind of
| Overflow||
| runtime||
| visible||



 



## 2. Creating Label Components by Code

When we write code, we inevitably control UI through code and create it.`UI_Label`Class, imported in code`laya.ui.Label`And set label related properties through code.

**Run the example effect:**
![5](/zh/3.0/ide/uieditor-uicomponent-label-2-1.png)<br/>
(Figure 5) Create Labels from code

Other attributes of Label can also be set by code. The following sample code demonstrates how to create different skin (style) Labels by code. Interested readers can set Label by code themselves to create text effects that meet their needs.

More text effects can be seen in the text section of the 2D Foundation.

**Sample code:**


```javascript

package 
{
	import laya.display.Stage;
	import laya.ui.Label;
	import laya.webgl.WebGL;
	
	public class UI_Label
	{
		public function UI_Label()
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

			//Create multiple label text
			createMoreLabel();			
		}

		/*** Create multiple label text***/
		private function createMoreLabel():void
		{
			//Creates various text effects and sets the location
			createLabel("#FFFFFF", null).pos(30, 50);
			createLabel("#00FFFF", null).pos(290, 50);
			createLabel("#FFFF00", "#FFFFFF").pos(30, 100);
			createLabel("#000000", "#FFFFFF").pos(290, 100);
			createLabel("#FFFFFF", "#00FFFF").pos(30, 150);
			createLabel("#0080FF", "#00FFFF").pos(290, 150);
		}
		
		/**
		 * Create Label text
		 * @paramcolor Text color
		 * @param strokeColor Text Side Color
		 */		
		private function createLabel(color:String, strokeColor:String):Label
		{
			//Example Labor text
			var label:Label = new Label();
			//Set text fonts
			label.font = "Microsoft YaHei";
			//Set text content
			label.text = "SAMPLE DEMO";
			//Set text font size
			label.fontSize = 30;
			//Set text font color
			label.color = color;
			
			//If there's a side color parameter
			if (strokeColor)
			{
				//Text edge width of 4
				label.stroke = 4;
				//Set text side color
				label.strokeColor = strokeColor;
			}
			//Load to stage.
			Laya.stage.addChild(label);
			
			return label;
		}
	}
}
```
