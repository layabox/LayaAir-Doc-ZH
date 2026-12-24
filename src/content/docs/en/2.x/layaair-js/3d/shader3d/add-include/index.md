---
title: "Add Include"
description: "LayaAir 2.x tutorial on Add Include."
slug: "layaair-js/3d/shader3d/add-include"
draft: true
---

##### *version :2.7.0   Update:2020-6-9*

When building a more complex Shader, developers may build a tool bank to facilitate their own follow-up development. `addInclude` Reciprocal library.

If you want to quote, you can add the reference using the code below.

**Note:**Quote Needs `addPass`Before

> Import file with reference

```typescript
let LightingGLSL = `...这里面是Shader源码`;
let BRDFGLSL = `...这里面是Shader源码`;
let PBRSpecularLightingGLSL = `...这里面是Shader源码`;
let PBRStandardLightingGLSL = `...这里面是Shader源码`;
let PBRUtilsGLSL = `...这里面是Shader源码`;
let ColorsGLSL = `...这里面是Shader源码`;
let ShadowHelperGLSL = `...这里面是Shader源码`;
let SamplingGLSL = `...这里面是Shader源码`;
let StdLibGLSL = `...这里面是Shader源码`;
```

> Adds the library cited by Include.

```typescript
Laya.Shader3D.addInclude("Lighting.glsl", LightingGLSL);
Laya.Shader3D.addInclude("ShadowHelper.glsl", ShadowHelperGLSL);
Laya.Shader3D.addInclude("BRDF.glsl", BRDFGLSL);
Laya.Shader3D.addInclude("PBRUtils.glsl", PBRUtilsGLSL);
Laya.Shader3D.addInclude("PBRStandardLighting.glsl",PBRStandardLightingGLSL);
Laya.Shader3D.addInclude("PBRSpecularLighting.glsl",PBRSpecularLightingGLSL);
Laya.Shader3D.addInclude("Colors.glsl", ColorsGLSL);
Laya.Shader3D.addInclude("Sampling.glsl", SamplingGLSL);
Laya.Shader3D.addInclude("StdLib.glsl", StdLibGLSL);
```

It should be noted that the same library file can only be reported wrong once.
