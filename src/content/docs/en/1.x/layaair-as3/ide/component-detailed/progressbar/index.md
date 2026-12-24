---
title: "ProgressBar"
description: "LayaAir 1.x documentation for ProgressBar."
slug: "layaair-as3/ide/component-detailed/progressbar"
draft: true
---

## 1. Create ProgressBar components through LayaAirIDE

### 1.1 Creating ProgressBar

        ProgressBar is often used to display the progress of an operation in a game, such as the progress of loading resources, the role experience, or the progress of blood volume.
        Click on the ProgressBar component in the resource panel, drag and drop to the page edit area, and then add the ProgressBar component to the page.
        ProgressBar Script interface reference [ProgressBar API](/docs/en/1.x/api/ProgressBar.html)。

        ProgressBar an example of resource for components:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-progressbar-1-f8a92c62.png)<br/>
    （Picture 1）

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-progressbar-2-3d12c694.png)<br/>
    （Picture 2）

        After setting the value of the ProgressBar component's property value is 0.3, the display effect is as follows:

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-progressbar-3-31cfb725.png)<br/>
    （Picture 3）

  

### 1.2 ProgressBar Common attributes of components

        ![Photo 0png](/zh/1.x/layaair-as3/ide-component-detailed-progressbar-4-1138632a.png)<br/>
    （Picture 4）

 

| **Attribute**   | **Functional description**           |
| -------- | ------------------ |
| sizeGrid | The image resource of the progress bar effectively scales the grid data. |
| Skin     | Image resources of progress bar.          |
| value    | The progress bar's progress value is between 0 and 1     |

 

## 2. Create ProgressBar through code

	When we write code, we can't control UI by code, create UI_ProgressBar class, import `laya.ui.ProgressBar` package in code, and set ProgressBar related attributes by code.

**Run example effect:**
	![5](/zh/2.x/layaair-ts/ide-component-detailed-progressbar-1-bf7b5a60.gif)<br/>
	(Figure 5) creating ProgressBar through code

	Other attributes of ProgressBar can also be set up by code. The examples above show how to create ProgressBar of different skins (styles) by code, and interested readers can set up ProgressBar by themselves to create a schedule that suits their own needs.

**Sample code ：**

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
		
		/***加载资源完成***/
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
		
		/***时间间隔循环回调，更新进度条***/
		private function changeValue():void
		{
			//Up to 1 with 5 per cent updates per interval
			if (progressBar.value >= 1)
				progressBar.value = 0;
			progressBar.value += 0.05;
		}
		
		/***进度条数据改变回调***/
		private function onChange(value:Number):void
		{
			trace("进度：" + Math.floor(value * 100) + "%");
		}
	}
}
```
