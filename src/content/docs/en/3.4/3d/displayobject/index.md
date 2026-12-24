---
title: "3D basic display object"
description: "3D Basic Display Object, a very important support tool in 3D Development Environment, is the basis on which development can be learned and used in 3D scenes, often for beginners, by creating and operating 3D Basic Display Object, which allows quick understanding of 3D Basic Knowledge, familiarization with 3D Development Environment, and, in the absence of other model resources, rapid conceptualization, setting up of scenes, adding different components, and rapid familiarity with code development..."
slug: "3d/displayobject"
---

<span id="一概述"></span>

## 1. Overview

3D basic display objects are very important auxiliary tools in the 3D development environment. They are the foundation that can help developers learn and use them in 3D scenes. Often for beginners, by creating and operating 3D basic display objects, they can quickly Understand the basic knowledge of 3D and be familiar with the 3D development environment. At the same time, when there are no other model resources, you can quickly establish concepts, build scenes, add different components, and quickly become familiar with code development. For skilled developers, through 3D basic display objects, they can easily simulate and implement some development needs, or use them to display some development logic, which can greatly improve work efficiency.

Currently, the types of 3D basic display objects that can be created in LayaAir IDE are:

- **Cube (Cube)**
- **Sphere**
- **Cylinder (cylinder)**
- **Capsule**
- **Cone**
- **Plane**

<img src="/zh/3.0/3d/displayobject-1-1.png" alt="img" style="zoom: 33%;" /> 

(Figures 1-1)

As shown in Figure 1-1, let’s take a look at how to create and use these 3D basic objects in the IDE and code.



<span id="二ide中创建与使用"></span>

## 2. Creation and use in IDE

For junior developers, learning to simply create and use 3D basic objects in the IDE is a very important step!



<span id="21-创建对象"></span>

### 2.1 Create objects

In a 3D scenario of `Hierarchy` panel, any node, or blank position, can create 3D display objects by right-click, as shown in figure 2-1.

<img src="/zh/3.0/3d/displayobject-2-1.gif" style="zoom: 43%;" /> 

(Animation 2-1)



The creation of these six basic objects will not be demonstrated one by one. We can choose to create them through the menu as shown in Figure 2-2.

<img src="/zh/3.0/3d/displayobject-2-2.png" alt="2-2" style="zoom: 50%;" />

(Figures 2-2)



<span id="22-基础变换使用"></span>

### 2.2 Basic transformation usage

Movement, rotation, and scaling are the most basic transformation operations for 3D objects, as shown in animation 2-3.

<img src="/zh/3.0/3d/displayobject-2-3.gif" alt="2-3" style="zoom:50%;" />

(Animation 2-3)



<span id="23-属性设置"></span>

### 2.3 Property settings

Each 3D base object has `MeshRenderer` component, creating the shadow effect by setting the plane for the receiving shadow `Receive Shadow` and setting the cube for generating the shadow `Cast Shadow `, as shown in figure 2-4.

<img src="/zh/3.0/3d/displayobject-2-4.gif" alt="2-4" style="zoom:50%;" />

(Animation 2-4)

> Shadow also needs to make sure that Shadow Mode of Fire Action Light is not None, in addition to MeshRenderer, which sets the 3D base object.



<span id="24-添加组件"></span>

### 2.4 Add components

Each 3D basic object can add components to achieve advanced functions. By adding the 3D physical component Rigidbody3D to the cube, checking the gravity attribute, and finally adding a collision box, the effect of simulating free fall can be achieved, as shown in animation 2-5. Show,

<img src="/zh/3.0/3d/displayobject-2-5.gif" alt="2-5" style="zoom:50%;" />

(Animation 2-5)

You can see the effect of the cube falling when running.

<img src="/zh/3.0/3d/displayobject-2-6.gif" alt="2-6" style="zoom:50%;" />

(Animation 2-6) 

> Run physics needs to tick the corresponding Engineering Modeles in Project Settings panel.



<span id="25-添加材质和纹理"></span>

### 2.5 Add materials and textures

Each 3D base object can be created `Material`, and `MeshRenderer` Specifies the newly created material in the component to set `albedo Texture` Texture, as shown in figure 2-7 of the moving figure,

<img src="/zh/3.0/3d/displayobject-2-7.gif" alt="2-7" style="zoom:50%;" />

(Animation 2-7)



<span id="三代码创建与使用"></span>

## 3. Code Creation and Use

Creating and using 3D basic objects through code is also the process by which we understand and become familiar with the LayaAir engine.



<span id="31-代码创建"></span>

### 3.1 Code Creation

#### 3.1.1 `PrimitiveMesh` 

Class for creating simple grids

> Note: This is not the last scene of Sprite 3D.

Use `createBox` as an example of how API created mesh:

```typescript
/**
* Create Box mesh.
* @param long length
* @param height
* @param wide
* @return
*/
static createBox(long: number = 1, height: number = 1, width: number = 1): Mesh
```

As can be seen, under the `createBox` method, Box mesh can be created and different lengths, heights, widths (default value) may be specified 1.

Therefore, different types of Mesh grids can be created through code:

```typescript
//Square
Laya.PrimitiveMesh.createBox(0.5, 0.5, 0.5);
//Sphere
Laya.PrimitiveMesh.createSphere(0.25, 20, 20);
//Cylinder
Laya.PrimitiveMesh.createCylinder(0.25, 1, 20);
//Capsules
Laya.PrimitiveMesh.createCapsule(0.25, 1, 10, 20);
//Cone
Laya.PrimitiveMesh.createCone(0.25, 0.75);
//Plane
Laya.PrimitiveMesh.createPlane(6, 6, 10, 1));
```

Creates a good target for Mesh mesh, and if you want to create Sprite 3D objects that can be seen in the scene, we need to add components to them.



<span id="312-meshsprite3d"></span>


#### 3.1.2 `MeshFilter & MeshRenderer`

Add to `MeshFilter` (mesh filter) and `MeshRenderer` (mesh rederer) Component, create what you can see from the scene `Sprite3D` Object, with Mesh shape `Sprite3D`。

This means creating 3D objects and adding them to the scene through `Sprite3D + MeshFilter + MeshRenderer`, with the following code:

```typescript
/* Cube*/
let box = new Laya.Sprite3D;
let boxMesh = box.addComponent(Laya.MeshFilter);
let boxRender = box.addComponent(Laya.MeshRenderer);
// Create mesh
boxMesh.sharedMesh = Laya.PrimitiveMesh.createBox(0.5, 0.5, 0.5);
// Create matrinal
let boxMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
boxRender.sharedMaterial = boxMaterial;
// Add to scene
this.scene.addChild(box);
// Set Location
box.transform.position = new Laya.Vector3(2.0, 0.25, 0.6);
box.transform.rotate(new Laya.Vector3(0, 45, 0), false, false);


/* Sphere*/
let sphere = new Laya.Sprite3D;
let sphereMesh = sphere.addComponent(Laya.MeshFilter);
let sphereRender = sphere.addComponent(Laya.MeshRenderer);
// Create mesh
sphereMesh.sharedMesh = Laya.PrimitiveMesh.createSphere(0.25, 20, 20);
// Create matrinal
let sphereMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
sphereRender.sharedMaterial = sphereMaterial;
// Add to scene
this.scene.addChild(sphere);
// Set Location
sphere.transform.position = new Laya.Vector3(1.0, 0.25, 0.6);


/* Cylinder */
let cylinder = new Laya.Sprite3D;
let cylinderMesh = cylinder.addComponent(Laya.MeshFilter);
let cylinderRender = cylinder.addComponent(Laya.MeshRenderer);
// Create mesh
cylinderMesh.sharedMesh = Laya.PrimitiveMesh.createCylinder(0.25, 1, 20);
// Create matrinal
let cylinderMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
cylinderRender.sharedMaterial = cylinderMaterial;
// Add to scene
this.scene.addChild(cylinder);
// Set Location
cylinder.transform.position = new Laya.Vector3(0, 0.5, 0.6);


/* Capsule */
let capsule = new Laya.Sprite3D;
let capsuleMesh = capsule.addComponent(Laya.MeshFilter);
let capsuleRender = capsule.addComponent(Laya.MeshRenderer);
// Create mesh
capsuleMesh.sharedMesh = Laya.PrimitiveMesh.createCapsule(0.25, 1, 10, 20);
// Create matrinal
let capsuleMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
capsuleRender.sharedMaterial = capsuleMaterial;
// Add to scene
this.scene.addChild(capsule);
// Set Location
capsule.transform.position = new Laya.Vector3(-1.0, 0.5, 0.6);


/* Cone */
let cone = new Laya.Sprite3D;
let coneMesh = cone.addComponent(Laya.MeshFilter);
let coneRender = cone.addComponent(Laya.MeshRenderer);
// Create mesh
coneMesh.sharedMesh = Laya.PrimitiveMesh.createCone(0.25, 0.75);
// Create matrinal
let coneMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
coneRender.sharedMaterial = coneMaterial;
// Add to scene
this.scene.addChild(cone);
// Set Location
cone.transform.position = new Laya.Vector3(-2.0, 0.375, 0.6);


/* Plane*/
let plane = new Laya.Sprite3D;
let planeMesh = plane.addComponent(Laya.MeshFilter);
let planeRender = plane.addComponent(Laya.MeshRenderer);
// Create mesh
planeMesh.sharedMesh = Laya.PrimitiveMesh.createPlane(6, 6, 10, 10);
// Create matrinal
let planeMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
planeRender.sharedMaterial = planeMaterial;
// Add to scene
this.scene.addChild(plane);
```

The runtime effect is as follows:

<img src="/zh/3.0/3d/displayobject-3-1.png" alt="3-1" style="zoom:80%;" />

(Figure 3-1)



<span id="32-基础变换使用"></span>

### 3.2 Basic transformation usage

With class `Transform3D`, the basic 3D object can be changed using the following code examples:

```typescript
//world coordinates
box.transform.position = new Laya.Vector3(0, 0, 0);
//Cube Equalisation
box.transform.translate(new Laya.Vector3(1, 1, 1));
//Cube Rotation
box.transform.rotate(new Laya.Vector3(0, 45, 0), false, false);
//Scale of a cube
box.transform.setWorldLossyScale(new Laya.Vector3(2, 2, 2));
```



<span id="33-属性设置"></span>

### 3.3 Property settings

Right through. `MeshRenderer` Property settings for components, which can be set to the plane to receive the shadow `Receive Shadow` And cube settings for generating shadow `Cast Shadow` to create shadow effects, for example:

```typescript
//Cube Generation Shack
boxRender.castShadow = true;
//plane reception shadow
planeRender.receiveShadow = true;
```

> It is necessary to make sure that Shadow Mode of Direction Light is not None.



<span id="34-添加组件"></span>

### 3.4 Add components

Each 3D basic object can achieve advanced functions by adding components through code. By adding the 3D physical component Rigidbody3D to the cube, setting the gravity attribute, and finally adding a collision box, the effect of simulating free fall can be achieved. The code example is as follows:

```typescript
//Add Rigidbody3D component
let boxRigidbody3D: Laya.Rigidbody3D = box.addComponent(Laya.Rigidbody3D);
//Set gravity
boxRigidbody3D.gravity = new Laya.Vector3(0, -9.8, 0);
//Create a box shape collator
let boxShape: Laya.BoxColliderShape = new Laya.BoxColliderShape(1, 1, 1);
//Set the collision shape of the box
boxRigidbody3D.colliderShape = boxShape;
```

> Run physics needs to tick the corresponding Engineering Modeles in Project Settings panel.



<span id="35-添加材质和纹理"></span>

### 3.5 Add materials and textures

Each 3D basic object can add materials and textures through code. The code example is as follows:

```typescript
// Create matrinal
let boxMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
//Preload textture resources
let resource: string = "resources/layabox.png";
Laya.loader.load(resource).then(() => {
    //Load texture for mathematical
    let tex = Laya.Loader.getTexture2D(resource);
    //Set texture Map
    boxMaterial.albedoTexture = tex;
});
boxRender.sharedMaterial = boxMaterial;
```

The runtime effect is as follows:

<img src="/zh/3.0/3d/displayobject-3-2.png" alt="3-2" style="zoom:50%;" />

(Figures 3-2)