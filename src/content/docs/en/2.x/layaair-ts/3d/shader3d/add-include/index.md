---
title: "Add Include"
description: "LayaAir 2.x tutorial on Add Include."
slug: "layaair-ts/3d/shader3d/add-include"
---

##### *version :2.7.0beta   Update:2020-6-9*

When building a more complex Shader, developers may build a tool bank to facilitate their own follow-up development. `addInclude` Reciprocal library.

If you want to quote, you can add the reference using the code below.

**Note:**Quote Needs `addPass`Before

> Import file with reference

```typescript
import LightingGLSL from "./files/Lighting.glsl";
import BRDFGLSL from "./files/PBRLibs/BRDF.glsl";
import PBRSpecularLightingGLSL from "./files/PBRLibs/PBRSpecularLighting.glsl";
import PBRStandardLightingGLSL from "./files/PBRLibs/PBRStandardLighting.glsl";
import PBRUtilsGLSL from "./files/PBRLibs/PBRUtils.glsl";
import ColorsGLSL from "./files/postProcess/Colors.glsl";
import ShadowHelperGLSL from "./files/ShadowHelper.glsl";
import SamplingGLSL from "./files/postProcess/Sampling.glsl";
import StdLibGLSL from "./files/postProcess/StdLib.glsl";
```

> Adds a library of functions cited by Include, LayaAir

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
