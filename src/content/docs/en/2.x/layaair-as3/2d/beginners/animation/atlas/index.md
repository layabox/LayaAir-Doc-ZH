---
title: "Atlas animation"
description: "LayaAir 2.x tutorial on Atlas animation."
slug: "layaair-as3/2d/beginners/animation/atlas"
draft: true
---

### 1. Overview of Atlas Animation

In game development, the use of animation is ubiquitous. LayaAir engine provides a powerful animation class, which can use a variety of animation resources to generate game animation.

We can use LayaAir IDE to create timeline animations to generate suffixes called“`.ani`” Animation resources can also be packaged in an atlas to create a suffix named“`.atlas`” Atlas resources are then assigned to the animation class to load and use.

This article will introduce the way of making Atlas animation. As shown in Figure 1, the common operation of atlas animation is realized in the example.

![Figure 1.gif](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-1-af579d2f.gif)<br/> (Fig. 1)



### 2. Playing Atlas Animation

#### 2.1 Atlas Resource Preparation

The animation atlas resources need to pay attention to some situations. For example, because of the large number of frames in character animation, it is generally a set of character graphs and a resource, which are named according to the action name plus the frame number (Figure 2).

![Photo 2.png](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-2-4adc597a.png)<br/> (Figure 2)

**Tips**:

## - The Atlas Packaging Tool in IDE will pack each catalog into one atlas. For details, refer to the document "Atlas Production and Use Details"Special effects animation can be combined into an atlas resource (placed in a directory) because of the small number of special effects per frame.

After packaging through IDE, three files are generated, namely ". atlas", "json", "png" (Figure 3). Animation obtains image resources by loading'.atlas'or'.json' files. It is recommended to use the ". Atlas" file (* you do not need to add type setting code *).

![Photo 3.png](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-3-0313cda8.png)<br/> (Figure 3)



#### 2.2 loading animation atlas resources

adopt`laya.display.Animation`Class`loadAtlas()`Method loads the character's cartoon resources. The basic description of this method is shown in Figure 4.

![Figure 4](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-4-6d79df51.png)<br/> (Figure 4)

##### Sample code:

Create the entry document class AtlasAniDemo.as and write the following code:


```java

package
{
import laya.display.Animation;
	import laya.display.Stage;
	import laya.maths.Rectangle;
	import laya.net.Loader;
	import laya.utils.Browser;
	import laya.utils.Handler;
	import laya.webgl.WebGL;

	public class HelloLayabox
	{
		private const AniConfPath:String = "../../../../res/role.atlas";
		private var roleAni:Animation;
		public function HelloLayabox()
		{

			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(Browser.clientWidth, Browser.clientHeight, WebGL);

			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			Laya.stage.alignH = Stage.ALIGN_CENTER;

			Laya.stage.scaleMode = "showall";
			Laya.stage.bgColor = "#232628";

            roleAni = new Animation();

			Laya.loader.load(AniConfPath, Handler.create(this, onLoaded), null, Loader.ATLAS);
		}
		
		private function onLoaded(_e:*=null):void
		{
		
			
            Animation.createFrames(aniUrls("die",6),"dizziness");

            roleAni.play(0,true,"dizziness");
			
			Laya.stage.addChild(roleAni);
		}
        /**
         * Create an animated url array (artistic resource address array)
         * Name of the action @param aniName to generate url
         * @paramength the index value of the last frame of the animation,
         */        
        private function aniUrls(aniName:String,length:int):Array
        {
            var urls:Array=[];
            for(var i:int=0;i<length;i++)
            {
                //Animation resource path to match the resource designation before the animation set is packed
                urls.push("role/" + aniName + i + ".png")
            }
            return urls;
        }
	}
}
```


Run the code, as shown in Figure 5. The animation has been loaded onto the stage and is not played by default.

![Figure 5](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-5-32ac09bc.png) 


(Fig. 5)

#### 2.3 Play Atlas Animation

After loadAtlas () method is used to load the set animation, the play () method is needed to play it. The API parameters of the play () method are illustrated in Figure 6.

![Photo 6.png](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-6-f7bdfadd.png)<br/> (Fig. 6)

We continue with the previous example by adding play () to the onLoaded method.

The code in the onLoaded method is as follows


```java

private function onLoaded():void
{
  //Add to stage
  Laya.stage.addChild(roleAni);
  //Play Animation
  roleAni.play();	
}
```


Run the complete code as shown in Figure 7

![Motion chart 7](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-7-d482c89c.gif) 


(Fig. 7)

#### 2.4 Create animation templates with createFrames to play the animations specified in the atlas.

If the atlas is a separate sequence frame animation, play () can be played directly. However, to package multiple animations into one atlas, if you want to play the specified animation, you need to create an animation template. The method of animation template is`Animation.createFrames()`As shown in Figure 8.

![Photo 8](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-8-fb7627e4.png)<br/> (Figure 8)

##### The Role of Creating Animation Templates

Let's review`play()`The third parameter of the method`name`。 When we create a group of animation resources in the atlas as animation templates and give them names,`play()`The name parameter of the method can use the name of the animation template, and then specify the name of the animation template to play the specified animation.

Now let's continue with the previous example by creating animation templates to achieve the Vertigo effect of playing only the atlas.

The code is as follows:


```java

package
{
	import laya.display.Animation;
	import laya.utils.Handler;
	import laya.webgl.WebGL;

	public class AtlasAniDemo
	{
		private var roleAni:Animation; 
		public function AtlasAniDemo()
		{
			//Initialize stage
			Laya.init(1334, 750, WebGL);
			
			//Create Animation Example
			roleAni = new Animation();
			// Load animated atlases, implement echo methods when loaded successfully
			roleAni.loadAtlas("res/atlas/role.atlas",Handler.create(this,onLoaded));	

		}
		
		private function onLoaded():void
		{
			//Add to stage
			Laya.stage.addChild(roleAni);
			
			//Create animated templateddizzins
			Animation.createFrames(aniUrls("die",6),"dizziness");
			//Play animated on loop
			roleAni.play(0,true,"dizziness");	
		}
		
		
		/**
		 * Create an animated url array (artistic resource address array)
		 * Name of the action @param aniName to generate url
		 * @paramength the index value of the last frame of the animation,
		 */		
		private function aniUrls(aniName:String,length:int):Array
		{
			var urls:Array=[];
			for(var i:int=0;i<length;i++)
			{
				//Animation resource path to match the resource designation before the animation set is packed
				urls.push("role/" + aniName + i + ".png")
			}
			return urls;
		}
	}
}
```


The effect of the code is shown in Figure 9. Only the action of setting the animation template in the atlas is played.

![Figure 9](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-9-7521661e.gif) 


(Fig. 9)

Tips: Although each set of actions is packaged separately into an atlas, they can also be played directly. However, for less action animation resources to make a separate atlas, it will increase the load of resources and increase the consumption of game performance. So it is recommended to pack a small number of animations into a single atlas and then call them separately.



#### 2.5 Play animations specified in the atlas directly with loadImages

In addition to using static methods`createFrames()`In addition to creating animation templates, loadImages () can also be used to achieve vertigo animation effects specified in the playback atlas. Let's take a look first.`loadImages()`Method parameters are described as shown in Figure 10.

![Figure 10](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-10-25aeac38.png) 


(FIG. 10)

Because loadImages () creates an animation template, URLs receive a collection of image addresses, so we need to load the atlas file first using Laya. loader. load (). Let's look directly at the sample code and comments.


```java

package
{
	import laya.display.Animation;
	import laya.utils.Handler;
	import laya.webgl.WebGL;


	public class AtlasAniDemo
	{
		private var roleAni:Animation; 
		public function AtlasAniDemo()
		{
			//Initialize stage
			Laya.init(1334, 750, WebGL);		
			//Playback method after loading animated Atlas
			Laya.loader.load("res/atlas/role.atlas", Handler.create(this,onLoaded));

		}
		
		private function onLoaded():void
		{		
            //Create Animation Example
			roleAni = new Animation();
			//Add to stage
			Laya.stage.addChild(roleAni);
			
			//Loads animated resources through arrays and then plays directly by play. Since the roadImages method returns the Animation object itself, it is possible to use the word "loadImages (...).play (...)" directly.
			roleAni.loadImages(aniUrls("move",6)).play();
		}
		
		
		/**
		 * Create an animated url array (artistic resource address array)
		 * Name of the action @param aniName to generate url
		 * @paramength the index value of the last frame of the animation,
		 */		
		private function aniUrls(aniName:String,length:int):Array
		{
			var urls:Array=[];
			for(var i:int=0;i<length;i++)
			{
				//Animation resource path to match the resource designation before the animation set is packed
				urls.push("role/" + aniName + i + ".png")
			}
			return urls;
		}
	}
}
```


The code operation effect is shown in Figure 11.

![Figure 11](/zh/2.x/layaair-ts/2d-beginners-animation-atlas-11-4d7715cd.gif) 


(FIG. 11)

**Tips**:

## - The loadImage method can also create animation templates, such as rewriting the load and play above to`roleAni.loadImages(aniUrls("move",6),"walk").play();`The value of the second parameter "walk" is the name of the animation template (* key*).When used many times, using animation templates can save CPU overhead, but if used only occasionally or once, do not use animation templates, because saving CPU overhead is at the expense of a certain amount of memory overhead.



### 3. Other Descriptions

#### 3.1 API

This article introduces the common API of Atlas Animation, and you can see the API documentation about other animation attributes:

Animation playback base class:

[https://layaair.ldc.layabox.com/api/?category=Core&class=laya.display.AnimationPlayerBase](https://layaair.ldc.layabox.com/api/?category=Core&class=laya.display.AnimationPlayerBase)

Animation class:

[https://layaair.ldc.layabox.com/api/?category=Core&class=laya.display.Animation](/docs/en/2.x/api/Animation.html)



#### 3.2 IDE Making Atlas Animation

With regard to atlas animation, you can use the Animation component directly when designing UI in IDE. In this way, the visual part will be more intuitive. About the IDE production part of the Atlas Animation, you can see`Animation Component Properties Detailed`as well as`Animation of the Atlas with LayaAirIDE`These two documents.
