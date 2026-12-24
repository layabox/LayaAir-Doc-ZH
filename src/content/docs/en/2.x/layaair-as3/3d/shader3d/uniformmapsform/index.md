---
title: "UniMap table"
description: "LayaAir 2.x tutorial on UniMap table."
slug: "layaair-as3/3d/shader3d/uniformmapsform"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-9*

Here we'll list the elf-by-smurder variables that are embedded in the engine, the camera-by-camera and the scenario-by-scenes.

## Péridé_SPRITE)

| Variable Name                   | Description        |
| :-------------------- | --------- |
| u_MvpMatrix           | MVP Matrix     |
| u_WorldMat            | World Matrix      |
| u_LightMap            | Photogram      |
| u_LightmapScaleOffset | Lightshot Scale and Offset |


## Camera by Camera (PERIOD)_CAMERA)

| Variable Name                | Description        |
| ------------------ | --------- |
| u_CameraDirection  | Camera direction.     |
| u_CameraPos        | Camera position     |
| u_CameraUp         | Camera Up vector   |
| u_Projection       | Projection Matrix      |
| u_ProjectionParams | Projection Parameters      |
| u_View             | View Matrix      |
| u_Viewport         | Camera cam.     |
| u_ViewProjection   | View matrix x projection matrix |

## Period_SCENE)

> Event-related

| Variable Name    | Description   |
| ------ | ---- |
| u_Time | System Time |

> Reflected-related


| Variable Name                | Description   |
| ------------------ | ---- |
| u_ReflectIntensity | Reflecting strength |
| u_ReflectTexture   | Reflecting tabs |

> Shadow Related

| Variable Name              | Description          |
| ---------------- | ----------- |
| u_ShadowBias     | Shade tab based on depth deviation |
| u_ShadowMapSizey | Size of the shadow picture     |
| u_ShadowMap      | Parallel shading     |
| u_SpotShadowMap  | Shadows of the spotlight    |

> Scene mist-related

| Variable Name        | Description     |
| ---------- | ------ |
| u_FogColor | Fog color   |
| u_FogRange | Fog Range   |
| u_FogStart | Fog start position |

> Light-related


| Variable Name                    | Description                  |
| ---------------------- | ------------------- |
| u_DirationLightCount   | Number of parallel light               |
| u_LightBuffer          | Light Cache                |
| u_AmbientColor         | Environment Light                 |
| u_LightClusterBuffer   | Cluster Textures                |
| u_SunLight.direction   | It's too sunny.               |
| u_SunLight.color       | ♪ Too sunny color ♪               |
| u_AmbientSHAr...       | It's seven of them. |
| u_ReflectionProbe      | Reflected probe (not yet supported)          |
| u_ReflectCubeHDRParams | Information on reflective patches HDR         |

> Parallel light-related (old version, gradually removed)


| Variable Name                        | Description     |
| -------------------------- | ------ |
| u_DirectionLight.color     | Color of parallel light |
| u_DirectionLight.direction | The direction of parallel light |
| u_DirationLightCount       | Number of parallel light |


> Point light-related (old version, gradually removed)


| Variable Name                   | Description    |
| --------------------- | ----- |
| u_PointLight.color    | The color of the light. |
| u_PointLight.position | Point the light. |
| u_PointLight.range    | The range of light |

> Pooled light-related (old version, gradually removed)

| Variable Name                   | Description    |
| --------------------- | ----- |
| u_SpotLight.color     | The color of the spotlight. |
| u_SpotLight.direction | The direction of the spotlight. |
| u_SpotLight.range     | The range of the spotlight. |
| u_SpotLight.spot      | The angle of the spotlight. |
| u_SpotLight.position  | The place where the light is concentrated. |
