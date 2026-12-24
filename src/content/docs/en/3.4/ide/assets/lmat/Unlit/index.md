---
title: "♪ From the light ♪"
description: "A non-light-based (UnlitMaterial) is a type of light-free type in the LayaAir engine. An object that is not subject to light-based calculations will not be involved in light-based calculations, showing directly the original appearance of texture and color. This makes it very useful in a scene where special effects, UI elements, debugging visualization, etc. do not require lighting."
slug: "ide/assets/lmat/unlit"
---

> Author: Charley

A non-light-based (UnlitMaterial) is a type of light-free type in the LayaAir engine. An object that is not subject to light-based calculations will not be involved in light-based calculations, showing directly the original appearance of texture and color. This makes it very useful in a scene where special effects, UI elements, debugging visualization, etc. do not require lighting.

<span id="一不受光材质概述"></span>

## I. Overview of the unlighted nature

<span id="11-什么是不受光材质"></span>

### 1.1 What's unglowable

Unlightless (Unlit) is by definition a "lightless" form. In 3D scenes, no matter how light is set -- even if there is no light source -- objects that are not light-free can be used to display their colours and textures properly, without blacking out the light.

The core difference between the light-free and light-free nature of the BlinnPhong and PBR is:

- **_Other Organiser**: does not respond to any light in the scene (directional light, light, spotlight, etc.);
- **No high light and shadow**: The surface of the material does not produce high-light reflections, diffuse reflections, shadowing, etc.
- **Show Original Colours**: The product of the product of the texture colour versus the albedo colour is exported directly.

![](/zh/3.0/ide/materialeditor-2-1-2-2-1.png)
(Figures 1-1)

<span id="12-适用场景"></span>

### 1.2 Applied scene

The unglowable nature is particularly useful in the following scenes:

| Scene | illustrate |
|---|---|
| Special effects production | The lighting effect, the magic array, the halo, etc. do not require the sighting effect of the lighting. |
| UI element | Blood bars, name labels, indicators, etc. always need visible elements in 3D scenes |
| Debug Visualization | Debug support elements such as collide visualization, path display, mesh frame |
| Cartoon Rendering | Some card vents don't need to light up, show a dark relationship with the texture. |
| Sky Box/Vision | No need to lighting vision decorations |
| Pre-baking | The texture already contains lighting information (e. g. lightmap) without real-time lighting |

<span id="13-类继承关系"></span>

### 1.3 Type of succession

```
Material → UnlitMaterial
```

When creating a matrinal in IDE and selecting Unlit Shader, it is `UnlitMaterial`.

<span id="二反照率albedo"></span>

## II. Albedo

<span id="21-反照率颜色albedocolor"></span>

### 2.1 albedo colours albedoColor

`albedoColor` Property defines the inherent colour of the surface of the matrinal, with type `Color`（RGBA. The albino colour is the color (accompanied by the texture colour) that the object eventually displays, since it does not participate in the lighting calculation.

![](/zh/3.0/ide/materialeditor-2-1-2-3-1.png)
(Figure 2-1)

<span id="22-反照率贴图albedotexture"></span>

### 2.2 albedo albedoTexture）

`albedoTexture` Property is used to set the albedo rate texture cap to provide colour details per pixel. The texture cap colour is multiplied by `albedoColor` and is directly exported to the final rewrite colour.

![](/zh/3.0/ide/materialeditor-2-1-2-2-2.png)
(Figures 2-2)

<span id="23-反照率强度albedointensity"></span>

### 2.3 Aerobic intensity albedoIntensity

`albedoIntensity` Brightness for control of albino, type `number`. The value can be highlighted as a whole or pressed for dark colour output.

<span id="24-纹理平铺和偏移tilingoffset"></span>

### 2.4 Texture Tiled and Offset (tilingOffset)

`tilingOffset` Property controls the number of repetitions and deviations on the surface of the model, type `Vector4`:

| Dimensions | illustrate |
|---|---|
| X | Texture Repeating in U Directions |
| Y | Texture Repeats in V Direction (Tiling) |
| Z | Offset in U-direction |
| W | Texture Offset in V Direction (offfset) |

<span id="三顶点色"></span>

## iii. Top colours

<span id="31-开启顶点色enablevertexcolor"></span>

### 3.1 Opening vertex colour enableVertexColor

`enableVertexColor` Control whether top colours are supported. When turned on, the color information carried in the mesh tops is added to the final rewrite result.

<span id="四渲染模式render-mode"></span>

## iv. Render Mode

Supported by the following renderable mode without light; by `renderMode` property settings:

| Render Mode | Constant | Value | illustrate |
|---|---|---|---|
| Opaque | `RENDERMODE_OPAQUE` | 0 | Default mode, completely opaque |
| Transparency Crop | `RENDERMODE_CUTOUT` | 1 | Crop pixels based on Alpha threshold |
| Transparent Mixed | `RENDERMODE_TRANSPARENT` | 2 | Semi-transparent rendering, support Alpha blending |
| Coloured Mixed | `RENDERMODE_ADDTIVE` | 3 | The colour mix is often used for light effects. **No, it's not. `renderMode` Settings** See below for details. |

> Notice:`UnlitMaterial.RENDERMODE_ADDTIVE` Constants exist, but `renderMode` Property does not support this value and the assigned value will be thrown out. `unknown renderMode: 3` Anomalous. To mix it with color, change it. `materialRenderMode` property ：
>
> ```typescript
> mat.materialRenderMode = Laya.MaterialRenderMode.RENDERMODE_ADDTIVE;
> ```
>
> `renderMode` Property has been marked `@deprecated`, new project recommends uniform use `materialRenderMode`.

> Nintendo: The colour method blend mode (Additive) is a feature of light-free material and is well suited to produce special effects such as luminous particles, luminescence, magic arrays. In colour mode, the color of the color is added to the background colour, producing a more brighter effect.

<span id="五属性汇总"></span>

## V. Summary

Here's the thing. `UnlitMaterial` _Other Organiser

| Attributes | Type | illustrate |
|---|---|---|
| `albedoColor` | Color | albino colour |
| `albedoTexture` | BaseTexture | Aerobics |
| `albedoIntensity` | number | Intensity of the albino |
| `tilingOffset` | Vector4 | Texture Tilt and Offset |
| `enableVertexColor` | boolean | Whether top colours are supported |
| `renderMode` | number | Render Mode |

<span id="六代码示例"></span>

## Examples of codes

<span id="61-创建基础不受光材质"></span>

### 6.1 Create a foundation free from light

```typescript
// Create unglowable maturial
let unlitMat = new Laya.UnlitMaterial();

// Set Colour (Pure Red)
unlitMat.albedoColor = new Laya.Color(1.0, 0.0, 0.0, 1.0);

// Apply to Model
let meshRenderer = sprite3D.getComponent(Laya.MeshRenderer);
meshRenderer.sharedMaterial = unlitMat;
```

<span id="62-带贴图的不受光材质"></span>

### 6.2 Unglowable with texture map

```typescript
let unlitMat = new Laya.UnlitMaterial();

// Load texture
Laya.loader.load("res/texture/sign.png").then((tex: Laya.Texture2D) => {
    unlitMat.albedoTexture = tex;
});

// Set Texture Tile (repeated 3)
unlitMat.tilingOffset = new Laya.Vector4(3, 3, 0, 0);

meshRenderer.sharedMaterial = unlitMat;
```

<span id="63-半透明不受光材质"></span>

### 6.3 Semi-transparent without light

```typescript
let unlitMat = new Laya.UnlitMaterial();

// Set translucency colours
unlitMat.albedoColor = new Laya.Color(0.0, 0.5, 1.0, 0.5);

// Use transparency
unlitMat.renderMode = Laya.UnlitMaterial.RENDERMODE_TRANSPARENT;

meshRenderer.sharedMaterial = unlitMat;
```

<span id="64-加色法发光效果"></span>

### 6.4 Color-coloured luminous effects

```typescript
let glowMat = new Laya.UnlitMaterial();

// Set the glow color
glowMat.albedoColor = new Laya.Color(0.0, 1.0, 0.8, 1.0);

// Load Light
Laya.loader.load("res/texture/glow.png").then((tex: Laya.Texture2D) => {
    glowMat.albedoTexture = tex;
});

// Use coloration brand mode to produce light
glowMat.materialRenderMode = Laya.MaterialRenderMode.RENDERMODE_ADDTIVE;

meshRenderer.sharedMaterial = glowMat;
```

<span id="七注意事项"></span>

## VII. ATTENTIONS

1. **Best performance.**: Due to non-participation in lighting calculations, not being light-based is the lowest performance cost for all types of mental types and suitable for large use.

2. **Do not create shadow**: An object that is not light-proof will not project the shadow effect. If the shadow effect is required, either BlinnPhong or PBR material should be used.

3. **Color Out**: The end colour of the light is not allowed = `albedoColor` x `albedoTexture` x `albedoIntensity` x × top colour (e.g. enabled). The effects are not affected, regardless of how the scene light changes.

4. **Default MATERIAL Disable Changes**: `UnlitMaterial.defaultMaterial` is the default internal engine, developer should not be modified.
