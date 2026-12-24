---
title: "Particle"
description: "Particle material (ShurikenParticleMaterial) is the type of material in the LayaAir engine that is dedicated to the particle system. Particle system is an important tool for the dynamic visual effects of games development, such as flame, smoke, explosion, magic effects. Particle matical defines the colour, taxture and blending of each particle, and is a key component of the particle system visual effects."
slug: "ide/assets/lmat/particleshuriken"
---

> Author: Charley

Particle material (ShurikenParticleMaterial) is the type of material in the LayaAir engine that is dedicated to the particle system. Particle system is an important tool for the dynamic visual effects of games development, such as flame, smoke, explosion, magic effects. Particle matical defines the colour, taxture and blending of each particle, and is a key component of the particle system visual effects.

<span id="一粒子材质概述"></span>

## I. Particle Overview

<span id="11-粒子系统与粒子材质"></span>

### 1.1 Particle system and particles

Particle system consists of several modules, such as particle launchers, particle animations and particles renderer. The particle is active in particles renderer and controls the visual appearance of each particle face. In the LayaAir engine, particle system is used `ShurikenParticleSystem`, corresponding to the category of massials `ShurikenParticleMaterial`.

<span id="12-类继承关系"></span>

### 1.2 Type of succession

```
Material → ShurikenParticleMaterial
```

Property of particles is relatively streamlined and contains mainly colour, texture, texture and rewrite mode.

<span id="二属性详解"></span>

## II. PROPERTY DETAIL

<span id="21-颜色color"></span>

### 2.1 Colour

`color` Profile Sets the base colour of particles, type `Color`（RGBA. Colours are multiplied with texture colours to produce the final rendering colours.

In addition, particles were provided with colour-scale settings by channel:

| Methodology | illustrate |
|---|---|
| `colorR` | Set the R (red) fraction of colour |
| `colorG` | Set the G (green) fraction of colour |
| `colorB` | Set the B (Blue) fraction of colour |
| `colorA` | Set the A (optionality) fraction of the colour |

![](/zh/3.0/ide/materialeditor-2-1-4-1-1.png)
(Figure 2-1)

<span id="22-贴图texture"></span>

### 2.2  texture map （texture）

`texture` Property is used to set particles in texture texture map, type `BaseTexture`. The texture maps each particle on the surface and is the main component of the particle appearance.

Common particles textures include circular gradients (for sparks), smoke patterns, star light, sequence frame animations, etc.

![](/zh/3.0/ide/materialeditor-2-1-4-2-1.png)
(Figures 2-2)

<span id="23-纹理平铺和偏移tilingoffset"></span>

### 2.3 Texture Tiled and Offset (tilingOffset)

`tilingOffset` Process controls the number of repetitions and deviations of the texture, type `Vector4`.

The particles also provide a scale-by-volume setting:

| Methodology | illustrate |
|---|---|
| `tilingOffsetX` | Set U-direct texture repeats |
| `tilingOffsetY` | Set V-direction texture repeats |
| `tilingOffsetZ` | Set U-directed texture offset |
| `tilingOffsetW` | Sets the V-directed texture offset |

> Hint: When using a sequence frame texture, a specific frame area can be selected through the texture flattening and deflection.

<span id="24-渲染模式rendermode"></span>

### 2.4 Rendering mode renderMode

The particle material supports the following rendering mode:

| Render Mode | Constant | Value | illustrate |
|---|---|---|---|
| Transparent Mixed | `RENDERMODE_ALPHABLENDED` | 0 | Transparent blue mode, default mode, suitable for smoke, clouds, etc. |
| Coloured Mixed | `RENDERMODE_ADDTIVE` | 1 | The color mix is suitable for sparks, light effects, magic effects, etc. |

Visual differences between the two rendering modes:

- **Alpha Blend**: Particle colours are mixed with the background and multiple particles are added without infinity of colours. They are appropriate for fumes, dust, etc.
- **Colour Mixed (Additive)**: Particle colours are added to background colours, and multiple particles are added with a greater light. They are suitable for light effects such as flame, starlight, magic light, etc.

<span id="三属性汇总"></span>

## III. Summary

| Attributes | Type | illustrate |
|---|---|---|
| `color` | Color | Particle Colour |
| `colorR` | number | Colour R fractions |
| `colorG` | number | Colour G-points |
| `colorB` | number | Colour B fractions |
| `colorA` | number | Colour A-point |
| `texture` | BaseTexture | particle texture map |
| `tilingOffset` | Vector4 | Texture Tilt and Offset |
| `tilingOffsetX` | number | U-direction texture repeats |
| `tilingOffsetY` | number | V-direction texture repeats |
| `tilingOffsetZ` | number | U-texture offset |
| `tilingOffsetW` | number | V-texture offset |
| `renderMode` | number | Rendering mode (0 = transparent blend, 1 = colour mix) |

<span id="四代码示例"></span>

## Examples of codes

<span id="41-创建基础粒子材质"></span>

### 4.1 Creation of basic particles

```typescript
// Create particles
let particleMat = new Laya.ShurikenParticleMaterial();

// Set Colour (White)
particleMat.color = new Laya.Color(1.0, 1.0, 1.0, 1.0);

// Loading particles
Laya.loader.load("res/texture/particle.png").then((tex: Laya.Texture2D) => {
    particleMat.texture = tex;
});

// Set Rendering Mode to Transparent Mix
particleMat.renderMode = Laya.ShurikenParticleMaterial.RENDERMODE_ALPHABLENDED;

// Apply to particle system
let particleSystem = sprite3D.getComponent(Laya.ShurikenParticleRenderer);
particleSystem.sharedMaterial = particleMat;
```

<span id="42-火焰粒子材质"></span>

### 4.2 Flame particles

```typescript
let fireMat = new Laya.ShurikenParticleMaterial();

// Set the warm color
fireMat.color = new Laya.Color(1.0, 0.6, 0.2, 1.0);

// Load Flame
Laya.loader.load("res/texture/fire.png").then((tex: Laya.Texture2D) => {
    fireMat.texture = tex;
});

// Combining with colouring, producing glowing superimposed effects
fireMat.renderMode = Laya.ShurikenParticleMaterial.RENDERMODE_ADDTIVE;

particleRenderer.sharedMaterial = fireMat;
```

<span id="43-动态修改粒子颜色"></span>

### 4.3 Dynamic modification of particle colours

```typescript
let particleMat = new Laya.ShurikenParticleMaterial();

// Set colours by weight
particleMat.colorR = 0.5;
particleMat.colorG = 0.8;
particleMat.colorB = 1.0;
particleMat.colorA = 0.7;

// You can also dynamically modify while running
Laya.timer.frameLoop(1, this, () => {
    // Gradual effect from gradually changing colours
    let r = (Math.sin(Laya.timer.currTimer * 0.001) + 1) * 0.5;
    particleMat.colorR = r;
    particleMat.colorG = 1 - r;
});
```

<span id="五注意事项"></span>

## V. OBSERVATIONS

1. **Use with particle system**: particles need to be matched `ShurikenParticleRenderer` Component uses. particle system `ShurikenParticleRenderer.sharedMaterial` Property association.

2. **Rendering Mode Selection**: The light-emitting effects of flame, light-acting, etc. should be mixed by colour (Additive); the non-luminous effects of smoke, dust, etc. should be mixed transparently (Alpha Blended).

3. **Texture Format**: Particle texture usually uses the PNG format with the Alpha channel to achieve the transparent gradient effect on the particle edge.

4. **Colors with particle system**: Particle system itself has a color curve that changes with the life cycle. The color of the color is finally displayed when the color is multiplied with the color of the particle system, so the color of the color is suggested to be white and the color change is controlled by the particle system.

5. **Default MATERIAL Disable Changes**: `ShurikenParticleMaterial.defaultMaterial` is the default internal engine, developer should not be modified.
