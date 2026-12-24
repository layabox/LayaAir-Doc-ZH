---
title: "Derivation of Material from Unity"
description: "LayaAir 2.x tutorial on Derivation of Material from Unity."
slug: "layaair-js/3d/material/export-material-from-unity"
draft: true
---

##### *version :2.1.0beta   Update:2019-5-14*

Material will be exported along with the export scenario and presupposition.

In Figure 1, here is a scenario we exported:

![](/zh/2.x/layaair-ts/3d-material-export-material-from-unity-1-a4acaacf.png)<br> (Figure 1)

***.lmat**Documents are material files: Json files, including basic material information such as lighting, mapping, rendering mode, etc.

#### Part on Material Export Support

Supports all Shaders in the LayaAir3D directory in the Shader list.

If you use a non-LayaAir3D Shader, it will be forced to convert to the default Shader of LayaAir3D, which may lead to unpredictable errors.

![](/zh/2.x/layaair-ts/3d-material-export-material-from-unity-2-a086cc17.jpg)<br> (Figure 2)
