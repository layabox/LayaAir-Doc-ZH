---
title: "LayaAir3D Lighting"
description: "LayaAir 1.x documentation for LayaAir3D Lighting."
slug: "layaair-ts/3d/beginners/light"
---

Lighting is very important in the 3D world. 3D objects produce three-dimensional light and shade change, color hue change, projection and so on, which can be used in lighting settings.

## Lighting category

There are many kinds of lights. Different light sources have different effects, and different parameters can be set. In the 3D project created by IDE, we can modify the code to see the different types of lighting effects.

### Light (PointLight)

Point light is the light source that emits light from all directions, also known as omnidirectional or spherical light. In reality, point light sources, such as light bulbs and candles, can sense that the light source is of intensity, color and attenuation radius.

```typescript
//Create a Light
var light:Laya.PointLight = scene.addChild(new Laya.PointLight()) as Laya.PointLight;
//Move the lights.
light.transform.translate(new Laya.Vector3(-3,5,0));
//Set Point Light Range
light.range = 6;
//Set point light decay
light.attenuation = new Laya.Vector3(0.01,0.01,0.03);
```

Range to set the scope of the point light source, the radiation range equivalent to a point of light, the greater the value, the greater the illumination range, in Figure 1 by the illumination range setting is therefore not to be light where the black figure 2 light beyond the light and model distance, so all is light.


![Picture 1](/zh/2.x/layaair-ts/3d-beginners-light-1-f45e2402.png)(Figure 1)  ![Picture 2](/zh/2.x/layaair-ts/3d-beginners-light-2-5cdc898d.png)（Picture 2）

In order to set the point light source attenuation, the smaller the attenuation value, the less attenuation, so the brightness of the object in the light range is higher.




### Parallel light (DirectionLight)

Parallel light is different from point light. It has a fixed direction, can be set by radian value, and there is no attenuation and illumination range. It will illuminate all the models in the whole scene. The 3D world is often used to simulate the fixed direction of the sun.


```typescript
//Create Parallel Lights
var light:Laya.DirectionLight = scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
//Set parallel light direction
light.direction = new Laya.Vector3(0.5, -1, 0);
```

Direction is the direction of parallel light, representing the direction on the axis of X, y and Z respectively, negative number is negative axis, positive number is positive axis, the range of value is -1 - 0 - 1, beyond the range is -1 or 1, beginners can set the value in this range to observe the change of direction.



### spotlight (SpotLight)

Focus refers to the direction of light emitted from a specific light, such as a flashlight, stage lights and. The illumination area gradually enlarges according to the distance factor, and the edge of the illumination region also has attenuation phenomenon.

```typescript
//Add Focus
var light : Laya.SpotLight = scene.addChild(new Laya.SpotLight()) as Laya.SpotLight;
//Set the place where the spotlights will be
light.transform.position = new Laya.Vector3(0,5,0);
//Sets the decline of the spotlight
light.attenuation = new Laya.Vector3(0.1, 0, 0.1);
//Set the direction of the spotlight
light.direction=new Laya.Vector3(0, -1, 0);
//Set the concentration range
light.range = 5;
//Set the concentration light value
light.spot = 5;
```

attenuation The focus attenuation, the smaller the set value, the smaller the concentration aperture blur, and the greater the aperture.

direction Concentration, and the setting of the direction is consistent with the parallel light.

range Similar to the point light, the difference is only the direction of the spotlight, and the point light has no direction.

spot For the concentration value, the smaller the value, the stronger the light, the weaker the contrast. The concentration in Figure 3 is 5, and the concentration value in Figure 4 is 50. The developer can adjust himself according to the demand.

![Picture 3](/zh/2.x/layaair-ts/3d-beginners-light-3-8a9ef113.png)(Figure 3)  ![Picture 4](/zh/2.x/layaair-ts/3d-beginners-light-4-54ad7a4a.png)（Picture 4）



## Light color elements

All the 3D models in the light range will have an impact when lights are used in the scene, and the lights in the LayaAir 3D engine include the following features to adjust the brightness, color, etc. in the scene.

### Environmental color(ambientColor)

Environment color can simply understand the atmosphere of the scene color. For the model in the scene, the bright and dark surfaces of the model will be affected by the environmental color at the same time. The brighter the ambient color is, the higher the overall brightness of the model is. Of course, the environment is also commonly used in color tone processing, through the whole environment colors red orange yellow green blue purple atmosphere etc..

The code setting environment is as follows: Yellow environment light is generated, and the model is covered with a layer of yellow (Figure 5).

Before the course we introduced the three-dimensional vector can be used to set the color values, we again look at the vector of three elements in representing the red, green and blue color, which combined the myriads of changes color, the highest value of each color is more than 1, will produce the exposure effect.

```javascript
//Sets the light in a yellow color (in computers, red + green = yellow)
light.ambientColor = new Laya.Vector3(1,1,0);
```

![Picture 5](/zh/2.x/layaair-ts/3d-beginners-light-5-f01cc188.png)（Picture 5）  



### Diffuse reflectance color (diffuseColor)

Also known as the light source color, the light is affected by the brightness and color of the model affected by the light, such as the simulation of candle light, the color of the light source can be adjusted yellow, then the model will be added yellow color by the smooth surface.

The following code, we set the light source color is pure red, then the model will be affected by the light part of the red impact, because we set the environment before the yellow light, so the smooth surface is red + Yellow + orange color mixing (Figure 6).

```javascript
//Sets the color of the transient reflection of the light to pure red.
//light.diffuseColor = new Laya.Vector3(1,0,0);
//Set the light color to pure red (same as diffuseColor)
light.color = new Laya.Vector3(1,0,0);
```

![Picture 6](/zh/2.x/layaair-ts/3d-beginners-light-6-60783a98.png)（Picture 6） 

Turn off the ambient light, and we can see (Figure 7) the effect, because without the Yellow environmental color, the light of the model is all turned into a light source color. Therefore, in the process of project development, we have to take into account the mixed effects of various light color attributes of lighting.

![Picture 7](/zh/2.x/layaair-ts/3d-beginners-light-7-583c8fdb.png)（Picture 7） 



### Highlight color (specularColor)

For the model, in the direction of the light source, and the angle is more sharp, smooth place will produce high light, high light brightness and color can be adjusted by the high light color of the light, the default high light color is pure white.

There are two ways to adjust the high light color of the model, one is to set the dimming color on the light, the other is to set up the high light map on the material, most of which are directly on the material to adjust the high light color, processing is more convenient, the effect is more realistic.

Because the box model does not produce high light, we observe it with a smoother sphere model. In Figure 8-1, there is no high light color in the code, and the engine defaults to pure white, so the white dimming is shown. In the following code, we set the high light color to blue, and in Figure 8-2 we can see clearly that the blue light is generated on the sphere, because it is purple with the addition of diffuse red.

```javascript
//Set high light color to blue
light.specularColor = new Laya.Vector3(0.5,0.5,1);
```

![Photo 8-1](/zh/2.x/layaair-ts/3d-beginners-light-8-1-eecf39aa.png)(Figure 8-1) ![Photo 8-2](/zh/2.x/layaair-ts/3d-beginners-light-8-2-a7c16d5b.png)（Picture 8-2） 



### Projection (shadow)

The projection is the immediate shadow produced by the illumination model, and can change with the angle of light, the intensity of light, the position of model, etc.. Projection is one of the most important factors in the 3D world, which can produce a more intense three-dimensional feeling.

Real time shadows are very poor, and can't be used too much, especially in the game scene. The model is large. Generally, we don't use the real-time projection, and use the static light map.

To make projection in the scene, we need to know the following properties of the light：

**shadow：** Do you want to open the projection, Boolean, and set it to true to take effect.

**shadowDistance：** The range of projection is the distance from the camera to the model, and the unit is the meter. Beyond this range, the model will not accept projection and projection, and developers can set it according to the size of the scene.

**shadowResolution：** The quality of projection, through numerical setting quality, the greater the value, the higher the projection quality, the performance loss will also be heightened. The quality value of the projection is set at 2 N power, the default is 512, and can be set to 1024, 2048, etc...



It is not enough to just open and set the light property, and the projection attributes need to be modified on the model, respectively:

**receiveShadow：** Whether the projection is accepted, when the model is true, the light is projected according to the location of the model, the shape of the model grid, and the angle of the light, and then projections are generated on other models. For example, the role of the scene, NPC and other active game elements can open this property.

**castShadow：** Whether the projection is generated, and when the model is true, the projected projection is displayed on this model. In the game, we can set the ground of the scene, and the model castShadow attribute in the moving area in the scene to set to true.

To well understand the projection, we use parallel light in the following example code, and create the box box model and the sphere sphere model loaded into the scene. The sphere is used to receive shadows, and the projection is generated on the box.

```typescript
// Program entrance
class LayaAir3D {
    constructor() {
        //Initialize Engine
        Laya3D.init(0, 0, true);

        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Enable statistical information
        Laya.Stat.show();

        //Add 3D scene
        var scene = Laya.stage.addChild(new Laya.Scene());
        //Create camera (horizontal ratio, close cut, remote cut)
        var camera:Laya.Camera = new Laya.Camera(0,0.1,100);
        //Load to scene
        scene.addChild(camera);
        //Move the camera position.
        camera.transform.translate(new Laya.Vector3(0, 4, 8));
        //Rotate camera angle.
        camera.transform.rotate(new Laya.Vector3( -30, 0, 0), true, false);
        //Create Direction Light
        var light:Laya.DirectionLight = scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
        //Move the lights.
        light.transform.translate(new Laya.Vector3(0,5,0));
        //Set the light.
        light.direction = new Laya.Vector3(0.3, -1, 0);
        //Sets the color of the light transient reflection
        light.diffuseColor = new Laya.Vector3(1, 0, 0);
        //Set the light high
        light.specularColor = new Laya.Vector3(0, 0.5, 0.5);
        //Add a light projection
        light.shadow=true;
        //Scope of projection (if too small would not result in projection)
        light.shadowDistance=45;
        //Number of shades generated
        light.shadowPSSMCount = 1;
        //It's more efficient and more energy-intensive.
        light.shadowPCFType=1;
        //Projection mass
        light.shadowResolution=2048;
        //Create Box Model
        var box:Laya.MeshSprite3D = scene.addChild(new Laya.MeshSprite3D(new Laya.BoxMesh(1.5,1.5,1.5))) as Laya.MeshSprite3D;
        //Rotate your own y-coordinate
        box.transform.rotate(new Laya.Vector3(0,45,0),true,false);
        //Accept Shadows
        box.meshRender.receiveShadow=true;
        //Create a Sphere Model
        var sphere:Laya.MeshSprite3D = scene.addChild(new Laya.MeshSprite3D(new Laya.SphereMesh())) as Laya.MeshSprite3D;
        //Move a sphere by parent
        sphere.transform.translate(new Laya.Vector3(0,1.5,0),false);
        //♪ Shade the shadow ♪
        sphere.meshRender.castShadow=true;
        //Create Materials
        var material:Laya.StandardMaterial = new Laya.StandardMaterial();
        //Material load-in-blank reflective patch
        material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
        //To model material (single material can be assigned to multiple models)
        sphere.meshRender.material = material;
        box.meshRender.material = material;
    }
}
new LayaAir3D();
```


![Photo 9](/zh/2.x/layaair-ts/3d-beginners-light-9-a26bf43a.png)（Picture 9）  ![Photo 10](/zh/2.x/layaair-ts/3d-beginners-light-10-eb119c98.png)（Picture 10） 

The above two diagram is the effect of opening before and after the projection. Attention should be paid to the above mentioned attributes in the light and model, and the shadow can not be produced without any link.
