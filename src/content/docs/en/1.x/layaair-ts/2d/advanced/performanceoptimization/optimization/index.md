---
title: "Memory optimization"
description: "LayaAir 1.x documentation for Memory optimization."
slug: "layaair-ts/2d/advanced/performanceoptimization/optimization"
draft: true
---

Issued: 2016-12-30

### **i. Object pool**

Object pool, which involves repeated objects. Creates a certain number of objects during the initialization of the application and stores them in a pool. Once an object is operational, it is returned to the pool, which can be retrieved when a new object is needed.

It also reduces the opportunities for waste recyclers to run, thereby increasing the speed of the program.

Use of the following code demonstration`Laya.utils.Pool：`

```typescript
var SPRITE_SIGN:String = 'spriteSign';
var sprites:Array = [];
export class initialize()
{
    for (var i = 0; i < 1000; i++)
    {
        var sp:Sprite = Pool.getItemByClass(SPRITE_SIGN, Sprite)
        this.sprites.push(sp);
        Laya.stage.addChild(sp);
    }
}
new laya.initialize();
```

Create a pool of 1,000 objects in initialize.

When clicking on the mouse, the following codes remove all display objects from the list and repeat them in other tasks that follow:

```typescript
Laya.stage.on("click", this, function()
{
    var sp:Sprite;
    for(var i:number = 0, len:number = sprites.length; i < len; i++)
    {
        this.sp = sprites.pop();
        this.Pool.recover(SPRITE_SIGN, sp);
        Laya.stage.removeChild(sp);
    }
});
```

After calling Pool.recover, the specified object is recovered from the pool.

 

### **II. USE OF HANDler.CREATE**

Handler is often used to perform an asymmetric echoes during the development process. Handler.create uses built-in object pool management, so Handler.create is used to create echo processors when using Handler objects. The following code uses Handler.create to create loaded echoes:

```javascript
Laya.loader.load(urls, Handler.create(this, this.onAssetLoaded));
```

In the code above, when the echo is executed, Handler will be taken back by the object pool.

```javascript
Laya.loader.load(urls, Handler.create(this, this.onAssetLoaded), Handler.create(this, this.onLoading));
```

In the code above, the processor returned by Handler.create handles the process events. The callback is recovered from the object pool once after execution, so the processress event only triggers one time, when four parameters named "once " are set to false:

```javascript
Laya.loader.load(urls, Handler.create(this, this.onAssetLoaded), Handler.create(this, this.onLoading, null, false));
```

 

### **III. Release of the memory**

JavaScript does not start the waste recycler when running. To ensure that an object can be recycled, delete all references to the object.

For example, the following codes ensure that objects can be recycled as waste:

```javascript
var sp:Sprite = new Sprite();
this.sp.destroy();
```


When an object is set to null, it is not removed from memory immediately. The waste recycler runs only if the system considers the memory low enough. Memory allocation (not object removal) triggers recycling.

Waste recycling may take up a lot of CPUs and affect performance. By reusing objects, try to limit the use of waste recycling. Moreover, to the extent possible, the reference is set to null so that the waste recycler can find objects with less time. Sometimes (e.g., two objects are quoted to each other) it is not possible to have two references to null at the same time, and the waste recycler will scan objects that cannot be accessed and remove them, which would be more expendable than the reference count.

### **IV. RESOURCES LEFT**

There are many resources that are always loaded when the game is running and that should be unloaded in time after use, otherwise they remain in storage.

The following example shows the resource status of the loaded resources compared to the resource before and after they are offloaded:

```typescript
var assets:Array = [];
this.assets.push("res/apes/monkey0.png");
this.assets.push("res/apes/monkey1.png");
this.assets.push("res/apes/monkey2.png");
this.assets.push("res/apes/monkey3.png");
  
Laya.loader.load(assets, Handler.create(this, onAssetsLoaded));
  
function onAssetsLoaded()
{
    for(var i:number = 0, len:number = assets.length; i < len; ++i)
    {
        var asset:Image = assets[i];
        console.log(Laya.loader.getRes(asset));
        Laya.loader.clearRes(asset);
        console.log(Laya.loader.getRes(asset));
    }
}
```

### **V. About filters, masks**


Try to minimize the use of filters. When the filters (BlurFilter and GlowFilter) are applied to the object, two bitmaps are created in the memory. Each bitmap is the same size as the display object. Create the first bitmap as a gridd version of the object, and then use it to generate another bitmap for the application filter:

	   ![Photo 1.png](/zh/3.0/2d/performanceoptimization-1-1.png)<br/>
	(Figure 1)

Two bitmaps in memory when applying the filter

When you change a feature of the filter or display an object, both bitmaps in the memory are updated to create the resulting bitmap, which may take up a lot of memory. Furthermore, this process involves CPU calculations, which reduce performance when dynamically updated (see Graphics Rendering Performance - About CacheAs).

 

CollFiter had to calculate each pixel point under the Canvas rendering, and the GPU consumption under WebGL was negligible.

Best practice is to use, to the extent possible, the bitmap created by the image creation tool to simulate the filter. Avoiding the creation of dynamic bitmap when running, which can help to reduce the CPU or GPU load. In particular, an image that applies the filter and is not being modified.

### **VI. OTHER PERFORMANCE STRATEGIES**

1. Reduce the number of particles used and minimize the use of particles in the mobile platform Canvas mode;
2. In the Canvas mode, minimizes the rotation, scaling and use of properties such as alpha, which can consume performance. (WebGL mode is available);
3. Do not create objects and complex calculations in timelop;
4. Minimize the use of autoSize in containers and reduce the use of GetBounds(), as these calls result in more calculations;
5. (c) The use of try catch as little as possible, and the function performed by try catch will be very slow;
