---
title: "VIII. Gate Upgrade and Sound Playing"
description: "LayaAir 2.x tutorial on VIII. Gate Upgrade and Sound Playing."
slug: "layaair-as3/2d/examples/airwar/8"
draft: true
---

Through the learning and production of the last few lessons, the core functions of "airplane war" are all completed. In order to achieve more interesting and experience of the game, we add the level upgrade function in this lesson, so that the difficulty of the game gradually increases, and the players'sense of achievement is stronger. Then add sound effects to play, and the game experience will be better.



### Upgraded levels make the game more difficult

The higher the level, the better the player controls. With the upgrade of the level, the amount of blood of enemy planes will be increased, the time of creating enemy planes will be shortened, the flying speed of enemy planes will be accelerated, and the number of enemy planes will gradually increase, so that the difficulty of the game will increase.

#### Adding checkpoint-related attributes

Add level-related attributes to the Main class. CreateTime, speedUp, hpUp, numUp, level UpScore.


```

		//Game level upgrade properties
		/*** Enemy refreshing acceleration****/
		private var createTime:Number = 0;
		/*** Enemy speed up***/
		private var speedUp:Number = 0;
		/*** Enemy blood increase ***/
		private var hpUp:Number = 0;
		/*** Enemy numbers up ***/
		private var numUp:Number = 0;
		/*** Number of accomplishments required for promotion***/
		private var levelUpScore: Number = 10;
```




#### Calculating method of creating level upgrade

Add the game upgrade method levelUp () to the main class.


```

		/**
		 游戏升级计算
		 */
		private function levelUp():void
		{
			if(score>levelUpScore)
			{
				//Level level up.
				level++;
				//Role blood increased, max 30.
				hero.hp=Math.min(hero.hp+level*1,30);
				//The higher the level, the shorter the enemy is created.
				createTime = level < 30 ? level * 2 : 60;
				//The higher the level, the higher the speed the enemy will fly.
				speedUp = Math.floor(level / 6);
				//The higher the level, the higher the enemy blood.
				hpUp = Math.floor(level / 8);
				//The higher the level, the higher the number of enemy planes.
				numUp = Math.floor(level / 10);
				//Increase the next level of promotion score
				levelUpScore += level * 10;
			}
		}

```




#### Detection level upgrade in main cycle

If the character is not dead, then each frame detects whether the level is upgraded.

* *
Game Main Cycle
* /
Private function loop (): void
{
// Game Data Update
Play. Update (hero. HP, level, score)
// If the protagonist dies
If (hero.hp<=0)
{
// Delay time after the player's plane dies, after 100 frames pop up the end of the game interface
This.deathTime++.
If (this. deathTime > = 100)
{
This. deathTime = 0;
// Game End
GameOver ();
// Follow-up logic is not executed in this method
Return;
}
} Other//The protagonist is not dead
{
//Main character shooting
Hero. shoot ();
//Game upgrade calculation
This. level Up ();
}
...



#### When creating enemy aircraft, add upgrade data

When the level is upgraded, the parameters of the created enemy aircraft will change. We need to modify the code to create the enemy aircraft in the main loop of Main class.


```

			//Create enemy aircraft, add level-up data, make it harder
			//Generate small aircraft
			if (Laya.timer.currFrame % (80 - createTime) ==0)
			{
				createEnemy(0, hps[0],speeds[0] + speedUp , nums[0] + numUp);
			}
			//Generating aircraft in progress
			if (Laya.timer.currFrame % (170 - createTime * 2) == 0) 
			{
				createEnemy(1, hps[1] + hpUp * 2,speeds[1] + speedUp , nums[1] + numUp);
			}
			//Generate Boss
			if (Laya.timer.currFrame % (1000 - createTime * 3) == 0) 
			{
				createEnemy(2, hps[2] + hpUp * 6,speeds[2], nums[2]);
			}
```




#### Game initialization, reset level data

In the GameInit () method of Main class, it is necessary to reset the level data. Otherwise, after restarting, the upper level data will remain, UI display will start to increase from the previous level data, while a wave of ultra-fast, super-thick aircraft will roll over to you...


```

		/**
		 游戏中，游戏初始化
		 */
		private function gameInit():void
		{
			//Slow Animation closes. The IDE page is only available if Dialog is available
			start.close();
			
			//Reset Level Data
			//Game levels
			level=1;
			//Player Score
			score=0;
			//Enemy refreshment acceleration.
			createTime= 0;
			//Enemy speed up.
			speedUp = 0;
			//The enemy's blood is rising.
			hpUp = 0;
			//Increased number of enemies
			numUp= 0;
			//Number of accomplishments required for promotion
			levelUpScore= 10;			
			
			//Example Map Background Page
			map||=new GameMap();
			//Load to stage.
			Laya.stage.addChild(map);
			......
```


After modifying all the code, compiling and running can see that with the increase of integral score, the level of the UI level also increases. At the same time, the speed and blood of the enemy aircraft will become higher and higher, and the difficulty of the game will become greater (Figure 1). After restarting, the data was refreshed and everything was fine.

Of course, students can also adjust their upgrade data to make your game more difficult or easier.



![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-8-1-9ea9515d.png)<br/> (Fig. 1)



### Increase game sound

The addition of good music and sound effects in the game will add a lot of color to a game. In GameStart. as, we have loaded the game audio resources and copied the game sound directory to the release directory h5, so we can use it directly in this lesson.

Note: loading the sound effect in advance can reduce the sound delay.

LayaAir provides the SoundManager class for easy voice management (see API for details). Among them, playsound is used to play sound effects, such as game shooting sound, hitting sound, explosion sound, UI button sound, etc. PlayMusic is used to play background music, both of which can set a URL parameter and loops playback times.

Next, we add audio playback to the Role class

Eat prop sound effect, add code in eatProp () method


```

		/**
		 * The character eats props, blood or bullets.
		 */		
		public function eatProp(prop:Role):void
		{
			//If the caller is the main player or prop is not a prop, return
			if(this.type!="hero"||prop.propType==0) return;
			
			//Add a hardened prop sound
			SoundManager.playSound("sound/achievement.mp3");
			......
```


Launch bullet sound effect, add code in shoot () method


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
					......
					//Add to stage
					this.parent.addChild(bullet);
					//Add bullet sound
					SoundManager.playSound("sound/bullet.mp3");
				}
			}
		}
```


In the lostHp () method, a death sound playing code is added to the place where the character death animation is played.


```

		/**
		 * He lost his blood.
		 */		
		public function lostHp(lostHp:Number):void 
		{
					......
					//Add Death Animation
					this.playAction("die");
					//Add Death Sound
					if(this.type=="hero")	    SoundManager.playSound("sound/game_over.mp3");
					else		                SoundManager.playSound("sound/enemy1_die.mp3");
					......
				}
			}
		}
```


Save and compile, we found that when we fired guns, character death and eating props, there were sound effects playing. Students can also find more and better sound effect music to make your game more perfect.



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
			
		//Game level upgrade properties
		/*** Enemy refreshing acceleration****/
		private var createTime:Number = 0;
		/*** Enemy speed up***/
		private var speedUp:Number = 0;
		/*** Enemy blood increase ***/
		private var hpUp:Number = 0;
		/*** Enemy numbers up ***/
		private var numUp:Number = 0;
		/**** Number of accomplishments required for promotion***/
		private var levelUpScore: Number = 10;
		
		
		public function Main()
		{
			//Initialize engine, suggest adding WebGL mode
			Laya.init(720, 1280,WebGL);
			
			Stat.show();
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
			
			//Reset Level Data
			//Game levels
			level=1;
			//Player Score
			score=0;
			//Enemy refreshment acceleration.
			createTime= 0;
			//Enemy speed up.
			speedUp = 0;
			//The enemy's blood is rising.
			hpUp = 0;
			//Increased number of enemies
			numUp= 0;
			//Number of accomplishments required for promotion
			levelUpScore= 10;			
			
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
			}else//The lead is not dead.
			{
				//The lead shot.
				hero.shoot();
				//Game Upgrade Compute
				this.levelUp();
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
			
			//Create enemy aircraft, add level-up data, make it harder
			//Generate small aircraft
			if (Laya.timer.currFrame % (80 - createTime) ==0)
			{
				createEnemy(0, hps[0],speeds[0] + speedUp , nums[0] + numUp);
			}
			//Generating aircraft in progress
			if (Laya.timer.currFrame % (170 - createTime * 2) == 0) 
			{
				createEnemy(1, hps[1] + hpUp * 2,speeds[1] + speedUp , nums[1] + numUp);
			}
			//Generate Boss
			if (Laya.timer.currFrame % (1000 - createTime * 3) == 0) 
			{
				createEnemy(2, hps[2] + hpUp * 6,speeds[2], nums[2]);
			}

		}

		/**
		 游戏升级计算
		 */
		private function levelUp():void
		{
			if(score>levelUpScore)
			{
				//Level level up.
				level++;
				//Role blood increased, max 30.
				hero.hp=Math.min(hero.hp+level*1,30);
				//The higher the level, the shorter the enemy is created.
				createTime = level < 30 ? level * 2 : 60;
				//The higher the level, the higher the speed the enemy will fly.
				speedUp = Math.floor(level / 6);
				//The higher the level, the higher the enemy blood.
				hpUp = Math.floor(level / 8);
				//The higher the level, the higher the number of enemy planes.
				numUp = Math.floor(level / 10);
				//Increase the next level of promotion score
				levelUpScore += level * 10;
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
	import laya.media.SoundManager;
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
					//Add Death Sound
					if(this.type=="hero")	    SoundManager.playSound("sound/game_over.mp3");
					else		                SoundManager.playSound("sound/enemy1_die.mp3");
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
			//If the caller is the main player or prop is not a prop, return
			if(this.type!="hero"||prop.propType==0) return;
			
			//Add a hardened prop sound
			SoundManager.playSound("sound/achievement.mp3");
			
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
					
					//Add bullet sound
					SoundManager.playSound("sound/bullet.mp3");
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
