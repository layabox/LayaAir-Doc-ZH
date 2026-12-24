---
title: "Set Mask Properties"
description: "LayaAir 1.x documentation for Set Mask Properties."
slug: "layaair-js/2d/beginners/bitmap/mask"
draft: true
---

> Can set an object ( bitmap and vector diagram), and then apply the mask according to the object shape.
>



## A. Introduction to mask API

　　The mask attribute is located in the [laya.display.Sprite](/docs/en/1.x/api/Sprite.html)  API, and the description of the property  is shown in Figure 1:

![1](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-1-db274273.jpg)<br />(Picture 1)



## B. simple example of the mask

### 1. We first use LayaAir engine to display a bitmap

Create a MaskDemo.js entry class and set it as the default application, write the code as follows:

```javascript
(function()
{
  	var Sprite = Laya.Sprite;
	var Texture = Laya.Texture;
  	var Handler = Laya.Handler;

  	var Res;
	var img;
	(function()
	{
			Laya.init(1136,640);
			//Set the stage background color
			Laya.stage.bgColor = "#ffffff"      
			//Asset path
			Res = "res/img/monkey1.png";		
			//Loading of photo resources first, drawing of pictures by echo and adding to the stage after loading of images successfully
			Laya.loader.load(Res,Handler.create(this,graphicsImg));   
		})();
		
		function graphicsImg()
		{
			img = new Sprite();
			//Get a picture resource, draw to canvas
			img.graphics.drawTexture(Laya.loader.getRes(Res),150,50);
			//Add to stage
			Laya.stage.addChild(img);
		}
})();
```

Compile operation results shown in Figure 2:

![Figure 2](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-2-16343c5c.jpg)<br />(Picture 2)

### 2.2 Create a circular mask area

Creates a circular mask area through code. With the mask property, you can achieve display effects. Keep looking at the code and annotations, we will modify the 2.1  sample code to the following one :

```javascript
(function()
{
  	var Sprite = Laya.Sprite;
	var Texture = Laya.Texture;
  	var Handler = Laya.Handler;

  	var Res;
	var img;
	(function()
	{
			Laya.init(1136,640);
			//Set the stage background color
			Laya.stage.bgColor = "#ffffff"      
			//Asset path
			Res = "res/img/monkey1.png";		
			//Loading of photo resources first, drawing of pictures by echo and adding to the stage after loading of images successfully
			Laya.loader.load(Res,Handler.create(this,graphicsImg));   
		})();
		
		function graphicsImg()
		{
			img = new Sprite();
			//Get a picture resource, draw to canvas
			img.graphics.drawTexture(Laya.loader.getRes(Res),150,50);
			//Add to stage
			Laya.stage.addChild(img);
			
			//Create Mask Object
			var cMask = new Sprite();
			//Draw a circular mask area
			cMask.graphics.drawCircle(80,80,50,"#ff0000");
          	//Coordinate the position of the circle
			cMask.pos(120,50);
         
         	//To achieve mask effect on the img display object
			img.mask = cMask;
			
		}
})();
```

Operational results shown in Figure 3:

![Figure 3](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-3-32898650.jpg) <br />(Picture 3)

By comparing the code, we found that the implementation mask is simple. Now we will assign the created display object cMask to mask object property of the img object.





## C. set the mask in LayaAirIDE

> In addition to setting the mask directly in the code, you can also easily set the mask for the object through LayaAirIDE. Here we follow the steps instructions.

1. Create a UI page `maskDemo.ui`, import the resource. *(for further details implementation, please refers to the IDE section in UI creation and resource import related documents)*



2. Drag a `Image` component into the scene editing area in the resource panel, as shown in Figure 4

![Figure 4](/zh/1.x/layaair-as3/2d-beginners-bitmap-mask-4-8722d577.jpg) <br /> (Picture 4)



3.  double click into the Image component and then drag  component panel into the  Sprite component, as shown in figure 5.

![Figure 5](/zh/1.x/layaair-as3/2d-beginners-bitmap-mask-5-d1ae3a18.jpg) <br /> (Picture 5)





4. Select the `Sprite`component, in the right properties panel,set the common attribute `renderType` to `mask`, as shown in Figure 6.

![Figure 6](/zh/1.x/layaair-as3/2d-beginners-bitmap-mask-6-11dc57a5.jpg) <br /> (Picture 6)



5. double-click into the `Sprite` component,  and then drag the component panel into a `Graphics` circular to adjust the location and size. The hierarchy is shown in figure 7.

![Figure 7](/zh/1.x/layaair-as3/2d-beginners-bitmap-mask-7-d42a14a8.jpg) <br /> (Picture 7)



6. Double-click in any blank area of the editing to exit the `Image` component, you can see the effect of the mask, as shown in Figure 8.

![Figure 8](/zh/1.x/layaair-as3/2d-beginners-bitmap-mask-8-3575a039.jpg) <br /> (Picture 8)





## D. Apply the mask of the LayaAirIDE settings in the project

### 1. release UI

　　In the IDE interface, press `F12` to publish the mask effect of the UI page, will be generated in the `src/ui`directory UI class, and `bin/h5/res/atlas` directory under the Atlas file, as shown in Figure 9.

![Figure 9](/zh/1.x/layaair-js/2d-beginners-bitmap-mask-9-1916725c.jpg) <br />(Picture 9)



### 4.2 use the IDE to generate the class and Atlas, to achieve mask effect

　　Create an entry class `Main.js`, encoded as follows:

```javascript
(function()
{
  	var Loader = Laya.Loader;
  	var Handler = Laya.Handler;
	
(function()
	{
			//Initialize stage
			Laya.init(1136,640);
			//Set the stage background color
			Laya.stage.bgColor = "#ffffff"    
				
			//Load Atlas resources, load successful and add to stage
			Laya.loader.load("res/atlas/ui.atlas",Handler.create(this,onLoaded));
			
		}})();
		
		function onLoaded()
		{
			var cMask = new maskDemoUI();
			Laya.stage.addChild(cMask);
		}
}})();
```

Operational results shown in Figure 10, we quickly achieve the effect of the mask.

![Figure 10](/zh/2.x/layaair-ts/2d-beginners-bitmap-mask-10-be3187ec.jpg) <br /> (Picture 10)
