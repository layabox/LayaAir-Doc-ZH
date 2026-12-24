---
title: "Add Include"
description: "LayaAir 2.x tutorial on Add Include."
slug: "layaair-as3/3d/shader3d/add-include"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-9*

When building a more complex Shader, developers may build a tool bank to facilitate their own follow-up development. `addInclude` Reciprocal library.

If you want to quote, you can add the reference using the code below.

**Note:**Quote Needs `addPass`Before

> Adds the library cited by Include.

```typescript
Shader3D.addInclude("Lighting.glsl", __INCLUDESTR__("files/Lighting.glsl"));

Shader3D.addInclude("ShadowHelper.glsl", __INCLUDESTR__("files/ShadowHelper.glsl"));

Shader3D.addInclude("BRDF.glsl", __INCLUDESTR__("files/PBRLibs/BRDF.glsl"));

Shader3D.addInclude("PBRUtils.glsl", __INCLUDESTR__("files/PBRLibs/PBRUtils.glsl"));

Shader3D.addInclude("PBRStandardLighting.glsl",__INCLUDESTR__("files/PBRLibs/PBRStandardLighting.glsl"));

Shader3D.addInclude("PBRSpecularLighting.glsl",__INCLUDESTR__("files/PBRLibs/PBRSpecularLighting.glsl"));

Shader3D.addInclude("Colors.glsl", __INCLUDESTR__("files/postProcess/Colors.glsl"));

Shader3D.addInclude("Sampling.glsl", __INCLUDESTR__("files/postProcess/Sampling.glsl"));

Shader3D.addInclude("StdLib.glsl", __INCLUDESTR__("files/postProcess/StdLib.glsl"));
```

It should be noted that the same library file can only be reported wrong once.
