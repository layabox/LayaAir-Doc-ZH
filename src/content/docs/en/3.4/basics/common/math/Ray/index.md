---
title: "Light"
description: "The Ray class, which indicates an infinite range of rays from a starting point along a specified direction, is located in lata/d3/math/Ray.ts."
slug: "basics/common/math/ray"
---

Class `Ray` indicates an infinite extension of a ray from a starting point along a specified direction, located in `laya/d3/math/Ray.ts`.

<span id="一基本结构"></span>

## I. BASIC STRUCTURE

```typescript
// Create a ray: Start + Direction (Unified Vector)
let origin = new Laya.Vector3(0, 10, 0);
let direction = new Laya.Vector3(0, -1, 0);
let ray = new Laya.Ray(origin, direction);

// Attributes
ray.origin;      // Vector3 - Starting point
ray.direction;   // Vector3 - Orientation
```

<span id="二获取射线上的点"></span>

## ii. Acquisition of points on the rays

```typescript
// at(t, out): fetch points from the starting distance t
let point = new Laya.Vector3();
ray.at(5, point);
// point = origin + direction * 5
```

<span id="三屏幕射线鼠标拾取"></span>

## iii. Screen rays (Mouse pick)

Most commonly used scenes: convert 2D scenes into 3D space rays.

<span id="31-生成射线"></span>

### 3.1 Generation of rays

![Figure 3-1](/zh/3.4/basics/common-math-ray-3-1.png)

(Figure 3-1)

```typescript
let ray = new Laya.Ray(new Laya.Vector3(), new Laya.Vector3());
let mousePos = new Laya.Vector2(Laya.InputManager.mouseX, Laya.InputManager.mouseY);

// Generate rays from cameras and screen coordinates
camera.viewportPointToRay(mousePos, ray);
```

<span id="32-物理射线检测单个"></span>

### 3.2 Physical ray detection (single)

```typescript
let hitResult = new Laya.HitResult();

if (scene.physicsSimulation.rayCast(ray, hitResult)) {
    let hitNode = hitResult.collider.owner;     // Node hit.
    let hitPoint = hitResult.point;              // Hit point coordinates.
    let hitNormal = hitResult.normal;            // Hit the face line.
    let hitFraction = hitResult.hitFraction;     // Scale of impact
}
```

<span id="33-射线检测全部物体"></span>

### 3.3 Radiometric detection of all objects

```typescript
let results: Laya.HitResult[] = [];
if (scene.physicsSimulation.rayCastAll(ray, results)) {
    for (let result of results) {
        console.log("击中：", result.collider.owner.name);
    }
}
```

<span id="四应用示例"></span>

## IV. Example of application

<span id="41-点击地面定位"></span>

### 4.1 Ground position clicks

```typescript
onMouseDown(): void {
    let ray = new Laya.Ray(new Laya.Vector3(), new Laya.Vector3());
    let mousePos = new Laya.Vector2(Laya.InputManager.mouseX, Laya.InputManager.mouseY);
    this.camera.viewportPointToRay(mousePos, ray);

    let hitResult = new Laya.HitResult();
    if (this.scene.physicsSimulation.rayCast(ray, hitResult)) {
        this.player.transform.position = hitResult.point;
    }
}
```

<span id="42-前方障碍检测"></span>

### 4.2. Forward barrier detection

```typescript
let origin = this.owner.transform.position;
let forward = new Laya.Vector3();
this.owner.transform.getForward(forward);
let ray = new Laya.Ray(origin, forward);

let hitResult = new Laya.HitResult();
if (this.scene.physicsSimulation.rayCast(ray, hitResult, 100)) {
    console.log("前方有障碍物");
}
```
