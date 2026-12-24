---
title: "Label"
description: "LayaAir 1.x documentation for Label."
slug: "layaair-as3/ide/component-detailed/label"
draft: true
---

## 1. create a Label component through LayaAirIDE

### 1.1 Create a Label

        Label component is used to display a paragraph of text, the text can be a system font or BMFont font.

        lick the Resource Panel Label component, drag and drop to the page editing area, you can add a Label component to the page.
        Label Please refer to the component's script interface [Label API](/docs/en/1.x/api/Label.html)。

        Label example of resource for components：

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-label-1-e9f6e783.png)<br/>
    （Picture 1）

        After the Label component is dragged to the edit area, the value of setting the text attribute is LayaAir IDE, and the display effect is as follows:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-label-2-21365804.png)<br/>
    （Picture 2）

 

 

### 1.2 Label attribute

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-label-3-522a58ff.png)<br/>
    （Picture 3）

 

| **attribute**      | Functional description                            |
| ----------- | -------------------------------- |
| text        | Text content string.                       |
| align       | Horizontal alignment of text. Optional value left,center,right. |
| valign      | Vertical alignment of text. Optional value top,middle,bottom. |
| color       | Color value of text. The default is black.                    |
| bgColor     | Text background color.                          |
| font        | Font name of text.                         |
| fontSize    | Font size of text.                         |
| bold        | whether is text bold                     |
| italic      | Text Italic                       |
| wordWrap    | text wrap                          |
| stroke      | text of the stroke width                         |
| strokeColor | Text color                         |
| asPassword  | text displayed as a password                     |
| leading     | Vertical line spacing of text。                        |
| padding     | Text margins                           |

 

## 2. Creating Label components through code

 	When we write code, we can't control UI by code, create `UI_Label` class, import `laya.ui.Label` package in code, and set Label related attributes by code.

**Run example effect:**
	![5](/zh/3.0/ide/uieditor-uicomponent-label-2-1.png)<br/>
	(Picture 5) Creating Label through code

	Other attributes of Label can also be set up by code. The following example code demonstrates how to create Label of different skins (styles) by code, and the interested readers can set up Label by themselves to create the text effect that suits their own needs.

	More text effects can be seen in the text section of the 2D basic chapter.

**Sample code：**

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

		/***创建多个label文本***/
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
			
			//If there are color parameters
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
