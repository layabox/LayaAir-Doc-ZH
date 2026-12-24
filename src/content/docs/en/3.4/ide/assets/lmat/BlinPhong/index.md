---
title: "Bringfon matrinal"
description: "Bring von material BlinnPhongMaterial It's the type of machine that is achieved in the LayaAir engine based on the classic Blinn-Phong lighting model. The Blinn-Phong lighting model describes the absorption and reflection of light on the surface of the object through simple mathematical calculations, which allows the object to exhibit a different degree of darkness and high light effect. Compared to PBR mathematical, the calculation and performance costs of Bring von material are smaller and lower..."
slug: "ide/assets/lmat/blinphong"
---

> Author: Charley

Bryn von material (BlinnPhongMaterial) is the type of material achieved in the LayaAir engine based on the classic Blinn-Phong lighting model. The Blinn-Phong lighting model describes the absorption and reflection of light on the surface of the object through simple mathematical calculations, which allows the object to exhibit a different degree of darkness and high light effect. Compared to PBR material, the calculation of Bring von material is smaller and less expensive, and applies to a scenario that is less demanding on the real sense but requires good lighting effects.

<span id="一布林冯材质概述"></span>

## I. OVERVIEW OF BLINVAN MATERIAL

<span id="11-blinn-phong光照模型"></span>

### 1.1 Blinn-Phong Lighting Model

The Blinn-Phong lighting model is a classic lighting model that has been improved on the basis of the Phong lighting model and consists mainly of three fractions:

- **Ambient**: indirect lighting in simulated environments, providing the basic brightness of the object;
- **Diffuse**: Simulation of the effects of the light being dispersed in all directions after it has been directed to the rough surface;
- **Mirror High Light**: A high-light reflection from a simulated light into a smooth surface.

Blinn-Phong uses an empirical formula that approximates the lighting effect, and therefore is lighter in the calculation volume, unlike PBR mathematical calculations of lighting by physical pattern.

<span id="12-与pbr材质的区别"></span>

### 1.2 Distinction from PBR technical

| Contrast | BlinnPhong material | PBR material |
|---|---|---|
| Lighting Model | Experience | Physically based lighting model |
| Parameter Intuitiveness | It takes manual regulation of the ambulatory reflections and high light. | Metal / rougher parameters more intuitive |
| The truth. | Better. | It's closer to real. |
| Performance costs | Lower | Higher |
| Applied scene | Card vents, low-end devices, performance sensitive scenes | Written style, high quality rendering |

<span id="13-类继承关系"></span>

### 1.3 Type of succession

```
Material → BlinnPhongMaterial
```

Creates a matrinal in IDE and selects BlinnPhong Shader using `BlinnPhongMaterial`.

<span id="二反照率albedo"></span>

## II. Albedo

The albino-related property defines the wide reflective appearance of Brinvon matrinal.

<span id="21-反照率颜色albedocolor"></span>

### 2.1 albedo colours albedoColor

`albedoColor` Defines the inherent colour of the surface of the material, of the type `Color` (RGBA). It multiplies the diffuse map to determine the final transversal colour.

![](/zh/3.0/ide/materialeditor-2-1-1-3.gif)
(Figure 2-1)

<span id="22-反照率贴图albedotexture"></span>

### 2.2 albedo albedoTexture）

`albedoTexture` Property is used to set diffuse cap to provide colour details per pixel. The texture cap colour is multiplied by `albedoColor` to produce the final translucency colour effect.

![](/zh/3.0/ide/materialeditor-2-1-1-2-1.gif)
(Figures 2-2)

<span id="23-反照率强度albedointensity"></span>

### 2.3 Aerobic intensity albedoIntensity

`albedoIntensity` Brightness for control of albino, type `number`. The value can be enhanced or pressured to a dark reflection colour.

<span id="24-纹理平铺和偏移tilingoffset"></span>

### 2.4 Texture Tiled and Offset (tilingOffset)

`tilingOffset` Property controls the number of repetitions and deviations on the surface of the model, type `Vector4`:

| Dimensions | illustrate |
|---|---|
| X | Texture Repeating in U Directions |
| Y | Texture Repeats in V Direction (Tiling) |
| Z | Offset in U-direction |
| W | Texture Offset in V Direction (offfset) |

<span id="三高光specular"></span>

## iii. High Light (Specular)

High light control mirror reflections on the surface of the material are an important feature of the brinvon material.

<span id="31-高光颜色specularcolor"></span>

### 3.1 High light colours specularColor

`specularColor` Profile sets the color of the high-light reflection, type `Color`. The high-light colour determines the colour of the bright area that is created when the light hits the smooth surface.

![](/zh/3.0/ide/materialeditor-2-1-1-6.png)
(Figure 3-1)

<span id="32-高光贴图speculartexture"></span>

### 3.2 High Light cap (specularTexture)

`specularTexture` Property is used to set high light texture Map to control precisely the high light intensity and colour of different areas of the model.

<span id="33-高光强度光泽度shininess"></span>

### 3.3 High light intensity/shineness (shinness)

`shininess` Control of concentration of high light, ranged from 0 to 1:

| Value | illustrate |
|---|---|
| Approaching 0 | High-light range and blurry. The surface looks rough. |
| Approaching 1 | It's small and concentrated in high light. It looks smooth. |

![](/zh/3.0/ide/materialeditor-2-1-1-7-1.png)
(Figures 3-2)

<span id="四法线贴图normal-map"></span>

## IV. NORMAL MAP

<span id="41-法线贴图normaltexture"></span>

### 4.1  normal map （normalTexture）

`normalTexture` Property is used to set the nomal map. Nomal map simulates the contour details by modifying the surface line direction so that the low-face number model also produces a rich surface texture without increasing the actual geometry.

![](/zh/3.0/ide/materialeditor-2-1-1-8-1.png)
(Figure 4-1)

<span id="五透光性transmission"></span>

## V. Transmitterism

Bring von material supports spectrometer effects, which can be used to simulate half-perimetric properties of thin film material (e.g. leaves, paper, fabric, etc.).

<span id="51-开启透光enabletransmission"></span>

### 5.1 Opening of spectrometers (enableTransmission]

By Settings `enableTransmission` Yes. `true` To turn on the permeability.

<span id="52-透光属性"></span>

### 5.2 Photoperty

| Attributes | Type | illustrate |
|---|---|---|
| `transmissionRata` | number | Permeability, impact on echo and permeability |
| `transmissionColor` | Color | X-ray colour, simulate internal color absorption rates |
| `backDiffuse` | number | Translating impact range index |
| `backScale` | number | Translucent light intensity |
| `thinknessTexture` | BaseTexture | Thickness texture Map, thicker the X-ray |



<span id="六顶点色与渲染模式"></span>

## VI. Top colour and rendering mode

<span id="61-顶点色enablevertexcolor"></span>

### 6.1 vertex colour enableVertexColor

`enableVertexColor` Control whether top colours are supported by a cap color data that can be added to mesh after opening to the final rendering result.

<span id="62-渲染模式rendermode"></span>

### 6.2 Rendering mode renderMode

Bring von material supports the following mode of rendering:

| Render Mode | Constant | Value | illustrate |
|---|---|---|---|
| Opaque | `RENDERMODE_OPAQUE` | 0 | Default Opaque Rendering Mode with optimal performance |
| Transparency Crop | `RENDERMODE_CUTOUT` | 1 | Crop pixels based on Alpha threshold, suitable for leaves, fences, etc. |
| Transparent Mixed | `RENDERMODE_TRANSPARENT` | 2 | Semi-transparent rendering, support Alpha blending |

<span id="七属性汇总"></span>

## VII. Summary

Here's the thing. `BlinnPhongMaterial` _Other Organiser

| Attributes | Type | illustrate |
|---|---|---|
| `albedoColor` | Color | albino colour |
| `albedoTexture` | BaseTexture | Aerobics |
| `albedoIntensity` | number | Intensity of the albino |
| `normalTexture` | BaseTexture | normal map |
| `specularColor` | Color | High Light Colour |
| `specularTexture` | BaseTexture | High light |
| `shininess` | number | High light intensity (literity), range 0-1 |
| `tilingOffset` | Vector4 | Texture Tilt and Offset |
| `enableVertexColor` | boolean | Whether top colours are supported |
| `enableTransmission` | boolean | Whether or not to open the optic effect |
| `transmissionRata` | number | Spectrometer |
| `transmissionColor` | Color | Light colour |
| `backDiffuse` | number | Translating impact range index |
| `backScale` | number | Translucent light intensity |
| `thinknessTexture` | BaseTexture | Thickness |
| `renderMode` | number | Render Mode |

<span id="八代码示例"></span>

## Examples of codes

<span id="81-创建基础布林冯材质"></span>

### 8.1 Creation of Basic Brimvon Maturial

```typescript
// Create BlinnPhong material
let blinnPhongMat = new Laya.BlinnPhongMaterial();

// Set albino colour
blinnPhongMat.albedoColor = new Laya.Color(0.8, 0.6, 0.4, 1.0);

// Set high light colours and strength
blinnPhongMat.specularColor = new Laya.Color(1.0, 1.0, 1.0, 1.0);
blinnPhongMat.shininess = 0.5;

// Apply to Model
let meshRenderer = sprite3D.getComponent(Laya.MeshRenderer);
meshRenderer.sharedMaterial = blinnPhongMat;
```

<span id="82-加载贴图的布林冯材质"></span>

### 8.2 Bringfon matrinal load of texture map

```typescript
let mat = new Laya.BlinnPhongMaterial();

// Loading albino
Laya.loader.load("res/texture/diffuse.png").then((tex: Laya.Texture2D) => {
    mat.albedoTexture = tex;
});

// Loading
Laya.loader.load("res/texture/normal.png").then((tex: Laya.Texture2D) => {
    mat.normalTexture = tex;
});

// Load high light
Laya.loader.load("res/texture/specular.png").then((tex: Laya.Texture2D) => {
    mat.specularTexture = tex;
});

// Set Texture Tile (repeated twice)
mat.tilingOffset = new Laya.Vector4(2, 2, 0, 0);

meshRenderer.sharedMaterial = mat;
```

<span id="83-透光效果材质"></span>

### 8.3 Photometric effects

```typescript
let leafMat = new Laya.BlinnPhongMaterial();

// Load leaves
Laya.loader.load("res/texture/leaf.png").then((tex: Laya.Texture2D) => {
    leafMat.albedoTexture = tex;
});

// Turn on the light.
leafMat.enableTransmission = true;
leafMat.transmissionRata = 0.6;
leafMat.transmissionColor = new Laya.Color(0.2, 0.8, 0.1, 1.0);
leafMat.backScale = 1.0;

// Use Cutout mode to handle the edges of the leaves
leafMat.renderMode = Laya.BlinnPhongMaterial.RENDERMODE_CUTOUT;

meshRenderer.sharedMaterial = leafMat;
```

<span id="九注意事项"></span>

## Attention

1. **Performance advantages**: Brynfon material has a lower color calculation than PBR material and is recommended for priority use in low-end mobile devices or in scenarios where a large amount of material is required.

2. **Applied style**: Brimvon material is better suited to a game with a cavity and a simple style. For real style projects, it is recommended that PBR be used.

3. **High-ray data source**: High light intensity data from Bring von material may be obtained from the RGB channel`SPECULARSOURCE_SPECULARMAP` of high light texture map or Alpha channel of diffuse map`SPECULARSOURCE_DIFFUSEMAPALPHA`.

4. **Default MATERIAL Disable Changes**: `BlinnPhongMaterial.defaultMaterial` should not be modified for the default mental, developer used inside the engine.
