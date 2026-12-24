---
title: "Bézier Curve"
description: "The Bezier class provides a Bézier curve calculation tool, located at laya/maths/Bezier.ts. Supports secondary and three Bézier curves, often used for animation buffers, path planning, UI curve drawing."
slug: "basics/common/math/beziercurve"
---

`Bezier` Classes provide Bézier Curve Calculating Tool, located on `laya/maths/Bezier.ts`. Supports a secondary and three Bézier curves, often used for animation buffers, path planning, and UI curve drawing.

<span id="一概述"></span>

## 1. Overview

Engines access the example method through a single case `Laya.Bezier.I`, or use the static method `Laya.Bezier`.

- **Second Bethel**: 3 control points (start point, control point, end point)
- **Three Béziers.**: 4 control points (start point, control point 1, control point 2, end point)

<span id="二二次贝塞尔曲线"></span>

## Second Bézier Curve

![Figure 2-1](/zh/3.4/basics/common-math-beziercurve-2-1.png)

(Figure 2-1)

`getPoint2(t, rst)` Calculates the point at t (0~1) on the secondary Bézier curve. Before using it, you need to set the control point through `insertPoints`.

```typescript
let bezier = Laya.Bezier.I;
// Set the control point and get the point sequence through insertPoints
```

<span id="三三次贝塞尔曲线"></span>

## Three Bézier Curves

![Figure 3-1](/zh/3.4/basics/common-math-beziercurve-3-1.png)

(Figure 3-1)

`getPoint3(t, rst)` Calculates the points on the t (0~1) three Bézier curves.

<span id="四获取曲线点序列"></span>

## IV. Get a curve point sequence

<span id="41-静态方法-getpoints"></span>

### 4.1 Static approach getPoints

```typescript
// getPoints(pList, inSertCount, count, out)
// pList: Control point coordinates array [x0, y0, x1, y1,...]
// inSertCount: Number of points inserted between paragraphs (default 5)
// Count: Bézier Curve Order (default 2, 2 for a conic and 3 for a conic)
let controlPoints = [0,0, 100,200, 200,0];  // 3 secondary Bézier control points
let points = Laya.Bezier.getPoints(controlPoints, 10, 2);
// Returns the sampling point array on the curve
```

<span id="42-实例方法-getbezierpoints"></span>

### 4.2 Example approach getBezierPoints

```typescript
let bezier = Laya.Bezier.I;
let controlPoints = [0,0, 50,200, 150,200, 200,0];  // Four Bézier control points.
let points = bezier.getBezierPoints(controlPoints, 10, 2);
```

<span id="五缓动插值-getrate"></span>

## V. Deferring International getRate

![Figure 5-1](/zh/3.4/basics/common-math-beziercurve-5-1.png)

(Figure 5-1)

`getRate` is the most common method used to customize the buffer curve. It calculates the interpolation on a special three-Bézier curve, which fixes the starting point of P0 (0,0) and the end point of P3 (1,1) by defining only two control points.

```typescript
// getRate(t, px0, py0, px1, py1)
// t: Progress 0~1
// (px0, py0): Control point 1
// (px1, py1) Control point 2
// returns: value y after interpolation (0~1)

// Similar CSS Ease-in-out effects of cubic-bezier (0.42, 0, 0.58, 1)
let eased = Laya.Bezier.getRate(t, 0.42, 0, 0.58, 1);

// Common preset:
// ease:        getRate(t, 0.25, 0.1, 0.25, 1.0)
// ease-in:     getRate(t, 0.42, 0, 1.0, 1.0)
// ease-out:    getRate(t, 0, 0, 0.58, 1.0)
// ease-in-out: getRate(t, 0.42, 0, 0.58, 1.0)
// linear:      getRate(t, 0, 0, 1.0, 1.0)
```

<span id="六应用示例"></span>

## VI. Example of application

<span id="61-自定义缓动动画"></span>

### 6.1 Custom Slow Animation

```typescript
private elapsed: number = 0;
private duration: number = 1000;

onUpdate(): void {
    this.elapsed += Laya.timer.delta;
    let t = Math.min(this.elapsed / this.duration, 1);

    // Use Bézier for buffer
    let eased = Laya.Bezier.getRate(t, 0.42, 0, 0.58, 1);

    // Apply to Location
    this.sprite.x = this.startX + (this.endX - this.startX) * eased;
    this.sprite.y = this.startY + (this.endY - this.startY) * eased;
}
```

<span id="62-曲线路径绘制"></span>

### 6.2 Curve path mapping

```typescript
let points = Laya.Bezier.getPoints([0,0, 100,200, 300,200, 400,0], 20, 2);
let graphics = this.sprite.graphics;
for (let i = 0; i < points.length - 2; i += 2) {
    graphics.drawLine(points[i], points[i+1], points[i+2], points[i+3], "#ff0000", 2);
}
```
