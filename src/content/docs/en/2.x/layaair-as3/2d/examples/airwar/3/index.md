---
title: "III. Game UI Process Control"
description: "LayaAir 2.x tutorial on III. Game UI Process Control."
slug: "layaair-as3/2d/examples/airwar/3"
draft: true
---

### Overview of game process control

In the previous section, we produced all the visual resources and generated UI display classes. At the beginning of this lesson, we enter the formal game logic code editing. On the one hand, we are familiar with the process and ideas of game development, and on the other hand, we learn the realization of LayaAir UI function.

According to the previous needs analysis, the process of Aircraft Warfare is relatively simple, the beginning of the game - the game is in progress - the role is dead - the end of the game - the beginning of the game - the game is in progress.... So in this lesson, we mainly realize the basic process of the game, but the focus is how to achieve the UI function of the game, which is also a continuation of the previous lesson.

Demonstration Address of Interface Process Effect: (with Links or Two-Dimensional Codes)



### New Game Main Class

Switch IDE to code-based mode, create a new Main class in the SRC folder. First, initialize the LayaAir engine with a resolution of 720*1280 (the same size as the page in IDE). Then load the game resources and start pages as the first step of our game.

Here I recommend using Flash Builder or Flash Develop to write code. LayaAir's support for AS3 is not perfect, and the function of code prompt is weak.

Add the following code to the Main class:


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


The LayaAir engine requires that the required resources be loaded before the program loads the UI page. In the last two lectures, we mentioned that the edited UI resources in IDE will be automatically packaged after they are released. The address of the UI resources generated is "bin/h5/res/atlas/".

After the resource loading is completed, the start page is instantiated in the completed callback function and loaded into the stage. Compile the project, and you can see that the start page is displayed.

But because the size is too large, the browser display is not complete, so we can add screen adaptation under the engine initialization method LAYA. Init() to make the game full screen, and the size is consistent with the browser size. (See API for details of screen adaptation settings)


```

	//Full Screen Disparity Scale Mode
	Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
```




### Game process control

According to the previous mind map analysis, we first write the overall process control of the game, which can make our development ideas clearer, and if it is a large project, it can also make the work division clearer. Next we will build a basic process cycle system for the game.

First, we add process page global variables, a total of four pages.

Then we use three methods as the main process of the game: game start (), game init (), game over (), responsible for the display and switching of the game process page.

In gameInit () method, because there is no role added for the time being, it is impossible to call gameOver () method with the death of the protagonist, so a time delay is added to simulate the process call.

**Note:**Because gameInit () and gameOver () methods are run repeatedly during the game (in-game-end-game-end-game-end-game....), students can find that maps, game-in-game UIs and game-end UIs are created repeatedly, which results in unnecessary memory overhead.

So we have two ways to solve it:
One is to modify the UI to a singleton mode, so that there is only one instance UI in the game.
The second is to judge whether it has been instantiated. You can use the "|=" operator, if the object has an instance, then use it directly, if not, and then instance it again.
For example: play |= new GamePlayUI (), which is equivalent to play = play | | new GamePlayUI ()

The code is as follows:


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
		/** Start page***/
		private var start:GameStartUI
		/** Map page***/
		private var map:GameBgUI
		/**The interface in the game***/
		private var play:GamePlayUI
		/** Game over page***/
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


After the above code is compiled, the basic process of the game runs.

Of course, there are many details are not perfect, such as the start page of the game loading progress update display, the page and buttons have no animation effect, these can be achieved through the page class code itself, the next lesson we will start to write page code logic.
