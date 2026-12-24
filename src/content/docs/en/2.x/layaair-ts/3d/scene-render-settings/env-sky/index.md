---
title: "Scene sky"
description: "LayaAir 2.x tutorial on Scene sky."
slug: "layaair-ts/3d/scene-render-settings/env-sky"
---

##### *version :2.7.0beta   Update:2020-6-11*

The Sky Box is a visual technique that makes the scene look wider, wraps the camera's eyes in a 360-degree closed texture. Here we simply show the skybox to use, and the sky box will follow. **The Sky of Layaair3D** Lectures.

### How to use Unity to set the environment sky

At Lighting's. `Scene` Scene tab, find out what's in Environment`SkyBox Material`The sky box material this item.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-sky-1-3731ff57.png)<br>(Figure 1)

**Note** : The material used must be the Shader under Layair3D-Sky;

Just drag into the sky box material that you have pre-prepared yourself. (Or click on the right button, choose the sky box material that you have pre-prepared yourself.)

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-sky-2-628a57b5.gif)<br>(Figure 2)

When set, you can export the sky box.

### Use code to set the sky

```typescript
var camera = scene.getChildByName("Main Camera");
//Add camera mobile control script
camera.addComponent(CameraMoveScript);

//Load camera sky box material
Laya.BaseMaterial.load("res/threeDimen/skyBox/skyBox1/SkyBox.lmat", Laya.Handler.create(null, function(mat) {
    var skyRenderer = camera.skyRenderer;
    skyRenderer.mesh = Laya.SkyBox.instance;
    skyRenderer.material = mat;
}));
```

The effects are as follows (figure 3):

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-sky-3-7e2e6909.png)<br>(Figure 3)

The sky box used above is a six-picture sky box, and LayaAir has supported the panorama box set in Unity.

**Use Unity's Panorama Box**

1. Create a Madrid named LayPanorama SkyBox Material under the Assets resource path of Unity.

Selects Shader as Layair/Sky/PanoRAMic on the Inspect panel. Selects the texture of the Sphelic (HDR) and selects a picture of the HDR sky box panorama_512.hdr。

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-sky-layapanoramaskyboxmaterial-3100d724.jpg)

The sky box material is used in the scene configuration. Open Windows->Rendering->Lighting Settings.

Environment->Skybox Mateial selects the body of the sky box to be used.

![](/zh/2.x/layaair-ts/3d-scene-render-settings-env-sky-skyset-cbf3573a.jpg)

4. When resources are exported, no additional configuration is required, the panoramic sky box is exported, and when site files are loaded, the panoramic sky box will be loaded together.
