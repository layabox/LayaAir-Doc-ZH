---
title: "vector"
description: "Vector (Vector) is the most basic mathematical tool in game development to indicate position, direction, speed, etc. The LayaAir engine provides three categories of Vector2, Vector3, Vector4, which are located below lata/ maths/."
slug: "basics/common/math/vector234"
---

Vector (Vector) is the most basic mathematical tool in the game development to indicate position, direction, speed, etc. `Vector2`、`Vector3`、`Vector4` The three vector classes are located `laya/maths/` Down.

<span id="一vector2二维向量"></span>

## I. Vector2 (two-dimensional Vector)

`Vector2` means a point or direction in 2D space, containing two fractions: `x`, `y`.

<span id="11-创建与常量"></span>

### 1.1 Creation and Constants

```typescript
let v = new Laya.Vector2(3, 4);

// Predefined Constants (read-only, prohibited changes)
Laya.Vector2.ZERO;   // (0, 0)
Laya.Vector2.ONE;    // (1, 1)
```

<span id="12-常用方法"></span>

### 1.2 Common methods

![Figure 1-1](/zh/3.4/basics/common-math-vector234-1-1.png)

(Figures 1-1)

```typescript
let a = new Laya.Vector2(1, 2);
let b = new Laya.Vector2(3, 4);
let out = new Laya.Vector2();

// Set value
a.setValue(5, 6);

// scale
Laya.Vector2.scale(a, 2, out);       // out = a * 2

// Count it.
let dot = Laya.Vector2.dot(a, b);    // Scalar, it's the result.

// Normalize (unit vector)
Laya.Vector2.normalize(a, out);

// Two o'clock.
let dist = Laya.Vector2.distance(a, b);

// scallar length
let len = Laya.Vector2.scalarLength(a);

// The judgment is equal.
let eq = Laya.Vector2.equals(a, b);

// Cloning
let c = a.clone();
a.cloneTo(out);

// Intersect with arrays
let arr = a.toArray();        // [x, y]
a.fromArray([10, 20]);
```

<span id="二vector3三维向量"></span>

## II. Vector 3 (three-dimensional Vector)

`Vector3` is the most central vector type in 3D development, which contains three fractions: `x`, `y`, `z`.

<span id="21-创建与常量"></span>

### 2.1 Creation and Constants

```typescript
let v = new Laya.Vector3(1, 2, 3);

// Predefined Constant (read-only)
Laya.Vector3.ZERO;        // (0, 0, 0)
Laya.Vector3.ONE;         // (1, 1, 1)
Laya.Vector3.Up;          // (0, 1, 0)
Laya.Vector3.UnitX;       // (1, 0, 0)
Laya.Vector3.UnitY;       // (0, 1, 0)
Laya.Vector3.UnitZ;       // (0, 0, 1)
Laya.Vector3.ForwardRH;   // Right hand front.
Laya.Vector3.ForwardLH;   // Left hand front
```

<span id="22-基本运算"></span>

### 2.2 Basic operations

```typescript
let a = new Laya.Vector3(1, 2, 3);
let b = new Laya.Vector3(4, 5, 6);
let out = new Laya.Vector3();

Laya.Vector3.add(a, b, out);           // addition
Laya.Vector3.subtract(a, b, out);      // subtraction
Laya.Vector3.multiply(a, b, out);      // Multiply
Laya.Vector3.scale(a, 2, out);         // scale
Laya.Vector3.normalize(a, out);        // Normalize

let dot = Laya.Vector3.dot(a, b);      // Count it.
Laya.Vector3.cross(a, b, out);         // Fork.

let dist = Laya.Vector3.distance(a, b);           // Distance
let distSq = Laya.Vector3.distanceSquared(a, b);   // Distance square (avoiding opening, for comparison)
let len = Laya.Vector3.scalarLength(a);            // scallar length

// Example approach
a.set(10, 20, 30);
let l = a.length();
let lsq = a.lengthSquared();
a.normalize();
let d = a.dot(b);
a.cross(b, out);
a.vadd(b, out);       // Example
a.vsub(b, out);       // Example
a.scale(2, out);      // Example Scale
```

<span id="23-插值"></span>

### 2.3  interpolation

```typescript
let start = new Laya.Vector3(0, 0, 0);
let end = new Laya.Vector3(10, 10, 10);
let out = new Laya.Vector3();

// t From 0 to 1, smooth transition
Laya.Vector3.lerp(start, end, 0.5, out);  // out = (5, 5, 5)
```

<span id="24-范围限制"></span>

### 2.4 Limitations on scope

```typescript
let min = new Laya.Vector3(0, 0, 0);
let max = new Laya.Vector3(10, 10, 10);
let v = new Laya.Vector3(15, -3, 5);
let out = new Laya.Vector3();

Laya.Vector3.Clamp(v, min, max, out);  // out = (10, 0, 5)

// Take two vectors each with the smallest/maximum fractions
Laya.Vector3.min(a, b, out);
Laya.Vector3.max(a, b, out);
```

<span id="25-变换"></span>

### 2.5 Transformation

```typescript
let v = new Laya.Vector3(1, 0, 0);
let out = new Laya.Vector3();
let out4 = new Laya.Vector4();

// Convert coordinates through matrix (visible vision standardization)
Laya.Vector3.transformCoordinate(v, matrix, out);

// Convert to 4D via matrix
Laya.Vector3.transformV3ToV4(v, matrix, out4);

// Convert to 3D via matrix
Laya.Vector3.transformV3ToV3(v, matrix, out);

// Convert the direction of the line through the French line
Laya.Vector3.TransformNormal(normal, matrix, out);

// Rotation by quadrants
Laya.Vector3.transformQuat(v, quaternion, out);
```

<span id="三vector4四维向量"></span>

## Vector 4 (four-dimensional Vector)

`Vector4` Contains four fractions `x`, `y`, `z` and `w`, which are often used for the sub-coordinate, Shader data transfer.

<span id="31-创建与常量"></span>

### 3.1 Creation and Constants

```typescript
let v = new Laya.Vector4(1, 2, 3, 1);

Laya.Vector4.ZERO;     // (0, 0, 0, 0)
Laya.Vector4.ONE;      // (1, 1, 1, 1)
Laya.Vector4.UnitX;    // (1, 0, 0, 0)
Laya.Vector4.UnitY;    // (0, 1, 0, 0)
Laya.Vector4.UnitZ;    // (0, 0, 1, 0)
Laya.Vector4.UnitW;    // (0, 0, 0, 1)
```

<span id="32-运算方法"></span>

### 3.2 Method of calculation

```typescript
let a = new Laya.Vector4(1, 2, 3, 4);
let b = new Laya.Vector4(5, 6, 7, 8);
let out = new Laya.Vector4();

Laya.Vector4.add(a, b, out);
Laya.Vector4.subtract(a, b, out);
Laya.Vector4.multiply(a, b, out);
Laya.Vector4.scale(a, 2, out);
Laya.Vector4.normalize(a, out);
Laya.Vector4.lerp(a, b, 0.5, out);

let dot = Laya.Vector4.dot(a, b);
let dist = Laya.Vector4.distance(a, b);

// Convert by 4x4 matrix
Laya.Vector4.transformByM4x4(v, matrix, out);

// Scope limits
Laya.Vector4.Clamp(v, min, max, out);
```

<span id="四实用技巧"></span>

## Practical techniques

<span id="41-计算方向向量"></span>

### 4.1 Direction of calculation

```typescript
let direction = new Laya.Vector3();
Laya.Vector3.subtract(targetPos, currentPos, direction);
Laya.Vector3.normalize(direction, direction);
```

<span id="42-计算两向量夹角"></span>

### 4.2 Calculation of two Vector angles

![Figure 4-1](/zh/3.4/basics/common-math-vector234-4-1.png)

(Figure 4-1)

```typescript
let aNorm = new Laya.Vector3();
let bNorm = new Laya.Vector3();
Laya.Vector3.normalize(a, aNorm);
Laya.Vector3.normalize(b, bNorm);
let cosAngle = Laya.Vector3.dot(aNorm, bNorm);
let angle = Math.acos(cosAngle);          // rads
let degrees = angle * 180 / Math.PI;      // Angle
```

<span id="43-判断物体在前方还是后方"></span>

### 4.3 Determining whether the object is in front or in back

```typescript
let toTarget = new Laya.Vector3();
Laya.Vector3.subtract(targetPos, myPos, toTarget);
let dot = Laya.Vector3.dot(forward, toTarget);
// Dot > 0: front | dot < 0: back | dot ≈: side
```

<span id="44-计算法线叉积"></span>

### 4.4 Computation line (fork build)

![Figure 4-2](/zh/3.4/basics/common-math-vector234-4-2.png)

(Figures 4-2)

```typescript
// Compute the sideline by three vertexes of a triangle
let edge1 = new Laya.Vector3();
let edge2 = new Laya.Vector3();
let normal = new Laya.Vector3();
Laya.Vector3.subtract(p1, p0, edge1);
Laya.Vector3.subtract(p2, p0, edge2);
Laya.Vector3.cross(edge1, edge2, normal);
Laya.Vector3.normalize(normal, normal);
```
