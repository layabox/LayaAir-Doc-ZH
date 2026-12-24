---
title: "Four dollars."
description: "Quanternion is the core expression of a 3D rotation, which does not lead to a mass lock compared to the Eura Point and supports smooth transition. At lata/maths/Quaternion.ts。"
slug: "basics/common/math/quaternion"
---

`Quaternion` It is the core expression of a 3D rotation, which does not have a homogeneity lock compared to Eura Point, and supports smooth transition. `laya/maths/Quaternion.ts`。

<span id="一概述"></span>

## 1. Overview

![Figure 1-1](/zh/3.4/basics/common-math-quaternion-1-1.png)

(Figures 1-1)

The quadrills consist of four fractions of `(x, y, z, w)`.

- **There's no locks on the planet.**: Eurasia loses a degree of freedom at a certain rotational angle
- **Smoothisation**: Supported sphere linearisation (Slerp), rotation angle constant
- **Efficient Grouping**: Four dollars multiplicity is lighter than matrix multiplicity

```typescript
// Create a four-dollar unit (no rotation)
let q = new Laya.Quaternion(0, 0, 0, 1);

// Predefined Constants
Laya.Quaternion.DEFAULT;   // Four-dollar unit (0, 0, 0, 1)
Laya.Quaternion.NAN;       // Invalid four-dollar number
```

<span id="二创建四元数"></span>

## II. Creation of a quadripartite number

<span id="21-从欧拉角"></span>

### 2.1 From Cape Eurasia

```typescript
let q = new Laya.Quaternion();
// yaw (Y-axis deviation), pitch (X-axis overturning), roll (Z-axis rolling), unit radians
Laya.Quaternion.createFromYawPitchRoll(yaw, pitch, roll, q);
```

<span id="22-从轴角"></span>

### 2.2 From Axis

```typescript
let axis = new Laya.Vector3(0, 1, 0);
let q = new Laya.Quaternion();
Laya.Quaternion.createFromAxisAngle(axis, Math.PI / 2, q);
```

<span id="23-从矩阵"></span>

### 2.3 From matrix

```typescript
let q = new Laya.Quaternion();
// From 4x4 matrix
Laya.Quaternion.createFromMatrix4x4(mat4, q);
// From 3x3 matrix
Laya.Quaternion.rotationMatrix(mat3x3, q);
```

<span id="三四元数运算"></span>

## III. Four-dollar operations

```typescript
let q1 = new Laya.Quaternion();
let q2 = new Laya.Quaternion();
let out = new Laya.Quaternion();

// Group rotation
Laya.Quaternion.multiply(q1, q2, out);

// addition
Laya.Quaternion.add(q1, q2, out);

// Count it.
let dot = Laya.Quaternion.dot(q1, q2);

// Reverse (reverse rotation)
Laya.Quaternion.invert(q1, out);
q1.invert(out);

// Normalize
q1.normalize(out);

// scale
q1.scaling(2, out);

// Length
let len = q1.length();
let lenSq = q1.lengthSquared();

// Set value
q1.setValue(0, 0, 0, 1);
q1.set(0, 0, 0, 1);
q1.identity();   // Reset to Unit Four
```

<span id="四旋转插值"></span>

## IV. Rotation

<span id="41-线性插值lerp"></span>

### 4.1 Linear International (Lerp)

```typescript
Laya.Quaternion.lerp(startRot, endRot, 0.5, out);
```

<span id="42-球面线性插值slerp"></span>

### 4.2 Sphere linearisation (Slerp)

Animation for rotation is recommended along the shortest arc of the sphere, with a constant rotation angle:

```typescript
Laya.Quaternion.slerp(startRot, endRot, 0.5, out);
```

<span id="五朝向控制"></span>

## V. DIRECTION CONTROL

```typescript
let q = new Laya.Quaternion();
let eye = new Laya.Vector3(0, 0, 0);
let target = new Laya.Vector3(0, 0, 10);
let up = new Laya.Vector3(0, 1, 0);

// Four-dollar observations applied to Camera/light
Laya.Quaternion.lookAt(eye, target, up, q);

// Four-dollar observations applied to GameObject
Laya.Quaternion.forwardLookAt(eye, target, up, q);

// Calculate rotation from previous + up direction
let forward = new Laya.Vector3(0, 0, 1);
Laya.Quaternion.rotationLookAt(forward, up, q);
```

<span id="六欧拉角互转"></span>

## VI. Euratom rotation

```typescript
// Four dollars.
let ypr = new Laya.Vector3();
q.getYawPitchRoll(ypr);
// ypr.x = yaw, ypr.y = pitch, ypr.z = roll

// Euragon. Four dollars.
Laya.Quaternion.createFromYawPitchRoll(yaw, pitch, roll, q);
```

<span id="七追加旋转"></span>

## VII. Additional rotations

```typescript
let q = new Laya.Quaternion();
let out = new Laya.Quaternion();

q.rotateX(Math.PI / 6, out);   // Rotate around X Axis
q.rotateY(Math.PI / 6, out);   // Rotate around the Y-axis
q.rotateZ(Math.PI / 6, out);   // Rotation around Z axis
```

<span id="八与向量配合"></span>

## VIII. COOPERATION WITH VICTOR

```typescript
// Rotation of 3Ds via quadrilogy
let v = new Laya.Vector3(1, 0, 0);
let rotated = new Laya.Vector3();
Laya.Vector3.transformQuat(v, q, rotated);
```

<span id="九实用示例平滑转向"></span>

## IX. PRACTICAL EXPLANS: SOLIDLY MOVING

```typescript
onUpdate(): void {
    let currentRot = (this.owner as Laya.Sprite3D).transform.rotation;
    let targetRot = new Laya.Quaternion();
    Laya.Quaternion.createFromYawPitchRoll(targetYaw, 0, 0, targetRot);

    let smoothRot = new Laya.Quaternion();
    Laya.Quaternion.slerp(currentRot, targetRot, 0.1, smoothRot);
    (this.owner as Laya.Sprite3D).transform.rotation = smoothRot;
}
```
