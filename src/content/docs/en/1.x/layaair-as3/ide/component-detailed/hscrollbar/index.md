---
title: "HScrollBar"
description: "LayaAir 1.x documentation for HScrollBar."
slug: "layaair-as3/ide/component-detailed/hscrollbar"
draft: true
---

## 1. create HScrollBar components through LayaAirIDE

### 1.1 Creating HscrollBar

	The HScrollBar component is a horizontal scroll bar component.
        When the data is too large to display, the end user can use the HScrollBar component to control the displayed data part.
        The scroll bar consists of four parts: a track map, a slider button and two arrow buttons.
        Click on the HScrollBar component in the resource panel, drag and drop to the page edit area, and then add the HScrollBar component to the page.
        Please refer to the script interface of the HScrollBar component [HScrollBar API](/docs/en/1.x/api/HScrollBar.html)。
        An example of image resource for HScrollBar component:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-hscrollbar-1-7f32aeed.png)<br/>
    （Picture 1）

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-hscrollbar-2-50ff3496.png)<br/>
    （Picture 2）

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-hscrollbar-3-692da847.png)<br/>
    （Picture 3）

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-hscrollbar-4-9e556693.png)<br/>
    （Picture 4）

        HScrollBar Drag into the editor area to show the effect:：

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-hscrollbar-5-49034f08.png)<br/>
    （Picture 5）

        The value of setting HScrollBar attribute Max is 10, the value of attribute min is 0, and the value of attribute value is 3, the display effect is as follows:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-hscrollbar-6-74aa45d8.png)<br/>
    （Picture 6）

        When you run the program, you can drag the slider or click the arrow button to control the value of the progress bar:

        ![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-1-d667db80.gif)<br/>
    （Picture 7）

        The display effect of setting HScrollBar attribute showButtons when the value is false:

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-7-b643f6cf.png)<br/>
    （Picture 8）

        Common attributes of components:

        ![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-2-564cf8f4.gif)<br/>
    （Picture 9）

 

### 1.2 Common attributes of HScrollBar components

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-hscrollbar-8-90f2ae59.png)<br/>
    （Picture 10）

 

| **Attributes**            | **Functional description**                            |
| ----------------- | ----------------------------------- |
| skin              | The image resource address of the scroll bar                         |
| sizeGrid          | Efficient scaling of grid data on a scroll bar track map resource.          |
| value             | The number that represents the current scroll position.                        |
| min               | The number that represents the minimum rolling position.                        |
| max               | The number that represents the highest rolling position.                       |
| scrollSize        | The increment of page scrolling when the scroll bar is pressed.                |
| mouseWheelEnable  | A Boolean value that specifies whether or not the pulley is rolled. The default value is true.            |
| touchScrollEnable | A Boolean value that specifies whether to open the touch. The default value is true.            |
| autoHide          | A Boolean value that specifies whether to scroll the scrollbar automatically (without scrolling) and defaults to false. |
| showButton        | A Boolean value that specifies whether to display the up and down buttons with the default value of true.       |

 

## 2. Create HScrollBar components through code

	When we write code, we can't control UI by code, create  `UI_ScrollBar` class, import `laya.ui.HScrollBar`package in code, and set HScrollBar related attributes by code.

**Run example effect:**
	![5](/zh/2.x/layaair-ts/ide-component-detailed-hscrollbar-4-1c312246.gif)<br/>
	(Picture 11)Create code HScrollBar

	Other properties of HScrollBar can also be set up by code. The following example demonstrates how to create HScrollBar by code, and the interested readers can set up HScrollBar by themselves to create HScrollBar that meets their own needs.

**Sample code ：**

```javascript
package
{
	import laya.display.Stage;
	import laya.display.Text;
	import laya.ui.HScrollBar;
	import laya.ui.ScrollBar;
	import laya.ui.VScrollBar;
	import laya.utils.Handler;
	import laya.webgl.WebGL;

	public class UI_ScrollBar
	{
		/***水平滚动条资源**/
		private var skins:Array=["../../../../res/ui/hscroll.png", 
							 	 "../../../../res/ui/hscroll$bar.png", 
								 "../../../../res/ui/hscroll$down.png",
								 "../../../../res/ui/hscroll$up.png"];

		/***提示信息文本框**/
		private var promptText:Text;		
		/****水平滚动条****/
		private var hScrollBar:HScrollBar;		
		
		public function UI_ScrollBar()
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
			Laya.loader.load(skins, Handler.create(this, onSkinLoadComplete));
		}

		/***加载资源完成***/
		private function onSkinLoadComplete(e:*=null):void
		{
			//Create horizontal scrollbar
			createHScroller();
		}
		
		/***创建水平滚动条***/
		private function createHScroller():void 
		{
			//Example vertical scrollbar
			hScrollBar= new HScrollBar();
			//Load skin resources (other resources are named in accordance with norms and automatically loaded)
			hScrollBar.skin = "../../../../res/ui/hscroll.png";
			//Set width
			hScrollBar.width = 400;
			//Set Location
			hScrollBar.pos(150, 170);
			//Minimum scroll position number
			hScrollBar.min = 0;
			//High Scroll Location Number
			hScrollBar.max = 100;
			//Scroll Change Event Back
			hScrollBar.changeHandler = new Handler(this, onChange);
			//Load to stage.
			Laya.stage.addChild(hScrollBar);
			
			//Create Hint Information
			createPromptText(hScrollBar)
		}		
		
		/***创建提示信息***/
		private function createPromptText(scrollBar:ScrollBar):void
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
			promptText.pos(scrollBar.x,scrollBar.y-50);
		}
		
		/***滚动条位置变化回调***/
		private function onChange(value:Number):void 
		{
			promptText.text= "滚动条的位置： value=" + value;
		}
	}
}
```
