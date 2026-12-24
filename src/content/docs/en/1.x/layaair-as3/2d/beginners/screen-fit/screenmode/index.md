---
title: "Screen orientation: settings for automatic screens and autoscreens"
description: "LayaAir 1.x documentation for Screen orientation: settings for automatic screens and autoscreens."
slug: "layaair-as3/2d/beginners/screen-fit/screenmode"
draft: true
---

> author:charley
>

### 1. Overview of API set on screen orientation

Open the engine API document, search for lata.display.Stage, find[ScreenMode Properties](/docs/en/1.x/api/Stage.html). As shown in figure 1.![Figure 1](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-1-1-ed873db7.png) 

(Figure 1)

#### #1.1 Default noone or non-screenMode properties

The horizontal direction of the game does not produce a change in the horizontal direction of the game that follows the screen, regardless of the direction of the screen, when the default value is noone or when the screenMode properties are not set.

For example, the effects of figures 2-1 and 2-2:

![Figure 2-1](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-2-2-b995ec76.png) 

(Figure 2-1) The effect of screenMode is not set when the mobile phone is mounted

![Figure 2-2](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-2-1-a5a5d290.png) 

(Figure 2-2) The effect of screenMode was not set when mobile screens were available

#### #1.2 ScreenMode properties are autoscreened when horizontal

```java
//Auto-screen, the horizontal direction of the game remains vertical with the short edge of the browser screen
Laya.stage.screenMode = "horizontal";
```

The horizontal direction of the game is always vertical with the shortest edge of the screen, regardless of how the screen direction rotates, when the value of the screenMode properties is set to horizontal. As shown in figures 3-1 and 3-2.

![Figure 3-1](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-3-2-c9928afe.png) 

(Figure 3-1) The effect of screenMode properties as horizontal when mobile phones are mounted

![Figure 3-2](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-3-1-d5fcb862.png) 

(Figure 3-2) The effect of screenMode properties as horizontal when mobile phone screens



#### #1.3 Screen Mode properties are autoscreened when vertical

```java
//Auto-verten screen, the horizontal direction of the game always remains vertical with the long side of the browser screen
Laya.stage.screenMode = "vertical";
```

If the screenMode attribute is set to vertical, the horizontal direction of the game remains vertical with the longer edge of the screen, regardless of how the screen direction is rotated. As shown in figures 4-1 and 4-2.

![img](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-4-1-b0455f12.png) 

(Figures 4-1) Effect of screenMode properties as vertical when mobile phones are installed

![img](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-4-2-d4082b85.png)  

(Figures 4-2) Effect of vertical as the screenMode attribute when mobile phone screens



## 2. Example source for automatic screens and screens

This section directly posts the example source code, and the developers can experience locally the difference by changing the Laya.staage.screenMode attribute value.

> For newcomers, simply copy the source code without the need to focus on the code that has nothing to do with ScreenMode. The focus is on the difference between the values of the screenMode properties.`项目根目录/bin/h5/res`Under the directory, care is taken to ensure that resource paths and resource names are correct.

#### ScreenMode.as example code is as follows: 

```javascript
package
{
	import laya.display.Stage;
	import laya.ui.Image;
	import laya.ui.Label;
	import laya.webgl.WebGL;

	public class screenMode
	{
		public function screenMode()
		{
			Laya.init(0, 0, WebGL);
			Laya.stage.scaleMode = "full";
			Laya.stage.bgColor = "#232628";
		
			//Auto-screen, the horizontal direction of the game remains vertical with the short edge of the browser screen
			Laya.stage.screenMode = "horizontal";
			//Auto-verten screen, the horizontal direction of the game always remains vertical with the long side of the browser screen
			//Laya.stage.screenMode = "vertical";
			
			showScreen();
		}
		
		private function showScreen():void
		{
			//Image
			var img:Image = new Image();
			img.centerX = 0;
			img.centerY = -70;
			img.skin = "res/monkey2.png";
			Laya.stage.addChild(img);
		
			//Text
			var text:Label = new Label();
			text.text = "游戏的水平方向";
			text.color = "gray";
			text.fontSize = 100;
			text.centerX = 0;
			text.centerY = 50;
			Laya.stage.addChild(text);
		}
	}
}
```



#### About constant:

If the developers fail to remember the properties of the screenMode, the tool ' s codetips can be obtained by constant means.

The screen constant value is shown in figure 5:

![Figure 5](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-5-b2a89349.png) 

(Figure 5) 

Example:

```java
//Auto-screen, the horizontal direction of the game remains vertical with the short edge of the browser screen
Laya.stage.screenMode = Stage.SCREEN_HORIZONTAL;
//Auto-verten screen, the horizontal direction of the game always remains vertical with the long side of the browser screen
//Laya.stage.screenMode = Stage.SCREEN_VERTICAL;
```



Picture resources used in the example:

![monekey2](/zh/2.x/layaair-ts/2d-beginners-screen-fit-screenmode-monkey2-09e0420f.png) 

monkey2.png
