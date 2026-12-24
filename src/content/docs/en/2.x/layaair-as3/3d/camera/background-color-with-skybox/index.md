---
title: "Camera Background and Sky Box"
description: "LayaAir 2.x tutorial on Camera Background and Sky Box."
slug: "layaair-as3/3d/camera/background-color-with-skybox"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

#### Background color

In 3D scene, background color is controlled by camera, and the background color in 3D space is changed by setting clearColor attribute of camera. The color is assigned and adjusted by three-dimensional vector Vector 3 (red, green, blue), and the engine is set to pure black by default.


```typescript

//Cameras are clearly marked, with fixed colours
camera.clearFlag = BaseCamera.CLEARFLAG_SOLIDCOLOR;	
//Set background color
camera.clearColor = new Vector4(0.5,0.5,0.6,1);
```


#### Sky box

In most scenarios, sky visions, such as blue sky and white clouds, dusk and stars, are needed. In LayaAir 3D engine, sky box is created by adding SkyBox to camera attributes.

But if the camera uses orthographic projection, sky box will not achieve the desired effect, developers can try.

Skybox is made up of a cube model and six seamless texture maps, which is somewhat similar to 360 panoramic maps. With the rotation of the viewing angle, we can see that there are prospective effects in all directions.


```typescript

//Sky Box Code
BaseMaterial.load("res/threeDimen/skyBox/skyBox1/skyBox.lmat", Handler.create(this, function(mat:BaseMaterial):void {
    //Set camera clean marking to sky box
    camera.clearFlag = BaseCamera.CLEARFLAG_SKY;
    //A Sky Renderer to get the camera
    var skyRenderer:SkyRenderer = camera.skyRenderer;
    //Creates the mesh of the sky box
    skyRenderer.mesh = SkyBox.instance;
    //Set the sky box material
    skyRenderer.material = mat;
}));
```


![](/zh/2.x/layaair-ts/3d-camera-background-color-with-skybox-1-e8bb9fe6.png)<br> (Fig. 1) Skybox

>**Be careful:**When using background colors and sky boxes, be sure to ensure Camera's`clearFlag`Clear the tag attribute, corresponding to the effect you need.
