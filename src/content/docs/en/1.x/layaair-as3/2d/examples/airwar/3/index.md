---
title: "Game UI control"
description: "LayaAir 1.x documentation for Game UI control."
slug: "layaair-as3/2d/examples/airwar/3"
draft: true
---

### Game Process Control Overview

	In the previous section, we made all the visualizations and generated UI's display classes. At the beginning of this lesson, we entered the formal game logic code editing. On the one hand, we were familiar with the game development process and train of thought. On the one hand, we learned the realization of LayaAir UI function.

       According to the previous needs analysis,  the process of  《Aircraft war》 is relatively simple. The game starts -- the game is going on -- the character death -- the end of the game -- the restart. .. So in this lesson, we mainly implement the basic process of the game, but the focus is on how to implement the game UI function, which is also a continuation of the last lesson.

Interface process effects demo address: (plus links or two-dimensional code)



### New game main class

Switch IDE to code base mode, create a Main class in the src folder, first initialize the LayaAir engine, a resolution of 720 * 1280(the page size in IDE is the same) and then the game resources and the start page are loaded to be the first step of our game.

Here, I recommend using Flash Builder or FlashDevelop to write code, LayaAir's support for AS3 is not perfect, and the function of code prompt is relatively weak.

Add the following code in the Main class:

```
package {
	import laya.net.Loader;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	import view.TestView;
	//Game main class, game entrance
	public class Main 
	{
		public function Main()
		{
			//Initialize engine, suggest adding WebGL mode
			Laya.init(720, 1280,WebGL);

			//Loading of game page resources (if interface resources are too large [more than 50 k], it is recommended to start creating separate folders for pages)
			Laya.loader.load("res/atlas/gameUI.atlas",Handler.create(this,this.gameStart))
		}
		/**
		 资源加载完成后，实例并加载游戏开始界面
		 */
		private function gameStart():void
		{
            //Example Start Page
			var start:GameStartUI=new GameStartUI();
			//Loading of the start page to stage
			Laya.stage.addChild(start)
		}
	}
}
```

The LayaAir engine requires that the program should be loaded before loading the UI page before the program is loaded. In the last two lessons, we said that the editor's interface resources in IDE will be packaged automatically after the publication of the interface resources, and the UI resource is generated under the "bin/h5/res/atlas/" directory.

 After the resource load is complete, instantiate the start page in the completed callback function and load it into the Stage. Compile the project, you can see the start page has been displayed.

However, due to the size is too large, the browser is not displayed, so we can add a screen adaptation below the engine initialization method Laya.init (), so that the game full screen, size and browser size consistent. (Detailed screen adaptation settings check API)

```
	//Full Screen Disparity Scale Mode
	Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
```



### Game process control

According to the previous mind map analysis, we first write the whole process control of the game, which can make our development ideas clearer. If it's a large project, it can also make the division of work more clear. Here we build a basic flow cycle system for the game.

First, we add the process page global variable, a total of four pages.

Then we use the three way as the main process of the game: the game starts gameStart (), the game gameInit (), the game ends gameOver (), is responsible for the game process page display and the handover.

In the gameInit () method, because the temporary role is not added, the gameOver () method cannot be invoked by the death of the leading actor, so a time delay is added to simulate the process call.

**Note：** Because the gameInit () and gameOver () methods are repeatedly executed during the game (in game - end of game - in game - end of game .....), students can find that the map, in-game UI, and game over UI It will be repeatedly created, resulting in unnecessary memory overhead.

So we have two ways to solve it:
One is to modify the UI into a single example, so that only one instance, UI, is present in the game.
The two is whether it is instantiated when it is instantiated. You can use “||=”operator, if the object has an example, then used directly, then no instance out.
For example: play||=new GamePlayUI(), which is equivalent to play=play||new GamePlayUI()

The whole code is as follows：

```
package {
	
	import laya.display.Stage;
	import laya.events.Event;
	import laya.net.Loader;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	import ui.GameBgUI;
	import ui.GameOverUI;
	import ui.GamePlayUI;
	import ui.GameStartUI;
	
	public class Main
	{
		/**开始页面***/
		private var start:GameStartUI
		/**地图页面***/
		private var map:GameBgUI
		/**游戏中界面***/
		private var play:GamePlayUI
		/**游戏结束页面***/
		private var over:GameOverUI
		
		public function Main()
		{
			//Initialize engine, suggest adding WebGL mode
			Laya.init(720, 1280,WebGL);
			//Full Screen Disparity Scale Mode
			Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
			
			//Loading of game page resources (if there are too many interface resources [attachment over 50k], it is recommended to start creating separate folders for wrapping and loading)
			Laya.loader.load("res/atlas/gameUI.atlas",Handler.create(this,this.gameStart))
		}
		
		/**
		 资源加载完成后，加载游戏开始界面
		 */
		private function gameStart():void
		{
			//Example Start Page
			start=new GameStartUI();
			//Listen to start game start button events and click into the game (definition of variables set in IDE)
			start.btn_start.on(Event.MOUSE_UP,this,gameInit)
			//Loading of the start page to stage
			Laya.stage.addChild(start);
		}
		
		/**
		 游戏中，游戏初始化，地图、游戏中UI
		 */
		private function gameInit():void
		{
			//Example map background page (no renew if exemplify)
			map||=new GameBgUI();
			//Load to stage.
			Laya.stage.addChild(map);
			
			//UI page in the expository game (no renew if executable)
			play||=new GamePlayUI();
			//Load to stage.
			Laya.stage.addChild(play);
			
			//The simulation game is over. Three seconds delay...
			Laya.timer.once(3000,this,gameOver)
		}
		
		/**
		 游戏结束
		 */
		private function gameOver():void
		{
			//Remove Map Background
			map.removeSelf();
			//Remove UI from game
			play.removeSelf();
			
			//End of expository game page (no renew if executable)
			over||=new GameOverUI();
			//Game Score Display
			over.txt_score.text=score.toString();
			//Restart game button listening, click into the game (definition of variables set in IDE)
			over.btn_restart.on(Event.MOUSE_UP,this,gameInit);
			//Load to stage.
			Laya.stage.addChild(over)
		}
	}
}
```

After the code is compiled, the basic process of the game is all run through.

Of course, there are a lot of details is not perfect, such as the beginning of the page loading progress game updates page button and no animation, which can be realized by the page class code, written in the next lesson we'll begin to enter the page code logic.
