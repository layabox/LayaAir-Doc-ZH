---
title: "Performance optimization"
slug: "2d/performanceoptimization"
---

<span id="一-内存优化方式"></span>

<span id="1-memory-optimization-methods"></span>


## 1. Memory optimization method

<span id="11-通过对象池优化内存"></span>

<span id="11-optimize-memory-through-object-pooling"></span>


### 1.1 Optimize memory through object pool

Object pool optimization is a very important optimization method in game development and is also one of the important factors affecting game performance.
There are many objects in the game that are constantly being created and removed, such as the creation and removal of character attack bullets, special effects, the destruction and refreshing of NPCs, etc. The creation process consumes a lot of performance, especially when the number is large. .
Object pool technology can solve the above problems very well. When objects are removed and disappear, they are recycled to the object pool. When new objects are needed, they are directly taken out of the object pool and used.
The advantage is that it reduces the overhead when instantiating the object, allows the object to be used repeatedly, and reduces the chance of new memory allocation and garbage collector running.
**Note**: The object is not removed immediately from the memory, and the garbage collection mechanism is used only if it is considered inadequate, and the emptiness is very time-consuming, which is likely to cause the Qatun phenomenon. **Use object pool to reduce the program 's garbage objects and improve the speed and stability of the program effectively**

Please refer to document [《 object pool 》](/basics/common/pool/) for specific use



<span id="12-释放内存"></span>

<span id="12-releasing-memory"></span>


### 1.2 Release memory

JavaScript cannot start the garbage collection when running. To ensure that an object can be recycled, all references to the object need to be deleted. The `destory()` method offered by Sprite helps set the internal reference to null.

For example, the following code ensures that the object can be garbage collected:

```typescript
//Create a Sprite instance
var sp:Laya.Sprite = new Laya.Sprite();
//Sets the sp internal reference to null
sp.destroy();
```

When an object is set to null, it is not immediately removed from memory. The garbage collector will only run when the system thinks memory is low enough. Memory allocation (not object deletion) triggers garbage collection.

Garbage collection can consume a lot of CPU during garbage collection and affect performance. Try to limit the use of garbage collection by reusing objects. Also, set references to null whenever possible so that the garbage collector spends less time looking for the object. Sometimes (for example, two objects refer to each other), it is impossible to set both references to null at the same time. The garbage collector will scan the unreachable objects and clear them, which will consume more performance than reference counting.



<span id="13-资源卸载"></span>

<span id="13-resource-unloading"></span>


### 1.3 Resource uninstallation

There are always many resources loaded when the game is running. These resources should be unloaded in time after use, otherwise they will remain in the memory.

The following example shows how to compare the resource status before and after the resource is unloaded after loading the resource:

```typescript
var assets: Array<any> = []
assets.push("resources/apes/monkey0.png");
assets.push("resources/apes/monkey1.png");
assets.push("resources/apes/monkey2.png");
assets.push("resources/apes/monkey3.png");
Laya.loader.load(assets).then(()=>{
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
});
```



<span id="14-关于滤镜遮罩"></span>

<span id="14-filters-and-masks"></span>


### 1.4 About filters and masks

Try to minimize the use of filter effects. When filters (BlurFilter and GlowFilter) are applied to a display object, two bitmaps are created in memory at runtime. Each bitmap is the same size as the display object. The first bitmap is created as a rasterized version of the display object and then used to generate another bitmap with the filter applied:

![5](/zh/3.0/2d/performanceoptimization-1-1.png) 

(Figures 1-1)

Two bitmaps in memory when applying filter

When one of the properties of the filter or display object is modified, both bitmaps in memory are updated to create the resulting bitmap, which can take up a lot of memory. In addition, this process involves CPU calculations, which will reduce performance when updated dynamically.

ColorFiter's GPU consumption under WebGL is negligible.

As a best practice, whenever possible, use bitmaps created with image authoring tools to simulate filters. Avoiding creating dynamic bitmaps at runtime can help reduce CPU or GPU load. Especially an image that has a filter applied and is not being modified.



# 2. Rendering optimization method

<span id="21-优化sprite"></span>

<span id="21-optimizing-sprites"></span>


### 2.1 Optimize Sprite

1. Minimize unnecessary layers and reduce the number of Sprites.

2. If possible, objects in the non-visible area will be removed from the display list or set the reference=file.

3. If you have dynamic content, it is best to separate from static content so that only static content is stored.

4. In Panel, direct sub-objects outside the Panel region (the sub-objects cannot be judged) are treated in a non-reflectioned manner, beyond the panel sub-targets.

   

<span id="22-优化drawcall"></span>

<span id="22-optimizing-draw-calls"></span>


### 2.2 Optimize DrawCall

1. Setting cacheAs for complex static content can significantly reduce DrawCall, and the use of good cacheAs is key to the optimization of the game.
2. Make every effort to ensure that the order of rendering with atlas is adjacent, and if different atlas cross-rews, it increases the number of DrawCalls.
3. Make every effort to ensure that all resources in the same panel are used atlas, which reduces the number of batches submitted.



<span id="23-优化canvas"></span>

### 2.3 Optimizing Canvas

When optimizing Canvas, we need to pay attention not to use cacheAs in the following situations:

1. Object is very simple, like a word or a picture, setting cacheAs= "bitmap" without improving performance, but losing performance.
2. There are frequently variable contents in the packaging, such as animated or counted down inside the container, and performance is lost if the container is again cacheAs="bitmap".

You can determine whether the Canvas cache is being refreshed by looking at the first value of the Canvas statistics.



### 2.4 CacheAs

Setting cacheAs can cache the display object as a static image. When cacheAs is used, if the sub-object changes, it will be automatically re-cached. At the same time, the reCache method can also be manually called to update the cache. It is recommended to cache complex content that does not change frequently as static images, which can greatly improve rendering performance. cacheAs has three optional values: "none", "normal" and "bitmap".

1. Default to " None ", do not make any cache.
2. command cache when the value is "normal ".
3. When the value is "bitmap ", use a reder Target cache. Here's a note of concern: WebGL has a 2048 size limit for the render Target cache, which increases the cost of extra memory over 2048. Also, the cost is larger when reworking constantly, but reduces the drawcall and the scalding performance. WebGL command cache mode only reduces the node all over the tissue and does not reduce the drawcal, medium performance.

After setting cacheAs, you can also set staticCache=true to prevent automatic updating of the cache, and you can manually call the reCache method to update the cache.

cacheAs mainly improves performance in two ways. One is to reduce node traversal and vertex calculation; the other is to reduce drawCall. Making good use of cacheAs will be a powerful tool for engine optimization performance.

The following example is drawn in 10000 text (based on computer performance, this example is 10000:

```typescript
class Test {
     private text:Laya.Text;
    constructor() {
        Laya.init(550,400,Laya.WebGL);
        Laya.Stat.show();
        var textBox=new Laya.Sprite();
        for(var i=0;i<10000;i++)
        {
            this.text=new Laya.Text();
            this.text.text=(Math.random()*100).toFixed(0);
            this.text.color="#CCCCCC";
            this.text.x=Math.random()*550;
            this.text.y=Math.random()*400;
            textBox.addChild(this.text);
        }
        Laya.stage.addChild(textBox);
    }
}
```

The following is a screenshot of the runtime on the author's computer. The FPS is stable at around 52.

![1](/zh/3.0/2d/performanceoptimization-2-1.png) 

(Figure 2-1)

When we set the container where the text is located to cacheAs, as shown in the example below, the performance is greatly improved, and the FPS reaches 60 frames.

```
 //...delete other codes.   
 var textBox=new Laya.Sprite();   
 textBox.cacheAs="bitmap";
 //...delete other codes.
```

![2](/zh/3.0/2d/performanceoptimization-2-2.png) 

(Figures 2-2)



<span id="25-文字描边"></span>

### 2.5 Text Stroke

At runtime, text with a stroke calls the drawing command one more time than text without a stroke. At this time, the CPU usage of text is proportional to the number of texts. Therefore, try to use alternatives to accomplish the same needs.

· For text content that rarely changes, cacheAs can be used to reduce performance consumption.

· For text fields whose content changes frequently but uses a small number of characters, you can choose to use bitmap fonts.



<span id="26-跳过文本排版直接渲染"></span>

<span id="26-skip-text-layout-direct-render"></span>


### 2.6 Skip text formatting and render directly

In most cases, a lot of text does not require complex typesetting and simply displays a line of text. In order to cater to this demand, Text provides a method called changeText that can directly skip typesetting.

```typescript
this.text.text="text";
Laya.stage.addChild(this.text);
//It's just a text update. ChangeText improves performance.
this.text.changeText("text changed.");
```

Text.changeText will directly modify the last instruction for drawing the text in the drawing instruction. This behavior of the previous drawing instruction still existing will cause changeText to be used only in the following situations:

· The text is always one line.

· The style of the text is always the same (color, weight, italics, alignment, etc.).

Even so, such needs are still often used in actual programming.



<span id="三减少cpu使用量"></span>

<span id="3-reducing-cpu-usage"></span>


## 3. Reduce CPU usage

<span id="31-减少动态属性查找"></span>

<span id="31-minimize-dynamic-property-lookups"></span>


### 3.1 Reduce dynamic attribute lookup

Any object in JavaScript is dynamic and you can add attributes at will. However, searching for an attribute among a large number of attributes can be time-consuming. If you need to use a certain attribute value frequently, you can use a local variable to save it:

```typescript
foo()
{
    var prop=this.target.prop;
    //Use prop
    this.process1(prop);
    this.process2(prop);
    this.process3(prop);
}
```



<span id="32-性能消耗的回收"></span>

<span id="32-recycle-performance-heavy-operations"></span>


### 3.2 Recovery of performance consumption

When using functions that consume performance every day, especially loop processing, when not in use, be sure to recycle them in time or stop the loop.

 LayaAir provides two timer loops to execute code blocks.

1. `Laya.timer.frameLoop` Implementation frequency depends on the frame frequency, which can be viewed through Stat.FPS.


1. `Laya.timer.loop` The frequency of implementation depends on the time specified in the parameters.

```typescript
Laya.timer.frameLoop(1, this, this.animateFrameRateBased);
Laya.stage.on("click", this, this.dispose);
dispose() 
{
    Laya.timer.clear(this, this.animateFrameRateBased);
}
```

When the life cycle of an object ends, remember to clear its internal Timer



<span id="33-获取显示对象边界的做法"></span>

<span id="33-getting-display-object-bounds"></span>


### 3.3 How to obtain the boundary of the displayed object

In relative layout, it is very often necessary to correctly obtain the bounds of the displayed object. There are many ways to get the boundaries of the displayed object, and it is necessary to know the differences.

1. Use GetBounds/ getGraphicBounds.

```typescript
var sp=new Laya.Sprite();
sp.graphics.drawRect(0,0,100,100,"#FF0000");
var bounds:Laya.Rectangle=sp.getGraphicBounds();
Laya.stage.addChild(sp);
```

getBounds can meet most needs, but because it needs to calculate the boundary, it is not suitable for frequent calls.

1. Sets the autoSize of the container to be True.

```typescript
var sp=new Laya.Sprite();
sp.autoSize=true;
sp.graphics.drawRect(0,0,100,100,"#FF0000");
Laya.stage.addChild(sp);
```

The above code can correctly obtain the width and height at runtime. autoSize will be recalculated when the width and height are obtained and the state of the display list changes (autoSize calculates the width and height through getBoudns). So it is not advisable to apply autoSize to a container with a large number of sub-objects. If size is set, autoSize will not take effect.

Get the width and height after using loadImage:

```typescript
var sp=new Laya.Sprite();
sp.loadImage("res/apes/monkey2.png",0,0,0,0,Laya.Handler.create(this,function()
{
    console.log(sp.width,sp.height);  
}));
Laya.stage.addChild(sp);
```

loadImage can correctly obtain the width and height only after the callback function after loading is triggered.

1. **Direct call size settings:**

```typescript
Laya.loader.load("res/apes/monkey2.png",Laya.Handler.create(this,function()
{
    var texture=Laya.loader.getRes("res/apes/monkey2.png");
    var sp=new Laya.Sprite();
    sp.graphics.drawTexture(texture,0,0);
    sp.size(texture.width,texture.height);
    Laya.stage.addChild(sp);
}));
```

Using Graphics.drawTexture does not automatically set the width and height of the container, but you can use the width and height of the Texture to assign it to the container. Needless to say, this is the most efficient way.

**Note: GetGraphicsBounds to obtain vector-mapping width.**



<span id="34-根据活动状态改变帧频"></span>

<span id="34-adjust-frame-rate-by-activity"></span>


### 3.4 Change frame rate based on activity status

There are three modes of frame rate,

- Stage.FRAME_FAST

  In fast mode, the maximum FPS is the maximum frame rate of the monitor. If the maximum frame rate of the monitor is 60, then the maximum FPS is 60. If the maximum frame rate of the monitor is 120, then the maximum FPS is 120.

- Stage.FRAME_SLOW

  In slow mode, the maximum FPS is half of the monitor's maximum frame rate. During the game running, the engine will discard every other frame. If it can actually reach 40 frames, then the final frame rate of the game is only 20. If the frame rate can reach 100, then the final frame rate can only be 50.

- Stage.FRAME_MOUSE

  Mouse mode selectively switches between fast mode and slow mode. Sometimes the game does not need to be executed at full frame rate. For example, at 60 frames full frame, 30FPS can already meet the response of human vision in most cases, but mouse interaction At this time, 30FPS may cause incoherence in the picture, so Stage.FRAME_MOUSE came into being.

  The following example shows moving the mouse on the canvas at the frame rate of Stage.FRAME_SLOW so that the ball follows the movement of the mouse:

```typescript
Laya.init(this.Browser.width,this.Browser.height);
Laya.Stat.show();
Laya.stage.frameRate=Laya.Stage.FRAME_SLOW;
var sp=new Laya.Sprite();
sp.graphics.drawCircle(0,0,20,"#990000");
Laya.stage.addChild(sp);
Laya.stage.on(Laya.Event.MOUSE_MOVE,this,function()
{
	sp.pos(Laya.stage.mouseX,Laya.stage.mouseY);
});
```

![Photo 1.png](/zh/3.0/2d/performanceoptimization-3-1.png) 

(Figure 3-1)

At this time, the FPS displays 30, and when the mouse moves, you can feel that the update of the ball position is inconsistent. Set Stage.frameRate to Stage.FRAME_MOUSE:

```typescript
Laya.stage.frameRate = Laya.Stage.FRAME_MOUSE;
```

![Photo 1.png](/zh/3.0/2d/performanceoptimization-3-2.png) 

(Figures 3-2)

At this time, after moving the mouse, the FPS will display 60, and the screen smoothness will be improved. After the mouse remains motionless for 2 seconds, FPS will return to 30 frames.



<span id="35-使用calllater"></span>

### 3.5 Using callLater

callLater delays the execution of the code block until before rendering of this frame. If the current operation frequently changes the state of an object, you may consider using callLater to reduce repeated calculations.

Consider a figure for which setting any appearance-changing properties will cause the figure to be redrawn:

```typescript
var rotation=0,
scale=1,
position=0;
private function setRotation(value):void
{
  this.rotation=value;
  update();
}
private function setScale(value):void
{
  this.scale = value;
    update();
}
private function setPosition(value):void
{
    this.position = value;
    update();
}
public function update()
{
    console.log('rotation: ' + this.rotation + '\tscale: ' + this.scale + '\tposition: ' + this.position);
}
```

Call the following code to change the status:

```typescript
setRotation(90);
setScale(2);
setPosition(30);
```

The console print result is:

```typescript
rotation: 90scale: 1position: 0
rotation: 90scale: 2position: 0
rotation: 90scale: 2position: 30
```

update was called three times, and the final result was correct, but the first two calls were unnecessary.

Try changing the three updates to:

```typescript
Laya.timer.callLater(this, update);
```

At this time, update will only be called once, and it is the result we want.



<span id="36-图片图集加载"></span>

<span id="36-imageatlas-loading"></span>


### 3.6 Picture/Atlas Loading

After completing the loading of images/atlases, the engine will start processing image resources. If an image gallery is loaded, each sub-image will be processed. If a large number of images are processed at one time, this process may cause lengthy delays.

In the resource loading of the game, resources can be loaded according to levels, scenes, etc. The fewer images you have to process at the same time, the more responsive the game will be at that time. After the resource is used, it can also be unloaded to release memory.



# 4. Other optimization strategies

<span id="41-减少粒子的使用数量"></span>

<span id="41-limit-particle-effects"></span>


### 4.1 Reduce the number of particles used

Since particles are vector drawing, using a large number of particles will put a lot of pressure on the CPU. However, GPU computing can be used in WebGL mode, which can reduce the pressure on the CPU. However, it should be controlled as much as possible, especially on mobile platforms, to reduce usage.

<span id="42-尽量减少旋转缩放alpha等属性的使用"></span>

<span id="42-limit-rotation-scaling-and-alpha"></span>


### 4.2 Minimize the use of rotation, scaling, alpha and other attributes

Attributes such as rotation, scaling, alpha, etc., these attributes will consume performance, but the engine uses WebGL rendering mode, which greatly optimizes performance.

<span id="43-不要在timer的循环里创建对象及复杂计算"></span>

<span id="43-avoid-creating-objects-or-heavy-computation-inside-timers"></span>


### 4.3 Do not create objects and complex calculations in Timer loops

As the Timer `loop()` and `frameLoop()` methods are constantly being implemented, when creating objects and complex calculations, they lead to significant performance consumption in the cycle, so as not to create objects and complex calculations in the cycle.

<span id="44-尽量少用autosize与getbounds"></span>

<span id="44-avoid-excessive-autosize-and-getbounds"></span>


### 4.4 Use autoSize and getBounds as little as possible

`autoSize()` and `getBounds()` require a large amount of computation, which has a greater impact on performance and minimizes use.

<span id="45-被try-catch的函数执行会变得非常慢"></span>

<span id="45-avoid-try-catch-inside-hot-functions"></span>


### 4.5 The execution of functions caught by try catch will become very slow

Minimizing the use of `try catch` in a project is carried out very slowly by a function of `try catch`.



# 5. Use chrome’s performance analyzer

> The Process Profile is part of the chrome development tool, which can be opened by selecting to review the element on the right page or by pressing F12 on the Google Brownserver page. Click on the Profiles to switch to the Proformance profile panel.

<span id="51-cpu占用分析"></span>

### 5.1 CPU usage analysis

<span id="启动cpu性能分析器"></span>

#### Start CPU Performance Analyzer

 Check `Record JavaScript CPU Profile`, click on the Start button or a hard-core dot at the top left corner, at which time Chrome starts recording the current web page method. As shown in Figure 5-1.

![Picture 1-1](/zh/3.0/2d/performanceoptimization-5-1.png)
(Figure 5-1)

<span id="结束cpu性能分析器的监控"></span>

#### End the monitoring of CPU performance analyzer

To end the monitoring recording of this performance analyzer, click the Stop button (or the solid red circle on the left). As shown in Figure 5-2.

![Photo 1-2](/zh/3.0/2d/performanceoptimization-5-2.png)
(Chart 5-2)

<span id="查看cpu性能分析器的记录"></span>

#### View CPU Performance Analyzer records

After monitoring ends, a monitoring result file will be listed under Profiles on the left. Click to open this monitoring result file. As shown in Figure 5-3

![Photo 1-3](/zh/3.0/2d/performanceoptimization-5-3.png)
(Figures 5-3)

Monitoring results are displayed in the form of data tables. We can find the function names provided in Function according to the consumption ranking, and optimize the places where performance consumption is large.



<span id="52-内存占用分析"></span>

### 5.2 Memory usage analysis

<span id="启动内存分析"></span>

#### Start memory analysis

Check `Take Heap Snapshot`, click on the `Take Snapshot` button (also click on the black inner circle on the left), as shown in figure 5-4,

![Photo 2-1](/zh/3.0/2d/performanceoptimization-5-4.png)
(Figures 5-4)

The generated memory snapshot file records the number of current web page objects, the memory size occupied, etc. in the form of a data table.

<span id="内存快照记录"></span>

#### Memory snapshot record

After starting memory analysis, a memory snapshot record file of the current web page will be generated soon under the Profiles column on the left. Click to view relevant data, as shown in Figure 5-5.

![Photo 2-2](/zh/3.0/2d/performanceoptimization-5-5.png)
(Figures 5-5)

<span id="内存快照分析"></span>

#### Memory snapshot analysis

After taking the first memory snapshot, click the dot in the upper left corner to record a new memory snapshot. Click to select the second memory snapshot to select the Comparison mode that changes between this second snapshot and the first snapshot. Optimize web pages through analysis.

 ![Photo 1.png](/zh/3.0/2d/performanceoptimization-5-6.png)

 (Figures 5-6)

 ![Photo 1.png](/zh/3.0/2d/performanceoptimization-5-7.png)

 (Figures 5-7)



<span id="六纹理压缩的使用"></span>

<span id="6-using-texture-compression"></span>


## VI. Use of Texture compression

Benefits of using texture compression:

1. Reduction of memory, especially mobile end applications, should not be too big; otherwise low end machines can easily collapse

2 - Lower bandwidth, physiology applications, with a large number of texture Maps transmitted to GPU during the rendering, which, if left open, will not only seriously affect the rendering performance, but will also cause very serious heat.

Please refer to document ["Texture compression"](/ide/uieditor/texturecompress/) for specific use





