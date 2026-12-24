---
title: "matrix"
description: "Matrix4x4 is a 4×4 conversion of matrix to represent the movement, rotation, scale and its combinations in 3D space at lata/maths/Matrix4x4.ts."
slug: "basics/common/math/matrix4"
---

`Matrix4x4` is a 4×4 conversion of matrix to represent the movement, rotation, scale and its combination transformation in 3D space at `laya/maths/Matrix4x4.ts`.

<span id="一创建矩阵"></span>

## i. Create matrix

```typescript
// Create unit
let mat = new Laya.Matrix4x4();

// Predefined Constant (read-only)
Laya.Matrix4x4.DEFAULT;       // unit
Laya.Matrix4x4.ZERO;          // Zero matrix
Laya.Matrix4x4.DEFAULTINVERT; // Default invert

// Matrix elements stored in Float32Array
let elements: Float32Array = mat.elements;
```

<span id="二创建变换矩阵"></span>

## Creating a variation

<span id="21-平移"></span>

### 2.1 Transfers

```typescript
let trans = new Laya.Vector3(10, 5, 0);
let mat = new Laya.Matrix4x4();
Laya.Matrix4x4.createTranslate(trans, mat);
```

<span id="22-缩放"></span>

### 2.2  scale

```typescript
let scale = new Laya.Vector3(2, 2, 2);
let mat = new Laya.Matrix4x4();
Laya.Matrix4x4.createScaling(scale, mat);
```

<span id="23-旋转"></span>

### 2.3 Rotation

```typescript
let mat = new Laya.Matrix4x4();

// Rotation around single axis (radians)
Laya.Matrix4x4.createRotationX(Math.PI / 4, mat);
Laya.Matrix4x4.createRotationY(Math.PI / 4, mat);
Laya.Matrix4x4.createRotationZ(Math.PI / 4, mat);

// Rotate around any axis
let axis = new Laya.Vector3(0, 1, 0);
Laya.Matrix4x4.createRotationAxis(axis, Math.PI / 2, mat);

// Created from Four Dollars
Laya.Matrix4x4.createRotationQuaternion(quat, mat);
Laya.Matrix4x4.createFromQuaternion(quat, mat);

// Created from Cape Eurasia
Laya.Matrix4x4.createRotationYawPitchRoll(yaw, pitch, roll, mat);
```

<span id="24-仿射变换组合平移旋转缩放"></span>

### 2.4 Simulation variant (combined smooth + rotation +scape)

```typescript
let trans = new Laya.Vector3(10, 0, 0);
let rot = new Laya.Quaternion();
let scale = new Laya.Vector3(1, 1, 1);
let mat = new Laya.Matrix4x4();

Laya.Matrix4x4.createAffineTransformation(trans, rot, scale, mat);
```

<span id="三矩阵运算"></span>

## III. MATRIX OPERATION

```typescript
let a = new Laya.Matrix4x4();
let b = new Laya.Matrix4x4();
let out = new Laya.Matrix4x4();

// (combined change, note order)
Laya.Matrix4x4.multiply(a, b, out);

// Convert
let transposed = mat.transpose();

// Reverse.
mat.invert(out);

// Normalize
mat.normalize();

// Deciding whether to be a unit
let isId = mat.isIdentity();

// Find out if two matrix are equal.
let eq = mat.equalsOtherMatrix(other);
```

<span id="四分解矩阵"></span>

## IV. Disaggregation

```typescript
let translation = new Laya.Vector3();
let rotation = new Laya.Quaternion();
let scale = new Laya.Vector3();

// Split to Move + Rotation Four Number + Scale
mat.decomposeTransRotScale(translation, rotation, scale);

// Split to Move + Rotation
let rotMat = new Laya.Matrix4x4();
mat.decomposeTransRotMatScale(translation, rotMat, scale);

// Splits to Eurasia
let ypr = new Laya.Vector3();
mat.decomposeYawPitchRoll(ypr);
// ypr.x = yaw, ypr.y = pitch, ypr.z = roll
```

<span id="五存取位置与方向"></span>

## V. ACCESS PLACE AND DIRECTION

```typescript
let pos = new Laya.Vector3();
let fwd = new Laya.Vector3();

// Get/ Set the equals
mat.getTranslationVector(pos);
mat.setTranslationVector(new Laya.Vector3(10, 0, 0));
mat.setPosition(new Laya.Vector3(10, 0, 0));

// _Other Organiser
mat.getForward(fwd);
mat.setForward(new Laya.Vector3(0, 0, 1));

// Set Rotation Scores (four-dollars)
mat.setRotation(quaternion);

// Deciding whether or not to be inverted
let invFront = mat.getInvertFront();
```

<span id="六相机矩阵"></span>

## VI. Cameras

<span id="61-观察矩阵"></span>

### 6.1 Observation

```typescript
let eye = new Laya.Vector3(0, 5, -10);
let target = new Laya.Vector3(0, 0, 0);
let up = new Laya.Vector3(0, 1, 0);
let viewMat = new Laya.Matrix4x4();

Laya.Matrix4x4.createLookAt(eye, target, up, viewMat);
```

<span id="62-透视投影"></span>

### 6.2 Visual projection

```typescript
let projMat = new Laya.Matrix4x4();
Laya.Matrix4x4.createPerspective(
    Math.PI / 4,   // FOV（弧度）
    16 / 9,        // 宽高比
    0.1,           // 近裁面
    1000,          // 远裁面
    projMat
);
```

<span id="63-正交投影"></span>

### 6.3 Positive Projection

```typescript
let orthoMat = new Laya.Matrix4x4();
Laya.Matrix4x4.createOrthoOffCenter(-10, 10, -10, 10, 0.1, 100, orthoMat);
```

<span id="64-billboard矩阵"></span>

### 6.4 Billboard matrix

```typescript
let mat = new Laya.Matrix4x4();
Laya.Matrix4x4.billboard(objectPos, cameraPos, cameraUp, cameraForward, mat);
```
