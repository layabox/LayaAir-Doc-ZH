---
title: "A screen that knows about LayaAir's fit and effective anti-sawing."
description: "LayaAir 2.x tutorial on A screen that knows about LayaAir's fit and effective anti-sawing.."
slug: "layaair-ts/2d/beginners/screen-fit/scalemode"
---

> *Author: Charley    Date: 2020-03-21*

Sometimes it is particularly obvious to see some 3D games serrated, and when you talk to some developers, it is not clear to many how you can remove the obvious sarcasm, but it is not a problem only for new developers, and it is not clear to many experienced developers of game research and development, even developers who have developed many games using the LayaAir engine. Also, there are recent developers who want to know how Liu's sea screen fits, so give a full account of it through this article.

In order to balance the newcomer's understanding of this matter, the present chapter begins with the basic concept and details the respective screens of the LayaAir engine, the fit-in mode, the Liu Seascreens, and how to effectively combat serrated teeth.

In addition, a video lesson link to this document is recommended, the details presented in the video course are more extensive, some of the hard-to-executed content in the document, as well as visual guidance for the field, and the resource materials and project source code involved in this document.

Link: [https://ke.qq.com/course/168375](https://ke.qq.com/course/168375) 

[TOC]

## I. BASIC CONCEPTS

The following basic concepts are very important and will influence the understanding of the underlying engine approximation principles, and please read them carefully.

### 1.1 Physical resolution

The physical resolution is understood simply as the resolution supported by hardware, in pixels (px), so we call each pixel point on this hardware a physical pixel, also called device pixels.`Lines x Columns`This mathematical expression is the physical resolution. For example, the physical resolution of iPhone8 is`1334 × 750` . And when we do the screen fit, it's expressed differently.`Number of pixels in screen width x Number of pixels in screen height`This is the way to reflect. For example, iPhone8 is expressed as a physical resolution in the default position of the screen.`750 × 1334`. The physical resolution is expressed in a horizontal screen state`1334 × 750` So you need to understand these differences.

### #1.2 Zoom factor and logical resolution

#### 1.2.1 Zoom factors Origin

iOS draws graphics in point (pt), early on`1 point=1 pixel`. The iPhone4 introduced in 2010 introduced Retina (retinal retina) screen display technology and the physical resolution was raised fourfold, and if iPhone4 is still`1pt=1px`This programme will lead to the same results as in the figure below.

![Figure 1](/zh/3.0/basics/common-adaptscreen-1.png)	 (Figure 1)

In figure 1, press iPhone3GS`320 × 480`Full screen design, and the effect under iPhone4 is shown on the left side of figure 1, with only a quarter of the original full screen content, leaving the rest empty. `640 × 960`Full screen design, and the effect is shown on iPhone3GS screen, as in the right side of figure 1, with a large amount of content beyond the display area.

Obviously, the apple won't let figure 1 happen. In fact, the iPhone4 zoom factor is @2X, which is a point on this plane.`2×2`The Pixel Matrix indicates that the potential problems in figure 1 are solved perfectly, as shown by the effect in figure 2.

![Figure 2](/zh/3.0/basics/common-adaptscreen-2.png) 

(Figure 2)

As the times have evolved, the subsequent mechanical physical resolution has grown and one point has occupied more and more physical pixels, as shown in the figure below.

![Figure 2](/zh/3.0/basics/common-adaptscreen-3.png) 

(Figure 3)

> The concept of scalable factors also applies to the Andre type.

#### 1.2.2 Logical resolution

The simple understanding of logical resolution is the resolution that the software uses, and we are designed to match it with him, and it is expressed in mathematical terms by multiplying. To better understand this concept, let's look at a set of data tables.

![Figure 3](/zh/3.0/basics/common-adaptscreen-4.png) 

(Figure 4)

From the data in figure 4, we can see that the physical resolution has grown higher with the upgrading of mobile phone equipment, that if we adapt the screen to the physical resolution, without Andre, the lightiPhone's machine is fragmented, and that, well, under the role of the zoom factor, we see that the logical resolution is largely unchanged, so the engine that we refer to later is the appropriate engine, mainly for the logical resolution.

### 1.3 Device pixel ratio

When we developed the browser, the scale factor concept that we described earlier corresponds to:**DPR**  (Device Pixel Ratio), Chinese called device pixel ratio. LayaAir engine through. `Laya.Browser.pixelRatio` The DPR values are available for browsers.

Here, a few words are made. In the browser, the default is that the user controls the scaling. For example, we expand the two-fingers of the mobile browser, and we find that the web page is larger, but the clarity does not decrease. This is because the user has an autonomous scaling, not a DPR value, to determine the scaling. If we want to match it with the PPP development, we want the browser to use a CSS pixel to determine a few physical pixels based on the equipment, using a video label on the HTML page. The code is as follows:

```html
 <meta name='viewport' content='width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=no'/>
```

> Adds the above code by default in the LayaAir engine and compels the addition to be removed.

Through the above-mentioned version of the viewpot configuration, the page is automatically scaled to the equipment ' s DPR, while the user is not allowed to zoom manually.

### 1.4 Logical breadth

Logical width refers to the width of the logical resolution. In a browser, the scalable logical resolution pixel is CSS pixels, and when a viewport is set, the browser determines how many pixels a CSS will occupy, depending on the value of the DPR, such as when a CSS pixel is occupied when the DPR is 3.`3×3`A physical pixel.

The LayaAir engine can get through.`Laya.Browser.clientWidth`Get the width of the logical resolution, by`Laya.Browser.clientHeight`Get a high resolution of logic.

In a screen state for mobile devices such as mobile phones, the narrow side is wide and the long side is high. If a screen is flipped, the wide side is high.

In the PC browser, the viewer window is wide and visible.

### 1.5 Physic width

The physical width corresponds to the previously presented concept of physical resolution, or the equipment width, which is the same thing when you write a screen width in some API notes from the LayaAir engine. The developers can get a wide value through the engine envelope interface.`Laya.Browser.width`How many physical pixels can be found in the width of the device, through`Laya.Browser.height`The high physical pixels of the equipment are available.

However, it should be noted that the physical width of the LayaAir engine is through`Logical Width*DPR`Calculating. And the strange iPhone 6/7/8 Plus type, the logical resolution is`736×414`The DPR has a value of 3, and the results are clearly matched to the real Plus machine-type physical resolution`1920×1080`Non-compliant.

Here, the developers understand that this is the case and do not worry about the error of fit, and because the LayaAir engine is configured with a viewport on the portal web page, it is automatically scaled to the DPR, and eventually to the actual physical resolution.

> As to why the Plus type of device is so strange, there is no talk here, and interested students can search for answers on their own.

### 1.6 Design wide

Design width is the kind of breadth that developers use in designing products, and, in the face of many types of machines, choose which one is designed to be wide, and some of the newcomers are a little confused, so simply say a few words.

![Figure 5](/zh/3.0/basics/common-browser-2-2.png) 

(Figure 5)

The design is wide, and the priority is to fit most of the common screen scales. Through the table in figure 5 above, we see the elimination of the obsolete type of machine, and basically the cellular screens are divided into two categories, one of which is wide ratio.`1:1.78`A non-full screen cell phone, with a wide ratio of about`1:2.17`Full screen phones. The proportion of Andre screens of brands is mostly in or close to both.

Based on the principle of performance priority, developers usually choose the design for the primary effect with a smaller resolution and then match it to other scale screens. For example: common`750 wide and 1334`or`720 wide and 1280 high`。	

> The broad description above refers to the design of the screen design, which is reversed by the screen.

In the LayaAir engine, the initial engine.`init (Wide, High)`The value corresponds to the design width.`Laya.init(750, 1334);`。

Opens the LayaAirIDE, which can be set directly in the panel that is contoured through the F9 shortcut, as shown in figure 6.

![Figure 6](/zh/2.x/layaair-ts/2d-beginners-screen-fit-scalemode-6-71b0f9b3.png) 

(Figure 6)

### 1.7 Wide canvas

We all know that.`<canvas>`It's a canvas from HTML5, which  `width、heigth` The properties are the canvas's width.

The width of the canvass will directly apply design heights in the appropriate mode of the LayaAir engine, and in the same mode changes according to the appropriate rules. The width of the canvas will affect the ultimate clarity and performance of the picture, even if the edges are sawn or blurred.

We run a page anywhere in IDE, and after using F12 in open chrome into debug mode, we find the id on the portal page as `layaCanvas`. Remember this position, the red circle in figure 7 is marked with the initial width of the canvas, and you can focus more on it when you understand the screen fit pattern.

![Figure 7](/zh/3.0/basics/common-adaptscreen-7.png)  

(Figure 7)

### 1.8 Fit for width

Since Canvas is based on bit graphic drawings, the width of the canvas has an impact on image quality and performance, or such problems as the special resolution of plus. It cannot be matched by a direct change in the width of the canvas, otherwise there will be some matching problems. In the LayaAir engine, the ratio of the fit-for-scaling needs will be calculated according to the rules of the respective fit pattern, and then scaled back to the logical resolution through the mode of viewport and the DPR mechanism through the matrix (mode) of Transform.

> The right design principle here, the video will be expansed, and there will be a video link at the end of this paper.

Based on the above, we need to understand the concept of proportionality, which is the ultimate effect of the rule of suitability, and which has a direct impact on the ultimate effect of the recovery through the DPR.

When you understand the respective formulation models, you can see the width of the canvas on the HTML entrance page and the scale of the matrix (modeule) of Transform to compare differences between the different models. For example, the red circle markers in figure 8 show that the range is 249.999775 and 444.666222, respectively. Revert to the physical resolution size, although there is a slight loss of accuracy, it is difficult to see.

![Figure 8](/zh/3.0/basics/common-adaptscreen-8.png)

(figure 8)  

### 1.9 Wide stage

The stage width refers to the stage width of the LayaAir engine, and the stage width change does not affect the size of the image, but within the stage it can be controlled to show that events can be monitored, collision tests, etc., so that the stage width fit is very important.

At different scales of screen resolution, it is always impossible to achieve a pattern of matching engines at one time, and it is difficult to achieve both scalability and full screen displays of the game under every screen. But, in practice, as long as the stage is wide enough to cover the full screen, it can be displayed on the full screen of the screens by relative layout. Because the show and control of the game is based on the stage, the whole screen has the space to adjust the display on the basis of the fit pattern, and it is impossible to go beyond the stage to display the full scope of the game.

By default, the width of the line is directly equivalent to the design width. The width of the line changes according to the matching rules in the fit mode of full, crosswidth, crosshight, crossedauto.



## II. Introduction to anti-sawing

### 2.1 Reasons for scavenging

The pixel point of our screen is made up of arrays of rows and columns. That means there are no slash lines in the screen. A canvas based on pixel drawings, if it's a vertical line, is absolutely quite smooth. But what about curves and slash lines? It can only be made up of two adjacent pixel points that are repeated and extended, and if that is not easy to understand, imagine the staircase, looking from the side, and that's probably what it looks like. The indicative effect is shown in figure 9.

![Figure 9](/zh/3.0/basics/common-adaptscreen-9-1.png) 

(Figure 9)

Also, the 3D model is based on a triangle of polygonal grids that draw models of 3D polygons, which is the same thing as our vectors draw slants, curves, and circles. So it's normal that non-rect vector graphics and 3D models produce serrated teeth.

### #2.2 Engine built-in anti-saw teeth

LayaAir's engine is built with anti-sawing methods and opened by default in 3D, and 2D can be added before init()`Config.isAntialias =true;`。	

When the anti-sawing is opened, the edge serrated becomes smooth and blurred, indicating the effect as shown in figure 9-1.

![Figure 10-1](/zh/3.0/basics/common-adaptscreen-9-4.png) 

(Figure 10-1) 

The dim serrated teeth are relatively smooth, and on a screen with a higher density of pixels, the naked eye is hard to see. The goal is to eliminate serrated teeth.

### 2.3 Reasons for the failure of anti-saw teeth

Because 3D antisawing is opened by default, some developers find it clear that if a 2.2 or higher version of the engine is used, it will be necessary to check whether the HDR and later treatments are used. WebGL 1.0 does not support render Target having antisaw teeth, and the use of camera HDR and later processing tubes ' BloomEffect pan-ray effect may cause antisawing teeth to be ineffective.

The solution is not to use these two functions, and later processing is generally not much for developers. The HDR is meant to be a special concern. When exporting resources in Unity, don't tick the relevant option for HDR. If not carefully ticked, you do not want to re-export them. You can also force HDR effects in the project code. Example:

```typescript
this.camera = new Laya.Camera(0, 0.1, 100);
this.camera.enableHDR = false; //Close HDR
```

When HDR is closed, the effect of the anti-sawing effect is shown in figure 9-2.

![10-2](/zh/2.x/layaair-ts/2d-beginners-screen-fit-scalemode-10-2-9a26a4d3.png) 

(Figure 10-2) 

### 2.4 Anti-saw teeth work, why do they feel like serrated

If the function is not used in conflict with the effective use of anti-serves, then the anti-serves function is also checked and activated, why does it feel so?

That must be why pixel particles.

You know, our anti-sawing teeth are just a few algorithms that make the edges more smooth. So they're less serrated. On some pixels that are more dense than others, it's hard to recognize the naked eye, not really to disappear.

And when the developers design the game, the game is not designed in such a way that it is designed to be all the type of machine, whether the resolution is selected for another type of machine, or small or large. To be big or small, the full screen fit is not tailored, it needs to be stretched out and it can lead to an increased sense of sawing, making the anti-sawing function impossible to fully offset.

So, to solve this problem, we have to keep the game canvas in the size of the physical resolution.

### 2.5 Keep the canvas in the best state

There are two options for putting the canvas in the physical resolution mode.

First, using the full-forming mode of the LayaAir engine, it would ignore the design-wide configuration and use the physical resolution directly as the canvas.

Second, the use of retinal canvas patterns, when the retinal canvas mode is activated, will force the canvas to be set to the physical resolution size of the current type of machine, regardless of the fit-out model.

#### 2.5.1 Turn on retinal canvas mode

There are two ways to start the retinal canvas model, one before the initialization stage, that is,`init()`. The code is as follows:

```javascript
//Use retinal canvas mode, before init
Config.useRetinalCanvas = true;
```

If you want to dynamically control the switch and switch of the retinal canvas mode, you can also use another setup mode, in`init()`. The code is as follows:

```javascript
//Use retinal canvas mode, after init
Laya.stage.useRetinalCanvas = true;	
```

Here is a reminder that, if not configured in the same frame in init(), using the RetinalCanvas mode, we need to synchronize any scalemode, width, height, alignH, alignV to activate the engine to set the screen size method.`setScreenSizeStage`, so that the change will come into effect.`Laya.stage.useRetinalCanvas`It will not enter into force.

For example:

```javascript
if(条件){
    Laya.stage.useRetinalCanvas = false;
}else{
    Laya.stage.useRetinalCanvas = true;
}
Laya.stage.alignH = "left";  
```

#### 2.5.1 Pros and cons of opening retinal canvas mode

Theoretically, opening a retina canvas model would result in more performance consumption on machines that are more broadly designed. The more pixels on the canvas, the more performance is consumed. So many 2D games, with relatively small resolution, are designed to be more generous.

But in practical applications, physical width does not put so much risk in performance pressure. You know, some of the little games are designed to impose a physical resolution. Therefore, LayaAirIDE, when exporting the version of the QQQ, vivo, OPPO, and the pay-and-pay little game, will force the retinal layout model (use RetinalCanvas). In micro-fiction games, there are appropriate matching patterns, and if no retina layout mode is used, the image layout effect will be different from that of the browser.

In addition, opening the retinal canvas model, apart from solving some of the problems in the little game platform and mitigating the scavenging phenomenon, would make it easier to adapt. For 2D UI, it would be necessary not to use the retinal canvas model, but to avoid scavenging, and to use a full-end mode, which does not match the physical resolution of the canvas and stage.

So it is suggested that the retinal canvas mode should be activated, especially the 3D game. If some types of performance pressures are considered, the developers can turn on or close the retinal canvas mode by logical control, either on the type of machine that has the pressure or on the function that has the performance pressure.

## III. LayaAir screen fit-in mode detailed

There are eight appropriate models for the LayaAir engine, in order to give a real understanding of the fit-in strategies of the respective models, so that the screen fit can be better. This section uses the 2D example created by LayaAirIDE, for example, to adjust the design to width.`750×1334`, the vertical screen interface, which provides a presentation on the different types of machines compared to the respective fit-out models.

iPhone4 for matching type selection`640 × 960`It's an old machine with a 1.5 wide ratio, just to compare the matching effects. iPhone8`750 × 1334`We're designing a wide machine of about 1.78 with a wide ratio of about 1:1 fit for either model. iPhone8 Plus represents a wide ratio of about 1.78, but both the physical resolution and the DPR are different from the same scale of iPhone8. iPhoneX represents a variety of full screens with a wide ratio of more than 2.

### #3.1 The most understandable fit model

#### #3.1.1 Default no scale modenoscale

The noscale mode is the default mode of the engine. Under this mode, the physical resolution of the design is always maintained in its original form, corresponding to the direct posting of the non-scalable design wide canvas on the screen. The physical width and the design wideness are shown as full screens, the physical width is less than the design width is shown as incomplete, and the physical width is higher than the design width allows for the screen background (white screen).

The model is not usually used, with only a few developers with self-defined adaptation rules not using engine appliance options.

Noscale mode, with comparative effects of different types of machines as shown in figure 11-1.

![Figure 11-1](/zh/3.0/basics/common-adaptscreen-11-1.png) 

(Figure 11-1)

#### 3.1.2 Physical resolution canvas mode full

Full mode means that the canvas is wide and the stage is wide must be full-screen, but, like the noscale model, design width is not scaled up. In full mode, the canvas size is direct to the physical resolution of the value, the physical width is wide, the canvas is large, and there is no point in designing the broad parameter settings under this mode, directly setting them.`0,0`All right.

The model still needs to define its own appliance rules, more often for 3D games. If there is an UI interface, you do not want to define your own appliance rules, and a better 3D appliance is presented later.

Full mode, with comparative effects of different types of machines shown in figure 11-2.

![Figure 11-2](/zh/3.0/basics/common-adaptscreen-11-2.png) 

(Figure 11-2)

In particular, the black color of the background screen is the default background color for the canvas, not the stage background color.`Laya.stage.bgColor`You can change the default canvas background color. The white screen background in the noscale mode is by default of the browser, which indicates that the canvas is so big that the uncovered area is the white screen background.

If retinal canvas patterns were opened in the noscale mode, the effects would be the same as the full-form effect in figure 11.2, but the difference is that the full-form stage is wide and physical, so there is still a response to events such as clicks where the game is covered. Noscale opens the retinal canvas pattern, which simply forces the canvas to be physical and does not change the width of the stage, so that the outside part of the game (design wide) does not respond to events such as clicking.

#### 3.1.3 Force stretch full screen mode exactfit

Exactfit is an all-screen stretch-up pattern that is not comparable, and the width of the canvas and the stage is equal to the width of the game design. It then forces scale to logical width without any consideration. So unless the width of the design is equal to the physical width, there will be some transformations resulting from stretching. The difference between the width of the screen resolution and the width of the design is greater and the deformation is more obvious.



And stretching to the physical width screen, so unless the design width is equal to the physical width, there's some kind of deformation that stretches the industry. The more the wideness of the different types of machines, the more the deformation becomes.

The model is the only suitable model of any one that does not require additional adaptation by developers to guarantee full screen display, no blanks and no tailoring under any machine, and the disadvantage is also that when the physical width ratio is different from the design width ratio, it produces stretching deformations that apply to developers who do not strictly require a physical transformation of the interface.

Exactfit mode, with comparative effects of different types of aircraft as shown in Figure 11-3.

![Figure 11-3](/zh/3.0/basics/common-adaptscreen-11-3.png) 

(Figure 11-3)

### #3.2 Motionend-recommended fit model

On the mobile end, we usually need to maintain a full screen fit for the design of a wide scale scale. The following models are the ones that we recommend for developers. In the 3D game, it is recommended that the retinal Canvas model be activated.

#### #3.2.1 Flexedwidth

Fixedwidth is an equivalent scaling mode that is used to guarantee a full screen for the contents of the wide design. This mode is recommended for the vertical game.

In this pattern, the canvas and the stage wideness are the same as the design wideness.**The canvas and the stage.**It's based on the ratio of physical to design width.**Change after scaling**So, when the canvas and stage are higher than the original design, the background of the canvas is visible at the bottom. If the canvas and stage are smaller than the original design, the extra parts are cut.

Fixedwidth mode, comparative effects of different types of machines, as shown in figure 12-1.

![Figure 12-1](/zh/3.0/basics/common-adaptscreen-12-1.png) 

(Figure 12-1) 

Seeing the black background color of figure 12-1, or if the developers see it here, what I need is a full screen fit, which is not appropriate. Don't worry, it's to understand the matching rules of crosswidth, and it's not being handled. Because in this mode, the breadth of the stage has been shrunk to full screen, so the developers can totally pull the background to the full screen and the buttons to the relative position of the screen.

#### 3.2.2 Phigh-level fit-out mode

The top-down model is the equivalent scaling pattern shown on the full screen to safeguard the high-designed content. This mode is recommended for cross-screen games.

In this mode, canvass and stage height would be the same as design height.**Wide canvas and wide stage.**It's based on the ratio of physical to design height.**Change after scaling**, instead of using the width of our configuration. So, when the changed canvas and stage are smaller than the original design, the extra parts are cut out, as shown in figure 12-2. If the changed canvas and stage are wider than the original design, the background color of the canvas is shown at the bottom, as shown in figure 12-3. 

![Figure](/zh/3.0/basics/common-adaptscreen-12-2.png) 

(Figure 12-2)

![Figure](/zh/3.0/basics/common-adaptscreen-12-3.png) 

(Figures 12-3)

Figures 12-2 and 12-3 remain intentionally unprocessed. By contrast layout properties (left and right), the background is pulled to the full screen and the buttons are pulled to the relative position of the screen.

#### #3.2.3 Automatic grace mode

Fixedauto automatic bandwidth is designed to guarantee a wide design, which must be shown on the full screen at any machine-type resolution. This is an equal scale screen fit that is designed to be wide and never trimmed, but it may leave a background color for the canvas, as shown in figure 12-4. So it is still necessary to match the full screen with relative layout properties. Both the screen game and the screen game are suitable.

![Figure 12-4](/zh/3.0/basics/common-adaptscreen-12-4.png) 

(Figures 12-4) 

This model, which ultimately uses crosswidth or crossedhight, is judged by comparing the physical and design width ratios. The physical width ratio is smaller than the design width ratio is the crosswidth mode, otherwise the crossheight is used.

### 3.3 Other adaptation models

#### #3.3.1 Show all high-resolution mode showall

The fit result of the showall model is very similar to the crossedauto, which also guarantees that the width of the design will be shown on the screen, but the difference and the problem is that the showall pattern canvas and stage do not match the full screen at all resolution levels, but rather scales the minimum ratio (physical width/design width) to (physical height/design height) equivalency and changes the size of the stage and canvass. So, the blanks left are those that are beyond the control of the stage, resulting in a real failure to match the full screen on a cell phone that is different from the design scale.

But it's also not without the benefit that neither of the relative layouts is required, that the design effect is necessarily the same, that it is all shown, constant, and not tailored. And because of the change in size of the canvas, it is not blurred on the screen with a larger difference in physical resolution than it is on the screen, and it is still very clear because the design resolution is smaller. The bad is that the full screen is not available, so the model is not usually used for the mobile phone. **The mode is recommended for cross-screening on a PC browser.** 

Showall mode, comparative effects of different types of machines, as shown in figure 13-1.

![Figure 13-1](/zh/3.0/basics/common-adaptscreen-13-1.png) 

(Figure 13-1)

The showall model, which has been scaled up because of the width of the canvas, is itself a high-quality fit model, so that it does not need to use the retinal Canvas model, which then uses the physical resolution instead of the material resolution.

#### 3.3.2 No bottom mode nobider

Nobider's approximation rules, on the contrary, are scalding the maximum value (physical/design width) to (physical/design height/design height). This leads to a design effect that goes beyond the screen and is cut off from the bottom of the stage when the resolution width ratio is different from the design width.

Moreover, the pattern canvass remain the same as the wide array of the stage as the design, so that the full screen fit depends entirely on the scaling of the canvas, and when the physical resolution is far greater than the design resolution without the retina model, it is blurred by stretching.

Noboder mode, comparative effects of different types of aircraft, as shown in figure 13-2.

![Figure 13-2](/zh/3.0/basics/common-adaptscreen-13-2.png) 

(Figure 13-2)

Although the model, by matching the layout with the layout, can also bring the clipped buttons and so on back into the contents of the screen, the secondary adaptation is more complex. Therefore, the mode is not recommended.

### 3.4 Liu Seascreen fits the thinking

Since the introduction of the iPhoneX full screen phone, there have been more and more full screen phones, but in practice most of the models are not truly comprehensive, so there are puncture screens, Liu Seascreens, drop screens, etc., which have caused us problems with matching. But it is not too complicated to find a pattern.

#### 3.4.1 How to identify the ocean screen Liu

At present, the type of machine on the market, although the resolution is highly fragmented, shows one pattern, which is that the resolution is just a few. At least, the full screen type must be more than two. So we can get the wide resolution and calculate the wideness. If it's more than two, we'll be able to do the appropriate treatment as the Liu screen.

> As for the more detailed points, you can continue to study them carefully. This section is just a thought.

#### #3.4.2 Relative layout

The UI component of LayairIDE provides relative layout properties based on parent packagings, such as Top, Bottom, left, and Light. We can integrate all buttons requiring special treatment into a container assembly, such as box. Then we are present in the RonAwake life cycle of the Runtime class, and controlling the relative layout properties of this container will achieve a special location under the Liu screen.

Example:

```typescript
onAwake():void{
    //A wide ratio of more than 2 is the Liu screen.
    if((Browser.clientHeight/Browser.clientWidth)>2){

        this.scaleGroup.top = 25; //Avoid the top Liu Hai example code.
        this.scaleGroup.bottom = 50;//Avoid bottom line example code.
    }
}
```

#### 3.4.3 How to debug

Since Chrome's debugging does not provide a virtual Liu Sea Cover machine, the simulation can be performed in the micro-True game development tool, in addition to the real machine debugging.

### 3.5 Other relevant learning

In addition to the fit-out model, there are other relevant content that does not fall within the scope of the conformity base to be understood, so there are learning-related guidelines that are interesting to access by clicking on links.

#### 3.5.1 canvas alignment mode

For horizontal and vertical alignment of canvass on screen, the document address is:

 [Alignment mode: horizontal alignment and vertical alignment](/layaair-ts/2d/beginners/screen-fit/alignment/)

It is important to note that there are many suitable models in the engine, and the canvass fit. At this point, the alignment of the canvass is meaningless. Only when the canvas is not fully screend, for example, the showall and noscale models require this.

#### 3.5.2 Auto-optoscreen

For automatic screens and auto-spare screens, you can view them in the official web document. The document addresses:

[Screen Direction: Detailed Settings of Automatic Horizontal Screen and Automatic Vertical Screen](/layaair-ts/2d/beginners/screen-fit/screenmode/)

It should be noted that, when running in the browser, the automatic side screen and the automatic vertical screen of the engine can only rotate the canvas if the user ' s cellular lock screen is up and the game is turned around, but the browser does not rotate, which will result in the input method still pops up in the direction of the browser, which may lead to 90 degrees of input method and browser display. If running in the small game platform, this will not happen because there is a screen or a table configuration.

#### 3.5.3 Adaptive mode principles and full screen relative layout

A more detailed description of the principles and more detailed adaptations of the models for engine appliance, and how the modes crossedwidth, crossedheight, and crossedauto are used to match the full screen fit through relative layouts.

 https://ke.qq.com/course/168375 



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![pay](/zh/2.x/wechatpay-e161a9be.jpg)
