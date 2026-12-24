---
title: "Post-processing"
description: "Reprocessing (PostProcessing) is one of the essential techniques in modern games. It has different visual effects or artistic styles through the secondary processing of the final images of 3D scenarios."
slug: "3d/advanced/postprocessing"
---

<span id="一后处理概述"></span>

## I. OVERVIEW OF THE DISCUSSION

Reprocessing (PostProcessing) is one of the essential techniques in modern games. It has different visual effects or artistic styles through the secondary processing of the final images of 3D scenarios.

The two images below show the effects of the deep blurring in the engine, which can be seen in the background of the post-treatment effect.

> Effect on unopened reprocessing

<img src="/zh/3.3/3d/advanced-postprocessing-1-1.png" alt="1-1" style="zoom:67%;" />

Figure 1-1

> Effect after start-up

<img src="/zh/3.3/3d/advanced-postprocessing-1-2.png" alt="1-2" style="zoom:67%;" />

Figure 1-2


<span id="二添加后处理效果"></span>

<span id="2-add-a-built-in-post-processing-effect"></span>


## II. Adding reprocessing effects

<span id="21在场景中添加"></span>

### 2.1 Add in scene

Select the camera node in Hierarchy panel and see later handling of this in Inspector:

<img src="/zh/3.3/3d/advanced-postprocessing-2-1-1.png" alt="2-1-1" style="zoom: 67%;" />

Figure 2-1

Click to create an example to create a reprocessing example:

![2-1-2](/zh/3.3/3d/advanced-postprocessing-2-1-2.png)

Figure 2-2

As you can see, there are the following options, and we'll explain them all.

![2-1-3](/zh/3.3/3d/advanced-postprocessing-2-1-3.png)

Figure 2-2


<span id="三引擎内置后处理类型"></span>

## III. Type of built-in reprocessing of engines

<span id="31镜头光晕后处理lens-flare-effect"></span>

### 3.1 Lens Flare Effect

**The camera is light-headed.**It's a reprocession of the geophysical camera's optical properties. It's a reflection of the light between the lenses by capturing the high-lighted areas of the image.**Geometric flares**、**Starlight**and**Shone**. In 3D development, the technology effectively enhances the power of light source and removes the sarcastic "plastic senses" from the scene.**Film quality.**and**Visual impact**Core instruments.

For example, the visible light in the next picture is the radiance of the lens.

![3-1-1](/zh/3.3/3d/advanced-postprocessing-3-1-1.png)

Figure 3-1-1 

In the engine, click creation is available, as figure 3-1-2

![3-1-2](/zh/3.3/3d/advanced-postprocessing-3-1-2.png) 

Figure 3-1-2 


The following are the parameters for the treatment of the lens after the luminum. 
| Parameters | Type | illustrate | default value |
|------|------|------|--------|
| `active`          | boolean       | Whether to activate this element (all reprocessing effects have this parameter, and then no longer specified) | true |
| `lensFlareData` | LensFlareData | Lens luminous data (inclusive of all elements) | null |
| `bindLight` | Light | Tie light source (must set) | null |
| `effectIntensity` | number | Overall strength of effects | 1.0 |
| `effectScale` | number | Effect Total Scale | 1.0 |

First of all,`lensFlareData`, we can create it using code, or we can create it directly in the resource panel, such as figure 3-1-3

![3-1-3](/zh/3.3/3d/advanced-postprocessing-3-1-3.png)

Figure 3-1-3 

Photoperty as shown in Figure 3-1-4

![3-1-4](/zh/3.3/3d/advanced-postprocessing-3-1-4.png)

| Parameters | Type | illustrate | default value |
|------|------|------|--------|
| `texture` | BaseTexture | Glossy elements | Texture2D.whiteTexture |
| `tint` | Color | The color of the luminous element | Color(1,1,1,1) |
| `intensity` | number | The strength of the luminous element | 1.0 |
| `startPosition` | number | Start position (0 = light source centre, 1 = edge of the screen) | 0.0 |
| `angularOffset` | number | Angle offset (0-360 degrees) | 0.0 |
| `rotation` | number | Rotate Angle | 0.0 |
| `autoRotate` | boolean | Whether to rotate automatically | false |
| `scale` | Vector2 | scale （x, y） | Vector2(1, 1) |
| `positionOffset` | Vector2 | Position offset (screen space, x, y) | Vector2(0, 0) |

Figure 3-1-4 

We can achieve the effects of figures 3-1-5 by dragging texture map into the decorator and the lensed dizziness data and lights.

![3-1-5](/zh/3.3/3d/advanced-postprocessing-3-1-5.png)

Figure 3-1-5 

<span id="32景深模糊gaussiandof"></span>

### 3.2 The picture is blurred GaussianDoF

**The view is blurred.** is a common reprocessing effect of the focal distance feature of the simulated camera. In reality, the camera can only focus sharply on the object at a certain distance; objects that are closer to or more distant from the camera are a little over-crowded. Click on creation is available, for example, in figure 3-2-1.

![3-2-1](/zh/3.3/3d/advanced-postprocessing-3-2-1.png)

Figure 3-2-1 

The parameters of the obscurity are as follows:
| Parameters | Type | illustrate | default value | Value Range |
|------|------|------|--------|----------|
| `Far Start` | number | Start the depth of the blurry vision (world space unit) | 10.0 | > 0 |
| `Far End` | number | Reaching the depth of the vision of the maximum blurred radius (world space unit) | 30.0 | >= farStart |
| `Max Radius` | number | Maximum blur radius | 1.0 | 0.0 - 2.0 |

The application results are shown in figure 3-2-2 and it can be seen that the distant houses have become blurred.

![3-2-2](/zh/3.3/3d/advanced-postprocessing-3-2-2.png)

Figure 3-2-2 

<span id="33颜色调整colorgradeffect"></span>

### 3.3 Colour adjustment ColorGradEffect

**Reprocessing Colour Adjustment** It's like adding a real-time film filter to 3D scenes. After the scene is finished, the visual style of the whole picture is harmonized by adjusting the image **Brightness, Contrast, Saturation** and **Hue**. It can transform the original image rendered from a flat "digital sense" into an artistic effect with a specific atmosphere - for example, by adding a blue tone to the monolithic science fiction, or by raising the margin to simulate the desert under the hot sun. The effect is an efficient color adjustment using the technique LUT (Look-Up Table, Search Table). Clicking to create it can be used, for example, in figure 3-3-1.

![3-3-1](/zh/3.3/3d/advanced-postprocessing-3-3-1.png)

Figure 3-3-1 

<span id="颜色调整参数说明总览"></span>

### Color Adjustment Parameter Description Summary

<span id="tonemapping色调映射"></span>

#### ToneMapping (Colour map)

| Parameters | Type | illustrate | default value |
|------|------|------|--------|
| `toneMapping` | ToneMappingType | Noone/ACES | ToneMappingType.None |

<span id="liftgammagain暗部中间调亮部"></span>

#### Lift/Gamma/Gain (Dark/Intermediate/light)

| Parameters | Type | illustrate | default value | Range |
|------|------|------|--------|------|
| `Enable` | boolean | Whether or not to enable | false | true/false |
| `Lift` | Vector3 | Dark Adjustments | Vector3(0,0,0) | -1 To 1 |
| `Gamma` | Vector3 | Intermediate adjustment | Vector3(1,1,1) | 0.5 to 50 |
| `Gain` | Vector3 | Lighttime Adjustments | Vector3(1,1,1) | 0 to 2 |

<span id="color-adjust颜色调整"></span>

#### Color Adjust (color adjustment)

| Parameters | Type | illustrate | default value | Range |
|------|------|------|--------|------|
| `Enable` | boolean | Whether to enable color adjustment | false | true/false |
| `PostExposure` | number | Exposure value | 1.0 | - |
| `Contrast` | number | Contrast | 1.0 | 0-2 |
| `Saturation` | number | Saturation | 1.0 | 0-2 |
| `HueShift` | number | Color Offset | 0.0 | -0.5 To 0.5 |
| `colorFilter` | Color | Color Filter (Small Collapse) | Color(1,1,1,1) | - |

<span id="white-balance白平衡"></span>

#### White Balance

| Parameters | Type | illustrate | default value | Range |
|------|------|------|--------|------|
| `Enable` | boolean | Whether White Balance is enabled | false | true/false |
| `Temperature` | number | Colour temperature | 0.0 | -100 To 100 |
| `Tint` | number | Hue | 0.0 | -100 To 100 |



<span id="shadowsmidtoneshighlights阴影中间调高光"></span>

#### Shadows/Midtones/Highlights (shadow/middle/highlight)

| Parameters | Type | illustrate | default value | Range |
|------|------|------|--------|------|
| `Enable` | boolean | Whether or not to enable | false | true/false |
| `Shadows` | Vector3 | shadow adjustment | Vector3(1,1,1) | 0-5 |
| `Midtones` | Vector3 | Intermediate adjustment | Vector3(1,1,1) | 0-5 |
| `Highlights` | Vector3 | High Light Adjustment | Vector3(1,1,1) | 0-5 |
| `ShadowLimitStart` | number | Shadow Startpoint | 0.0 | 0-1 |
| `ShadowLimitEnd` | number | shadow Endpoint | 0.33 | 0-1 |
| `HighLightLimitStart` | number | High light starting point | 0.55 | 0-1 |
| `HighLightLimitEnd` | number | High light end point | 1.0 | 0-1 |

<span id="split-toning分离色调"></span>

#### Split Toning (separate)

| Parameters | Type | illustrate | default value | Range |
|------|------|------|--------|------|
| `Enable` | boolean | Whether to enable the separate Hue | false | true/false |
| `Split Shadow` | Vector3 | shade Hue | Vector3(0.5,0.5,0.5) | 0-1 |
| `Splithighlights` | Vector3 | High Light Tone | Vector3(0.5,0.5,0.5) | 0-1 |
| `Split Balance` | number | Balance value | 0.0 | -1 To 1 |

<span id="34泛光bloom-effect"></span>

### 3.4 Bloom Effect
**Bloom** It's a physical phenomenon that simulates real camera imaging or visual visualization. When the light is extremely strong, it "spills out" the edges of the object, producing a soft and radiant effect around it. It makes the luminous object (e.g. light tubes, magic effects, sun) look really "distribute heat or energy." Click on creation, for example, 3-4-1.

![3-4-1](/zh/3.3/3d/advanced-postprocessing-3-4-1.png)

Figure 3-4-1 

The following is a description of the parameters for pan-light reprocessing.

| Parameters | Type | illustrate | default value | Range |
|------|------|------|--------|------|
| `Clamp` | number | Squeak value, set the plier value to control Bloom quantity (Gamma space) | 65472 | - |
| `color` | Color | Pan light color, which adjusts the tone of the pan light | Color(1,1,1,1) | - |
| `FastMode` | boolean | Rapid mode, lower quality to enhance performance | false | true/false |
| `DirtTexture` | BaseTexture | Sterilization Texture (optional) to increase lens stain effects | null | - |
| `DirtIntensity` | number | The intensity of the stain, the intensity of the control of the stain effect | 0.0 | ≥ 0 |
| `Intensity` | number | Panlight filter strength to control the intensity of the panlight effect | 1.0 | ≥ 0 |
| `Threshold` | number | Panlight threshold, below which pixels are filtered (Gamma space) | 1.0 | ≥ 0 |
| `SoftKnee` | number | Soft transition strength, gradual transition below threshold | 0.5 | 0.0 - 1.0 |
| `Diffusion` | number | Spread values, changing the spread range of the flood light, will affect the number of internal overlaps. | 7.0 | 1.0 - 10.0 |
| `AnamorphicRatio` | number | Diagonal contrast, visual transformation by distorting the panther | 0.0 | -1.0 - 1.0 |

By adjusting the pan-light intensity, we can get the following effects, as shown in figure 3-4-2, to see that the sky has the pan-light effect, like a huge light that hits the scene.

![3-4-2](/zh/3.3/3d/advanced-postprocessing-3-4-2.png)

Figure 3-4-2 

<span id="35屏幕环境光遮蔽scalableao"></span>

### 3.5 Screen Environment Light Cover (ScalableAO)

The ambient occlusion effect is used to calculate the points in the scene that are exposed to ambient lighting. It then darkens areas that are hidden from ambient light, such as creases, holes, and spaces between close objects.

You can achieve the ambient occlusion effect in two ways: In real time as a full-screen post-processing effect. Real-time ambient occlusion effects can be resource-intensive. Its impact on processing time depends on screen resolution and effect properties.

Click on creation in IDE, for example, figure 3-5-1

![3-5-1](/zh/3.3/3d/advanced-postprocessing-3-5-1.png)

Figure 3-5-1 

Expandable ambient occlusion parameter types:

|  Parameter Type  |                   Parameter interpretation                   |
| :--------: | :------------------------------------------: |
|  AO Color  |             Set the color of the environment light mask             |
| Intensity  |              The environmental light shield produces strength.              |
|   Radius   | Sets the radius of the sampling point to control the extent of the environmental light covering area |
| AO Quality |      Quality of environmental light cover (high-medium-low)      |

The switch effect after the pull effect is visible on the hidden edge of the model as shown in the moving figure 3-5-2

![3-5-2](/zh/3.3/3d/advanced-postprocessing-3-5-2.webp)

Figure 3-5-2 

<span id="四自定义后处理类型"></span>

## IV. SELECTED TYPE OF DISCUSSION
When you have your own reprocessing effect in the 3.0 engine, add a keyword before the class definition **@regClass()** to show the self-defined after-treatment effect on the component effect list at Camera

![4-1](/zh/3.0/3d/advanced-postprocessing-image-20221202200252393.png)

Figure 4-1

![4-2](/zh/3.0/3d/advanced-postprocessing-image-20221202200156822.png)

Figure 4-2