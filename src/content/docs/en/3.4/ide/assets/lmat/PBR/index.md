---
title: "Physical Rendering (PBR)"
description: "PBR (Physically Based Rendering, based on physical rendering) The most commonly used high-quality type of material engine in LayaAir. By simulating the physical lighting patterns of nature, the 3D model presents a more realistic quality that allows for the precise restoration of the physical features of various materials such as metals, wood, plastics, leather, etc."
slug: "ide/assets/lmat/pbr"
---

> Author: Charley

PBR (Physically Based Rendering, based on physical rendering) The most commonly used high-quality type of material engine in LayaAir. By simulating the physical lighting patterns of nature, the 3D model presents a more realistic quality that allows for the precise restoration of the physical features of various materials such as metals, wood, plastics, leather, etc.

<span id="一pbr材质概述"></span>

## I. PBR Overview

<span id="11-什么是pbr"></span>

### 1.1 What is PBR?

PBR is a coloured model based on physical patterns whose core idea is to describe the interaction of light with the surface of the matricial surface in a physically reasonable way. The advantages of the PBR material over the traditional lighting model (e.g. Blinn-Phong) are:

- **Physical correctness**: Following the laws of energy maintenance, the lighting effect is more real;
- **Intuitive parameters**: use visual parameters such as metalness, roughness, etc. to describe matrinal, artist interferences more easily;
- **Environmental coherence**: A natural has a reasonable effect in different lighting environments.

<span id="12-pbr材质类的继承关系"></span>

### 1.2 PBR inheritance

In the LayaAir engine, the PBR inherited the following types of relationships:

```
Material → PBRMaterial → PBRStandardMaterial
```

- `PBRMaterial`: PBR matrix, which includes the generic product of PBR matrix (reflexivity, legal line, masking, spontaneous light, etc.);
- `PBRStandardMaterial`: PBR Standard Matural, adding metal-scale workflow-related properties to `PBRMaterial`.

When creating a system in IDE and selecting a PBR (Standard) Shader, it is `PBRStandardMaterial`.

<span id="二反照率albedo"></span>

## II. Albedo

The albino describes the basic colour of the surface of the material, i.e. the color of the object itself (not including lighting information).

<span id="21-反照率颜色albedocolor"></span>

### 2.1 albedo colours albedoColor

The albedo colour defines the inherent colour of the surface of the material, an RGBA value.

![](/zh/3.0/ide/materialeditor-2-1-3-1-1.png)
(Figure 2-1)

<span id="22-反照率贴图albedotexture"></span>

### 2.2 albedo albedoTexture）

The albedo rate top is used to provide colour information on a pixel-by-pixel basis, which allows the surface of the mathematical to be enriched in detail.

![](/zh/3.0/ide/materialeditor-2-1-3-1-2.png)
(Figures 2-2)

<span id="23-纹理平铺和偏移tilingoffset"></span>

### 2.3 Texture Tiled and Offset (tilingOffset)

Controls the number of repetitions and deviations on the surface of the model. Type `Vector4`, where:
- X, Y fraction: number of repetitions in U, V direction (Tiling)
- Z, W fraction: offset in U, V direction (offfset)

<span id="三金属度与光滑度"></span>

## III. Metality and smoothness

Metality and smoothness are the core parameters of PBR matrix, which together determine the way in which the light is reflected.

<span id="31-金属度metallic"></span>

### 3.1 Metal length (metallic)

Metallic describes how closely the object’s surface resembles metal. Its range is 0 to 1:

| Value | illustrate |
|---|---|
| 0 | Non-metal (insulated body), such as wood, plastic, leather, etc. |
| 1 | Pure metals, such as gold, silver, iron, etc. |
| 0~1 | Transition values used to simulate metals with oxide or coatings |

![](/zh/3.0/ide/materialeditor-2-1-3-3-1.gif)
(Figure 3-1)

<span id="32-光滑度smoothness"></span>

### 3.2 Smoothness (smoothness)

Smoothness describes the smoothness of the surface of the object. The range of values is 0 to 1:

| Value | illustrate |
|---|---|
| 0 | It's rough. It's a lot of reflection. It's like a stone that's not grinded. |
| 1 | It's completely smooth. The mirror reflects the main thing. It's like a mirror. |

![](/zh/3.0/ide/materialeditor-2-1-3-4-1.webp)
(Figures 3-2)

> N.B. In some PBR workflows, "Roughness" is used instead of smoothness, which is complementary: `粗糙度 = 1 - 光滑度`.

<span id="33-金属光滑度贴图metallicglosstexture"></span>

### 3.3 Metal smoothness map (metallicGlossTexture)

Metal smoothness cap allows both metalness and smoothness information to be provided in a texture to achieve accurate control per pixel.

<span id="34-光滑度数据源smoothnesssource"></span>

### 3.4 Glossy data source smoothnessSource

`smoothnessSource` Source of control smoothness data, type `PBRMetallicSmoothnessSource`：

| Value | illustrate |
|---|---|
| 0 | Read from the Alpha channel with metal smoothness cap |
| 1 | Read from alpha channel with albino rate |

<span id="四法线贴图normal-map"></span>

## IV. NORMAL MAP

<span id="41-法线贴图normaltexture"></span>

### 4.1  normal map （normalTexture）

Noormal map simulates the details by modifying the surface line direction without increasing the actual geometry. It allows low-faced models to produce a rich surface detail.

![](/zh/3.0/ide/materialeditor-2-1-3-7-1.png)
(Figure 4-1)

<span id="42-法线贴图缩放系数normaltexturescale"></span>

### 4.2 NORMAL MAP SCale COLOR (normalTextureScale)

Controls the strength of the impact of the nominal Map. The greater the value, the more pronounced the contour effect; the 0-hour value is not effective.

<span id="五遮蔽贴图occlusion-map"></span>

## V. Shelter Map (Office Map)

<span id="51-遮蔽贴图occlusiontexture"></span>

### 5.1 Cover texture map (occlusionTexture)

Covering the texture Map (also known as AO texture map, Ambient Occlusion) is used to simulate the cover effects of environmental light in places such as cracks, corners, etc., making these areas look darker and more stereo and real.
![](/zh/3.4/ide/assets-lmat-pbr-5-1.png)
(Figure 5-1)

<span id="52-遮蔽贴图强度occlusiontexturestrength"></span>

### 5.2 Cover texture Map Intensity (occlusionTextureStrength)

Controls the strength of the masking effect, with values ranging from 0 to 1. The value 1 is the strongest and the value 0 is the no masked effect.

<span id="六自发光emission"></span>

## VI. SEXUAL EVALUATION

The spontaneous light results make it look like it's growing itself, often for the LED screens, neon lamps, magma, etc. The spontaneous light does not light the surrounding objects.

<span id="61-开启自发光enableemission"></span>

### 6.1 Activation of spontaneous light enableEmission

By Settings `enableEmission` Yes. `true` To turn on the spontaneous light.

<span id="62-自发光颜色emissioncolor"></span>

### 6.2 spontaneous light colours emissionColor

Sets the color for spontaneous light.

<span id="63-自发光贴图emissiontexture"></span>

### 6.3 spontaneous light cap (emissionTexture)

The spontaneous light top cap controls the light effects and colours of the different areas of the model.

<span id="64-自发光强度emissionintensity"></span>

### 6.4 Self-received light intensity emissionIntensity

Controls the intensity of spontaneous light.

<span id="七各向异性anisotropy"></span>

## VII. All-or-others (Anisotropy)

Each heterogeneous reflection is used to simulate a matrinal, which has different reflective properties in a particular direction, such as a lysermetal, silk, CD-ROM etc.

<span id="71-开启各向异性anisotropyenable"></span>

### 7.1 Commencement of a heterogeneity anisotropyEnable

Settings `anisotropyEnable` Yes. `true` Enables all directions of heterosexual function.

<span id="72-各向异性属性"></span>

### 7.2 Diverse heterogeneity

| Attributes | Type | illustrate |
|---|---|---|
| `anisotropy` | number | The intensity of the heterogeneity. |
| `anisotropyRotation` | number | An angle of rotation of the opposites in line-of-line space |
| `anisotropyTexture` | Texture2D | Intensity of the opposite sex by direction |


![](/zh/3.4/ide/assets-lmat-pbr-7-1.png)
(Figure 7-1)

<span id="八清漆层clear-coat"></span>

## Clear Coat

The varnish layer is used to simulate the presence of transparent coatings such as car paints, paints, packaging films, etc.

<span id="81-开启清漆层clearcoatenable"></span>

### 8.1 varnish level activated clearCoatEnable

Sets `clearCoatEnable` to open varnish layers for `true`.

<span id="82-清漆层属性"></span>

### 8.2 Purification layer

| Attributes | Type | illustrate |
|---|---|---|
| `clearCoat` | number | Perimeter strength of the paint |
| `clearCoatRoughness` | number | Pure layer roughness |
| `clearCoatTexture` | BaseTexture | Queue layer strength |
| `clearCoatRoughnessTexture` | BaseTexture | varnish layer roughness |
| `clearCoatNormalTexture` | BaseTexture | Queued layers |

<span id="九细节贴图与视差贴图"></span>

## IX. Details message Map

<span id="91-细节贴图"></span>

### 9.1 Details

Details texture map to add more surface details to the surface of the satellite at close range observations:

| Attributes | Type | illustrate |
|---|---|---|
| `detailAlbedoTexture` | BaseTexture | Details albedo |
| `detailNormalTexture` | BaseTexture | Details |
| `detailNormalScale` | number | Details scale coefficient |
| `detailTilingOffset` | Vector4 | Tilt & Offset for Details |

<span id="92-视差贴图"></span>

### 9.2 Vision map

View difference texture map simulates a deeper effect by deflecting texture coordinates:

| Attributes | Type | illustrate |
|---|---|---|
| `parallaxTexture` | BaseTexture | View |
| `parallaxTextureScale` | number | View difference cap model |

<span id="十渲染模式"></span>

## Rendering mode

The following renderable mode is supported by PBR technical, using `renderMode` property settings:

| Render Mode | Value | illustrate |
|---|---|---|
| Opaque | 0 | Opaque rendering, default mode, optimal performance |
| Cutout | 1 | Alpha crop, determining whether pixels are visible based on Alpha threshold |
| Fade | 2 | Transparency mix, often used in games |
| Transparent | 3 | Transparency mix. Physically sound transparency. |

<span id="101-渲染质量renderquality"></span>

### 10.1 Rendering Quality renderQuality

PBR material also provides a rendering quality setting (`PBRRenderQuality` enumerators) that can be switched between high quality and low quality to accommodate the performance needs of different platforms.

<span id="十一其他属性"></span>

## XI. OTHER PROPERTY

| Attributes | Type | illustrate |
|---|---|---|
| `enableVertexColor` | boolean | Whether to support the vertex color, superimposed mesh color after opening |

<span id="十二代码示例"></span>

## XII. Example of codes

<span id="121-创建pbr标准材质"></span>

### 12.1 Create PBR Standard

```typescript
// Create PBR Standard
let pbrMat = new Laya.PBRStandardMaterial();

// Set albino
pbrMat.albedoColor = new Laya.Color(0.8, 0.2, 0.2, 1.0);

// Set metal and smoothness
pbrMat.metallic = 0.9;
pbrMat.smoothness = 0.7;

// Loading albino
Laya.loader.load("res/texture/albedo.png").then((tex: Laya.Texture2D) => {
    pbrMat.albedoTexture = tex;
});

// Loading
Laya.loader.load("res/texture/normal.png").then((tex: Laya.Texture2D) => {
    pbrMat.normalTexture = tex;
    pbrMat.normalTextureScale = 1.0;
});

// Set Rendering Mode to Opaque
pbrMat.renderMode = Laya.PBRRenderMode.Opaque;

// Apply to Model
let meshRenderer = sprite3D.getComponent(Laya.MeshRenderer);
meshRenderer.sharedMaterial = pbrMat;
```

<span id="122-创建自发光pbr材质"></span>

### 12.2 Create spontaneous PBR light

```typescript
let emissiveMat = new Laya.PBRStandardMaterial();
emissiveMat.albedoColor = new Laya.Color(0.1, 0.1, 0.1, 1.0);
emissiveMat.metallic = 0.0;
emissiveMat.smoothness = 0.5;

// Turn on the spontaneous light.
emissiveMat.enableEmission = true;
emissiveMat.emissionColor = new Laya.Color(0, 1, 0.5, 1);
emissiveMat.emissionIntensity = 2.0;

meshRenderer.sharedMaterial = emissiveMat;
```

<span id="123-创建各向异性pbr材质"></span>

### 12.3 Creation of a heterogeneous PBR material

```typescript
let anisotropicMat = new Laya.PBRStandardMaterial();
anisotropicMat.albedoColor = new Laya.Color(0.8, 0.8, 0.8, 1.0);
anisotropicMat.metallic = 1.0;
anisotropicMat.smoothness = 0.8;

// Turn on the opposite sex.
anisotropicMat.anisotropyEnable = true;
anisotropicMat.anisotropy = 0.8;
anisotropicMat.anisotropyRotation = 0.0;

meshRenderer.sharedMaterial = anisotropicMat;
```
