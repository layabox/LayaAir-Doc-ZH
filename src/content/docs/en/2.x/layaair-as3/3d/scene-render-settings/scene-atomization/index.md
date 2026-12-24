---
title: "Scene atomization"
description: "LayaAir 2.x tutorial on Scene atomization."
slug: "layaair-as3/3d/scene-render-settings/scene-atomization"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

The atomization effect plays an important role in the project. The atomization effect is equivalent to the effect of opening the atmosphere. It looks hazy and makes the scene more real. LayaAir 3D engine can set Fog Visibility Distance (equivalent to concentration) and fog color of the scene. Proper use of atomization can not only improve the performance of the game, but also increase the experience of the game.

#### Setting Scene Atomization Using Unity

Find it in Lighting Light Rendering Settings`Other Setting` 

[] (IMG / 1. PNG) < br > (Figure 1)

First check the atomization properties, and then adjust the color of the atomization.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-scene-atomization-2-8004231d.gif) <br> (Figure 2)

After setting it up, you can pull the camera closer or farther to see the effect. As shown in Figure 3 of the effect:

![](/zh/2.x/layaair-ts/3d-scene-render-settings-scene-atomization-3-12da9fae.gif) < br > (fig. 3)

#### Setting up environment atomization with code


```typescript

//Fog code
scene.enableFog = true;
//Set the color of the fog
scene.fogColor = new Vector3(0,0,0.6);
//Sets the starting position for fogging, as opposed to the distance of the camera
scene.fogStart = 10;
//Sets the distance where the fog is strongest.
scene.fogRange = 40;
```


Effect display (Figure 4):

![](/zh/2.x/layaair-ts/3d-scene-render-settings-scene-atomization-4-db745c13.png)<br> (Figure 4)
