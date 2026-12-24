---
title: "Use 3D lights and shadows"
slug: "3d/light"
---

<span id="一概述"></span>

## 1. Overview

Light sources are an important part of every scene. Grids and textures determine the shape and appearance of an object, but light sources determine the color and mood of your environment. There are many types of lights. Different light sources present different effects and different parameters can be set.

The current types of light sources include:

- **DirectionLight（ directional light ）**
- **PointLight（ point light ）**
- **SpotLight（ spot light ）**
- **AreaLight (area light)**

This article will explain these four light sources one by one.



<span id="二pointlight"></span>

<span id="second-pointlight"></span>


## II. PointLight

PointLight (point light source) is a light source that emits light in all directions, also known as omnidirectional light or spherical light. In reality, point light sources such as light bulbs and candles can feel that point light sources have intensity, color, and attenuation radius attributes.

As shown in Figure 2-1, in a building surrounded by walls, the point light source created in it can set the light source effect by setting the intensity, color, and radius.

<img src="/zh/3.0/3d/light-2-1.png" alt="image-20221221102723221" style="zoom: 50%;" />

(Figure 2-1)



<span id="21-创建点光源"></span>

### 2.1 Create point light source

<img src="/zh/3.0/3d/light-2-2.webp" style="zoom:50%;" /> 

(Animation 2-2)

As shown in the animation 2-2, under Scene3D or any node, right-click the mouse and select Light, then click PointLight to create a point light source in the scene.



<span id="22-组件属性"></span>

### 2.2 Component properties

<span id="221-基础属性"></span>

#### 2.2.1 Basic attributes

As shown in Figure 2-3, after creating a PointLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-2-3.png" alt="image-20221221104220653" style="zoom:55%;" /> 

(Figures 2-3) 

`Color`: point light color

<img src="/zh/3.0/3d/light-2-4.png" alt="image-20221221114439371" style="zoom: 40%;" /> 

(Figures 2-4) 

`Intensity`: Point light strength

<img src="/zh/3.0/3d/light-2-5.png" alt="image-20221221114555840" style="zoom:40%;" /> 

(Figures 2-5) 

`Range`: Set the point light range equal to the point light range. The greater the value, the larger the lighting range.

<img src="/zh/3.0/3d/light-2-6.png" alt="image-20221221114650095" style="zoom:42%;" /> 

(Figures 2-6) 

`Lightmap Bake Type`: light mode

`Mixed`: Mixed light source

Hybrid lights combine real-time lights and light baking. You can use Mixed Lights to combine dynamic shadows with baked lighting from the same light source, or use Mixed Lights when you want a light to provide direct realtime illumination and baked indirect lighting. The properties of a blended light can be changed at runtime. Doing so will update the light's realtime lighting, but not the baked lighting. Since blended lights always combine at least some real-time and some baked lights, blended lights always involve more runtime calculations than fully baked lights and use higher memory than fully real-time lights.

`Realtime`: light time

LayaAir performs lighting calculations for real-time lights at runtime, once per frame. You can change the properties of a real-time light source at runtime, creating effects such as a flickering light bulb or a torch passing through a dark room.

Real-time lights can be used to provide lighting and cast shadows on characters or movable geometry. Performing runtime calculations for real-time lights can be expensive.

`Baked`: baking light once

LayaAir performs calculations for baked lights and saves the results to disk as lighting data. This process is called baking. At runtime, LayaAir will load the baked lighting data and use this data to light the scene. Since complex calculations are performed upfront, baking lights reduces shading costs at runtime and reduces shadow rendering costs. Baked lights can be used to illuminate objects that do not change at runtime, such as scenes.

<span id="222-烘焙属性"></span>

#### 2.2.2 Baking properties

As shown in Figure 2-7, when the Lightmap Bake Type is selected as Baked, three parameters will appear below. This function is for setting the baking effect in advance.

Since the baking effect can only be seen after baking is executed, it is possible to repeatedly adjust the following parameters to continuously bake the best results.

 <img src="/zh/3.0/3d/light-2-7.png" alt="image-20221221104220653" style="zoom:55%;" /> 

(Figures 2-7) 

`Box`: Cube Sky Box

`Dome`: Sphere sky box

`Material`: Specifies the material of the sky box

`Power`: Boiling lighting intensity

`Radius`: baked lighting radius

`Max Bounces`: Maximum number of refractions in baked lighting

<img src="/zh/3.0/3d/light-2-8.png" alt="image-20221221115124169" style="zoom:50%;" /> 

(Figures 2-8)

Figure 2-8 shows the baked effect of adding multiple point light sources to an architectural scene.



<span id="23-使用代码设置"></span>

### 2.3 Use code settings

```typescript
//Create Point light
let pointLight = new Laya.Sprite3D();
let pointCom = pointLight.addComponent(Laya.PointLightCom);
this.scene.addChild(pointLight);
//Point light color
pointCom.color = new Laya.Color(1.0, 0.5, 0.0, 1);
//Sets the range of point light
pointCom.range = 3.0;
pointLight.transform.position = new Laya.Vector3(0.0, 1, 0.0);
```



<span id="三directionlight"></span>

<span id="3-directionlight"></span>


## III DirectionLight

Direction Light is quite different from point light. It has a fixed direction, which can be set by the radian value. It also has no attenuation and illumination range, and will illuminate all models in the entire scene. In the 3D world, it is often used to simulate fixed-direction sunlight.

When creating a new 3D scene, DirectionLight comes by default.

As shown in Figure 3-1, in a scene, by adjusting the angle of parallel light, the lighting effect of the scene can be adjusted.

<img src="/zh/3.0/3d/light-3-1.gif" style="zoom: 50%;" /> 

(Animation 3-1)



<span id="31-创建平行光"></span>

### 3.1 Create directional light

<img src="/zh/3.0/3d/light-3-2.gif" style="zoom:50%;" /> 

(Animation 3-2)

As shown in the animation 3-2, under Scene3D or any node, right-click the mouse and select Light, then click DirectionLight to create a directional light in the scene.



<span id="32-组件属性"></span>

### 3.2 Component properties

<span id="321-基础属性"></span>

#### 3.2.1 Basic attributes

As shown in Figure 3-3, after creating a DirectionLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-3-3.png" alt="image-20221221104220653" style="zoom:50%;" /> 

(Figures 3-3) 

`Color`: color of direct light

<img src="/zh/3.0/3d/light-3-4.png" alt="image-20221221114439371" style="zoom: 40%;" /> 

(Figures 3-4) 

`Intensity`: intensity of directlight

<img src="/zh/3.0/3d/light-3-5.png" alt="image-20221221114555840" style="zoom:40%;" /> 

(Figures 3-5)

`Lightmap Bake Type`: Light mode, same point light

`Shadow Mode`: shadow mode

`Shadow Cascades Mode`: Shaow's cascade mode

<img src="/zh/3.0/3d/light-3-6.gif" style="zoom:50%;" /> 

(Animation 3-6)

As shown in the animated picture 3-6, you can turn on the shadow mode effect and adjust the angle of the parallel light at the same time. You can see the shadow change accordingly. We will introduce shadows in Chapter 6

<span id="322-烘焙属性"></span>

#### 3.2.2 Baking properties

As shown in Figure 3-7, when the Lightmap Bake Type is selected as Baked, three parameters will appear below. This function is for setting the baking effect in advance.

 <img src="/zh/3.0/3d/light-3-7.png" alt="image-20221221104220653" style="zoom:55%;" /> 

(Figures 3-7) 

`Power`: Boiling lighting intensity

`Radius`: baked lighting angle

`Max Bounces`: Maximum number of refractions in baked lighting 



<span id="33-使用代码设置"></span>

### 3.3 Use code settings

```typescript
//Create Directional light
let directlightSprite = new Laya.Sprite3D();
let dircom = directlightSprite.addComponent(Laya.DirectionLightCom);
this.scene.addChild(directlightSprite);
//Color of directactional light
dircom.color.setValue(1.0, 0.5, 0.0, 1);
//Sets the direction of the directactional light
var mat: Laya.Matrix4x4 = directlightSprite.transform.worldMatrix;
mat.setForward(new Laya.Vector3(-1.0, -1.0, -1.0));
directlightSprite.transform.worldMatrix = mat;
```

 **setForward**: The direction of the directional light along the x, y, and z axes. Negative values correspond to negative axes and positive values to positive axes. The valid range is -1 to 1; values outside this range are clamped to -1 or 1. Beginners can experiment with values within the range to observe changes in direction.

<img src="/zh/3.0/3d/light-3-8.webp" style="zoom:50%;" /> 

(Animation 3-8)

As shown in the animated picture 3-8, set the parallel light rotation to see the effect.



<span id="四spotlight"></span>

<span id="4-spotlight"></span>


## IV. SpotLight

SpotLight Spotlight refers to the light emitted from the direction of a specific light source, such as flashlights, stage downlights, etc. The illuminated area gradually enlarges according to the distance factor, and there is also attenuation at the edge of the illuminated area.

As shown in Figure 4-1, in a scene, by adjusting the cone angle of the spotlight, the lighting effect of the scene can be adjusted.

<img src="/zh/3.0/3d/light-4-1.webp" style="zoom: 50%;" /> 

(Animation 4-1)



<span id="41-创建聚光"></span>

### 4.1 Create spotlight

<img src="/zh/3.0/3d/light-4-2.gif" style="zoom:50%;" /> 

(Animation 4-2)

As shown in the animation 4-2, under Scene3D or any node, right-click the mouse and select Light, then click SpotLight to create a spotlight in the scene.



<span id="42-组件属性"></span>

### 4.2 Component properties

<span id="421-基础属性"></span>

#### 4.2.1 Basic attributes

As shown in Figure 4-3, after creating a SpotLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-4-3.png" alt="image-20221221104220653" style="zoom:50%;" /> 

(Figures 4-3) 

`Color`: The color of the spotlight

<img src="/zh/3.0/3d/light-4-4.png" alt="image-20221221114439371" style="zoom: 40%;" /> 

(Figures 4-4) 

`Range`: The range of light exposure is similar to the light, the difference being that the light is in the direction and the light is in the direction.

<img src="/zh/3.0/3d/light-4-5.png" alt="image-20221221114439371" style="zoom: 40%;" /> 

<img src="/zh/3.0/3d/light-3-5.png" alt="image-20221221114555840" style="zoom:40%;" /> 

(Figures 4-5)

`Spot Angle` The smaller the value, the smaller the conglomerate, the larger the inverse.

<img src="/zh/3.0/3d/light-4-6.png" alt="image-20221221114439371" style="zoom: 40%;" /> 

(Figures 4-6)

<span id="422-烘焙属性"></span>

#### 4.2.2 Baking properties

As shown in Figure 4-7, when the Lightmap Bake Type is selected as Baked, five parameters will appear below. This function is for setting the baking effect in advance.

 <img src="/zh/3.0/3d/light-4-7.png" alt="image-20221221104220653" style="zoom:55%;" /> 

(Figures 4-7) 

`Power`: Boiling lighting intensity

`Radius`: baked lighting radius

`Max Bounces`: Maximum number of refractions in baked lighting

`Spot Size`: Size of the spotlight

`Blend`: Mixed ratio, between 0-1



<span id="43-使用代码设置"></span>

### 4.3 Use code settings

```typescript
//spot light
let spotlightSprite = new Laya.Sprite3D();
let spotcom = spotlightSprite.addComponent(Laya.SpotLightCom);
this.scene.addChild(spotlightSprite);
//Set spot light color
spotcom.color = new Laya.Color(1, 1, 0, 1);
spotlightSprite.transform.position = new Laya.Vector3(0.0, 1.2, 0.0);
//Set the spot light direction
var mat: Laya.Matrix4x4 = spotlightSprite.transform.worldMatrix;
mat.setForward(new Laya.Vector3(0.15, -1.0, 0.0));
spotlightSprite.transform.worldMatrix = mat;
//Set spot light range
spotcom.range = 1.6;
spotcom.intensity = 8.0;
//Set the spot light cone angle
spotcom.spotAngle = 32;
```

 **setForward**: The direction of the directional light along the x, y, and z axes. Negative values correspond to negative axes and positive values to positive axes. The valid range is -1 to 1; values outside this range are clamped to -1 or 1. Beginners can experiment with values within the range to observe changes in direction.

<img src="/zh/3.0/3d/light-4-8.webp" style="zoom:50%;" /> 

(Animation 4-8)

As shown in the animation in Figure 4-8, set the spotlight to rotate to see the effect.



<span id="五arealight"></span>

<span id="5-arealight"></span>


## V. AreaLight

AreaLight Area lights can be defined by one of two shapes in space: a rectangle or a disk. An area light emits light from one side of the shape. The emitted light spreads evenly in all directions over the surface area of ​​the shape. The intensity of illumination provided by an area light decreases at a rate determined by the inverse square of the distance from the light source (see the inverse square law). Because this lighting calculation is very processor intensive, area lights are not available at runtime and can only be baked into lightmaps.

Because area lights illuminate objects from several different directions at once, shadows tend to be softer and more detailed than other light types. You can use this light source to create a realistic street light or a row of lights close to the player. Small area lights can simulate smaller light sources (such as indoor lighting), but the effect is more realistic than point lights.

As shown in Figure 5-1, in a scene, the lighting effect of the scene can be adjusted by adjusting the size and diffusion of the area light.

<img src="/zh/3.0/3d/light-5-1.gif" style="zoom: 50%;" /> 

(Animation 5-1)

<span id="51-创建区域光"></span>

### 5.1 Create area light

<img src="/zh/3.0/3d/light-5-2.gif" style="zoom:50%;" /> 

(Animation 5-2)

As shown in the animation 5-2, under Scene3D or any node, right-click the mouse and select Light, then click AreaLight to create an area light in the scene.

<span id="52-组件属性"></span>

### 5.2 Component properties

<span id="521-基础属性"></span>

#### 5.2.1 Basic attributes

As shown in Figure 5-3, after creating an AreaLight, there will be the following properties in the Inspector property panel

<img src="/zh/3.0/3d/light-5-3.png" alt="image-20221221104220653" style="zoom:50%;" /> 

(Figures 5-3) 

`Color`: Color of the regional light

`Intensity`: The intensity of the regional light

`Shape`: shape of regional light

`Rect`: Rectangular

`Elliptic`: Circle

`Spread`: Proliferation

<span id="522-烘焙属性"></span>

#### 5.2.2 Baking properties

`Max Bounces`: Maximum number of rebounds in baking



<span id="六如何为灯光添加阴影"></span>

## 6. How to add shadows to lights

The shadow is the instant shadow produced when the light shines on the model, which can change with the change of light angle, light intensity, model position, etc. Projection is one of the most important factors in the 3D world, which can produce a stronger three-dimensional sense.

Real-time shadowing consumes very much performance and cannot be used too much, especially in game scenes where the model volume is large. Generally, we do not use real-time projection, but use static light maps.



<span id="61-灯光的阴影属性"></span>

#### 6.1 Shadow properties of light

To create shadows in the scene, we need to understand the following properties of light, which are possessed by every light source

<span id="611-阴影模式"></span>

##### 6.1.1 Shadow Mode

<img src="/zh/3.0/3d/light-6-1.png" style="zoom:60%;" /> 

(Figure 6-1) 

`ShadowMode`: Shaow model, divided into four models:

`None`: no shadow

`Hard`: Hard shadow, low performance requirements

<img src="/zh/3.0/3d/light-6-1-1.png" alt="image-20221221175204586" style="zoom: 50%;" /> 

(Figure 6-1-1)

`SoftLow`: Low intensity soft shadow, normal performance requirements

<img src="/zh/3.0/3d/light-6-1-2.png" alt="image-20221221175737980" style="zoom:50%;" /> 

(figures 6-1-2)

`SoftHigh`: High intensity soft shadow, high performance requirements

<img src="/zh/3.0/3d/light-6-1-3.png" alt="image-20221221175849308" style="zoom:50%;" /> 

(Figure 6-1-3) The best effect

The difference between hard shadow and soft shadow: Hard shadow refers to a dark, uniform and well-defined shadow produced by an ideal electric light source (i.e. a single light source with good light gathering performance). It only contains the umbra of the object. . Soft shadows are shadows with soft boundaries and a certain degree of excessive light and dark produced by line, surface or volume light sources. It includes the umbra and penumbra of the object. When an object is completely in shadow, it is in the umbra domain, and when an object is partially illuminated, it is in the penumbra domain.

<span id="612-阴影属性"></span>

##### 6.1.2 Shadow properties

When we select a shadow mode, we can see the properties for setting the shadow

<img src="/zh/3.0/3d/light-6-2.png" style="zoom:60%;" /> 

(figures 6-2)

`shadowStrength`: Shaow strength, the greater the value, the more obvious the shadow.

<img src="/zh/3.0/3d/light-6-2-1.gif" style="zoom:50%;" /> 

(Animation 6-2-1) 

`shadowDistance`: The range of the shadow of light generation is the distance from the camera to the model, and the model beyond this range will not produce the shadow and acceptance shadow, and the developmenter can be set up according to the size of the scene.

<img src="/zh/3.0/3d/light-6-2-2.png" alt="image-20221221201246233" style="zoom:50%;" /> 

(figures 6-2-2) 

In figure 6-2-2,`shadowDistance` Effect at 8 o'clock

`shadowDepthBias`: Shaow texture map is based on a deep deviation that effectively resolves the shadow hemorrhoids ("shadow acne") by making a deep deviation. But it should be recalled that when `shadowDepthBias` is too large, the shadowow exits from the object, that is, the "Peter Panning" phenomenon.

`shadowNormalBias`: Shaow texture map is based on a French deviation, shifting the shadow Caster face in reverse direction along the French line to prevent the appearance of its own shadow ("shadow acne"). Large values can better prevent shadow acne, but at the expense of the shadow shape being smaller than the actual object.

`shadowNearPlane`: Shaow viewing the cone's proximity, which can be set up for the shadow cone's proximity.

<span id="613-阴影的级联模式"></span>

##### 6.1.3 Cascade mode of shadows

 <img src="/zh/3.0/3d/light-6-3.png" style="zoom:60%;" />

(Figures 6-3) 

`shadowCascadesMode`: The larger the shadow cascade model, the greater the volume, the greater the shadow texture Map, the more the visual cone will be divided, the better the quality of the shadow cone.



`TwoCascades`: Second cascade shadow split ratio.

<img src="/zh/3.0/3d/light-6-3-1.png" alt="image-20221221201556335" style="zoom:50%;" /> 

(Figures 6-3-1)  

Impact of `TwoCascades` in Figure 6-3-1



`FourCascades`: The four-level cascade Shaow split, with X, Y and Z divided in descending proportions, Z must be greater than Y and Y must be greater than X.

<img src="/zh/3.0/3d/light-6-3-2.png" alt="image-20221221201744907" style="zoom:50%;" /> 

(Figures 6-3-2)  

Effects of figure 6-3-2, `FourCascades` 



<span id="62-模型的投影属性"></span>

#### 6.2 Projection properties of the model

In addition to the shadow settings of the light source, the projection properties need to be set on the model: as shown in Figure 6-4

<img src="/zh/3.0/3d/light-6-4.png" style="zoom: 50%;" /> 

(Figures 6-4) 

`receiveShadow`: Whether or not to accept the shadow, when this model is true, the calculated shadow will be shown on this model. In the game, we can set the ground of the scene and the model in the walking area of the scene `castShadow` model as true.

`castShadow`: Whether or not a shadow is produced, and when this model is true, the light is calculated based on the model position that produces the shadow, the size of the model mesh shape, the angle of the light, etc., and then produces a shadow on the model that accepts the shadow. For example, the role in the scene, the NPC and other active game elements can be opened.



As shown in the animation 6-5, it shows the effect of real-time shadows of parallel light.

<img src="/zh/3.0/3d/light-6-5.webp" style="zoom: 33%;" />  

(Animation 6-5) 



As shown in the animation 6-6, it shows the effect of real-time shadows of spotlights.

<img src="/zh/3.0/3d/light-6-6.webp" style="zoom: 33%;" />   

(Animation 6-6) 



<span id="63-使用代码设置"></span>

#### 6.3 Use code settings

Lighting settings:

```typescript
// Use soft shadow.
dircom.shadowMode = Laya.ShadowMode.SoftLow;
// Set shadow max distance from camera.
dircom.shadowDistance = 50;
// Set shadow resolution.
dircom.shadowResolution = 1024;
// Set shadow cascade mode.
dircom.shadowCascadesMode = Laya.ShadowCascadesMode.NoCascades;
// Set shadow normal bias.
dircom.shadowNormalBias = 1;
```

> Note: Receivable shadow and model creation need to be enabled.



<span id="七多光源渲染"></span>

## 7. Multi-light rendering

As shown in Figure 7-1, in the project settings of the IDE, you can set the support for multiple light sources.

<img src="/zh/3.0/3d/light-7-1.png" style="zoom:60%;" /> 

(Figure 7-1)

Enable Multi Light: Whether to support multiple light sources

Max Light Count: The maximum number of light sources supported, currently the maximum is 50

Light Cluster Count: The number of lighting clusters in the X, Y, and Z axes

The number of lighting clusters along the X, Y, and Z axes. Z affects how many local lights (point and spot lights) a cluster can receive. `Math.floor(2048 / lightClusterCount.z - 1) * 4` is the maximum average number of local lights per cluster. If the average exceeds this value, more distant clusters ignore the excess lighting influences.

<img src="/zh/3.0/3d/light-7-2.webp" style="zoom: 50%;" /> 

(Animation 7-2)

Animation 7-2 is an example of multiple light sources. The following is the code to create multiple light sources.

> Code reference "Examples of engine API use"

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











