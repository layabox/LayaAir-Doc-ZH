---
title: "Mature Resources"
description: "A major resource used to describe the surface of an object in the game development. In the LayaAir engine, a visual feature, such as color, texture, lighting reaction, opacity, etc., is defined as a key factor in transforming a meth model from invisible to visible."
slug: "ide/assets/lmat"
---

> Author: Charley

A major resource used to describe the surface of an object in the game development. In the LayaAir engine, a visual feature, such as color, texture, lighting reaction, opacity, etc., is defined as a key factor in transforming a meth model from invisible to visible.

<span id="一材质资源概述"></span>

## I. Overview of resources

<span id="11-什么是材质资源"></span>

### 1.1 What is a material resource

The resource is a resource file in the LayaAir engine that is suffixed by `.lmat` and contains information about the Shader type, texture texture map references, colour parameters, rendering state. The resource is closely linked to the Shader - the parameter carrier for the Shader, which determines the mode of rendering the model.

Simply put, mesh (Mesh) determines the shape of the object, and material (Material) determines the appearance of the object. For example, the same sphere mesh, using metals and wood, has completely different visual effects.

<span id="12-layaair支持的材质类型"></span>

<span id="12-type-of-maturial-supported-by-layaair"></span>

### 1.2 Type of material supported by LayaAir

The LayaAir engine supports a variety of types of material, which can be classified by use as follows:

**3D model:**

| Type | Class Name | illustrate |
|---|---|---|
| [PBR Standard](/ide/assets/lmat/pbr/) | `PBRStandardMaterial` | Physically based rendering, simulation of the lighting effect of the real world |
| [Bringfon matrinal](/ide/assets/lmat/blinphong/) | `BlinnPhongMaterial` | Classic Blinn-Phong Lighting Model |
| [♪ From the light ♪](/ide/assets/lmat/unlit/) | `UnlitMaterial` | Free of light, displays texture colours |
| [glTF PBR material](/ide/assets/lmat/gltfpbr/) | `PBRMaterial` | PBR model following glTF standard for glTF/glb model |

**Special purpose:**

| Type | Class Name | illustrate |
|---|---|---|
| [Sky](/ide/assets/lmat/sky/) | `SkyBoxMaterial` / `SkyProceduralMaterial` / `SkyPanoramicMaterial` | Specialized for sky rendering |
| [Drag tail, matrinal](/ide/assets/lmat/trail/) | `TrailMaterial` | A matrinal effect for dragging tails |
| [Particle](/ide/assets/lmat/particleshuriken/) | `ShurikenParticleMaterial` | A matrinal for particle system |

**2D material ：**

| Type | Class Name | illustrate |
|---|---|---|
| [2D MATERIAL OVERALL](/ide/assets/lmat/2d/) | — | Overview of the 2D render system |
| [2D Basic Rendering API](/docs/en/3.4/api/BaseRenderNode2D.html) | `BaseRenderNode2D` | 2D basis node (inheritance from `Component`, not in itself the category), by `sharedMaterial` relationship link |

<span id="二材质资源的创建"></span>

## II. Creation of the resource

<span id="21-在ide中创建材质"></span>

<span id="21-create-a-matural-in-ide"></span>

### 2.1 Create a material in IDE

In LayaAir IDE, the following steps can be taken to create the material resource:

1. In Assets panel (Assets), right click on the target folder;
2. Selecting `Create` → `材质` in the popup menu;
3. The newly created database file will appear on the resource panel and will be named by default in `New Material`.

![](/zh/3.0/ide/materialeditor-1-1.gif)
(Figure 2-1)

After creation is completed, select the database file, the computer (Inspector) of the right side will show the profile interface of the database.

<span id="22-切换材质的shader类型"></span>

### 2.2 Toggle Shader Type for matrinal

The appearance of the matrinal effect is determined by the Shader used. In the Inspector, changes the type of matrinal type can be made by switching to Shader:

![](/zh/3.0/ide/materialeditor-2-1-1.gif)
(Figures 2-2)

IDE built-in Shader types include: BlinnPhong, PBR (Standard), PBR (glTF), Unlit, Sky Box, Sky Procedural, Sky Panormic, Trail, ShurikenParticle, etc.

<span id="三材质的通用属性"></span>

## III. Universal utility

All types of material inherit from the `Material` base class, so share some common property and rehearsing status settings.

<span id="31-渲染模式render-mode"></span>

### 3.1 Render Mode

Render mode controls opacity treatment. The mode of rendering different types of support varies slightly, and the usual mode of rendering includes:

| Render Mode | Value | illustrate |
|---|---|---|
| Opaque (untransparent) | 0 | Untransparent at all, no opacity calculations, top performance |
| Cutout (transparent crop) | 1 | Pixels are either completely visible or completely invisible. |
| Transparent | 2 | Supports translucency effects, blending with alpha values |
| Addive | 3 | Combining with color, often used in lighting, special effects, etc. |

<span id="32-渲染队列render-queue"></span>

### 3.2  render queue （Render Queue）

Render queue determines the order of drawings for the material. `Material` class provides three predefined render constants:

| render queue | Value | illustrate |
|---|---|---|
| `RENDERQUEUE_OPAQUE` | 2000 | Untransparent object render queue |
| `RENDERQUEUE_ALPHATEST` | 2450 | Alpha tests the object's render queue |
| `RENDERQUEUE_TRANSPARENT` | 3000 | The transparency of objects |

Render queue values are drawn first. Opaque objects can be drawn to remove blocked pixels from deep buffers, thereby increasing rendering performance.

<span id="33-深度和模板设置"></span>

### 3.3 Depth and template settings

Class `Material` also provides depth and template buffer-related settings:

| Attributes | Type | illustrate |
|---|---|---|
| `depthWrite` | boolean | Whether to write deep buffers |
| `depthTest` | number | Deep Test Method |
| `depthBias` | boolean | Whether depth offset is enabled |
| `stencilTest` | number | Template Test Method |
| `stencilWrite` | boolean | Whether to write to template buffers |
| `stencilRef` | number | Template reference value |
| `cull` | number | Face Cutting |
| `blend` | number | Mixed mode |

<span id="34-alpha测试"></span>

### 3.4 Alpha test

When using the Coutout mode, you can set Alpha Test Relevant:

- `alphaTest`: Whether to open Alpha test (boolan)
- `alphaTestValue`: Alpha test threshold (number) below which pixels will be discarded

<span id="四材质资源的使用"></span>

## IV. USE OF MATERIAL RESOURCES

<span id="41-通过代码创建和使用材质"></span>

### 4.1 Create and use through code

The following example shows how to create a material by code and apply it to a 3D model:

```typescript
// Create PBR Standard
let mat = new Laya.PBRStandardMaterial();

// Set albino colour
mat.albedoColor = new Laya.Color(1.0, 0.5, 0.5, 1.0);

// Set metal and smoothness
mat.metallic = 0.8;
mat.smoothness = 0.6;

// Load and Set texture
Laya.loader.load("res/texture/albedo.png").then((tex: Laya.Texture2D) => {
    mat.albedoTexture = tex;
});

// Apply matrinal to MeshRenderer compont
let meshRenderer = sprite3D.getComponent(Laya.MeshRenderer);
meshRenderer.sharedMaterial = mat;
```

<span id="42-加载lmat材质文件"></span>

### 4.2 Loading. lmat database files

You can also load directly the edited IDE resource `.lmat` material:

```typescript
// Loading. ltatmatic files
Laya.loader.load("res/materials/myMaterial.lmat").then((mat: Laya.Material) => {
    let meshRenderer = sprite3D.getComponent(Laya.MeshRenderer);
    meshRenderer.sharedMaterial = mat;
});
```

<span id="43-克隆材质"></span>

### 4.3 Cloning

If you need to create a variant based on an existing material, the `clone()` method can be used:

```typescript
// Cloning
let newMat = originalMat.clone();

// Modified cloned
newMat.albedoColor = new Laya.Color(0, 1, 0, 1);

// Apply to other models
otherMeshRenderer.sharedMaterial = newMat;
```

<span id="44-通过shader数据设置自定义属性"></span>

### 4.4 Custom setup through Shader data

`Material` Class provides a wealth of bottom APIs that can directly operate Shader data:

```typescript
// Set the float value
mat.setFloat("u_CustomFloat", 1.5);

// Set Colour Values
mat.setColor("u_CustomColor", new Laya.Color(1, 0, 0, 1));

// Set texture
mat.setTexture("u_CustomTexture", myTexture);

// Set Vector4
mat.setVector4("u_CustomVec4", new Laya.Vector4(1, 2, 3, 4));

// Add Shader macro definition
let define = Laya.Shader3D.getDefineByName("CUSTOM_DEFINE");
mat.addDefine(define);
```

<span id="五注意事项"></span>

## V. OBSERVATIONS

1. **Default MATERIAL Disable Changes**: For each type, there is a static `defaultMaterial` program, which defaults to use only for inside engines, and developer should not modify it, otherwise it may affect other objects that use default forms.

2. **The correspondence between the maternal and Shader**: Each type of material has a corresponding Shader, and the Shader type will change the range available to the matrix. Make sure that the Shader is matched to the target rendering effect.

3. **Performance measures**: Transparency (Transparent/Additive) is usually higher than opaque (Opaque) and should minimize the use of transparent (Material). The PBR calculation is more real, but also larger, and for scenarios where there is no need for high authenticity, either BlinnPhong or Unlit material.

4. **%1 shares with instantial**: When multiple models are used in the same model, modifying the model affects all models using it. If you need to adjust a model separately, clone the model before modifying it.
