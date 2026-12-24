---
title: "Scene atomization"
description: "LayaAir 2.x tutorial on Scene atomization."
slug: "layaair-js/3d/scene-render-settings/scene-atomization"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*


The fogging effect plays an important role in the project, and the fogging effect is equivalent to the opening of the atmosphere, and it seems to have a cynic effect that makes the scene more real. The LayaAir 3D engine can set the fog visible distance (equivalent to the concentration) and the color of the fog effect of the scene. The mist is used properly to enhance not only the performance of the game, but also to increase the experience of the game.

#### Setting Scene Atomization Using Unity

Find it in Lighting Light Rendering Settings`Other Setting` 

[] (img/1.png)<br> (Figure 1)

First, check the atomization properties and adjust the atomization color.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-scene-atomization-2-8004231d.gif) <br> (Figure 2)

After setting it up, you can pull the camera closer or farther to see the effect. As shown in Figure 3 of the effect:

![](/zh/2.x/layaair-ts/3d-scene-render-settings-scene-atomization-3-12da9fae.gif) < br > (fig. 3)

#### Setting up environment atomization with code


```typescript

//Fog code
scene.enableFog = true;
//Set the color of the fog
scene.fogColor = new Laya.Vector3(0,0,0.6);
//Sets the starting position for fogging, as opposed to the distance of the camera
scene.fogStart = 10;
//Sets the distance where the fog is strongest.
scene.fogRange = 40;
```


Effect display (Figure 4):

![](/zh/2.x/layaair-ts/3d-scene-render-settings-scene-atomization-4-db745c13.png)<br> (Figure 4)
