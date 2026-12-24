---
title: "3D light with shadow"
description: "Light sources are an important part of every scene. Grids and textures determine the shape and appearance of an object, but light sources determine the color and mood of your environment. There are many types of lights. Different light sources present different effects and different parameters can be set."
slug: "3d/light"
---

> Author : Charley

<span id="一概述"></span>

## 1. Overview

Light sources are an important part of every scene. Grids and textures determine the shape and appearance of an object, but light sources determine the color and mood of your environment. There are many types of lights. Different light sources present different effects and different parameters can be set.

The current LayaAir engine supports the following categories:

- **DirectionLight（ directional light ）**: Fixed direction, no decay and no range limit, lighting the whole scene, often used to simulate solar light.
- **PointLight（ point light ）**: Lights are fired on all sides, with a half radius of strength, colour and decay Property, such as light bulbs, candles.
- **SpotLight（ spot light ）**: Conical light is fired from a particular direction with both irradiation and conical angles, such as flashlights, stage lamps.
- **AreaLight (area light)**: Equity of light from a rectangular or disc-shaped surface can only be baked, and the shadow is softer and more delicate.

Details of the use of each light type are given in the corresponding component document:

| Type of light | Component Document |
| --- | --- |
| directional light | [《3D directional light 》](/ide/component/3dlight/directionlight/) |
| point light | [《3D point light 》](/ide/component/3dlight/pointlight/) |
| spot light | [《3D spot light 》](/ide/component/3dlight/spotlight/) |
| Area Light | [3D Area Light](/ide/component/3dlight/arealight/) |
| shadow | [《3D shadow 》](/ide/component/3dlight/shadow/) |

<span id="二多光源渲染"></span>

<span id="7-multi-light-rendering"></span>


## Two: More light source rendering

As shown in Figure 7-1, in the project settings of the IDE, you can set the support for multiple light sources.

<img src="/zh/3.0/3d/light-7-1.png" style="zoom:60%;" />

(Figure 7-1)

Enable Multi Light: Whether to support multiple light sources

Max Light Count: Maximum number of light sources, maximum value of 32 and maximum of 2048

Light Cluster Count: The number of lighting clusters in the X, Y, and Z axes

The number of lighting clusters along the X, Y, and Z axes. Z affects how many local lights (point and spot lights) a cluster can receive. `Math.floor(2048 / lightClusterCount.z - 1) * 4` is the maximum average number of local lights per cluster. If the average exceeds this value, more distant clusters ignore the excess lighting influences.

<img src="/zh/3.0/3d/light-7-2.webp" style="zoom: 50%;" />

(Animation 7-2)

Animation 7-2 is an example of multiple light sources. The following is the code to create multiple light sources.

> Code reference "Engine API Use Example"

```typescript
export class MultiLight extends BaseScript {

    constructor() {
        super();
    }

	onAwake(): void {
		var moveScript: LightMoveScript = this.camera.addComponent(LightMoveScript);
		var moverLights: Laya.Sprite3D[] = moveScript.lights;
		var offsets: Vector3[] = moveScript.offsets;
		var moveRanges: Vector3[] = moveScript.moveRanges;
		moverLights.length = 15;
		for (var i: number = 0; i < 15; i++) {
			var pointLight: Laya.Sprite3D = (<Laya.Sprite3D>this.scene.addChild(new Laya.Sprite3D()));
			var pointLightCom: Laya.PointLightCom = pointLight.addComponent(Laya.PointLightCom);
			pointLightCom.range = 2.0 + Math.random() * 8.0;
			pointLightCom.color.setValue(Math.random(), Math.random(), Math.random(), 1);
			pointLightCom.intensity = 6.0 + Math.random() * 8;
			moverLights[i] = pointLight;
			offsets[i] = new Vector3((Math.random() - 0.5) * 10, pointLightCom.range * 0.75, (Math.random() - 0.5) * 10);
			moveRanges[i] = new Vector3((Math.random() - 0.5) * 40, 0, (Math.random() - 0.5) * 40);
		}

		var spotLight: Laya.Sprite3D = (<Laya.Sprite3D>this.scene.addChild(new Laya.Sprite3D()));
		var spotLightCom: Laya.SpotLightCom = spotLight.addComponent(Laya.SpotLightCom);
		spotLight.transform.localPosition = new Vector3(0.0, 9.0, -35.0);
		spotLight.transform.localRotationEuler = new Vector3(-15.0, 180.0, 0.0);
		spotLightCom.color.setValue(Math.random(), Math.random(), Math.random(), 1);
		spotLightCom.range = 50;
		spotLightCom.intensity = 15;
		spotLightCom.spotAngle = 60;
	}
}
```
