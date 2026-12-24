---
title: "Protagonist shooting and falling props"
description: "LayaAir 1.x documentation for Protagonist shooting and falling props."
slug: "layaair-as3/2d/examples/airwar/7"
draft: true
---

《Aircraft war》 game has been done most. For a shooting game, shooting bullets to destroy the enemy and snatch props is the core of the game. In this lesson we mainly implement these two core functions.



### protagonist shooting, let the protagonist ruthless

In the previous tutorial, we put the shooting in the main class Main, but the main class is the main logic, the code is more, and the shooting is a behavior of the role, so in this case, we put the shooting method into the role Role class.

In the Role class, new shooting interval time shootInterval and the next shooting time shootTime attribute, and whether the role is the type of bullet type isBullet attribute. Then the new method shoot ().

In the shooting method according to the firing interval to create a bullet, the bullet object is also the role of the object, the difference is that it only flight state, no injuries and death.

#### Create a shooting method

```
		......
		/***射击间隔***/
		public var shootInterval: Number= 300;
		/***下次射击时间***/
		public var shootTime: Number= 300;
		......
		/**
		 角色射击，生成子弹
		 */		
		public function shoot():void
		{
			//Fetch Current Time
			var time:Number = Browser.now() ;
			//If the current time is longer than the next time
			if (time >this.shootTime)
			{
				//Update the next shot.
				this.shootTime = time + this.shootInterval ; 
				//Create a bullet from the object pool.
				var bullet: Role = Pool.getItemByClass("role",Role);
				//Initialize bullet information
				//The bullet camp is the same as the launcher.
				bullet.init("bullet2",1,-10,1,this.camp)
				//Role type is bullet type
				bullet.isBullet = true;
				//Objects in the object pool will be hidden when they die. Re-enlighten
				bullet.visible=true;
				//Set the initial launch position.
				bullet.pos(this.x, this.y-80);
				//Add to Role Layer
				this.parent.addChild(bullet);
			}
		}
```



#### Modify the method of removing blood

Since the bullet has no death animation, and the bullet is destroyed by the enemy, the player's points should be increased. So the code in the lostHp () method is modified.

			/**
			 * He lost his blood.
			 */		
			public function lostHp(lostHp:Number):void 
			{
				// Blood loss
				this.hp -= lostHp;
				Based on blood.
				if (this.hp > 0) 
				{
					// If not dead, impact animated images are shown
					this.playAction("hit");
				}else 
				{
					// If dead, blast animations are shown
					/ / Bullet-free
					if (this.isBullet) 
					{
						/ /update() method, hidden and recovered
						this.visible=false;
					}else 
					{
						// Add death animation
						this.playAction("die");
						/ / If the blood-smoking killer is not a character and bullet
						if(this.type!="hero"&&!this.isBullet)
						{
							/ / / / increased game points
							Main.score++;
						}
					}
				}
			}
After completing the above code, we need to pay special attention to it. We must add **isBullet=false** to the role class initialization init () method, otherwise the objects created from the object pool may not play dead animation, and their isBullet may be true.

#### Modify main class loop

In the Main class,  loop () add the leading shooting method, and modify the code, so that the role is not shot after death.

```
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
					//Follow-up logic not implemented in this methodology
					return;
				}
			}else
			{
				//The main actor will keep shooting without death.
				hero.shoot();
			}
		    ......
```

Revise all the code, compile and run, you can see that the bullet is created and launched! And after the bullet collided with the enemy, the enemy was injured or destroyed. At the same time, the product fraction in UI is also increased (Figure 1).

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-7-1-261f91c3.png)<br />（Picture 1）

### 

### Game props drop and eat props

When the bomb hit the aircraft after the explosion, we can set up some of the enemy the opportunity to drop props. There are two kinds of props in our art resources. We set up one for adding bullet level. When the bullet level is enough, we also send multiple bullets at the same time. One is to add blood volume.

#### Create a way to generate props

In the Role class, we create the lostProp () method. Only the enemy3 type enemy aircraft can drop the props, and the props are also a role class. The generation of props is the same as the generation of other roles.

```
		
		/**角色死亡掉落物品**/
		private function lostProp():void
		{
			//Only Boss can drop the prop.
			if(this.type!="enemy3") return;
			//Create a prop from the object pool
			var prop:Role =Pool.getItemByClass("role",Role);
			
			//Generate random prop type
			var r:Number=Math.random();
			var num:int=(r<0.7)?1:2;
			
			//Re-introduction of prop properties and formation of enemy.
			prop.init("ufo"+num,1,2,30,1);
			//Force display
			prop.visible=true;
			//Generate location is death.
			prop.pos(this.x,this.y);
			//Load to Parent Packaging
			this.parent.addChild(prop);
		}
```

#### Modify the callback method of “animation completion”

When the character plays the death animation, the lostProp() method can be called, so we modify the  onComplete() method in the Role class.

		/***Animation back-to-back method after completion***/
			private function onComplete():void
			{
				/ / if the role is not wide enough, get wide	
				if(roleAni.width==0)
				{
					// Get Animated Rectangular Boundary
					var bounds:Rectangle=roleAni.getBounds();
					// Role
					roleAni.size(bounds.width,bounds.height)
				}
				/ / If death animation is finished
				if(this.action=="die")
				{
					/ /update() method, hidden and recovered
					this.visible=false;
					// Dropped props after death
					this.lostProp();
				}
			  ......


Compiled and run, we went to destroy a boss enemy aircraft (enemy3), and found the props appeared! But we also found some problems at that time, because the props are different camps, so they will be destroyed by bullets. Meanwhile, the protagonists will lose blood when they collide with the props.

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-7-1-261f91c3.png)<br />（Picture 1）



#### Create the way to eat the props

In order to solve the problems, bullets can be upgraded after eating ammunition.

We need to add the type of prop, the bullet level, the number of bullets at the same time, the position offset of the bullet in the Role class.

Establish a way to eat the props, eatProp (), and then judge the collision between the aircraft and the props in the Main main cycle.

```
		/***道具类型 0:飞机或子弹，1:子弹箱，2:血瓶***/
		public var propType:int=0;
		/***子弹级别（吃子弹道具后升级）***/
		public var bulletLevel: Number = 0;
		/***同时射击子弹数量***/
		public var shootNum: Number= 1;
		/***子弹偏移的位置***/
		private var bulletPos: Array = [[0], [-15, 15], [-30, 0, 30], [-45, -15, 15, 45]];
		......
		
		/**
		 * The character eats props, blood or bullets.
		 */		
		public function eatProp(prop:Role):void
		{
			//If the caller is not the main actor or prop is not a prop, return
			if(this.type!="hero"||prop.propType==0) return;
				
			//Eat the bullet box.
			if(prop.propType==1) 
			{
				//Increased Score
				Main.score++;
				//I've got more bullets.
				this.bulletLevel++
                //Bullets 2 at 2 grade, number 1 increase, maximum number limited to 4
                this.shootNum = Math.min(Math.floor(this.bulletLevel / 2) + 1,4);
				//The higher the bullet level, the faster the firing frequency.
				this.shootInterval = 300 - 8 * (this.bulletLevel > 8 ? 8 : this.bulletLevel);
			}
			else if(prop.propType==2)//吃血
			{
				//I've got more blood.
				this.hp+=2;
                //Increased Score
				Main.score+=1;
			}
			//The prop died.
			prop.hp=0；
			//The props disappear after they're finished and the next one is recycled.
			prop.visible=false;
		}
			......
```

When creating a prop, add the prop attribute propType and modify the lostProp () method.

```
		/**角色死亡掉落物品**/
		private function lostProp():void
		{
			if(this.type!="enemy2") return;
			//Create a prop from the object pool
			var prop:Role =Pool.getItemByClass("role",Role);
			
			//Generate random prop type
			var r:Number=Math.random();
			var num:int=(r<0.7)?1:2;
			
			//Re-introduction of prop properties and formation of enemy (only collisions with the protagonist)
			prop.init("ufo"+num,1,2,30,1);
			//Type of prop
			prop.propType=num;
			......
```

Modify the Role class init () method and use the prop property to 0 when initializing.

```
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
			......
			//Objects are largely created from the object pool, and if they were previously bullets, no death animations will be played without revalued.
			this.isBullet=false;
			
			//The prop attribute is initially zero.
			this.propType=0;
			......
```

After modifying the above code, we can go to the main class Main to judge the collision.



#### The judgement of the collision between the role and the prop

The collision code is modified in the Main class main loop, and after modification, we find that we can eat the props.

```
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
							//If one of the bumpers is a prop, then eat a prop, or you lose blood.
							if(role.propType!=0||role1.propType!=0)
							{
								//I can't tell which props. So I'll try one another.
								role.eatProp(role1);
								role1.eatProp(role);
							}else
							{
								//The role bleeds out.
								role.lostHp(1);
								role1.lostHp(1);
							}
					}
				}
			}
```



#### After eating props bullets upgrade

Modify the launch bullet method shoot () in the Role class. When the bullet grade is increased after the prop is finished, the number of firing bullets is also increased, the code is as follows

```
		/**
		 角色射击，生成子弹
		 */		
		public function shoot():void
		{
			//Fetch Current Time
			var time:Number = Browser.now() ;
			//If the current time is longer than the next time
			if (time >this.shootTime)
			{
				//Get a range of positions to fire the bullet.
				var pos:Array=bulletPos[this.shootNum-1]
				for(var i:int=0;i<pos.length;i++)
				{
					//Update the next shot.
					this.shootTime = time + this.shootInterval ; 
					//Create a bullet from the object pool.
					var bullet: Role = Pool.getItemByClass("role",Role);
					//Initialize bullet information
					bullet.init("bullet2",1,-10,1,this.camp)
					//Role type is bullet type
					bullet.isBullet = true;
					//When the bullets disappear, they don't show up. Reveal.
					bullet.visible=true;
					//Set the initial launch position.
					bullet.pos(this.x+pos[i], this.y-80);
					//Add to Role Layer
					this.parent.addChild(bullet);
				}
			}
		}
```

After compiling and running the game, it is found that after finishing two or three sub cartridge props, the bullet level is increased, and multiple bullets can also be launched at the same time (Figure 2), and the attack force becomes super explosive.

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-8-2-8fcecb0b.png)<br />（Picture 2）



### Considerations for the use of the object pool

Using LayaAir to develop games, the Pool creation and recovery mechanism of the object pool is indispensable, which reduces the object creation overhead. In particular, such as "aircraft war" such as shooting games, the rapid creation of a large number of bullets, aircraft, and the rapid destruction of the more need to use the object pool.

For beginners, some of the problems that are unclear can easily cause the program bug, and it is difficult to debug and solve the problem. In use, please note the following points:

1. object pool is a reference to the recovery object. If one of your global instances is recovered, for example, the main character hero in the aircraft war, after its death is recovered to the object pool, it may be used by a new object. It may be a bullet or an enemy aircraft. If its properties are changed, the protagonist hero will also be modified. This will bring some inexplicable bug to the game, so it is suggested that the global object should not be recovered to the object pool.

2. The attributes must be re - initialized according to the objects created by the object pool. For example, the enemy planes and bullets in the aircraft war. When they die, their visible is false, the isBullet of the bullet is true, but the isBullet of the enemy's role needs false. When you create new objects, you need to initialize the modified attributes. If you forget to modify them, there will be problems in some logical parts.

For example, when judging whether the character plays the death animation, it is judged by isBullet, if it is an enemy aircraft, the death animation needs to be played. But if it is an enemy machine created by the bullet recovery object, then the isBullet is true and isBullet is not initialized, it will be mistaken for a bullet, and no death animation will be played.

Of course, there is another way to create a recovery, classify the identifier, classify the bullet and the aircraft, write a few lines of code, and avoid the logical loopholes.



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
					//Follow-up logic not implemented in this methodology
					return;
				}
			}else
			{
				//The main actor will keep shooting without death.
				hero.shoot();
			}

			//Map Scroll Update
			map.updateMap()
				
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
							//If one of the bumpers is a prop, then eat a prop, or you lose blood.
							if(role.propType!=0||role1.propType!=0)
							{
								//I can't tell which props, so I'll try to eat each other.
								role.eatProp(role1);
								role1.eatProp(role);
							}else
							{
								//The role bleeds out.
								role.lostHp(1);
								role1.lostHp(1);
							}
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



### Role class all code:

```
package
{
	import laya.display.Animation;
	import laya.display.Sprite;
	import laya.events.Event;
	import laya.maths.Rectangle;
	import laya.utils.Browser;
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
		
		/***射击间隔***/
		public var shootInterval: Number= 300;
		/***下次射击时间***/
		public var shootTime: Number= 300;
		/***是否是子弹***/
		public var isBullet:Boolean = false;
		
		/****道具类型 0:飞机或子弹，1:子弹箱，2:血瓶***/
		public var propType:int=0;
		/***子弹级别（吃子弹道具后升级）***/
		public var bulletLevel: Number = 0;
		/***同时射击子弹数量***/
		public var shootNum: Number= 1;
		/***子弹偏移的位置***/
		private var bulletPos: Array = [[0], [-15, 15], [-30, 0, 30], [-45, -15, 15, 45]];
		
		
		public function Role()
		{
			//Example Animation
			roleAni=new Animation();
			//Load animated files edited by IDE
			roleAni.loadAnimation("GameRole.ani");
		}
		
		/**
		 * Role Initialization
		 * @param type type -- "hero": Player Aircraft, "enemmy 1-3": Enemy Aircraft, "bulle 1-2": Bullet, "ufo 1-2": prop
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
			
			//Objects are largely created from the object pool, and if they were previously bullets, no death animations will be played without revalued.
			this.isBullet=false;
			//The prop attribute is initially zero.
			this.propType=0;
			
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
				this.lostProp();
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
				//If dead, play animated explosive
				if (this.isBullet) 
				{
					//Hide, next frame to recycle
					this.visible=false;
				}else 
				{
					//Add Death Animation
					this.playAction("die");
					//If the blood-dead crashes, they're not characters and bullets.
					if(this.type!="hero"&&!this.isBullet)
					{
						//Increase Game Scores
						Main.score++;
					}
				}
			}
		}
		
		/**角色死亡掉落物品**/
		private function lostProp():void
		{
			if(this.type!="enemy3") return;
			//Create a prop from the object pool
			var prop:Role =Pool.getItemByClass("role",Role);
			
			//Generate random prop type
			var r:Number=Math.random();
			var num:int=(r<0.7)?1:2;
			
			//Re-introduction of prop properties and formation of enemy (only collisions with the protagonist)
			prop.init("ufo"+num,1,2,30,1);
			//Type of prop
			prop.propType=num;
			
			//Force display
			prop.visible=true;
			//Generate location is death.
			prop.pos(this.x,this.y);
			//Load to Parent Packaging
			this.parent.addChild(prop);
		}
		/**
		 * The character eats props, blood or bullets.
		 */		
		public function eatProp(prop:Role):void
		{
			//If the caller is not the main actor or prop is not a prop, return
			if(this.type!="hero"||prop.propType==0) return;
			
			//Add a hardened prop sound
			//Eat the bullet box.
			if(prop.propType==1) 
			{
				//Increased Score
				Main.score++;
				//I've got more bullets.
				this.bulletLevel++
				//Bullets 2 at 2 grade, number 1 increase, maximum number limited to 4
				this.shootNum = Math.min(Math.floor(this.bulletLevel / 2) + 1,4);
				//The higher the bullet level, the faster the firing frequency.
				this.shootInterval = 300 - 8 * (this.bulletLevel > 8 ? 8 : this.bulletLevel);
			}
			else if(prop.propType==2)//吃血
			{
				//I've got more blood.
				this.hp+=2;
				//Increased Score
				Main.score+=1;
			}
			//The prop died.
			prop.hp=0;
			//The props disappear after they're finished and the next one is recycled.
			prop.visible=false;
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
			
			//Remove if moved outside the display area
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

		/**
		 角色射击，生成子弹
		 */		
		public function shoot():void
		{
			//Fetch Current Time
			var time:Number = Browser.now() ;
			//If the current time is longer than the next time
			if (time >this.shootTime)
			{
				//Get a range of positions to fire the bullet.
				var pos:Array=bulletPos[this.shootNum-1]
				for(var i:int=0;i<pos.length;i++)
				{
					//Update the next shot.
					this.shootTime = time + this.shootInterval ; 
					//Create a bullet from the object pool.
					var bullet: Role = Pool.getItemByClass("role",Role);
					//Initialize bullet information
					bullet.init("bullet2",1,-10,1,this.camp)
					//Role type is bullet type
					bullet.isBullet = true;
					//When the bullet disappears, it doesn't show. Re-introduction.
					bullet.visible=true;
					//Set the initial launch position.
					bullet.pos(this.x+pos[i], this.y-80);
					//Add to Role Layer
					this.parent.addChild(bullet);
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
