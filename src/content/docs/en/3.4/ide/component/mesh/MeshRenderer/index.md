---
title: "mesh  renderer （MeshRenderer）"
description: "MeshRenderer (mesh reserver) component to render 3D mesh models. It inherits from the BaseRender component class, in conjunction with MeshFilter component on the same node - MeshFilter provides mesh data, MeshRenderer is responsible for rendering them into the scene."
slug: "ide/component/mesh/meshrenderer"
---

<span id="一概述"></span>

## 1. Overview

MeshRenderer (mesh reserver) component to render 3D mesh models. It inherits from the BaseRender component class, in conjunction with MeshFilter component on the same node - MeshFilter provides mesh data, MeshRenderer is responsible for rendering them into the scene.

In the component panel of IDE, add MeshRenderer after the component, as shown in Figure 1-1:

![1-1](/zh/3.2/ide/component-mesh-2-1.png)

(Figures 1-1)

> The sub-category MeshRenderer SkinnedMeshRenderer (mash rederer) is used to render the mesh with skelletal animation, and this document does not expand.

<span id="二属性说明"></span>

## II. Property Note

<span id="21-阴影相关"></span>

### 2.1 shadow related

**receiveShadow (received shadow)**

Specifies whether the Renderer receives a shadow from another object. Type `boolean`, defaulting is `false`.

**castShadow (fleching shadow)**

Specifies whether to project a shadow when the appropriate light source hits the renderer. Type `boolean`, default is `false`.

> The shadow function needs to be matched to the shadow shadow support light command (e. g. directlight) to be effective, as detailed in [Lights with Shack](/ide/component/3dlight/shadow/).

<span id="22-光照贴图"></span>

### 2.2  lightmap

**lightmapIndex (lightmap index)**

Lightmap's index number, type `number`. When the lightmap is baked, the value specifies which lightmap is used by the current REDERer.

**lightmapScaleOffset (lightmap scale offset)**

The lightmap scale and offset values are of `Vector4` type. The map is used to control lightmap on the surface of the mesh.

<span id="23-材质"></span>

### 2.3  material

**Materials (material list)**

The list of maternal values for REDERER. A MeshRenderer can hold several different forms of mesh (SubMesh) for each mesh.

<span id="material-与-sharedmaterial-的区别"></span>

#### The difference between the material and sharedMaterial

> **material**

When citation changes `material` Photo by Flickr user pic.twitter. LayaAir Will return to the next first**After instantia**Copy that.

Each MeshRenderer component has a Materials array that determines how many Material components can be placed on the object, defaulting to 1. When there are more than one Material, the order of the Material component can be adjusted manually. Here 's the "Material after the first instantial" refers to the first array of the object.

Each reference `material` compliance generates a new Material example in memory, but does not change the original property settings for the material resource in project.

> **sharedMaterial**

When modifying `sharedMaterial`, all objects using the machine will be affected and the modified settings will be saved in the project.

For example, cube01 and cube02 share the matial redMat, and the corresponding property on cube02 will also be synchronized when modified by `sharedMaterial`.

> **Use of recommendations**

- Use `material`: Each call will generate a new Material example to memory that is suitable for a separate picture.
- Use `sharedMaterial`: direct modification on original material, without creating new examples that are suitable for determining that the scene is only used by an object or requires bulk modification
- **Recommended practices**: For objects (e.g., the main actor) that frequently modify, a copy of the instantia may be obtained once through `material` and then modified using `sharedMaterial` to avoid creating new examples. ]

<span id="24-渲染控制"></span>

### 2.4 Render control

**Eenabled (open rendering)**

Whether to enable a renderer, type `boolean`. When set to `false`, the renderer will not render anything.

**lightProbe (lighting probe)**

Lighting probe mode. When a lighting probe (Volume GI) is placed in the scene, it is possible to control whether or not the renderer accepts the lighting probe indirectly.

<span id="25-其他属性"></span>

### 2.5 OTHER PROPERty

**Bounds (seller box)**

Renderer 's wrapping box, type `Bounds`, read-only paper. For cones and collision detection, etc.

**sortingFudge (sort orthopaedic)**

Sorts the corrective value, type `number`. The smaller the value, the more renderer the order.

**visibalMin / visibalMax (visible range)**

The range based on distance is all types of `number`. Only the camera is rendered more than `visibalMin` and less than `visibalMax`, and beyond this range is cut off.

**reflectionMode (reflective mode)**

Reflect mode, type `ReflectionProbeMode`. Sets the reflection probe mode used by REDERER.

<span id="三morph-target变形目标"></span>

## III. Morph Target (deformation target)

MeshRenderer Support Morph Target (deformation target / hybrid deformation) functions, often used in scenes such as facial emoticons.

By `setMorphChannelWeight` method, you can set the weight of the specified channel:

```typescript
// Fetch MeshRenderer
let meshRenderer = node.getComponent(Laya.MeshRenderer);

// Set the weight of the morph target channel (0.0 ~ 1.0)
meshRenderer.setMorphChannelWeight("smile", 0.8);
meshRenderer.setMorphChannelWeight("blink", 1.0);
```

<span id="四代码示例"></span>

## Examples of codes

<span id="41-基本使用"></span>

### 4.1 Basic use

```typescript
// Create 3D node
let sprite3D = new Laya.Sprite3D();
scene.addChild(sprite3D);

// Add MeshFilter and MeshRenderer component
let meshFilter = sprite3D.addComponent(Laya.MeshFilter);
let meshRenderer = sprite3D.addComponent(Laya.MeshRenderer);

// Set mesh (for example, Box mesh)
meshFilter.sharedMesh = Laya.PrimitiveMesh.createBox(1, 1, 1);

// Settings
meshRenderer.material = new Laya.BlinnPhongMaterial();
```

<span id="42-阴影设置"></span>

### 4.2 shadow settings

```typescript
let meshRenderer = node.getComponent(Laya.MeshRenderer);

// Turn on the projectors.
meshRenderer.castShadow = true;

// Turn on the receipt.
meshRenderer.receiveShadow = true;
```

<span id="43-材质操作"></span>

### 4.3 MATERIAL OPERATIONS

```typescript
let meshRenderer = node.getComponent(Laya.MeshRenderer);

// Get instantia mater (a copy will be created)
let mat = meshRenderer.material;

// Retrieve shared polymal (direct reference to original)
let sharedMat = meshRenderer.sharedMaterial;

// Get All Material
let allMats = meshRenderer.sharedMaterials;
```

> Create base model for reference [3D basic display object](/3d/displayobject/)
