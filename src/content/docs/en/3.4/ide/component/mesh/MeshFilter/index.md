---
title: "Mesh Filters (MeshFilter)"
description: "MeshFilter (mesh filter) component to hold and manage references to mesh data. It inherits from Component class, on the same node MeshRenderer Component Use--MeshFilter I'm going to give you the data on mesh. MeshRenderer It's responsible for rendering the mesh into the scene."
slug: "ide/component/mesh/meshfilter"
---

<span id="一概述"></span>

## 1. Overview

MeshFilter (mesh filter) component to hold and manage references to mesh data. It inherits from Component class, on the same node MeshRenderer Component Use--MeshFilter I'm going to give you the data on mesh. MeshRenderer It's responsible for rendering the mesh into the scene.

Yes. IDE , and then click the & & & & _MeshFilter The panel effects of the component are shown in figure 1-1:

![1-1](/zh/3.2/ide/component-mesh-3-1.png)

(Figures 1-1)

<span id="二属性说明"></span>

## II. Property Note

<span id="21-sharedmesh共享网格"></span>

### 2.1 sharedMesh (shared mesh)

MeshFilter At the core, the core is... `sharedMesh`, Type `Mesh` It holds a reference to the mesh resource and determines what shape the node shows.

On the IDE panel, click on the arrow identifier next to the name of the Mesh implementation to extract the list from which you select the mesh resource you want to refer to.

> **Note**: When you change the mesh quoted in MeshFilter, the settings of the other components on the node will not automatically change. For example, MeshRenderer will not update the settings, which may result in the rendering result not being expected. If this happens, customize the settings of other components manually as necessary.

<span id="三代码示例"></span>

## Examples of codes

<span id="31-设置网格"></span>

### 3.1 Set mesh

```typescript
// Create 3D node
let sprite3D = new Laya.Sprite3D();
scene.addChild(sprite3D);

// Add MeshFilter
let meshFilter = sprite3D.addComponent(Laya.MeshFilter);

// Set built-in base
meshFilter.sharedMesh = Laya.PrimitiveMesh.createBox(1, 1, 1);       // Cube
meshFilter.sharedMesh = Laya.PrimitiveMesh.createSphere(0.5, 32, 32); // Sphere
meshFilter.sharedMesh = Laya.PrimitiveMesh.createCylinder(0.5, 2);    // Cylinder
meshFilter.sharedMesh = Laya.PrimitiveMesh.createCapsule(0.5, 2);     // Capsules
meshFilter.sharedMesh = Laya.PrimitiveMesh.createPlane(10, 10);       // Plane
```

<span id="32-获取和替换网格"></span>

### 3.2 Acquisition and replacement of mesh

```typescript
// Fetch the current mesh reference
let meshFilter = node.getComponent(Laya.MeshFilter);
let currentMesh = meshFilter.sharedMesh;

// Replace mesh by loading
Laya.Mesh.load("res/models/myModel.lm", Laya.Handler.create(this, (mesh: Laya.Mesh) => {
    meshFilter.sharedMesh = mesh;
}));
```

<span id="33-配合-meshrenderer-使用"></span>

### 3.3 Co-operation MeshRenderer Use

MeshFilter and MeshRenderer usually appear in pairs on the same node:

```typescript
let sprite3D = new Laya.Sprite3D();
scene.addChild(sprite3D);

// Add mesh filter and mesh rederer
let meshFilter = sprite3D.addComponent(Laya.MeshFilter);
let meshRenderer = sprite3D.addComponent(Laya.MeshRenderer);

// Set mesh data
meshFilter.sharedMesh = Laya.PrimitiveMesh.createBox(1, 1, 1);

// Set Rendering
meshRenderer.material = new Laya.BlinnPhongMaterial();
```

> Create base model for reference [3D basic display object](/3d/displayobject/)
