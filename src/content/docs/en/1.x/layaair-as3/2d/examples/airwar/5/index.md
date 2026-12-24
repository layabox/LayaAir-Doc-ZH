---
title: "Game characters and control"
description: "LayaAir 1.x documentation for Game characters and control."
slug: "layaair-as3/2d/examples/airwar/5"
draft: true
---

### Game character overview

	In the last few lessons, we created UI with IDE and implemented the process management of the game and the logic function of the UI. But the most important role has not been added, according to the mind map analysis, the game role is the real core logic of the game (Figure 1). In this lesson, we will realize part of the function of the main character of the game, so that the protagonist can be manipulated.

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-5-1-07fc058f.png)<br />（Picture 1）

The production of this lesson ideas:

1. establish basic role classes, which can be classified by initialization methods, and different animations can be played according to the type of role.
2. In the main class, the protagonist is instantiated and the protagonist's control method is realized so that the protagonist can move. 
3. The leading role update method, and the border check, so that the protagonist can not move the screen outside the painting.




### The establishment of the basic role class of the game

In the SRC directory, a new role class Role.as is built, and the display class Sprite (laya.display.Sprite) is inherited.

The main logic in the role class is that:

1. The basic attributes of the role: the role type type, the blood volume HP, the speed speed.

2. The role animation object roleAni:Animation is used to play the role animations of IDE editors.
 Note: the load role atlas resources have been completed in the start page logic, so only the IDE edit animation resource gameRole.ani is loaded.

3. The role initializes the public method init (), initializes the type, blood volume, and speed of the role, and classifications of the roles.

4. Role animation playback method playAction (action:String), which can switch role type and animation state.

 The specific code is as follows ：


```
package
{
	import laya.display.Animation;
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.maths.Rectangle;
	
	/**
	 * @author CHENZHENG
	 * Roles, planes, enemies, bullets, props.
	 */	
	public class Role extends Sprite
	{
		/***角色的类型   “hero”:玩家飞机，“enemy”：敌人飞机、“bulle”：子弹、"ufo":道具****/
		public var type:String;
		/***角色的血量***/
		public var hp:Number=0; 
		/***角色的速度***/
		private var speed:Number=0;		
		
		/***角色的动画***/
		private var roleAni:Animation;
		/***当前动画动作***/
		private var action:String;
		
		public function Role()
		{
			//Example Animation
			roleAni=new Animation();
			//Load animated files edited by IDE
			roleAni.loadAnimation("GameRole.ani");
		}
		
		/**
		 * Role Initialization
		 * @param type type: hero: Player Aircraft, Eenemy 1-3: Enemy Aircraft, "bulle 1-2": Bullets, "ufo1-2": props
		 * @param hp blood count
		 * @param spoke speed
		 */		
		public function init(type:String,hp:Number,speed:Number):void
		{
			//Initialise role attributes
			this.type=type;
			this.hp=hp;
			this.speed=speed;
			//Load Animated Objects
			this.addChild(roleAni)
			//Play default flight drawings
			playAction("fly");
		}
		
		/**
		 * Play Animation
		 * @param action animation status: "fly", "hit", "die"
		 */	
		public function playAction(action:String):void
		{
			this.action=action;
			//Play role animated, name = role type_immolation state, e.g.: hero_fly
			roleAni.play(0,true,this.type+"_"+action);
		} 
		
}
```


When we have set up the role class, we can create the main character plane in the main class. We need to add the following logic to the main class：

1. New role layer container roleLayer is added, and all roles are loaded into it to facilitate the later implementation of role management, such as role collision logic. Of course, at the end of the game, the role layer needs to be emptied in the gameOver () method to prepare for the next game.

2.Create the protagonist global variable hero, and instantiate the protagonist in the game gameInit () method, and display it in the role layer.

3.In the game harness method gameOver (), remove the role layer. When re instantiated, all the roles will be removed to prepare for the next game.

The code reference is as follows:

```
		......
		/**角色层容器***/
		private var roleLayer:Sprite;
		/**玩家主角***/
		private var hero:Role;
		......

		/**
		 游戏中，游戏初始化
		 */
		private function gameInit():void
		{
			......
			//Example role layer and load to stage (no renew if executable)
			roleLayer||=new Sprite();
			Laya.stage.addChild(roleLayer)
				
			//UI page in the expository game (no renew if executable)
			play||=new GamePlay();			
			//Load to stage.
			Laya.stage.addChild(play);
						
			//Example lead (if exemplified, no renew)
			hero||=new Role()
			//Initialization of role type, blood count, note: speeds speak 0, because the main character changes position by manipulation
			hero.init("hero",10,0);
			//Subject Position Changes
			hero.pos(360,800);
			//Organisation
			roleLayer.addChild(hero);
			......
		}
		
        /**
		 游戏结束
		 */
		private function gameOver():void
		{
			......
			//Empty character layer objects
			roleLayer.removeChildren(0,roleLayer.numChildren-1);
			//Remove Role Layer
			roleLayer.removeSelf();
			......
		}
		
```



After completing the logical code, we found that the protagonist plane had been loaded on the screen and played the flight animation.



### Control of the main character of the game

In the previous《aircraft war》 game course, the finger slid, the protagonist automatically aligned the finger to follow the movement. There is an obvious inadequacy in this operation. If the player has a larger finger, the plane is blocked and is not conducive to observation. When I touch other position left fingers, the plane will teleport past, which doesn't make sense.

Therefore, I in this lesson, we will put the control input into modified finger movement and aircraft does not teleport to the fingers, but according to the direction and speed of movement of its coordinates change.

Note: LayaAir engine is independent of touch event (TouchEvent) in Flash. We can identify mouse touch operation directly by mouse event listener (MouseEvent). It also includes multitouch properties.

Because of no role death, we modified the main class gameInit () method, the analog delay 3 second game, to a delay of 30 seconds in order to lengthen the control time.

```
		//The simulation game is over. 30 seconds.
		Laya.timer.once(30000,this,gameOver);
```

The other code logic is as follows:

1. Adding two attributes, moveX, moveY, is used to record the touch position of the last frame after each finger movement.

2. In the gameInit () method, it increases the stage mouse press, the mouse movement, and the mouse to lift the monitor. And monitor the mouse movement at the time of press and remove the mobile monitor when it is lifted. Of course, at the end of the game, all the stage monitor needs to be removed.

3. The position of the main character is updated in the mouse movement method onMouseMove (), and the position of the move is subtracted from the previous touch position for the current touch position.

4. Add the update method update () in the role, which temporarily only adds the lead boundary check to make it impossible to move to the outside of the screen. Later, there are other logic to join, such as the role of blood test, enemy machine beyond the border treatment, and so on.

reference code is modified in Main:

```
		......
        /**鼠标上一帧x座标** */		
		private var moveX:Number;
		/**鼠标上一帧y座标** */	
		private var moveY:Number;
		
		......
		/**
		 游戏中，游戏初始化
		 */
		private function gameInit():void
		{
			......
			//Organisation
			roleLayer.addChild(hero);
			
			//Mouse on listener
			Laya.stage.on(Event.MOUSE_DOWN,this,onMouseDown);
			//Mouse lifts the listening
			Laya.stage.on(Event.MOUSE_UP,this,onMouseUp);
			......			
		}
		
		/**
		 按下后开始触发移动
		 */	
		private function onMouseDown():void
		{
			//Mouse on position below to calculate the amount of movement of fingers
			moveX=Laya.stage.mouseX;
			moveY=Laya.stage.mouseY;
			//Start moving the bug.
			Laya.stage.on(Event.MOUSE_MOVE,this,onMouseMove);
		}
		
		/**
		 主角跟随鼠标移动
		 */	
		private function onMouseMove():void
		{
			//Calculate role moves (position of previous frame - currently moved)
			var xx:Number=moveX-Laya.stage.mouseX;
			var yy:Number=moveY-Laya.stage.mouseY;
			//Update Move Location
			hero.x-=xx;
			hero.y-=yy;
			//Update the coordinates of the previous frame
			moveX=Laya.stage.mouseX;
			moveY=Laya.stage.mouseY;
		}
		/**
		 鼠标抬起、关闭移动监听
		 */		
		private function onMouseUp():void
		{
			Laya.stage.off(Event.MOUSE_MOVE,this,onMouseMove) ;
		}
		
		/**
		 游戏结束
		 */
		private function gameOver():void
		{
			//Remove all stage events, mouse manipulation
			Laya.stage.offAll();
			......
		}
```



### Lead boundary check updated

When it was compiled and run, it was found that when the finger was moving on the screen, the plane moved, and it wouldn't run down to the finger. But the new problem appears, because the main character plane does not synchronize to the finger, so when it moves too much, the plane will fly out of the screen.

Add the border check function in the role, add the update () method, the specific code is as follows:

```
		......
		
		/**
		 * Role update, border check
		 */		
		public function update():void
		{
        	//Lead border check.
			if(this.type=="hero")
			{
				//We need to subtract half the wide or high role, because when IDEs make animations, we place the center of the role as the original for the character.
				//It's a matter of whether you're out of control.
				if(this.x<roleAni.width/2)
				{
					this.x=roleAni.width/2;
				}
				else if(this.x>720-roleAni.width/2)
				{
					this.x=720-roleAni.width/2;
				}
				//To judge whether to go up or down.
				if(this.y<roleAni.height/2)
				{
					this.y=roleAni.height/2;
				}
				else if(this.y>1280-roleAni.height/2)
				{
					this.y=1280-roleAni.height/2;
				}
			}
		}
		......
```



After adding the update method in the role, the leading role update () method is called in the main class Main main loop loop (), and  to determine whether each frame is out of bounds.

```
		......
		/**
		 游戏主循环
		 */
		private function loop():void
		{
			//Map Scroll Update
			map.updateMap()
			//This game data update.
			play.update(hp,level,score)
				
			//Call lead update, border check, etc.
			hero.update();
		}

		......
```



Here, after the compilation runs, do we need the effect? The discovery of a careful student is still not reached. When the role is moved to the boundary, the part outside the center of the animation is still beyond the screen. So what is the reason for this? We clearly subtract half the width or height of the role animation while checking the border, but it doesn't work.

Add a trace to the border inspection office ("Role width high："+roleAni.width,roleAni.height)Code, after running, press the F12 shortcut to open the debug mode, and we can see that the console output is “role Width and height ：0 0”（Picture 2）。

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-5-2-6afe59d4.png)<br />（Picture 2）

Even if the 7000 frame is 0,0, then what's the reason?

This is because after the animation is loaded, only a real animation is completed, and then the width and height of the animation can be obtained by obtaining the rectangular boundary of the animated object. The way we deal with it is: in the role class initialization init () method, add the role of  “animated play to finish” listening events, and set up callback method to get wide height. The code reference is as follows:

```
			......
			
			//Load Animated Objects
			this.addChild(roleAni)
						
			//Listen to animated playout finish event
			roleAni.on(Event.COMPLETE,this,onComplete)
			//Play default flight drawings
			playAction("fly");

		}
		
		/***动画完成后回调方法***/
		private function onComplete():void
		{
			//If the role isn't wide enough, get the role wide.
			if(roleAni.width==0)
			{
				//Get Animated Rectangle Boundary
				var bounds:Rectangle=roleAni.getBounds();
				//Role Wideness
				roleAni.size(bounds.width,bounds.height)
			}
		}
		
		......	
```

Add the above code to compile and run, the game protagonist gets the perfect control, no longer beyond the border!

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-5-3-f224cade.png)<br />（Picture 1）



The revised code in this lesson is as follows：

### Main.as all the main code

```
package {
	
	import laya.display.Sprite;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.net.Loader;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	
	public class Main
	{
		/**开始页面***/
		private var start:GameStart
		/**地图页面***/
		private var map:GameMap
		/**游戏中界面***/
		private var play:GamePlay
		/**游戏结束页面***/
		private var over:GameOver
		
		/**主角血量***/
		private var hp:int=10;
		/**游戏关卡数***/
		private var level:int=1;
		/**玩家得分***/
		private var score:int=0;
		
		/**角色层容器***/
		private var roleLayer:Sprite;
		/**玩家主角***/
		private var hero:Role;
		
		
		/**鼠标上一帧x座标** */		
		private var moveX:Number;
		/**鼠标上一帧y座标** */	
		private var moveY:Number;
		
		public function Main()
		{
			//Initialize engine, suggest adding WebGL mode
			Laya.init(720, 1280,WebGL);
			//Full Screen Disparity Scale Mode
			Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
			//Loading of game page resources (if interface resources are too large [more than 50 k], it is recommended to start creating separate folders for pages)
			Laya.loader.load("res/atlas/gameUI.atlas",Handler.create(this,this.gameStart));
				
		}
		
		/**
		 资源加载完成后，加载游戏开始界面
		 */
		private function gameStart():void
		{
			//Example Start Page
			start=new GameStart();
			//Opens by pop-up, with a buffer effect. The IDE page is only available for Dialog
			start.popup();
			//Listen to start game start button event and click into game
			start.btn_start.on(Event.MOUSE_UP,this,gameInit);
		}
		
		/**
		 游戏中，游戏初始化
		 */
		private function gameInit():void
		{
			//Slow Animation closes. The IDE page is only available if Dialog is available
			start.close();
			
			//Example map background page (no renew if exemplify)
			map||=new GameMap();
			//Load to stage.
			Laya.stage.addChild(map);
			
			//Example role layer and load to stage (no renew if executable)
			roleLayer||=new Sprite();
			Laya.stage.addChild(roleLayer);
				
			//UI page in the expository game (no renew if executable)
			play||=new GamePlay();			
			//Load to stage.
			Laya.stage.addChild(play);
						
			//Example lead (if exemplified, no renew)
			hero||=new Role();
			//Initialization of role type, blood count, note: speeds speak 0, because the main character changes position by manipulation
			hero.init("hero",10,0);
			//Subject Position Changes
			hero.pos(360,800);
			//Organisation
			roleLayer.addChild(hero);
			
			//Mouse on listener
			Laya.stage.on(Event.MOUSE_DOWN,this,onMouseDown);
			//Mouse lifts the listening
			Laya.stage.on(Event.MOUSE_UP,this,onMouseUp);
			
			
			//Game over, 15 seconds.
			Laya.timer.once(15000,this,gameOver);
			//Game Master Cycle
			Laya.timer.frameLoop(1,this,loop);
		}
		
		/**
		  按下后开始触发移动
		 */	
		private function onMouseDown():void
		{
			//Record the position of the mouse at the bottom to calculate the mouse move
			moveX=Laya.stage.mouseX;
			moveY=Laya.stage.mouseY;
			//
			Laya.stage.on(Event.MOUSE_MOVE,this,onMouseMove);
		}
		
		/**
		 主角跟随鼠标移动
		 */	
		private function onMouseMove():void
		{
			//Calculate role shifts
			var xx:Number=moveX-Laya.stage.mouseX;
			var yy:Number=moveY-Laya.stage.mouseY;
			//Update Move Location
			hero.x-=xx;
			hero.y-=yy;
			//Update the frame's moving coordinates
			moveX=Laya.stage.mouseX;
			moveY=Laya.stage.mouseY;
		}
		/**
		 鼠标抬起、关闭移动监听
		 */		
		private function onMouseUp():void
		{
			Laya.stage.off(Event.MOUSE_MOVE,this,onMouseMove) ;
		}
		
		
		/**
		 游戏主循环
		 */
		private function loop():void
		{
			//Map Scroll Update
			map.updateMap();
			//This game data update.
			play.update(hp,level,score);
				
			//If the protagonist is not dead, call the protagonist for updates, border check.
			if(hero.hp>0)
			{
				hero.update();
			}
		}

		/**
		 游戏结束
		 */
		private function gameOver():void
		{
			//Remove all stage events, mouse manipulation
			Laya.stage.offAll();
			
			//Remove Map Background
			map.removeSelf();
			//Remove UI from game
			play.removeSelf();
			
			//Empty character layer objects
			roleLayer.removeChildren(0,roleLayer.numChildren-1);
			//Remove Role Layer
			roleLayer.removeSelf();
			
			//Remove Game Master Cycles
			Laya.timer.clear(this,loop);
			
			//Examp Game End Page
			over||=new GameOver();
			//Game Score Display
			over.txt_score.text=score.toString();
			//Opens by pop-up, with a buffer effect. The IDE page is only available for Dialog
			over.popup();
			//Restart event listening and click into the game.
			over.on("reStart",this,gameInit);
		}
	}
}
```



### The whole code of the role class Role

```
package
{
	import laya.display.Animation;
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.maths.Rectangle;
	import laya.utils.Handler;
	
	/**
	 * @author CHENZHENG
	 * Roles, planes, enemies, bullets, props.
	 */	
	public class Role extends Sprite
	{
		/***飞机的类型   “hero”:玩家飞机，“enemy”：敌人飞机、“bulle”：子弹、"ufo":道具****/
		public var type:String;
		/***飞机的血量***/
		public var hp:Number=0; 
		/***飞机的速度***/
		private var speed:Number=0;		
		
		/***角色的动画资源***/
		private var roleAni:Animation;
		/***当前动画动作***/
		private var action:String;
		
		public function Role()
		{
			//Example Animation
			roleAni=new Animation();
			//Load animated files edited by IDE
			roleAni.loadAnimation("GameRole.ani");
		}
		
		/**
		 * Role Initialization
		 * @param type type: hero: Player Aircraft, Eenemy 1-3: Enemy Aircraft, "bulle 1-2": Bullets, "ufo1-2": props
		 * @param hp blood count
		 * @param spoke speed
		 */		
		public function init(type:String,hp:Number,speed:Number):void
		{
			this.type=type;
			this.hp=hp;
			this.speed=speed;
			//Load Animated Objects
			this.addChild(roleAni)
			
			//Listen to Animation Finish
			roleAni.on(Event.COMPLETE,this,onComplete)
			//Play default flight drawings
			playAction("fly");

		}
		
		/***动画完成后回调方法***/
		private function onComplete():void
		{
			//If the role isn't wide enough, get the role wide.
			if(roleAni.width==0)
			{
				//Get Animated Rectangle Boundary
				var bounds:Rectangle=roleAni.getBounds();
				//Role Wideness
				roleAni.size(bounds.width,bounds.height)
			}
		}
		
		/**
		 * Play Animation
		 * @param action animated state "fly", "hit", "die"
		 */	
		public function playAction(action:String):void
		{
			this.action=action;
			//Play role animated, name = role type_immolation state, e.g.: hero_fly
			roleAni.play(0,true,this.type+"_"+action);
		} 
		
		/**
		 * Role update, border check
		 */		
		public function update():void
		{
			//Lead border check.
			if(this.type=="hero")
			{
				//We need to subtract half the wide or high role, because when IDEs make animations, we place the center of the role as the original for the character.
				//It's a matter of whether you're out of control.
				if(this.x<roleAni.width/2)
				{
					this.x=roleAni.width/2;
				}
				else if(this.x>720-roleAni.width/2)
				{
					this.x=720-roleAni.width/2;
				}
				//To judge whether to go up or down.
				if(this.y<roleAni.height/2)
				{
					this.y=roleAni.height/2;
				}
				else if(this.y>1280-roleAni.height/2)
				{
					this.y=1280-roleAni.height/2;
				}
			}
		}
	}
}
```
