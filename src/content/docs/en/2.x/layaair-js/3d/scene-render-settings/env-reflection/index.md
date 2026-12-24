---
title: "Scene Environmental Reflection"
description: "LayaAir 2.x tutorial on Scene Environmental Reflection."
slug: "layaair-js/3d/scene-render-settings/env-reflection"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

There are two kinds of scene environment reflection, sky box reflection and custom reflection. If you want to have reflective effect, you must have no reflective material in Shader. The default BlinnPhong does not support it. The PBR material supports environmental reflection. More about environmental reflection is recommended to be set up in Unity before exporting.

Skybox Reflections: Direct Reflections refer to material reflections directly from the current environment of the celestial sphere. This is not yet implemented and will be supported in subsequent versions.

#### How to use Unity to set up environmental reflection

First, let's look at a material ball we have prepared.

![](/en/2.x/layaair-ts/3d-scene-render-settings-env-reflection-1-710259b8.png)<br> (Figure 1)

In this material ball, we use PBR standard material provided by LayaAir3D. In the settings we checked`Enable Reflection`Whether to turn on the environmental reflection option, and in order to better observe the environmental reflection effect, we will material the`MetallicGloss`Maximum metallicity. After setting up, we add an object to the material ball.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-reflection-2-3ddf87ad.png)<br> (Figure 2)

Then we add sky boxes to the scene. open**Window**--**Lighting**--**Setting**Interface.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-reflection-3-73a4ff07.png) < br > (fig. 3)

Set up the Skyball Material of the Environment, and then`Environment Reflections`Source in environmental reflection is set to Custom custom reflection. Cubemap selects the cubemap of the current sky sphere.

Once set up, you can see the effect in Unity, and then export it for use.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-reflection-4-db0086bd.png)<br> (Figure 4)

#### Setting up environmental reflection with code

This section of code is excerpted from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Scene3D&name=EnvironmentalReflection))


```js

//Sets the reflective mode of the scene (globally valid) and the default reflection mode of the scene is also thecustom mode
scene.reflectionMode = Laya.Scene3D.REFLECTIONMODE_CUSTOM;

//Sky Box
Laya.BaseMaterial.load("res/threeDimen/skyBox/DawnDusk/SkyBox.lmat", Laya.Handler.create(null, function(mat) {
    //A Sky Box Renderer to get the camera
    var skyRenderer:SkyRenderer = camera.skyRenderer;
    //Set skyboxesmesh
    skyRenderer.mesh = Laya.SkyBox.instance;
    //Set the sky box material
    skyRenderer.material = mat;
    //Set up a reflection tab of the scene
    scene.customReflection = mat.textureCube;
    //Set exposure intensity
    var exposureNumber:Number = 0;
    mat.exposure = 0.6 + 1;
}));

.....

//Load Mesh
Laya.Mesh.load("res/threeDimen/staticModel/teapot/teapot-Teapot001.lm", Laya.Handler.create(null, function(mesh) {
    teapot = scene.addChild(new Laya.MeshSprite3D(mesh));
    teapot.transform.position = new Laya.Vector3(0, 1.75, 2);
    teapot.transform.rotate(new Laya.Vector3(-90, 0, 0), false, false);
}));

//Example PBR material
var pbrMat = new Laya.PBRStandardMaterial();
//Turn on the material's reflection.
pbrMat.enableReflection = true;
//Set the metal size of the material to as high a point as possible and reflect more clearly
pbrMat.metallic = 1;

//Load Textures
Laya.Texture2D.load("res/threeDimen/pbr/jinshu.jpg", Handler.create(null, function(tex){
    //pbrMat.albedoTexture = tex;
    teapot.meshRenderer.material = pbrMat;
}));
```


![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-reflection-5-9ca59abb.png)<br> (Fig. 5)
