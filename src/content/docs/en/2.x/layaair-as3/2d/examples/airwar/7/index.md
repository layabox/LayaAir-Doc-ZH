---
title: "VII. PRINCIPAL SHOWING AND DESTROYING MATERIALS"
description: "LayaAir 2.x tutorial on VII. PRINCIPAL SHOWING AND DESTROYING MATERIALS."
slug: "layaair-as3/2d/examples/airwar/7"
draft: true
---

Most of the Aircraft Warfare games have been completed. For a shooting game, shooting bullets to destroy the enemy, seizing props is the core of the game. In this lesson, we mainly realize these two core functions.



### The protagonist shoots, making the protagonist fierce

In the previous tutorial, we put shooting into the main class main, but the main class is the main logic, there are many codes, and shooting is a behavior of the character, so in this example, we put shooting methods into the role class.

In the Role class, shoot Interval and shootTime attributes are added, and whether the character is a bullet type isBullet attribute. Then create a new method shoot ().

In the shooting method, bullets are created according to the shooting interval. The bullet object is also the role object. The difference is that it only has flight state and no injury and death state.

#### Creating Shooting Method


```

		......
		/*** Shot interval***/
		public var shootInterval: Number= 300;
		/***The next shooting time***/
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




#### Modify bleeding method

Because there is no death animation for bullets, and players' points should be increased after being destroyed by bullets. So modify the code in the lostHp () method.

* *
*Character bleeding
* /
Public function lostHp (lostHp: Number): void
{
/ / blood reduction
This. HP - = lostHp;
// Judgment by blood volume
If (this. HP > 0)
{
//If not dead, play the hit animation
This. playAction ("hit");
}else
{
// If dead, play explosion animation
// Bullets do not die
If (this. is Bullet)
{
// In the update () method, it is hidden and retrieved
This. visible = false;
}else
{
// Adding Death Animation
This. playAction ("die");
// If you hit a bloody victim, it's not a character or a bullet.
If (this. type!= "hero" & & this. is Bullet)
{
// Increase game points
Main. score ++;
}
}
}
}
After completing the above code, we need to pay special attention to adding new init () method to the role class initialization.**Isbullet = false**Otherwise, objects created from the object pool may not play death animations, and their isBullets may be true.

#### Modify the main loop of the main class

The main character shooting method is added to Main loop () and the code is modified so that the character will not shoot after death.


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


After modifying all the code, compiling and running can see the bullet created and launched! And the bullet collides with the enemy and injures or destroys the enemy. At the same time, the integrals in the UI will increase (Figure 1).

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-7-1-261f91c3.png)<br/> (Fig. 1)

### 

### Game props drop and eat props

When the bullet hits the plane and explodes, we can set up some enemy chances to drop props. There are two kinds of props in our art resources, one is to add bullet level, when the bullet level is enough, multiple bullets are fired at the same time; the other is to add blood.

#### Creating Projects Method

LostProp () method is created in Role class. Only enemy 3 type enemy aircraft can drop props. Props are also a kind of role class. The method of generating props is the same as that of generating other roles.


```

		
		/*♪ The role dies and falls ♪*/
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


#### Modifying the Callback Method of "Animation Completion"

When the character plays the death animation, the lostProp () method can be called, so we modify the onComplete () method in the Role class.

/ ***Callback method after animation completion*** /
Private function onComplete (): void
{
// If the role is not yet wide, get the role width
If (role Ani. width==0)
{
// Obtaining animated rectangular boundaries
Var bounds: Rectangle = roleAni. getBounds ();
// Role Width and Height Assignment
Role Ani. size (bounds. width, bounds. height)
}
// If the death animation is finished
If (this. action== "die")
{
// In the update () method, it is hidden and retrieved
This. Visible = false;
// Dropping props after death
This. lostProp ();
}
...


Compile and run, we went to destroy a Boss enemy 3, found props appeared! But at present we have also found problems, because props are different factions, so they will be destroyed by bullets; at the same time, the protagonists and props will fall blood after collision.

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-7-1-261f91c3.png)<br />(Figure 1)







#### Creating role eating props

In order to solve the problems, and after eating the ammunition, the bullet can be upgraded.

We need to add prop type, bullet level, the number of bullets fired at the same time, the position offset property of bullets in the Role class.

Establish a method of eating props eatProp (), and then do the collision judgment between aircraft and props in Main class main cycle.


```

		/*** prop type 0: aircraft or bullets, 1: bullet box, 2: blood bottle***/
		public var propType:int=0;
		/*** Bullet level (upgraded after OD)***/
		public var bulletLevel: Number = 0;
		/*** Number of simultaneous shots***/
		public var shootNum: Number= 1;
		/*** The bullet's deflection***/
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
			else if(prop.propType==2)//Eat blood.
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


When creating props, add propType property of props and modify lostProp () method.


```

		/*♪ The role dies and falls ♪*/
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


Modify the Role class init () method and initialize it with the prop attribute of 0.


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


After modifying the above code, we can go to the main class Main for collision judgment.



#### Judgment of Collision between Roles and Projects

Modify the collision code in the main loop of Main class and run after the modification, we find that we can eat props.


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




#### Bullet upgrade after eating props

In the role class, modify the shot() method. When the item is finished, the level of the shot will increase and the number of shots will increase. The code is as follows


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


Compiler and run the game, found that after eating two or three bullet box props, the bullet level increased, but also can launch multiple bullets at the same time (Figure 2), the attack became overexplosive!

![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-8-2-8fcecb0b.png)<br/> (Figure 2)



### Notices for Use of Object Pool

Using layaair to develop games, the creation and recycling mechanism of object pool pool is indispensable, which can reduce the cost of object creation. Especially shooting games like "Aircraft Battle" need to use object pools to quickly create a large number of bullets and planes and quickly destroy them.

For beginners, some problems are easy to cause bugs, and it is difficult to debug and find solutions. When using, please pay attention to the following points:

1. Object pools store references to recycled objects. If one of your global instances is recycled, such as hero, the hero in Aircraft Wars, it may be used by a new object, a bullet, or an enemy plane when it dies and is recycled into the object pool. If its attributes are changed, the hero will also be modified. This will cause some inexplicable bugs in the game, so it is recommended that global objects not be recycled into the object pool.

2. Property must be reinitialized according to the object created by the object pool. For example, when enemy planes and bullets die, their visibles are false, and isBullets of bullets are true, but isBullets of enemy aircraft roles need to be false. When you create new objects, you need to reinitialize the modified attributes. If you forget to modify, you will have problems using some of their logical parts.

For example, when judging whether a character plays a death animation, use isBullet to judge that if it is an enemy aircraft, the death animation needs to be played. But if it's an enemy plane created with a bullet recycling object, then isBullet is true and isBullet is not initialized, it will be mistaken for a bullet and will not play death animation.

Of course, there is another way to create recycling, identify and classify bullets and aircraft, write a few more lines of code to avoid logical vulnerabilities.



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




### All the code of the Role class:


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
		
		/*** Shot interval***/
		public var shootInterval: Number= 300;
		/***The next shooting time***/
		public var shootTime: Number= 300;
		/*** Is it a bullet***/
		public var isBullet:Boolean = false;
		
		/**** Type of prop 0: Aircraft or ammunition, 1: Bulletbox, 2: Blood Bottle***/
		public var propType:int=0;
		/*** Bullet level (upgraded after OD)***/
		public var bulletLevel: Number = 0;
		/*** Number of simultaneous shots***/
		public var shootNum: Number= 1;
		/*** The bullet's deflection***/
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
				this.lostProp();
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
		
		/*♪ The role dies and falls ♪*/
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
			else if(prop.propType==2)//Eat blood.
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
