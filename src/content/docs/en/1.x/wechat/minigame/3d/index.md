---
title: "Shows how old projects fit with micro-message games with 3D"
description: "LayaAir 1.x documentation for Shows how old projects fit with micro-message games with 3D."
slug: "wechat/minigame/3d"
draft: true
---

After the micro-credit game was released, the LayaAir engine immediately released an appropriate version of version 1.7.14 Beta, which supports the micro-credit game, and also directly creates an 2D example item in LayaairIDE 1.7.14 Beta. Based on the development needs of some developers in 3D games and the suitability of older projects, this section will present a complete small game development process that will describe the creation of 3D examples, the proper matching of older projects, the daily development of the debugging process, the actual testing of large projects above 4M local packages, the allocation and use of remote resource catalogues, etc.

#### Read the hint:

> 1. In the official version of Hayaair IDE, 1.7.14, the creation of the 3D example of a micro-business game will be supported.
>
> Before reading this paper, please read The Creation of a Micro-Cultural Game and do not repeat the basics of the configuration environment.
>
> 3. The process of matching small games in this section also applies to the projects created and developed by the old version IDE.



### First step: create a 3D example project (old items fit to skip this step)

Opens LayaAirIDE first and enters the new project interface. Select the LayaAir 3D example item.

![Figure 1](/zh/1.x/wechat/minigame-3d-adapter-1-ae50230b.png) 

Enter the name of the item, the path, the project type selected in the AS3 language, version 1.7.14beta engine.

Click to create, i.e. complete the creation of a 3D project.

### Step 2: Fit to the micro-trust game

Create 3D example item, click**Run**(or F5) you can see a three-dimensional cube. Shows that our 3D example is functional.

![Figure 2](/zh/2.x/minigame/wechat-ts-old-adapter-2-4efe8377.png) 

Closes the running debugging window. We're in encoded mode.**Documentation**Click in the menu**New Window**(ctrl+Shift+N) and then create a new item to open the bin\h5 directory of the little game example after the micro-play item is created, copying the four files to the bin\h5 directory of the 3D example item. Copying the effects is shown in the figure below.

![Figure 3](/zh/1.x/wechat/minigame-3d-adapter-3-91716583.png) 

> Tip: Copy the mini-game adapter files. You can also copy them from resources\app\out\vs\layaEditor\laya\code\as\wxminigame\bin\h5 in the LayaAirIDE installation.



When a copy of the matching file is completed, the entry program for the small game needs to be modified.game.js.

Opens the game.js for editing, first quoting the video-adapter.js from the small game adapter library, and then introducing the entry program for the game items (this example is LayaAir3D.max.js).

The changes are as follows:

```javascript
require("weapp-adapter.js");
require("LayaAir3D.max.js");
```

Then, the game entrance program was modified to add appropriate code.

Open example entry program at src directory Layaair3D.as

Import the appropriate library first

```java
import laya.wx.mini.MiniAdpter;
```

And then, before the initialization of the engine, the initialization of the little game fits.

```javascript
//The micro-game fits.
MiniAdpter.init();
```

The effects are shown in the following graphs:

![Figure](/zh/2.x/minigame/wechat-ts-old-adapter-6-645f971f.png) 

Completes the addition of the appropriate code, clicks on the compiler or run debugging button, and completes the fit for the little game if there is no false hint.



### Step three, create a micro-game project

Opens the micromail developers tool, selects the applet items, in the interface created by the project. The project directory is set to the bin/h5 directory for the 3D example item.

![Figure 4](/zh/1.x/wechat/minigame-3d-adapter-4-11a6f4a2.png) 

The AppID column clicks on the game below the ID box if an enterprise ' s small program developer ID fills in or does not.

![Figure 5](/zh/1.x/wechat/minigame-3d-adapter-5-47d358a5.png) 

**Tips**：

> 1. If no words for the small game are seen, press the link in the previous document to rewrite the Developer tool, which must have been wrong.
>
> 2. If it is not the company ' s AppID, do not fill it out. The individual AppID does not support the development of micro-playing projects.

Once the project is created, the small game development interface is entered. By default, the emulator is open, and if you see the same effect as LayaAirIDE, you will be fine. The following graph shows. (Unless the project is wrongly configured, there will be no problem.)

![Figure](/zh/1.x/wechat/minigame-3d-adapter-7-84203133.png) 

> Tips: The top state line of the emulator is not available in the real environment, and the little game on the real machine is full screen display. So if you feel that it affects performance statistics panels, you can adjust them down in the project code.



### Step four, know the routine development and debugging process

Because when we created the micro-game, we used the post directory of the LayaAirIDE project. So, every time you compile it, the little game development tool automatically refreshs it.

If we turn this three-dimensional cube around and change the entry to the sample item, Laya Air3D.as.

Add the code after the last paragraph

```javascript
//Rotate orientation and angle settings
var vect:Vector3 = new Vector3(1,1,0);
//Rotate every 10 milliseconds.
Laya.timer.loop(10,null,function():void{
	box.transform.rotate(vect,true,false)
})
```

Then, at the middle point of LayaAirIDE, we compile and turn on the micro-developer tool, and we can see the turning cube, as shown in the following graph:

![Figure](/zh/1.x/wechat/minigame-3d-adapter-8-4be52e16.gif) 

In this case, we order preview buttons, which, by micro-mail scans, can be used directly to experience and test the actual machine in the micro-mail.

However, when our items exceed 4M, a further preview would suggest that "the ceiling is 4096kb, please delete the document and try again" as shown in the figure below:

![Figure](/zh/1.x/wechat/minigame-3d-adapter-9-273e050a.png) 

The question is, how do you actually experience and test a big game over 4M?

First of all, we want to separate the game items from the dynamic loads on the cloud server that are to be placed in the 4M package.





A suitable version of the micro-width game:
