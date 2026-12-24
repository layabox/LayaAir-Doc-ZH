---
title: "Unity resource export plugin - export particles"
description: "For the purpose of quickly exporting Unity particles to LayaAir-IDE, the Unitity resource export plugin supports the export of particle system from Unitity. However, the particle system that LayaAir carries is not a particle system that supports the particles after Unite exports, so that Uniti exported particles can only be used in the CPU particle system."
slug: "ide/layapackage/enterprise/cpuparticle/unitycpupartical"
draft: true   # 废弃：自导入起从未进入导航且零入链，内容已过时，暂不对外输出（删除本行即可恢复）
---

## 1. Introduction

To achieve rapid export of Unity particles to LayaAir-IDE, [Unity resource export plug-in](/3d/advanced/unity/) supports the export of particle system from Unitity. However, the particle system that LayaAir carries with itself is not the same structure as Unity, and does not support the post-Unity exports particles, so Unity exports particle resources can only be used in [CPU particle system](/ide/layapackage/enterprise/cpuparticle/).

The particle is exported by the same way as other resources export by clicking on the process [Here.](/3d/advanced/unity/).

It is important to note that if a custom shader is used in Unity, then before exporting, it is necessary to manually convert unityshader to lashader, so that the post-export particle shader will have the right effect.



## II. Export parameters

### 2.1 Export of Curve Edit Panel Data

In Unity plugin `ParticleSystemData.cs`:

- The writeminmaxcurveData method can be found. MinmaxCurve describes the change between the minimum and the max curves:

Constant: individual constants;

Curve: a single curve; 

TwoCurves: 2 random values between curves;

TwoConstants: Random values between 2 constants;

- There is also the writeminMaxGradientData method, where MinMaxGradient describes the change between two colors:

Color: Single colour;

Gradient: Gradient colours;

TwoColors: Random between two colours;

TwoGradients: 2 random between colour gradients;



### 2.2 Resolution of functional modules

In the plugin `ParticleSystemData.cs`, the GetParticleSystem method uses the whole process.

```c
    public static JSONObject GetParticleSystem(ParticleSystem particleSystem, bool isOverride, NodeMap map, ResoureMap resMap)
    {
        JSONObject compData = JsonUtils.SetComponentsType(new JSONObject(JSONObject.Type.OBJECT), "ParticleSystem", isOverride);
        writeBaseNode(particleSystem, compData);
        writeEmission(particleSystem, compData);
        writeShape(particleSystem, compData,map, resMap);
        writeVelocityOverLifetime(particleSystem, compData);
        writeSizeOverLifetime(particleSystem, compData);
        writeForceOverLifetime(particleSystem, compData);
        writeRotationOverLifetime(particleSystem, compData);

        writeLimitVelocityOverLifetime(particleSystem, compData);
        writeColorOverLifetime(particleSystem, compData);
        writeColorBySpeed(particleSystem, compData);
        writeSizeBySpeed(particleSystem, compData);
        writeRotationBySpeed(particleSystem, compData);
        writeInheritVelocity(particleSystem, compData);
        writeNoise(particleSystem, compData);
        writeTextureSheetAnimation(particleSystem, compData);
        writeSubEmittersModule(particleSystem, compData, map);

        return compData;
    }
```

The following is a description of the various modules that have been exported:

- The basic module of the writeBaseNode analysis corresponds to the "general" in LayaAir-IDE, the correspondence between Unity (left) and LayaAir (right), as shown in figure 2-1.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-1.png" alt="2-1" style="zoom: 60%;" />

(Figure 2-1)

- The problem Emission module is interpreted to correspond to the "launch" in LayaAir-IDE, the correspondence between Unity (up) and LayaAir (down) as shown in figure 2-2.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-2.png" alt="2-2" style="zoom:80%;" />

(Figures 2-2)

- (a) Writer Shape deconstructs the Shape module to the "form" in LayaAir-IDE, the correspondence between Unity (left) and LayaAir (right), as shown in figure 2-3.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-3.png" alt="2-3" style="zoom:67%;" />

(Figures 2-3)

- (a) The WorldValocity Over LifeTime module, which is the "life cycle-speed change with life cycle" in LayaAir-IDE, is interpreted by the ratio of Unity (up) to LayaAir (down) as shown in Figure 2-4.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-4.png" alt="2-4" style="zoom:67%;" />

(Figures 2-4)

- The `life cycle-limitation speeds' in LayaAir-IDE are the "life cycle changes with life cycle", the correspondence between Unity (up) and LayaAir (down), as shown in Figure 2-5.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-5.png" alt="2-5" style="zoom:67%;" />

(Figures 2-5)

- (a) The relationship between Unity (above) and Layair (lower), as shown in figures 2-6.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-6.png" alt="2-6" style="zoom:67%;" />

(Figures 2-6)

- The worldForceover Lifetime module is interpreted as "life-cycle-force changes with life-cycle changes" in LayaAir-IDE, the correspondence between Unity (up) and LayaAir (down) as shown in figure 2-7.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-7.png" alt="2-7" style="zoom:67%;" />

(Figures 2-7)

- (a) The correspondence between Unity (up) and LayaAir (down), as shown in figures 2-8, is the interpretation of the Rotation Over Life Module, which corresponds to the Life Cycle-Rotual Rotation with Life Cycles in Layair-IDE.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-8.png" alt="2-8" style="zoom:67%;" />

(Figures 2-8)

- (b) The `life cycle-rotation-pacing' in LayaAir-IDE, the correspondence between Unity (up) and LayaAir (down), as shown in Figure 2-9.

![2-9](/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-9.png)

(Figures 2-9)

- Writer Size Over Lifetime, parsing the Size over Lifetime module, corresponds to the Life Cycle-Sizing Change with Life Cycle in LayaAir-IDE, the correspondence between Unity (up) and LayaAir (down) as shown in figure 2-10.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-10.png" alt="2-10" style="zoom:67%;" />

(Figure 2-10)

- (a) The `life cycle - size - with speed change' in LayaAir-IDE, the correspondence between Unity (up) and LayaAir (down), as shown in figure 2-11.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-11.png" alt="2-11" style="zoom:67%;" />

(Figure 2-11)

- The mobilisation of the Color over Lifetime module is interpreted by the writeColorOverLifetime module, which corresponds to "life cycle-colour with life cycle" in LayaAir-IDE, the correspondence between Unity (up) and LayaAir (down) as shown in figure 2-12.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-12.png" alt="2-12" style="zoom:67%;" />

(Figure 2-12)

- WriterBySpeed interprets the Color by Sped module, which corresponds to the "life cycle-colour changes with speed" in LayaAir-IDE, the correspondence between Unity (up) and LayaAir (down) as shown in figure 2-13.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-13.png" alt="2-13" style="zoom:67%;" />

(Figure 2-13)

- (b) The textTexttureSheetAimation module, which is the "texturemap animation" in LayaAir-IDE, is interpreted by the correspondence between Unity (up) and LayaAir (down) as shown in figures 2-14.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-14.png" alt="2-14" style="zoom:67%;" />

(Figures 2-14)

- (a) The write Noise module, parsing the "diplomatic" of LayaAir-IDE, the correspondence between Unity (left) and LayaAir (right), as shown in figures 2-15.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-15.png" alt="2-15" style="zoom:67%;" />

(Figures 2-15)

- (a) The relationship between Unity (up) and LayaAir (down), as shown in figures 2-16, is the solution to the SubEmitters module, which corresponds to the "sub-launcher" in LayaAir-IDE.

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-2-16.png" alt="2-16" style="zoom:67%;" />

(Figures 2-16)



### 2.3 Rendering module parameters

The particle rendering was done by GetParticleSystemRneder, the correspondence between Unity (left) and LayaAir (right), as shown in figure 3-1.

```c
 public static JSONObject GetParticleSystemRneder(ParticleSystemRenderer renderer, bool isOverride,ResoureMap map)
    {
        JSONObject compData = JsonUtils.SetComponentsType(new JSONObject(JSONObject.Type.OBJECT), "ParticleSystemRenderer", isOverride);
        compData.AddField("renderMode", (int)(object)renderer.renderMode);
        compData.AddField("sortMode", (int)(object)renderer.sortMode);
        compData.AddField("alignment", (int)(object)renderer.alignment);
        compData.AddField("material", map.GetMaterialData(renderer.sharedMaterial));
        compData.AddField("cameraVelocityScale", renderer.cameraVelocityScale);
        compData.AddField("velocityScale", renderer.velocityScale);
        compData.AddField("lengthScale", renderer.lengthScale);
        if (renderer.mesh)
        {
            compData.AddField("sharedMesh", map.GetMeshData(renderer.mesh, renderer));
        }
        compData.AddField("pivot", JsonUtils.GetVector3Object(renderer.pivot));
        return compData;
    }
```

<img src="/zh/3.2/ide/layapackage-enterprise-cpuparticle-unitycpupartical-3-1.png" alt="3-1" style="zoom:67%;" />

(Figure 3-1)

























