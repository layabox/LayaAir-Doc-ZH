---
title: "LayaAirIDE 2.10.0 release notes"
description: "LayaAirIDE 2.10.0 release notes"
slug: "log/layaairide/2-10-0"
draft: true
---

This version updates the corresponding article for the public number:

https://mp.weixin.qq.com/s/kvoazE-pD2fFSGRvo8rJMA

## 3D：

   Support dynamic Shaderpass

   Add the drawRenderTextureByScene interface in camera to intercept the rendering of non-scenario node cameras

   Image limit modified from 8 to support maximum picture

   Adding a picture of the light image of DirectLightMap to allow for a more sophisticated baked effect in conjunction with the legal line.

   Add depth piping lines Deepth, DeepthNomal.

   Increase the late processing of Enable parameters and optimize the late processing process

   The dragtailreset method leads to a statistical error on the stat panel

   Supports loading and use of gltf models.

   Supports the loading of the cell phone QQcm show gltf model using the following documents:https://ldc2.layabox.com/doc/?nav=zh-ts-5-5-1

   Animated animate adds attribute protection to restore attribute to the Null bug

   I'll call two times when I fix Script3D at Destroy.

   Fixing Id in some little touchs is an disorderly value resulting in 3DInput bugs

   Noormalized TimePlayTime values when Animator calls play method

   Fixing the bugs of DrawMesh's shader when Camera.enableBuiltInRenderTexture is True

   DrawRender twice to restore Camera.enableBuiltInRenderTexture to True

   Fixing the render bug under the View mode of TrailSprite3D

   Fixing physical impact accuracy bugs

   Lights soft-shade spot sampling when multiple lights are restored

   Optimize loading of gltf files


## 2D:

   Repair of 2D physical motorjoint.angularoffffset initialization problems

   Fix the type of error that Loader loads the atlas to open texture compression

   The cache test for textureMap was removed from Loader.load execution.

   The debugtool attribute could not be updated.

## Unity plugin:
   Fix known bugs

   AO, auto-lighting

   Precaution Bones Animation, rendering node level path may lead to the wrong bug

## IDE:

   Update adapter

   Update 3D Physicsdemo

   Fix OPPO pack and drop rpk bug

   Repair of the micro-letter open domain project bug

   No useless lata.js bugs were deleted from the repair ass project
