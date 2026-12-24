---
title: "6. Creating Enemy Aircraft and Role Collision"
description: "LayaAir 2.x tutorial on 6. Creating Enemy Aircraft and Role Collision."
slug: "layaair-as3/2d/examples/airwar/6"
draft: true
---

In the last lesson, we realized the loading and manipulation of the protagonist, and added the border checking update. In this lesson, we will put pressure on the protagonist, create a group of enemy planes to fly to the protagonist, so that the protagonist is no longer alone. Of course, if the protagonist is hit, he will bleed until he dies.



### Create enemy planes and let them fly

The code idea is as follows:

1. Creating enemy method creatEnemy () in Main class can generate different enemies.

2. Add regular creation of enemy aircraft logic code in Main Loop () of Maine class.

3. Establish the role death method die () in the role Role class, including stage removal, event removal, object recovery, etc.

4. Modify the update () method in the role Role class, and the role moves according to the speed of each frame. Adding other role boundary checks besides the protagonist, when it flies out of the screen, it disappears and is reclaimed by the object pool.



#### Method of Creating Enemy Aircraft

Open the Main class and create the creatEnemy () method


```

		/**
		 *  Create Enemy
		 * @paramindex Enemy Number
		 * @param hp enemy blood count
		 * @param spoke enemy speed
		 * @paramnum number of enemies
		 */
		private function createEnemy(index:Number,hp:Number,speed:Number,num:Number):void 
		{
			for (var i: int = 0; i < num; i++)
			{
				//Create Enemy, Create From Object Pool
				var enemy:Role = Pool.getItemByClass("role", Role);
				//Initialize role type, blood count and speed
				enemy.init("enemy" + (index+1), hp, speed);
				//The object created from the object pool was hidden before death, so the display has to be re-initialised
				enemy.visible=true;
				//Random Location
				enemy.pos(Math.random() *(720-80)+50, -Math.random() * 100);
				//Add to stage
				roleLayer.addChild(enemy);
			}
		}
```


Looking at the above code, we used the "object pool" method to create enemies. For more details, please refer to API.


```

		//Create Enemy, Create From Object Pool
		var enemy:Role = Pool.getItemByClass("role", Role);
```


Normally, enemy planes are created in large numbers and then destroyed and disappeared. In this process, the memory consumption is very high, and the performance of the game will become lower and lower. The object recycling method provided by LayaAir effectively solves this problem.



#### Create enemies regularly

Attributes are added to Maine class: enemy aircraft blood scale hps, enemy aircraft speeds, enemy aircraft number table nums for game value use and adjustment.


```

		/**** Enemy blood table****/
		private var hps: Array = [1, 6, 15];
		/*** Enemy generation table**/
		private var nums:Array = [2, 1, 1];
		/*** Enemy speed table***/
		private var speeds: Array = [3, 2, 1];
```


Regular creation code is added to the main loop (). According to the current frame number, different delay time is calculated to generate enemy aircraft.

Remove hero. update () and traverse the role layer, so that all roles (protagonists and enemy planes) are updated, boundary checks, etc.


```

		/**
		 游戏主循环
		 */
		private function loop():void
		{
			//Map Scroll Update
			map.updateMap()
			//This game data update.
			play.update(hp,level,score)
		
			//We're going through all the planes. We're going to change our status.
			for (var i: int = roleLayer.numChildren - 1; i > -1; i--) 
			{
				var role:Role = roleLayer.getChildAt(i) as Role;
				//The role itself update
				role.update();
			}
			
			//Create enemy aircraft. Different types of aircraft are created at different intervals
            //Generate small enemy aircraft (every 80 frames)
            if (Laya.timer.currFrame % 80== 0)
            {
           		 createEnemy(0, hps[0],speeds[0], nums[0]);
            }
            //Generate medium enemy aircraft (per 160 frames)
            if (Laya.timer.currFrame % 160== 0) 
            {
          		  createEnemy(1 , hps[1],speeds[1], nums[1]);
            }
            //Generate boss enemy aircraft (per 1000 frames)
            if (Laya.timer.currFrame % 1000== 0) 
            {
         	   createEnemy(2, hps[2],speeds[2], nums[2]);
            }
			
		}
```




#### Character Death and Recovery

Establish the role death method die () in the role class, pay attention to the object pool recycling method Pool. recovery ("role", this), the role can only be created from the object pool after recycling.


```

		/**The role dies and returns to the object pool**/
		public function die():void
		{
			//Role Animation Stop
			this.roleAni.stop(); 
			//Remove all animation bugging
			this.roleAni.offAll();
			//Remove from stage
			this.removeSelf();
			//Back to the object pool.
			Pool.recover("role", this);
		}
```


#### Role updating

Modify the role update (), increase the role according to the speed of movement, beyond the boundary processing, and add death recovery.

Note: The protagonist will not be reclaimed after his death in order to avoid the problem of protagonist property modification when new objects are created using protagonist objects.


```

		/**
		 * Role update, border check
		 */		
		public function update():void
		{
			//If the role is hidden, the role dies and is recycled
			if(!this.visible)
			{
				//No death recovery for the main character, only hidden, so that other objects are not created by the main object recovery, with reference changes
				if(this.type!="hero") 	this.die();
				return;
			}
			//Roles fly according to speed.
			this.y += this.speed;
			
			//Hide if moved outside the display area
			if (this.type!="hero"&&(this.y > 1280+100||this.y<-150))
			{
				this.visible=false;
			}
			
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
```




After modifying the above code, compiling and running, we found that a group of enemy aircraft appeared in the screen and flew downward (Figure 1). Of course, collision detection has not yet been added, so the protagonists of the students are still invincible for the time being, feel free to fly boldly!

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-6-1-bd6a23d6.png)<br/> (Fig. 1)



### Collision Detection and Role State Switching

Next, we start to add collision detection logic. If the enemy plane collides with the main character, the two sides switch states, and the damage and blood loss will be reduced. When the health value is less than or equal to 0, the aircraft will explode and disappear. The general idea is:

1. Add hitradius and camp attributes for character class. Two parameters are added to the init () initialization method. In collision detection, the same camp does not need collision detection, the roles of different camps overlap and the distance is less than the sum of two radii, that is to say, collision is judged.

After adding attributes, the init () method for creating protagonists and enemy aircraft in Main class needs to be modified.

2. A new method of lostHp () is added to the character to determine whether the character is injured or dead after collision, and animation switching.

3. Add the collision detection logic to the main class main loop. If the collision is successful, call the character blood dropping method.



#### Adding new role collision related attributes


```

		......
		/*** Airplane attacked radius***/
		public var hitRadius:Number;
		/*** The formation of the aircraft. ***/
		public var camp:Number;
		......
		/**
		 * Role Initialization
		 * @param type type: hero: Player Aircraft, Eenemy 1-3: Enemy Aircraft, "bulle 1-2": Bullets, "ufo1-2": props
		 * @param hp blood count
		 * @param spoke speed
		 * @param hitradius collision radius
		 * @param camp
		 */		
		public function init(type:String,hp:Number,speed:Number,hitRadius:Number,camp:Number):void
		{
			//Role Initialisation Properties
			this.type=type;
			this.hp=hp;
			this.speed=speed;
			this.hitRadius=hitRadius;
			this.camp=camp;
			
			//Load Animated Objects
			this.addChild(roleAni)
		......
```


In Main class, the radius data table of the hit radius of the new enemy aircraft is added, and the init () method is modified after the protagonist and the instance of the enemy aircraft are created. The radius and camp parameters are added. The protagonist camp is 0, and the enemy aircraft is 1.


```

		/*** Enemy was hit by a radius table***/
		private var radius: Array = [20, 35, 80];
```



```

		//Initialization of role type, blood count, speed 0, radius 30, camp zero.
		hero.init("hero",10,0,30,0);
```



```

		//Initialize enemy. Collision radius is read radius data sheet.
		enemy.init("enemy" + (index+1), hp, speed,radius[index],1);
```




#### Role Bleeding Method and State Change

Add lostHp () to the Role class.


```

		/**
		 * He lost his blood.
		 * @paramlostHp Blood loss
		 */		
		public function lostHp(lostHp:Number):void 
		{
			//Blood loss.
			this.hp -= lostHp;
			//It's based on blood.
			if (this.hp > 0) 
			{
				//If not dead, animated by the shock
				this.playAction("hit");
			}else 
			{
				//Play death animations
				this.playAction("die");
			}
		}
```


Here, we also need to consider a detail: after playing the injured animation, we need to switch back to the flight animation; after playing the death animation, the character will be destroyed. Then it can be implemented in the callback method of listening for "animation completion event". The onComplete () method can be modified as follows:


```

		/*** Animation back-to-back method after completion***/
		private function onComplete():void
		{
			//If the role isn't wide enough, get the role wide.
			if(roleAni.width==0)
			{
				//Get Animated Rectangle Boundary
				var bounds:Rectangle=roleAni.getBounds();
				//Roles. Generous.
				roleAni.size(bounds.width,bounds.height)
			}
			//If death animation is finished,
			if(this.action=="die")
			{
				//In update(), hide and remove recovery
				this.visible=false;
			}
			else if(this.action=="hit")//If it's animated injury, the next frame will be a flying motion painting.
			{
				this.playAction("fly");
			}
		}
```




#### Add collision detection to make the plane crash

With all the role preparation work done, the collision logic can be added to the Main Cycle of Main class, and the role's blood can be displayed on the UI; the role layer part can be traversed in the Main Cycle. The code is as follows:


```

		/**
		 游戏主循环
		 */
		private function loop():void
		{
			//Map Scroll Update
			map.updateMap()
			//Board game data update (modified to role hp)
			play.update(hero.hp,level,score)
				
			//Game Collision Logic
			//We're going through all the planes. We're going to change our status.
			for (var i: int = roleLayer.numChildren - 1; i > -1; i--) 
			{
				//Get the first role
				var role:Role = roleLayer.getChildAt(i) as Role;
				//The role itself update
				role.update();				
				//If the role dies, the next cycle
				if(role.hp<=0) continue;
				//Collision detection
				for(var j:int=i-1;j>-1;j--)
				{	//Get a second role
					var role1:Role=roleLayer.getChildAt(j) as Role;
					//If role1 is not dead and he's not in a different camp,
					if(role1.hp>0&&role1.camp!=role.camp)
					{
						//Get a collision radius
						var hitRadius:int=role.hitRadius+role1.hitRadius;
						//Collision successful.
						if(Math.abs(role.x-role1.x)<hitRadius&&Math.abs(role.y-role1.y)<hitRadius)
						{
							//Blood to each other.
							role.lostHp(1);
							role1.lostHp(1);
						}
					}
				}
			}
		......
```


Compiling and running the game, we can see that after the protagonist collides with the enemy aircraft, the game UI shows the protagonist's blood button, the enemy aircraft either appears injured animation, or explosive destruction; when the protagonist's blood is zero, the explosive animation is also played, and then disappears.

Now the protagonist will die, so our game process control should be changed accordingly. We used to end the game with a 30 second delay, so now we can change it to open the end UI page with character death.

Annotate or remove the laya.timer.once (30000, this, gameover) code in the main class, and add the death judgment of the protagonist in the loop. Of course, when the protagonist dies, the explosion animation is not played, it is also uncomfortable to jump out of the interface, you can add a delay to the execution, the experience will be much better. The code is as follows


```

		/*♪ Game over after the hero's death ♪*/
		private var deathTime:int=0
		......
		
		/**
		 游戏主循环
		 */
		private function loop():void
		{
			//This game data update.
			play.update(hero.hp,level,score)
			//If the main character dies,
			if(hero.hp<=0)
			{
				//Delayed time after the death of the player, 100 frames behind the end of the game
				this.deathTime++
				if (this.deathTime>=100)
				{
					this.deathTime=0;
					//Game over.
					gameOver();
					//Follow-up logic not implemented (execution will be misreported, no impact detection of the character layer is available)
					return;
				}
			}
			
			......
```


At this point, the role and role collision logic is complete, if you only make a Parkour version of the run-down angle, these codes are enough!!! )

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-6-2-ee6573ba.png)<br/> (Fig. 1)



Next, we show all the code of the modified Main class and the Role class.

### Main. as All Codes


```

package {
	
	import laya.display.Sprite;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.net.Loader;
	import laya.utils.Handler;
	import laya.utils.Pool;
	import laya.utils.Stat;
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
		
		/** Game level **/
		public static var level:int=1;
		/*♪ Player score ♪*/
		public static var score:int=0;
		
		/**Rotary layer packagings***/
		private var roleLayer:Sprite;
		/*♪ Player lead ♪*/
		private var hero:Role;
		
		
		/**Mouse up frame x coordinates** */
		private var moveX:Number;
		/**Mouse past frame y**/
		private var moveY:Number;
		
		
		/**** Enemy blood table****/
		private var hps: Array = [1, 7, 15];
		/*** Enemy generation table**/
		private var nums:Array = [2, 1, 1];
		/*** Enemy speed table***/
		private var speeds: Array = [3, 2, 1];
		/*** Enemy was hit by a radius table***/
		private var radius: Array = [20, 35, 80];
		
		/**** Game over game after death***/
		private var deathTime:int=0
		
		
		public function Main()
		{
			//Initialize engine, suggest adding WebGL mode
			Laya.init(720, 1280,WebGL);
			
			//Full Screen Disparity Scale Mode
			Laya.stage.scaleMode = Stage.SCALE_EXACTFIT;
			//Loading of game page resources (if interface resources are too large [more than 50 k], it is recommended to start creating separate folders for pages)
			Laya.loader.load("res/atlas/gameUI.atlas",Handler.create(this,this.gameStart))
				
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
			start.btn_start.on(Event.MOUSE_UP,this,gameInit)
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
			//Initialize role type, blood count, note: speed speed is zero, because the main character changes position by manipulation and the camp is zero.
			hero.init("hero",10,0,30,0);
			//It's hidden after death, and it's needed to be displayed when it's restarted.
			hero.visible=true;
			//Subject Position Changes
			hero.pos(360,800);
			//Organisation
			roleLayer.addChild(hero);
			
			//Mouse on listener
			Laya.stage.on(Event.MOUSE_DOWN,this,onMouseDown);
			//Mouse lifts the listening
			Laya.stage.on(Event.MOUSE_UP,this,onMouseUp);
			
			
			//The simulation game is over. 30 seconds.
//			Laya.timer.once(30000,this,gameOver);
			//Game Master Cycle
			Laya.timer.frameLoop(1,this,loop);
		}
		
		/**
		 点击开始触发移动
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
			//This game data update.
			play.update(hero.hp,level,score);
			//If the main character dies,
			if(hero.hp<=0)
			{
				//Delayed time after the death of the player, 100 frames behind the end of the game
				this.deathTime++
				if (this.deathTime>=100)
				{
					this.deathTime=0;
					//Game over.
					gameOver();
					//Follow-up logic not implemented in this methodology
					return;
				}
			}else
			{
				//The main actor will keep shooting without death.
				hero.shoot();
			}

			//Map Scroll Update
			map.updateMap();
				
			//Game Collision Logic
			//We're going through all the planes. We're going to change our status.
			for (var i: int = roleLayer.numChildren - 1; i > -1; i--) 
			{
				//Get the first role
				var role:Role = roleLayer.getChildAt(i) as Role;
				//The role itself update
				role.update();				
				//If the role dies, the next cycle
				if(role.hp<=0) continue;
				//Collision detection
				for(var j:int=i-1;j>-1;j--)
				{	//Get a second role
					var role1:Role=roleLayer.getChildAt(j) as Role;
					//If role1 is not dead and he's not in a different camp,
					if(role1.hp>0&&role1.camp!=role.camp)
					{
						//Get a collision radius
						var hitRadius:int=role.hitRadius+role1.hitRadius;
						//Collision detection
						if(Math.abs(role.x-role1.x)<hitRadius&&Math.abs(role.y-role1.y)<hitRadius)
						{
                            //The role bleeds out.
                            role.lostHp(1);
                            role1.lostHp(1);
						}
					}
				}
			}
			
			//Create enemy aircraft. Different types of aircraft are created at different intervals
			//Generate small enemy aircraft.
			if (Laya.timer.currFrame % 80== 0)
			{
				createEnemy(0, hps[0],speeds[0], nums[0]);
			}
			//Generate medium enemy aircraft
			if (Laya.timer.currFrame % 160== 0) 
			{
				createEnemy(1 , hps[1],speeds[1], nums[1]);
			}
			//Generate boss.
			if (Laya.timer.currFrame % 1000== 0) 
			{
				createEnemy(2, hps[2],speeds[2], nums[2]);
			}

		}

		/**
		 *  Create Enemy
		 * @paramindex Enemy Number
		 * @param hp enemy blood count
		 * @param spoke enemy speed
		 * @paramnum number of enemies
		 */
		private function createEnemy(index:Number,hp:Number,speed:Number,num:Number):void 
		{
			for (var i: int = 0; i < num; i++)
			{
				//Create Enemy, Create From Object Pool
				var enemy:Role = Pool.getItemByClass("role", Role);
				//Initialize Enemy
				enemy.init("enemy" + (index+1), hp, speed,radius[index],1);
				//The object created from the object pool is hidden before death, so the initial display is re-enacted, otherwise the new creation role will not be displayed
				enemy.visible=true;
				//Random Location
				enemy.pos(Math.random() *(720-80)+50, -Math.random() * 100);
				//Add to stage
				roleLayer.addChild(enemy);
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




### All codes of role class:


```

package
{
	import laya.display.Animation;
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.maths.Rectangle;
	import laya.utils.Handler;
	import laya.utils.Pool;
	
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
		
		/*** Airplane attacked radius***/
		public var hitRadius:Number;
		/*** The formation of the aircraft. ***/
		public var camp:Number;
		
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
		 * @param hitradius collision radius
		 * @param camp
		 */		
		public function init(type:String,hp:Number,speed:Number,hitRadius:Number,camp:Number):void
		{
			//Role Initialisation Properties
			this.type=type;
			this.hp=hp;
			this.speed=speed;
			this.hitRadius=hitRadius;
			this.camp=camp;
			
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
				//Roles. Generous.
				roleAni.size(bounds.width,bounds.height)
			}
			//If death animation is finished,
			if(this.action=="die")
			{
				//Update() method, hidden and recycled
				this.visible=false;
			}
			else if(this.action=="hit")//If it's animated injury, the next frame will be a flying motion painting.
			{
				this.playAction("fly");
			}
		}
		
		/**
		 * He lost his blood.
		 */		
		public function lostHp(lostHp:Number):void 
		{
			//Blood loss.
			this.hp -= lostHp;
			//Based on blood.
			if (this.hp > 0) 
			{
				//If not dead, animated by the shock
				this.playAction("hit");
			}else 
			{
				//Play death animations
				this.playAction("die");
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
			//If the role is hidden, the role dies and is recycled
			if(!this.visible)
			{
				//The main character does not die recycling, but hides it so that other objects are not created with the main object and the reference changes occur.
				if(this.type!="hero") 	this.die();
				return;
			}
			//Roles fly according to speed.
			this.y += this.speed;
			
			//Remove a role if it moves outside the display area
			if (this.type!="hero"&&(this.y > 1280+100||this.y<-150))
			{
				this.visible=false;
			}
			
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
		
		/**The role dies and returns to the object pool**/
		public function die():void
		{
			//Role Animation Stop
			this.roleAni.stop(); 
			//Remove all animation bugging
			this.roleAni.offAll();
			//Remove from stage
			this.removeSelf();
			//Back to the object pool.
			Pool.recover("role", this);
		}
	}
}
```
