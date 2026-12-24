---
title: "Screen Adaptation"
description: "Screen adaptation involves many knowledge points, and many developers struggle to truly understand it."
slug: "basics/common/adaptscreen"
---

<span id="layaair屏幕适配详解"></span>

## Detailed Explanation of LayaAir Screen Adaptation

> Author: Charley  

Screen adaptation involves many knowledge points, and many developers struggle to truly understand it.

This article starts with basic concepts and provides a detailed introduction to the various screen adaptation scaling modes in the LayaAir engine.

<span id="1基础概念"></span>

## 1\. Basic Concepts

**The following basic concepts are very important and will affect the understanding of the engine adaptation principles later. Please read them carefully.**

<span id="11-物理分辨率"></span>

### 1.1 Physical resolution

The physical resolution is understood simply as the resolution supported by hardware, in pixels (px), so we call each pixel point on this hardware a physical pixel, also called device pixels. The actual pixels on the screen are expressed in mathematical expressions like `行数 × 列数`, physical resolution.

The LayaAir engine operates on the browser or other operator environment, and when the screen is suitable, the physical resolution is actually the screen resolution on the browser or the operating environment. This is expressed in `屏幕宽的像素数量 × 屏幕高的像素数量`. Thus, the horizontal screens differ from the physical resolution width of the screens.

For example: iPhone8 The physical resolution width is expressed in the default vertical state as `750 × 1334`. In the horizontal state, the physical resolution width is expressed as `1334 × 750`.

<span id="12-缩放因子与逻辑分辨率"></span>

### 1.2 Scaling factor and logical resolution

<span id="121-缩放因子-起源"></span>

<span id="121-the-origin-of-the-scaling-factor"></span>


#### 1.2.1 Scaling factor Origin

iOS draws graphics in point (pt) in early days `1 point=1 pixel`. The iPhone4 launched in 2010 introduced Retina (retinal retina) screen display techniques and the physical resolution has increased fourfold, and if the iPhone4 or `1pt=1px` is the option, it will result in the effects shown in figure 1-1.

![Figure 1](/zh/3.0/basics/common-adaptscreen-1.png) (Figure 1-1)

In figure 1-1, full screen design is done on iPhone3GS`320 × 480`, and the display effect under iPhone4 is as in figure 1 left side, with only one quarter of the original full screen content remaining empty. The full screen design is based on iPhone4 resolution `640 × 960`, and the effect under iPhone3GS is as in figure 1 right side, with a large amount of content going beyond the visible area.

Obviously, the apple will not let the events of map 1 happen. In fact, iPhone4 scale has a factor of [@2X](https://github.com/2X), that is, the point in this machine 1, which is expressed in the pixels of `2×2` matrix, which, as the effect of chart 2 shows, is the perfect solution to the problems that may arise in map 1-2.

![Figure 2](/zh/3.0/basics/common-adaptscreen-2.png) 

(Figures 1-2)

As technology advanced, subsequent models had increasingly higher physical resolutions, and one point occupied more and more physical pixels, as shown in Figure 1-3.

![Figure 2](/zh/3.0/basics/common-adaptscreen-3.png) 

(Figures 1-3)

> The concept of scale is also applicable to the Andre type.

<span id="122-逻辑分辨率"></span>

#### 1.2.2 Logical resolution

Logical resolution is simply the resolution used by the software. We design our adaptations based on it. It is also expressed using multiplication. To better understand this concept, let's look at a data table. See Figure 1-4.

![Figure 3](/zh/3.0/basics/common-adaptscreen-4.png) 

(Figures 1-3)

From the data in Figure 4, we can see that with the update of mobile phone devices, the physical resolution has become higher and higher. If we perform screen adaptation according to the physical resolution, not counting Android, iPhone models alone will It's very fragmented. Fortunately, under the influence of the scaling factor, we see that the logical resolution basically does not change much, so the engine adaptation we will talk about later is mainly adapted to the logical resolution.

<span id="13-设备像素比"></span>

### 1.3 Device pixel ratio

When we developed it on the basis of the browser, the scale concept that was introduced earlier corresponds to:**DPR** (Device Pixel Ratio), Chinese called device pixel ratio. `Laya.Browser.pixelRatio` Could not close temporary folder: %s

Let me expand on a few words here. In the browser, the zoom is controlled by the user by default. For example, when we expand the mobile browser with two fingers, we find that the web page will be enlarged, but the clarity will not be reduced. This is caused by the user's own scaling, and the scaling is not determined by the DPR value. If we want to adapt through logical resolution like APP development, let the browser determine how many physical pixels a CSS pixel occupies based on the DPR of the device. That requires relevant configuration using viewport in the meta tag of the entry HTML page. code show as below:

```
 <meta name='viewport' content='width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=no'/>
```

> Adds the above code by default in the LayaAir engine and compels the addition to be removed.

Through the above viewport configuration, the page will not only prohibit the user from manual scaling, but will also automatically scale according to the DPR of the device.

<span id="14-逻辑宽高"></span>

### 1.4 Logical width and height

Logical width refers to the width of the logical resolution. In browser, the logical resolution pixel that can be scale is CSS pixels, and in the case of a viewport, the browser determines how many pixels a CSS will occupy, depending on the value of the DPR, e.g., when the DPR is 3, one CSS pixel will occupy `3×3` physical pixels.

The LayaAir engine can get through.`Laya.Browser.clientWidth` Get the width of the logical resolution, by `Laya.Browser.clientHeight` Get a high resolution of logic.

In the portrait mode of mobile devices such as mobile phones, the narrow side is width and the long side is height. If the screen is flipped to landscape mode, the long side is the width and the narrow side is the height.

In PC browsers, it is the visible width and height of the browser window obtained.

<span id="15-物理宽高屏幕宽高"></span>

### 1.5 Physical width and height (screen width and height)

The physical width corresponds to the previously described concept of physical resolution, also known as screen width. Developer can obtain a wide value through the engine envelope interface, and by `Laya.Browser.width` I can get a picture of how many pixels on the width of the screen.`Laya.Browser.height` We can get a screen high on how many pixels.

> The screen width and height are the hardware screen width and height only in full screen mode. Developers need to understand that the screen width and height actually refers to the width and height of the running environment window. For example, when running on a browser, it is the width and height of the browser display window.

The physical width of the LayaAir engine is calculated by `逻辑宽高*DPR`.

The relevant code in the engine is as follows:

```typescript
    /**
     * @en The physical width of the browser window, taking into account the device pixel ratio.
     * The physical width of the @zhbrowser window is taken into account by the device pixel ratio.
     */
    static get width(): number {
        return ((ILaya.stage && ILaya.stage.canvasRotation) ? Browser.clientHeight : Browser.clientWidth) * Browser.pixelRatio;
    }

    /**
     * @en The physical height of the browser window, taking into account the device pixel ratio.
     * The physical height of the @zhbrowser window is taken into account for the device pixel ratio.
     */
    static get height(): number {
        return ((ILaya.stage && ILaya.stage.canvasRotation) ? Browser.clientWidth : Browser.clientHeight) * Browser.pixelRatio;
    }
```



<span id="16-设计宽高"></span>

### 1.6 Design width and height

Design width and height are the dimensions a developer chooses when designing a product. When faced with so many device models, as shown in Figure 1-5, choosing which one to use as the design width and height can be confusing for new developers. Here's a brief explanation.

![Figure 5](/zh/3.0/basics/common-browser-2-2.png) 

(Figures 1-5)

The design is wide, and the first consideration is the preferred majority-compatible common screen ratio. Through the table in figure 5 above, we see the elimination of obsolete models, and basically the cellular screens are divided into two types: a non-full screen phone with a wide ratio of about `1:1.78`, and a full screen with a wide ratio of about `1:2.17`.

Based on the principle of performance priority, typically a develpper chooses a smaller resolution as the main effect design and then adapts to other scale screens. For example: common `宽750高1334` or `宽720高1280`.

> The broad description above refers to the design of the screen design, which is reversed by the screen.

Open**Project Settings** `Project Settings` panel for Layaair3-IDE, which can be designed directly and designed with the effects shown in figures 1-6.

<img src="/zh/3.3/basics/common-adaptscreen-6.png" alt="image-20221116100004435" /> 

(Figures 1-6)

In engines, the design is wide and located in the Stage class and can be set up by `Laya.stage.designWidth` and `Laya.stage.designHeight`.

The sample code is as follows:

```typescript
import { IndexRTBase } from "./IndexRT.generated";

const { regClass } = Laya;

@regClass()
export default class IndexRT extends IndexRTBase {

    onAwake(): void {        
        //Set the stage design wide
        Laya.stage.designWidth = 1080;
        Laya.stage.designHeight = 1920;
        //If you change the stage set after the engine's initialization, you have to call a update CanvasSize method manually, otherwise it won't work.
        Laya.stage.updateCanvasSize(); 
    }
}
```

<span id="17-画布宽高"></span>

### 1.7 Canvas width and height

It's known that `<canvas>` is a canvas in HTML5, and it's `width、heigth` wide.

**The canvas is not directly set, but is based on design breadth, and is calculated by the `适配模式` rule and obtained by `开启视网膜画布模式`.**

The canvas width and height values affect the final clarity and performance of the rendering. Even jagged edges or blurriness can be related to these values.

A larger canvas width and height results in a clearer display, especially for small text.

I don't know what to say.**The bigger the canvas is, the greater the pressure of performance and memory.**, developer needs to consider trade-offs.

We run a page anywhere in IDE, and after using F12 in open chrome into debugging mode, we find the id on the portal page as `layaCanvas`. Remember this position, the red circle in figure 1-7 is marked with the initial width of the canvas, and you can focus more on it when you understand the screen fit pattern.

![Figure 7](/zh/3.0/basics/common-adaptscreen-7.png) 

(Figures 1-7)

<span id="18-适配宽高"></span>

### 1.8 Adapted width and height

Since Canvas is based on bitmap pixel drawing, the canvas width and height affect image quality and performance. To optimize for performance and memory, the default approach is not to directly modify the canvas width and height.

Instead, the scale of the appropriate wide-banded scale is calculated through different adaptation pattern rules for the LayaAir engine, and then the resolution ranged from canvas scale to **Logical Width** through the DPR mechanism scale.

On the basis of the above, we need to understand that **The maximum effect of the LayaAir engine appliance rules is when the fit is high.** has a direct impact on the ultimate effect of the recovery through the DPR.

When you understand the respective formulation models, you can see the difference between the canvas width and the effect of the transform matrix scale on the HTML portal page. As shown in the red ring markers in figure 1-8, the range is 249.99975 and 444.666222, respectively. Revert to the physical resolution size, although there is a slight loss of accuracy, it is difficult to see.

![Figure 8](/zh/3.0/basics/common-adaptscreen-8.png) 

(Figures 1-8)

**It's not the first time that a person is in a state of emergency, but it's the only way.**

Engines provide `Laya.Config.useRetinalCanvas` to control the use of high resolution canvass. Defaults are not opened, and once opened, the canvass is directly modified in a broad manner to obtain the maximum resolution of high resolution.

<span id="19-舞台宽高"></span>

### 1.9 Stage width and height

The stage width refers to the stage width of the LayaAir engine, which is the true design content in **scale** (usually scale full screen or maximum size) **Front** fit-out (considered for different types of machines).

**By default, the width of the line will be equal to the width of the canvas.**

But if the developer is enabled `Laya.Config.useRetinalCanvas` That canvas will be used. **Scale** High resolution.

The width of the line is still not enabled `Laya.Config.useRetinalCanvas` When the canvas scale is wide in front.

The engine's node objects are added and controlled on the stage. Within the stage's boundaries, you can control display, listen for events, perform collision detection, etc. Therefore, adapting the stage's width and height is very important.

On the DevTools Console, we can view the stage wide through engines API (`Laya.stage.width` and `Laya.stage.height`).



<span id="2layaair屏幕适配模式详解"></span>

## 2\. Detailed Explanation of LayaAir Screen Adaptation Modes

In order to give you a true understanding of the fit-out strategies of the respective models, so that the screen fit can be better adapted. This section adapts the design of the scene to a screen set of `750×1334` interfaces to explain the different models of the fit-out models.

iPhone4 for matching type selection `640 × 960` It's an old machine with a 1.5 wide ratio, just to compare the matching effects. iPhone8 `750 × 1334` We have selected a wide machine for design, with a wide ratio of about 1.78, which is the perfect 1:1 fit for either model. iPhone8 Plus represents a wide ratio of about 1.78, but both the physical resolution and the DPR are different from the iPhone8. iPhoneX represents a variety of full screens with a wide ratio greater than 2.

<span id="21-最容易理解的适配模式"></span>

### 2.1 The Easiest Adaptation Modes to Understand

<span id="211-默认的不缩放模式noscale"></span>

<span id="211-default-unscaled-mode-noscale"></span>


#### 2.1.1 Default non-scale modenoscale

The noscale mode is the default mode for the engine. Under this mode, any screen always maintains the resolution effect of the design, which is equivalent to placing the design wide canvas of no scale directly on the screen.

If the physical dimensions are smaller than the design dimensions, the content will be clipped. If the physical dimensions exceed the design dimensions, the screen background color will be exposed.

The mode is not usually used on the mobile end, **It is not possible to match the full screens of the various types of aircraft.**

Even on the PC web page, the design resolution is taken into account and may not be fully displayed on some old monitors with lower resolution, and on some ultra-high resolution monitors only shows whether the compatibility of a small block is accepted.**It is usually used only to determine the specific type of machine or fixed size of the screen.**

The effect on a high-resolution PC browser is shown in Figure 2-1.

![Figure 11-1](/zh/3.3/basics/common-adaptscreen-11-1.png) 

(Figure 2-1)

<span id="212-物理分辨率画布模式full"></span>

<span id="212-physical-resolution-canvas-mode-full"></span>


#### 2.1.2 Physic resolution canvas model full

Full mode, like noscale mode, does not process scale for design width.

But one fundamental difference is that, in full mode, the canvas size takes the physical resolution of the value, the physical width is the size of the canvas.

For example, in the scene shown in Figure 2-2, the width and height are 1334 and 750.

![Figure 11-2](/zh/3.3/basics/common-adaptscreen-11-2.png) 

(Figures 2-2)

The results of the comparison between the noscale and full mode are shown in figure 2-3.

![](/zh/3.3/basics/common-adaptscreen-11-3.png) 

(Figures 2-3)

The differences are as follows:

- **Leak background color**：

  The colours that are missing are the colours that are out of the cloths, and because the noscale pattern is as wide as the design, the background colours are missing (set in IDE). The full pattern is as big as the screens (browser width), so the size of the screens is as big as the size of the screens. The background colours are not missing.

- **The difference between design content being centered**：

  The same is true of the vertical alignment of the top and horizontal alignment of the canvas, the left side noscale mode, which is centered and top alignment in the canvas pattern because the canvas is not full of screens. The right side Full mode, which is full of screens, does not see the middle and bottom of the canvas.

- **Whether or not to be shown outside the width area when the scene is edited**：

  Because the noscale pattern is as wide as the design, only the design width will be shown. No more than the design width can be shown on the canvas. In the Full mode, as long as the screen is larger than the design width, it shows content other than the design width.

In addition, when using the Full mode, it is advisable to keep the scene "use design breadth" in the ticking state, as shown in figure 2-4.

![](/zh/3.3/basics/common-adaptscreen-11-4.png)  

(Figures 2-4)

When checked, the stage becomes full-screen, which is more suitable for dynamic UI layouts. A comparison of effects is shown in Figure 2-5.

![](/zh/3.3/basics/common-adaptscreen-11-5.png) 

(Figures 2-5)

**It's not the first time that a person is in a state of emergency, but it's the only way.**

Full mode, which is smaller than the high-volume DPI screen because it is not processed on the DPR. So this mode is only applicable to 3D games, with 2Ds only for UI, and also takes into account the differences in the size of the buttons between devices or self-determinate the treatment according to pixel ratio screen.

<span id="22-移动端适配模式"></span>

### 2.2 Mobile Adaptation Modes

On mobile devices, we usually need a full-screen adaptation solution that maintains the aspect ratio of the design dimensions. The following modes are the ones we recommend developers prioritize.

> In the case of a 3D game, or with a higher degree of clarity for the text with a small word number, it is recommended that the retinal canvas (useRetinalCanvas) mode be activated.

<span id="221-保宽适配模式fixedwidth"></span>

<span id="221-fixed-width-adaptation-mode-fixedwidth"></span>


#### 2.2.1 Flexedwidth

The fixedwidth mode is a proportional scaling mode that ensures that content with a designed width must be displayed in full screen. This mode is recommended for vertical screen games.

In this pattern, the canvas and the stage wideness are the same as the design wideness.**The canvas and the stage.**It's based on the ratio of physical to design width.**Change after making scale**, do not use the high design of our configuration. So, when the canvas and stage are higher than the original design, the background of the stage is visible at the bottom. Laya.stage.bgColor) if the changed canvas and stage are smaller than the original design, the extra part will be cut off.

Fixedwidth mode, with comparative effects of different types of machines, as shown in figures 2-6.

![Figure 12-1](/zh/3.0/basics/common-adaptscreen-12-1.png) 

(Figures 2-6)

Seeing the black background color of figures 2-6, and perhaps there's a developer here, thinking, what I need is a full screen fit, which is not appropriate. And don't worry, it's just to get you to understand the fit-out rules of crosswidth, not to deal with them, not to deal with them.

In this mode, the width of the stage has been pulled full screen by the scale. It is possible to developer completely by pulling the background to the full screen and the buttons to the relative position of the screen. To achieve perfect full screen fit under every screen.

<span id="322-保高适配模式fixedheight"></span>

<span id="322-fixed-height-adaptation-mode-fixedheight"></span>


#### 3.2.2 Fixedheight adaptation mode

The fixedheight mode is a proportional scaling mode that ensures that high-design content must be displayed in full screen. This mode is recommended for horizontal screen games.

In this mode, canvass and stage height would be the same as design height.**Wide canvas and wide stage.**It's based on the ratio of physical to design height.**Change after making scale**, does not use the width of our configuration. So, when the changed canvas and stage are smaller than the original design, the extra parts are cut out, as figure 2-7 shows.

![Figure](/zh/3.0/basics/common-adaptscreen-12-2.png) 

(Figures 2-7)

If the changed canvas and stage were wider than the original design, the background of the stage (Laya.stage.bgColor) would be revealed at the bottom, as shown in figures 2-8.

![Figure](/zh/3.0/basics/common-adaptscreen-12-3.png) 

(Figures 2-8)

Figures 2-7 and 2-8 remain intentionally unprocessed. By pulling the background to the full screen and the buttons to the relative position of the screen, by contrasting layout (left and right).

<span id="323-自动保宽高模式fixedauto"></span>

<span id="323-automatic-fixed-widthheight-mode-fixedauto"></span>


#### 3.2.3 Automatically maintain width and height mode fixedauto

Fixedauto auto-broadness is a guarantee.**Designing a wide content**，**At any type of resolution.**Sure.**Show all without being tailored**......................**Show the stage.**（Laya.stage.bgColor) As shown in figures 2-9. **Need to combine relative layout**, complete screen fit to solve the problem of showing the background of the stage.

![Figure 12-4](/zh/3.0/basics/common-adaptscreen-12-4.png) 

(Figures 2-9)

This mode actually uses fixedwidth or fixedheight, which is judged by comparing the physical aspect ratio and the design aspect ratio. If the physical aspect ratio is smaller than the design aspect ratio, fixedwidth mode is used, otherwise fixedheight is used.

<span id="23-pc适配模式showall"></span>

<span id="23-pc-adaptation-mode-showall"></span>


### 2.3 PC-adaptation model showall

The matching result of the showall model is very similar to the crossedauto, which also guarantees that the design width will be shown on the screen, but the difference and the problem is that the showall-style canvas and stage do not match the full screen at all resolution levels, but rather the lowest ratio (physical/ design width) to (physical/ design height/ design height) is equal to the scale. Thus, there is a problem of browser bottom color on equipment that is different from design width.

The advantage of this adaptation mode is that it does not require a second round of relative layout adaptation. The design effect remains exactly as intended—it is always fully displayed, not distorted, and not clipped.

For PC devices, where there is a wide range of hardware differences, there is usually no need to guarantee full-screen filling on all devices.

So,**Showall is a suitable mode, usually used only on the PC web page.**, which is hardly used for mobile end devices such as mobile phones.

The showall mode compares the effects with the screen, as shown in figure 2-10.

![Figure 13-1](/zh/3.3/basics/common-adaptscreen-13-1.png) 

(Figure 2-10)

In PC browser, especially screen games such as Figure 2-11, the preferred showall mode is recommended.

![](/zh/3.3/basics/common-adaptscreen-2-11.png) 

(Figure 2-11)

<span id="24-其它适配相关学习"></span>

### 2.4 Other Adaptation-Related Learning

In addition to the adaptation mode, there are also other adaptation-related contents, such as horizontal and vertical screen adaptation, canvas alignment, etc.

You can go to IDE's base document and see [Detailed explanation of project settings](/basics/ide/projectsettings/).
