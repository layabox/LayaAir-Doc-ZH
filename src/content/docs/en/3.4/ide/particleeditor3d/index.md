---
title: "3D particle editor"
description: "In the encyclopedia, a particle refers to the smallest component of matter that can exist in a free state."
slug: "ide/particleeditor3d"
---

<span id="一3d粒子编辑器基础"></span>

<span id="1-the-foundation-of-3d-particle-editor"></span>


## 1. Basics of 3D particle editor

<span id="什么是3d粒子"></span>

<span id="what-is-3d-particle"></span>


### What are 3D particles?

In the encyclopedia, a particle refers to the smallest component of matter that can exist in a free state.

In the LayaAir engine, particles in the 3D particle system can be used to simulate non-fixed natural phenomena such as smoke, fog, water, fire, rain, snow, and streamers. Since the shapes of the above-mentioned natural objects have no fixed shapes, they cannot be simulated and implemented with fixed models. Multiple models need to be combined into a complete visual effect, and 3D particles are the smallest unit of the combined effect, but it needs to be noted. What's interesting is that the particles are not a three-dimensional model, but a patch model.

<span id="火焰效果展示"></span>

### Flame effect display

<img src="/zh/3.0/ide/particleeditor-1.webp" alt="1" style="zoom:50%;" /> 

(Animation 1)

<span id="二layaair引擎中创建3d粒子"></span>

<span id="2-creating-3d-particles-in-layaair-engine"></span>


## 2. Create 3D particles in the LayaAir engine

<span id="21-粒子节点"></span>

#### 2.1 Particle Node

Under the Scene3D node in the scene, you can create 3D particles by right-clicking the mouse.

<img src="/zh/3.0/ide/particleeditor-2.png" alt="2" style="zoom:40%;" /> 

(Figure 2.1.1-1)

Default particle system adds finishing effects

<img src="/zh/3.0/ide/particleeditor-10.gif" alt="10" style="zoom:33%;" /> 

(Animation 2)

<span id="22-预制体"></span>

#### 2.2 Prefab

If you consider that 3D particles need to be reused, it is recommended to use prefabs. Create the prefab under Assets. After double-clicking to open the prefab, create 3D particles by right-clicking on the Sprite3D node.

<img src="/zh/3.0/ide/particleeditor-12.png" style="zoom:60%;" /> 

(Figure 2.1.2)

<span id="三3d粒子的使用"></span>

<span id="3-the-use-of-3d-particles"></span>


## 3. Use of 3D particles

<span id="3d粒子的使用由三部分构成"></span>

### The use of 3D particles consists of three parts

- ### **particle system  component**

- ### **Particle Render Module**

- ### **Particle Shader**

  <img src="/zh/3.0/ide/particleeditor-46.png" alt="image-20221104145528912" style="zoom:40%;" /> 

  (Figure 3.0) As you can see from Figure 3.0, when a 3D particle is created, these three components will be added automatically. Let’s learn more about the use of each system.

<span id="31-粒子系统组件-shurikenparticlesystem"></span>

<span id="31-particle-system-component-particlesystem"></span>


### 3.1  particle system  component  `ShurikenParticleSystem`

The particle system is the basis for the special effects performance of the LayaAir engine. Usually the position and movement of the particle system in the three-dimensional space are controlled by the emitter. The emitter is mainly represented by a set of particle behavior parameters and its position in three-dimensional space. Particle behavior parameters can include particle generation speed (i.e., the number of particles generated per unit time), particle initial velocity vector (such as when to move in which direction), particle lifetime (how long it takes for the particle to annihilate), particle color, particle life cycle changes in and other parameters, etc.

<span id="粒子系统组件分类"></span>

#### Classification of particle system components

In the LayaAir editor, the particle system component consists of five parts

<img src="/zh/3.0/ide/particleeditor-1.png" alt="1" style="zoom:50%;" /> 

(Figure 3.1)

<span id="311-基础面板-general"></span>

<span id="311-basic-panel-general"></span>


#### 3.1.1 Base Panel `General`

The default is the general module of the particle system, which is used to set the basic settings of the particle system. This module is an inherent module and cannot be disabled. This module defines a series of basic parameters such as the duration, cycle mode, emission speed, and size of particles during initialization.

<img src="/zh/3.0/ide/particleeditor-4.png" alt="4" style="zoom:50%;" /> 

(Figure 3.1.1-1)

`Duration`: Particle system The duration of continuous particle firing, or the possibility of multiple particle firing over a cycle period, when it reaches the set time, the particle stops firing.

​	*Note: It is not a particle's life cycle time, and the following is a particle's life cycle time.*

<img src="/zh/3.0/ide/particleeditor-2.gif" alt="2" style="zoom:50%;" /> 

(Animation 3) The effect when Duration is 5. When 5 seconds is reached, particles will no longer be emitted, and the Loop must be set to not start.

`Loop`: If enabled, parte system starts again and continues to repeat loops at the end of the said duration

`Play On Awake`: If enabled, particle system will start automatically when creating the object

`Start Delay`: Delays before the launch of the system after commissioning, two options for delay are available
		`Constant` Fixed time
		`Random Between Two Constant` Random value from the smallest to the maximum of two times

<img src="/zh/3.0/ide/particleeditor-3.gif" alt="3" style="zoom: 40%;" /> 

(Animation 4) shows the random method using a minimum of 2 to a maximum of 5 seconds. You can see that at the 4th second, the particles start to emit.

`Start Lifetime`: Controlling the life cycle of each particle, that is, how long after the particle has disappeared, it can be a random value between two numbers

<img src="/zh/3.0/ide/particleeditor-4.gif" alt="4" style="zoom:36%;" /> 

(Animation 5) shows the effect of using Start Lifetime of 3, showing that it takes 3 seconds for each particle to be emitted and disappear.

`Start Speed`: The initial velocity of each particle in the appropriate direction can be selected for two modes of delay
		`Constant` Fixed value
		`Random Between Two Constant` Random value from the smallest to the maximum

Animation 5 shows the speed effect when using Start Speed ​​of 5

`Start Size`: The initial size of each particle, if you want to control the size of each axis separately, enable option 3D. You can select two delay options.
		`Constant` Fixed value
		`Random Between Two Constant` Random value from the smallest to the maximum

<img src="/zh/3.0/ide/particleeditor-38.png" alt="image-20221104102146889" style="zoom: 38%;" /> 

(Figure 3.1.1-2) It shows that the Start Size is randomly between 1 and 5. You can see that the particles on the left are large and small.

​	*Note: The size of the particle is irrelevant to the size of the texture map it uses. The size of a 100-pixel texture map is almost as large as that of a 500-pixel texture map, so it can be seen that StarSize sets the diameter of the particle, not the diameter of the texture map scale.*

`Start Rotation`: The initial rotation angle of each particle. If you want to control the rotation of each axis separately, enable option 3D. You can choose two ways to delay.
		`Constant` Fixed value
		`Random Between Two Constant` Random value from the smallest to the maximum

<img src="/zh/3.0/ide/particleeditor-39.png" alt="image-20221104102637418" style="zoom:39%;" /> 

(Figure 3.1.1-3) It shows that Start Rotation is randomly between 1 and 360. You can see that the particles on the left rotate in various directions.

`Start Color`: The initial colour of each particle

<img src="/zh/3.0/ide/particleeditor-40.png" alt="image-20221104103039063" style="zoom:40%;" /> 

(Figure 3.1.1-4) shows the effect of the Start Color being red

*Note that even if the red particles are set in StarColor, the effects are not pure red, and the particles and particles, the sky, the red squares and the places where they are folded have become different colours because the final display is controlled by the shadow, and when we set the particles, the selected RedingMode is Addive, so eventually the effects are colored by the light coming from the particles. You can try to select a different shadow option to observe change.*

<img src="/zh/3.0/ide/particleeditor-41.png" alt="image-20221104103526729" style="zoom:39%;" /> 

(Figure 3.1.1-5) shows the effect of RenderingMode being Additive

`Gravity Modifier`: Sets the physical gravity value. Zero closes the gravity.

<img src="/zh/3.0/ide/particleeditor-5.gif" alt="5" style="zoom:50%;" /> 

(motion map 6) shows the effect of using `Gravity Modifier` as 5 

`Simulation Space`: Control whether particles follow particle launchers

`Local`: Particle generation follows the movement of the coordinates of the particle launcher, in which the movement of the particle launcher takes place on each particle.

`World`: Particle generation does not follow a particle launcher and moves directly within the world coordinates system.

`Simulation Speed`: Adjusting the speed of the entire party system update

`Scale Mode`: Scale mode for particle control

`Hierarchy` (hierarchical structure): influenced by your own scale with father node at the same time

`Local` (local): Only by itself

​	`Shape` Scale only applies to launch shapes, i.e. to the launch position of particles, the size of which is not affected by scale

`Max Particles`: The maximum number of particles in a system. If the limit is reached, some particles are removed. If set to 1, the particle system will eject particles one by one.
`Auto Random Seed`: Automatic particle random seeds, which will be shown differently after the operation. Remove the ticking, you can fill in the value of random seeds, different values, and slightly different how the particles are launched.

<span id="312-发射模块-emission"></span>

<span id="312-emission-module-emission"></span>


#### 3.1.2 Launch module `Emission`

This module is part of the particle system component and is used to specify the properties of emitted particles. When creating a new particle system, the Emission module is enabled by default.

<img src="/zh/3.0/ide/particleeditor-5.png" alt=" " style="zoom: 50%;" /> 

(Figure 3.1.2)

`Enable`: Whether to enable
`Rate over Time`: Number of particles per second fired
`Rate over Distance` Number of particles per mobile distance unit, which is a very useful model for modelling particles actually produced by the movement of the object (e.g. dust left by the wheels of the mud road)
`Bursts`: The outbreak is an event that produces particles. These settings allow for the release of particles at the specified time.

<img src="/zh/3.0/ide/particleeditor-6.gif" alt="6" style="zoom:50%;" /> 

(Animation 7) shows using a Rate Over Time of 5 to emit 5 particles per second, and using a set of Bursts to suddenly emit 30 particles at the 3rd second.

<span id="313-形状模块-shape"></span>

#### 3.1.3 Shape module `Shape`

This module defines the volume or surface from which particles are emitted, and the direction of the starting velocity.

<img src="/zh/3.0/ide/particleeditor-6.png" alt="6" style="zoom:50%;" /> 

(Figure 3.1.3-1)

`Shape Type`: The selection of shapes affects the area in which the particles can be launched and the initial direction of the particles. For example, a Sphere ejects particles in all directions and a Cone ejects a dispersed particle stream.
1,`Sphere`: ball, capable of firing particles on all sides.
	`Radius`: Radius
	`Emit from shell`: Launched from shell
	`Randomize Direction`: Random direction

<img src="/zh/3.0/ide/particleeditor-7.gif" alt="7" style="zoom: 45%;" /> 

(Mobile graph 8) Shows the use of a sphere, a radius of three, launched from the edge of the sphere.

2,`Hemisphere`: Hemispheric shape
	`Radius`: Radius
	`Emit from shell`: Launched from shell
	`Randomize Direction`: Random direction

<img src="/zh/3.0/ide/particleeditor-42.png" alt="image-20221104113658052" style="zoom:50%;" /> 

(figure 3.1.3-2)

Three, `cone`: The cone, so the particles are drawn from a point to a circle like the light of the flashlight.
	`Angle DEG`: The angle of the circle of shape
	`Radius`: Radius
	`Length`: Length
	`Emit from`: means of launch
		`Base`: based on the bottom of the cone
		`Base Shell`: Based on conical bottom shell
		`Volume`: based on the inner cone
		`Volume Shell`: Based on conical interior shell
	`Randomize Direction`: Random direction

<img src="/zh/3.0/ide/particleeditor-8.webp" alt="8" style="zoom:50%;" /> 

 It shows the use of a conical, a radius of two, a conical length of six, launched from inside the cone.

4,`Box`: Box shapes that allow all particles to be launched in a single direction, which can be a good simulation of the effect of rain and snow.
	`Length`: Length of XYZ directions
	`Randomize Direction`: Random direction

<img src="/zh/3.0/ide/particleeditor-43.png" alt="image-20221104114904448" style="zoom: 40%;" /> 

(Figure 3.1.3-3)

5, `circle`: Ring
	`Radius`: Radius
	`Angle DEG`: Circle angle
	`Emit From Edge`: Launched on edge
	`Randomize Direction`: Random direction

<img src="/zh/3.0/ide/particleeditor-44.png" alt="image-20221104115105636" style="zoom:41%;" /> 

(Figures 3.1.3-4) 

<span id="314-生命周期lifetime"></span>

<span id="314-lifetime-lifetime"></span>


#### 3.1.4 Life cycle `Lifetime`

This module defines the properties of the emitted particles during their lifetime.

<img src="/zh/3.0/ide/particleeditor-7.png" alt="7" style="zoom:50%;" /> 

(Figure 3.1.4)

1, `Velocity over Lifetime`: velocity in life cycle
	`Constant`: Constant mode, constant speed
	`Curve`: Curve mode
	`Random from two Constant`: Random speed mode
	`Random between two Curve`: Random value in two curves	
	 `Space`: Space
		`Local`: Model space
		`World`: World Space
2, `Color over Lifetime`: Colours in the life cycle
	`Constant`: Constant mode, color constant
	`Gradient`: Gradient mode
	`Random from two Constant`: Random two-colour mode
	`Random between two Gradient`: Random value in two gradients
3, `Size over Lifetime`: Size during life cycle
		`Separate Axes`: Separation by axis
		`Curve`: Curve mode
		`Random Between Two Contants`: randomly selected values in two constants
		`Random between two Curve`: Random value in two curves

4, `Rotation over Lifetime`: Rotation in life cycle
	 `Separate Axes`: Separation by axis
		`Constant`: Constant
		`Curve`: Curve mode
		`Random Between Two Contants`: randomly selected values in two constants
		`Random between two Curve`: Random value in two curves

<span id="315-纹理动画-texture-sheet"></span>

<span id="315-texture-animation-texture-sheet"></span>


<span id="315-textture-animation-texture-sheet"></span>

#### 3.1.5 Texture Animation `Texture Sheet`

The raw material used to play particle animations is a texture that contains a group of **Frame Animation** that can be animated to render particles.

Frame Animation: A picture of a complete animation is called animation, using multiple pictures, each of which is a frame. Or a big picture, which contains all of the frames of an animation.

<img src="/zh/3.0/ide/particleeditor-fireball.png" alt="Fireball" style="zoom: 33%;" /> 

(Figure 3.1.5-1)

<img src="/zh/3.0/ide/particleeditor-8.png" alt="8" style="zoom:50%;" /> 

(figure 3.1.5-2)

LayaAir currently uses grid mode (Grid)

`Tiles`: Number of blocks divided on X (hierarchical) and Y (vertical) directions

`Animation`: Animation mode can be set to whole or single lines (i.e., each line represents a separate animation sequence)

`Frame`: Set the frame

`Type`: Frame type

`Constant`: Number of fixed frames

`Curve`: A curve specifying how the animated frame will increase over time.

`Random Between two constant`: Random between two fixed frame numbers

`Random Between two curve`: Random between two curves

`Start Frame`: Start frame, allow you to specify which frame should the particle animation begin.

`Cycles`: Number of times animated sequences repeat within the particle life cycle

<img src="/zh/3.0/ide/particleeditor-45.png" alt="image-20221104120252249" style="zoom:50%;" /> 

(Figure 3.1.5-3) The process of use is described in the Flame Example Section IV.

<span id="32-粒子渲染模块-shurikenparticlerenderer"></span>

### 3.2 Particle Rendering Module `ShurikenParticleRenderer`

The design of the Renderer module determines the image of a particle, the model, how it is changed, colored and over-painted by other particles.

#### <img src="/zh/3.0/ide/particleeditor-9.png" alt="9" style="zoom: 50%;" />

(Figure 3.2)

`Receive Shadows`: Determines whether particles in this system can receive a shadow from another source. Only non-transparent materials can receive a shadow.

`Cast Shadows`: If this program is enabled, particle system will create shadow when projecting a shadow light shooting.

`Scale In Lightmap`: Adjust the density of pixels in the final LightMap of a particular object.

`Materials`: The material to rewrite particles

`Render Mode`: How to generate a rendering image from a graphic image (or mesh).

1,`Billboard`: render particles billboards, always to the camera

2,`Stretched Billboard`: particles are allowed to be used while facing the camera
	`Speed Scale`: Set length according to particle speed
	`Length Scale`: The length of particles is determined by comparing their width.

3,`Horizontal Billboard`: Particle level parallel to XZ bottom level

4,`Vertical Billboard`: The particles are straight on the Y axis, but face the camera.

5,`Mesh`: The particles are rendered from 3D mesh instead of texture

<img src="/zh/3.0/ide/particleeditor-10.gif" alt="10" style="zoom:50%;" /> 

(GIF)

`Sorting Fudge`: Sorting corrections, using this will affect the painting order. Particle system with lower `Sorting Fudge` values, is more likely to be drawn at last, showing it in front of transparent objects and other parte systems

<span id="33-粒子着色器-particleshuriken"></span>

<span id="33-particle-shader-particleshuriken"></span>


### 3.3 Particle shadow `PARTICLESHURIKEN`

Select a particle for Laya in the material to add a shadow (PARTICLESHURIKEN) of the laya built-in particles which can render various parts system
Effect. All particles are using this material.

#### <img src="/zh/3.0/ide/particleeditor-10.png" alt="10" style="zoom:50%;" />

(Figure 3.3)

`Color`: Specify the colour of the particles.

`Texture`: Specifies the texture texture map used by particles

`Alpha Test Value`: At the start of the transparency test, the current pixels decide whether to export colours according to the set conditions

`Tiling Offset`: Get texture flatten and offset

`Material Render Mode`: Set Rendering Mode

`Opaque`: Default settings for ordinary entity objects in areas without transparency.
`Cutout`: Allows the creation of hard-side transparency between non-transparent and transparent areas. In this mode, there is no semi-transparent area, and the texture is either 100% opaque or invisible. This is useful when using opacity to create the shape of the material (e.g. leaves or holes and broken cloths).
`Transparent`: For rendering genuine transparency, e.g. transparent plastics or glass. In this mode, the material itself will use opacity values (Alpha channel and color colour based on texture), but reflective and illuminating high lights will remain visible with complete clarity, just like true transparency.
`Additive`: Overlay method
`AlphaBlended`: Transparent mix

`Cull`: Deleting method



<span id="四火焰效果制作示例"></span>

## IV. Example of flame effects

<span id="41-创建火焰预制体"></span>

<span id="41-create-fire-prefab"></span>


#### 4.1 Creating Flame

<img src="/zh/3.0/ide/particleeditor-13.png" alt="image-20221102094250016" style="zoom:50%;" /> 

(Figure 4.1)

Click on right-click to create Effects->Partacle3D by default to create a 3D partnership system named FireEffect, drag to Assets->Prefab directory and create a good prefab

<span id="42-火焰序列帧动画"></span>

<span id="42-fire-sequence-frame-animation"></span>


#### 4.2 Flame sequence frame animation

<img src="/zh/3.0/ide/particleeditor-15.png" alt="image-20221102095201473" style="zoom: 33%;" /> 

(Figure 4.2)

Prepare the flame sequence frame animation texture file, place it in the Assets directory, click on the texture, check sRGB and Alpha Channel, the TextureType is still Default, click the Apply button to ensure that the modification is successful.

<span id="43-设置火焰材质"></span>

<span id="43-set-fire-material"></span>


#### 4.3 Set flame material

<img src="/zh/3.0/ide/particleeditor-16.png" alt="image-20221102095612863" style="zoom:33%;" /> 

(Figure 4.3)

Create a material under Assets and name it FlameRoundYellowParticle. The Shader uses Laya.Particle. Basically all particle effects use this Shader. Color is set to 191,191,191,255, texture selects the map added above, and Material Render Mode selects ADDITIVE.

<span id="44-设置粒子系统渲染模块"></span>

<span id="44-set-particle-system-rendering-module"></span>


#### 4.4 Set up particle system rendering module

<img src="/zh/3.0/ide/particleeditor-17.png" alt="image-20221102100047289" style="zoom:33%;" /> 

(Figure 4.4-1)

After creating the particle system, the ShurikenParticleRenderer component will be added by default in the Inspector panel, and the FlameRoundYellowParticle material will be selected.

<img src="/zh/3.0/ide/particleeditor-18.png" alt="image-20221102101151815" style="zoom:33%;" /> 

(Figure 4.4-2)

In the Scene window, you can see that the particle effect has been replaced by a texture, and you need to further set the texture animation.

<span id="45-使用贴图动画"></span>

<span id="45-use-texture-animation"></span>


#### 4.5 Using texture animation

 <img src="/zh/3.0/ide/particleeditor-19.png" alt="image-20221102101600360" style="zoom: 33%;" /> 

(Figure 4.5-1)

In particle system, create an Instance, which changes the Tiles to X:10,Y:5. Particle system texture map becomes flame effect, but it remains static, and below we change the Frame->Type to Curve, click on Curve to open the panel, cross-axis to time, and the vertical axis to frame the frame of the frame, and we want the result to be one second of the flame frame animation loop, from 0 to 50 frames, so we change Curve to the next.

<img src="/zh/3.0/ide/particleeditor-37.png" alt="image-20221102102312764" style="zoom:33%;" /> 

(figure 4.5-2)

After completing the Curve, look at the flame effect and you can now play the frame animation.

<img src="/zh/3.0/ide/particleeditor-9.webp" alt="9" style="zoom: 33%;" /> 

(Animation 10)

<span id="46-设置基础属性"></span>

<span id="46-set-basic-attributes"></span>


#### 4.6 Set basic properties

 <img src="/zh/3.0/ide/particleeditor-20.png" alt="image-20221102102603464" style="zoom:33%;" />

(Figure 4.6) 

The Constant of Start Speed ​​is 0, the initial speed when the flame is emitted is 0, the Constant of Start Size is 2, which enlarges the size of the flame by 2 times, and the Simulation Speed ​​is 2, which can speed up the speed of flame playback.

<span id="47-设置发射器"></span>

<span id="47-set-emitter"></span>


#### 4.7 Set up the transmitter

<img src="/zh/3.0/ide/particleeditor-36.png" alt="image-20221103201917005" style="zoom:33%;" /> 

(Figure 4.7) 

Modify the number of particles emitted per unit time to 5, which is equivalent to burning 5 flames per second.

<span id="48-设置形状模块"></span>

<span id="48-set-shape-module"></span>


#### 4.8 Set up the shape module

<img src="/zh/3.0/ide/particleeditor-21.png" alt="image-20221102103453699" style="zoom:33%;" /> 

(Figure 4.8) 

We hope that the particles will be emitted in a circle to achieve the effect of flame gathering and burning.

<span id="49-设置粒子生命周期"></span>

<span id="49-set-particle-lifecycle"></span>


#### 4.9 Set particle life cycle

<img src="/zh/3.0/ide/particleeditor-22.png" alt="image-20221102103927956" style="zoom:33%;" /> 

(Figure 4.9-1) 

The key step is configuring the flame’s color over its lifetime. Add Color Over Lifetime, set Type to Gradient, and open the Gradient panel. The three downward markers keep the color opaque at the 0% and 80% positions and make it fully transparent at 100%. The two upward markers define the color transition from c99451 to ff4500.

<img src="/zh/3.0/ide/particleeditor-23.png" alt="image-20221102104518054" style="zoom:33%;" /> 

(Figure 4.9-2) 

Since the flame is a particle that moves upward until it disappears, create a Velocity Over Lifetime instance, select the Curve curve, and only need to modify the displacement of the Y-axis to 1 second from 0 to 1, moving up 1 unit.

<img src="/zh/3.0/ide/particleeditor-24.png" alt="image-20221102104820089" style="zoom:33%;" /> 

(Figure 4.9-3) 

Since the flame will shrink in size, create a Size Over Lifetime instance, select the Curve curve, and only need to modify the size from 1 to 0.5 in 0.5 seconds, doubling the size.

<img src="/zh/3.0/ide/particleeditor-1.webp" alt="1" style="zoom:50%;" /> 

(Animation 11)

At this time, you can see in the Scene window that the flame effect has been completed.

<span id="五应用场景及代码示例"></span>

<span id="five-application-scenarios-and-code-examples"></span>


## 5. Application scenarios and code examples

Often during the battle process of the game, a large number of particles need to be created, so the object pool needs to be used. Object pool optimization is a very important optimization method in game development and is also one of the important factors affecting game performance. There are many objects in the game that are constantly being created and removed, such as the creation and removal of character attack bullets, special effects, the destruction and refreshing of NPCs, etc. The creation process consumes a lot of performance, especially when the number is large. . Object pool technology can solve the above problems very well. When objects are removed and disappear, they are recycled to the object pool. When new objects are needed, they are directly taken out of the object pool and used. The advantage is that it reduces the overhead when instantiating the object, allows the object to be used repeatedly, and reduces the chance of new memory allocation and garbage collector running.

> *Note: Objects are not removed immediately from memory, the garbage collection mechanism is used only when the memory is deemed to be inadequate, and the emptiness of the emptiness is very time-consuming, which is likely to cause Qatun. Using object pool will reduce the program 's waste objects and improve the speed and stability of the program effectively.*

<span id="51-自定义particle3d类"></span>

### 5.1 Custom Particle3D class

```typescript
import Node = Laya.Node;
import Sprite3D = Laya.Sprite3D;
import ShuriKenParticle3D = Laya.ShuriKenParticle3D;
import ShurikenParticleSystem = Laya.ShurikenParticleSystem;
import { Pool } from "./Pool";

//Base class for particle effects, including creation, play, pause, destruction, cleaning of object pool
export class Particle3D extends Sprite3D  {

    private _isInited: boolean = false;
    private _filePath: string = null;
    private _particle: Laya.Sprite = null;
    private _shuriKenParticle3D: Array<ShuriKenParticle3D>= [];
    private _shurikenParticleSystem: Array<ShurikenParticleSystem>= [];
    constructor() 
    {
        super();
    }
    
	//Create a particle special effect by passing into a path to the particle effects, and take one from the object pool
    static Create(path: string): Particle3D
    {
        var ret:Particle3D = Pool.getInstance().getItemByClass("Particle3D@" + path, Particle3D);
        ret.Init(path);
        return ret;
    }
    
	//Particle Effects Initialization
    private Init(file_path:string): void
    {
        if (this._isInited)
        {
            return;
        }
        this._filePath = file_path;

        console.log("Particle3D");
        //From the particle system clone
        var res = Laya.loader.getRes(file_path);
        var particle = res.clone();

        this._particle = particle;
        //All particle system to get the particle effects for the whole back play
        for (var i = 0, len = this._particle.numChildren; i < len; i++)
        {
            var child:Node = this._particle.getChildAt(i);
            if (child instanceof Laya.ShuriKenParticle3D)
            {
                this._shuriKenParticle3D.push(child);
                this._shurikenParticleSystem.push(child.particleSystem);
            }
        }

        this.addChild(this._particle);
        this._isInited = true;
    }

	//Particle special effects play, as a complex particle special effects consist of multiple partule system, which calls play () for all particle system objects of the particle special effects
    play(): void 
    {
        for (var i = 0, len = this._shurikenParticleSystem.length; i < len; i++)
        {
            var particle_system = this._shurikenParticleSystem[i];
            particle_system.simulate(0, true);
            particle_system.play();
        }
    }

	//Particle special effects paused and restored, as a complex particle special effects consist of multiple partule system, at which time all particle system objects are called Pause() and Play()
    pause(): void 
    {
        for (var i = 0, len = this._shurikenParticleSystem.length; i < len; i++)
        {
            var particle_system:ShurikenParticleSystem = this._shurikenParticleSystem[i];
            if (this._isPaused)
            {
                particle_system.play();
                this._isPaused = false;
            }
            else
            {
                particle_system.pause();
                this._isPaused = true;               
            }
        }
    }

	//Particle system object pool
    Recover(): void
    {
        this.removeSelf();
        Pool.getInstance().recover(this._filePath, this);
    };

	//Complete destruction cleans up a particle special effects object
    Clean(): void
    {
        if (this.destroyed)
        {
            return;
        }

        this.Recover();

        if (this._particle && !this._particle.destroyed)
        {
            this._particle.removeSelf();
            this._particle.destroy(true);
            this._particle = null;
        }

        this._shuriKenParticle3D = null;
        this._shurikenParticleSystem = null;

        this._isInited = false;

        this.destroy(true);
    };

	//Clear the buffer pool by passing into the particle effect path
    static ClearPool(root_path: string): void
    {
        if (root_path == null)
        {
            root_path = "";
        }
        Pool.getInstance().ClearGroup("Particle3D@" + root_path, this, function(particle_3d:Particle3D)
        {
            particle_3d.Clean();
        });
    }

}
```

<span id="52-自定义对象池类"></span>

### 5.2 Custom object pool class

```typescript
export class Pool {
    
        private _poolDic:{[key: string]: any;} = {};
	    private InPoolSign: string = "__InPool";

        constructor() 
        {
        }

        private static _instance: Pool = new Pool();
        public static getInstance() {
            return this._instance;
        }

		//Find corresponding object pool by name
        getPoolBySign(sign:string): any
        {
            return this._poolDic[sign] || (this._poolDic[sign] = []);
        };

		//Recycling
        recover(sign:string, item:any): void
        {
            item["__InPool"] = true;
        };

		//Get an object by name, create if there is no object in the object pool
	    getItemByClass(sign:string, cls:any): any
        {
            var ret = null;
            var pool = this.getPoolBySign(sign);
            for (var i = 0, len = pool.length; i < len; i++)
            {
                var item = pool[i];
                if (item["__InPool"] && item instanceof cls)
                {
                    ret = item;
                    break;
                }
            } 
            if (!ret)
            {
                ret = new cls();
                pool.push(ret);         
            }
            ret["__InPool"] = false;
            return ret;
        };

		//Clear group by name
        ClearGroup(head_sign:string, caller:any, func:Function): void
        {
            for (var key in this._poolDic)
            {            
                if (key.indexOf(head_sign) == 0)
                {
                    var pool = this._poolDic[key];
                    if (func)
                    {
                        for (var i = 0, len = pool.length; i < len; i++)
                        {
                            var item = pool[i];
                            func.call(caller, item);
                        }
                    }
                    pool.length = 0;
                }
            }
        };

		//Clear all active pool
        ClearAll(caller:any, func:Function): void
        {
            for (var key in this._poolDic)
            {            
                var pool = this._poolDic[key];
                if (func)
                {
                    for (var i = 0, len = pool.length; i < len; i++)
                    {
                        var item = pool[i];
                        func.call(caller, item);
                    }
                }
                pool.length = 0;
            }
        };
}
```

<span id="53-代码调用"></span>

<span id="53-code-invocation"></span>


### 5.3 Code call

```typescript
const { regClass, property } = Laya;
import { Particle3D } from "./Particle3D";

@regClass()
export class Main extends Laya.Script {

	//Path to particle effects
    private filePath = "FireEffect";
    onStart() {
        console.log("Game start");  
        //Loading particle special effects resources
        Laya.loader.load(this.filePath, Handler.create(this, () => {    
        }));        
    }

	//Every time the mouse clicks down the screen, a special effect is created
    mouseDown(e: Event): void {
        var particle = Particle3D.Create(this.filePath);
        this.owner.addChild(particle);             
    }

	//When the mouse is lifted, the object pool is released
    mouseUp(e: Event): void {
        Particle3D.ClearPool(this.filePath);      
    }    
}
```



























