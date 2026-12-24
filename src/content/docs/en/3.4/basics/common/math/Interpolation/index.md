---
title: "interpolation"
description: "Interpolation is the technique for calculating intermediate values between two known values, and is the basis for smooth animation and transition effects. The LayaAir engine provides an interpolation method in several categories."
slug: "basics/common/math/interpolation"
---

Interpolation is the technique for calculating intermediate values between two known values, and is the basis for smooth animation and transition effects. The LayaAir engine provides an interpolation method in several categories.

<span id="一数值线性插值"></span>

## I. Numeric linearity

`MathUtil.lerp` Linearisation of two values:

```typescript
// lerp(left, right, amount)
// amount = 0 returns left, amount = 1 returns right
let value = Laya.MathUtil.lerp(0, 100, 0.5);  // 50
let value2 = Laya.MathUtil.lerp(0, 100, 0.25); // 25
```

<span id="二向量插值"></span>

## II. VECTOR INTERPRETATION

<span id="21-vector3-插值"></span>

### 2.1 Vector3  interpolation

```typescript
let start = new Laya.Vector3(0, 0, 0);
let end = new Laya.Vector3(10, 10, 10);
let out = new Laya.Vector3();

Laya.Vector3.lerp(start, end, 0.5, out);  // (5, 5, 5)
```

<span id="22-vector4-插值"></span>

### 2.2 Vector4  interpolation

```typescript
let a = new Laya.Vector4(0, 0, 0, 0);
let b = new Laya.Vector4(1, 1, 1, 1);
let out = new Laya.Vector4();

Laya.Vector4.lerp(a, b, 0.5, out);
```

<span id="三旋转插值"></span>

## III. Rotation

<span id="31-线性插值lerp"></span>

### 3.1 linearisation (Lerp)

```typescript
let startRot = new Laya.Quaternion();
let endRot = new Laya.Quaternion();
let out = new Laya.Quaternion();

Laya.Quaternion.lerp(startRot, endRot, 0.5, out);
```

<span id="32-球面线性插值slerp"></span>

### 3.2 Sphere linearisation (Slerp)

Animation for rotation is recommended along the shortest arc of the sphere, with a constant rotation angle:

```typescript
Laya.Quaternion.slerp(startRot, endRot, 0.5, out);
```

<span id="lerp-与-slerp-对比"></span>

### Lerp compared to Slerp

![Figure 3-1](/zh/3.4/basics/common-math-interpolation-3-1.png)

(Figure 3-1)

| Feature | Lerp | Slerp |
|------|------|-------|
| Path to interpolation | Line | Sphere Arc |
| Angular Speed | Unintended. | Constant |
| Performance | Faster. | Slower |
| Applied scene | Location, colour, value | Rotate |

<span id="四mathutil-辅助方法"></span>

## IV. MathUtil Auxiliary methods

```typescript
// Limit value to [min, max]
let clamped = Laya.MathUtil.clamp(value, 0, 100);

// Limit value to [0,1]
let clamped01 = Laya.MathUtil.clamp01(value);

// Cycle value (similar to demersal, but negative to process)
// E.g. angle loop: repeat (370, 360) = 10
let repeated = Laya.MathUtil.repeat(370, 360);

// 2D distance
let dist = Laya.MathUtil.distance(x1, y1, x2, y2);

// Two-point line angle.
let angle = Laya.MathUtil.getRotation(x0, y0, x1, y1);

// Rounded to specified accuracy
let rounded = Laya.MathUtil.roundTo(3.14159, 2);  // 3.14
```

<span id="五应用示例"></span>

## Examples of application

<span id="51-平滑跟随"></span>

### 5.1 Smooth follow

![Figure 5-1](/zh/3.4/basics/common-math-interpolation-5-1.png)

(Figure 5-1)

```typescript
onUpdate(): void {
    let current = this.owner.transform.position;
    let target = this.target.transform.position;
    let out = new Laya.Vector3();

    Laya.Vector3.lerp(current, target, 0.1, out);
    this.owner.transform.position = out;
}
```

<span id="52-颜色渐变"></span>

### 5.2 Gradient colours

```typescript
let r = Laya.MathUtil.lerp(startColor.r, endColor.r, t);
let g = Laya.MathUtil.lerp(startColor.g, endColor.g, t);
let b = Laya.MathUtil.lerp(startColor.b, endColor.b, t);
```

<span id="53-缓动插值"></span>

### 5.3 Slowness

Linear interpolation is uniform and changes t values in a way that achieves a buffer effect:

```typescript
// Slow in (slow and fast)
let easeIn = t * t;

// Slow out (fast and slow)
let easeOut = 1 - (1 - t) * (1 - t);

// You can also use Bézier for a buffer.
let eased = Laya.Bezier.getRate(t, 0.42, 0, 0.58, 1);
```

> For a more complete repainting system, please refer to [Tween Buffer System](/basics/common/tween/).
