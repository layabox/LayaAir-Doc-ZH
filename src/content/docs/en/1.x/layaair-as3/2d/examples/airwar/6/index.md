---
title: "Create a collision between the enemy and the role collision"
description: "LayaAir 1.x documentation for Create a collision between the enemy and the role collision."
slug: "layaair-as3/2d/examples/airwar/6"
draft: true
---

In the last lesson, we implemented the load and manipulation of the protagonist, and added the border check update. In this lesson we have to put pressure on the protagonist to create a group of enemy planes to fly to the protagonist, so that the protagonist is no longer alone. Of course, if the protagonist is hit, it will lose blood until it dies.



### Create an enemy aircraft and let them fly

Code idea is as follows：

1. The creation of an enemy method in the Main class, creatEnemy (), can generate different enemies.

2. Add regular creation of enemy logic code in the Main class main loop loop ().

3. In the role Role class, the role of the role death method die () is established, including the stage removal, event removal, object recovery, and so on.

4. Modify the update method update () in the role Role class, which moves each frame according to the speed. Add other role boundary checks except for the protagonist. After flying out of the screen, it disappears and is reclaimed by the object pool.



#### Create a method of enemy aircraft

Open the Main main class and create the creatEnemy () method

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

Looking at the above code, we use the “object pool“ method when we create the enemy. For details, please refer to API.

```
		//Create Enemy, Create From Object Pool
		var enemy:Role = Pool.getItemByClass("role", Role);
```

Under normal circumstances, a lot of the creation of the enemy aircraft, and then destroyed and disappeared, the process of memory consumption, the performance of the game will become less and more low. The object recovery and reuse method provided by LayaAir effectively solves this problem.



#### Create an enemy on a regular basis

In the Main class add properties: the enemy blood volume table HPS, the enemy speed table speeds, the enemy number table nums, for the use and adjustment of the game.

```
		/****敌机血量表****/
		private var hps: Array = [1, 6, 15];
		/***敌机生成数量表**/
		private var nums:Array = [2, 1, 1];
		/***敌机速度表***/
		private var speeds: Array = [3, 2, 1];
```

The main loop loop () is added to the regular creation code. According to the current number of values of different delay time generation aircraft.

Remove the protagonist update method hero.update (), instead of traversing the role layer, allowing all roles (protagonists and enemy aircraft) to be updated, border check, and so on.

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



#### Role death and recovery

The role death method die(), is set up in the role class. We should pay attention to the object pool recovery method  Pool.recover("role", this). After the role is recovered, it can be created from the object pool.

```
		/**角色死亡并回收到对象池**/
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

#### Role update

Modify the role update method update (), increase the role to move according to speed, exceed the boundary processing, and add the death recovery.

Note: the protagonist does not recover after the death, so as to avoid the new object to use the main object to create, the main character property modification problem.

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



After modifying the above code, compiling and running, we found a group of enemy aircraft appearing on the screen and flying down (Figure 1). Of course, there is no collision detection at present, so the main characters of the students are still unbeatable.

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-6-1-bd6a23d6.png)<br />（Picture 1）



### Collision detection and role state switching

Next, we begin to join the collision detection logic. If the enemy planes collide with the protagonist, then the two sides switch state and get injured and reduce blood loss. When the life value is less than or equal to 0, the aircraft explode and destroy. The idea is:

1.Add the collision radius hitRadius for the role class and the Camp Camp attribute. And add two parameters to the initialization init () method. In collision detection, the same camp does not need collision detection. The roles of different camps overlap and the distance is less than the sum of two radii, that is, collision is judged.

After adding the properties, you need to modify the init () method to create the protagonist and enemy aircraft in the Main class.

2.New blood loss method lostHp () for the role, after the collision to drop blood, to determine whether the role of injury, death, animation switching.

3.Collision detection logic is added to the main class main loop, such as the collision success, and the role of the role is called the blood drop method.



#### New role collision related attributes

```
		......
		/***飞机的被攻击半径***/
		public var hitRadius:Number;
		/***飞机的阵营（敌我区别）***/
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

In the Main class, we add the enemy attack radius data table radius to the class Main, and modify the initialization init () method of the protagonist and the enemy aircraft instance, add the radius and camp parameters, the main faction is 0, and the enemy plane is 1.

```
		/***敌机被击半径表***/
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



#### Role of blood loss and change of state

In the Role class new drop method lostHp()。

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

Here, a detail should also be considered. When the injury animation is played, you need to switch back to the flight animation; when the death animation is played, the role is destroyed. It can be implemented in the callback method of listening to the "animation completion event", and the onComplete () method is modified, as follows:

```
		/***动画完成后回调方法***/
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
			else if(this.action=="hit")//如果是受伤动画，下一帧播放飞行动画
			{
				this.playAction("fly");
			}
		}
```



#### Join the collision test, let the aircraft hit

If the role preparation is done well, you can add collision logic to the main loop of Main class, and let the blood of the role be displayed on UI; modify the role layer part of the main loop. The code is as follows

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
				{	//获取第二个角色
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

Compile and run the game, we see the protagonist and the enemy after the collision, the game on the UI show the protagonist blood or wounded enemy Koudian, animation, or explosion destroyed; when the protagonist blood was 0, also showed the explosion animation, then disappeared.

Now the protagonist will die, and we have to make changes in the control of the game. Before we ended the game with a 30 - second delay, we could now modify it to open the UI page with the role death.

Comment or remove the Laya.timer.once (30000, this, gameOver) code in the Main class, and add the leading death judgment in the loop. Of course, when the protagonist died, the explosion animated animation was not completed, and the jump out of the interface was also very uncomfortable, can add a delay to execute, the experience will be much better. The code is as follows

```
		/**主角死亡后游戏结束时间***/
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

At this point, the role and role collision logic is complete, if you only run a run-down look from the runway version, these codes are enough

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-6-2-ee6573ba.png)<br />（Picture 1）



Here we show all the code for the modified Main class and the Role class code.

### Main.as all the main code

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
		/**开始页面***/
		private var start:GameStart
		/**地图页面***/
		private var map:GameMap
		/**游戏中界面***/
		private var play:GamePlay
		/**游戏结束页面***/
		private var over:GameOver
		
		/**游戏关卡数***/
		public static var level:int=1;
		/**玩家得分***/
		public static var score:int=0;
		
		/**角色层容器***/
		private var roleLayer:Sprite;
		/**玩家主角***/
		private var hero:Role;
		
		
		/**鼠标上一帧x座标** */		
		private var moveX:Number;
		/**鼠标上一帧y座标** */	
		private var moveY:Number;
		
		
		/****敌机血量表****/
		private var hps: Array = [1, 7, 15];
		/***敌机生成数量表**/
		private var nums:Array = [2, 1, 1];
		/***敌机速度表***/
		private var speeds: Array = [3, 2, 1];
		/***敌机被击半径表***/
		private var radius: Array = [20, 35, 80];
		
		/****主角死亡后游戏结束时间***/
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
				{	//获取第二个角色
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



### Role class full code:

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
		/***飞机的类型   “hero”:玩家飞机，“enemy”：敌人飞机、“bulle”：子弹、"ufo":道具****/
		public var type:String;
		/***飞机的血量***/
		public var hp:Number=0; 
		/***飞机的速度***/
		private var speed:Number=0;	
		
		/***飞机的被攻击半径***/
		public var hitRadius:Number;
		/***飞机的阵营（敌我区别）***/
		public var camp:Number;
		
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
		
		/***动画完成后回调方法***/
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
			else if(this.action=="hit")//如果是受伤动画，下一帧播放飞行动画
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
		
		/**角色死亡并回收到对象池**/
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
