---
title: "VScrollBar"
description: "LayaAir 1.x documentation for VScrollBar."
slug: "layaair-as3/ide/component-detailed/vscrollbar"
draft: true
---

## 1. create VScrollBar components through LayaAirIDE

### 1.1 Establish VScrollBar 

 

        The VScrollBar component is a vertical scrollbar component.
        When the data is too large to display, the end user can use the VScrollBar component to control the displayed data part.
        The scroll bar consists of four parts: a track map, a slider button and two arrow buttons.
        Click on the VScrollBar component in the resource panel, drag and drop to the page edit area, and then add the VScrollBar component to the page.
        VScrollBar script interface of component is referenced [VScrollBar API](/docs/en/1.x/api/VScrollBar.html)。
        VScrollBar Examples of image resources for components:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-1-bc877d08.png)<br/>
    （Picture 1）

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-2-79f785a6.png)<br/>
    （Picture 2）
        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-3-8313f3dd.png)<br/>
    （Picture 3）

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-4-623dc74f.png)<br/>
    （Picture 4）

 

        VScrollBar drag into the editor area to show the effect:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-5-a8a67a26.png)<br/>
    （Picture 5）

        The value of setting VScrollBar attribute Max is 10, the value of attribute min is 0, and the value of attribute value is 3, the display effect is as follows:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-6-db96b1e4.png)<br/>
    （Picture 6）

        When you run the program, you can drag the slider or click the arrow button to control the value of the progress bar:

        ![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-1-e0bf8360.gif)<br/>
    （Picture 7）

        The display effect of setting VScrollBar attribute showButtons when the value is false:

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-7-85466ea5.png)<br/>
    （Picture 8）

        The runtime effect in a program:

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-1-e0bf8360.gif)<br/>
    （Picture 9）

### 1.2 VScrollBar Common attributes of components

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-8-1417cb84.png)<br/>
    （Picture 10）

 

| **Attribute**            | **Functional description**                            |
| ----------------- | ----------------------------------- |
| skin              | The image resource address of the scroll bar.                       |
| sizeGrid          | Efficient scaling of grid data on a scroll bar track map resource.          |
| value             | The number that represents the current scroll position.                      |
| min               | The number that represents the minimum rolling position.                       |
| max               | The number that represents the highest rolling position.                        |
| scrollSize        | The increment of page scrolling when the scroll bar is pressed.                  |
| mouseWheelEnable  | A Boolean value that specifies whether or not the pulley is rolled. The default value is true.            |
| touchScrollEnable | A Boolean value that specifies whether to open the touch. The default value is true.            |
| autoHide          | A Boolean value that specifies whether to scroll the scrollbar automatically (without scrolling) and defaults to false. |
| showButton        | A Boolean value that specifies whether to display the up and down buttons with the default value of true.       |

 

 

## 2. Create VScrollBar components through code

	When we write code, we can't control UI by code, create `UI_ScrollBar`  class, import `laya.ui.VScrollBar `package in code, and set VScrollBar related attributes through code.

**Run example effect :**
	![5](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-3-7bfbae30.gif)<br/>
	(Picture 11) creating VScrollBar through code

	Other properties of VScrollBar can also be set up by code. The following sample code demonstrates how to create VScrollBar through code. Interested readers can set up VScrollBar by themselves to create a scroll bar that matches their own needs.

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
		/***垂直滚动条资源**/
		private var skins:Array=["../../../../res/ui/vscroll.png", 
								"../../../../res/ui/vscroll$bar.png", 
								"../../../../res/ui/vscroll$down.png",
								"../../../../res/ui/vscroll$up.png"];
		/***提示信息文本框**/
		private var promptText:Text;		
		/****垂直滚动条****/
		private var vScrollBar:VScrollBar;
		
		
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
			//Create Vertical Scrollbar
			createVScroller();
		}
		
		/***创建垂直滚动条***/
		private function createVScroller():void 
		{
			//Example Level Scrollbar
			vScrollBar= new VScrollBar();
			//Load skin resources (other resources are named in accordance with norms and automatically loaded)
			vScrollBar.skin = "../../../../res/ui/vscroll.png";
			//Set Height
			vScrollBar.height = 200;
			//Set Location
			vScrollBar.pos(400, 200);
			//Minimum scroll position number
			vScrollBar.min = 0;
			//High Scroll Location Number
			vScrollBar.max = 100;
			//Scroll Change Event Back
			vScrollBar.changeHandler = new Handler(this, onChange);
			//Load to stage.
			Laya.stage.addChild(vScrollBar);
			
			//Create Hint Information
			createPromptText(vScrollBar)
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
			promptText.pos(scrollBar.x-130,scrollBar.y-60);
			
		}
		
		/***滚动条位置变化回调***/
		private function onChange(value:Number):void 
		{
			promptText.text= "滚动条的位置： value=" + value;
		}
	}
}
```
