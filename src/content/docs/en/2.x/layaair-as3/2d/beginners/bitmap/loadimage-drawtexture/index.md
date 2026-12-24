---
title: "Display and Switch Pictures"
description: "LayaAir 2.x tutorial on Display and Switch Pictures."
slug: "layaair-as3/2d/beginners/bitmap/loadimage-drawtexture"
draft: true
---

> Picture display is the basis of game development. This article introduces two methods of displaying pictures, Sprite. loadImage and Graphics. drawTexture, from API to examples.

## 1. Displaying and Switching Pictures by Loading Image Method

### 1.1 Overview of the loadImage API

Searching for laya. display. Sprite in the API document, you can find the loadImage () method. As shown in Figure 1, let's familiarize ourselves with the parameters of this method.

![Figure 1](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-1-fbc2b2ca.png)<br/> (Fig. 1)

### 1.2 An example of loading images with loadImage

Create a Main.as entry class and set it to the default application (Flash Builder is recommended). Write the following code:


```java

package
{
	import laya.display.Sprite;
	
	public class Main
	{
		public function Main()
		{
			//Initialize stage
			Laya.init(1334,750);                
			
			//Set the stage background color
			Laya.stage.bgColor  = "#ffffff"
			
			var img:Sprite = new Sprite();                  
			//Loading pictures with coordinates at 100,50.
			img.loadImage("res/img/monkey1.png"); 
			//Add to stage
			Laya.stage.addChild(img);
		}
	}
}
```


In the sample code, "`100,50`” It is the display coordinate information of the picture. The example code runs as shown in Figure 2-1:

![Figure 2-1](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-2-1-51ef7c07.png)<br/> (Figure 2-1)

### 1.3 Examples of switching pictures with loadImage

Switching pictures is based on displaying pictures, adding empty drawing, and then getting new picture resources through code logic to redraw. Specific code description can refer to code annotations and API, combined with the example running experience.

Next, we modify the code in the Main. as entry class as follows:


```java

package
{
	import laya.display.Sprite;
	
	public class Main
	{
        //Path to image resources to switch
		private var monkey1:String = "res/img/monkey1.png";
		private var monkey2:String = "res/img/monkey2.png";
      	//Toggle Status
		private var flag:Boolean = false;
      
		private var img:Sprite;
		
		public function Main()
		{
			//Initialize stage
			Laya.init(1334,750);                
			//Set the stage background color
			Laya.stage.bgColor = "#ffffff"                        
			
			img = new Sprite();                        
			
			//Displays the picture drawn
			switchImg();
			
			//Listen to the click event in the picture area on switchImg, trigger and execute switchImg toggle the image
			img.on("click",this,switchImg);
			
			//Add pictures to stage
			Laya.stage.addChild(img);                        
		}
		
		
		private function switchImg(e:*=null):void
		{                        
			//Empty Pictures
			img.graphics.clear();
			
			//Get the image resource path to switch
			var imgUrl:String = (flag = !flag)? monkey1:monkey2;
			
			//Loading pictures with coordinates at 100,50.
			img.loadImage(imgUrl);
			
		}
	}
}
```


The effect of running the code is shown in Figure 2-2.

![Figure 2-2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-2-2-70d86b3f.gif)<br/> (Motion 2-2)







## 2. Display and Switch Pictures by DraTexture Method

### 2.1 DraTexture API Overview

Searching for laya. display. Graphics in API documents can find the drawTexture () method. In addition, you need to understand the load () method and getRes () method in laya. net. Loader Manager, and the create () method in laya. utils. Handler. The parameters of each method are shown in Figures 3, 4, 5 and 6.

![Figure 3](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-3-1a2a12b4.png)<br/> (Figure 3)

![Figure 4](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-4-747e8486.png)<br/> (Figure 4)

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-5-da8a05c2.png)< br / > (Figure 5)

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-6-7e59ddba.png)<br/> (Fig. 6)



### 2.2 Examples of loading and displaying pictures with drawTexture

The loadImage () method can load external image resources in real time, or read image resources from the buffer. The drawTexture () method must first load the image, then draw it and add it to the stage, so it needs to be used in the sample code to load the image resources.（`Laya.loader.load()`) and callback（`Handler.create()`) Here we show a picture through simple sample code loading. Please see the comment section of the code and the related API instructions.

Create a Main.as entry class and set it to the default application (Flash Builder is recommended). Write the following code:


```java

package
{
	import laya.display.Sprite;
	import laya.utils.Handler;
	
	public class Main
	{
		private var monkey2:String = "res/img/monkey2.png";
		public function Main()
		{
			//Initialize stage
			Laya.init(1334,750);                
			//Set the stage background color
			Laya.stage.bgColor = "#ffffff"                        
			
			//Loading of photo resources first, drawing of pictures by echo and adding to the stage after loading of images successfully
			Laya.loader.load(monkey2,Handler.create(this,graphicsImg));          
		}
		
		private function graphicsImg():void
		{
			var img:Sprite = new Sprite();
			//Get a picture resource, draw to canvas
			img.graphics.drawTexture(Laya.loader.getRes(monkey2),100,50);
			
			//Add to stage
			Laya.stage.addChild(img);
		}
		
	}
}
```


The code runs as shown in Figure 7-1.

![Figure 7-1](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-7-1-411aeb84.png)< br / > (Figure 7-1)





### 2.3 Examples of switching pictures with drawTexture

Switching pictures is based on displaying pictures, adding empty drawing, and then getting new picture resources through code logic to redraw. Specific code description can refer to code annotations and API, combined with the example running experience.

Next, we modify the code in the Main. as entry class as follows:


```java

package
{
	import laya.display.Sprite;
	import laya.resource.Texture;
	import laya.utils.Handler;
	
	public class Main
	{
		private var monkey1:String = "res/img/monkey1.png";
		private var monkey2:String = "res/img/monkey2.png";
		private var flag:Boolean = false;
		private var img:Sprite;
		
		public function Main()
		{
			//Initialize stage
			Laya.init(1334,750);            
			//Set the stage background color
			Laya.stage.bgColor        = "#ffffff"                        
			
			//Load multiple pictures, draw pictures by echo and add to the stage after successful loading of photo resources
			Laya.loader.load([monkey1,monkey2],Handler.create(this,graphicsImg));                
		}
			
		
		private function graphicsImg(e:*=null):void
		{
          	//Create an example
			img = new Sprite();      
          	//Add to stage
			Laya.stage.addChild(img);                  
			
			//Show initial drawings
			switchImg();			
          
			//Listen to click events in the picture area of switchImg, trigger and execute switchImg toggles.
			img.on("click",this,switchImg);			

			//Set Image Coordinates
			img.pos(100,50);
			
		}
		
		private function switchImg(e:*=null):void
		{                        
			//Empty Drawing
			img.graphics.clear();
			
			//Get the image resource path to switch
			var imgUrl:String = (flag = !flag)? monkey2:monkey1;
			//Get Picture Resources
			var texture:Texture = Laya.loader.getRes(imgUrl);
			//Draw Textures
			img.graphics.drawTexture(texture);                        
			//Set texture width
			img.size(texture.width, texture.height);        
			
		}
	}
}
```


The code runs as shown in Figure 7-2.


![Figure 7-2](/zh/2.x/layaair-ts/2d-beginners-bitmap-loadimage-drawtexture-7-2-d3f352e7.gif)<br/> (Figure 7-2)
