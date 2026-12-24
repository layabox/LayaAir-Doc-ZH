---
title: "Save and share screenshot"
description: "LayaAir 1.x documentation for Save and share screenshot."
slug: "layaair-as3/commonproblem/2d/screenshot"
draft: true
---

In the process of project development, there is often a need for screenshots, such as the content of the screenshot on the screen, sharing, and post processing.

The drawToCanvas method is provided in the Sprite class in LayaAir for screen capture. API shown in Figure 1:

![1](/zh/1.x/layaair-as3/commonproblem-2d-screenshot-1-7368352a.png)(figure 1)

From API we can see that there are two ways of using drawToCanvas in all. One kind is **Draw the picture as a picture source and draw it to other Sprites**. Another is **to get the original image data, share online, in order to achieve the screenshot effect**. Next we will use code examples to achieve these two functions.

### 1. Draw the captured images into other Sprite

On stage, two Sprite are instantiated, one is used to display the original picture, and one is used to display the captured images; the whole code is as follows:

```typescript
package
{
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.resource.HTMLCanvas;
	import laya.resource.Texture;
	import laya.webgl.WebGL;

	/**
	 *Screenshot
	 * @author mengjia
	 * 
	 */	
	public class ScreenshotMain
	{
		private var sp:Sprite;
		public function ScreenshotMain()
		{
			//Initialize Engine
			Laya.init(800,600,WebGL);
			//Example a sprite to display original images
			sp = new Sprite();
			sp.loadImage("res/a.png");
			Laya.stage.addChild(sp);
			
			//Add a click event to the line to intercept part of the original image after clicking
			Laya.stage.on(Event.CLICK,this,onClick);
		}
		
		private function onClick():void
		{
			//Defines an HTMLCanvas to receive HTMLCanvas objects returned from the screen; intercepts 100*100 parts of the original picture starting at 0, 0 coordinates
			var htmlC:HTMLCanvas = sp.drawToCanvas(100,100,0,0);
			//Get screen area texture
			var interceptT:Texture = new Texture(htmlC);
			var spDeposit:Sprite = new Sprite();
			//Draw intercepted textures
			spDeposit.graphics.drawTexture(interceptT,0,0,100,100);
			//Sets the coordinates to display the container
			spDeposit.x = 300;
			Laya.stage.addChild(spDeposit);
		}
	}
}
```

The running effect is shown as shown in Figure 2.

![2](/zh/1.x/layaair-as3/commonproblem-2d-screenshot-2-b3bd8879.gif)(figure 2)



### 2. Share screenshot data

Save the image data to the server. The whole code is as follows:

```typescript
package
{
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.resource.HTMLCanvas;
	import laya.webgl.WebGL;

	/**
	 *Screenshot
	 * @author mengjia
	 * 
	 */	
	public class ScreenshotMain
	{
		private var sp:Sprite;
		public function ScreenshotMain()
		{
			//Initialize Engine
			Laya.init(800,600,WebGL);
			//Example a sprite to display original images
			sp = new Sprite();
			sp.loadImage("res/a.png");
			Laya.stage.addChild(sp);
			
			//Add a click event to the line to intercept part of the original image after clicking
			Laya.stage.on(Event.CLICK,this,onClick);
		}
		
		private function onClick():void
		{
			//Defines an HTMLCanvas to receive HTMLCanvas objects returned from the screen; intercepts 100*100 parts of the original picture starting at 0, 0 coordinates
			var htmlC:HTMLCanvas = sp.drawToCanvas(100,100,0,0);
			//Fetch Native Canvas Objects
			var canvas:* = htmlC.getCanvas();
			//Print picture Base64 information, which can be sent to the server or saved as a picture
			trace(canvas.toDataURL("image/png"));
		}
	}
}
```

Click the stage after we can see the output of the base64 information, as shown in Figure 3 :

![3](/zh/1.x/layaair-as3/commonproblem-2d-screenshot-3-2f71b915.gif)(Picture 3)



For a screenshot under LayaNative please go to [this page](/layanative/capturescreen/)
