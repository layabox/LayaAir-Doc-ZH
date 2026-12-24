---
title: "VScrollBar"
description: "LayaAir 1.x documentation for VScrollBar."
slug: "layaair-js/ide/component-detailed/vscrollbar"
draft: true
---

## I. Create VScrollBar components through LayaAirIDE

### #1.1 Create VScrollBar 

 

        The VScrollBar component is a vertical scrollbar component.
        The end user can use the VScrollBar component to control the data component when the data are too large to show that the area is uncontainable.
        The scrollbar consists of four parts: an orbital chart, a slide button and two arrow buttons.
        Click on the VScrollBar component in the selection resource panel and drag it to the page edit area, adding the VScrollBar component to the page.
        Script interface for the VScrollBar component [VScrollBar API](/docs/en/1.x/api/VScrollBar.html)。
        An example of an image resource for the VScrollBar component:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-1-bc877d08.png)<br/>
    (Figure 1)

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-2-79f785a6.png)<br/>
    (Figure 2)
        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-3-8313f3dd.png)<br/>
    (Figure 3)

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-4-623dc74f.png)<br/>
    (Figure 4)

 

        VScrollBar drags to the editor area to show effects:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-5-a8a67a26.png)<br/>
    (Figure 5)

        After setting the value of the VScrollBar attribute max at 10, the value of the properties min at 0 and the value of the properties value at 3. The effects are shown as follows:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-6-db96b1e4.png)<br/>
    (Figure 6)

        When running in a program, you can drag slides or click an arrow button to control the value of the progress bar:

        ![Photo 0.gif](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-1-e0bf8360.gif)<br/>
    (Figure 7)

        Sets the value of VScrollBar's properties showButtons when the value is false:

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-7-85466ea5.png)<br/>
    (figure 8)

        Effect on running in the program:

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-1-e0bf8360.gif)<br/>
    (Figure 9)

### #1.2 VScrollBar Component Common Properties

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-vscrollbar-8-1417cb84.png)<br/>
    (Figure 10)

 

| **Properties**            | **Function description**                            |
| ----------------- | ----------------------------------- |
| skin              | The image resource address of the scrollbar.                         |
| sizeGrid          | Effective scaling grid data for scroll bar orbital chart resources (Nix Mb data).           |
| value             | is the number that indicates the current rolling position.                        |
| min               | is the number that indicates the lowest rolling position.                        |
| max               | is the number for the highest rolling position.                        |
| scrollSize        | represents the increment of the page that you scroll on the lower scrollbar track.                  |
| mouseWheelEnable  | A boolean value, specifying whether to roll a slider, the default value is True.            |
| touchScrollEnable | A boolean value, specifying whether to turn on the touch, the default value is True.            |
| autoHide          | A boolean value, specifying whether to hide the scrollbar automatically (without having to scroll), the default value is false. |
| showButton        | A boolean value, specifying whether to display the up and down buttons, the default value is True.       |

 

 

## II. Create VScrollBar components by code 

	When we do the writing code, it's necessary to control UI by the code, create it.`UI_ScrollBar` class, import in code`laya.ui.VScrollBar `, and sets the properties associated with VScrollBar by code.

**Run example effects:**
	![5](/zh/2.x/layaair-ts/ide-component-detailed-vscrollbar-3-7bfbae30.gif)<br/>
	(figure 11) Create VScroll Bar via Code 

	VScrollBar 's other properties can also be set by code. The following examples demonstrate how VScrollBar is created by code, and interested readers can create scrollbars that meet their needs by setting VScrollBar by code.

**Example code:**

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
