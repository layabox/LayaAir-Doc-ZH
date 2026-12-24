---
title: "Description of the use of reflective probe functions"
description: "LayaAir 2.x tutorial on Description of the use of reflective probe functions."
slug: "layaair-ts/3d/light/reflection"
---

> Engine Version 2.9.0beta  Update:2020-11-02

A reflective probe is a solution used to simulate photometric information of objects around it, allowing the object to be exposed to photometric effects of the surrounding object or material. In short, it is intended to provide for a regional reflection function that can be achieved in different regions with different reflections.

## Functional description

Everyone knows that IBL environmental reflections in the PBR material of LayaAir are field-based, and that, prior to the absence of probes, all the reflective Cubes used by PBR material objects are derived from reflective Cubes, which are set by the scene settings, and from the ltcb or ltcb.ls files, which correspond to the LayaUnity plugin. Sets the code for the scene 3D reflections in the reflection properties of Scene3D.

With reflective probes, developers can bake different reflective sky boxes in different areas, thereby obtaining more and more reflective effects, as shown in the following graph:

![img](/zh/2.x/layaair-ts/3d-light-reflection-1-cb6cd808.png)  

And the Box Project reflection of reflective probes (detailed later) can in some cases increase the trueness of reflections and can have better scene effects, as shown in the following graph:

![img](/zh/2.x/layaair-ts/3d-light-reflection-2-f96f1735.png)  

## Import reflective probe using Unity plugins

The reflective probe function starts with the LayaAir engine 2.9.0beta, using 2.9.0beta or a higher version.

### Step one: import the model into the unit

Importing the LayaAir engine plugin into the Unity set-up, downloading the LayaAir engine unit plugin on the Laya network will be sufficient for direct import to Unity, which must be version 2.9.0 or more, and version 2018.4.x of Unity, which uses the relevant documents used in the reference plugin.

### Step 2: Set up reflective probe areas and reflective probe properties

To set up by region where reflective probes are needed, create an empty node directly in unity and add a Reflection Probe component to the empty node of Inspéctor, as shown in the figure below:

![img](/zh/2.x/layaair-ts/3d-light-reflection-3-88cd20ca.png)  

Any number of reflectors could be added to the scene, as illustrated below, and two reflectors could be added to the scene.

![img](/zh/2.x/layaair-ts/3d-light-reflection-4-469cb928.png)  

In the LayaAir engine, the reflective probe Type only supports.`Baked`Modes and`Custom`. Also, because the number of photo slots is very stressful for small games, the LayaAir engine does not have a reflective probe (mixed mode) support, but a simple simple and off mode. The other Unitity reflective probe properties, which are supported in the LayaAir engine, are all the properties that support export use.

![img](/zh/2.x/layaair-ts/3d-light-reflection-5-338e22d6.png)   

Some conventional properties are not described here, highlighting Box Implementation (whether box deflection is supported), an option that allows for the creation of reflective cubes at a limited distance from probes, allowing objects to reflect different sizes, depending on their distance from the wall of the Cubes. The size of the surrounding Cubes is determined by the probe effect area. For example, if a probe is reflected inside the room, the size of the set should be matched to the size of the room.



The effect of opening and closing the Box Project is shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-light-reflection-6-22f7ce72.png) 

When we set the properties, we can move on.



### Step three: bake reflectors

What needs to be noted is that, like the whole picture,**The reflectors only reflect static objects.**, so the object that requires reflection is first set as a static object.

So we can just click on the bottom of the reflector panel, the Baker button.

Or, at Windows -- -- >Rendering -- >Lighting Settings opens the Lighting panel and clicks on the bottom Generate Lighting button.

Then you can export the scene. Load it directly in LayaAir.`.ls`The document will make it easy to see the reflective probe scene that you've built.

>  In the current version, the object using the reflector probe cannot be static and instance dynamically combined, and future engine versions will be optimized.



## A little tip

Note: The first time a newcomer makes a small mistake of using an empty object where the reflector component is located as an object. In fact, it is not possible to see it in the scene for ease of operation and not during operation. So, if you want to see the effect of the reflector, you can create an object within the mirror probe that makes material transparency the highest possible).
