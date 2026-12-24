---
title: "V. Game protagonists and manipulation"
description: "LayaAir 2.x tutorial on V. Game protagonists and manipulation."
slug: "layaair-as3/2d/examples/airwar/5"
draft: true
---

### Overview of Game Characters

In the last few lessons, we used IDE to create the UI, and realized the process management and UI logic functions of the game. But the most important role hasn't been added yet. According to mind mapping analysis, the role of the game is the real core logic of the game (Figure 1). In this lesson, we will implement some functions of the protagonist, so that the protagonist can be manipulated.

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-5-1-07fc058f.png)<br />(Figure 1)


The idea of making this lesson is as follows:

1. Establish the basic role class, classify the roles by initialization method, and play different animations according to the role type.
2. Instantiate the protagonist in the class, and realize the control method of the protagonist, so that the protagonist can move.
3. Establish the method of updating the protagonist and check the boundary so that the protagonist can not move out of the screen.




### The establishment of game basic character class

Create a new role class role.as in SRC directory and inherit the display class sprite (LAYA. Display. Sprite).

In the role class, we mainly implement logic as follows:

1. Basic attributes of roles: role type, blood volume, speed.

2. Character animation object roleani: animation, used to play the character animation edited by ide.
Note: Loading role atlas resources has been completed in the start page logic, so only the IDE edited animation resources gameRole. ani can be loaded.

3. The role initialization common method init () initializes the type, blood volume, and speed of the role, and classifies the role.

4. PlayAction (action: String) is a method of playing character animation, which can switch the character type and animation state.

The code is as follows:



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
		/*** Type of role “hero”: player aircraft, “enemy”: enemy aircraft, “bulle”: bullets, “ufo”: props****/
		public var type:String;
		/***The blood of the role***/
		public var hp:Number=0; 
		/***The speed of the role***/
		private var speed:Number=0;		
		
		/*** Animation of the role***/
		private var roleAni:Animation;
		/*** Current animation***/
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



When we have established the role class, we can create the protagonist aircraft in the class. We need to add the following logic to the main class:

1. Adding a separate role layer container, role Layer, into which all roles are loaded to facilitate role management in the later stage, such as role collision logic. Of course, at the end of the game, you need to clear the role layer in the gameOver () method to prepare for the next game.

2. Create hero, the protagonist global variable, and instantiate the protagonist in gameInit () method, which is displayed in the role layer.

3. Remove the role layer in GameOver (). When re-instantiated, all roles are removed to prepare for the next game.

The code reference is as follows:


```

		......
		/**Rotary layer packagings***/
		private var roleLayer:Sprite;
		/*♪ Player lead ♪*/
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




After completing the above logic code, we found that the protagonist plane has been loaded onto the screen and played the flight animation.



### The Control of the Game Leader

In the previous "Aircraft War" game tutorial, the main character automatically aligns the fingers to follow the movement. This kind of operation has an obvious disadvantage. If the player's finger is thicker, the aircraft will be blocked, which is not conducive to observation. When the finger leaves and touches another position, the plane will also move over quickly, which is not in line with common sense.

Therefore, in this lesson, we will change the control input mode to finger movement. The aircraft will not move under the finger in a blink, but will change its coordinates according to the direction and speed of movement.

Note: The LayaAir engine does not separate Touch Event from Flash. We can directly identify the player's touch operation by using Mouse Event. It also includes multi-touch properties.

Because no character died, in order to increase the manipulation time, we modified the GameInit () method, which simulates a 3-second delay in the end of the game to a 30-second delay.


```

		//The simulation game is over. 30 seconds.
		Laya.timer.once(30000,this,gameOver);
```


Other code logic ideas are as follows:

1. Add two attributes moveX, moveY to record the touch position of the previous frame after each finger movement.

2. In gameInit () method, the stage mouse press, mouse move and mouse raise are added to monitor events. It also monitors mouse movements when pressed and removes mobile monitors when raised. Of course, at the end of the game, you need to remove all the stage monitoring.

3. Update the leading role position in the mouse moving method onmousemove(). The moving position is the current touch position minus the previous touch position.

4. Add update () to the role, which temporarily only adds the edge check of the protagonist, so that it can not move out of the screen. In the future, other logics will be added, such as role blood checking, enemy aircraft handling beyond the boundary, and so on.

Modify the reference code in Main:


```

		......
        /**Mouse up frame x coordinates** */
		private var moveX:Number;
		/**Mouse past frame y**/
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




### Protagonist Boundary Check Update

Compiling and running, we found that when the finger moved on the screen, the plane also moved, instead of running under the finger. But new problems also arise, because the main character's plane is not forced to synchronize to the fingers, so when it moves too much, the plane will fly out of the screen.

Add border checking function in roles and update () method. The specific code is as follows:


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




After adding the updating method in the role, the main update () method is called in the main Main main loop loop (), and each frame is judged to be bounded.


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




At this point, after compiling and running, has the effect we need been achieved? Careful students found or failed to achieve, when the character moved to the boundary, the part outside the animation center point or beyond the screen, so what is the reason for this? We clearly subtracted half the width or height of the character animation from the border check, but it didn't work.

Add trace ("role width:"+role Ani. width, role Ani. height) code to the border checkpoint. After running, press F12 shortcut to open the debugging mode, we can see that the console output is "role width: 0" (Figure 2).

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-5-2-6afe59d4.png)<br/> (Figure 2)

Even after 7000 frames, it's 0,0, so what's the reason?

This is because after the animation is loaded, only once the animation is really completed, and then the width and height of the animation object can be obtained by obtaining the rectangular boundary of the animation object. Then we deal with the method: in the role class initialization init () method, add the role "animation play completed" listening event, and establish a callback method to obtain width and height! The code reference is as follows:


```

			......
			
			//Load Animated Objects
			this.addChild(roleAni)
						
			//Listen to animated playout finish event
			roleAni.on(Event.COMPLETE,this,onComplete)
			//Play default flight drawings
			playAction("fly");

		}
		
		/*** Animation back-to-back method after completion***/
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


After compiling and running the above code, the protagonist of the game has been perfectly controlled, and no longer beyond the boundaries!

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-5-3-f224cade.png)<br/> (Fig. 1)



The revised code for this lesson is as follows:

### Main. as All Codes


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
		/** Start page***/
		private var start:GameStart
		/** Map page***/
		private var map:GameMap
		/**The interface in the game***/
		private var play:GamePlay
		/** Game over page***/
		private var over:GameOver
		
		/*♪ Lead blood ♪*/
		private var hp:int=10;
		/** Game level **/
		private var level:int=1;
		/*♪ Player score ♪*/
		private var score:int=0;
		
		/**Rotary layer packagings***/
		private var roleLayer:Sprite;
		/*♪ Player lead ♪*/
		private var hero:Role;
		
		
		/**Mouse up frame x coordinates** */
		private var moveX:Number;
		/**Mouse past frame y**/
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




### Role class Role full code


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
		/*** Type of aircraft “hero”: Player aircraft, “enemy”: enemy aircraft, “bulle”: bullets, “ufo”: props****/
		public var type:String;
		/*** Airplane blood ***/
		public var hp:Number=0; 
		/*** Speed of aircraft***/
		private var speed:Number=0;		
		
		/*** Animation resource for the role***/
		private var roleAni:Animation;
		/*** Current animation***/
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
		
		/*** Animation back-to-back method after completion***/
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
