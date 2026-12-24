---
title: "Drag tail, matrinal"
description: "Dragtails Material (TrailMaterial) are the types of material in the LayaAir engine that are specifically designed for tugtail effects. Drag tail effects are common in 3D special effects with a striped track, such as a knife tow tail, a movement track in a cool game, a bullet flight trajectory, etc. The engines have built up drag tails (TrailRenderer) and drag tails material, and developer so that they can quickly achieve various drag tail visual effects."
slug: "ide/assets/lmat/trail"
---

> Author: Charley

Dragtails Material (TrailMaterial) are the types of material in the LayaAir engine that are specifically designed for tugtail effects. Drag tail effects are common in 3D special effects with a striped track, such as a knife tow tail, a movement track in a cool game, a bullet flight trajectory, etc. The engines have built up drag tails (TrailRenderer) and drag tails material, and developer so that they can quickly achieve various drag tail visual effects.

<span id="一拖尾材质概述"></span>

## I. TAKING END OF THE MATERIAL

<span id="11-什么是拖尾"></span>

### 1.1 What's a drag tail?

Trawl tails are bar tracks left after an object moves, similar to those left by a meteor when it cuts through the sky. In the game, drag tail effects are widely applied:

- **Weapons special effects**: Sword-shaking light belts, trajectories of magic weapons;
- **Movement Tracks**: tails left by the movement of the role or object;
- **Bullets.**: The trajectory of the bullet or flight;
- **Decorative Effects**: Decorative visual effects such as the photo-circle, lumino-band, etc.

<span id="12-类继承关系"></span>

### 1.2 Type of succession

```
Material → TrailMaterial
```

Drags the end of the matier 's property is relatively simple and contains mainly colour, texture and rendering mode settings.

<span id="二属性详解"></span>

## II. PROPERTY DETAIL

<span id="21-颜色color"></span>

### 2.1 Colour

`color` Colour for drag-end settings for the benefit of the user, type `Color`. The colour will multiply the color of the texture to produce the final effect.

![](/zh/3.0/ide/materialeditor-2-1-5-1-1.gif)
(Figure 2-1)

<span id="22-贴图texture"></span>

### 2.2  texture map （texture）

`texture` Profile is used to set the drop end of the drop texture map, type `BaseTexture`. Texture will map the drop end extension.

![](/zh/3.0/ide/component-trail-2-6.jpg)
(Figures 2-2)

<span id="23-纹理平铺和偏移tilingoffset"></span>

### 2.3 Texture Tiled and Offset (tilingOffset)

`tilingOffset` Property controls the number of times and deviations at the end of the drag, in the type `Vector4`:

| Dimensions | illustrate |
|---|---|
| X | Texture Repeating in U Directions |
| Y | Texture Repeats in V Direction (Tiling) |
| Z | Offset in U-direction |
| W | Texture Offset in V Direction (offfset) |

<span id="24-渲染模式rendermode"></span>

### 2.4 Rendering mode renderMode

Dragtail material supports the following rendering mode:

| Render Mode | Constant | Value | illustrate |
|---|---|---|---|
| Transparent Mixed | `RENDERMODE_ALPHABLENDED` | 0 | Transparent blue mode, default mode |
| Coloured Mixed | `RENDERMODE_ADDTIVE` | 1 | Colour blending, suitable for light-trailing effects |

> Nintendo: Trailtail effects are usually transparent or coloured. A mix of transparency is appropriate for semi-transparent drag tails such as smoke, ribbon, etc.; a combination of colouring is appropriate for light drag tails such as swords, arcs, etc.

<span id="三属性汇总"></span>

## III. Summary

| Attributes | Type | illustrate |
|---|---|---|
| `color` | Color | Drag tail colour |
| `texture` | BaseTexture | Drop end |
| `tilingOffset` | Vector4 | Texture Tilt and Offset |
| `renderMode` | number | Rendering mode (0 = transparent blend, 1 = colour mix) |

<span id="四代码示例"></span>

## Examples of codes

<span id="41-创建基础拖尾材质"></span>

### 4.1 Create base drag

```typescript
// Create dragtails
let trailMat = new Laya.TrailMaterial();

// Set colour (white semi-transparent)
trailMat.color = new Laya.Color(1.0, 1.0, 1.0, 0.8);

// Set Rendering Mode to Transparent Mix
trailMat.renderMode = Laya.TrailMaterial.RENDERMODE_ALPHABLENDED;

// Apply matrinal to drag end
let trailRenderer = sprite3D.getComponent(Laya.TrailRenderer);
trailRenderer.sharedMaterial = trailMat;
```

<span id="42-发光拖尾效果"></span>

### 4.2 Light-trailing effects

```typescript
let glowTrailMat = new Laya.TrailMaterial();

// Set the glow color
glowTrailMat.color = new Laya.Color(0.2, 0.5, 1.0, 1.0);

// Load drop tail
Laya.loader.load("res/texture/trail_glow.png").then((tex: Laya.Texture2D) => {
    glowTrailMat.texture = tex;
});

// Use colouring to mix to produce light.
glowTrailMat.renderMode = Laya.TrailMaterial.RENDERMODE_ADDTIVE;

trailRenderer.sharedMaterial = glowTrailMat;
```

<span id="43-带纹理平铺的拖尾"></span>

### 4.3 Label with Texture

```typescript
let trailMat = new Laya.TrailMaterial();
trailMat.color = new Laya.Color(1.0, 0.8, 0.2, 1.0);

// Load textture and set up a flat
Laya.loader.load("res/texture/trail_pattern.png").then((tex: Laya.Texture2D) => {
    trailMat.texture = tex;
});

// Set textture 3 times in drag-end direction
trailMat.tilingOffset = new Laya.Vector4(3, 1, 0, 0);

trailRenderer.sharedMaterial = trailMat;
```

<span id="五注意事项"></span>

## V. OBSERVATIONS

1. **Photo by TrailRenderer.**: Dragtails need to be used in conjunction with `TrailRenderer` components, which have no effect separately. `TrailRenderer` Components are responsible for generating drag tails mesh and monitor tails visual performance.

2. **Default Rendering Mode**: Dragging the material is only a combination of transparent blending and colouring and does not support the Opaque model, which essentially requires mixing with the background.

3. **Performance measures**: The performance costs of drag tails depend mainly on the length (number of paragraphs) and width of drag tails. Excessively long or over-crowded tails increase the number of peaks and draw call.

4. **Default MATERIAL Disable Changes**: `TrailMaterial.defaultMaterial` is the default internal engine, developer should not be modified.
