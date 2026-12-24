---
title: "Memory optimization"
description: "LayaAir 1.x documentation for Memory optimization."
slug: "layaair-ts/2d/advanced/performanceoptimization/memory"
---

### 1. Optimizing memory by object pool

Object pooling optimization is one of the most important optimization methods in game development and also one of the most important factors affecting game performance.

There are many objects in the game that are constantly created and removed, such as the role of attack bullets, the creation and removal of special effects, NPC's destruction and refresh, etc., in the process of creating a very consumption performance, especially in the case of a large number .

The object pooling technique is a good solution to the above problem. When the object is removed, the object pool is returned to the object pool, and the object is extracted directly from the object pool when the new object is needed.

The advantage is that it reduces the overhead of instantiating objects and allows objects to be reused, reducing the chances of new memory allocation and garbage collector running.

**note**：When the object is removed, it is not erased from the memory immediately. Only when the memory is insufficient is the garbage collection mechanism emptied. When the object is empty, the memory is consumed, which may cause a stuck phenomenon.**After using the object pool, the garbage object of the program is reduced, and the running speed and stability of the program are effectively improved**。

#### 1.1 The object pool class of the LayaAir engine

The LayaAir engine provides object pooling [laya.utils.Pool](/docs/en/1.x/api/Pool.html). For storage and reuse of objects, more commonly used is`Object pool creation` Method `getItemByClass()` VS `Recycled object pool` with `recover()` method. As shown in Figure 1-1 and Figure 1-2.

![Picture 1-1](/zh/3.0/basics/performanceoptimization-memory-1.png)  

(Figure 1-1) object pool creation method



![Photo 1-2](/zh/3.0/basics/performanceoptimization-memory-2.png)  

(Figure 1-2) the method of recovering to the object pool that puts the object back into the object pool.



#### 1.2 Example using object pool optimization

The following code demonstrates the use of the object pool method to create 100 snowflakes every 100 frames. When the snowflake moves beyond the boundary or the scale is less than 0, the stage is removed and the Pool.recover() method is called, so that the specified object is recovered into the object pool.


```typescript
class PoolTest {
    private createTime: number = 0;

    constructor() {

        //Initialize Engine
        Laya.init(1136, 640, Laya.WebGL);
        //Equivalent Zoom
        Laya.stage.scaleMode = Laya.Stage.SCALE_SHOWALL;
        //Background Colour
        Laya.stage.bgColor = "#232628";
        //Frame Cycle
        Laya.timer.frameLoop(1, this, this.onFrame);

    }
    onFrame(): void {
        //If the object is created at a 100-string interval
        if (this.createTime >= 100) {
            //30 snowflakes per 200 frames
            for (var i: number = 0; i < 100; i++) {

                //img: Image=new Image(); / / without object pool
                //Create pictures through object pools and, if there are no corresponding objects in the object pool, execute new Image() creation according to the Image type
                var img: Laya.Image = Laya.Pool.getItemByClass("img", Laya.Image);
                //Set the axis by anchor
                img.anchorX = img.anchorY = 0.5;
                //Resources for Pictures
                img.skin = "res/snow0.png"
                //Creates random positions above stage
                img.x = Math.random() * 1136;
                img.y = Math.random() * -150;
                //The image in the object pool is scaled and the zoom properties are reset.
                //If there are other properties in the object that have been changed,
                img.scaleX = img.scaleY = 1;
                //Load to stage.
                Laya.stage.addChild(img);
                //Time to zero after 100 frames have been created.
                this.createTime = 0;
            }
        } else {
            //Update creation time
            this.createTime++;
        }
        //Monitor the image objects in each stage and update the location.
   for(var j:number=0;j<Laya.stage.numChildren;j++)
            {
                //Get a picture object from the stage
                var img1:Laya.Image=Laya.stage.getChildAt(j) as Laya.Image;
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
                   Laya.Pool.recover("img",img1);
                }
            }
        }
    }

new PoolTest();
//The description of the above code is included in the note. Please see for details.
```

The above description of the code are in the comments, please view in detail.

 

### 2. Use Handler.create

In the development process, Handler is often used to perform asynchronous callbacks. Handler.create uses built-in object pool management, so when using Handler objects, Handler.create can be used to create callback processors. The following code uses Handler.create to create a resource-loaded callback handler:

1. `Laya.loader.load(urls, Laya.Handler.create(this, this.onAssetLoaded));`

In the game, we often load resources in batches according to the game logic and stages. The first stage batch loading resources, resource loading, trigger Handler.create (complete) event callback method created by object pool recovery; when the game is at some point need to load the second batch of resources, (Handler.create) will be the first retrieval processor in the same object callback method in the pool, if you find a direct method using the object pool, which saves the memory overhead.

#### Pay attention to using Handler.create

![Photo 2-1](/zh/3.0/basics/performanceoptimization-memory-3.png)<br/>（Picture 2-1）

In some special cases, we need to pay attention to use of `Hanlder.create()`. We carefully look at the `Hanlder.create()` method in figure 2-1.

> Create a Handler from the object pool, which is executed by default and immediately recovered.

That is, you need to set the `once` parameter in the `Hanlder.create()` method to `false` if you need to trigger this callback method more than once. Or `new Handler()` way to create.

For example, we need to load resources in the game start interface, the progress of loading resources need to be displayed, the following encoding is wrong.

1. `Laya.loader.load(urls, Laya.Handler.create(this, this.onAssetLoaded), Laya.Handler.create(this, this.onLoading));`


In the code above, the callback method returned by `Handler.create(this, onLoading)` handles the progress loading progress event and is recuperated by the object pool after the callback is executed. So progress loading progress events trigger only once over, but in fact the resources has not been loaded,  is still loading, so this code does not meet our expectations.

The correct way ：

```
Laya.loader.load(urls, Laya.Handler.create(this,this.onAssetLoaded), Laya.Handler.create(this,this.onLoading, null, false));
```

or also :

1. `Laya.loader.load(urls, Laya.Handler.create(this,this.onAssetLoaded), new Laya.Handler(this, this.onLoading));`

**Tips**：What can't be confused here is that `Handler()`  is not using the object pool, and `Handler.create()` uses the object pool by default. About Handler can not be confused.

**Handler() API reference is shown in Figure 2-2**：

![Photo 2-2](/zh/3.0/basics/performanceoptimization-memory-4.png)<br/>（Picture 2-2）





### 3. Release memory

The garbage collector cannot be started at JavaScript runtime. To ensure that an object can be recovered, all references to the object need to be deleted. The `destory()` method provided by Sprite will help set the internal reference to null.

For example, the following code ensures that objects can be used as garbage collection:

1. `//创建一个Sprite实例`
2. `var sp:Laya.Sprite = new Laya.Sprite();`
3. `//将sp内部引用设置为null`
4. `sp.destroy();`



When the object is set to null,  it will not be deleted from memory immediately. The garbage collector will only run if the system thinks the memory is low enough. Memory allocation (rather than object deletion) triggers garbage collection.

Garbage collection may take up a lot of CPU and affect performance. By reusing objects, try limiting the use of garbage collection. In addition, set the reference to null as much as possible so that the garbage collector uses less time to find the object. Sometimes (for example, two objects refer to each other), you cannot set two references at the same time as null. The garbage collector scans the objects that cannot be accessed and clears it, which consumes more performance than reference counting.



### 4. Unloading resource

Games will always load a lot of resources, these resources should be uninstalled after the completion of the use, otherwise it has been left in memory.

The following example demonstrates the status of the resource before and after the resource is uninstalled by loading the resources:


```typescript
var assets: Array<any> = []
assets.push("res/apes/monkey0.png");
assets.push("res/apes/monkey1.png");
assets.push("res/apes/monkey2.png");
assets.push("res/apes/monkey3.png");
Laya.loader.load(assets, Laya.Handler.create(this, onAssetsLoaded));
function onAssetsLoaded():void
{
  for(var i:number = 0, len: number = assets.length; i<len; ++i)
  {
    var asset:string = assets[i];
    //View logs. The resources have been in memory until cleanup.
    console.log(Laya.loader.getRes(asset));
    //Call cleanup method
    Laya.loader.clearRes(asset);
    //View logs, clean up, resources are unmounted
    console.log(Laya.loader.getRes(asset));
  }
}
```

### 5. About filters, masks


Try to minimize the effect of filters. When filters (BlurFilter and GlowFilter) are applied to display objects, the runtime creates two bitmaps in memory. The size of each bitmap is the same as that of the display object. The first bitmap is created as a raster version of the display object, and then used to generate another bitmap of the application filter:

	   ![Picture 3](/zh/3.0/basics/performanceoptimization-memory-3.png)<br/>
	（Picture 3）

Two bitmaps in memory when applying filters

When you modify a filter's property or display an object, two bitmaps in memory are updated to create a generated bitmap. These two bitmaps may take up a lot of memory. In addition, this process involves CPU computing, which will degrade performance when dynamically updated.

 

ColorFiter needs to calculate each pixel under Canvas rendering, and GPU consumption under WebGL is negligible.

The best thing to do is to use the bitmap created by the image creation tool to simulate the filter as much as possible. Avoiding creating dynamic bitmaps at runtime can help reduce CPU or GPU loads. In particular, an image that has been applied and will not be modified.
