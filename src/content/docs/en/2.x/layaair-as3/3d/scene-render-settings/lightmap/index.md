---
title: "Illumination map"
description: "LayaAir 2.x tutorial on Illumination map."
slug: "layaair-as3/3d/scene-render-settings/lightmap"
draft: true
---

##### *version :2.7.0beta Update:2020-6-11*

In the 3D game scene, projective and color effects based on the immediate rendering of lights and models are very energy-consuming. Especially on mobile platforms, mobile phones have a weak card function, and if they are fully used, the performance costs are very high, and the game becomes Caden.

The picture is designed to solve the problem, and the advantage is that the static scenes can be made more real, rich and stereo by less performance consumption. The disadvantage is that the dynamic light cannot be processed in real time.

The light graph suggests that it should be exported after the unity3D editor bakes the light image. When you load the scene, the engine automatically loads the light image, so that the scene can be previewed in Unity.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-1-f8839da2.png)<br>(Figure 1) Unused photo stickers

![](/zh/3.0/basics/3d-beginner-7-4.png)<br>(Figure 2) Use of photograms



## **Matters to be noted when exporting:**

### 1. About Lighting -- setting

**1.** Environment light only supports the Bakerd type

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-3-82edf651.png)<br>(Figure 3)

**Note:**

Yes. **2.5.0** The only thing I've ever supported was Bug. **Realtime** The pattern, and the remodeling of baking, will lead to a better overall view.

Yes. **2.5.0** The problem has been repaired since then.



**2.**Light settings in scene settings **Directional Mode** (Direactional and Non-Diractional, supported in the LayaAir2.60 version and subsequent versions, with versions before 2.6.0 supporting only Non-Diractional).

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-4-32738b61.png)<br>(Figure 4)



### #2. About GameObject Settings

GameObject, which bakes a picture of light, needs to check the state.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-8-84f5697c.png)<br>(figure 8)



### #3. About Build Setting

Developers using version 2.5.0 may ignore the provision.

In a version before the LayaAir plugin 2.5.0, use Unity 2018 **Lightmap Encoding** Support only **Normal Quality** 。

The new version already supports the default.**High Quality** Mode.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-5-8822aa87.png)<br>(Figure 5)

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-6-c566d75e.png)<br>(Figure 6)

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-7-204398ea.png)<br>(figure 7)



### 4. Settings for lights

The light that bakes the light will need to be set **mode** Yes. **Baked** Mode

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-9-762c82b0.png)<br>(Figure 9)



## **Simple baked light:**

The advantages of a light map are remarkable, but it may still require professional art to do it. It's a simple example of how to bake.

#### 1. Adjustment of the performance of the scene

First, we need a scene where we adjust the lights to the right level (figure 10).

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-10-81d6e25c.png)<br>(Figure 10) Add a good light and adjust to what you need.

#### 2. Breading scene

After adjusting the light, we turn it on. **Lighting Setting** Panel, change **Environment** Medium **Ambient Mode** Yes. **Baked** Mode. We don't have a tick here. **Realtime Lighting** So there's only one reason. **Baked** mode. Click when set. **Generate Lighting** Start baking scenes.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-11-ca4c477b.png)<br>(Figure 11) 

When you start baking, we can see the current baking at the lower right corner of Unity.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-12-4bfeeba2.png)<br>(figure 12)

Once the bake is finished, the scene can be directly exported and the effects can be seen in LayaAir.

The image of the scene after the baking in Unity:

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-13-2c7235a6.png)<br>(figure 13)

The view after the baking in LayaAir is previewed:

![](/zh/2.x/layaair-ts/3d-scene-render-settings-lightmap-14-a12c5868.png)<br>(Figure 14)
