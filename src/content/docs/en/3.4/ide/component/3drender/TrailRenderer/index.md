---
title: "Drag tail Reder (TrailRenderer)"
description: "Drag tail renderer (TrailRenderer) is used to create drag tail effects in 3D scenes that follow the movement of objects, such as debris, smoke tracks, light swords, etc. It generates a strap mesh on the path through the object and fades away over time."
slug: "ide/component/3drender/trailrenderer"
---

<span id="一概述"></span>

## 1. Overview

Drag tail renderer (`TrailRenderer`) is used to create drag tail effects in 3D scenes that follow the movement of objects, such as debris, smoke tracks, light swords, etc. It generates a strap mesh on the path through the object and fades away over time.

<img src="/zh/3.0/ide/component-trail-1-1.webp" alt="img" style="zoom: 50%;" />

(Animation 1-1)

`TrailRenderer` inherits from `BaseRender`, managing geometry of the tail of the drag by `TrailFilter` inside the engine to generate logic. Developer in IDE by Trail Renderer Contribut Configuration Property, or by code dynamic control.



<span id="二ide中创建与使用"></span>

## 2. Creation and use in IDE

<span id="21-创建拖尾对象"></span>

### 2.1 Create a trailing object

In the Hierarchy window of 3D scenes, you can create drag tail objects by right-click at any node or blank position, as shown in moving figure 2-1:

<img src="/zh/3.0/ide/component-trail-2-1.gif" style="zoom: 43%;" />

(Animation 2-1)

Creates an empty node and automatically adds `TrailRenderer` component. No effect is visible in this scenario and further configuration is required for material and property.

You can also manually add to an existing node: select node->Inspector Panel->Add Component->Trail Renderer.



<span id="22-基础属性"></span>

### 2.2 Basic attributes

TrailRenderer Succession from BaseRender, thus having the basis REDERER PROPERty, as shown in figures 2-2 and 2-3:

<img src="/zh/3.0/ide/component-trail-2-2.png" style="zoom:50%;" />

(Figures 2-2)

<img src="/zh/3.0/ide/component-trail-2-3.png" style="zoom:50%;" />

(Figures 2-3)

Basic program includes:

| Attributes | illustrate |
| --- | --- |
| Receive Shadow | Whether to accept shadow |
| Cast Shadow | Whether to create shadow |
| Lightmap Scale Offset | Scale and offset for lightmap |



<span id="三拖尾材质"></span>

## III. Trailing the tail

Drag end renderer needs to show effects with the matrinal of Shader `Laya.Trail`.

<span id="31-创建材质"></span>

<span id="31-creation-of-maturial"></span>

### 3.1 Creation of material

Create a new Material in Assets panel, defaulting to Shader is BlinnPhong. Switch Shader to `Laya.Trail`, as shown in moving figure 3-1:

<img src="/zh/3.0/ide/component-trail-2-4.webp" style="zoom: 50%;" />

(Animation 3-1)

<span id="32-材质属性"></span>

### 3.2  material  property

Laya.Trail Shader's mental health is shown in figure 3-2:

<img src="/zh/3.0/ide/component-trail-2-5.png" alt="image-20221226104854987" style="zoom:50%;" />

(Figures 3-2)

| Attributes | illustrate |
| --- | --- |
| Main Texture | Drop end |
| Main Color | Dragend texture Color |
| Material Render Mode | Rendering mode (Opaque, Additive, etc.) |
| Cull | Cutout mode (Back, Front, Off) |

<span id="33-设置贴图"></span>

### 3.3 Set texture map

To make drag tail effects, a dragtail is required. For example, the following graph is a dragtail commonly used:

![](/zh/3.0/ide/component-trail-2-6.jpg)

(Figures 3-3)

Drag the texture texture map into the Main Texture product:

<img src="/zh/3.0/ide/component-trail-2-7.webp" style="zoom:50%;" />

(Animation 3-4)

<span id="34-颜色与渲染模式"></span>

### 3.4 Colour and Rendering Mode

To achieve translucent effects such as smoke, the color of the matrinal color and opacity can be adjusted. For example, set to grey semitransparent:

<img src="/zh/3.0/ide/component-trail-2-8.png" alt="image-20221226105620269" style="zoom: 50%;" />

(Figures 3-5)

♪ And the need to `Material Render Mode` Set `Additive` Mode (transparent black area in texture map) and will `Cull` Set `Off` (Dual-sided display):

<img src="/zh/3.0/ide/component-trail-2-9.png" alt="image-20221226115732845" style="zoom:50%;" />

(Figures 3-6)

The effect after configuration is complete is as shown in figure 3-7:

<img src="/zh/3.0/ide/component-trail-2-10.gif" style="zoom:50%;" />

(Animation 3-7)



<span id="四拖尾过滤器属性"></span>

## IV. Trail-tail filter

Dragtail filter (TrailFilter) controls the geometric shape of the tail of the drag, including time, trajectory, width, etc. In the Infoctor panel, these profiles are displayed below Trail Renderer component, as shown in Figure 4-1:

<img src="/zh/3.0/ide/component-trail-2-11.png" alt="image-20221226105829772" style="zoom:55%;" />

(Figure 4-1)

<span id="41-淡出时间time"></span>

### 4.1 Fade Time (Time)

`Time`: The length of the drag trail from creation to total disappearance is in seconds. The greater the value, the longer the drag.

Decoration value is 5 seconds:

<img src="/zh/3.0/ide/component-trail-2-12.webp" style="zoom:50%;" />

(Animation 4-2)

Adjusted to 1 second with a significant reduction in effect:

<img src="/zh/3.0/ide/component-trail-2-13.gif" style="zoom:50%;" />

(Animation 4-3)

<span id="42-轨迹准线alignment"></span>

### 4.2 Alignment

`Alignment`: Set the direction of the tug-tail.

| Value | illustrate |
| --- | --- |
| View | Drag tail always to camera (default) |
| TransformZ | Drag tail towards its own Transform Z axis |

<span id="43-最小顶点距离min-vertex-distance"></span>

### 4.3 Min Vertex Distance

`Min Vertex Distance`: Minimum distance between old and new vertexes (world unit). This value determines the breakdown accuracy of the drag end:

- **The smaller the value.** (e.g. 0.1): The more intense the top, the smoother the drag tail curve, but the more energy is consumed
- **The more valuable it is.** (e. g. 1.5): The thinner the top, the more serrated the tail looks may be. ]

> For performance reasons, it is recommended that the maximum value that can achieve the desired effect be used.

<span id="44-宽度设置width"></span>

### 4.4 Width Settings

`Width`: Controls changes in the width of the direction of the drag tail along the length through width values and curves.

- **Width Multiplier**（`widthMultiplier`: Control overall width
- **A width curve** (`widthCurve`): sampled at each top to determine the width of the position, supporting up to 10 keyframes

Yes. IDE , double-click node, drag white spin handle adjuster curve, double-click node can be deleted:

<img src="/zh/3.0/ide/component-trail-2-14.webp" style="zoom:50%;" />

(Animation 4-4)

<span id="45-颜色设置color"></span>

### 4.5 Colour Settings (Color)

`Color`: Use `Gradient` (colour gradient) to set the colour change along the length of the drag tail, supporting two modes:

| Mode | illustrate |
| --- | --- |
| Fixed | Fixed Colour |
| Blend | Mixed Gradient |

As figure 4-5 shows, the incremental effect of setting from semi-transparent to white to semi-transparent:

<img src="/zh/3.0/ide/component-trail-2-15.png" alt="image-20221226111319095" style="zoom:50%;" />

(Figures 4-5)

<span id="46-纹理模式texture-mode"></span>

### 4.6 Texture Mode (Texture Mode)

`Texture Mode`: Controls the way the map is mapd at the end of the drag.

| Mode | illustrate |
| --- | --- |
| Stretch | Apply texture to the entire length of the trajectory (used) |
| Tile | Texture Repeats along track length |

Tile tile effect:

<img src="/zh/3.0/ide/component-trail-2-16.webp" style="zoom:50%;" />

(Moved figures 4-6)

Stretch stretching effects (recommended):

<img src="/zh/3.0/ide/component-trail-2-17.webp" style="zoom:50%;" />

(Model figures 4-7)



<span id="五代码使用"></span>

## V. Code use

<span id="51-创建拖尾"></span>

### 5.1 Creation of drag tails

Add through code to node TrailRenderer component:

```typescript
const { regClass, property } = Laya;

@regClass()
export class TrailDemo extends Laya.Script {

    onAwake(): void {
        let sprite3D = this.owner as Laya.Sprite3D;

        // Add drop end
        let trailRenderer = sprite3D.addComponent(Laya.TrailRenderer);

        // Sets the dragtail matrinal (need to use Laya.Trail Shader)
        Laya.loader.load("res/trail/trailMat.lmat").then((mat: Laya.Material) => {
            trailRenderer.material = mat;
        });
    }
}
```

<span id="52-动态修改属性"></span>

### 5.2 Dynamic modification

When running, drag-end parameters can be adjusted by code dynamics:

```typescript
let trailRenderer = node.getComponent(Laya.TrailRenderer);

// Set Fade Time (Sec)
trailRenderer.time = 2.0;

// Set the minimum vertex distance
trailRenderer.minVertexDistance = 0.5;

// Set width multiples
trailRenderer.widthMultiplier = 1.5;

// Set textture Mode
trailRenderer.textureMode = Laya.TrailTextureMode.Stretch;

// Set a track-line
trailRenderer.alignment = Laya.TrailAlignment.View;
```

<span id="53-设置宽度曲线"></span>

### 5.3 Set the width curve

Controls changes in drag tail width along length through arrays `FloatKeyframe` (up to 10 keyframe):

```typescript
let trailRenderer = node.getComponent(Laya.TrailRenderer);

// Create width curve keyframe: wide to narrow
let keyFrames: Laya.FloatKeyframe[] = [];

let startKey = new Laya.FloatKeyframe();
startKey.time = 0;       // Start Location
startKey.inTangent = 0;
startKey.outTangent = 0;
startKey.value = 1.0;    // Scale of Start Width

let endKey = new Laya.FloatKeyframe();
endKey.time = 1;         // End Location
endKey.inTangent = 0;
endKey.outTangent = 0;
endKey.value = 0.0;      // End width ratio (progressively narrow)

keyFrames.push(startKey, endKey);
trailRenderer.widthCurve = keyFrames;
```

<span id="54-设置颜色梯度"></span>

### 5.4 Set the colour gradient

Sets the gradient along the length of the drag tail colour through `Gradient`:

```typescript
let trailRenderer = node.getComponent(Laya.TrailRenderer);

let gradient = new Laya.Gradient(2, 2);

// Set color keyframe (white to white)
gradient.addColorRGB(0, new Laya.Color(1, 1, 1, 1));
gradient.addColorRGB(1, new Laya.Color(1, 1, 1, 1));

// Set opacity keyframe (from opacity to total transparency)
gradient.addColorAlpha(0, 1.0);
gradient.addColorAlpha(1, 0.0);

trailRenderer.colorGradient = gradient;
```

<span id="55-清除拖尾"></span>

### 5.5 Clearing of drag tails

Call when running `clear()` You can immediately clear all the current drag strips:

```typescript
let trailRenderer = node.getComponent(Laya.TrailRenderer);
trailRenderer.clear();
```



<span id="六api-参考"></span>

## VI.API References

<span id="trailrenderer-属性"></span>

### TrailRenderer  property

| Attributes | Type | illustrate |
| --- | --- | --- |
| time | number | Drag tail out of time, in seconds |
| widthMultiplier | number | Width Multiplier |
| widthCurve | FloatKeyframe[] | Width Curve (up to 10 keyframes) |
| colorGradient | Gradient | Colour Gradient |
| minVertexDistance | number | Minimum distance between old and new vertexes |
| alignment | TrailAlignment | Trail-direction |
| textureMode | TrailTextureMode | Texture Map Mode |
| bounds | Bounds | Surround Box (read-only) |

<span id="trailrenderer-方法"></span>

### TrailRenderer Methodology

| Methodology | illustrate |
| --- | --- |
| clear() | Clear all drops |

<span id="枚举值"></span>

### Embrace

**TrailAlignment**：

| Value | illustrate |
| --- | --- |
| View | Face the camera. |
| TransformZ | Direction Z axis |

**TrailTextureMode**：

| Value | illustrate |
| --- | --- |
| Stretch | Stretch |
| Tile | Tiled |
