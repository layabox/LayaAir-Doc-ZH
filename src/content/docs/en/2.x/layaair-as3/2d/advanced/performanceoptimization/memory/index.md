---
title: "Memory optimization"
description: "LayaAir 2.x tutorial on Memory optimization."
slug: "layaair-as3/2d/advanced/performanceoptimization/memory"
draft: true
---

### 1. Optimizing memory through object pool

Object pool optimization is a very important optimization method in game development, and it is also one of the important factors affecting game performance.

In the game, many objects are constantly created and removed, such as character attack bullets, creation and removal of special effects, elimination and refresh of NPC, etc. In the process of creation, performance is consumed, especially in the case of a large number of cases.

Object pool technology can solve the above problems very well. When objects are removed and disappeared, they are recycled to the object pool. When new objects are needed, they are taken out of the object pool directly.

The advantage is that it reduces the overhead of instantiating objects, allows objects to be reused repeatedly, and reduces the chances of new memory allocation and garbage collector running.

**Be careful**Object removal is not immediately erased from memory. Only when there is insufficient memory, can the garbage collection mechanism be used to empty it. It is very memory-consuming to empty it, which may lead to Katon phenomenon.**After using object pool, the garbage objects of the program will be reduced, and the running speed and stability of the program will be improved effectively.**。

#### 1.1 object pool class of layaair engine

The LayaAir engine provides object pool classes[laya.utils.Pool](/docs/en/2.x/api/Pool.html)For object storage and reuse. More commonly used are`Object Pool Creation`Method`getItemByClass()`And`Back to the object pool.`Method`recover()`。  As shown in Figure 1-1 and Figure 1-2.

![Picture 1-1](/zh/3.0/basics/performanceoptimization-memory-1.png)  


(Figure 1-1) Object pool creation method



![Photo 1-2](/zh/3.0/basics/performanceoptimization-memory-2.png)  


(Figure 1-2) Recycle to the object pool method, which puts the objects used back into the object pool.



#### 1.2 Example of using object pool optimization

The following code demonstrates how to create 100 snowflakes every 100 frames using the object pool method, remove the stage when the snowflakes move beyond the boundary or zoom less than 0, and call the Pool. recovery () method to reclaim the specified object into the object pool.


```javascript

package
{
	import laya.display.Sprite;
	import laya.display.Stage;
	import laya.ui.Image;
	import laya.utils.Pool;
	import laya.webgl.WebGL;
	
	public class PoolTest
	{
		//Time to create a new object
		private var createTime:int=0;
		
		public function PoolTest()
		{
			//Initialize Engine
			Laya.init(1136, 640,WebGL);
			//Equivalent Zoom
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Background Colour
			Laya.stage.bgColor = "#232628";
			//Frame Cycle
			Laya.timer.frameLoop(1,this,onFrame);
		}
		
		private function onFrame():void
		{
			//If the object is created at a 100-string interval
			if(createTime>=100)
			{
				//30 snowflakes per 200 frames
				for(var i:int=0;i<100;i++)
				{
                  
                    //img: Image=new Image(); / / without object pool
					//Create pictures through object pools and, if there are no corresponding objects in the object pool, execute new Image() creation according to the Image type
					var img:Image=Pool.getItemByClass("img",Image);
                  
					//Set the axis by anchor
					img.anchorX=img.anchorY=0.5;
					//Resources for Pictures
					img.skin="res/snow0.png"
					//Creates random positions above stage
					img.x=Math.random()*1136;
					img.y=Math.random()*-150;
					
					//The image in the object pool is scaled and the zoom properties are reset.
                  	//If there are other properties in the object that have been changed,
					img.scaleX=img.scaleY=1;
					//Load to stage.
					Laya.stage.addChild(img);
					
					//Time to zero after 100 frames have been created.
					createTime=0;
				}
			}else
			{
				//Update creation time
				createTime++;
			}
			
			//Monitor the image objects in each stage and update the location.
            //and determines whether it exceeds the boundary or is scaled to less than zero, and if so, removes it and recovers it to the object pool
			for(var j:int=0;j<Laya.stage.numChildren;j++)
			{
				//Get a picture object from the stage
				var img1:Image=Laya.stage.getChildAt(j) as Image;
				
				//Organisation
				img1.y++;
				//Scale Update
				img1.scaleX-=0.001;
				img1.scaleY-=0.001;
				//Rotate Pictures
				img1.rotation++;
				//Beyond boundary or scaling less than 0
				if(img1.y>640+20||img1.scaleX<=0)
				{
					//Remove from stage
					Laya.stage.removeChild(img1);
                  
                    //img1.destroy(); / Not using the object pool, directly empty by destroy
					//Back to the object pool.
					Pool.recover("img",img1);
				}
			}
		}
	}
}
```


The descriptions of the above codes are in the comments. Please check them in detail.



 



### 2. Use Handler.create.

Handler is often used to complete asynchronous callbacks during development. Handler. create uses built-in object pool management, so you can use Handler. create to create callback processors when using Handler objects. The following code uses Handler. create to create a callback processor for resource loading:


```javascript

Laya.loader.load(urls, Handler.create(this, onAssetLoaded));
```


In games, we often load resources in batches according to game logic and stages, and the first batch of resources is loaded, triggering the completion event callback method created by Handler. create () and then reclaimed by the object pool. When the game goes to a certain time, the second batch of resources need to be loaded, Handler. create () will first retrieve the same callback method processor in the object pool, and if it finds it, it will go directly to the object pool. Using methods in object pool saves memory overhead.

#### Notes for using Handler. create

![Photo 2-1](/zh/3.0/basics/performanceoptimization-memory-3.png)<br/> (Figure 2-1)

In some special cases we need to pay attention to`Hanlder.create()`In terms of usage, let's take a closer look at the one in Figure 2-1.`Hanlder.create()`Method description.

> Create a Handler from the object pool, which is executed once by default and reclaimed immediately.

In other words, if you need to trigger this callback method multiple times, you need to`Hanlder.create()`Method in`once`Parameter set to`false`。 Or use`new Handler()`The way to create.

For example, we need to load resources in the game start interface, we need to show the progress of loading resources, the following code is wrong.


```javascript

Laya.loader.load(urls, Handler.create(this, onAssetLoaded), Handler.create(this, onLoading));
```


In the above code, use`Handler.create(this, onLoading)`The callback method returned is to process the progress loading progress events. Because the callback is recycled by the object pool after one execution, the progress loading progress events only trigger once and end, but in fact, the resources are not loaded and are still in loading, so such coding can not meet our expectations.

The correct way of writing is:

```java

Laya.loader.load(urls, Handler.create(this, onAssetLoaded), Handler.create(this, onLoading, null, false));
```

Or:

```

Laya.loader.load(urls, Handler.create(this, onAssetLoaded), new Handler(this, onLoading));
```

**Tips**What can't be confused here is that`Handler()`There is no way to use object pools.`Handler.create()`Object pooling is used by default. There is no confusion about Handler.

**The handler() API reference is shown in Figure 2-2**:

![Photo 2-2](/zh/3.0/basics/performanceoptimization-memory-4.png)<br/> (Figure 2-2)





### 3. Release memory

The garbage collector cannot be started at JavaScript runtime. To ensure that an object can be reclaimed, all references to that object need to be deleted. Sprite provides`destory()`Method helps set the internal reference to null.

For example, the following code ensures that objects can be garbage collected:


```javascript

//Create a Sprite instance
var sp:Sprite = new Sprite();
//Sets the sp internal reference to null
sp.destroy();
```



When the object is set to null, it is not immediately removed from memory. The garbage collector will only run if the system considers that the memory is low enough. Memory allocation (rather than object deletion) triggers garbage collection.

Garbage collection can take up a lot of CPUs and affect performance. By reusing objects, try to limit the use of garbage collection. In addition, set the reference to null as much as possible so that the garbage collector can find objects in less time. Sometimes (for example, when two objects refer to each other) it is impossible to set two references to null at the same time, and the garbage collector scans the unreachable objects and clears them, which consumes more performance than reference counting.



### 4. Unloading of resources

Many resources will always be loaded when the game is running. These resources should be unloaded in time after they are used. Otherwise, they will remain in memory.

The following example demonstrates comparing resource status before and after unloading after loading resources:


```javascript

var assets:Array = [];
assets.push("res/apes/monkey0.png");
assets.push("res/apes/monkey1.png");
assets.push("res/apes/monkey2.png");
assets.push("res/apes/monkey3.png");
  
Laya.loader.load(assets, Handler.create(this, onAssetsLoaded));
  
private function onAssetsLoaded():void
{
    for(var i:int = 0, len:int = assets.length; i < len; ++i)
    {
        var asset:Image = assets[i];
      	//View logs. The resources have been in memory until cleanup.
        console.log(Laya.loader.getRes(asset));
      	//Call cleanup method
        Laya.loader.clearRes(asset);
      	//View logs, clean up, resources are unmounted
        console.log(Laya.loader.getRes(asset));
    }
}
```




### 5. About filters and masks


Try to minimize the use of filters. When BlurFilter and GlowFilter are applied to display objects, two bitmaps are created in memory at run time. Each bitmap has the same size as the display object. Create the first bitmap as a rasterized version of the display object, and then use it to generate another bitmap of the application filter:



![Picture 3](/zh/3.0/2d/performanceoptimization-1-1.png)<br/>
(Figure 3)

Two bitmaps in memory when applying filters

When modifying an attribute of a filter or a display object, two bitmaps in memory will be updated to create the generated bitmaps, which may occupy a large amount of memory. In addition, this process involves CPU computing, which will degrade performance when dynamically updated.

ColorFiter needs to compute every pixel in Canvas rendering, while GPU consumption in WebGL is negligible.

The best way to do this is to use bitmaps created by image authoring tools to simulate filters as much as possible. Avoiding creating dynamic bitmaps at runtime can help reduce CPU or GPU load. Especially an image with filters and no modification.
