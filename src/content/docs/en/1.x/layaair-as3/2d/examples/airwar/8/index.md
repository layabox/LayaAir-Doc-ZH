---
title: "Level upgrades and sound playback"
description: "LayaAir 1.x documentation for Level upgrades and sound playback."
slug: "layaair-as3/2d/examples/airwar/8"
draft: true
---

Learning through the last few lessons,《Aircraft war》 all the core functions are completed. In order to achieve more interest and experience in the game, we add the upgrading function of the level to increase the difficulty of the game and make the players feel more successful. And then, with sound effects, the experience of the game will be better.



### Upgrade the card and increase the difficulty of the game

The card is upgraded by the player's integral conversion operation. The higher the level, the better the player is manipulated. With the upgrading of the gateway, the amount of enemy aircraft is increased, the time to create enemy planes is shortened, the speed of enemy planes is accelerated, and the number is increasing.

#### Increased card related attributes

Add the barrier related attributes in the Main class. createTime、speedUp、hpUp、numUp、levelUpScore.

```
		//Game level upgrade properties
		/***敌人刷新加速****/
		private var createTime:Number = 0;
		/***敌人速度提升***/
		private var speedUp:Number = 0;
		/***敌人血量提升	***/		
		private var hpUp:Number = 0;
		/***敌人数量提升	***/					
		private var numUp:Number = 0;
		/***升级等级所需的成绩数量***/
		private var levelUpScore: Number = 10;
```



#### The method of building up a card upgrade calculation

Add the game upgrade method levelUp () in the main class Main.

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



#### Checkout escalation in the main loop

If the role is not dead, then the checkout is upgraded per frame.

			/**
			 Game Master Cycle
			 */
			private function loop():void
			{
				/ / / / game data update of the Bureau
				play.update(hero.hp,level,score)
				/ / If the hero dies
				if(hero.hp<=0)
				{
					Delay after the death of the player, end of the 100-frame popup game
					this.deathTime++
					if (this.deathTime>=100)
					{
						this.deathTime=0;
						// Game over
						gameOver();
						/// Follow-up logic not implemented in this methodology
						return;
					}
				♪ And I'm not gonna die ♪
				{
					// The lead shot /
					hero.shoot();
					/ / Game Upgrade Calculating
					this.levelUp();
				}
				......



#### When you create an enemy machine, add the upgrade data

When the card is upgraded, the enemy parameters that are created will change, and we need to modify the code for creating the enemy parts in the Main class main loop.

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



#### Game initialization, reset the card data

In the Main class gameInit () method, you must reset the card data. Otherwise, after the restart, the upper level's data remain. The UI display is increasing from the previous Bureau's data. At the same time, a super fast and super heavy aircraft will run to you.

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

After modifying all the code, compile and run, we can see that with the increase of integral score, the number of level in UI is also increased. Meanwhile, the speed and volume of the enemy aircraft will also become higher and higher, and the difficulty of the game will also increase. (Fig. 1). After restarting, the data is refreshed, and everything is normal.

Of course, students can also adjust their own upgrade data to make your game more difficult, or easier.



![Mind Chart. Png](/zh/2.x/layaair-as3/2d-examples-airwar-8-1-9ea9515d.png)<br />（Picture 1）



### Increase the sound effect of the game

In the game, a good music sound will be added to the game, which will make a game more coloring. In the initial page GameStart.as, we have already loaded the sound resources of the game, and copied the game sound sound directory to the publishing directory H5, so we can use this lesson directly.

Note: early loading of sound effects can reduce the delay of sound.

LayaAir provides a SoundManager class that is convenient to manage sound (for details, see API). PlaySound is used to play sound effects such as game shooting sound, hit sound, explosion sound, UI button sound, and so on. PlayMusic is used to play background music, both of which can set a URL parameter and the number of loops playback times.

Here we add sound effects to the role Role class

Eat the sound effect of the prop, add the code in the eatProp () method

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

Launch a bullet sound, add code in the shoot () method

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

Role death sound effect, in the lostHp () method, play the role death animation to increase the dead sound performance code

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
Save and compile, we found that we had sound effects when we fired, the characters died and we ate the props. Students can also find more and better sound music to make your game more perfect.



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
			
		//Game level upgrade properties
		/***敌人刷新加速****/
		private var createTime:Number = 0;
		/***敌人速度提升***/
		private var speedUp:Number = 0;
		/***敌人血量提升	***/		
		private var hpUp:Number = 0;
		/***敌人数量提升	***/					
		private var numUp:Number = 0;
		/****升级等级所需的成绩数量***/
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
			}else//主角未死亡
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



### Role class all code:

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
					
					//Add bullet sound
					SoundManager.playSound("sound/bullet.mp3");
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
