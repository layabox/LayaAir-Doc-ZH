---
title: "2D Particle Editor"
description: "In the LayaAir engine, the 2D particle system can be used to simulate non-fixed forms such as rain, snow, smoke, fog, fire, etc. These effects are often difficult to achieve with a single image and require a combination of multiple images. The smallest unit in this combination is the 2D particle."
slug: "ide/particleeditor2d"
---

<span id="一2d粒子编辑器基础"></span>

## 1. The Foundation of 2D Particle Editor

In the LayaAir engine, the 2D particle system can be used to simulate non-fixed forms such as rain, snow, smoke, fog, fire, etc. These effects are often difficult to achieve with a single image and require a combination of multiple images. The smallest unit in this combination is the 2D particle.

![1-1](/zh/3.3/ide/particleeditor2d-1-1.webp)

<span id="二layaair引擎中创建2d粒子"></span>

## 2. Creating 2D Particles in LayaAir Engine

Developers can create a sprite node in 2D and then add a 2D particle renderer to this node in the property setting panel.

![2-1](/zh/3.3/ide/particleeditor2d-2-1.png)

<span id="三2d粒子的使用"></span>

## 3. The Use of 2D Particles

<span id="2d粒子渲染器"></span>

### 2D Particle Renderer

![3-1-1](/zh/3.3/ide/particleeditor2d-3-1-1.png)

**`Render Layer`**: Layer mask for 2D light component

**`材质`**: Sets a custom 2D shader machine, without which the default engine will be used.



<span id="粒子系统"></span>

### Particle System

<span id="参数模式"></span>

#### Parameter Mode

Before explaining each module of the particle system, let's first explain the parameter mode of the particle attributes.

**`Constant`**: Sets the constant value of the product, which does not change throughout the life cycle of the particle.

![3-1-1-1](/zh/3.3/ide/particleeditor2d-3-1-1-1.png)



**`TwoConstants`**: Set a maximum value and a minimum value as a constant range, and the actual property values for each particle will vary randomly within the constant range.

![3-1-1-2](/zh/3.3/ide/particleeditor2d-3-1-1-2.png)



**`Curve`**: Set a curve where the property value of each particle changes along the particle life cycle.

![3-1-1-3](/zh/3.3/ide/particleeditor2d-3-1-1-3.png)

The horizontal coordinate is the particle's lifetime, which is a normalized value; the vertical coordinate is the attribute value.

![3-1-1-4](/zh/3.3/ide/particleeditor2d-3-1-1-4.png)



**`TwoCurves`**: Sets two curves as the upper and lower limits of the property value. In the life cycle of a particle, the particle takes value on two curves as the range of property values for this moment, and takes a random value as the property value for this range.

![3-1-1-5](/zh/3.3/ide/particleeditor2d-3-1-1-5.png)



**`Color`**: Sets a fixed colour as the value of the application.

![3-1-1-6](/zh/3.3/ide/particleeditor2d-3-1-1-6.png)



**`TwoColors`**: Sets two fixed colour values, with the actual property values for each particle obtained by the random linearity of these two colour values.

![3-1-1-7](/zh/3.3/ide/particleeditor2d-3-1-1-7.png)



**`Gradient`**: Set a colour gradient, where the actual property values of each particle vary according to the colour gradient during the lifetime of the particle.

![3-1-1-8](/zh/3.3/ide/particleeditor2d-3-1-1-8.png)



**`TwoGradients`**: Set two colour gradients, where the particles will be valued over two colour gradients during the life cycle of the particles, and the two random linear values obtained as property values for this moment.

![3-1-1-9](/zh/3.3/ide/particleeditor2d-3-1-1-9.png)



<span id="通用"></span>

#### General

![3-1-2-1](/zh/3.3/ide/particleeditor2d-3-1-2-1.png)

**`Duration`**: Particle system runs for duration. After reaching the set time, the system stops firing particles.

*N.B. `Duration` Not individual particles are life-cycle times, and the life-cycle time of individual particles is described below.*

**`Loop`**: When enabled, the circle system will be activated and repeated once its duration has expired.

**`Play On Awake`**: When enabled, parte system will start automatically when the object is created.

**`Start Delay`**: With the introduction of this program, the system will delay for a period of time before launching particles. There are two alternative models: `Constant` and `TwoConstants`.

**`StartLifeTime`**: The life cycle of each particle indicates how long the particle disappears after it is launched. There are two alternative models: `Constant` and `TwoConstants`.

**`Start Speed`**: The initial velocity of each particle indicates only the size of the particle velocity and does not represent the direction of the velocity. There are two alternative models: `Constant` and `TwoConstants`.

**`Start Size2D`**: When this property is not enabled, the `Start Size` property determines the initial size of the particle;

`Start Size`: The initial size of each particle. There are two alternative models: `Constant` and `TwoConstants`.

![3-1-2-2](/zh/3.3/ide/particleeditor2d-3-1-2-2.png)



**`Start Size2D`**: When this program is enabled, the size of particles can be set on the x-axis `Start Size X` and the Y-axis `Start Size Y`, respectively.

`Start Size X`: The initial size of each particle on the X axis. There are two options: `Constant` and `TwoConstants`.

`Start Size Y`: The initial size of each particle on the Y axis. There are two options: `Constant` and `TwoConstants`.

![3-1-2-3](/zh/3.3/ide/particleeditor2d-3-1-2-3.png)



**`Start Rotation`**: The initial rotation angle of each particle. There are two alternative models: `Constant` and `TwoConstants`.

**`Start Color`**: The initial colour of each particle. There are two models available: `Color` (colour value) and `TwoColors` (colour transition).

**`Gravity Modifier`**: Set the physical gravity value. The motion of particles is influenced by the gravity value.

**`Simulation Space`**: Controls whether particles follow the particle launcher. There are two options: `Local` and `World`.

`Local`: Particle generation follows the movement of the coordinates of the particle launcher, in which the movement of the particle launcher takes place on each particle.

![3-1-2-4](/zh/3.3/ide/particleeditor2d-3-1-2-4.webp)

`World`: Particle generation does not follow a particle launcher and moves directly within the world coordinates system.

![3-1-2-5](/zh/3.3/ide/particleeditor2d-3-1-2-5.webp)



**`Simulation Speed`**: Adjust the entire party speed update.

**`Scale Mode`**: Scale model for particle control. There are two options: `Hierarchy` and `Local`.

`Hierarchy`: Be influenced simultaneously by the party system partner node and its father.

`Local`: Only affected by the party system component's node.

**`Max Particles`**: The maximum number of particles in a system. When the number of particles reaches the limit value, the system stops producing particles until the launched particles disappear.

**`Auto Random Seed`**: Automatic particle random seeds. Each play will vary after enabled. After ticking off, the value of the seed can be filled to create repeatable effects. Different values, the behaviour of the ejection particles varies slightly.

**`Unit Pixels`**: Particle system corresponds to the size of the screen pixels.



<span id="发射"></span>

#### Emission

![3-1-3-1](/zh/3.3/ide/particleeditor2d-3-1-3-1.png)

**`Enable`**: Whether the launch module is enabled. The system will launch particles only if this production is enabled. When a new parter system is created, this module will be enabled by default.

**`Rate Over Time`**: Number of particles per second fired by the system.

**`Rate Over Distance`**: Number of particles launched at a distance per mobile unit.

**`Bursts`**: Explosionors to control particle system to generate a specified number of particles at a specified time point. A particle system can add multiple blastors.

![3-1-3-2](/zh/3.3/ide/particleeditor2d-3-1-3-2.png)

There are two attributes on the burst emitter:

`Time`: The time of the particle outbreak launch begins to run in seconds after the start of the particle system.

`Count`: Number of particles that explode. The particles that explode will also be exposed.`Max Particles` Limitations.

The effect of the burst emitter is as shown. It can be seen that the particle system creates a large number of particles in an instant.

![3-1-3-3](/zh/3.3/ide/particleeditor2d-3-1-3-3.webp)



<span id="形状"></span>

#### Shape

This module is used to control the initial position of the particles and the direction of the initial velocity of the particles. The particles are generated at random positions within the shape range.

![3-1-4-1](/zh/3.3/ide/particleeditor2d-3-1-4-1.png)

**`Enable`**: Whether or not to enable Shape module. When this program is enabled, particles are generated at random locations within the Shape range. When this program is disabled, the particles are generated at ancor of node belonging to the component.

**`Shape`**: The shape of the particle launcher. There are four different shapes that can be selected, with different property values for each shape.

![3-1-4-2](/zh/3.3/ide/particleeditor2d-3-1-4-2.png)

**`FanShape`**: Sector area. The particles move from a sector area to an outward like light from the flashlight.

![3-1-4-3](/zh/3.3/ide/particleeditor2d-3-1-4-3.png)

`Angle`: An angle of a fan-centric angle.

`Radius`: Sector radius.

`Emit Type`: Location of the particle launch. Base: the particle is launched at random locations within the sector radius. Area: the particle is launched at random locations within the sector area.

`Length`: Emit Type is effective when it is Area and is used to control the width of the sector area.

By adding a burst emitter to the particle renderer, we can clearly see the shape of the emitter.

![3-1-4-4](/zh/3.3/ide/particleeditor2d-3-1-4-4.webp)



**`Circle2DShape`**: Circle area. The particles will be launched on all sides.

![3-1-4-5](/zh/3.3/ide/particleeditor2d-3-1-4-5.png)

`Radius`: Circle radius.

`Emit From Edge`: Launch from the edge. Enable this property post-particles to be launched only at the radius of the circle.

`Random Dirction`: Random direction. When this property is not enabled, the particle moves at a vector direction from the centre to the location where the particle is generated; when this property is enabled, the particle moves at random.

![3-1-4-6](/zh/3.3/ide/particleeditor2d-3-1-4-6.webp)



**`Box2DShape`**: Box area, all particles will be fired in one direction.

![3-1-4-7](/zh/3.3/ide/particleeditor2d-3-1-4-7.png)

`Size`: The size of the box.

`Randomize Direction`: In a random direction, enable this post-property particle to move in a random direction instead of in the same direction.

![3-1-4-8](/zh/3.3/ide/particleeditor2d-3-1-4-8.webp)



**`SemicircleShap`**: Semi-circle area.

![3-1-4-9](/zh/3.3/ide/particleeditor2d-3-1-4-9.png)

`Radius`: Half-round radius.

`Emit From Edge`: Launch from the edge. Enable this property post-particles to be launched only at the radius of the circle.

`Random Dirction`: Random direction. When this property is not enabled, the particle moves at a vector direction from the centre to the location where the particle is generated; when this property is enabled, the particle moves at random.

![3-1-4-10](/zh/3.3/ide/particleeditor2d-3-1-4-10.webp)



<span id="生命周期"></span>

#### Lifetime

The following attributes are used to control the changes in the state of a single particle during its lifetime:

**`Velocity2D Over LifeTime`**: Particle velocity changes with life cycle.

![3-1-5-1](/zh/3.3/ide/particleeditor2d-3-1-5-1.png)

`Enable`: Whether to enable this production.

`Space`: This is the reference space for local space or world space.

`X`: Linear velocity on X axis. There are two options: `Constant` and `TwoConstants`.

`Y`: Linear velocity on the Y axis. There are two alternative models: `Constant` and `TwoConstants`.



**`Color Over LifeTime`**: The colour of particles changes with the life cycle.

![3-1-5-2](/zh/3.3/ide/particleeditor2d-3-1-5-2.png)

`Enable`: Whether to enable this production.

`Color`: Colour values of particles. There are four options: `Color`, `Gradient`, `TwoColors` and `TwoGradients`



**`Size2D Over LifeTime`**: The size of particles changes with the life cycle.

![3-1-5-3](/zh/3.3/ide/particleeditor2d-3-1-5-3.png)

`Enable`: Whether to enable this production.

`Separate Axes`: Whether to control the size of each axis separately.

`Size`: This value can be set for the control of the size of the particle as a whole if the `Separate Axes` program is not enabled. There are four options available: `Constant`, `Curve`, `TwoConstants` and `TwoCurves`.

![3-1-5-4](/zh/3.3/ide/particleeditor2d-3-1-5-4.png)

`X`: Enable `Separate Axes` Sets this value after the program to control the size of the particle X axis. There are four options:`Constant`，`Curve`，`TwoConstants` and `TwoCurves`。

`Y`: Enable `Separate Axes` This value is set after the program to control the size of the particle Y axis. There are four options:`Constant`，`Curve`，`TwoConstants` and `TwoCurves`。

![3-1-5-6](/zh/3.3/ide/particleeditor2d-3-1-5-6.png)



**`Rotation Over LifeTime`**: Angular velocity of particle rotations changes with life cycle.

![3-1-5-7](/zh/3.3/ide/particleeditor2d-3-1-5-7.png)

**`Enable`**: Whether to enable this production.

**`Angular Velocity`**: Angular velocity of particle rotation in an angle. There are four options: `Constant`, `Curve`, `TwoConstants` and `TwoCurves`.



<span id="贴图动画"></span>

#### Texture Animation

![3-1-6-1](/zh/3.3/ide/particleeditor2d-3-1-6-1.png)

**`Enable`**: Whether to enable this production.

**`Tiles`**: Number of blocks divided in the direction of X (hierarchical) and Y (vertical).

**`Animation`**: Animated patterns can be set up as a whole (the entire atlas as an animation sequence) or as a single line (each line represents a separate animation sequence).

**`Frame`**: This program determines how the animated frame of particles changes over the life cycle. There are four alternative models: `Constant`, `Curve`, `TwoConstants` and `TwoCurves`.

**`Start Frame`**: Animation's starting frame offset

**`Cycles`**: The number of animations circulating within the particle life cycle.

*Note: Animation of texture Map requires the creation of the corresponding material and setting of texture to be used.*



<span id="粒子着色器"></span>

### Particle Shader

Select Particle2D on `Shader` program to add a 2D particle shader in Laya.

![3-3-1](/zh/3.3/ide/particleeditor2d-3-3-1.png)

**`Texture`**: Specifies the texture used by particles.

**`材质渲染模式`**: Set Rendering Mode

![3-3-2](/zh/3.3/ide/particleeditor2d-3-3-2.png)

`Opaque`: Default settings for ordinary entity objects in areas without transparency.

`Cutout`: Allows the creation of hard-side transparency between non-transparent and transparent areas. In this mode, there is no semi-transparent area, and the texture is either 100% opaque or invisible. This is useful when using opacity to create the shape of the material (e.g. leaves or holes and broken cloths).

`Transparent`: For rendering genuine transparency, e.g. transparent plastics or glass. In this mode, the material itself will use opacity values (Alpha channel and color colour based on texture), but reflective and illuminating high lights will remain visible with complete clarity, just like true transparency.

`Additive`: Overlaying.

`AlphaBlended`: Transparent mix.

`Custom`: Custom rendering mode.

**`渲染队列`**: The bigger the value, the lower the rehearsal.

**`剔除方式`**: Determines how particles are removed.



<span id="四创建一个2d粒子"></span>

## 4. Creating a 2D Particle

In this section, we help developers understand the usage of 2D particles by creating an example of a 2D particle.

<span id="41-创建一个预制体"></span>

### 4.1 Creating a Prefab

Generally speaking, particle effects need to be reused, so we can make the particle effect into a prefab. Here we create a 2D prefab.

![4-1-1](/zh/3.3/ide/particleeditor2d-4-1-1.png)

Open this prefab, convert it to a 2D sprite node, and add a 2D particle renderer to it.



<span id="42-为粒子添加材质"></span>

### 4.2 Adding Materials to Particles

Create a basic 2D rendering Shader in the project resource panel:

![4-2-1](/zh/3.3/ide/particleeditor2d-4-2-1.png)

Open this material and change the shader used by this material to Particle2D:

![4-2-2](/zh/3.3/ide/particleeditor2d-4-2-2.png)

Add this material to the 2D particle renderer:

![4-2-3](/zh/3.3/ide/particleeditor2d-4-2-3.png)

The texture texture map will be required to be added to the machine 's `Texture` production:

<img src="/zh/3.3/ide/particleeditor2d-4-2-4.png" alt="4-2-4" style="zoom:80%;" />

The used texture map:

![4-2-5](/zh/3.0/ide/particleeditor-fireball.png)

After setting, we can already see the texture map of the particle:

![4-2-6](/zh/3.3/ide/particleeditor2d-4-2-6.png)

Obviously, the effect of the particle is not correct. We still need to set the sequence frame animation for it:



<span id="43-设置序列帧动画"></span>

### 4.3 Setting Sequence Frame Animation

Find the Particle System column in the property setting panel, select texture animation, and create an instance:

![4-3-1](/zh/3.3/ide/particleeditor2d-4-3-1.png)

Set the number of tiles divided by the texture in the horizontal and vertical directions:

![4-3-2](/zh/3.3/ide/particleeditor2d-4-3-2.png)

After setting the sequence frame animation, the particle effect is as follows:

![4-3-3](/zh/3.3/ide/particleeditor2d-4-3-3.png)

It can be seen that there is already a flame animation on the particle, but we still need to adjust the flame effect.



<span id="44-设置基础属性"></span>

### 4.4 Setting Basic Attributes

![4-4-1](/zh/3.3/ide/particleeditor2d-4-4-1.png)

The Constant of Start Lifetime is 1, set the existence time of the particle to 1 second; the Constant of Start Speed is 1, set the initial speed of the particle to 1; the Constant of Start Size is 2, set the size of the particle to 2; the effect is as shown:

![4-4-2](/zh/3.3/ide/particleeditor2d-4-4-2.webp)

Developers can also adjust other parameters of the particle system to change the effect of the particle. Here we set Start Speed to TwoConstants, the minimum value is 0, and the maximum value is 5; set Rate Over Time to 30 in the emission module; set Shape to Box2DShape in the shape module; the running effect is as follows:

![4-4-3](/zh/3.3/ide/particleeditor2d-4-4-3.webp)

























































