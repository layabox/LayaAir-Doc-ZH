---
title: "Clip Attribute Details"
description: "LayaAir 2.x tutorial on Clip Attribute Details."
slug: "layaair-js/ide/component-detailed/clip"
draft: true
---

## 1. Creating Clip Components through LayaAirIDE

### 1.1 Create Clip
Clip components can be used to display bitmap slice animation. Clip can divide a picture by the number of clipX, clipY, clipWidth and clipH8, from left to right, from top to bottom, and combine the segmentation into a slice animation.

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
| -------------------------------------------------------------------------------------------------------------------------------------------|
| The autoPlay | Boolean value indicates whether the current slice animation is automatically played. A kind of
| ClipWidth | The width of each slice when the image resource is segmented horizontally. A kind of
| clipH8 | Vertical segmentation of image resources, the height of each slice. A kind of
| ClipX | Number of equal-width cuts for horizontal segmentation of image resources. A kind of
| ClipY | The number of equal-cut portions in vertical segmentation of image resources. A kind of
| Index | Slice animation currently displays animation frame index. A kind of
| Interval | Slice animation playback interval. A kind of
| sizeGrid | Effective grid data for image resources (nine-grid data). A kind of
| Skin | tab button image resource. A kind of



## 2. Creating Clip Components through Code

When we write code, we inevitably control UI through code and create it.`UI_Clip`Class, which sets Clip-related properties through code.

**Run the example effect:**

![1](/zh/3.0/ide/uieditor-uicomponent-clip-2-1.gif)<br/>

(Figure 5) Create counters by code

![1](/zh/3.0/ide/uieditor-uicomponent-clip-2-2.png)<br/>
(Fig. 6)

Clip's other attributes can also be set by code. The above example demonstrates how to get clip. clipX slices updated every second through a timer and realize the function of a timer by updating numbers every second. Interested readers can set Clip by code themselves and create Clip that meets the needs of their projects.

**Sample code:**


```typescript

(function()
{
	var Stage   = Laya.Stage;
	var Button  = Laya.Button;
	var Clip    = Laya.Clip;
	var Image   = Laya.Image;
	var Handler = Laya.Handler;
	var WebGL   = Laya.WebGL;

	var buttonSkin = "res/ui/button-7.png";
	var clipSkin = "res/ui/num0-9.png";
	var bgSkin = "res/ui/coutDown.png";

	var counter, currFrame, controller;

	(function()
	{
		// Switch to Canvas automatically when WebGL is not supported
		Laya.init(800, 600, WebGL);

		Laya.stage.alignV = Stage.ALIGN_MIDDLE;
		Laya.stage.alignH = Stage.ALIGN_CENTER;

		Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
		Laya.stage.bgColor = "#232628";
		//Preload Resources
		Laya.loader.load([buttonSkin, clipSkin, bgSkin], laya.utils.Handler.create(this, onSkinLoaded));
	})();

	function onSkinLoaded()
	{
		showBg();
		createTimerAnimation();
		showTotalSeconds();
		createController();
	}

	function showBg()
	{
		var bg = new Image(bgSkin);
		bg.size(224, 302);
		bg.pos(Laya.stage.width - bg.width >> 1, Laya.stage.height - bg.height >> 1);
		Laya.stage.addChild(bg);
	}

	function createTimerAnimation()
	{
		counter = new Clip(clipSkin, 10, 1);
		counter.autoPlay = true;
		counter.interval = 1000;

		counter.x = (Laya.stage.width - counter.width) / 2 - 35;
		counter.y = (Laya.stage.height - counter.height) / 2 - 40;

		Laya.stage.addChild(counter);
	}

	function showTotalSeconds()
	{
		var clip = new Clip(clipSkin, 10, 1);
		clip.index = clip.clipX - 1;
		clip.pos(counter.x + 60, counter.y);
		Laya.stage.addChild(clip);
	}

	function createController()
	{
		controller = new Button(buttonSkin, "暂停");
		controller.labelBold = true;
		controller.labelColors = "#FFFFFF,#FFFFFF,#FFFFFF,#FFFFFF";
		controller.size(84, 30);

		controller.on('click', this, onClipSwitchState);

		controller.x = (Laya.stage.width - controller.width) / 2;
		controller.y = (Laya.stage.height - controller.height) / 2 + 110;
		Laya.stage.addChild(controller);
	}

	function onClipSwitchState()
	{
		if (counter.isPlaying)
		{
			counter.stop();
			currFrame = counter.index;
			controller.label = "播放";
		}
		else
		{
			counter.play();
			counter.index = currFrame;
			controller.label = "暂停";
		}
	}
})();
```
