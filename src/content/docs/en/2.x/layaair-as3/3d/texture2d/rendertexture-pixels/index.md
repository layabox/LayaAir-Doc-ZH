---
title: "RenderTexture Pixel Reading"
description: "LayaAir 2.x tutorial on RenderTexture Pixel Reading."
slug: "layaair-as3/3d/texture2d/rendertexture-pixels"
draft: true
---

##### *version :2.1.0   Update:2019-5-25*

In the past, Render Texture was used to render "cameras" in real time. But a lot of times I need to "take" a picture like a camera, so we can use RenderTexture.`getData`Pixel reading interface realizes the function of "photographing".

![](/zh/2.x/layaair-ts/3d-texture2d-rendertexture-pixels-1-35e88d09.png)<br> (Figure 1)

The following code comes from the official example (demo address):


```typescript

//Logical to do after button press
//Passes the camera's rendering target as texture to BlinnPhong material.
(renderTargetObj.meshRenderer.material as BlinnPhongMaterial).albedoTexture = renderTargetCamera.renderTarget;
var boxMaterial:BlinnPhongMaterial = box.meshRenderer.material as BlinnPhongMaterial;
//Get texture for blinnPhong material
var tex:Texture2D = boxMaterial.albedoTexture as Texture2D;
//Get pixel data from the camera rendering target, default that the color of the reder Target is RGBA
var out:Uint8Array = new Uint8Array(2048*2048*4); 
renderTargetCamera.renderTarget.getData(0, 0, 2048, 2048, out);
//Set texture filled pixels
tex.setPixels(out);
```


After we start rendering, we can adjust the angle of view to see the effect of the photograph.

![](/zh/2.x/layaair-ts/3d-texture2d-rendertexture-pixels-2-83d5ca38.gif) <br> (Figure 2)
