---
title: "Clip Attribute Details"
description: "LayaAir 2.x tutorial on Clip Attribute Details."
slug: "layaair-as3/ide/component-detailed/clip"
draft: true
---

## 1. Creating Clip Components through LayaAirIDE

### 1.1 Create Clip
The clip component can be used to display bitmap slice animation. Clip can divide a picture by the number of clipX, clipY, clipWidth and clipH8, from left to right, from top to bottom, and combine the segmentation into a slice animation.

Clip components can be used to play slice animation and display a frame of slice animation.
Clip the Clip component in the resource panel and drag it into the page editing area to add the Tab component to the page.
Clip script interface reference[Clip API](/docs/en/2.x/api/Clip.html)

Resource examples of Clip components:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-clip-1-d50f70f8.png)<br/>
(Fig. 1)

Setting the value of clipX attribute to 10 will show the effect:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-clip-2-64dd594f.png)<br/>
(Figure 2)

The display effect after setting the value of index attribute to 1:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-clip-3-2d6af2d3.png)<br/>
(Figure 3)

### 1.2 Common attributes of Clip components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-clip-4-a2b2bf68.png)<br/>
(Figure 4)

A kind of**attribute**A kind of**Function description**A kind of
|:-------------- |: ----------------------------------------------------------------------------------------------------------------------|
| ClipWidth | The width of each slice when the image resource is segmented horizontally. A kind of
| clipH8 | Vertical segmentation of image resources, the height of each slice. A kind of
| ClipX | Number of equal-width cuts for horizontal segmentation of image resources. A kind of
| ClipY | The number of equal-cut portions in vertical segmentation of image resources. A kind of
| Index | Slice animation currently displays animation frame index. A kind of
| sizeGrid | Effective grid data for image resources (nine-grid data). A kind of
| Skin | tab button image resource. A kind of
| Group||
| runtime||
| visible||



## 2. Creating Clip Components through Code

When we write code, we inevitably control UI through code and create it.`UI_Clip`Class, imported in code`laya.ui.Clip`Clip-related properties are set by code.

**Run the example effect:**
![1](/zh/3.0/ide/uieditor-uicomponent-clip-2-1.gif)<br/>

(Figure 5) Create counters by code

![1](/zh/3.0/ide/uieditor-uicomponent-clip-2-2.png)<br/>
(Fig. 6)

Clip's other attributes can also be set by code. The above example demonstrates how to get clip. clipX slices updated every second through a timer and realize the function of a timer by updating numbers every second. Interested readers can set Clip by code themselves and create Clip that meets the needs of their projects.

**Sample code:**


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
		/*** Control button resource***/
		private var buttonSkin:String = "../../../../res/ui/button-7.png";
		/*** Slicing resource***/
		private var clipSkin:String = "../../../../res/ui/num0-9.png";
		/*** Background resources***/
		private var bgSkin:String = "../../../../res/ui/coutDown.png";
		
		/*** Counting machine***/
		private var counter:Clip;
		/*** Current index of counter***/
		private var currentIndex:int;
		/***Consistor button***/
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
		
		/*** Loaded resources complete***/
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
		
		/*** Show background***/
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
		
		/*** Creates a numerator slice***/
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
		
		/*** Show total slices***/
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
		
		/*** Create control button***/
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
		
		/***Counter state***/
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
			else//The counter is stop state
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
