---
title: "Clip"
description: "LayaAir 1.x documentation for Clip."
slug: "layaair-as3/ide/component-detailed/clip"
draft: true
---

## 1. Create Clip components through LayaAirIDE

### 1.1 Creating Clip
        The Clip component can be used to display bitmap slice animations. Clip can divide a picture by horizontal division number clipX, vertical separation number clipY, or horizontally divide the width of each slice clipWidth, vertical segmentation each slice height clipHeight, from left to right, from top to bottom, cut and combine to be a slice animation.

        The Clip component can be used to play the slice animation and display a frame picture of the slice animation.
        Click on the Clip component in the resource panel, drag and drop to the page edit area, and then add the Tab component to the page.
Clip Script interface reference [Clip API](/docs/en/1.x/api/Clip.html)

        Clip example of resource for components：

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-clip-1-0670cb8c.png)<br/>
    （Picture 1）

 

        The display effect after the group sets the value of the clipX attribute to 10:

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-clip-2-64dd594f.png)<br/>
    （Picture 2）

        The display effect after setting the value of the index attribute to 1:

        ![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-clip-3-2d6af2d3.png)<br/>
    （Picture 3）

### 1.2 Clip Common attributes of components

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-clip-4-d33c2cff.png)<br/>
    （Picture 4）

 

| **attribute**     | **Functional description**            |
| ---------- | ------------------- |
| autoPlay   | Boolean value indicating whether the current slice animation is automatically played. |
| clipWidth  | The width of each slice is used to split the picture resource horizontally.  |
| clipHeight | The height of each slice is used to split the picture resource vertically.  |
| clipX      | Horizontal segmentation of image resources, the number of copies of the cutting width.  |
| clipY      | The number of equal cutting points in vertical segmentation of image resources.  |
| index      | Segment animation current display frame index.      |
| interval   | Play time interval of slice animation.        |
| sizeGrid   | Effective grid data of image resources (data of 9th sizeGrid). |
| skin       | Tab button image resources.          |



## 2. Create Clip components through code

 	When we write code, we can't avoid creating UI by code `UI_Clip` Class, import in code `laya.ui.Clip` package, and set Clip related attributes through code.

**Run example effect:**
	![1](/zh/3.0/ide/uieditor-uicomponent-clip-2-1.gif)<br/>
	(Picture 5) Creating counters through code

	![1](/zh/3.0/ide/uieditor-uicomponent-clip-2-2.png)<br/>
	(Picture 6)

	Clip other properties can also be set by the code, the above example shows how to obtain every second by the timer update clip.clipX slice, by updating the number of seconds to achieve the timer function, interested readers can set their own code Clip , To create a Clip that meets the needs of your project.

**Sample code ：**

```javascript
package
{
	import laya.display.Stage;
	import laya.events.Event;
	import laya.ui.Button;
	import laya.ui.Clip;
	import laya.ui.Image;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	public class UI_Clip
	{
		/***控制器按钮资源***/
		private var buttonSkin:String = "../../../../res/ui/button-7.png";
		/***切片资源***/
		private var clipSkin:String = "../../../../res/ui/num0-9.png";
		/***背景资源***/
		private var bgSkin:String = "../../../../res/ui/coutDown.png";
		
		/***计数器***/
		private var counter:Clip;
		/***计数器当前索引***/
		private var currentIndex:int;
		/***控制器按钮***/
		private var controller:Button;
		
		public function UI_Clip()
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
			Laya.loader.load([buttonSkin, clipSkin, bgSkin], 
                             laya.utils.Handler.create(this,onSkinLoaded));
		}
		
		/***加载资源完成***/
		private function onSkinLoaded(e:*=null):void
		{
			//Show Background Diagram
			showBg();
         	//Create Count
			createCounter();
            //Show total
			showTotal();
            //Create Control Button
			createController();
		}
		
		/***显示背景***/
		private function showBg():void 
		{
			//Example Background Diagram
			var bg:Image = new Image(bgSkin);
			//Set image size
			bg.size(224, 302);
			//In the middle of the stage.
			bg.pos(Laya.stage.width - bg.width >> 1, Laya.stage.height -bg.height >> 1);
			//Load to stage.
			Laya.stage.addChild(bg);
		}
		
		/***创建计数器切片***/
		private function createCounter():void
		{
			//Example counter slice
			counter = new Clip(clipSkin, 10, 1);
			//Auto Play
			counter.autoPlay = true;
			//Play interval 1 second
			counter.interval = 1000;			
			//Position of the counter slice
			counter.x = (Laya.stage.width - counter.width) / 2 - 35;
			counter.y = (Laya.stage.height - counter.height) / 2 - 40;
			//Load to stage.
			Laya.stage.addChild(counter);
		}
		
		/***显示总数切片***/
		private function showTotal():void 
		{
			//Example Total Slicing
			var clip:Clip = new Clip(clipSkin, 10, 1);
			//Total Slicing Index to Last
			clip.index = clip.clipX - 1;
			//Location of total slices
			clip.pos(counter.x + 60, counter.y);
			//Load to stage.
			Laya.stage.addChild(clip);
		}
		
		/***创建控制按钮***/
		private function createController():void 
		{
			//Example Control Button
			controller = new Button(buttonSkin, "暂停");
			//Tab font is bold
			controller.labelBold = true;
			//Four states of font color for button labels
			controller.labelColors = "#FFFFFF,#FFFFFF,#FFFFFF,#FFFFFF";
			//Button Size
			controller.size(84, 30);
			//Button Click Event -- Counter Status Control
			controller.on(Event.CLICK, this, onClipState);
			//Button Position
			controller.x = (Laya.stage.width - controller.width) / 2;
			controller.y = (Laya.stage.height - controller.height) / 2 + 110;
			//Load to stage.
			Laya.stage.addChild(controller);
		}
		
		/***计数器状态***/
		private function onClipState(e:*=null):void 
		{
			//If the counter is playing
			if (counter.isPlaying)
			{
				//Stop Animation
				counter.stop();
				//Record the current play index (if not recorded, index will start from 0 when replaying)
				currentIndex = counter.index;
				//Button Tab Change
				controller.label = "播放";
			}
			else//计数器为停止状态
			{
				//Play Animation
				counter.play();
				//Play from the index of the current record
				counter.index = currentIndex;
				//Button Tab Change
				controller.label = "暂停";
			}
		}	
	}
}
```
