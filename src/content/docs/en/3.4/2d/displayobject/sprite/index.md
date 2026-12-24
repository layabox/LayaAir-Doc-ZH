---
title: "Sprite"
description: "The Sprite in the game is a display object that can be controlled on the screen. If the display object on the screen cannot be controlled, it is just a node. To be precise, a Sprite is a 2D image that can be transformed into a controllable animation by changing its own properties, such as angle, position, scaling, color, etc."
slug: "2d/displayobject/sprite"
---

<span id="一概述"></span>

## 1. Overview

The Sprite in the game is a display object that can be controlled on the screen. If the display object on the screen cannot be controlled, it is just a node. To be precise, a Sprite is a 2D image that can be transformed into a controllable animation by changing its own properties, such as angle, position, scaling, color, etc.

`Sprite` is a list of basic graphics node. Through `graphics`, you can draw pictures or vector maps that support rotation, scale, location shift, etc. `Sprite` is also a container class that can be used to add multiple subs nodes. `Sprite` optimizes different situations, thus ensuring that a class is enriched while achieving high performance.

Furthermore, in LayaAir 2D UI, Sprite is the basic class of all node objects. As shown in Figure 1-1, the basic function of the Sprite class is inherited to all inherited node objects (because of space limitations, only subcategories of the Sprite section are listed in the chart and all inheritance relationships are referred to in [API Document](/docs/en/3.4/api/Sprite.html)), so the basic function of the Sprite class is explained in detail in this section, and subsequent node objects will not be described again.

![img](/zh/3.0/2d/displayobject-sprite-1-1.png) 

(Figures 1-1)



<span id="二ide中使用"></span>

<span id="2-using-sprite-in-the-ide"></span>


## 2. Use in IDE

<span id="21-创建精灵"></span>

<span id="21-creating-sprites"></span>


### 2.1 Create Sprite

<span id="211-scene2d中创建"></span>

<span id="211-creating-in-scene2d"></span>


#### 2.1.1 Created in Scene2D

In `Hierarchy` windows at Scene2D, any node or empty position can be created by right-click, as shown in figure 2-1: 

![2-1](/zh/3.0/2d/displayobject-sprite-2-1.webp)

(Animation 2-1)

No effect can be seen on the sprite created at this time. In fact, an empty 2D sprite node is created.



<span id="212-控件中创建"></span>

<span id="212-creating-from-the-widget-panel"></span>


#### 2.1.2 Create in control

Under the 2D label of `Widgets`, you can create a sprite under any node, as shown in figure 2-2 below: 

![2-2](/zh/3.0/2d/displayobject-sprite-2-2.webp)

(Animation 2-2)



<span id="22-基础属性"></span>

<span id="22-basic-properties"></span>


### 2.2 Basic attributes

As shown in Figure 2-3, elves have the following basic attributes:

![2-3](/zh/3.3/2d/displayobject-sprite-2-3.png)

(Figures 2-3)

| Base          | Function description       |
| ----------------- | -------------- |
| Location **Position** | Position coordinates for sprite |
| Width **Size**     | Sprite's Width     |
| anchor  **Anchor**   | Sprite ancor     |
| scale  **Scale**    | Scale of the sprite     |
| Slanting **Skew**     | Sprite's tilt angle |
| Rotation **Rotation** | Rotation of sprite   |
| Visible **Visible**  | Whether sprite is visible   |
| opacity  **Alpha**  | Sprite opacity   |

Let’s go through a set of operations to see how these attributes are operated, as shown in Figure 2-4: 

![2-4](/zh/3.0/2d/displayobject-sprite-2-4.webp)

(Animation 2-4)

Since the sprite at this time is just an empty node and has no display object, the adjustment of Visible and Alpha will not cause any display changes. Let's first take a look at some commonly used basic attributes:

<span id="221-位置position"></span>

#### 2.2.1 Position

The position of the sprite refers to the position of the canvas where the sprite's anchor point/pivot point is located. Position has two parameters, x and y. The upper left corner of the canvas is the origin. Pointing from left to right is the positive direction of the x-axis, and pointing from top to bottom is the positive direction of the y-axis.

<span id="222-大小size"></span>

#### 2.2.2 Size

The size of the sprite refers to the width (W) and height (H) of the sprite, in pixels.

<span id="223-锚点-anchor"></span>

#### 2.2.3 Anchor

The concept of **Axis Pivot** needs to be understood before anchoor is explained. The default axis of a Sprite object is located at its upper left corner, and the default position of the Sprite priority is based on the upper left corner.

The pivot point is the reference point, which determines the position of the Sprite on the stage. The pivot point is in pixels. The default X and Y coordinates are (0,0), which means the upper left corner of the picture is used as the reference point. When the default pivot point of the Sprite object is modified, and the position, scale, and rotation of the Sprite object are set, the pivot point is used as the basis, not the default coordinate value of the upper left corner of the Sprite object. Changing the pivot point can control the center of rotation and scaling, and also affects the object position, scaling center, and rotation center.

The anchor point anchor and the pivot point pivot are both reference points, which determine the position of the Sprite on the stage. The anchor point is measured in multiples of the width and height of the Sprite, and the value range is 0~1.

The axor anchor is changed along with the axle point pivot, which means **Modify ancchoor ancchoor is another simple way to change the axial pivot.**.

<span id="224-缩放大小scale"></span>

#### 2.2.4 Scale

The X and Y of Scale scale horizontally and vertically with the anchor point/pivot point as the center.

The default is 1, no scaling; the larger the positive value, the larger the scaling size.

Zoom to 0, invisible;

`-1` A mirror. The higher the negative, the larger the size of the mirror after the mirror.

<span id="225-倾斜角度skew"></span>

#### 2.2.5 Skew

The X and Y of Skew are tilted horizontally and vertically with the anchor point/pivot point as the center.

<span id="226-旋转角度rotation"></span>

#### 2.2.6 Rotation

The rotation is centered on the anchor/pivot point, with positive numbers representing clockwise rotation and negative numbers representing counterclockwise rotation.

<span id="227-可见性visialble"></span>

<span id="227-visibility"></span>


#### 2.2.7 Visialble

This is a Boolean value. Checking means true and visible. Unchecking means false, which means it is invisible. If the sprite loads the image at this time, it will not be displayed on the canvas.

<span id="228-透明度alpha"></span>

<span id="228-alpha"></span>


#### 2.2.8 Transparency Alpha

If the wizard loads an image, transparency can set the transparency of the image, ranging from 0 to 1.



<span id="23-sprite的特有属性"></span>

<span id="23-sprite-specific-properties"></span>


### 2.3 Sprite’s unique properties

![2-5](/zh/3.3/2d/displayobject-sprite-2-5.png)

(Figures 2-5) 

As shown in Figure 2-5, the attributes of the sprite are:

Texture `Texture`: Draw a picture or render texture.

Draws graphics `Graphics`: draws a graphic or a set of graphics.

<span id="231-image的texture"></span>

<span id="231-image-texture"></span>


<span id="231-textture-of-image"></span>

#### 2.3.1 Texture of Image

First of all, Sprite's Texture supports drawing by dragging or loading a picture as a texture Texture.

As shown in the animation 2-6, let’s understand the process of dragging a picture into the Texture property:

![2-6](/zh/3.0/2d/displayobject-sprite-2-6.gif)

(Animation 2-6)

> **Note: In the process of achieving the project development, if only one picture is drawn, the best possible use of Spirte objects is to be drawn via Texture. In 2D interface development, the image is required to be edited as " prime texture ", please refer to [Assets panel Notes](/basics/ide/assets/).**



<span id="232-rendertexture的texture"></span>

<span id="232-rendertexture"></span>


#### 2.3.2 RenderTextureTextureTexture

Render Texture is a special type of texture that is constantly updated and rendered at runtime. A typical use of a render texture is to set it as the camera's Target Texture property, which will cause the camera to render to the texture instead of rendering to the screen. It can then be used in Sprite objects like a normal texture.

As shown in figure 2-7, a created render texture (for production methods see [Mix with 3D](/ide/uieditor/use3d/)) is to be dragged into the Texture production at Sprite.

![2-7](/zh/3.0/2d/displayobject-sprite-2-7.webp)

(Animation 2-7)

> **Note: Render texture can only be set only by the Texture compliance of Sprite, and any other display object is set by the wrong way.**



<span id="233-graphics属性"></span>

<span id="233-graphics"></span>


#### 2.3.3 Graphics properties

By using the Graphics property, we can draw rectangles, circles, polygons and other graphics, as shown in animation 2-8:

![2-8](/zh/3.0/2d/displayobject-sprite-2-8.webp)

(Animation 2-8)

For a description of the drawing and the use of the code for each graphic, please refer to [Drawing Graphics](/ide/uieditor/graphics/) one item.



<span id="24-其它属性"></span>

<span id="24-other-properties"></span>


### 2.4 Other attributes

`杂项` Other aspects of the Enterprise are included, as shown in Figure 2-9:   

![2-9](/zh/3.3/2d/displayobject-sprite-2-9.png)

(Figures 2-9)

| Other                          | Function description                                                     |
| --------------------------------- | ------------------------------------------------------------ |
| blend mode  **Blend Mode**           | Specifies the blue mode to be used. The total number of options 9 is selected for nooral, add, multiply, Screen, overlay, Light, Lighter, mask, destinationOut |
| Acceptance of Mouse Time **Mouse Enabled**    | Accept mouse event                                             |
| Mouse penetrating **Mouse Through**        | Whether the mouse event is penetratable for this object 's collision detection                         |
| Priority for this object **Hit Test Prior**     | Specifies whether the mouse event detection is to be prioritized for itself or for its sub-objects         |
| Z Index **Zindex**                  | Controls the rendering of objects or elements in 2D scenes                 |
| Stack root                        | When a node becomes node, all its sub-units `zIndex` Both.**For itself.**to calculate instead of the root of the entire scenario, defaults to false |
| Optimize DrawCall **DrawCallOptimize** | Whether or not to turn on DrawCall optimization                                         |
| Cache Mode **Cache As**             | Whether to turn on static cache optimization                                         |
| mask  **Mask**                     | Set mask node object                                             |
| Click Area **Hit Area**             | Click Area                                                     |
| Post-processing **Filters**              | UI filter effect                                                   |

> Of which Mouse Enabled, Mouse Thorough, Hit Test Prior, Hit Area are uniformly explained in "2.4.6 Mouse Operations Associated with Property"



<span id="241-关于节点层级关系"></span>

<span id="241-node-hierarchy"></span>


#### 2.4.1 About node hierarchy

As shown in figure 2-10, two Sprites have been added to Hierarchy Panel, in order to be added, and the (sprite2) scene added to it is displayed above.

If developer wants node to change the display of hierarchy while running, you can**Coded**Settings `ZOrder` (Z sorts, changing this value, reorders all objects of the same container according to the size of the value. The larger the value, the more it is. The default is 0), reference to section 3.4.1 at the end.

![2-10](/zh/3.1/2d/displayobject-sprite-2-10.png)

(Figure 2-10)



<span id="242-设置blendmode"></span>

<span id="242-blendmode"></span>


#### 2.4.2 Set BlendMode

As shown in the animation 2-11, we set up two Sprites in the IDE. Originally, Sprite2 covered Sprite1. After using the BlendMode as "lighter", look at the running effect. The colors of the two Sprites are superimposed. .

![2-11](/zh/3.0/2d/displayobject-sprite-2-11.gif)

(Animation 2-11)

> **Note: IDE provides nine modes of nooral, add, multiply, screen, overlay, light, lighter, mask, destinitionOut. The mode of the lighter, the original and the new graphics show that the intersections are coloured.**



<span id="243-设置draw-call-optimize"></span>

<span id="243-draw-call-optimization"></span>


#### 2.4.3 Set up Draw Call Optimize

If true, it means that DrawCall optimization is enabled.

> DrawCall is referred to [Engines Statics](/basics/ide/projectsettings/statistics/).

![2-4-3-1](/zh/3.3/2d/displayobject-sprite-2-4-3-1.png)

The new 2D system in LayaAir 3.3 supports dynamic batching. Two or more consecutive rendering elements that meet the conditions (for example, images in the same atlas, referred to below as having the same material) are automatically combined into a single draw call (DC). This engine mechanism reduces draw calls.

In practical applications, especially UI interface, node tree is often complex, with a large number of different atlas staggers or text-and-photo staggers occurring. In this case, dynamic batches are used to reduce DC ' s effectiveness. If you require developer to build interfaces, you need to look at pictures and text stratifications, manually put the same atlass in consecutive order, which increases the developer burden and affects the structuralization of UI, which is very difficult to produce and maintain.

Starting DrawCall optimizes this problem solved by ticking this program so that the engine can use the dynamic mix features while maintaining the original UI structure. One example is:

There are four buttons, each of which is a prefab example, each containing a picture and a text object, as shown in the figure:

![2-4-3-2](/zh/3.3/2d/displayobject-sprite-2-4-3-2.png)

LayaAir is a tree-like object structure, so they're going to be:

![2-4-3-3](/zh/3.3/2d/displayobject-sprite-2-4-3-3.png)

Because the text and the picture are different, each time the text from the picture produces a context switch, resulting in six DCs.

Look, there's no connection between the four buttons, so if you can intelligently adjust the rendering order to:

![2-4-3-4](/zh/3.3/2d/displayobject-sprite-2-4-3-4.png)

The DC is thus reduced to 2, achieving optimal results and showing a consistent effect. The situation is much more complex than this, but LayaAir can adjust the same objects to the continuous rendering order, as far as possible, without changing the end-effects, so that they can be optimized by dynamic batches. For developer, these bottom adjustments are transparent, that is, without affecting the original object level.

Here's the effect of the new UI example project, an interface, of this switch on and off:

drawCallOptimize=false, DrawCall = 65

![2-4-3-5](/zh/3.3/2d/displayobject-sprite-2-4-3-5.png)

drawCallOptimize=true, DrawCall = 5

![2-4-3-6](/zh/3.3/2d/displayobject-sprite-2-4-3-6.png)



The following are some of the best practices in the optimal use of DrawCall:

1) If there are too many nodes, it may consume CPUs. If there are two children in a Scene, there are 200 nodes in each, it is more recommended that each interface open DrawCall instead of opening DrawCall optimisation directly on Scene node.

2) The object moves, re-paints, etc. triggers a re-packaging, so static interface is more efficient than a dynamic interface. If a complex dynamic interface does not yield much (e.g. only a few DCs are missing), opening the optimisation function is not cost-effective.

3) When the editor previews, these images cannot be combined because the autoatlas is still loaded as a blob. In this case, the real effects need to be seen only after the public. A functional follow-up version of the atlas is generated during the autoatlas preview.

4) Normally, the text on the interface is the same version, but when the text is too much, a 2048 texture map can be put on hold, resulting in different text situations, so that sometimes the text cannot be merged.



<span id="244-设置cache-as"></span>

<span id="244-cache-as"></span>


#### 2.4.4 Set Cache As

![2-12](/zh/3.0/2d/displayobject-sprite-2-12.png)

(Figure 2-12)

As shown in Figure 2-12, two types of static cache can be set up. Let’s take a look at some instructions for static cache:

**When there is a lot of UI in the game, and one UI has more than one node, and changes are smaller, it is recommended to use cacheas (most UI is available).**

For example, the LayaAir IDE we use, many panels in the software, such as property setter, resource manager, project manager, etc., have many node sub-objects, but they do not change frequently, so we all use cacheAs for caching. Improved rendering efficiency.

**For complex UIs, which are constantly changing, UIs can be divided into two layers, with less variable floors using cacheas and often changing layers not being used.**

For example, if there is a UI with a "countdown" display, we can also divide it into the countdown part and other parts. The other parts will be cacheAs, and the countdown part will not be cacheAs.

> The use of cacheAs in development requires careful learning to understand, and poor understanding and the use of cache mechanisms can reduce performance.

`cacheAs`: Cache component, whether to save a static image, with a reasonable function to improve performance. It has two values: "nil" and "bitchart" are optional.

**"Nil"**: indicates no cache.

> The old version of " Normal" (`normal`, command cache) has been removed in LayaAir 3.4, where the code is assigned value `"normal"` equals `"none"`, i.e., no cache is made.

**Pixmap**: A redder Target cache, which is equivalent to a UI cache of multiple sub-objects, which is submitted to a graphic card for each dye, reduces the drawcall. The best rehearsing performance. Note is that the cache bitmap increases an extra portion of the RAM, the larger the RAM. And the cache map does not exceed 2048. This pattern also increases the CPU cost when recreated.

**Tips**：*When cacheAs selects the bitmap, the sub-object changes and automatically resumes the cache and can also be manually updated by reCache.*



<span id="245-设置mask"></span>

<span id="245-mask"></span>


#### 2.4.5 Set Mask

Mask display is performed according to the shape of the object (bitmap and vector images are supported), and the coordinate system of the mask object is relative to the mask object itself.

As shown in animation 2-13, let's take a look at the operation process of setting the mask. For example, we set a circular mask Sprite2 on the graphic drawn by Sprite1, where Sprite2 is a child node of Sprite1.

![2-13](/zh/3.0/2d/displayobject-sprite-2-13.gif)

(Animation 2-13)



<span id="246-鼠标操作相关属性"></span>

<span id="246-mouse-related-properties"></span>


#### 2.4.6 Mouse operation related properties

The properties related to mouse operations are described as follows:

| **Attributes**                      | **Function description**                                                 |
| :---------------------------- | :----------------------------------------------------------- |
| Received mouse event **MouseEnabled** | Defaults to Auto. Can explicitly enable or disable mouse hit testing. Disabling skips this node and all its descendants. |
| Click Area **Hit Area**         | Click area, custom area only supports circle, rectangle, polygon                 |
| Mouse penetrating **MouseThrough**     | If set to true, click on the empty area (without Texture, Image, etc.) can go through it and only apply to itself. |
| Priority for this object **Hit Test Piror** | When the value is true and the penetration is not clear (Mouse Through false), priority is given to the original node. When the value is false, priority is given to the son node, until all node on the stage is tested. |

##### **1. Mouse Enabled：**

The Mouse Enabled property of a Sprite defaults to Auto in the IDE. It offers three modes.

| IDE setting | Behavior |
| --- | --- |
| Auto | Hit testing depends on the component's default behavior and mouse event listeners |
| Yes (True) | Enables mouse hit testing, equivalent to assigning `mouseEnabled = true` in code |
| No (False) | Disables mouse hit testing for the node and all its descendants, equivalent to assigning `mouseEnabled = false` |

In Auto mode, registering a mouse event listener enables hit testing for the node and the relevant ancestors in Auto mode. Their `mouseEnabled` values remain `false`. A node can therefore respond to mouse events even when its `mouseEnabled` value is `false`. Registering a mouse event listener does not enable a node that has been explicitly disabled.

As shown in Figure 2-14, create two Sprite nodes in the scene. Make Sprite2 a child of Sprite1. Give the nodes sizes (for example, 160 × 120 and 80 × 60), position Sprite2 inside Sprite1, and draw Graphics rectangles of different colors to make them easy to distinguish. Leave Mouse Enabled set to Auto on both nodes.

![Figure 2-14 Sprite1 and Sprite2 hierarchy and hit areas](/zh/3.0/2d/displayobject-sprite-2-14.png)

(Figure 2-14)

Add the following custom component script to Scene2D and assign Sprite1 and Sprite2 to its `sprite1` and `sprite2` properties in the IDE.

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    @property({ type: Laya.Sprite })
    public sprite1: Laya.Sprite;

    @property({ type: Laya.Sprite })
    public sprite2: Laya.Sprite;

    onAwake(): void {
        this.sprite2.on(Laya.Event.MOUSE_DOWN, this, this.test2);
        console.log(this.sprite1.mouseEnabled);
        console.log(this.sprite2.mouseEnabled);
    }

    test2(): void {
        console.log("mouseSprite2");
    }
}
```

When you run the scene, the console prints `false` and `false`, in that order. Pressing the mouse button inside Sprite2's hit area prints `mouseSprite2`.

Try the following configurations. Restart the scene before each test so that the nodes start in the indicated modes.

- Leave both nodes on Auto and run the script above.
- Insert `this.sprite1.mouseEnabled = false;` before registering the listener (or set Sprite1 to No in the IDE).
- Restore Sprite1 to Auto and insert `this.sprite2.mouseEnabled = true;` before registering the listener (or set Sprite2 to Yes in the IDE).
- Set Sprite1 to No and Sprite2 to Yes, then run the script above.

| Initial setting (Sprite1 / Sprite2) | Sprite1 value | Sprite2 value | Output when clicking Sprite2 |
| --- | --- | --- | --- |
| Auto / Auto | `false` | `false` | `mouseSprite2` |
| No / Auto | `false` | `false` | None |
| Auto / Yes | `false` | `true` | `mouseSprite2` |
| No / Yes | `false` | `true` | None |

Figure 2-15 shows the runtime verification results for the corresponding version.

![Figure 2-15 Mouse Enabled values and mouse event results](/zh/3.3/2d/displayobject-sprite-2-15.png)

(Figure 2-15)

Mouse hit testing skips Sprite1 and all of its descendants when Sprite1 is explicitly disabled, even if Sprite2 is explicitly enabled.

> See [Events and Interactions](/basics/common/event/) for details of event listeners.



##### **2. Hit Area：**

If we set a click event on a picture, the rectangle of this Sprite is its click area in its width. A custom click range`Hit` (circle, rectangle, polygon) and a non-click area`UnHit` can also be set for HitArea, such as a motion map 2-16:

![2-16](/zh/3.0/2d/displayobject-sprite-2-16.gif)

(Animation 2-16)



##### **3. Mouse Through：**

This is an example of a programme. As shown in figure 2-17, two Sprite nodes are on the scene, adding a rectangle to Sprite1's Graphics and setting it white for ease of observation. Sprite2 is on the upper level of Sprite1 and is slightly smaller than Sprite1 and does not set it with "Texture", "Graphics" and so on, or Sprite2 is a **Empty Area**.

![2-17](/zh/3.0/2d/displayobject-sprite-2-17.png)

(Figures 2-17)

At this time, uncheck "Mouse Through" and listen for mouse press events in the code:

```typescript
onAwake(): void {
        this.sprite1.on(Laya.Event.MOUSE_DOWN, this, this.test1);//Set up bugging, sprite1
        this.sprite2.on(Laya.Event.MOUSE_DOWN, this, this.test2);//Set up listening, sprite2
    }
    test1(e: Laya.Event) {
        console.log('mouseSprite1')
    }
    test2(e: Laya.Event) {
        console.log('mouseSprite2')
    }
```

At runtime, since Sprite2 is a blank area, we cannot observe it. However, Sprite2 covers the upper layer of Sprite1. If you click the click area of ​​Sprite2, it will be monitored. The effect is as shown in animation 2-18:

![2-18](/zh/3.0/2d/displayobject-sprite-2-18.webp)

(Animation 2-18)

As you can see, the console printed the log of mouseSprite2, but it did not monitor Sprite1 because Sprite2 covered Sprite1 where you clicked.

Check "Mouse Through" of Sprite2 and run it again. The effect is as follows:

![2-19](/zh/3.0/2d/displayobject-sprite-2-19.webp)

(Animation 2-19)

The area clicked is Sprite2, but the console prints mouseSprite1. The reason is that this event passes through Sprite2 (Mouse Through) and acts on the lower Sprite1.



##### **4. Hit Test Prior：**

If the mouse is not within the mouse collision area of ​​the node, the detection of this node and its sub-nodes will be directly interrupted, which can reduce mouse collisions and improve performance. But because of this, the child node will not be able to respond to mouse events when it is outside the collision area of ​​its parent node.

Let's take an example to illustrate. As shown in Figure 2-20, Sprite1 is the parent node and draws a white rectangle. The child node Sprite2 draws a red rectangle outside the parent node.

![2-20](/zh/3.0/2d/displayobject-sprite-2-20.png)

(Figures 2-20)

The script code in **3. Mouse Through** above remains unchanged, without first ticking Hit Test Prior for Sprite1, click node sprite2, and the control counter prints two Sprite1 and Sprite2 logs with the following effect:

![2-21](/zh/3.0/2d/displayobject-sprite-2-21.webp)

(Figure 2-21)

The effect in Figure 2-21 shows that when the "Hit Test Prior" value of the parent node is false, the child node will be detected first, and the parent node will respond recursively until the parent node is detected.

Then check the "Hit Test Prior" of Sprite1. At this time, the child node Sprite2 is not within the mouse collision area of ​​the parent node Sprite1. If the mouse is placed on the child node Sprite2, the detection of Sprite1 and Sprite2 will be directly interrupted, and the mouse event cannot be responded to. , the effect is shown in the animation 2-22.

![2-22](/zh/3.0/2d/displayobject-sprite-2-22.webp)

(Animation 2-22)

As you can see, clicking Sprite2 does not respond to mouse events.



<span id="247-设置postprocess"></span>

<span id="247-postprocess"></span>


#### 2.4.7 Setting PostProcesses

Post-processing is mainly used to achieve a variety of special effects of the image and to achieve optimal artistic effects. There are many types of later processing, but different after-processing functions are required to create different effects.

Click to create an example of later processing:

![2-4-7-1](/zh/3.3/2d/displayobject-sprite-2-4-7-1.png)

The later processing effect will only take effect if the application is enabled by ticking, and this effect will be ticked in default:

![2-4-7-2](/zh/3.3/2d/displayobject-sprite-2-4-7-2.png)

Click on the effect list right side to select the post-processing effect that we want to create:

![2-4-7-3](/zh/3.3/2d/displayobject-sprite-2-4-7-3.png)

We're talking about the use of late processing, and we're talking about it in the article [Post-Processing](/ide/uieditor/postprocess/), and we can refer to it.



<span id="25-脚本控制属性"></span>

<span id="25-controlling-sprite-via-script"></span>


### 2.5 Script control properties

In the Scene2D property settings panel, add a custom component script. Then, drag the Sprite node into its exposed property entrance, as shown in animation 2-23.

![2-23](/zh/3.0/2d/displayobject-sprite-2-23.webp)

(Animation 2-23)

Then, you can use code to control the Sprite in the component script. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    @property({ type: Laya.Sprite })
    public sprite: Laya.Sprite;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        this.sprite.loadImage("atlas/comp/image.png"); //Textture: Image Path

        this.sprite.pos(Laya.stage.width >> 1, Laya.stage.height >> 1); //Location: Screen Center
        this.sprite.x = Laya.stage.width/2; //x,y set the location separately.
        this.sprite.y = Laya.stage.height/2;

        this.sprite.size(512, 313); //Size
        this.sprite.width = 512; //Wide and High set sizes
        this.sprite.height = 313;

        this.sprite.pivot(this.sprite.width/2, this.sprite.height/2); //Axis: the center of the sprite
        this.sprite.pivotX = this.sprite.width/2; //x-y sets the axial points separately.
        this.sprite.pivotY = this.sprite.height/2;

        this.sprite.anchorX = 0.5; //Center of ancor:sprite
        this.sprite.anchorY = 0.5;

        this.sprite.scale(0.5, 0.5); //Scale Size
        this.sprite.scaleX = 2; //x, y-set scale separately
        this.sprite.scaleY = 2;

        this.sprite.skew(5, 5); //Tilt
        this.sprite.skewX = 5; //x, y sets the slope separately.
        this.sprite.skewY = 5;

        this.sprite.rotation = 45; //Rotate Angle

        this.sprite.visible = true; //Visible: Visible

        this.sprite.alpha = 0.5; //opacity
    }
}
```



<span id="三代码中使用"></span>

<span id="3-using-sprite-in-code"></span>


## 3. Used in code

`Laya.Sprite` Classes are located in Core Pool of Core, yes `laya.display.Sprite` Class envelopes. LayaAir engine API is designed to be simple, with only one core display class.`Sprite`。



<span id="31-创建sprite"></span>

<span id="31-creating-a-sprite"></span>


### 3.1 Create Sprite

Create a Sprite object instance, the code is as follows:

```typescript
onAwake(): void {
        let sprite = new Laya.Sprite();
        // Add to stage
        Laya.stage.addChild(sprite);
    }
```



<span id="32-显示图片"></span>

<span id="32-displaying-images"></span>


### 3.2 Display pictures

The pictures are the basis for the game development, and the Sprite class is used to show the images are `Sprite.loadImage ` and `Sprite.texture`.

#### 3.2.1 loadImage

```typescript
    /**
     * <p>Loads and shows a picture.</p>
     * <p>Note: 2.0 change: Multiple calls will only show one picture (1.0 will show multiple pictures), x, y, width, height parameters are cancelled.</p>
     * @paramurl photo address.
     * @paramcomplete (optional) completes the echo.
     * @return returns the sprite object itself.
     */
    loadImage(url: string, complete?: Handler): Sprite;

```

 Let's take a look at the code example:

```typescript
let sprite = new Laya.Sprite();
// Load and show a picture, centered
sprite.loadImage("atlas/comp/image.png", null);
sprite.pos(Laya.stage.width >> 1, Laya.stage.height >> 1);
// Add to stage
Laya.stage.addChild(sprite);
```

<span id="322-setting-texture"></span>


#### 3.2.2 set texture

```typescript
    /**
     * Sets a Textture example and displays this picture (if other drawings have been made before, they will be removed).
     * Equivalent to graphics.clear(); graphics.drawImage() but more capable
     * You can also value a picture address, you can automatically load a picture and show it
     */
    get texture(): Texture;
    set texture(value: Texture);
```

 Let's take a look at the code example:

```typescript
Laya.loader.load("atlas/comp/image.png").then(() => {
    let sprite = new Laya.Sprite();
    //Sprite set texture and show it in the centre
    let res = Laya.loader.getRes("atlas/comp/image.png");
    sprite.pos(Laya.stage.width >> 1, Laya.stage.height >> 1);
    sprite.texture = res;
    // Add to stage
    Laya.stage.addChild(sprite);
});
```

The two sample codes 3.2.1 and 3.2.2 have the same operating effect, as shown in Figure 3-1. Developers can use them according to their own needs.

<img src="/zh/3.0/2d/displayobject-sprite-3-1.png" style="zoom: 33%;" /> 

(Figure 3-1)



<span id="33-基础属性"></span>

<span id="33-basic-properties"></span>


### 3.3 Basic attributes

Let's look at it with some code examples:


```typescript
let sprite = new Laya.Sprite();
// Load and show a picture
sprite.loadImage("atlas/comp/image.png", null);
//Set the beginning of the picture
sprite.pos(20, 20);
//Set anchor
sprite.anchorX = 0.5;
sprite.anchorY = 0.5;
//Set Scale
sprite.scale(2, 2);
//Rotate
sprite.rotation = 30;
// Add to stage
Laya.stage.addChild(sprite);
```

The running effect is shown in Figure 3-2:

<img src="/zh/3.0/2d/displayobject-sprite-3-2.png" alt="3-2" style="zoom:67%;" />

(Figures 3-2) 



<span id="34-其它属性"></span>

<span id="34-other-properties"></span>


### 3.4 Other attributes



<span id="341-设置zindex"></span>

<span id="341-setting-zindex"></span>


#### 3.4.1 Settings zIndex

zIndex profile to adjust the sprite rendering order, we can set this value directly in IDE:

![3-4-1-1](/zh/3.3/2d/displayobject-sprite-3-4-1-1.png)

You can also set this value by code:

```typescript
    onAwake(): void {
        let sp = new Laya.Sprite;
        sp.zIndex = 1;
    }
```

Adjusting the rendering order through this program is global and not subject to node tree, nor does it seem to be the logical order of node train.



Assuming that there is such a tree:

![3-4-1-2](/zh/3.3/2d/displayobject-sprite-3-4-1-2.png)

The default order is the order in which node tree depths pass, i.e.:

S->A->C->D->B->E->F

If you set C with 1 zIndex, the rendering order will be:

S->A->D->B->E->F->C

The reset of zIndex for D to -1 will be:

D->S->A->B->E->F->C

The bigger the value of zIndex, the closer the rendering order, the closer the hierarchy.



Note that zIndex values are a relative father node, and node node zIndex is 1, son node zIndex is 2, so this node ends up having a valid zIndex value 3. For example, setting A with zIndex is 1, C with zIndex is 1, B with zIndex is rendered in order:

S->D->E->F->A->B->C 

C is last-reflectioned because the valid zIndex value of C is 2.



In practical applications, it is usually necessary to adjust the rendering order of node in a local way, not the global picture. For example, if one prefab wants a node to be displayed at the top, then the zIndex value is set as a positive, but if the other node does not set the zIndex profile, then the node will be displayed at the top of all node, not just at the top of this prefab, which is clearly not what was expected.

To solve this problem, Sprite introduced another property sracking root:

![3-4-1-3](/zh/3.3/2d/displayobject-sprite-3-4-1-3.png)

Check this profile, the zIndex values of all of Ben Node's grandchildren affect only the rendering order within this node.

Or, as the above example suggests, if the example of A's stacking Root is true, C's zIndex is 2, D's zIndex is 1, then the order of rendering will be:

S->A->D->C->B->E->F 

As you can see, although both C and D have older zIndex than BEF, they don't show on BEF.

At this point, if the zIndex of A is set at 3, the rendering order will become:

S->B->E->F->A->D->C

Note that this is the ADC, not the DCA, that is, the node set as stacking Root, whose own zIndex is still expressing the global order of rendering.



Sprite has a property zorder, which changes the logical order of the son in the father node and also the order of the rendering;

This program is not exposed to IDE. It can only be set by code:

```typescript
    onAwake(): void {
        //Create two nonee and add to scene
        let sp1 = new Laya.Sprite();
        sp1.name = "sp1";
        this.owner.addChild(sp1);

        let sp2 = new Laya.Sprite();
        sp2.name = "sp2";
        this.owner.addChild(sp2);

        sp1.zOrder = 1;
        sp2.zOrder = 0;
    }

```

The running effect is as follows:

![3-4-1-4](/zh/3.3/2d/displayobject-sprite-3-4-1-4.png)

As you can see, although node sp1 is added to the scene first, because of the zOrder value of sp1, it is deeper than sp2.



<span id="342-设置blendmode"></span>

<span id="342-setting-blendmode"></span>


#### 3.4.2 Set BlendMode

The sample code for setting BlendMode is as follows:

```typescript
let sp1 = new Laya.Sprite();
Laya.stage.addChild(sp1);
// Load and show a picture 1
sp1.loadImage("atlas/comp/image.png", null);
let sp2 = new Laya.Sprite();
Laya.stage.addChild(sp2);
// Load and show a picture 2
sp2.loadImage("resources/layabox.png", null);
sp2.pos(200, 190);
// SetblendMode
sp2.blendMode = "lighter";
```

Let's take a look at the results:  

![3-4](/zh/3.0/2d/displayobject-sprite-3-4.png)

(Figures 3-4)

Comparing with Figure 3-3, you can see that after using the blendMode of "lighter", the color of the sp2 picture and the color of sp1 are superimposed.



<span id="343-设置autosize"></span>

<span id="343-setting-autosize"></span>


#### 3.4.3 Set autoSize

Specify whether to automatically calculate width and height data. The default value is false . Sprite width and height default to 0 and will not change as the drawing content changes. If you want to obtain the width and height based on the drawing content, you can set this property to true. The sample code is as follows:

```typescript
let sprite = new Laya.Sprite();
// Add to stage
Laya.stage.addChild(sprite);
sprite.autoSize = true;
```



<span id="344-缓存为静态图像"></span>

<span id="344-caching-as-a-static-image"></span>


#### 3.4.4 Caching as static images

The sample code is as follows:

```typescript
let sprite = new Laya.Sprite();
Laya.stage.addChild(sprite);
//Cache as Static Image
sprite.cacheAs = "bitmap"
```



<span id="345-设置遮罩mask"></span>

<span id="345-setting-a-mask"></span>


#### 3.4.5 Set mask

The code example is as follows:

```typescript
let sprite = new Laya.Sprite();
Laya.stage.addChild(sprite);
sprite.loadImage("atlas/comp/image.png", null);
        
//Create mask
let mask = new Laya.Sprite();
sprite.addChild(mask);
mask.graphics.drawCircle(200, 200, 100, "#FFFFFF");

//Picture Add mask
setTimeout(() => { 
	sprite.mask = mask;//Waiting for execution in 1 sec
}, 1000);
```

The running effect is as follows: 

![3-5](/zh/3.0/2d/displayobject-sprite-3-5.webp)

(Animation 3-5)

 

<span id="346-设置点击区hitarea"></span>

<span id="346-setting-the-click-area-hitarea"></span>


#### 3.4.6 Set the click area hitArea

There are many attributes related to mouse operations, but the code usage is similar. Here we take hitArea as an example. The sample code is as follows:

```typescript
let sp = new Laya.Sprite();
Laya.stage.addChild(sp);
// Load and show a picture
sp.loadImage("atlas/comp/image.png", null);
//Set the click event for the picture
sp.on("click", this, () => {
	Laya.Tween.to(sp, { scaleX: 0.5, scaleY: 0.5 }, 100);
});
//Set the mouse click area
let hitArea: Laya.HitArea = new Laya.HitArea();
hitArea.hit.drawRect(0, 0, 100, 100, "#00ff00");
sp.hitArea = hitArea;
```

Let's take a look at the results: 

![3-6](/zh/3.0/2d/displayobject-sprite-3-6.gif)

(Animation 3-6)

It can be seen that the click area has a click effect, but other areas have no effect. If hitArea is not set, click events can be accepted as long as it is within the image range.

