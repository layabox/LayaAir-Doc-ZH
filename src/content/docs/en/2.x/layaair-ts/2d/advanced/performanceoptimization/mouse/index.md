---
title: "Mouse Interaction Basics and Optimization"
description: "LayaAir 2.x tutorial on Mouse Interaction Basics and Optimization."
slug: "layaair-ts/2d/advanced/performanceoptimization/mouse"
---

> Author: charley           Date: 2022-04-14

Whether the mouse interacts at the end of the PC or the touch interacts at the moving end, we are now referred to as the mouse interact. This is the basis for the human interaction of the engine. This paper begins with the basic use of the LayaAir mouse interaction (including 2D and 3D) and goes to the use of the upper class, and it is hoped that it will help with the use of LayaAir ' s new old friend.


### 1. Mouse Interaction Basics

> A non-recruit developer can skip this festival.

#### 1.1 Type of mouse event

Mouse events are one of the foundations of mouse interactions. Clicking, pressing, leaving, rolling, etc., allows us to listen to these events and then provide the logical feedback that triggers them. Here we will first look at the type of mouse events that are commonly used:

##### 1.1.1 Basic mouse event type at a PC end

| Event Type           | Type of event for engine                    | Description of event type                     |
| -------------- | ---------------------------- | -------------------------- |
| mousedown      | Laya.Event.MOUSE_DOWN       | Left mouse button pressed                     |
| mouseup        | Laya.Event.MOUSE_UP         | Left mouse key lift                     |
| mousemove      | Laya.Event.MOUSE_MOVE       | Mouse Move                       |
| mouseover      | Laya.Event.MOUSE_OVER       | Move mouse into (triggered when moving from one display node to another) |
| mouseout       | Laya.Event.MOUSE_OUT        | Move mouse out (triggered when moving from the current display node)        |
| click          | Laya.Event.CLICK            | Left mouse button click (click to lift and trigger)           |
| doubleclick    | Laya.Event.DOUBLE_CLICK     | Left mouse double-click (link twice)               |
| rightclick     | Laya.Event.RIGHT_CLICK      | Right mouse button click (click to lift and trigger)           |
| rightmousedown | Laya.Event.RIGHT_MOUSE_DOWN | Right mouse button                     |
| rightmouseup   | Laya.Event.RIGHT_MOUSE_UP   | Right mouse button lift                     |
| mousewheel     | Laya.Event. MOUSE_WHEEL     | Mouse Wheel Scroll                     |

##### 1.1.2 Basic touch events at the mobile end

The mobile end touch events are simple to the PC end, like clicks, presses, lifts, moves, and these PC end mouse events are common at the mobile end.

| Event Type        | Type of event for engine                | Description of event type                     |
| ----------- | ------------------------ | -------------------------- |
| mousedown   | Laya.Event.MOUSE_DOWN   | Touch it down.                       |
| mouseup     | Laya.Event.MOUSE_UP     | Touch and lift.                       |
| mousemove   | Laya.Event.MOUSE_MOVE   | Touch Move                       |
| mouseover   | Laya.Event.MOUSE_OVER   | Touch move into (triggered when moving from one display node to another) |
| mouseout    | Laya.Event.MOUSE_OUT    | Touch Move Out (triggered when moving from the current display node)        |
| click       | Laya.Event.CLICK        | Touch click (touch press and lift and trigger)           |
| doubleclick | Laya.Event.DOUBLE_CLICK | Touch double-click (several points)                 |

##### 1.1.3 Other common mouse interactive types

In addition to the basic mouse interaction type above, there are many other types of events, and here we can only list a few common mouse interaction events, more event types, and you can see the engine source, the Event class, or the official web API document.[Laya.Event](/docs/en/2.x/api/Event.html)

| Event Type  | Type of event for engine         | Description of event type  |
| ----- | ----------------- | ------- |
| blur  | Laya.Event.BLUR  | Mouse lost focus  |
| focus | Laya.Event.FOCUS | Mouse gets focus  |
| input | Laya.Event.INPUT | Form input value change |

##### 1.1.4 Custom Event Type

If the developers, in some cases, want to send an event themselves and then listen to the type of event they define, the LayaAir engine provides an event method.

![](/zh/3.0/basics/performanceoptimization-mouse-1.png)    

(Figure 1)

Example:

```typescript
onEnable(): void { 
	//Need to listen to custom test events first
  	this.xxx.on("test", this, () => {
		console.log("已收到test事件");
 	 });
}

onMouseDown(): void {
	//The logic of sending a self-defined event must be behind the logic of listening.
    this.xxx.event("test");
}
```

In the above example, we can see that a self-defined event is to follow the logic of listening to, and that it is to be noted that the node is to correspond to the node of listening, otherwise it will result in a failure to listen (equivalent to a signal not being on a channel).

#### 1.2 Mode of use of mouse events

The principles for the use of mouse events are basically, like the examples above, made up of both event detection and event distribution. Except that events other than custom events are sent by engines under certain conditions, when developers are familiar with each mouse event, and under the corresponding conditions, the corresponding mouse event is detected using the bugs provided by the engines.

##### 1.2.1 Event listener

The event detector has two means, one on a continuous basis, and the other once only once (automaticly removed).

```typescript
    /**
     * Registers the specified type of event detector object using the EventDispatcher object so that the bug can receive the event notification.
     * @param type event type.
     * The execution area of the @paramcaller event listening function.
     * @paramlister event listening function.
     * The echo parameters of the @param args (optional) event listening function.
     * @return this EventDispatcher object.
     */
    on(type: string, caller: any, listener: Function, args: any[] = null): EventDispatcher {
        return this._createListener(type, caller, listener, args, false);
    }

    /**
     * Registers the object of the specified type of event detector using the EventDispatcher object to enable the bug to receive notification of the event, which is automatically removed after one response.
     * @param type event type.
     * The execution area of the @paramcaller event listening function.
     * @paramlister event listening function.
     * The echo parameters of the @param args (optional) event listening function.
     * @return this EventDispatcher object.
     */
    once(type: string, caller: any, listener: Function, args: any[] = null): EventDispatcher {
        return this._createListener(type, caller, listener, args, true);
    }
```

On, as with the use of the Once, only if it does not want to continue listening, it needs to be removed manually and once does not need to be removed manually.

Example:

```typescript
//Keep listening to the click event.
this.xxx.on(Laya.Event.CLICK, this, () => {
	//The logical code after hearing the event...
});

//Listen to a close-up on close-up.
this.xxx.once(Laya.Event.CLOSE, this, this.onClosed);

onClosed(): void {
	//The logical code after hearing the event...
}
```

##### 1.2.2 Removal of event interception

If you want to remove the incident bug, the LayaAir engine offers three ways: off, off All, off All Caller. We'll talk about it separately.

##### off: delete a specified listening device

![img](/zh/3.0/basics/performanceoptimization-mouse-2.png) 

(Figure 2) 

As shown in figure 2, the parameters for deleting the bug are similar to those for using the bug, the type of event that you enter the bug, the execution area of the bug function, and the bug function is sufficient.

Example:

```typescript
//Click click event to continuously listen to xx objects
this.xxx.on(Laya.Event.CLICK, this, this.xxxOnClicked);

xxxOnClicked():void{
  //The logical code after hearing the event...
}

//Remove a click-in-event bug from a xxx object
this.xxx.off(Laya.Event.CLICK, this, this.xxxOnClicked);
```

##### offAll: Delete all listeners of the object that specify the event type

![img](/zh/3.0/basics/performanceoptimization-mouse-3.png) 

(Figure 3)

As shown in figure 3, all listeners of the target object ' s event type can be removed by passing on to the specified event type.

Example code as follows:

```typescript
//Remove all listeners of the Click Event type under xx objects
this.xxx.offAll(Laya.Event.CLICK);
```

##### offAllCaller: Remove all listeners that specify the execution field

![](/zh/3.0/basics/performanceoptimization-mouse-4.png)  

(Figure 4)

As shown in figure 4, the transfer to the executory field allows the deletion of all events listeners under the executory field.

Example:

```typescript
//Remove all listeners under xx objects from thisis executory field
this.xxx.offAllCaller(this);
```

##### 1.2.3 Mouse event life cycle in script

In addition to manually listening to mouse events, the mouse life-cycle approach of the script component can also be used directly if the developers use component development (which inherited the Laya.Script script class).

> This sub-section leaves the 3D scripts aside, with some differences between the use of 2D and 3D, and the 3D interaction will be presented in the following 3D sections.

The life-cycle approach associated with the mouse event in the script component is as follows:

```typescript
export default class Script2DTest extends Laya.Script {
    constructor() { super(); }

    onClick(e: Laya.Event): void {
        console.log("点击脚本所属的节点对象时触发");
    }

    onDoubleClick(e: Laya.Event): void {
        console.log("双击脚本所属的节点对象时触发");
    }

    onMouseDown(e: Laya.Event): void {
        console.log("鼠标在脚本所属的节点对象上按下时触发");
    }

    onMouseUp(e: Laya.Event): void {
        console.log("鼠标在脚本所属的节点对象上抬起时触发");
    }

    onMouseMove(e: Laya.Event): void {
        console.log("鼠标在脚本所属的节点对象上移动时触发");
    }

    onMouseOver(e: Laya.Event): void {
        console.log("鼠标进入脚本所属的节点对象时触发");
    }

    onMouseOut(e: Laya.Event): void {
        console.log("鼠标离开脚本所属的节点对象时触发");
    }

    onStageMouseDown(e: Laya.Event): void {
        console.log("鼠标在stage（舞台）上按下时触发");
    }

    onStageMouseUp(e: Laya.Event): void {
        console.log("鼠标在stage（舞台）上抬起时触发");
    }

    onStageClick(e: Laya.Event): void {
        console.log("鼠标在stage（舞台）上点击时触发");
    }

    onStageMouseMove(e: Laya.Event): void {
        console.log("鼠标在stage（舞台）上移动时触发");
    }
}
```

As can be seen from the sample code above, the mouse event life cycle of the script is directly as needed and no further interception is required (since the engine has been done listening, the life-cycle method of these events is the corresponding mouse event listening echo).

#### 1.3 Mouse event closing and opening: mouseEnabled

The hearing of a mouse event requires a prerequisite that the object of the node be allowed to receive the mouse event.

The attribute parameter to control whether the object receives the mouse event is mouseEnabled, which can be set in code or in the property panel in IDE, as shown in figure 5:

![img](/zh/2.x/layaair-ts/mouse-5-414e9626.png) 

(Figure 5)

The following examples are set in the code:

```typescript
//True allows the mouse event to be received, false forbids the mouse event to be received
this.xxx.mouseEnabled = true;
```

Normally, we don't have to set it up, and the engine will decide whether to turn it on depending on the characteristics of the components.

For example, images (Sprite, Image), text (Text, Label), etc., are not required to listen to mouse events in most cases, so the default is closed. But buttons (Button), tags (Tab), HTML text (HTMLDivElement), etc., have to interact with them by clicking on the operation, and the default is open.

At this point, there may be newcomers asking why I didn't set it on. Why is there no problem with the frame hearing the image of the mouse event?

That's because, when a mouse event is detected using a no or ance, the mouse event is closed by default and the engine is automatically opened. So, in most cases, we don't have to set it.

But what needs to be noted is that

If the mouse event is not accepted manually (mouseEnabled false), the engine will not be turned on when the event is being heard.

Moreover, the on and once listens to the object itself and the parent, and the object ' s sub-node object will not be opened automatically if it is not set. The default value is closed or will be closed and the mouse event cannot be received.

So, when our subnominal object is not able to click, check if the object is capable of receiving the mouse event.

> When a mouse event is received, the mouse impact test will consume performance and, in principle, is not an object that has to accept the mouse event, so as not to set it manually.

#### 1.4 Acquisition of stage coordinates to local coordinates

In the mouse interaction, in addition to hearing and responding to events, local coordinates are more commonly used to obtain the stage coordinates or node objects.

##### 1.4.1 Obtain the stage coordinates of the mouse

- Through`Laya.stage.mouseX`The X coordinates of the mouse on the stage are available.
- Through`Laya.stage.mouseY`You can get the Y coordinates of the mouse on stage.

##### 1.4.2 Conversion of stage coordinates to local coordinates

By Object`globalToLocal()`method to convert the stage coordinates to local coordinates.

Example:

```typescript
//Convert local coordinates of stage coordinates to objects XXX
let point: Laya.Point = this.XXX.globalToLocal(new Laya.Point(Laya.stage.mouseX, Laya.stage.mouseY));
console.log("打印局部坐标x,y", point.x, point.y);
```

#### 1.5 Common example use

The example of the use of the click event is relatively simple and is also reflected above. In this subsection, the mouse wheels at the end of the table are scaled, and the two finger gestures at the moving end are scaled, for example, to facilitate the use of the live action by the newer developers to understand the mouse interactive event.

##### 1.5.1 Example of mouse wheels to zoom at PC end

The following example allows the image to be scaled at the point where the mouse point is located, and by the interaction of the mouse wheel.

```typescript
export default class XX extends Laya.Script {
	private _owner: Laya.Image;
  
  onEnable(): void {
    this._owner = this.owner as Laya.Image;
    this.onMouseWheel();
  }
  
  /** 帧听滚轮事件，并处理滚动 */
  onMouseWheel(): void {
    //A frame to handle the roller incident.
    this.owner.on(Laya.Event.MOUSE_WHEEL, this, (e: Laya.Event) => {
      //Convert stage coordinates to local coordinates
      let point: Laya.Point = this._owner.globalToLocal(new Laya.Point(Laya.stage.mouseX, Laya.stage.mouseY));

      if (e.delta > 0) { //当滑轮向上滚动时，增加xy缩放值  
        this._owner.scaleX += 0.1;
        this._owner.scaleY += 0.1;
      }
      if (e.delta < 0) { //当滑轮向下滚动时，减少xy缩放值
        this._owner.scaleX -= 0.1;
        this._owner.scaleY -= 0.1;
        //Set xy Minimum Scale
        (this._owner.scaleX < 0.8) && (this._owner.scaleX = 0.8);
        (this._owner.scaleY < 0.8) && (this._owner.scaleY = 0.8);
      }

      //The position of the mouse after the scale
      let point2: Laya.Point = this._owner.globalToLocal(new Laya.Point(Laya.stage.mouseX, Laya.stage.mouseY));

      //Calculate Xy offsets caused by scaling
      let _offsetX = (point2.x - point.x) * this._owner.scaleX;
      let _offsetY = (point2.y - point.y) * this._owner.scaleY;

      //Fix Coordinate Position
      this._owner.x += _offsetX;
      this._owner.y += _offsetY;
    });
  }
}
```

##### 1.5.2 Examples of double finger scalding at mobile ends

The following example allows for a double finger centre to be used as the image centre, with a double finger movement.

```typescript
export default class XX extends Laya.Script {
	private _owner: Laya.Image;
    /** 缩放前的中心点坐标信息 */
    private lastPivot: Laya.Point;
  	/** 上次的距离值 */
    private lastDistance: number = 0;
  
   onEnable(): void {
  	  this._owner = this.owner as Laya.Image;
  }
  
  //Script life-cycle method that automatically triggers execution when the mouse presses on the object
  onMouseDown(e: Laya.Event): void {
    //Touch objects are considered to be scaled when the touch action array exists and is greater than one touch point
    if (e.touches && e.touches.length > 1) {
      //Use the initial touch coordinates to de-square them and record them as the initial two-finger distance.
      this.lastDistance = this.getDistance(e.touches);
      //Pointing coordinates of the center of the finger before recording the scaling
      this.lastPivot = this.setPivot(e.touches);
      //If you press it, you're going to listen to the gestures and move the events and deal with the logic.
      this._owner.on(Laya.Event.MOUSE_MOVE, this, this.mouseMove);
    }
  }
  
  onMouseUp(e: Laya.Event): void {
    //When the mouse or hand gesture is raised, remove the bug
    this._owner.off(Laya.Event.MOUSE_MOVE, this, this.mouseMove);
  }
  
  /** 鼠标（或手势）在对象上移动时触发的事件侦听方法 */
  mouseMove(e: Laya.Event): void {
    /**当前的双指距离*/
    let distance: number = this.getDistance(e.touches);

    //Set Scale
    this._owner.scaleX += (distance - this.lastDistance) * 0.01;
    this._owner.scaleY += (distance - this.lastDistance) * 0.01;
    //Set scaling limit
    (this._owner.scaleX < 0.8) && (this._owner.scaleX = 0.8);
    (this._owner.scaleY < 0.8) && (this._owner.scaleY = 0.8);
    (this._owner.scaleX > 5) && (this._owner.scaleX = 5);
    (this._owner.scaleY > 5) && (this._owner.scaleY = 5);

    //Centre position (local) of the scaled gesture
    let nowPivot = this.setPivot(e.touches);

    //Calculate Xy offsets caused by scaling
    let _offsetX = (nowPivot.x - this.lastPivot.x) * this._owner.scaleX;
    let _offsetY = (nowPivot.y - this.lastPivot.y) * this._owner.scaleY;
	
    //Fix Coordinate Position
    this._owner.x += _offsetX;
    this._owner.y += _offsetY;

    //Saves the current value for next calculation
    this.lastDistance = distance;
  }
  
  /**
     * Calculate and set multi-point central point coordinates
     * @param gestures array
     */
  setPivot(touches: Array<any>): Laya.Point {
    let Point0: Laya.Point = this._owner.globalToLocal(new Laya.Point(touches[0].stageX, touches[0].stageY));
    let Point1: Laya.Point = this._owner.globalToLocal(new Laya.Point(touches[1].stageX, touches[1].stageY));
    return new Laya.Point((Point0.x + Point1.x) / 2, (Point0.y + Point1.y) / 2);
  }
  
  /** 计算两个触摸点坐标之间的距离 */
  getDistance(touches: Array<any>): number {
    //Initial value is 0
    var distance: number = 0;
    if (touches && touches.length > 1) {
      //Calculate distance
      let dx: number = touches[0].stageX - touches[1].stageX;
      let dy: number = touches[0].stageY - touches[1].stageY;
      distance = Math.sqrt(dx * dx + dy * dy);
    }
    return distance;
  }
}
```

### 2. Pointer Pass-Through and Hit Areas

> The reason why the penetration was singled out for presentation is that it was a common place for newers to step on a pit because it was relatively easy to cause developers to misuse.
>

Whether or not to penetrate API is mouseThrough, which can be set by code or by visualization in the IDE property panel, as shown in figure 6.

![img](/zh/2.x/layaair-ts/mouse-6-ddabe3bd.png) 

(Figure 6)

The following examples are set in the code:

```typescript
//Tries can penetrate, false cannot penetrate (default value)
this.xxx.mouseThrough = true;
```

#### 2.1 Understanding the distinction between penetrating and unaccepted events

If the mouse can penetrate the currently displayed object, the object that is listening does not hear the event. For example, the button is penetratable, and there is no feedback from the button clicking.

The effect of penetration (mouseThrough true) is the same as that of the earlier presentation of mouse event shutdown (mouseEnabled false).

But there is a difference in the logic of the bottom.

When a mouse event closes for an object, even if the object is heard, the mouse impact detects the object directly interrupts the relativization test, resulting in the object and its sub-object being unable to accept the mouse event.

Instead, the penetration was determined to be unattended only when the display area of the uncollapsed drawings was detected, and the sub-objects continued to be detected.

Therefore, direct interruption detection performance is higher if continuous detection of the mouse event is not required.

#### 2.2 Uninterrupted: mouseThrough is false

The default value of MouseThrough is false, which can be understood as impenetrable, which is the characteristic of most cases, but in some cases it can also be penetrating. That is why some new developers are confused before they fully understand the properties.

##### 2.2.1 Determination of non-penetrating conditions

When mouseThrough is false, the mouse impact area is calculated based on the width of the current object (width, height). A wide range is an impenetrable area.

##### 2.2.2 Auto-counting of leniency cases

Like some graphic UI components, such as Image, Button, Tab, TextInput, etc., even when the image component is used for Sprite, these are automatically calculated if they are not manually set up. So, for visible graphics, the default automatically calculates the width.

##### 2.2.3 Situations requiring manual width

For the UI components of the container class without sub-nodes (e.g. Box, HBox, VBox, etc.), or when a packaging is used for Sprite (there is no textture), and for text components without text content, these empty nodes are not manually set in width, as figure 7 shows. There is no width, so no mouse impact area is worn through.

> Empty nodes are those that do not have any (resource path, text) component. Even a transparent image of img is a graphic node with a resource path.

![IMG](/zh/2.x/layaair-ts/mouse-7-3f0ded1f.png)  

(figure 7)

When these are encountered, the width has to be set manually, as shown in figure 8. A mouse impact area allows for inoperable feedback to be detected in the area.

![IMG](/zh/2.x/layaair-ts/mouse-8-ea32968a.png)  

(Figure 8)

##### 2.2.4 The presence of sub-points in packaging-type components

These container-type components, such as Box and those inherited from Box, are automatically calculated on the basis of the location of the sub-point if there are sub-points, even if no width is set.

If a single sub-node is to be displayed, the sub-node is required to be shown to calculate the width automatically.

Sub-nodes are empty and at least two nodes at different locations are used to calculate the width automatically.

Of course, if the automatic calculation of the width is not intended, it can be set manually.

##### 2.2.5 Custom mouse impact area (non-penetratible area)

The mouse impact area described earlier, whether automatically calculated or manually set, is a rectangular area based on the initial coordinates and width.

How should we achieve a self-defined collision zone such as a circle, polygon?

Engines can also use graphics to draw graphics to achieve a custom mouse impact area. As shown in figure 9, we add a circular graphics area to the Sprite node.

![img](/zh/2.x/layaair-ts/mouse-9-342da6ce.png)  

(Figure 9)

And then we need to set the rendertype type of the area that is drawn in a circular, as shown in figure 10. Even an empty node will be an impenetrable area based on this.

![img](/zh/2.x/layaair-ts/mouse-10-26859a1a.png) 

(Figure 10)

If it is not an empty node, there already exists a rectangular impenetrable zone where the area of collision is wide. The area of collision is drawn with a higher priority than the area of wide impact, and once the area of collision is surveyed, the area of wide collision will no longer be detected.

#### 2.3 Detailed decipher: mouseThrough is true

It's set to penetrate, not all components are in penetrating condition. It's based on drawing conditions that determine whether to penetrat or not, so we have to understand it thoroughly in order to be properly used.

##### 2.3.1 Determination of penetrating conditions

When mouseThrough is True, the penetrating conditions will not be related to the width of the object, but to the drawing of the display area on the object.

Draws an area that shows the impact of the mouse,**No display area drawn or outside the drawing display area**He was found to have been hit by a mouse crash.**Failure to listen to feedback is the effect of penetrating.**

The use of the graphics drawing area takes three forms: through the creation of IDE, through the engine API, and through the succession of the Graphics class.

> Note: MouseThrough has a graphics area, an area where it's true**I can't get through.**。

##### IDE creates the Graphics graphics.

As shown in figure 11:

![img](/zh/2.x/layaair-ts/mouse-11-6b1b1d28.png) 

(figure 11)

Unlike the mouseThrough false, the Graphics graphics created for true can change the rendering type (renderType) without modification, and the graphs drawn by graphics are the state of display, and if modified to hit, the drawings are purely mouse impact areas and are not visible.

##### Create Graphics graphics by engine API,

Example:

```typescript
//Draws a rectangular graphic with a color value of #fff000 based on the width of the object.
this.sp.graphics.drawRect(0,0,this.sp.width,this.sp.height,"#fff000"); 
```

##### After the graphic drawings of the Graphics class of engines,

For example, the engine produces AutoBitmap for the UI component to display images.

##### 2.3.2 Components with invalid penetrating settings

As described above, it is easier to understand that the penetrating settings are not effective by adding graphics to objects by means of IDE or code.

This section focuses on the ineffectiveness of the engine ' s own UI component settings.

##### ImageUI Component

Some of LayaAir ' s image UI components were drawn by inheriting the AutoBitmap from Graphics, so when the components mouseThrough were True, if the image resources (skins are images of a valid path), there was a graphics plot area, thus rendering the penetrating settings ineffective.

The components of the penetrating settings are: Image, Button, CheckBox, Radio, Clip, FontClip, ComboBox, VScroll Bar, HScroll Bar, TextInput, and TextArea.

> If these components do not have skin resources, there is only width, the penetration settings are still valid. As described above, the object is not recognized as width, and the area where the graphics are drawn is the area of the mouse impact (inoperable).

##### Packaging Component

In addition to these skin-based image display components, Box packagings and container-type components inherited from Box packagings, when set in bgColor, this background color is also a rectangled area drawn by graphics. So in this case, MouseThrough is true, and the background color range is not permeable.

##### 2.3.3 How to make inoperable components capable of penetrating

For example, Image displays the components, which can be detected when MouseThrough is a true, and cannot penetrate. MouseThrough can also automatically obtain width or penetrate.

Although in the vast majority of cases, images do not need to be penetrated, if in exceptional circumstances, what should be done to achieve penetration?

When mouseThrough is a false (unpenetrating settings), add any drawing to the objects of the UI component and then set the object ' s graphics graphics type to unHit, as shown in figure 12. The component is in a penetrating state.

![img](/zh/2.x/layaair-ts/mouse-12-075b6322.png) 

(figure 12)

#### 2.4 Summary of penetrating and non-penetrating applications

The penetrating settings (mouseThrough is true) are mainly applied to packaging-type components (Sprite is also a container), and the image UI components are not set.

If the image UI component must be set to be penetratable, this can be done by not penetrating (museThrough is false) settings and adding unHit-type graphics.

The default setting is mouseThrough, which, while it can also be inoperable by mapping the area for true, is not to be used because penetrating uses the gatGraphicBounds to capture the drawing area (the mouse impact area) and to consume CPU more, with frequent use likely to cause Caden.

If the rectangular impact area is not sufficient, you can use graphics to draw graphics and use them as a collision area (readerType hit). When there is a mouse impact area drawn by graphics, the mouse area is no longer high as a mouse impact area.

### 3. Optimizing Mouse Interaction

#### 3.1 Stop Event Bubbling with stopPropagation

The mouse event stream includes the capture phase, the target phase and the bubble phase.

- (a) Capture phase: this phase of the engine will be used from stage to detect stage and its sub-objects, whether the mouse coordinates are in the object ' s impact area until the target object (the mouse coordinates are in the impact area) is located or any object is missed;


- Target phase: target audience targeted;
- Bubble phase: events leave the target and are notified up to the stage by node level until they reach the stage.

Here, we can see by the picture of events in figure 13,

![13](/zh/3.0/basics/performanceoptimization-mouse-13.png) 

(figure 13)

We can see from the schematics that, at the capture stage (detecting whether the object had a mouse impact), it is divided into two dimensions, one starting with Stage, to the subpoint, and then to the Sun node, the chain structure. The other dimension is that the same node is captured in the reverse order of the number of the nodes.

> As the order of nodes is greater and the upper layers are more visible, the test is also conducted in reverse capture based on the first-to-first-test principle.

The order of bubbles is the subsequent detection of the first bubbles and returns to Stage along the path of the node chain from the sub-point to the parent node.

Engines provide a method of stoppropagation in the event category to stop subsequent events from spilling. Use it not only saves performance, but also avoids multiple event responses that are detected simultaneously in the parent-child node chain.

For example, we use stopprogamation for Sun's Node A of figure 13, so sub-node 0, Stage node will no longer generate interception feedback.

What needs to be noted is that if both grandkids are sub-nodes of one node, one of the grandkids uses stoppropagation without affecting the bubble path of another node. The bubble flow is shown in figure 14.

![img](/zh/3.0/basics/performanceoptimization-mouse-14.png) 

(Figure 14) 

Examples of codes to stop bubbles are:

```typescript
onEnable(): void {
  //Use stopPropagation during manual frame listening
  this.XXX.on(Laya.Event.MOUSE_DOWN, this, (e: Laya.Event) => {
    //Use of StopPropagation to interrupt the blistering cycle of subsequent events and improve performance
	//This method would prevent the handling of all incident detectors in the follow-up nodes of the current node in the event stream.
    //This method does not affect any event listener in the current node (current Target).
    e.stopPropagation();
  });
}

//Use of stopPropagation in life-cycle approaches
onMouseDown(e: Laya.Event): void {
  e.stopPropagation();
}
```

#### 3.2 Pointer Hit Test Priority with hitTestPrior

When an event is detected, a number of re-entry tests occur in each movement, and each test, if not interrupted earlier, runs from stage until all sub-nodes are detected in a later stage. Thus, when layers are complex and more interactively listened to, performance also affects. The principle of optimised here is to interrupt the re-entry as early as possible.

##### 3.2.1 Priority detection sub-objects (falle)

When hitTestPrior is false, the target is given priority until all nodes on the stage have been tested and the target has not been found before the object is detected.

##### 3.2.2 Priority detection of this object (true)

When hitTestPrior is true and is impenetrable (museThrough is false), priority is given to the object.

If the mouse captures the missed object (the mouse is not in the object's mouse impact area), the detection of the object and its subpoint object is interrupted directly.

> If the penetration is allowed when this object is given priority, it will result in a direct interruption of the detection within the penetrating range and the failure to proceed to the detection of the sub-point object, the penetration loses its value.
>
> It must therefore be used in combination with impenetrable and to interrupt the mouse impact detection outside the object area.

If the mouse hits the object, the sub-point object will continue to be tested backwards. Until all sub-point objects are detected, or the target will be found and the test will be interrupted.

##### 3.2.3 Differentiation between the setting of the detection priority and the application scenario

The primary test object (true) is an optimistic model, whereby an early interruption of the test when the object is not hit reduces the consumption of the sub-point relativation test. However, this also results in the sub-point object being undetected outside the impact area of the object.

![img](/zh/2.x/layaair-ts/mouse-15-11a0b51f.png) 

(Figure 15)

For example, the red frame in figure 15 does not respond to the mouse event if it is a wide range of this object, when we only listen to this object, the red box button, and the part of the body outside the red frame.

Therefore, when using this object as a priority, a sub-point is required within the object's mouse impact area or outside the impact area, and there is no need for event detection feedback.

Otherwise, it would be possible to use a false setting that gives priority to sub-objects.

##### Default value for priority detection

In most cases, the default values are preferred for sub-objects (hitTestPrior is false). However, in some cases, the default is preferred for this object.

The first is the stage, the default value is True. Because normally, the sub-node does not need to exceed the stage, unless, in some cases, full screen fit, it may lead to a display of breadth beyond the stage, where the part beyond the stage is unable to respond to an event. If you need to respond to an event, developers can guarantee, for example, that the stage size is consistent with the display.

And the scene components (Scene, View, Dialog), which normally do not have to exceed the size of the scene, automatically set the site's hitTestPrior as True as long as the scene is more than zero. If the developers manually set the scene to penetration (mouseThrough is True), the engine will not automatically change, and the default value is false.

#### 3.3 Incident optimization techniques

##### 3.3.1 Reasonable use of the mouse event closed

When the mouse event is closed (museEnabled is false) the mouse impact test will not be performed on the node and the sub-node. This saves the performance consumption associated with the subnominal retreat.

As described above, the mouse event for components such as Sprite, Image and others is by default closed (false), but once onon or once listens, the object and the parent node of the object are automatically set as true (manually closed open).

So, as far as possible, we will need to listen to nodes independently from the deeper node chain, avoid inserting the listening node object into the non-received node object (especially the node level) and keep the node that does not need to be listened to off the mouse event so that the maximum possible reduction of the node is unnecessarily consumed.

##### 3.3.2 Minimize opening of penetration for graphics

Penetration is a more common attribute function. In figure 16, for example, we open the penetration for both the background (rightBG) and the role (role), so only the button (btn2) triggers the mouse event when the background is being listened to. Otherwise, the mouse event will be triggered anywhere in the background.

![img](/zh/2.x/layaair-ts/mouse-16-061f792b.png) 

(Figure 16)

It is important to note that penetrations are mainly used for the Sprite, Box and packaging components and, when graphics are not available, do not trigger graphic-wide impact area calculations.

In the penetrating (mouseThrough true) mode, when graphics are present, not only is the penetrating function transformed into an impermeable area for drawing graphic areas, but it can also result in more energy consumption by acquiring graphic width impact areas, and frequent access to graphics is even likely to lead to Caden.

For example, the background in figure 16 (rightBG) uses Sprite node objects, which, if replaced with Image objects, would not only fail to achieve penetration but would also cause unnecessary performance consumption.

> If the Image object must be used to penetrate, you can first set it as impenetrable and then set it as the type of rendering of the drawings to unHit (cf. subsection 2.3.3).

### 4. 3D Mouse Interaction

#### 4.1 The difference between 2D interaction and 3D interaction

The 2D mouse interacts with the 2D screen space area of the node object using the mouse coordinates on the screen (pixels) for impact detection to achieve the mouse impact feedback logic.

In a three-dimensional world, it is clear that it is not possible to test whether a three-dimensional model produces clicks, presses, lifts, etc. interactive mouse action through a pixel impact on a 2D screen.

In particular, in three-dimensional spaces, objects are shown to have complex relationships in space, such as far-reaching proximity, layering, tailoring, and father and son, and to be constantly changing.

The 3D mouse interactively used the 3D physical engine to first launch a 3D-space ray based on the 2D screen space coordinates of the mouse and then to detect whether the 3D collider of the mouse-ray had collided with an object in the 3D-space.

#### 4.2 3D mouse event interactive

3D events interacted and the mouse events were heard on the same basis as 2D, although 3Ds were needed on the stage.

Then the collision test must be introduced into the 3D physical engine bank, as shown in figure 17.

![img](/zh/2.x/layaair-ts/mouse-17-edb2cd16.png) 

(Figure 17)

The physical impact detection of the rays is then carried out through the mouse coordinates of the screen, and the information such as the state and results of the detection is returned.

If no 3D object is encountered, the impact object (collider.owner) is null.

If a 3D object is encountered, the first 3D object is returned.

Examples of codes are as follows:

```typescript
export class MouseInteraction {
  private _scene: Laya.Scene3D;
  private _camera: Laya.Camera;  
  /** 输出射线检测碰到的目标对象 */
  private _outHitResult: Laya.HitResult = new Laya.HitResult();
  private _ray: Laya.Ray;
  private point: Laya.Vector2 = new Laya.Vector2();
  onEnable(): void {
    //Create 3D scenes
    this._scene = (<Laya.Scene3D>Laya.stage.addChild(new Laya.Scene3D()));
    //Add 3D camera
    this._camera = (<Laya.Camera>(this._scene.addChild(new Laya.Camera(0, 0.1, 100))));
    
    /** 省略若干代码 */
    
    //Light initialization (must initialize)
    this._ray = new Ray(new Vecntetor3(0, 0, 0), new Vector3(0, 0, 0));
    //Listen to mouse events on stage
    Laya.stage.on(Laya.Event.MOUSE_DOWN, this, this.onMouseDown);    
  }
  
  /** 鼠标按下时的逻辑处理 */
  onMouseDown(): void {
    this.point.x = Laya.stage.mouseX;
    this.point.y = Laya.stage.mouseY;
    //Use the mouse coordinates on the stage to produce a 3D space ray
    this._camera.viewportPointToRay(this.point, this._ray);
    //Use of the radial detection method for physical engines to detect collisions
    this._scene.physicsSimulation.rayCast(this._ray, this._outHitResult);
    //If the collision is successful, the logic of the collision is handled, judging by the state of the test results.
    if (this._outHitResult.succeeded) {
      //Output the first 3D object object to crash
      console.log("碰撞到物体: " + this._outHitResult.collider.owner.name);
    }
  }
}
```

#### 4.3 Pointer Pass-Through in 3D

In some cases, 3D objects may overlap and cross-position, with the need for events such as penetrating clicks, and we may also have a mouse-interactive penetration of 3D space objects.

As the impact detection of 3D mouse events is based on physical engines, penetration is also based on physical impact control.

3D object objects do not set or close physical collisions. Natural penetration occurs.

If a 3D object has a physical collision requirement, it only needs to form an penetrating response to the mouse event.

##### 4.3.1 penetrating: detection of all collision objects

The last example.`rayCast()`The method, which returns the results when the first 3D object is hit, is also a common requirement in most cases, with less energy consumption. If we want to penetrate multiple 3D objects, we need to use them.`rayCastAll()`Method.

Examples of codes are as follows:

```typescript
export class MouseInteraction {
  private _scene: Laya.Scene3D;
  private _camera: Laya.Camera;  
  /** 输出射线检测碰到的全部目标对象 */
  private _outs: Array<any> = [];
  private _ray: Laya.Ray;
  private point: Laya.Vector2 = new Laya.Vector2();
  onEnable(): void {
    //Create 3D scenes
    this._scene = (<Laya.Scene3D>Laya.stage.addChild(new Laya.Scene3D()));
    //Add 3D camera
    this._camera = (<Laya.Camera>(this._scene.addChild(new Laya.Camera(0, 0.1, 100))));
    
    /** 省略若干代码 */
    
    //Light initialization (must initialize)
    this._ray = new Ray(new Vecntetor3(0, 0, 0), new Vector3(0, 0, 0));
    //Listen to mouse events on stage
    Laya.stage.on(Laya.Event.MOUSE_DOWN, this, this.onMouseDown);    
  }
  
  /** 鼠标按下时的逻辑处理 */
  onMouseDown(): void {
    this.point.x = Laya.stage.mouseX;
    this.point.y = Laya.stage.mouseY;
    //Use the mouse coordinates on the stage to produce a 3D space ray
    this._camera.viewportPointToRay(this.point, this._ray);
    
    //Multiple penetrating tests using the ray detection method of the physical engine
    this._scene.physicsSimulation.rayCastAll(this._ray, this._outs);
    if (this._outs.length > 0) {
      for (let i = 0; i < this._outs.length; i++) {
        console.log("碰撞到物体(" + i + "): " + this._outs[i].collider.owner.name);
      }
    }
  }
}
```

##### 4.3.2 Penetration control: collision clustering and filtering

The penetrating process may require collision detection, or it may not want detection. It can be handled through collision clusters and filtering clusters.

The API in the Collision Group, the API in the Collision Group is the CanCollide With, and these are the ones in which we're going to be able to get a lot of money.[Documents used in physical engines](/layaair-ts/3d/physics3d/beginner/)It's very detailed. It's not going to start here. We'll show it directly by example code.

```typescript
export class MouseInteraction {
  private _scene: Laya.Scene3D;
  private _camera: Laya.Camera;  
  /** 输出射线检测碰到的全部目标对象 */
  private _outs: Array<any> = [];
  private _ray: Laya.Ray;
  private point: Laya.Vector2 = new Laya.Vector2();
  onEnable(): void {
    //Create 3D scenes
    this._scene = (<Laya.Scene3D>Laya.stage.addChild(new Laya.Scene3D()));
    //Add 3D camera
    this._camera = (<Laya.Camera>(this._scene.addChild(new Laya.Camera(0, 0.1, 100))));
    
    /** 省略若干代码，详情参照官网3D鼠标交互示例 */
    var meshCollider2 = layaMonkey_clone2.addComponent(PhysicsCollider);
    var meshShape2 = new MeshColliderShape();
    meshShape2.mesh = layaMonkey_clone2.meshFilter.sharedMesh;
    meshCollider2.colliderShape = meshShape2;
    //Set up a collision group for collisions of objects that do not require collisions, for COLLISIONFILTERROUP_CUSTOMFILTER2
    meshCollider2.collisionGroup = Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
    
    //Light initialization (must initialize)
    this._ray = new Ray(new Vecntetor3(0, 0, 0), new Vector3(0, 0, 0));
    //Listen to mouse events on stage
    Laya.stage.on(Laya.Event.MOUSE_DOWN, this, this.onMouseDown);    
  }
  
  /** 鼠标按下时的逻辑处理 */
  onMouseDown(): void {
    this.point.x = Laya.stage.mouseX;
    this.point.y = Laya.stage.mouseY;
    //Use the mouse coordinates on the stage to produce a 3D space ray
    this._camera.viewportPointToRay(this.point, this._ray);
    
    /** 过滤条件：不可碰撞的3D物体为，除了COLLISIONFILTERGROUP_CUSTOMFILTER2之外的，都可以碰撞 */
    let canCollideWith = Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER ^ Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
    //Several penetrating tests were conducted using the ray detection method of the physical engine, but COLLISIONFILTERROUP_CUSTOMFITER2 was excluded
    this._scene.physicsSimulation.rayCastAll(this._ray, this._outs, 2147483647, Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER, canCollideWith);
    if (this._outs.length > 0) {
      for (let i = 0; i < this._outs.length; i++) {
        console.log("碰撞到物体(" + i + "): " + this._outs[i].collider.owner.name);
      }
    }
  }
}
```

And we see from the code above that the two changes are mainly compared to the sample code for impacting all objects -- first, the collision clustering of the collisions of the collisions of objects that do not need to be involved in the collisions, and, second, the filtering of the collision detections during the ray detection, which circumvents the previously set collision cluster objects.

> For details on collision groups, see [A 3-D physical engine for LayaAir.](/layaair-ts/3d/physics3d/beginner/).

#### 4.4 Life-cycle approach to 3D mouse events

Like 2D scripts, 3D scripts have a mouse event life-cycle approach. Our scripts are inherited.`Laya.Script3D`This will be available for use.

However, what needs to be noted by developers is that, since the 3D mouse interaction is based on the physical engine, the normal use of these mouse event life cycle methods is conditional on the introduction of the physical engine library, the addition of physical components to the 3D object of the script, and the setting of a collisioner. Also, the number and name of the mouse event life cycle differ from 2D to 3D.

The following is the sample code (changed from the 3D example created on the basis of IDE):

```typescript
export default class GameUI extends ui.test.TestSceneUI {
    constructor() {
        super();
		
        //Add 3D scene
        var scene: Laya.Scene3D = Laya.stage.addChild(new Laya.Scene3D()) as Laya.Scene3D;

        //Add Camera
        var camera: Laya.Camera = (scene.addChild(new Laya.Camera(0, 0.1, 100))) as Laya.Camera;
        camera.transform.translate(new Laya.Vector3(0, 3, 3));
        camera.transform.rotate(new Laya.Vector3(-30, 0, 0), true, false);

        //Add Direction Light
        var directionLight: Laya.DirectionLight = scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
        directionLight.color = new Laya.Vector3(0.6, 0.6, 0.6);
        directionLight.transform.worldMatrix.setForward(new Laya.Vector3(1, -1, 0));

        //Add Custom Model
        var box: Laya.MeshSprite3D = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createBox(1, 1, 1))) as Laya.MeshSprite3D;
        box.transform.rotate(new Laya.Vector3(0, 45, 0), false, false);
        var material: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
		Laya.Texture2D.load("res/layabox.png", Laya.Handler.create(null, function(tex:Laya.Texture2D) {
				material.albedoTexture = tex;
		}));
        box.meshRenderer.material = material;

        //Add a 3D script component to the box node
        box.addComponent(Script3DTest);
        //Add a physical component to the box node
        let _PhysicsCollider =  box.addComponent(Laya.PhysicsCollider);
        //Set Collider
        _PhysicsCollider.colliderShape = new Laya.BoxColliderShape();
    }
}
```

The mouse event life-cycle approach for the script component is seven, with the following examples:

```typescript
export default class Script3DTest extends Laya.Script3D {

    onMouseEnter(): void {
        console.log("onMouseEnter:鼠标移动时,鼠标进入脚本所属的3D对象时触发，只在刚进入的时候触发一次");
    }

    onMouseOver(): void {
        console.log("onMouseOver:鼠标在脚本所属的3D对象时触发,每帧都在触发");
    }

    onMouseDown(): void {
        console.log("onMouseDown:鼠标在脚本所属的3D对象上按下时触发");
    }

    onMouseClick(): void {
        console.log("onMouseClick:鼠标在脚本所属的3D对象上点击时触发");
    }

    onMouseUp(): void {
        console.log("onMouseUp:鼠标在脚本所属的3D对象上抬起时触发");
    }

    onMouseDrag(): void {
        console.log("onMouseDrag:鼠标拖拽对象时触发,鼠标在脚本所属的3D对象时,按住鼠标任意键,每帧都在触发");
    }

    onMouseOut(): void {
        console.log("onMouseOut:鼠标移动时,鼠标离开脚本所属的3D对象时触发");
    }
}
```

Finally, we changed the previous example of manual hearing of mouse events to a life-cycle approach in the script model.

Example:

```typescript
export class MouseInteraction {
  private _scene: Laya.Scene3D;
  private _camera: Laya.Camera;
  onEnable(): void {
    //Create 3D scenes
    this._scene = (<Laya.Scene3D>Laya.stage.addChild(new Laya.Scene3D()));
    //Add 3D camera
    this._camera = (<Laya.Camera>(this._scene.addChild(new Laya.Camera(0, 0.1, 100))));
    
    /** 省略若干代码 */
    
 	//Need to add a test script to every 3D node object that requires feedback on the mouse event
    staticLayaMonkey.addComponent(MouseEventScript);
    layaMonkey_clone1.addComponent(MouseEventScript);
    layaMonkey_clone2.addComponent(MouseEventScript);
    layaMonkey_clone3.addComponent(MouseEventScript);
  }
}

/** 鼠标事件检测脚本*/
class SceneScript extends Script3D {
  onAwake() {
    //Retrieve text objects
    this.text = Laya.stage.getChildByName("text");
  }

  /**鼠标在脚本所属的对象上按下时触发的事件生命周期方法*/
  onMouseDown() {
    //Show text when the mouse is pressed on the object
    this.text.text = "碰撞到了：" + this.owner.name;
  }
}
```

#### 4.5 Multitouch controls at mobile ends

Since mobile end equipment is dominated by mobile phones, multi-touch control has a very limited operational space on small screen devices, usually consisting of a contraction or expansion of two or more fingers to handle the scaling of the whole or a particular object.

So, multitouching usually does not require the use of 3D physical tests, so we can use 3D scripts or 2D scripts. Here we use 3D scripts and 3D APIs.

Input3D Quantity of Access to Touch Points`touchCount()`The way to get a touch point is...`getTouch()`。

Example:

```typescript
/** 省略若干代码，可参照官网示例 */
onUpdate(): void {
  //Get the number of touch points
  var touchCount: number = this._scene.input.touchCount();
  if (touchCount>1) {
    //Get the first two touchpoint data
    var touch: Touch = this._scene.input.getTouch(0);
    var touch2: Touch = this._scene.input.getTouch(1);
    //Is it the first touch that just pressed?
    if (this.twoFirst) {
      //Get the touch point position
      this.disVector1.x = touch.position.x - touch2.position.x;
      this.disVector1.y = touch.position.y - touch2.position.y;
      this.distance = Vector2.scalarLength(this.disVector1);
      this.twoFirst = false;
    } else {
      this.disVector2.x = touch.position.x - touch2.position.x;
      this.disVector2.y = touch.position.y - touch2.position.y;
      var distance2: number = Vector2.scalarLength(this.disVector2);
      //The distance from which the movement is based on gestures is expanded and changes in the z axis are set, resulting in a near-famous and small perceptive effect.
      let zValue = -0.01 * (distance2 - this.distance);
      if ((zValue < 0 && this._camera.transform.position.z > 0.6) || (zValue > 0 && this._camera.transform.position.z < 6)) {
        this.tmpVector.setValue(0, 0, -0.01 * (distance2 - this.distance));
        this._camera.transform.translate(this.tmpVector);
      }
      this.distance = distance2;
    }
  }
}
```



------

So here's the interactive part on the mouse, and if there's any problem, we'll welcome communication in the Layabox developers' community.https://ask.layabox.com/
