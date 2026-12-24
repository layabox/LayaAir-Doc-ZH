---
title: "Multi-source rendering"
description: "LayaAir 2.x tutorial on Multi-source rendering."
slug: "layaair-as3/3d/light/multilight"
draft: true
---

##### **version :2.7.0beta   Update:2020-6-11**

Multi-light rendering has been supported in the latest 2.3.0.	

## Multi-light Rendering Settings

 The default in 2.3.0 is already multi-lighted and the maximum number of the default light sources is 32.

And **Config3D** Three parameters were added for multi-light rendering:

 **enbaleMultiLight：** Whether to open multi-light sources.

 **maxLightCount：** Maximum light source number parameters.

 **lightClusterCount：** The number of light clusters of X, Y and Z axes, the Z value affects the number of areas (point light, concentration) that Cluster receives.

> Enable and modify multi-light rendering parameters

```typescript
var config:Config3D = new Config3D();
//Open multi-light source.
config.enbaleMultiLight = true;
//Set maximum light source number
config.maxLightCount = 16;
Laya3D.init(750, 1334, config);
```

> Close Multi-Light Rendering

```typescript
var config:Config3D = new Config3D();
//Open multi-light source.
config.enbaleMultiLight = false;

Laya3D.init(750, 1334, config);
```

## Multi-light rendering used

When you complete the setup, multi-litre rendering is already in place.[Deco Address](http://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Lighting&name=MultiLight)The code is to explain:

> Mobile light script

```typescript
class LightMoveScript extends Script3D {
    //The light source array that needs to be operated
	public var lights: Array = [];
	//The light source corresponds to the offset array
	public var offsets: Array = [];
	//Modular radius array for light sources
	public var moveRanges: Array = [];

	public function onUpdate(): void {
		var seed: Number = Laya.timer.currTimer * 0.002;
		for (var i: int = 0, n: Number = this.lights.length; i < n; i++) {
			var transform: Transform3D = this.lights[i].transform;
			var pos: Vector3 = transform.localPosition;
			var off: Vector3 = this.offsets[i];
			var ran: Vector3 = this.moveRanges[i];
			pos.x = off.x + Math.sin(seed) * ran.x;
			pos.y = off.y + Math.sin(seed) * ran.y;
			pos.z = off.z + Math.sin(seed) * ran.z;
			transform.localPosition = pos;
		}
	}
}
```

> Load scenes and add multiple light sources

```typescript
Scene3D.load("res/threeDimen/scene/MultiLightScene/InventoryScene_Forest.ls", Handler.create(this, function (scene: Scene3D): void {
    //Add to scene
    Laya.stage.addChild(scene);
    var camera: Camera = scene.getChildByName("Main Camera") as Camera;
    camera.addComponent(CameraMoveScript);
    camera.transform.localPosition = new Vector3(8.937199060699333, 61.364798067809126, -66.77836086472654);
	//Add lights to the camera
    var moveScript: LightMoveScript = camera.addComponent(LightMoveScript) as LightMoveScript;
    //Get the operating light arrays
    var moverLights: Array = moveScript.lights;
    var offsets: Array = moveScript.offsets;
    var moveRanges: Array = moveScript.moveRanges;
    moverLights.length = 15;
    //Add 15 light points
    for (var i: Number = 0; i < 15; i++) {
        //Create a point light source
        var pointLight: PointLight = scene.addChild(new PointLight()) as PointLight;
        pointLight.range = 2.0 + Math.random() * 8.0;
        pointLight.color.setValue(Math.random(), Math.random(), Math.random());
        pointLight.intensity = 6.0 + Math.random() * 8;
        moverLights[i] = pointLight;
        //Set the corresponding position offset
        offsets[i] = new Vector3((Math.random() - 0.5) * 10, pointLight.range * 0.75, (Math.random() - 0.5) * 10);
        //Set the corresponding moving radius
        moveRanges[i] = new Vector3((Math.random() - 0.5) * 40, 0, (Math.random() - 0.5) * 40);
    }
	//Create a spotlight
    var spotLight: SpotLight = scene.addChild(new SpotLight()) as SpotLight;
    spotLight.transform.localPosition = new Vector3(0.0, 9.0, -35.0);
    spotLight.transform.localRotationEuler = new Vector3(-15.0, 180.0, 0.0);
    spotLight.color.setValue(Math.random(), Math.random(), Math.random());
    spotLight.range = 50;
    spotLight.intensity = 15;
    spotLight.spotAngle = 60;
}));
```

![](/zh/2.x/layaair-ts/3d-light-multilight-1-c7915b37.gif)<br>(Figure 1)
