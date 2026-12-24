---
title: "LayaAirIDE 2.4.0 release notes"
description: "LayaAirIDE 2.4.0 release notes"
slug: "log/layaairide/2-4-0"
draft: true
---

This version updates the corresponding public article note:

[https://mp.weixin.qq.com/s/hxVEwiyJgxZvKSMb2cS5Pw](https://mp.weixin.qq.com/s/hxVEwiyJgxZvKSMb2cS5Pw)

## 3D

- **Repair bug**

   Fixing Mesh to change cap data without BUG

   Rehabilitation of Primitive Mesh.CreateQuad()BUG

   Fix macro definition compiles BUG

   Initialization of BUG by coordinates of Physics Component

   Fix Script3D scriptonEnable()/onDisable()BUG

   Fix static and post-Mesh Legal Line abnormally bug

   Restoration of CollisionUtils.interstsRay AndPlaneRD and CollisionUtils.interstsRay AndPlaneRP functions BUG

   Fixing the wrong BUG after opening the eight-fork tree crop

   Error repairing PBR material shadow effect

   The background color was lost when the camera turned on HDR and ClearFlag was DepthOnly

   Fixing warnings for texture compressed pictures

- **Optimize Add**

   Optimize memory occupancy when camera.normalizedViewport is less than (0,0,1,1)

   Animator Play State adds animator State properties

   Adding the Cameron ClearFlags list to make it clearer

   Mesh add IndexFormat.UInt32 index format

   Add Shader3D. debugShaderVariantCollection Properties

   Open Material Materials

- **3D physics**

   The size of the inm version of the physical library was reduced by approximately 55 per cent: 987K->450K

   The size of the js version of the physical library decreased by approximately 48 per cent: 1496K->780K   

   js version of the physics library supports automatic growth memory

- **3DUnity**

   Reduce particle file sizes

   Support for Export Index to UInt32 Mesh

   Fixing the bug that failed to export the model because the quadratic number was invalid

   The preview mechanism has been optimized and is not reloaded at each preview.

   Adds a hint when the picture cannot be exported in the iOS platform environment.

   Add animated PlayOnWake to the judgement that developers can control whether to play animation by default.

## IDE

   Support micro-engine plugins

   Remove built-in vscode

   Post micromail, QQ, 100 degrees, release page to select the platform configuration file

   Recycled reference adjusted to warmning (log output), with a more friendly hint

   Provision of es6-posts5 functions for unsupported es6 environments (not recommended if required)

   Get rid of them._Node in the new project_modules

   The layaair2-cmd has been matched to the latest release and will be updated as the release function is updated.
