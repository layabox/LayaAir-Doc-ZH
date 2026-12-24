---
title: "Use of Target Texture"
description: "LayaAir 2.x tutorial on Use of Target Texture."
slug: "layaair-js/3d/camera/rendertarget"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

Target texture refers to the camera.**RenderTarget**Attribute. It places the camera's view on a texture that can be applied to another object. This makes it easy to create mirrors, monitor cameras and other effects. Notice that the camera using this property disables rendering to the screen.

The code for the example we used here（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Camera&name=RenderTargetCamera)) Camera is the scene rendering camera, renderTarget Camera is the camera that opens the RenderTarget attribute.


```typescript

//Set Target Texture
renderTargetCamera.renderTarget = new Laya.RenderTexture(2048, 2048);
//Set Order
renderTargetCamera.renderingOrder = -1;
```


In LayaAir engine, the order of rendering is smaller, the priority of rendering is higher.


```typescript

//Get pre-positioned screens in the scene
var renderTargetObj = scene.getChildAt(0).getChildByName("RenderTarget");
//Gives the target texture value to the screen after the button is clicked.
this.changeActionButton.on(Laya.Event.CLICK, this,function() {
    //Set the texture of the grid elves
	renderTargetObj.meshRenderer.material.albedoTexture = renderTargetCamera.renderTarget;
 });
```


![](/zh/2.x/layaair-ts/3d-camera-rendertarget-1-879eca5c.png)<br> (Figure 1) before the button is clicked

![](/zh/2.x/layaair-ts/3d-camera-rendertarget-2-120ef2f2.png)<br> (Figure 2) After clicking the button
