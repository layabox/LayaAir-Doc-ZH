---
title: "3D scene environment settings"
description: "In this article, we will fully understand the powerful functions of LayaAir3.0 3D scene editing"
slug: "ide/sceneeditor/environment"
---

In this article, we will fully understand the powerful functions of LayaAir3.0 3D scene editing

<img src="/zh/3.0/ide/sceneeditor-environment-1.png" alt="image-20221118100411921" style="zoom:80%;" /> 

(Figures 1-1)


<span id="一概述"></span>

## 1. Overview

The scene is the 3D world container of the LayaAir engine, which is used to present the 3D picture of the game and load various 3D elements. The cameras, lights, characters, items, etc. in the game need to be placed in the scene to display the picture, which is equivalent to a game. 3D player or 3D view.

In the LayaAir3.0 engine, 3D and 2D can be mixed, and the created Scene 3D scenes and Scene 2D containers or elements can be loaded onto the stage at the same time.

Let's first understand what the parameters of a 3D scene are. In order to achieve a good effect in a 3D scene, all factors need to be considered. We refer to it by creating a 3D-RPG project, as shown in Figure 1-2

<img src="/zh/3.0/ide/sceneeditor-environment-1-2.png" alt="image-20221121182342983" style="zoom:80%;" /> 

(Figures 1-2)



The created 3D-RPG project is shown in Figure 1-3. The project itself is a scene.

From the Hierarchy window, you can see the Scene3D and Scene2D root nodes. Here we only explain the Scene3D scene, which includes important components of the 3D scene, 3D cameras, 3D sprites, etc. We will explain them in other documents

<img src="/zh/3.0/ide/sceneeditor-environment-1-3.png" alt="image-20221121182605897" style="zoom:80%;" />

(Figures 1-3)



When we click on the Scene3D node, look at the parameter information under the Inspector, as shown in Figure 1-4

<img src="/zh/3.0/ide/sceneeditor-environment-1-4.png" alt="image-20221118100501255" style="zoom: 83%;" />  

(Figures 1-4)

From Figure 1-4, we can see several components, which are the contents we need to care about. Next, we will explain the contents involved in the scene:

- # The sky of the environment #

- # The light of the environment #

- # Environment reflective #

- # Environment fog #

- # Lightmap (cake)



<span id="二场景天空"></span>

## 2. Scene sky

The way to realize the sky of the scene is the sky box. The sky box is a visual technology that makes the scene look wider and boundless. It uses a seamless closed texture to wrap the camera's viewport 360 degrees without dead ends. The sky box also It is the sky in the 3D world.

In Figure 2-1 we can see the skybox. The idea of ​​a skybox is to draw a large cube and then place the observer in the center of the cube. When the camera moves, the cube also moves with the camera, so that the camera never moves to the edge of the scene. This is the same as the situation in our real world. We can see that the distant sky touches the horizon, but no matter how we move in that direction, we cannot reach that place.

<img src="/zh/3.0/ide/sceneeditor-environment-2-2.png" alt="image-20221117162222911" style="zoom:50%;" /> 

(Figure 2-1)



The sky renderer component `Sky Renderer` is the default component of the Scene3D scene to specify the network shape of the sky box.

<img src="/zh/3.0/ide/sceneeditor-environment-2-1.png" alt="image-20221117154028457" style="zoom: 50%;" /> 

(Figures 2-2)



<span id="21-组件属性"></span>

### 2.1 Component properties

`Mesh Type`: Mesh shape. Currently the engine provides two common sky boxes: **Cube** and **Sphere**. Its neutral medium mesh is more common.

`Box`: Cube Sky Box

`Dome`: Sphere sky box

`Material`: Specifies the material of the sky box

<img src="/zh/3.0/ide/sceneeditor-environment-2-3.png" alt="image-20221117162817847" style="zoom:50%;" /> 

(Figures 2-3)

Expanding DefaultSkyMaterial, as shown in figure 2-3, is the sky box being used, which we currently use with LayaAir's interior.`SkyPanoramic` shader ，`SkyPanoramic` The color and texture are two of the most important settings, and we will describe in detail in the chapter on the three skycases that LayaAir 3.0 offers. `SkyPanoramic`、`Skybox`、`SkyProcedural`

 *Caution: If you need to use `SkyProcedural` program to make the sky, you can only use the spherical sky. This is because the vertebrae that is used by the matricial uses is colored and requires fine vertex information.*

 * About the material used in the sky box `SkyProcedural` Program the sky material with `SkyBox` The sky box, the material, in the back. **Material material** ♪ I've got a story ♪

About `SkyPanoramic` matricial, let's see how it's set.

`Tint Color`: Colours, like figures 2-4, change colours to see the changed colours folded to texture

<img src="/zh/3.0/ide/sceneeditor-environment-2-4.png" alt="image-20221117164116006" style="zoom:33%;" /> 

(Figures 2-4)

`Rotation`: Rotation, 0 to 360 degrees, can help us reposition the sky box.

The skybox changes as the perspective is rotated, and we can observe distant views in all directions. Of the two meshes currently provided, the box-shaped sky has less vertex data, so the performance of this type of sky is better.

`Panoramic Texture`: Skybox texture cap (a spherical model corresponds to a texture map)



<span id="211-立方体天空"></span>

#### 2.1.1 **Cube Sky**

Six pieces of texture map that can be seamlessly connected to a cube skybox, as shown in Figure 2-5

<img src="/zh/3.0/ide/sceneeditor-environment-2-6.png" alt="sky" style="zoom: 100%;" /> 

(Figures 2-5)



<span id="212-球形天空"></span>

<span id="212-spherical-sky"></span>


#### 2.1.2 **Sphere sky**

It is composed of a spherical model and a corresponding texture. The example used is a texture corresponding to a spherical model, as shown in Figure 2-6

<img src="/zh/3.0/basics/3d-beginner-4-4.jpg" alt="sky" style="zoom: 33%;" /> 

(Figures 2-6)



Basically, after using textures and colors, and configuring the sky box material, we can add a good sky effect to our scene.

<img src="/zh/3.0/ide/sceneeditor-environment-2-7.webp" style="zoom:80%;" /> 

(Animation 2-7)

Run the 3D-RPG project, rotate the camera, and you can see the effect of the sky box, as shown in the animation 2-7



<span id="22-使用代码设置场景天空材质"></span>

### 2.2 Use code to set the scene sky material

Of course, we can also load and specify the skybox through code

```typescript
var skyRenderer = this.scene.skyRenderer;
//Load Camera Sky Box
Laya.Material.load("sky2.lmat", Laya.Handler.create(null, function(mat: any) {
    //Modify Sky Boxer's Sky Box
    skyRenderer.material = mat;
}));
```



<span id="23-ide中创建天空盒"></span>

### 2.3 Create skybox in IDE

<span id="231-更改ide默认的球形天空盒"></span>

#### 2.3.1 Change the IDE’s default spherical skybox

When we use the IDE to create a 3D scene, the default is a spherical skybox using the SkyPanoramic material, as shown in Figure 2-8

<img src="/zh/3.0/ide/sceneeditor-environment-2-8.png" style="zoom: 50%;" /> 

(Figures 2-8)

Since the system's material is inside the IDE, it cannot be modified directly. If you need to modify it, you can copy the same skybox material to the assets directory by cloning, as shown in animation 2-9.

<img src="/zh/3.0/ide/sceneeditor-environment-2-9.webp" style="zoom:50%;" /> 

(Animation 2-9)

Then prepare a new spherical skybox texture, as shown in Figure 2-10

<img src="/zh/3.0/ide/sceneeditor-environment-2-10.png" style="zoom: 50%;" />

(Figure 2-10)

Drag the new texture into the cloned material, as shown in animation 2-11

<img src="/zh/3.0/ide/sceneeditor-environment-2-11.gif" style="zoom:50%;" />

(Animation 2-11)

At this time, whether in the IDE scene or the preview effect, the skybox has been replaced with a new one.



<span id="232-更改立方体天空盒"></span>

#### 2.3.2 Change cube skybox

If the developer wants to use a cube skybox, first we change the material of the above skybox to Skybox, as shown in animation 2-12

<img src="/zh/3.0/ide/sceneeditor-environment-2-12.gif" style="zoom:50%;" /> 

(Animation 2-12)

The Laya.SkyBox material supports 6 seamlessly connected textures, but you need to create a Cube Texture first. As shown in the animation 2-13, create a Cube Texture in the assets directory.

<img src="/zh/3.0/ide/sceneeditor-environment-2-13.gif" style="zoom:50%;" /> 

(Animation 2-13)

In Cube Texture, add the 6 pre-prepared textures and click Apply, as shown in Figure 2-14

![image-20230206205930406](/zh/3.0/ide/sceneeditor-environment-2-14.png)

(Figures 2-14)

Finally, drag the Cube Texture with the map configured into the skybox Texture of the skyBox material. The cube skybox is configured and you can see the effect by running the scene.

<img src="/zh/3.0/ide/sceneeditor-environment-2-15.png" style="zoom:50%;" /> 

(Figures 2-15)



<span id="三环境光"></span>

## 3. Ambient light

Ambient light, also called diffuse ambient light, is the light that exists around the scene. and does not come from any specific light source. It can make an important contribution to the overall look and brightness of a scene.
Ambient light can be useful in many situations, depending on the art style you choose. This can also be used if you need to increase the overall brightness of the scene without adjusting individual lights.

As shown in Figure 3-1, in 3D-RPG project `EnvironmentLight` component to specify environmental light

<img src="/zh/3.0/ide/sceneeditor-environment-3-1.png" alt="image-20221117170711667" style="zoom: 50%;" /> 

(Figure 3-1)



<span id="31-组件属性"></span>

### 3.1 Component properties

`Ambient Mode`: The pattern of environmental light is divided into two types

`SolidColor`: Fixed colour. Use environmental light color Ambient Color as environment light source

`Ambient Intensity`: Colour intensity.

`Spherical Harmonics`: Harming light, which is generated through the Sky Box, directly affects the object, followed by the IBL to adjust the effect when it is selected to use the ball.



<span id="32-固定颜色"></span>

### 3.2 Fixed color

<img src="/zh/3.0/ide/sceneeditor-environment-3-2.png" alt="image-20221121163117052" style="zoom:47%;" /> 

Figure 3-2



We use a simple scene as a reference, when we turn off the Direction Light (Figure 3-2)

<img src="/zh/3.0/ide/sceneeditor-environment-3-2.gif" style="zoom: 73%;" /> 

GIF (3-2)

You can see how the color changes to the ambient light when using Ambient Color, as shown in animation 3-2.



<span id="311-代码使用"></span>

#### 3.1.1 Code usage

Ambient light color (`AmbientColor`) blends a tint into the material and brightens it to simulate lightbox illumination. If a skybox is configured and `Scene3D.AmbientColor` is not set, LayaAir 3.0 uses the skybox as the ambient light source by default, through spherical harmonic lighting.

We can also modify the ambient light of the current scene through code

```typescript
//Set landscape light
scene.ambientColor = new Laya.Color(0,0,0,0);
```



<span id="33-球谐光照"></span>

### 3.3 Spherical harmonic lighting

You can see the effect of using spherical harmonic lighting. The surface of the object is affected by the sky box, as shown in the animation 3-3. In the next section, we will introduce the specific usage of using spherical harmonic lighting to affect the environment reflection IBL method.

<img src="/zh/3.0/ide/sceneeditor-environment-3-3.gif" style="zoom:80%;" /> 

GIF (3-3)



<span id="四环境反射"></span>

## 4. Environmental reflection

The function **Environmental reflection** provides an effective smooth reflection effect for every place on the scene. Some of the important material, such as metals, depends on the various directions of the reflection, which is the function provided by the environmental reflection. 
There are two types of scene environment reflection, skybox reflection and custom reflection. If you want to have a reflection effect, you must have a reflection material in the object Shader. If there is no reflection material, there will be no effect. The default BlinnPhong does not support it. The PBR material supports environmental reflection.

`ReflectionProbe` is the environmental reflection of Scene3D scenes, as shown in figure 4-1

<img src="/zh/3.0/ide/sceneeditor-environment-4-1.png" alt="image-20221117174719224" style="zoom:100%;" /> 

(Figure 4-1)



<span id="41-组件属性"></span>

### 4.1 Component properties

 `Source`: Sources of reflection

`Skybox`: Select this option to use the Sky Box as a reflection source

`Custom`: Select this option to use a custom reflective source

`Resolution`: If the sky box is selected for reflection, it can be set resolution



<span id="42-天空盒作为反射源"></span>

### 4.2 Skybox as reflection source

The effect of spherical harmonic lighting in the previous chapter, animation (3-3), shows the use of the sky box set by the scene as an environmental reflection



<span id="43-自定义反射源作为反射源"></span>

### 4.3 Custom reflection source as reflection source

`Cubemap`: If a self-defined reflection is selected, a confluence of six separate squares will be used, which will map multiple textures into a single texture, as shown in figure 4-2.

<img src="/zh/3.0/ide/sceneeditor-environment-2-6.png" alt="img" style="zoom:100%;" />  

(Figures 4-2)

Note: The texture map must be set to the texture shape of the Cube

<img src="/zh/3.0/ide/sceneeditor-environment-4-3.png" alt="image-20221117193545370" style="zoom:100%;" /> 

(Figures 4-3)

Drag the cubemap image into cubemap and configure Cubemap

As shown in Figure 4-4, then click Generate Light to generate the reflection effect

<img src="/zh/3.0/ide/sceneeditor-environment-4-5.png" alt="image-20221117200230899" style="zoom:90%;" /> 

(Figures 4-4)

As shown in Figure 4-5, the reflection of the sphere uses the specified skybox texture instead of the scene’s skybox.

<img src="/zh/3.0/ide/sceneeditor-environment-4-4.png" alt="img" style="zoom: 80%;" />  

(Figures 4-5)

Either sky box, we can use IBL to better process the reflection, but first we have to generate lighting `Generate Light`
By clicking on the `Generate Light` button, it starts generating an environmental reflection, as shown in figure 4-6.

<img src="/zh/3.0/ide/sceneeditor-environment-4-7.png" alt="image-20221118203047952" style="zoom:50%;" /> 

(Figures 4-6)

After the generation process is introduced, from the ReflectionProbe component, you can see that IBL Tex has additional sky box textures, as shown in Figure 4-7

<img src="/zh/3.0/ide/sceneeditor-environment-4-6.png" alt="image-20221118203236237" style="zoom:50%;" />  

(Figures 4-7)



<span id="43-ibl介绍"></span>

### 4.3 Introduction to IBL

`IBL` is an important source of real feelings based on physical rendering, and is a solution to environmental lighting. For most cases, environmental light comes from the Sky Box, which is `cubemap` texture map. Therefore, the focus of `IBL` is on how to get lighting information from images.

`iblSamples`: The more you sample, the closer you get to reality.

`ibl Tex`: Environmental Cube `Cubemap`) 

`ibl Tex RGBD`: Default use of RGB bathymetry

When IBL is used, environmental light must be in the `Spherical Harmonics` mode, and when click`Generate Light` it can be seen that IBL Text texture will automatically generate and can be adjusted to reflect effects of 3D objects of mass.



<span id="五场景雾"></span>

## 5. Scene fog

The fog effect plays an important role in the project. The fog effect is equivalent to turning on the atmosphere. It looks hazy and makes the scene more realistic. The LayaAir 3.0 engine can set the fog effect visible distance (equivalent to density) and fog effect color of the scene. Proper use of atomization can not only improve game performance, but also increase the gaming experience.

MistConponent `Fog` is the default component for Scene3D scene, as shown in Figure 5-1

<img src="/zh/3.0/ide/sceneeditor-environment-5-1.png" alt="image-20221117194741681" style="zoom:50%;" /> 

(Figure 5-1)



<span id="51-组件属性"></span>

### 5.1 Component properties

`Fog Start`: The beginning of fogging

`Fog Range`: Distance at the thickest point of fogging

`Fog Color`: The color of fog

First check the fog properties, then adjust the range of fog and the color of fog



<span id="52-代码使用"></span>

### 5.2 Code usage

```typescript
//Fog code
this.scene.enableFog = true;
//Set the color of the fog
this.scene.fogColor = new Laya.Color(0,0,0.6);
//Sets the starting position for fogging, as opposed to the distance of the camera
this.scene.fogStart = 10;
//Sets the distance where the fog is strongest.
this.scene.fogRange = 40;
```



<span id="六光照贴图"></span>

## 6. Light map

In 3D game scenes, relying on real-time rendering of lights and models to produce projection and color effects is very performance-intensive. Especially on mobile platforms, the graphics card function of mobile phones is not powerful. If all real-time light shading is used, the performance overhead will be very large and the game will become laggy.
Scene light mapping is designed to solve this problem. Its advantage is that it can make static scenes look more realistic, rich, and three-dimensional with less performance consumption. The disadvantage is that dynamic lighting cannot be processed in real time.
Let's compare the effect of not using light maps and using light maps.

<img src="/zh/3.0/ide/sceneeditor-environment-6-10.png" alt="img" style="zoom: 80%;" /> 

(Figure 6-1) No light map used

<img src="/zh/3.0/ide/sceneeditor-environment-6-9.png" alt="img" style="zoom:80%;" /> 

(Figure 6-2) Light map is used

We see that the difference is obvious, now let's explain how to generate light maps.



<span id="61-组件属性"></span>

### 6.1 Component properties

When we create a new scene, the default `Lighting` component is not set, as in figure 6-3

<img src="/zh/3.0/ide/sceneeditor-environment-6-3.png" alt="image-20221118104253399" style="zoom:50%;" /> 

(Figures 6-3)

`Lightmaps`: Lightmap, a group of texture map, without bakement, does not need to click plus +

`Lighting Setting`: Lightmap Settings File, which we will create next

`Bake`: Baker buttons to generate baking



<span id="62-创建光照设置文件"></span>

### 6.2 Create lighting settings file

Create a `LightingSetting` file next if 6-4

<img src="/zh/3.0/ide/sceneeditor-environment-6-4.png" alt="image-20221118111523723" style="zoom:40%;" /> 

(Figures 6-4)

Drag the generated file into `Lighting Settings`

<img src="/zh/3.0/ide/sceneeditor-environment-6-5.png" alt="image-20221118111712233" style="zoom:33%;" /> 

(figures 6-5)



<span id="63-属性详解"></span>

### 6.3 Detailed explanation of attributes

Here's what we can see. `LightingSettings` All of it

<img src="/zh/3.0/ide/sceneeditor-environment-6-6.png" alt="image-20221118111818606" style="zoom: 50%;" /> 

(Figures 6-6)

`Max lightmap size`: The larger the size of lightmap, the clearer the size

`Mode`：

`Bake`: The model will generate the baking map (segment of several copies according to the scene)

`View`: The mode will generate a renderer map (only one)

`Max sample`: Sample value, the greater the impact, the longer the time

`Denoise`: Clear noises from lightmap, off noise settings

`Enable`: Whether to open

`prefillter`: Noise, you can choose. 

​		`accurate` Fine

​		`fast` Quick

`none` None

`Denoise Type`: Noise method, you can choose. 

`optix` Go to the nooptix method.

`openimagedenoise` Go to the Nooopenimagedenoise method, the best way in the industry.

`none` None

`AO`: Controls the relative brightness of the surface of the baking environment. The lightmap calculated for baking lighting lighting

`Bounces`: AO ejects, the greater the value, the slower. Default: 8

`Factor`: AO impact parameter. Default: 1

`Distance`: The greater the value, the better the effect, but the slower the baking. Default: 6

`Bounce`: Number of light bounces

`Diffuse bounce`: The number of bounces. Default: 4

`Transmission bounce`: The number of refractions of transmutation light. Default: 12

`Glossy bounce`: Number of bounces of glass. Default: 4

`Total bounce`: Number of bounces. Default: 3

`Sample_clamp_direct`: Default: 0, used to reduce direct light noise

`Sample_clamp_indirect`: Default: 10, used to reduce indirect noise, but lights get dark.

`Margin`: Rendering the extended edges to solve the problem of the blacking of the border, generally option 16.

`Margin higher filter`: High-precision sampling of boundaries

`Scene Module Scale`: The whole scene lightmap size scale



<span id="64-烘焙"></span>

### 6.4 Baking

When the parameters are set, click on Baker, and in a few minutes you will automatically generate the lighting chart after the bake and add it to `Lightmaps`, as shown in figure 6-7.

<img src="/zh/3.0/ide/sceneeditor-environment-6-7.png" alt="image-20221118145656997" style="zoom:50%;" /> 

(Figures 6-7)



Light mapping generates a new texture based on the texture of the object itself, as shown in Figure 6-8

<img src="/zh/3.0/ide/sceneeditor-environment-6-8.png" alt="image-20221117174541292" style="zoom: 50%;" /> 

(Figures 6-8)



The baked scene has lighting effects and shadow effects on the trees, as shown in Figure 6-9

<img src="/zh/3.0/ide/sceneeditor-environment-6-9.png" style="zoom:80%;" /> 

(Figures 6-9)

Through comparison, we can see the effect brought by light mapping, and the rendering efficiency is very high, without the need for real-time lighting. Figure 6-10 is a comparison picture without light mapping.

 <img src="/zh/3.0/ide/sceneeditor-environment-6-10.png" style="zoom:80%;" />

(Figures 6-10)



<span id="七场景管理"></span>

## 7. Scene management

The 3D-RPG project is just a 3D project with only one scene. Large-scale projects are composed of multiple scenes. Reasonable management of 3D scenes will improve our development efficiency.



<span id="71-创建新场景"></span>

### 7.1 Create a new scene

Open the Project resource directory of the 3D-RPG project, and you can see that there is a scene folder here, as shown in Figure 7-1. It is a good habit to store other scene files here, and it looks clearer.

<img src="/zh/3.0/ide/sceneeditor-environment-7-1.png" alt="image-20221207110543323" style="zoom:50%;" /> 

(Figure 7-1)



For example, in the 3D-RPG project, we create a game login scene with a game scene. `Login` Scene, as shown in figure 7-2

<img src="/zh/3.0/ide/sceneeditor-environment-7-2.gif" style="zoom:50%;" /> 

(Animation 7-2)



You can also create a scene from New Scene in the editor's File menu and save it to the scene directory, as shown in animation 7-3.

<img src="/zh/3.0/ide/sceneeditor-environment-7-3.gif" style="zoom:50%;" /> 

(Animation 7-3)



<span id="72-场景重命名"></span>

### 7.2 Scene renaming

If you want to rename the scene, you can rename the scene file directly in Project, as shown in animation 7-4.

<img src="/zh/3.0/ide/sceneeditor-environment-7-4.webp" style="zoom:50%;" /> 

(Animation 7-4)



<span id="八场景切换和加载资源"></span>

## 8. Scene switching and loading resources

In the process of 3D game development, we often need to create multiple scenes. The main program of the game needs to load scenes for switching, and at the same time release old scene resources and memory.



<span id="81-代码切换场景"></span>

### 8.1 Code switching scenario

The sample code is as follows:

```typescript
//Open the specified scene and show Scene2D and Scene3D
Laya.Scene.open("scene/Game.ls",true, null, Laya.Handler.create(this, this.onLoaded), Laya.Handler.create(this, this.onLoading));

//Closes the specified scene
Laya.Scene.close("scene/Login.ls")

//Destruction of designated scenes
Laya.Scene.destroy("scene/Login.ls")
```

<span id="82-场景资源加载"></span>

### 8.2 Scene resource loading

The sample code is as follows:

```typescript
//Loading by Laya.Scene3D
Laya.Scene3D.load('scene/Game.ls', Laya.Handler.create(null, function (res:any){
	Laya.stage.addChild(res);
}));

//Load it the way Laya.load the roots.
Laya.loader.load('scene/Game.ls', Laya.Handler.create(this, this.onLoaded), Laya.Handler.create(this, this.onLoading)).then( (res)=>{
    let scene = res.create();
    //scene.scene3D Access to Scene3D resources
    Laya.stage.addChild(scene.scene3D);
    
});
```

