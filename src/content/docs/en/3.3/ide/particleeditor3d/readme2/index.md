---
title: "3D particle editor"
slug: "ide/particleeditor3d/readme2"
---

> Author:  zhangzhe && Charley    Date:  2022-11-05
>

<span id="一3d粒子编辑器基础"></span>

## 1. Basics of 3D particle editor

<span id="11-什么是3d粒子"></span>

### 1.1 What are 3D particles?

In the encyclopedia, a particle refers to the smallest component of matter that can exist in a free state.

In the LayaAir engine, particles in the 3D particle system can be used to simulate non-fixed natural phenomena such as smoke, fog, water, fire, rain, snow, and streamers. Since the shapes of the above-mentioned natural objects have no fixed shapes, they cannot be simulated and implemented with fixed models. Multiple models need to be combined into a complete visual effect, and 3D particles are the smallest unit of the combined effect, but it needs to be noted. What's interesting is that the particles are not a three-dimensional model, but a patch model.

> Particle noodles, because they're always heading towards the camera, usually don't feel like a facial model. And, of course, they can also be set not to always go towards the camera.

An example effect of 3D particles is shown in animation 1:

![](/zh/3.0/ide/particleeditor-1.webp) 

(Animation 1)

<span id="12-layaair粒子系统"></span>

### 1.2 LayaAir particle system





<span id="定义"></span>

#### Definition

The particle system is the basis for the special effects performance of the Laya3.0 engine. It can be used to simulate natural phenomena such as fire, smoke, water, clouds, snow, and fallen leaves, and can also be used to simulate abstract visual effects such as luminous trajectories and speed lines. Particle systems are a technique in game physics, motion graphics, and computer graphics that use many tiny sprites, 3D models, or other graphical objects to simulate certain types of "blurry" phenomena that would otherwise be difficult to use with traditional Rendering technology reappears. Usually the position and movement of the particle system in three-dimensional space are controlled by the emitter. The emitter is mainly represented by a set of particle behavior parameters and its position in three-dimensional space. Particle behavior parameters can include particle generation speed (i.e., the number of particles generated per unit time), particle initial velocity vector (such as when to move in which direction), particle lifetime (how long it takes for the particle to annihilate), particle color, particle life cycle changes in and other parameters, etc.

<span id="说明"></span>

#### illustrate

Particle systems generally consist of the following parts:

1. Launcher for creating particles and initializing particles
2. Impacter, a propty to update particles
3. Renderer, Rendering Particles
4. Particle class, the product of the particle storage
5. Particle system class, manage the modules above





The basic unit of the particle system is a particle. A particle generally has attributes such as position, size, color, speed, acceleration, and life cycle.

<span id="粒子系统分类"></span>

#### Particle system classification

In the Laya3.0 editor, you can use 5 types to create different special effects.

<img src="/zh/3.0/ide/particleeditor-1.png" alt="1" style="zoom:50%;" /> 

(Figure 1.2)

<span id="121-基础面板-general"></span>

#### 1.2.1 Base Panel `General`

The default is the general module of the particle system, which is used to set the basic settings of the particle system. This module is an inherent module and cannot be disabled. This module defines a series of basic parameters such as the duration, cycle mode, emission speed, and size of particles during initialization.

<img src="/zh/3.0/ide/particleeditor-4.png" alt="4" style="zoom:50%;" /> 

(Figure 1.2.1)

`Duration`: Duration of particle operation
`Loop`: If activated, the system will be activated again at the end of its duration and will continue to repeat loops.
`Play On Awake`: If enabled, parte system will start automatically when the object is created.
`Start Delay`: Delays (in seconds) before the launch of the system after commissioning. Two modes of delay, fixed time; random take-off from the smallest to the maximum of two times are selected
`Start Lifetime`: Initial life cycle time of particles.
`Start Speed`: The initial velocity of each particle in the appropriate direction.
`Start Size`: The initial size of each particle, if you want to control the size of each axis separately, enable option 3D.
`Start Rotation`: The initial rotation angle of each particle. If you want to control the rotation of each axis separately, enable option 3D. You can also set random directions.
`Start Color`: The initial colour of each particle.
`Gravity Modifier`: Sets the physical gravity value. Zero closes the gravity.
`Simulation Space`: Controls whether particles are animated in the local space of the parent object (and thus move with the parent), in the world space.
`Simulation Speed`: Adjusting the speed of system-wide updates.
`Scale Mode`: Select how to use the scale from a change. Set it to `World`, `Local`. Locally apply only the particle system conversion ratio, ignoring any parent.
`Max Particles`: The maximum number of particles in a system. If limits are reached, some particles are removed.
`Auto Random Seed`: If enabled, parte system looks different at each play. When set to false, the system is identical at every play. When the automatic random feed is disabled, this value is used to create unique repeatable effects.

<span id="122-发射模块-emission"></span>

#### 1.2.2 Launch module `Emission`

This module is part of the particle system component and is used to specify the properties of emitted particles. When creating a new particle system, the Emission module is enabled by default.

<img src="/zh/3.0/ide/particleeditor-5.png" alt=" " style="zoom: 50%;" /> 

(Figure 1.2.2)

`Enable`: Whether to enable
`Loop`: If activated, the system will be activated again at the end of its duration and will continue to repeat loops.
`Rate over Time`: Number of particles per unit of time fired.
`Rate over Distance` Number of particles per mobile distance unit, which is a very useful model for modelling particles actually produced by the movement of the object (e.g. dust left by the wheels of the mud road)
`Bursts`: The outbreak is an event that produces particles. These settings allow for the release of particles at the specified time.

<span id="123-形状模块-shape"></span>

#### 1.2.3 Shape module `Shape`

This module defines the volume or surface from which particles are emitted, and the direction of the starting velocity.

<img src="/zh/3.0/ide/particleeditor-6.png" alt="6" style="zoom:50%;" /> 

(Figure 1.2.3)

`Shape`: Defines the shape of the launch volume and can create or remove examples of shapes, the rest of which vary according to the chosen shape. All shapes have the property that defines their size, such as Radius shape.
`Shape Type`: Shapes, the selection of shapes, influence the area in which the particles can be launched, and the initial direction of the particles. For example, a Sphere ejects particles in all directions, a Cone ejects a dispersed particle stream, and a network ejects particles in a vertical direction from the surface.
1, `Sphere`: Ball
`Radius`: Radius
`Emit from shell`: Launched from shell
`Randomize Direction`: Random direction
2,`Hemisphere`: Hemispheric shape
`Radius`: Radius
`Emit from shell`: Launched from shell
`Randomize Direction`: Random direction
3, `cone`: cone
`Angle DEG`: The angle of the circle of shape
`Radius`: Radius
`Length`: Length
`Emit from`: means of launch
`Base`: Foundation
`Base Shell`: Based on shell
`Volume`: Size
`Volume Shell`: Size shell
`Randomize Direction`: Random direction
4, `Box`: Box shape
`Length`: length of circle of shape
`Randomize Direction`: Random direction
5, `circle`: Ring
`Radius`: Radius
`Angle DEG`: The angle of the circle of shape
`Emit From Edge`: Launched on edge
`Randomize Direction`: Random direction

<span id="124-生命周期lifetime"></span>

#### 1.2.4 Life cycle `Lifetime`

This module defines the properties of the emitted particles during their lifetime.

<img src="/zh/3.0/ide/particleeditor-7.png" alt="7" style="zoom:50%;" /> 

(Figure 1.2.4)

1, `Velocity over Lifetime`: velocity in life cycle
`Constant`: Constant mode, constant speed
`Curve`: Line mode, particles move with lifetime
`Random from two Constant`: Random speed mode
`Space`: Space
`Local`: Model space
`World`: World Space
2, `Color over Lifetime`: Colours in the life cycle
`Constant`: Constant mode, color constant
`Gradient`: gradient
`Random from two Constant`: Random two-colour mode
`Random between two Gradient`: Random value in two gradients
3, `Size over Lifetime`: Size during life cycle
`Separate Axes`: Separation by axis
`Curve`: Curve
`Random Between Two Contants`: randomly selected values in two constants
4, `Rotation over Lifetime`: Rotation in life cycle
`Separate Axes`: Separation by axis not selected
`Angular Velocity`: Angular speed
`Constant`: Constant
`Curve`: Curve
`Random Between Two Contants`: randomly selected values in two constants

<span id="125-贴图动画-texture-sheet"></span>

#### 1.2.5 Texture Map Animation `Texture Sheet`

This module is part of the particle system. When a new particle system is created, Laya 3.0 adds the texture Map animation module to the particle system.

<img src="/zh/3.0/ide/particleeditor-8.png" alt="8" style="zoom:50%;" /> 

(Figure 1.2.5)

Currently at Laya3.0 use the mesh mode (Grid)

`Tiles`: Number of blocks divided in the direction of X (hierarchical) and Y (vertical).

`Animation`: Animated patterns can be set to whole or single lines (i.e., each line represents a separate animation sequence).

`Frame`: Set the frame

`Type`: Frame type

`Constant`: Number of fixed frames

`Curve`: A curve specifying how the animated frame will increase over time.

`Random Between two constant`: Random between two fixed frame numbers

`Random Between two curve`: Random between two curves

`Start Frame`: Start frame, allow you to specify from which frame a particle animation should start (it would be useful to randomly make a photo animation on each particle)

`Cycles`: The number of times animated sequences are repeated within the particle life cycle.

<span id="13-粒子渲染模块-shurikenparticlerenderer"></span>

### 1.3 Particle Rendering Module `ShurikenParticleRenderer`

The design of the Renderer module determines the image of a particle, the model, how it is changed, colored and over-painted by other particles.

#### <img src="/zh/3.0/ide/particleeditor-9.png" alt="9" style="zoom: 50%;" />

(Figure 1.3)

`Receive Shadows`: Determines whether particles in this system can receive a shadow from another source. Only non-transparent materials can receive a shadow.

`Cast Shadows`: If this program is enabled, particle system will create shadow when projecting a shadow light shooting.

`Scale In Lightmap`: Adjust the density of pixels in the final LightMap of a particular object.

`Materials`: The material to rewrite particles

`Render Mode`: How to generate a rendering image from a graphic image (or mesh).

1,`Billboard`: render particles to billboards, always to camera

2, `Stretched Billboard`: Particle-to-camera options have been used for various possible scale options.

`Camera Scale`: Camera Scale
`Velocity Scale`: Speed scale
`Length Scale`: Length ratio

3,`Horizontal Billboard`: Particle level parallel to XZ "bottom" level

4,`Vertical Billboard`: The particles are straight on the Y axis, but face the camera.

5,`Mesh`: The particles are rendered from 3D mesh instead of texture

`Sorting Fudge`: The smaller the value, the greater the priority.

<span id="14-粒子着色器"></span>

### 1.4 Particle shadow

Select a particle for Laya in the material to add a shadow (PARTICLESHURIKEN) of the laya built-in particles which can render various parts system
Effect. All particles are using this material.

#### <img src="/zh/3.0/ide/particleeditor-10.png" alt="10" style="zoom:50%;" />

(Figure 1.4)

`Color`: Specify the colour of the particles.

`Texture`: Specifies the texture texture map used by particles

`Alpha Test Value`: opacity test

`Tiling Offset`: Get texture flatten and offset

`Material Render Mode`: Set Rendering Mode

`Opaque`: Default settings for ordinary entity objects in areas without transparency.
`Cutout`: Allows the creation of hard-side transparency between non-transparent and transparent areas. In this mode, there is no semi-transparent area, and the texture is either 100% opaque or invisible. This is useful when using opacity to create the shape of the material (e.g. leaves or holes and broken cloths).
`Transparent`: For rendering genuine transparency, e.g. transparent plastics or glass. In this mode, the material itself will use opacity values (Alpha channel and color colour based on texture), but reflective and illuminating high lights will remain visible with complete clarity, just like true transparency.
`Additive`: Overlay method
`AlphaBlended`: Transparent mix

`Cull`: Deleting method



<span id="二3d粒子编辑器使用"></span>

## II. 3D Partique Editor Use

<span id="21-3d粒子根节点"></span>

### 2.1 3D particle root

<span id="211-粒子节点"></span>

#### 2.1.1 Particle node

Any node in the scene can be added by right-click.

<img src="/zh/3.0/ide/particleeditor-2.png" alt="2" style="zoom:33%;" /> 

(Figure 2.1.1-1)

Default particle system adds finishing effects

<img src="/zh/3.0/ide/particleeditor-3.png" alt="3" style="zoom:33%;" /> 

(Figure 2.1.1-2)

<span id="212-预制体"></span>

#### 2.1.2 Prefab

Drag the particle root node in the scene to Assets to keep the prefab

<img src="/zh/3.0/ide/particleeditor-12-5ed4a8eaed.png" alt="image-20221102093634576" style="zoom:33%;" /> 

(Figure 2.1.2)

<span id="22-粒子系统的使用"></span>

### 2.2 Use of particle system

After creating the particle node, you can see the particle system in the Inspector, including 5 categories, and further set up the functions we want to implement.

Example: Fire effects

<span id="221-创建火焰预制体"></span>

#### 2.2.1 Create flame prefab

<img src="/zh/3.0/ide/particleeditor-13.png" alt="image-20221102094250016" style="zoom:50%;" /> 

(Figure 2.2.1)

Click on right-click to create Effects->Partacle3D by default to create a 3D partnership system named FireEffect, drag to Assets->Prefab directory and create a good prefab

<span id="222-火焰序列帧动画"></span>

#### 2.2.2 Flame sequence frame animation

<img src="/zh/3.0/ide/particleeditor-15.png" alt="image-20221102095201473" style="zoom: 33%;" /> 

(Figure 2.2.2)

Prepare the flame sequence frame animation texture file, place it in the Assets directory, click on the texture, check sRGB and Alpha Channel, the TextureType is still Default, click the Apply button to ensure that the modification is successful.

<span id="223-设置火焰材质"></span>

#### 2.2.3 Set flame material

<img src="/zh/3.0/ide/particleeditor-16.png" alt="image-20221102095612863" style="zoom:33%;" /> 

(Figure 2.2.3)

Create a material under Assets and name it FlameRoundYellowParticle. The Shader uses Laya.Particle. Basically all particle effects use this Shader. Color is set to 191,191,191,255, texture selects the map added above, and Material Render Mode selects ADDITIVE.

<span id="224-设置粒子系统渲染模块"></span>

#### 2.2.4 Set up particle system rendering module

<img src="/zh/3.0/ide/particleeditor-17.png" alt="image-20221102100047289" style="zoom:33%;" /> 

(Figure 2.2.4-1)

After creating the particle system, the ShurikenParticleRenderer component will be added by default in the Inspector panel, and the FlameRoundYellowParticle material will be selected.

<img src="/zh/3.0/ide/particleeditor-18.png" alt="image-20221102101151815" style="zoom:33%;" /> 

(Figure 2.2.4-2)

In the Scene window, you can see that the particle effect has been replaced by a texture, and you need to further set the texture animation.

<span id="225-使用贴图动画"></span>

#### 2.2.5 Using texture animation

 <img src="/zh/3.0/ide/particleeditor-19.png" alt="image-20221102101600360" style="zoom: 33%;" /> 

(Figure 2.2.5-1)

In particle system, create an Instance, which changes the Tiles to X:10,Y:5. Particle system texture map becomes flame effect, but it remains static, and below we change the Frame->Type to Curve, click on Curve to open the panel, cross-axis to time, and the vertical axis to frame the frame of the frame, and we want the result to be one second of the flame frame animation loop, from 0 to 50 frames, so we change Curve to the next.

[Original screenshot unattended: image-20221102102312764.png] 

(Figure 2.2.5-2)

After completing the Curve, look at the flame effect and you can now play the frame animation.

<span id="226-设置基础属性"></span>

#### 2.2.6 Set basic properties

 <img src="/zh/3.0/ide/particleeditor-20.png" alt="image-20221102102603464" style="zoom:33%;" />

(Figure 2.2.5) 

The Constant of Start Speed ​​is 0, the initial speed when the flame is emitted is 0, the Constant of Start Size is 2, which enlarges the size of the flame by 2 times, and the Simulation Speed ​​is 2, which can speed up the speed of flame playback.

<span id="226-设置发射器"></span>

#### 2.2.6 Set up the transmitter

[Original screenshot unattended: image-20221102103001755.png] 

(Figure 2.2.6) 

Modify the number of particles emitted per unit time to 5, which is equivalent to burning 5 flames per second.

<span id="227-设置形状模块"></span>

#### 2.2.7 Set up the shape module

<img src="/zh/3.0/ide/particleeditor-21.png" alt="image-20221102103453699" style="zoom:33%;" /> 

(figure 2.2.7) 

We hope that the particles will be emitted in a circle to achieve the effect of flame gathering and burning.

<span id="228-设置粒子生命周期"></span>

#### 2.2.8 Set particle life cycle

<img src="/zh/3.0/ide/particleeditor-22.png" alt="image-20221102103927956" style="zoom:33%;" /> 

(Figure 2.2.8-1) 

The key step is configuring the flame’s color over its lifetime. Add Color Over Lifetime, set Type to Gradient, and open the Gradient panel. The three downward markers keep the color opaque at the 0% and 80% positions and make it fully transparent at 100%. The two upward markers define the color transition from c99451 to ff4500.

<img src="/zh/3.0/ide/particleeditor-23.png" alt="image-20221102104518054" style="zoom:33%;" /> 

(Figure 2.2.8-2) 

Since the flame is a particle that moves upward until it disappears, create a Velocity Over Lifetime instance, select the Curve curve, and only need to modify the displacement of the Y-axis to 1 second from 0 to 1, moving up 1 unit.

<img src="/zh/3.0/ide/particleeditor-24.png" alt="image-20221102104820089" style="zoom:33%;" /> 

(Figure 2.2.8-3) 

Since the flame will shrink in size, create a Size Over Lifetime instance, select the Curve curve, and only need to modify the size from 1 to 0.5 in 0.5 seconds, doubling the size.

<img src="/zh/3.0/ide/particleeditor-25.png" alt="image-20221102105146305" style="zoom:33%;" /> 

(Figure 2.2.8-4)

At this time, you can see in the Scene window that the flame effect has been completed.

<span id="四应用场景及代码示例"></span>

## 4. Application scenarios and code examples

Often during the battle process of the game, a large number of particles need to be created, so the object pool needs to be used. Object pool optimization is a very important optimization method in game development and is also one of the important factors affecting game performance. There are many objects in the game that are constantly being created and removed, such as the creation and removal of character attack bullets, special effects, the destruction and refreshing of NPCs, etc. The creation process consumes a lot of performance, especially when the number is large. . Object pool technology can solve the above problems very well. When objects are removed and disappear, they are recycled to the object pool. When new objects are needed, they are directly taken out of the object pool and used. The advantage is that it reduces the overhead when instantiating the object, allows the object to be used repeatedly, and reduces the chance of new memory allocation and garbage collector running.

> *Note: Objects are not removed immediately from memory, the garbage collection mechanism is used only when the memory is deemed to be inadequate, and the emptiness of the emptiness is very time-consuming, which is likely to cause Qatun. Using object pool will reduce the program 's waste objects and improve the speed and stability of the program effectively.*

<span id="41-自定义particle3d类"></span>

### 4.1 Custom Particle3D class

```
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

<span id="42-自定义对象池类"></span>

### 4.2 Custom object pool class

```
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

<span id="43-代码调用"></span>

### 4.3 Code call

```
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



























