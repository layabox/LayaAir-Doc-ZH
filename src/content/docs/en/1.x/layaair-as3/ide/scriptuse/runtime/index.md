---
title: "Implement runTime"
description: "LayaAir 1.x documentation for Implement runTime."
slug: "layaair-as3/ide/scriptuse/runtime"
draft: true
---

In LayaAirIDE, all components of the resource panel have the attributes of runtime. Runtime is the logical class of the component runtime. The same components can use the same runtime class to achieve the same functions, for example, different pages need the same components to achieve the same function. **what we need to pay attention to is the runtime logic class of components. If we do not inherit the components themselves and inherit objects without the attributes of the component, this property will fail. **

**This article will implement the same function for the Image component in two different pages with the same runtime logic class, as shown in the dynamic figure 0.**

![0](/zh/2.x/layaair-ts/ide-scriptuse-runtime-0-b1fed31f.gif)(figure 0)

### 1. Set the runtime class for the components in the page

Create two UI pages in the page management directory, called MonkeyPage and BGPage. Each of the two UI pages is dragged into a Image component, and the runtime property is set to game.ImageRunTime. As shown in Figure 1, figure 2:

![1](/zh/1.x/layaair-as3/ide-scriptuse-runtime-1-e17eae66.png)(Figure 1)

![2](/zh/1.x/layaair-as3/ide-scriptuse-runtime-2-2aba8e0e.png)(Figure 2)

Save the export UI after the setup is complete, and start writing the code.



### 2. code process

After opening BGPageUI and MonkeyPageUI class in FlashBuilder, you will find that there is a report error in it, as shown in the following figure (here we open BGPageUI class, MonkeyPageUI is similar to BGPageUI class):

![3](/zh/1.x/layaair-as3/ide-scriptuse-runtime-3-2e200b7e.png)(figure 3)

Do not worry about this error, because the project ImageRunTime logical class needs to create their own, there is not created, there is no game package, so the editor can not find, resulting in an error.

Next we create a game package in the src directory and create an ImageRunTime class in the game package. After creating we will find BGPageUI and MonkeyPageUI class error disappeared, as shown in Figure 4:

![4](/zh/1.x/layaair-as3/ide-scriptuse-runtime-4-29c7882c.png)(figure 4)

Then write the effect we want to achieve in the ImageRunTime class, such as implementing a click zoom (something like a button) with the following code:

```typescript
package game
{
	import laya.events.Event;
	import laya.ui.Image;
	import laya.utils.Tween;
	/**
	 *ImageRunTime Logical Class
	 * @author mengjia
	 * 
	 */
	public class ImageRunTime extends Image
	{
		//Scale time 100 ms
		public var scaleTime:int = 100;
		public function ImageRunTime()
		{
			//Set the central point of the component
			this.anchorX = this.anchorY = 0.5;
			//Adds the mouse to the event listening. Zooms in on time.
			this.on(Event.MOUSE_DOWN,this,scaleSmal);
			//Adds the mouse to lift the event listening. Resume the button when you lift.
			this.on(Event.MOUSE_UP,this, scaleBig);
			//Adds the mouse to leave the event bug. Return the button when you leave.
			this.on(Event.MOUSE_OUT,this, scaleBig);
		}
		private function scaleBig():void
		{
			//The slow-down effect of the Greater Recovery
			Tween.to(this, {scaleX:1,scaleY:1},scaleTime);
		}
		private function scaleSmal():void
		{
			//Slow effect to decrease to 0.8
			Tween.to(this,{scaleX:0.8,scaleY:0.8},scaleTime);
		}
	}
}
```

The two UI interfaces are instantiated in the main run class, as shown in the code as follows:

```typescript
package {
	import laya.utils.Handler;
	import ui.BGPageUI;
	import ui.MonkeyPageUI;

	public class LayaSample {
		
		public function LayaSample() {
			//Initialize Engine
			Laya.init(800, 700);
			//Preload Resources
			Laya.loader.load("res/atlas/test.atlas",Handler.create(this,onLoaded));
		}		
		
		private function onLoaded():void
		{
			//Example BGPageUI page
			var bgPage:BGPageUI = new BGPageUI();
			//Set here a background color to see clearly where this page is located
			bgPage.graphics.drawRect(0,0,300,300,"#ffcccc");
			//Add to Stage
			Laya.stage.addChild(bgPage);
			
			//Example MonkeyPageUI page
			var monkeyPage:MonkeyPageUI = new MonkeyPageUI();
			//Set here a background color to see clearly where this page is located
			monkeyPage.graphics.drawRect(0,0,300,300,"#ffcccc");
			//Add to Stage
			Laya.stage.addChild(monkeyPage);
			//Set the coordinates of the second page
			monkeyPage.x = 350;
		}
	}
}
```

Final run effect shown in Figure 0



### 3. Whether object inherited by the runtime logic class is not its own component

In the code above, we demonstrate the effect of inheriting from the Image itself, what happens if we inherit a Button component class? Let's take a look at it. The code and the effect are as follows:

```typescript
package game
{
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.maths.Rectangle;
	import laya.ui.Button;
	import laya.ui.Image;
	import laya.utils.Tween;

	/**
	 *ImageRunTime Logical Class
	 * @author mengjia
	 * 
	 */
	public class ImageRunTime extends Button
	{
		//Scale time 100 ms
		public var scaleTime:int = 100;
		public function ImageRunTime()
		{
			//Set the central point of the component
			this.anchorX = this.anchorY = 0.5;
			......
		}
		......
	}
}
```

![5](/zh/2.x/layaair-ts/ide-scriptuse-runtime-5-ab694d84.gif)(figure 5)

At this point we will find the UI page resources display weird, this is because the button skin is three state  by default, when the Image runtime logic class inherits from the Button component, it is no longer an Image component, but a  Button component.
