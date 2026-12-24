---
title: "Physics-based rendering (glTF)"
description: "Physically-reproductive (glTF) is the type of PBR engine that follows the glTF standard in the LayaAir engine, corresponding to the engine class PBRMaterial. It shares most of the PBR process with the PBR standard (PBRStandardMaterial, but it differs in workflow and use.glTF PBR matrix is used primarily for automatic association with the glTF/glb format model."
slug: "ide/assets/lmat/gltfpbr"
---

> Author: Charley

Physically-reproductive (glTF) is the type of PBR motor that follows the glTF standard in the LayaAir engine, corresponding to the engine class `PBRMaterial`. It shares most of the PBR process (`PBRStandardMaterial`) with the PBR standard, but it varies in workflow and use.glTF PBR matrix is used mainly for automatic association with the glTF/glb format model and can also be created manually in IDE.

<span id="一gltf-pbr材质概述"></span>

## I. glTF PBR Overview

<span id="11-什么是gltf"></span>

### 1.1 What's glTF?

glTF（GL Transmission Form is a 3D asset transfer format standard developed by the Khronos Group, known as "JPEG in 3D". The glTF format supports efficient transfer and loading of data such as mesh, mathematical, texture, animation, bone.

The glTF standard defines a physical-based model (PBR Metallic-Roughness), i.e. metal scale - rough working flow. The Haya Air engine class `PBRMaterial` is the fulfilment of this standard.

<span id="12-与pbr标准材质的关系"></span>

### 1.2 Relationship to PBR Standard

In the LayaAir engine, the PBR inherited the following types of relationships:

```
Material → PBRMaterial → PBRStandardMaterial
```

- `PBRMaterial`: PBR base class, which includes all generic PBR profile (reflexivity, legion, masking, spontaneous light, directional heterogeneity, varnishes, etc.). **PBR(glTF)** Shader；
- `PBRStandardMaterial`_: succession from `PBRMaterial`, with additional metalness (metallic) and smoothness data sources (smoothnessSource) etc. corresponds to IDE **PBR(Standard)** Shader。

<span id="13-两者的主要区别"></span>

### 1.3 Main differences between the two

| Contrast | PBR(glTF) / PBRMaterial | PBR(Standard) / PBRStandardMaterial |
|---|---|---|
| metal degree | Harmonized settings through the base categories | Provide independence `metallic` independence |
| Metal smoothness | No independence | Provision `metallicGlossTexture` |
| Glossy Data Source | None | Provision `smoothnessSource` Selection |
| Typical uses | glTF/glb model import | Create PBR manual in IDE |
| glTF Standard Compatibility | Completely compatible | Expand on glTF |

<span id="14-适用场景"></span>

### 1.4 Applicable scenes

- **Import glTF/glb models**: When a glTF or glb format model is imported into IDE, the model embedded in the model is automatically used `PBRMaterial`;
- **Cross platform/cross-engine asset sharing**: glTF is a common 3D format standard, which can be maintained with other software (e.g., Blender, 3ds Max glTF Exporter, etc.);
- **Standard PBR workflow**: Metals following the Khronos standard - rough working flow.

<span id="二反照率albedo"></span>

## II. Albedo

<span id="21-反照率颜色albedocolor"></span>

### 2.1 albedo colours albedoColor

`albedoColor` Property defines the base color of the surface of the material, with type `Color`. corresponds to the glTF standard `baseColorFactor`。

![](/zh/3.0/ide/materialeditor-2-1-3-2-1.png)
(Figure 2-1)

<span id="22-反照率贴图albedotexture"></span>

### 2.2 albedo albedoTexture）

`albedoTexture` Profile is used to set the base color texture map for `baseColorTexture` in the glTF standard. The texture map colours are multiplied by `albedoColor` to determine the final base colours.

<span id="23-纹理平铺和偏移tilingoffset"></span>

### 2.3 Texture Tiled and Offset (tilingOffset)

`tilingOffset` Control of reproduction and deviation on model surfaces, type `Vector4` (X/Y is the number of repetitions and Z/W is the amount of deviation).

<span id="三光滑度smoothness"></span>

## iii. Smoothness

<span id="31-光滑度smoothness"></span>

### 3.1 Smoothness

`smoothness` Profile describes the smoothness of the surface, with a range of 0 to 1. The smoother the surface, the smoother the surface, the stronger the mirror.

> Note: The glTF standard uses the "roughness" concept, in which `粗糙度 = 1 - 光滑度`. The LayaAir engine uses a smoothness for parameter setting.

<span id="32-光滑度贴图缩放smoothnesstexturescale"></span>

### 3.2 Smoothness capscape (smoothnessTextureScale)

`smoothnessTextureScale` Property is used for smoothness values in scale texture map.

<span id="四法线贴图normal-map"></span>

## IV. NORMAL MAP

<span id="41-法线贴图normaltexture"></span>

### 4.1  normal map （normalTexture）

`normalTexture` Property set the normal map for simulation of surface tumble details.

<span id="42-法线贴图缩放系数normaltexturescale"></span>

### 4.2 NORMAL MAP SCale COLOR (normalTextureScale)

`normalTextureScale` Practice controls the intensity of the effect of the nominal map. The greater the value, the more pronounced the contour effect.

<span id="五遮蔽贴图occlusion-map"></span>

## V. Shelter Map (Office Map)

<span id="51-遮蔽贴图occlusiontexture"></span>

### 5.1 Cover texture map (occlusionTexture)

`occlusionTexture` Set Environment Light Hide Texture Map (AO) corresponds to the glTF standard `occlusionTexture`。

<span id="52-遮蔽贴图强度occlusiontexturestrength"></span>

### 5.2 Cover texture Map Intensity (occlusionTextureStrength)

`occlusionTextureStrength` Control control of the strength of the masking effect with values ranging from 0 to 1.

<span id="六自发光emission"></span>

## VI. SEXUAL EVALUATION

<span id="61-开启自发光enableemission"></span>

### 6.1 Activation of spontaneous light enableEmission

Sets `enableEmission` to open spontaneous light for `true`. Corresponds to `emissiveFactor` and `emissiveTexture` in the glTF standard.

<span id="62-自发光属性"></span>

### 6.2 Self-release

| Attributes | Type | illustrate |
|---|---|---|
| `emissionColor` | Color | Self-illuminating color |
| `emissionTexture` | BaseTexture | Splash |
| `emissionIntensity` | number | Sense intensity |

<span id="七各向异性anisotropy"></span>

## VII. All-or-others (Anisotropy)

<span id="71-开启各向异性anisotropyenable"></span>

### 7.1 Commencement of a heterogeneity anisotropyEnable

Sets `anisotropyEnable` to `true` to open a transient reflection.

<span id="72-各向异性属性"></span>

### 7.2 Diverse heterogeneity

| Attributes | Type | illustrate |
|---|---|---|
| `anisotropy` | number | The intensity of the heterogeneity. |
| `anisotropyRotation` | number | An angle of rotation of the opposites in line-of-line space |
| `anisotropyTexture` | Texture2D | Intensity of the opposite sex by direction |

<span id="八清漆层clear-coat"></span>

## Clear Coat

<span id="81-开启清漆层clearcoatenable"></span>

### 8.1 varnish level activated clearCoatEnable

Settings `clearCoatEnable` Yes. `true` Turn on the varnish layer effect. Corresponds to glTF. `KHR_materials_clearcoat` Extension.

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

| Attributes | Type | illustrate |
|---|---|---|
| `detailAlbedoTexture` | BaseTexture | Details albedo |
| `detailNormalTexture` | BaseTexture | Details |
| `detailNormalScale` | number | Details scale coefficient |
| `detailTilingOffset` | Vector4 | Tilt & Offset for Details |

<span id="92-视差贴图"></span>

### 9.2 Vision map

| Attributes | Type | illustrate |
|---|---|---|
| `parallaxTexture` | BaseTexture | View |
| `parallaxTextureScale` | number | View difference cap model |

<span id="十渲染模式与渲染质量"></span>

## X. Rendering Mode and Rendering Mass

<span id="101-渲染模式rendermode"></span>

### 10.1 Rendering mode renderMode

| Render Mode | Value | illustrate |
|---|---|---|
| Opaque | 0 | Opaque renderings |
| Cutout | 1 | Alpha Crop |
| Fade | 2 | Transparency mix, often used in games |
| Transparent | 3 | Transparency mix. Physically sound transparency. |

<span id="102-渲染质量renderquality"></span>

### 10.2 Rendering Quality renderQuality

`renderQuality` Property to set PBR render quality, type `PBRRenderQuality` Embraces that can be switched between high-quality (igh) and low-quality to accommodate the performance needs of different platforms. `PBRRenderQuality.High`。

<span id="十一代码示例"></span>

## XI. Example of codes

<span id="111-加载gltf模型材质自动创建"></span>

### 11.1 Loading of glTF models (mature created automatically)

`PBRMaterial` is an abstract base class that cannot be directly instantial. In practice, engines automatically create `PBRMaterial` examples and relate to models by importing glTF/glb models:

```typescript
// Loading glTF/glb models, automatically using PBRMaterial
Laya.loader.load("res/model/scene.gltf").then((res: any) => {
    let modelNode = res.create();
    scene3D.addChild(modelNode);
});
```

<span id="112-手动创建pbr材质"></span>

### 11.2 Manually Create PBR Major

If you need to create PBR manual manually in the code, use its subcategory `PBRStandardMaterial`. `PBRStandardMaterial` inherits all of the `PBRMaterial` property, while expanding metal levels, etc.

```typescript
// PBRMaterial is an abstract class, created manually using a subcategory PBRRStandardMetterial
let pbrMat = new Laya.PBRStandardMaterial();

// Set Basic Colours
pbrMat.albedoColor = new Laya.Color(0.9, 0.9, 0.9, 1.0);

// Set Glossy (property from PBRMater)
pbrMat.smoothness = 0.6;

// Load texture
Laya.loader.load("res/texture/baseColor.png").then((tex: Laya.Texture2D) => {
    pbrMat.albedoTexture = tex;
});

// Apply to Model
let meshRenderer = sprite3D.getComponent(Laya.MeshRenderer);
meshRenderer.sharedMaterial = pbrMat;
```

<span id="十二注意事项"></span>

## XII. CONCERN

1. **Automatic use of import models**: When the glTF/glb model is imported through IDE, the mathematical will automatically use the glTF PBR type, and the developer will not normally need a manual switch.

2. **Exchangeable with standard PBR**: glTF PBR Major and standard PBR Standard share most of the production. If you need to use an extension such as metal length, you can switch Shader to PBR (Standard) in IDE.

3. **glTF Extension Support**: The LayaAir engine supports a variety of material extensions of glTF (KHR_materials_clearcoat, KHR_materials_anisotopy, etc.), which automatically interprets the extensions when importing models.

4. **Default Render Mass**：`renderQuality` Defaults to a high-quality mode. On a low-end platform such as a mobile device, the rendering quality can be reduced to enhance performance.
