---
title: "ProgressBar Attribute Details"
description: "LayaAir 2.x tutorial on ProgressBar Attribute Details."
slug: "layaair-as3/ide/component-detailed/progressbar"
draft: true
---

## I. create ProgressBar component through layaairide

### 1.1 Create ProgressBar

ProgressBar is often used to show the progress of an operation in a game, such as the progress of loading resources, role experience or blood volume.
Click on the ProgressBar component in the Resource Panel and drag it into the page editing area to add the ProgressBar component to the page.
Reference to the script interface of ProgressBar[ProgressBar API](/docs/en/2.x/api/ProgressBar.html)。

Examples of resources for ProgressBar components:



![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-progressbar-1-00a2d0d5.png)<br/>
(Fig. 1)

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-progressbar-2-61fa5f45.png)<br/>
(Figure 2)

After setting the value of the property value of the ProgressBar component to 0.3, the display effect is as follows:

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-progressbar-3-fad752c3.png)<br/>
(Figure 3)



  



### 1.2 Common properties of ProgressBar components

![Photo 0png](/zh/2.x/layaair-ts/ide-component-detailed-progressbar-4-86731130.png)<br/>
(Figure 4)

A kind of**attribute**A kind of**Function description**A kind of
| ----------------------------------------------------------------------------------------------------------------------------------------|
| Effective scaling of grid data for image resources of sizeGrid | progress bar. A kind of
|Skin | image resource of progress bar. A kind of
| runtime||
| visible||



 



## 2. Creating ProgressBar by Code

When we write code, we inevitably control UI through code, create UI_ProgressBar class, and import it into code.`laya.ui.ProgressBar`The package of ProgressBar and the related properties of ProgressBar are set by code.

**Run the example effect:**
![5](/zh/2.x/layaair-ts/ide-component-detailed-progressbar-1-bf7b5a60.gif)<br/>
(Figure 5) Create ProgressBar from code

Other attributes of ProgressBar can also be set by code. The above example demonstrates how to create different skin (style) ProgressBar by code. Interested readers can set ProgressBar by code themselves and create progress bars that meet their needs.

**Sample code:**


```javascript

package
{
	import laya.display.Stage;
	import laya.ui.ProgressBar;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	public class UI_ProgressBar
	{
		private var progressBar:ProgressBar;
		
		public function UI_ProgressBar()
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
			Laya.loader.load(["../../../../res/ui/progressBar.png", "../../../../res/ui/progressBar$bar.png"], Handler.create(this, onLoadComplete));
		}
		
		/*** Loaded resources complete***/
		private function onLoadComplete():void
		{
			//Empirical progress bar
			progressBar = new ProgressBar("../../../../res/ui/progressBar.png");
			//Set width
			progressBar.width = 400;
			//Set display position in the stage
			progressBar.x = (Laya.stage.width - progressBar.width ) / 2;
			progressBar.y = Laya.stage.height / 2;
			
			//Set the nine-mode grid margin to prevent any deformation.
			progressBar.sizeGrid = "5,5,5,5";
			//Resume method when data change
			progressBar.changeHandler = new Handler(this, onChange);
			//Load to stage.
			Laya.stage.addChild(progressBar);
			
			//Time interval loop, changing data every 100 ms
			Laya.timer.loop(100, this, changeValue);
		}
		
		/*** Time interval loop echo, update progress bar***/
		private function changeValue():void
		{
			//Up to 1 with 5 per cent updates per interval
			if (progressBar.value >= 1)
				progressBar.value = 0;
			progressBar.value += 0.05;
		}
		
		/*** Progress bar data change echo***/
		private function onChange(value:Number):void
		{
			trace("进度：" + Math.floor(value * 100) + "%");
		}
	}
}
```
