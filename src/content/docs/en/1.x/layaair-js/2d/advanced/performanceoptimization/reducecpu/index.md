---
title: "Reduction of CPU usage"
description: "LayaAir 1.x documentation for Reduction of CPU usage."
slug: "layaair-js/2d/advanced/performanceoptimization/reducecpu"
draft: true
---

### **I. Reducing dynamic attribute search**

Any object in JavaScript is dynamic, and you can add properties at random. However, finding a attribute in a large number of properties may be time-consuming. If you need to use a attribute value frequently, you can save it using local variables:

```javascript
function foo()
{
    var prop = target.prop;
    // Use prop
    process1(prop);
    process2(prop);
    process3(prop);
}
```



### II. Timers

        LayaAir provides two timers to cycle to execute the code block.

1. `Laya.timer.frameLoop`The implementation frequency is dependent on the frame frequency, which can be viewed through Stat.FPS.


2. `Laya.timer.loop`The frequency of implementation depends on the time specified in the parameter.



```javascript
Laya.timer.frameLoop(1, this, animateFrameRateBased);
Laya.stage.on("click", this, dispose);
function dispose() 
{
    Laya.timer.clear(this, animateFrameRateBased);
}
```

        When the life cycle of an object ends, clear the inside of Timer:

 

 

### **III. Obtaining the display of the object ' s boundaries**

In the relative layout, it is often necessary to get the boundary of the object correctly. There are also many ways to obtain the boundary of the subject, and it is important to know the differences.

 

1. **Photo by Flickr user @sc.com/gypticbunds.**

   ```javascript
   var sp = new Sprite();
   sp.graphics.drawRect(0, 0, 100, 100, "#FF0000");
   var bounds = sp.getGraphicBounds();
   Laya.stage.addChild(sp);
   ```

        GetBounds can meet most of the needs, but they are not suitable for frequent calls because of their need to calculate boundaries.

2. **Sets the autoSize of the container to be True.**

```javascript
var sp = new Sprite();
sp.autoSize = true;
sp.graphics.drawRect(0, 0, 100, 100, "#FF0000");
Laya.stage.addChild(sp);
```

        The code above is correctly obtained when running. AutoSize recalculates when you get the width and show a change in the list ' s status (autuSize calculates the width by GetBoudns). It is therefore not advisable to apply autoSize to containers with a large number of sub-objects. If set, autoSize will not work.

        **UseloadImage to get width:**

```javascript
var sp = new Sprite();
sp.loadImage("res/apes/monkey2.png", 0, 0, 0, 0, Handler.create(this, function()
{
    console.log(sp.width, sp.height);
}));
Laya.stage.addChild(sp);
```

        LaadImage can correctly obtain width only after loading the completed echo function trigger.

3. **Direct call size settings:**

```javascript
Laya.loader.load("res/apes/monkey2.png", Handler.create(this, function()
{
    var texture = Laya.loader.getRes("res/apes/monkey2.png");
    var sp = new Sprite();
    sp.graphics.drawTexture(texture, 0, 0);
    sp.size(texture.width, texture.height);
    Laya.stage.addChild(sp);
}));
```

Graphics.drawTexture does not automatically set the width of a container, but it can be used in a Texiture width. This is certainly the most efficient way.

**Note: GetGraphics Bounds to obtain vector-mapping widths.**



### **IV. Change of frame frequency according to active state**

        There are three modes of frame frequency.

- Stage.FRAME_SLOW maintains FPS at 30;
- Stage.FRAME_FAST maintains FPS at 60;
- Stage.FRAME_MOUSE selectively maintains FPS at 30 or 60 frames.



        Sometimes it is not necessary to have the game run at 60 FPS speeds, because 30 FPS already meets most of the human visual responses, but when the mouse interacts, 30 FPS may cause a disjointed image, so Stage.FRAME_MOUSE was born.

 

        Next example to be displayed as Stage.FRAME_SLOW's frame rate, moves the mouse on the canvas, moves the ball with the mouse: 

```javascript
Laya.init(Browser.width, Browser.height);
Stat.show();
Laya.stage.frameRate = Stage.FRAME_SLOW;
  
var sp = new Sprite();
sp.graphics.drawCircle(0, 0, 20, "#990000");
Laya.stage.addChild(sp);
  
Laya.stage.on(Event.MOUSE_MOVE, this, function()
{
    sp.pos(Laya.stage.mouseX, Laya.stage.mouseY);
});
```

         ![Photo 1.png](/zh/3.0/2d/performanceoptimization-3-1.png)<br/>
        (Figure 1)

        The FPS displays 30 at this time, and when the mouse moves, it feels inconsistent to update the position of the circle._MOUSE：

```javascript
Laya.stage.frameRate = Stage.FRAME_MOUSE;
```

        ![Photo 1.png](/zh/3.0/2d/performanceoptimization-3-2.png)<br/>
        (Figure 2)

        The FPS is shown 60 times after the mouse moves and the image has increased. The FPS is restored to 30 frames after 2 seconds of static mouse.



### **V. USE OF CALL LATER**

CallLater delays the code block until it is dyed. If the current operation changes the status of an object frequently, the CalLater can be considered at this time to reduce double counting.

 

        Considering a graphic, setting any properties to change the appearance will lead to a re-mixing of the graphic:

```javascript
var rotation = 0,
scale = 1,
position = 0;
  
function setRotation(value)
{
    this.rotation = value;
    update();
}
  
function setScale(value)
{
    this.scale = value;
    update();
}
  
function setPosition(value)
{
    this.position = value;
    update();
}
  
function update()
{
    console.log('rotation: ' + this.rotation + '\tscale: ' + this.scale + '\tposition: ' + position);
}
```

 

        Call the following code to change the status:

```javascript
setRotation(90);
setScale(2);
setPosition(30);
```

        The results of the control table were:

```javascript
rotation: 90scale: 1position: 0
rotation: 90scale: 2position: 0
rotation: 90scale: 2position: 30
```

Update was called three times, and the final result was the correct one, but the two previous calls were not needed.

        Try to replace three places with the following:

```javascript
Laya.timer.callLater(this, update);
```

        At this point, update will only call once and is the result we want.



### **VI. Loading of pictures/atlass**

When you complete the loading of a picture/atlas, the engine starts processing the graphic resources. If you load an atlas, you process each picture. If you process a large number of pictures, this process may result in a long period of Caden.

 

When the resource is loaded, the resource can be loaded into a level, scenario, etc. The image processed at the same time is handled more quickly. Once the resource is used, the memory can also be unmounted and released.
