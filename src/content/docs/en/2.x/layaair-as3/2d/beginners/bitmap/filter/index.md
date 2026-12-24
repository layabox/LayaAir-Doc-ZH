---
title: "Set up filter"
description: "LayaAir 2.x tutorial on Set up filter."
slug: "layaair-as3/2d/beginners/bitmap/filter"
draft: true
---

> LayaAir engine provides three effects: color filter, light (or shadow) filter and blur filter. Among them, the color filter supports canvas and webgl mode, while the luminous filter and blur filter only support webgl mode due to their high performance consumption.



## 1. Setting up color filters

### 1.1 Color Filter API

The color filter class, ColorFilter, is located in the laya. filters package and changes the color channels by specifying a matrix (* arranged into 4 x 5 matrices *).

click[laya.filters.ColorFilter ](/docs/en/2.x/api/ColorFilter.html)Check the API instructions.



### 1.2 Setting Color Filter

If you want to set a color filter for a bitmap, you need to set a color matrix first, and then create an example of a color filter using the ColorFilter method, as shown in the following code:


```java

			//Group of 20 items (staffed into 4 x 5 matrices), red
			var redMat:Array = 
				[
					1, 0, 0, 0, 0, //R
					0, 0, 0, 0, 0, //G
					0, 0, 0, 0, 0, //B
					0, 0, 0, 1, 0, //A
				];

			//Create a color filter object, red
			var redFilter:ColorFilter = new ColorFilter(redMat);
```


Finally, the color filter effect is superimposed on the bitmap through the filter attribute of Spriter. Next, we create a main.as entry class and set it as the default application (flashbuilder is recommended). The code is as follows:


```java

package
{
	import laya.display.Sprite;
	import laya.display.Stage;
	import laya.filters.ColorFilter;
	import laya.resource.Texture;
	import laya.utils.Browser;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	
	public class Main
	{
		private const ApePath:String = "res/img/monkey1.png";

		private var apeTexture:Texture;

		public function Main()
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(Browser.clientWidth, Browser.clientHeight, WebGL);

			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			Laya.stage.alignH = Stage.ALIGN_CENTER;

			Laya.stage.scaleMode = "showall";
			Laya.stage.bgColor = "#232628";

			Laya.loader.load(ApePath, Handler.create(this, setup));
		}

		private function setup(e:*=null):void
		{
			normalizeApe();
			makeRedApe();
			grayingApe();
		}

		private function normalizeApe():void
		{
			var originalApe:Sprite = createApe();
			
			apeTexture = Laya.loader.getRes(ApePath);
			originalApe.x = (Laya.stage.width - apeTexture.width * 3) / 2;
			originalApe.y = (Laya.stage.height - apeTexture.height) / 2;
		}

		private function makeRedApe():void
		{
			//Group of 20 items (staffed into 4 x 5 matrices), red
			var redMat:Array = 
				[
					1, 0, 0, 0, 0, //R
					0, 0, 0, 0, 0, //G
					0, 0, 0, 0, 0, //B
					0, 0, 0, 1, 0, //A
				];

			//Create a color filter object, red
			var redFilter:ColorFilter = new ColorFilter(redMat);

			// Apes.
			var redApe:Sprite = createApe();
			redApe.filters = [redFilter];

			var firstChild:Sprite = Laya.stage.getChildAt(0) as Sprite;
			redApe.x = firstChild.x + apeTexture.width;
			redApe.y = firstChild.y;
		}
		
		private function grayingApe():void
		{
			//Clusters of 20 items (in 4 x 5 matrices), ash graphs
			var grayscaleMat:Array = [
				0.3086, 0.6094, 0.0820, 0, 0, 
				0.3086, 0.6094, 0.0820, 0, 0, 
				0.3086, 0.6094, 0.0820, 0, 0, 
				0, 0, 0, 1, 0];
			
			//Creates a color filter object, ash map
			var grayscaleFilter:ColorFilter = new ColorFilter(grayscaleMat);
			
			// Greydo gorillas.
			var grayApe:Sprite = createApe();
			grayApe.filters = [grayscaleFilter];

			var secondChild:Sprite = Laya.stage.getChildAt(1) as Sprite;
			grayApe.x = secondChild.x + apeTexture.width;
			grayApe.y = secondChild.y;
		}

		private function createApe():Sprite
		{
			var ape:Sprite = new Sprite();
			ape.loadImage(ApePath);
			Laya.stage.addChild(ape);
			
			return ape;
		}
	}
}
```


In the code above, we create an original bitmap, a red filter effect bitmap, and a gray filter effect bitmap. The operation effect is shown in Figure 1:

![Figure 1](/zh/2.x/layaair-as3/2d-beginners-bitmap-filter-1-e91271c9.png)<br/> (Fig. 1)





## 2. Setting up Luminescent and Shadow Filters

### 2.1 Luminescent Filter API

The GlowFilter class is located in the laya. filters package. It can also be used as a shadow filter by adjusting the light-emitting offset angle. The parameter description is shown in Figure 2. Note: This filter only supports WebGL mode.

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-filter-2-46be25ad.png)<br/> (Figure 2)

click[laya.filters. GlowFilter](/docs/en/2.x/api/GlowFilter.html)Check the API instructions.



### 2.2 Setting up Luminescent Filter and Shadow Filter

The settings of luminous and shadow filters are relatively simple. We can see the effect of the example directly by encoding.

First, create a Main.as entry class and set it to the default application (Flash Builder is recommended). Write the following code:


```java

package
{
	import laya.display.Sprite;
	import laya.filters.GlowFilter;
	import laya.webgl.WebGL;

	public class Main
	{
		public function Main()
		{
			//Initialize stage
			Laya.init(1334,750,WebGL);                
			//Set the stage background color
			Laya.stage.bgColor  = "#ffffff";
			
			//Original Bitmap
			createImg(100,50);			
			//Light Filter
			creteGlowFilter();			
			//Shadow Filter
			createShadeFilter();
		}
		
		/**Creating the luminous filter bitmap**/
		private function creteGlowFilter():void
		{			
			//Create a light filter
			var glowFilter:GlowFilter = new GlowFilter("#ff0000", 15, 0, 0)
			//Create bitmaps at coordinates 280,50
			var img:Sprite = createImg(280,50); 		
			//Add a light filter
			img.filters = [glowFilter];
			
		}	
		
		
		/**Create shadow filter bitmap**/
		private function createShadeFilter():void
		{
			//Create Shadow Filter
			var glowFilter:GlowFilter = new GlowFilter("#000000", 8, 8, 8)
			//Create bitmap at coordinates 46050
			var img:Sprite = createImg(460,50);			
			//Add Shadow Filter
			img.filters = [glowFilter];				
		}
		
		/**Create bitmap**/
		 private function createImg(w:int,h:int):Sprite
		{
			 var Img:Sprite = new Sprite(); 			 
			 //Add to stage
			 Laya.stage.addChild(Img);   			 
			 //Loading pictures with coordinates at 100,50.
			 Img.loadImage("res/img/monkey1.png",w,h); 			 
			 return Img;
		}
	}
}
```


In the code above, we create an original bitmap, a light-emitting filter effect bitmap, and a shadow filter effect bitmap. The operation effect is shown in Figure 3.

![Figure 3](/zh/2.x/layaair-as3/2d-beginners-bitmap-filter-3-163bcdda.png)<br/> (Figure 3)



## 3. Setting up a Fuzzy Filter

### 3.1 Brief Introduction of Fuzzy Filter API

BlurFilter is located in laya. filters package. By adjusting the strength parameter to set the intensity of the blurred filter, the greater the value, the more blurred the filter. The parameter description is shown in Figure 4. Note: This filter only supports WebGL mode.

![Figure 4](/zh/2.x/layaair-ts/2d-beginners-bitmap-filter-4-7473738b.png)< br / > (Figure 4)

click[laya.filters. BlurFilter](/docs/en/2.x/api/BlurFilter.html)Check the API instructions.



### 3.2 Setting up Fuzzy Filter

The setting of the blur filter is relatively simple. Create an example of the blur filter, then set the blur intensity and superimpose it on the bitmap. We can see the effect of the example directly by coding.

First, create a Main.as entry class and set it to the default application (Flash Builder is recommended). Write the following code:


```java

package 
{
	import laya.display.Sprite;
	import laya.display.Stage;
	import laya.filters.GlowFilter;
	import laya.resource.Texture;
	import laya.utils.Browser;
	import laya.utils.Handler;
	import laya.webgl.WebGL;
	import laya.filters.BlurFilter;
	
	public class Main{
		private const apePath:String = "res/img/monkey1.png";

		private var ape:Sprite;
        private var ape2:Sprite;

		public function Main() 
		{
			// Switch to Canvas automatically when WebGL is not supported
			Laya.init(Browser.clientWidth, Browser.clientHeight,WebGL);

			Laya.stage.alignV = Stage.ALIGN_MIDDLE;
			Laya.stage.alignH = Stage.ALIGN_CENTER;

			Laya.stage.scaleMode = "showall";
			Laya.stage.bgColor = "#aabbcc";

			Laya.loader.load(apePath, Handler.create(this, setup));
		}

		private function setup(tex:Texture):void
		{
			createApe();
			createBlurFilter();
            
		}

		private function createApe():void
		{
			ape = new Sprite();
			ape.loadImage(apePath);

            ape2 = new Sprite();
			ape2.loadImage(apePath);

			var texture:Texture = Laya.loader.getRes(apePath);
			ape.x = (Laya.stage.width - texture.width) / 2 -100;
			ape.y = (Laya.stage.height - texture.height) / 2;

            ape2.x = (Laya.stage.width - texture.width) / 2 +100;
			ape2.y = (Laya.stage.height - texture.height) / 2;
            
			Laya.stage.addChild(ape);
            Laya.stage.addChild(ape2);
		}

		private function createBlurFilter():void
		{
			//Create Blur Filter Example
			var blurFilter:BlurFilter = new BlurFilter();
			//Set Fuzzy Filters
			ape2.filters = [blurFilter];
		}

    
	}
}
```


In the code above, we created an original bitmap, a blurred filter effect bitmap. The operation effect is shown in Figure 5.

![Figure 5](/zh/2.x/layaair-as3/2d-beginners-bitmap-filter-5-40724176.png)< br / > (Figure 5)
