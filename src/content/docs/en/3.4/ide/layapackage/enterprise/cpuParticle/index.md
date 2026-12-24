---
title: "CPU particle system"
description: "CPU I don't know, party system. GPU Partical system flexible, but CPU Particle system applies to a wider range of hardware and can provide better support for mobile phones or old devices. CPU It's not as good as it looks. GPU particle system 。"
slug: "ide/layapackage/enterprise/cpuparticle"
---

<span id="一cpu粒子系统简介"></span>

## I. Introduction to the CPU particle system

CPU I don't know, party system. GPU Partical system flexible, but CPU Particle system applies to a wider range of hardware and can provide better support for mobile phones or old devices. CPU It's not as good as it looks. GPU particle system 。

An important function of the CPU particle system is to support particle effects derived from the Unitity project. The various propertys of the Unity particle effects cannot match the 3D particle system built in the LayaAir engine, so the resources exported in Unity require a CPU particle system plugin to be used properly.

In LayaAir-IDE, open the package manager and install the CPU particle system.

![1-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-1-1.png)

> Note: CPU particle system is a member function of LayaAir.

The CPU particles can be added to the Hierarchy panel after importing the plugin.

![1-2](/zh/3.3/ide/layapackage-enterprise-cpuparticle-1-2.png)

You can also add CPU particles to the Rendering Bar of Inspector.

![1-3](/zh/3.3/ide/layapackage-enterprise-cpuparticle-1-3.png)



<span id="二cpu粒子系统属性介绍"></span>

## II. Introduction to the CPU parte system proposal

<span id="21-属性的参数模式"></span>

### 2.1 Parameter Mode for Property

For particle system, a product may have multiple argumental patterns, here we use `StartLifetime` For example:

![2-1-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-1-1.png)

Click on the most right side arrow for the benefit, and you can select the parameter mode for the benefit. There are four:

![2-1-2](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-1-2.png)

**Constant**: The parameter value is a constant value in the life cycle of the property and does not change.

![2-1-3](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-1-3.png)



**Curve**: The parameter value changes over time in the life cycle of the property, the value of the curve corresponding to the value at this time.

![2-1-4](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-1-4.png)

Click to open the curve edit panel, where you can edit the range of the parameter value and the shape of the curve.

![2-1-5](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-1-5.png)



**Bibular Random**: The parameter value changes over time in the life cycle of the value to which the value belongs, and the specific value is randomly taken at the lower or upper limit of the range of values corresponding to this time.

![2-1-6](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-1-6.png)



**Double Constant Random**: The parameter values change over the life cycle of the property, and the range of values is determined by the constants set.

![2-1-7](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-1-7.png)



Explain it here.`属性所属的生命周期` This concept, which is part of the CPU particle, has a particle system life cycle. The former is particle system, which affects the number of particles launched, the initial data of particles, etc., and the latter is a single particle after launch, which affects the size of the particles, the speed of movement, etc.



<span id="22-粒子系统属性"></span>

### 2.2  particle system  property

Particle system compliance is the global program that affects the system, most of which is used to control the initial status of particles and a few to control the running rules of the system. Particle system compliance contains the following:

![2-2-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-2-1.png)

`Duration`: Particle system running time.

`Loop`: After ticking, partele system starts again and continues to repeat loops at the end of the duration.

`Prewarm`: The system will be initialized to make partule system appear to have completed a running cycle after the `Loop` implementation check has only taken effect.

`Start Delay`: Delay before the launch of the system.

`Start Lifetime`: Control the life cycle of each particle, that is, how long after the particle has occurred.

`Start Speed`: The initial speed of each particle in the appropriate direction. Only the size of the speed, not the direction.

`Start Size3D`: After ticking this program, the developer can control the initial size of each axis of a particle separately.

`Start SizeX`: For the control of size on particle X axis.

`Start SizeY`: Controls of size on particle Y axis.

`Start SizeZ`: Controlled size on particle Z axis.

`Start Size`: The initial size of each particle. Check`StartSize3D` and then the property lapses.

`Start Rotation3D`: After ticking this program, developer controls the rotation angle of each axis of the particle separately.

`Start RotationX`: Controls of particle rotation on X axis.

`Start RotationY`: Control of particle rotation on the Y axis.

`Start RotationZ`: Control of particle rotation on Z axis.

`Start Rotation3D`: The initial rotation of each particle. Check`StartRotation3D` and then this property lapses.

`Flip Rotation`: A unicoded value represents how many particles are rotated backwards.

`Start Color`: The initial colour of each particle.

`Gravity Modifier`: Sets the physical gravity value. Zero closes the gravity.

`Simulation Space`: Control of the motion position of particles is in the local space of the parent object (move with the parent), in world space or relative to the custom position.

`Simulation Speed`: Adjusting the speed of system-wide updates.

`Use Unscaled Time`: Property has options `Scaled` and `Unscaled`, while the efficiency of the operation of the partule system at `Scaled` will be affected by the project frame rate,`Unscaled`.

`Scaling Mode`: Property has `Hierarchy`, `Local` or `Shape` options.

`Hierarchy`: Represents a particle that will be scale with the father of the line, like the normal node;

`Local`: partule system in mode is based only on scale of node belonging to the component;

`Shape`: The scale effect in the mode only works in the shape of the particle launcher and does not affect the particle itself.

`Play On Awake`: After ticking, partele system automatically starts to launch particles at start-up, otherwise the launch will have to be controlled by code.

`Emitter Velocity Mode`: Choose a particle system to calculate the speed of use.

`Transform`: estimate speed based on Transform.position of component

`Rigidbody`: Gets speed values from the rigid body component on node belonging to the component, corresponding to the speed of using physics engine calculations.

`Custom`: Custom speed, this value will appear after the selection of the value `EmitterVelocity` for setting speed values.

`MaxParticles`: Maximum number of particles allowed in the system.

`Stop Action`: When all particles belonging to the system have been completed and the operation of particle system has been completed, the system will be able to perform some kind of operation.

`None` do not perform any operations;

`Disable` Disable the component belonging node;

`Destory`: destroy node belonging to the component;

`CallBack`: Sends a echo signal to the script mounted on the same node.

`Culling Mode`: How the system should handle its simulation when parte system is not in the field of view.

`AutoMatic`: Use Pause in the case of circular particles; use Alwayss Simulate in the case of one-time particles.

`Pause`: The particles immediately cease to calculate when they leave the horizon; when they re-enter the horizon, they continue from the moment of cessation.

`AlwaysSimulate`: Whether or not the particles are in the range of the horizon, they are continuously calculated.

`PauseAndCatchup`: The particle is suspended from the field of view, and the re-entry of the field of view will result in a one-time calculation of the shift that should occur during this period.

`Ring Buffer Mode`: When the number of particles reaches maximum limit. New particles are created by covering the "oldest" particles, not by stopping the launch.

`Disabled`: Without this option, particles disappear normally by life cycle.

`PauseUntilReplaced`: When the number of particles is maximum, the older particles will not disappear at the end of their lifetime, but will be suspended in situ. The new particles will not be replaced until they need space.

`LoopUntilReplaced`: Old particles will not disappear at the end of their life but will re-recycle their animation or life cycle. New particles will not be replaced until space is needed.

`Use Auto Random Seed`: Each play will be different after it is enabled.



<span id="23-发射器"></span>

### 2.3 Launchers

The launcher is used to control the emission rate and time of the particles.

![2-3-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-3-1.png)

`Enable`: If the launcher is activated, the particle system is ticked before the particles are fired properly.

`Rate Over Time`: Number of particles per second fired.

`Rate Over Distance`: The number of particles per mobile distance unit fired, a model that simulates the particles actually produced by the movement of the object (e.g. dust left by the wheels of the mud road).

`Bursts`: The outbreak is an event that produces particles. The particle system is used to control a single launch of multiple particles at a given time.

![2-3-2](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-3-2.png)

`Time`: Sets the time (particular system) to launch a particle. If the value set is greater than `Duration` of particle system, the outbreak does not take effect.

`Count`: Set the maximum number of particles fired in a single outbreak. The actual number of particles fired will be limited by `MaxParticles`.

`Cycle Count`: Sets the value of the number of times an outbreak is played.

`Repeat Interval`: Set the value of the interval (in seconds) that triggers each outbreak cycle.

`Probability`: Controls the probability of particles being generated by each outbreak. Higher values produce more particles for the system, while the value 1 ensures that the system produces particles.



<span id="24-形状"></span>

### 2.4 Shapes

Shapes are used to define the volume or surface of the particle system that can eject particles, and the direction of the particle ' s initial velocity.

![2-4-0-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-0-1.png)

The shape module has the following generic features:

`Enable`: Whether the shape module is enabled. When disabled, all particles will be launched from the same point.

`Type`: Select the type of launcher to use. Depending on the shape, the rest of the shape module will differ.

`Position`: Application of a deflection to launcher shapes that generate particles.

`Rotation`: Rotation of launcher shapes to produce particles.

`Scale`: Resize launcher shapes that generate particles.

`Align To Direction`: Align the particle ' s local coordinates with its speed direction at the time of its launch.

`RandomDirection`: Mixes the velocity of particles at launch in random direction. This is not effective when the value is 0, and the particle is randomly motioned when the value is 1.

`SphericalDirection`: Mixes the velocity of the particles at launch towards the sphere. Value 0. Non-effective; value 1; particle direction from the centre.

`RandomPosition`: Gives a random value for the initial position of a particle. The higher the value, the higher the randomness of the position.

These are not repeated in the subsequent content.



<span id="241-sphere球形hemisphere半球形"></span>

#### 2.4.1 Sphere (spherical), Hemisphere (hemispheric)

![2-4-1-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-1-1.png)

The two shapes are identical, so they are explained together.

`Sphere`: Equilibrium of particles in all directions

`Hemisphere`: Particle is launched evenly in all directions on one side of the plane.

`Radius`: Circle radius of shape.

`Radius Thickness`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`Arc`: Effective radians of the launcher, with a default of 360°, are fired from any location of the launcher. When this value is reduced (e.g. 180°), the launch of the particle is only from the "half" area of the launcher.

`Arc Mode`: The way in which the launcher is moving the particles within effective range.

`Random`: The particles will appear randomly in the arc range.

`Loop`: The particles are moved smoothly from the starting point to the end point, then jump back to the starting point and start again.

`PingPong`: The particles move from the starting point to the end point, and they do not return after reaching the end point, but return to the original path.

`BurstSpread`: In general, in conjunction with the use of `Bursts`, it is possible to evenly spread all particles in a single outbreak over the entire radians.

`Arc Speed`: When `Arc Mode` selects `Loop` or `PingPong`, this [property] will appear to control the speed of movement within the effective range of the launcher's position of the particles ejected.

`Arc Spread`: The particles are launched at intervals of time, evenly at intervals of angles = Arc * Arc Spread values.



<span id="242-cone锥形"></span>

#### 2.4.2 Cone

![2-4-2-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-2-1.png)

Under this shape, all particles are spread from the top of the cone and from the angle of the cone.

`Angle`: The cones have an angle at their top. A cylindrical is created at 0, and a cylindrical at 90 degrees.

`Radius`: The radius of the top of the cone, set at 0, starts from the same point for all particles.

`Radius Thickness`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`Arc`: Effective radians of the launcher, with a default of 360°, are fired from any location of the launcher. When this value is reduced (e.g. 180°), the launch of the particle is only from the "half" area of the launcher.

`Arc Mode`: The way in which the launcher is moving the particles within effective range.

`Random`: The particles will appear randomly in the arc range.

`Loop`: The particles are moved smoothly from the starting point to the end point, then jump back to the starting point and start again.

`PingPong`: The particles move from the starting point to the end point, and they do not return after reaching the end point, but return to the original path.

`BurstSpread`: In general, in conjunction with the use of `Bursts`, it is possible to evenly spread all particles in a single outbreak over the entire radians.

`Arc Speed`: When `Arc Mode` selects `Loop` or `PingPong`, this [property] will appear to control the speed of movement within the effective range of the launcher's position of the particles ejected.

`Arc Spread`: The particles are launched at intervals of time, evenly at intervals of angles = Arc * Arc Spread values.



<span id="243-box盒形"></span>

#### 2.4.3 Box (box form)

![2-4-3-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-3-1.png)

The box launcher is shaped as a cube, and the particles depart at any location within the launcher's size. There is no special propity for the box launcher, which is not described here.



<span id="244-conevolume锥形体积"></span>

#### 2.4.4 ConeVolume (cartic)

![2-4-4-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-4-1.png)

In this shape, particles are generated at random locations within the inner cone, rather than only at the top of the cone.`ConeVolume` Most of the program and `Cone` Same. No more introductions here. Only.`Length` This is...`Cone` None:

`Length`: The depth range within which particles can be generated.



<span id="245-circle圆形"></span>

#### 2.4.5 Circle

![2-4-5-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-5-1.png)

The circular launcher is a flat launcher, and the emission trend of the particles is to be launched along the circle, the particles in default are in the same plane, and the adjustment of the Scale.z value does not affect the shape of the launcher.

`Radius`: Circle radius.

`Radius Thickness`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`Arc`: Effective radians of the launcher, with a default of 360°, are fired from any location of the launcher. When this value is reduced (e.g. 180°), the launch of the particle is only from the "half" area of the launcher.

`Arc Mode`: The way in which the launcher is moving the particles within effective range.

`Random`: The particles will appear randomly in the arc range.

`Loop`: The particles are moved smoothly from the starting point to the end point, then jump back to the starting point and start again.

`PingPong`: The particles move from the starting point to the end point, and they do not return after reaching the end point, but return to the original path.

`BurstSpread`: In general, in conjunction with the use of `Bursts`, it is possible to evenly spread all particles in a single outbreak over the entire radians.

`Arc Speed`: When `Arc Mode` selects `Loop` or `PingPong`, this [property] will appear to control the speed of movement within the effective range of the launcher's position of the particles ejected.

`Arc Spread`: The particles are launched at intervals of time, evenly at intervals of angles = Arc * Arc Spread values.



<span id="246-singlesideedge边缘形"></span>

#### 2.4.6 SingleSideEdge (marginal)

![2-4-6-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-6-1.png)

The edge launcher is shaped by a line. The particles move up (Y) the object of the launcher.

`Radius`: This radius is used to define the length of the edge.

`Arc Mode`: Control of the location and order of particles produced within the arc area.

`Random`: The particles will appear randomly in the arc range.

`Loop`: The particles are moved smoothly from the starting point to the end point, then jump back to the starting point and start again.

`PingPong`: The particles move from the starting point to the end point, and they do not return after reaching the end point, but return to the original path.

`BurstSpread`: In general, in conjunction with the use of `Bursts`, it is possible to evenly spread all particles in a single outbreak over the entire radians.

`Arc Speed`: When `Arc Mode` selects `Loop` or `PingPong`, this [property] will appear to control the speed of movement within the effective range of the launcher's position of the particles ejected.

`Arc Spread`: The particles are launched at intervals of time, evenly at intervals of angles = Arc * Arc Spread values.



<span id="247-boxshell盒形外壳"></span>

#### 2.4.7 BoxShell (box casings)

![2-4-7-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-7-1.png)

and `Box` The launcher is similar.`BoxShell` Also a launcher with a cube shape, a particle that starts on the surface of the launcher cube. It has a special propity.

`Box Thickness`: At 0, particles will be launched only on the surface of the launcher cube; at 0, particles will be launched inside the launcher.



<span id="248-boxedge盒型边缘"></span>

#### 2.4.8 BoxEdge (box edge)

![2-4-8-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-8-1.png)

`BoxEdge` It is also a launcher in the shape of a cube, and the particles will depart on each side of the launcher cube.

`Box Thickness`: When the value is 0, the particles will be launched only on each side of the launcher cube; when the value is not 0, the particles will be launched on the surface of the launcher.



<span id="249-donut甜甜圈"></span>

#### 2.4.9 Donut

![2-4-9-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-9-1.png)

`Donut` The particle launcher is a circular launcher, and the particle moves from the ring to the outside.

`Radius`: Radius of the circle.

`DountRadius`: The rim is thick.

`Radius Thickness`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`Arc`: Effective radians of the launcher, with a default of 360°, are fired from any location of the launcher. When this value is reduced (e.g. 180°), the launch of the particle is only from the "half" area of the launcher.

`Arc Mode`: The way in which the launcher is moving the particles within effective range.

`Random`: The particles will appear randomly in the arc range.

`Loop`: The particles are moved smoothly from the starting point to the end point, then jump back to the starting point and start again.

`PingPong`: The particles move from the starting point to the end point, and they do not return after reaching the end point, but return to the original path.

`BurstSpread`: In general, in conjunction with the use of `Bursts`, it is possible to evenly spread all particles in a single outbreak over the entire radians.

`Arc Speed`: When `Arc Mode` selects `Loop` or `PingPong`, this [property] will appear to control the speed of movement within the effective range of the launcher's position of the particles ejected.

`Arc Spread`: The particles are launched at intervals of time, evenly at intervals of angles = Arc * Arc Spread values.



<span id="2410-rectangle矩形"></span>

#### 2.4.10 Rectangle (Rectangle)

![2-4-10-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-4-10-1.png)

Launch particles from a rectangular direction, all particles from random positions on the same rectangular plane, and move in the direct direction of the z axis under the default state.

`Rectangle` There's no special description here.



<span id="25--velocity-over-lifetime速度随生命周期变化"></span>

### 2.5 Velocity Over Lifetime (velocity changes with life cycle)

This module controls the velocity of particles within their life cycle.

![2-5-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-5-1.png)

`Enable`: Whether this module will be enabled.

`X,Y,Z`: Linear velocity of particles on X, Y and Z axes.

> N.B. If `StartSpeed` program is set for particle system, the final velocity of the particles will be added by `StartSpeed` and `X,Y,Z`.

`Space`: Designation of `X,Y,Z` as reference to local or world space.

` OrbitalX,Y,Z`: Orbital velocity of particles rotated around X, Y and Z axes.

`OrbitalOffset X, Y, Z`: Orbital centre offset.

`Radial`: The particle is far from/at a long distance to the centre of the orbit. At values greater than 0, the particle moves away from the centre; at values less than 0, the particle moves towards the centre.

`SpeedModifier`: A multiple of the total particle velocity scale.



<span id="26-limit-velocity-over-lifetime-限制速度随生命周期变化"></span>

### 2.6 Limited Velocity Over Lifetime (restricted speed with life cycle)

This module controls how the velocity of particles is reduced during their life cycle.

![2-6-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-6-1.png)

`Enable`: Whether this module will be enabled.

`SeparateAxes`: Splits the axis into separate X, Y and Z fractions. When this option is not ticked, the module calculates the size of the particle velocity and limits it.

`Limit X,Y,Z`: Limit values at speeds on X, Y and Z axes. Show and take effect after ticking `SeparateAxes`

`Speed`: Sets the velocity limit for particles. Shows and takes effect when not ticking `SeparateAxes`.

`Dampen`: When the velocity of the particle exceeds the velocity limit, the velocity of the particle decreases. This value reduces the velocity of the particle more smooth.

`Drag`: Linear resistance to particle velocity. The velocity of particles will continue to be influenced by this value, even if the velocity of particles is already less than the velocity limit of `Speed`.

`Multiply by Size`: Larger particles will be more affected by resistance factors when this program is enabled.

`Multiply by Velocity`: With the introduction of this property, faster particles will be more affected by resistance factors.



<span id="27-inherit-velocity继承速度"></span>

### 2.7 Inherit Velocity (speed of succession)

This module controls how the velocity of particles moves over time and is influenced by the movement of their parent objects.

![2-7-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-7-1.png)

`Enable`: Whether this module will be enabled.

`Mode`: Specify how launcher velocity is applied to particles.

 	`Current`: The current speed of the launcher will be applied to all particles on each frame. For example, if the launcher slows down, all particles will slow down.

`Initial`: Each particle will be born at a speed of one launcher. Any change in launcher speed after birth will not affect the particle.

`Multiplier`: Proportion of launcher speed that particles should inherit.



<span id="28-lifetime-by-emitter-speed随发射器速度变化的生命周期"></span>

### 2.8 Lifetime by Emitter Sped (life cycle with launcher speed)

The module controls the initial life cycle of each particle according to the speed at which the particle is generated. It multiplys the initial life cycle of the particle by a value that depends on the speed at which the object produces them. For most partule system, this is the speed of the object, but for sub-launchers, the speed is derived from the parent particles from which the particle is derived.

![2-8-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-8-1.png)

`Enable`: Whether this module will be enabled.

`Multiplier`: The multiplier applied to the initial life cycle of a particle. The module uses this value in different ways, depending on the set curve pattern.

`Constant`: Use a constant multiplier. At this point `Speed Range` will expire.

`Curve`: The horizontal coordinates of the curve are the speed of the launcher and the vertical coordinates are the multipliers.

`Random Between Two Constants`: Take a random value between two constants set for each particle as a constant. At this point `Speed Range` will expire.

`Random Between Two Curves`: The horizontal coordinates of the curve are the speed of the launcher and the vertical coordinates are the multipliers. The module is randomly taken between two curves.

`Speed Range`: The minimum and maximum speed of the launcher. The module will standardize this value and sample it in the `Multiplier` curve.



<span id="29-force-over-lifetime力随生命周期变化"></span>

### 2.9 Force Over Lifetime

The acceleration of particles by specified force.

![2-9-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-9-1.png)

`Enable`: Whether this module will be enabled.

`X,Y,Z`: Force per particle on X, Y and Z axes.

`Space`: Select whether to work in local or world space.

`Randomize`: When the `X,Y,Z` model is chosen for `Random Between Two Constants` or `Random Between Two Curves`, this property will result in a module exerting different forces on particles in each frame, thus generating more volatile and unstable motion.



<span id="210-color-over-lifetime颜色随生命周期变化"></span>

### 2.10 Color Over Lifetime

This module specifies how the color and opacity of particles change over their life cycle.

![2-10-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-10-1.png)

`Enable`: Whether this module will be enabled.

`Color`: The colour gradient of particles within their life cycle. The left side point of the gradient strips the beginning of the particle life cycle, while the right side of the gradient strips the end of the particle life cycle.



<span id="211-color-by-speed随速度变化的颜色"></span>

### 2.11 Coll By Speed (colour with speed)

This module specifies the colour of the particles that changes with the particle velocity.

![2-11-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-11-1.png)

`Enable`: Whether this module will be enabled.

`Color`: Gradient colours of particles defined within speed range.

`Range`: The lower and upper limits of the particle velocity range. The particle speed is mapped to the horizontal axis of `Color` and the speed beyond the range is mapped to the end point.



<span id="212-size-over-lifetime大小随生命周期变化"></span>

### 2.12 Size over Lifetime (sizes change with life cycle)

This module specifies the size of the particle as the change in its life cycle.

![2-12-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-12-1.png)

`Enable`: Whether this module will be enabled.

`Separate Axes`: Independent control of particle size on each axis.

`Size`: Define how the size of particles changes within their life cycle.



<span id="213-size-by-speed随速度变化的粒子大小"></span>

### 2.13 Size by Speed

This module specifies the size of the particle to change with the particle velocity.

![2-13-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-13-1.png)

`Enable`: Whether this module will be enabled.

`Separate Axes`: Independent control of particle size on each axis.

`Size`: The size of the particles. The module uses this value in different ways, depending on the curve pattern set.

`Constant`: The particle size is a constant. At this point `Range` will fail.

`Curve`: The vertical coordinates of the curve are the velocity of the particles and the vertical coordinates are the size of the particles.

​	`Random Between Two Constants`: Take a random value as the size of a particle between the two constants set for each particle.`Range` It's going to fail.

`Random Between Two Curves`: The vertical coordinates of the curve are the velocity of the particles, and the vertical coordinates are the size of the particles. The modules are randomly taken between two curves.

`Range`: The lower and upper limits of the particle velocity range. The particle speed is mapped to the horizontal axis of `Size` and the speed beyond the range is mapped to the end point.



<span id="214-rotation-over-lifetime旋转随生命周期变化"></span>

### 2.14 Rotation Over Lifetime

This module specifies the changes in particle rotation as a result of the particle life cycle.

![2-14-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-14-1.png)

`Enable`: Whether this module will be enabled.

`Separate Axes`: Allows rotation speed to be specified according to each axis. When this option is enabled, you can set rotation speed for each axis in the X, Y and Z axes.

`Angular Velocity`: The rotation speed of particles. This property only appears without a ticking of `Separate Axes`, and the values set are applied to each axis of the particle.



<span id="215-rotation-by-speed随速度变化的粒子旋转"></span>

### 2.15 Rotation By Speed (protons rotated with speed)

This module specifies changes in particle rotation as a result of particle velocity.

![2-15-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-15-1.png)

`Enable`: Whether this module will be enabled.

`Separate Axes`: Allows rotation speed to be specified according to each axis. When this option is enabled, you can set rotation speed for each axis in the X, Y and Z axes.

`Angular Velocity`: The rotation speed of particles.

`Constant`: Particle rotation is a constant. At this point `Range` will fail.

`Curve`: The vertical coordinates of the curve are the velocity of the particles and the vertical coordinates are the velocity of the particles.

`Random Between Two Constants`: Take a random value between the two constants set for each particle as the speed of rotation of the particle. This time `Range` will fail.

`Random Between Two Curves`: The vertical coordinates of the curve are the velocity of the particles, and the vertical coordinates are the velocity of the velocity of the particles. The modules are randomly taken between two curves.

`Range`: The lower and upper limits of the particle velocity range. The particle speed is mapped to the horizontal axis of `Angular Velocity` and the speed beyond the range is mapped to the end point.



<span id="216-external-forces外部力场"></span>

### 2.16 External Forces (external force field)

This program is used to modify the effect of wind zone and particle system positions on the launching of particles in the system.

![2-16-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-16-1.png)

`Enable`: Whether this module will be enabled.

`Multiplier`: Proportional values applied to wind zone outside force.

`Influence Filter`: Impact filters. Determine which force fields can influence the particle system.

`LayerMask`: Use Layer (hierarchy) to filter the power field. Only the force field on Layer specified will be effective for particles.

`List`: Filter the power field based on the list specified.

`LayerMaskAndList`: Hierarchy and the list are used.



<span id="217-noise噪声"></span>

### 2.17 Noise

This module is used to add random disturbances to the trajectory of particles so that they are no longer hard-lined.

![2-17-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-17-1.png)

`Enable`: Whether this module will be enabled.

`Separate Axes`: Independent control of intensity and remapping on each axis.

`Strength`: Total noise intensity. The larger the value, the greater the particle shakes and the greater the deviation from the original orbit.

`Frequency`: Low values produce soft, smooth noises, while high values produce fast-changing noises. Property controls the frequency with which particles change their direction and the sudden degree of direction change.

`Scroll Speed`: The speed at which the noise is moving. Lets noise move over time to produce a "wind blowing a sense of shaking."

`Damping`: Blocked. The faster the particles are turned on, the less noise is affected.

`Octave Count`: Specifies how many layers of overlapping noise are combined to produce the final noise value. More layers can provide a richer and more interesting noise, but the cost of performance will increase significantly.

`Octave Multiplier`: For each additional noise layer, the intensity is reduced in this ratio.

`Octave Scale`: For each additional noise layer, the frequency is adjusted by this multiplier.

`Quality`: Quality. This aspect affects the level of sound generated.

`Remap Enabled`: Enables remaping. Remaps the final noise values to different ranges.

`Remap`: A curve describing how the final noise value changes.

`Position Amount`: Multiplier used to control the impact of noise on particle position.

`Rotation Amount`: Multiplier to control the impact of noise on particle rotation (in degrees/sec).

`Size Amount`: Multiplier used to control the impact of noise on particle size.



<span id="218-collision碰撞"></span>

### 2.18 Collision

This module controls how particles collide with the objects of the game in the scene.

![2-18-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-18-1.png)

`Enable`: Whether this module will be enabled.

`Type`: Collision mode. There are `Planes` and `World`.

`Planes`: Designate a set of plane sizes with which particles will only collide.

``World``: The particles will collide with all nodes with Collider in the scene.

`Plane Sps`: plane for collision under mode `Planes`.

`Dampen`: Rate of loss of particles after collision.

`Bounce`: Proportion of the speed at which particles rebound from the surface after collision.

`Lifetime Loss`: Proportion of total life cycle lost after a particle collision.

`Min Kill Speed`: Particles that move below this speed after a collision will be removed from the system.

`Max Kill Speed`: Particles that move at a faster rate than this after a collision will be removed from the system.

`Radius Scale`: It is allowed to adjust the radius of the particle impact sphere to bring it closer to the visible edge of the particle graphics.



<span id="219-sub-emitters子发射器"></span>

### 2.19 Sub-Emitters (sub-launchers)

In this module, sub-launchers can be set up. These are additional particle launchers created at particle locations at certain stages of the particle life cycle.

![2-19-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-19-1.png)

`Enable`: Whether this module will be enabled.

`Sub Emitters`: Configure a list of sub-launchers and select their trigger conditions and the property that they inherit from their parent particles.

![2-19-2](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-19-2.png)

`Particle System`: Select the particle system to inherit from the particle launcher.

`Type`: Sub-launcher departure conditions.

`Birth`: When the father's particle is produced, the particles are also produced.

​	`Collision`: The father's particle is produced when it hits the object.

`Death`: The parent particles are produced at the end of their life.

`Trigger`: When particles enter a specific Trigger area, they are produced.

`Manual`: Triggered by Script Code Control.

`Properties`: Controls on which sub-launchers will inherit.

`Probability`: The probability that a sub-launcher will be deactivated.



<span id="220-texture-sheet-animation纹理片集动画"></span>

### 2.20 TextSheet Aimation

This module uses an atlas containing multiple frames to allow each particle to play animated images of this atlas within its life cycle.

![2-20-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-20-1.png)

`Enable`: Whether this module will be enabled.

`Num Tiles`: Number of blocks divided in X (hierarchical) and Y (vertical) directions.

`Animation`: Control the animation mode of play

`WholeSheet`: Play the whole frame of the texture in loop.

`SingleRow`: Only a specific line will be played.

`Time Mode`: Controls the speed of the animation.

`Lifetime`: Animation progress with particle lifetime

`Speed`: Animated play speeds vary with particle speed.

`FPS`: Set a fixed frame rate play.

`Frame over Time`: Controls how to increase the flow of animated frames over time.`Lifetime` The model will be followed by effect.

`Start Frame`: Animated from which frame the particles were born.

`Cycle Count`: How many times during the particle life cycle are animations repeated.



<span id="221-trails拖尾"></span>

### 2.21 Trails (trailer)

This module can add drag tails to particles.

![2-21-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-2-21-1.png)

`Enable`: Whether this module will be enabled.

`Mode`: model of particle system generating trajectory

`PerParticle`: Generate drag tails on particle track.

`Ribbon`: Create a trajectories linking each particle according to the time of survival.

`Ratio`: Defines the proportion of particles that produce drag tails.

`Lifetime`: The drag tail exists for a long period (in percentage of particle lifetime).

`Min Vertex Distance`: The vertex density. A new vertex is generated by the particle at a distance. The smaller the value, the smoother the value, the higher the performance.

`World Space`: After ticking, drag tails will be left at the world courteses; if not, the entire tails will be moved along with the launcher.

`Die with Particles`: Destruction with particles. When ticked, the particles disappear as soon as they die; when not ticked, the tail disappears only after they have their own Lifetime.

`Texture Mode`: Texture mode.

`Stretch`: Texture map is stretched to the end of the whole strip.

`Tile`: Tilting by length

`Distribute Per Segment`: Texture map distributed by vertex.

`Repeat Per Segment`: Repeat every two tops.

`Static`: Static texture map.

`Texture Scale`: Drag end texture scale.

`Size affects Width`: If this program is enabled, the trajectory width is influenced by the size of the particle.

`Size affects Lifetime`: If this program is enabled, the trajectory life cycle is influenced by particle size.

`Inherit Particle Color`: If this program is enabled, the trajectory colour is modulated by the particle colour.

`Color over Lifetime`: Drag tail colours change over time.

`Width over Trail`: Width curve. Cross-coordinate 0 is the tug tail head (close to the particle) and 1 is the end.

`Color over Trail`: Color gradient curves. Controls the colour and opacity of the end of the drag.



<span id="三cpu粒子系统渲染介绍"></span>

## iii. CPU particle stem

Renderer module settings determine how particles are colored and drawn.

![3-0-1](/zh/3.3/ide/layapackage-enterprise-cpuparticle-3-0-1.png)

`Render Mode`: Rendering mode.

`Billboard`: Particles are always directed towards the camera.

`Alignment`: Select the direction of the particle billboard. `Render Mode` The selection `Billboard` takes effect.

`View`: Particle towards camera level.

`World`: Particle alignment with World Axis.

`Local`: The particle is aligned with the object of the game.

`Facing`: The particle is directed to the object of the camera game.

`Velocity`: Particles are directed towards their velocity.

`Stretched`: Particle stretches according to speed, length or scale.

`Camera Velocity Scale`: The particle is stretched according to the motion of the camera. Set this value to 0.

`Velocity Scale`: Particle stretching in proportion to the particle velocity. Set this value to 0 and can be disabled for stretching based on speed.

`Length Scale`: The particle stretches in proportion to its current size along its velocity. Set this value to 0 will cause the particle to disappear, corresponding to 0 length.

`Freeform Stretching`: Indicates whether particles should be stretched in free form. Through this stretch, when looking at particles on the front, the particles do not thin.

`Rotate With Stretch`: Indicates whether to rotate particles according to their stretching direction. This property only works when `Freeform Stretching` is enabled.

`Horizontal Billboard`: Particle level is fixed on the XZ plane.

`Vertical Billboard`: The particles stand vertically on the Y axis, but will be rotated along the camera.

`Mesh`: Using 3D models as particles.

`None`: Do not render anything.

`Alignment`: Select the direction of the particle billboard.

`View`: Particle towards camera level.

`World`: Particle alignment with World Axis.

`Local`: The particle is aligned with the object of the game.

`Facing`: The particle is directed to the object of the camera game.

`Velocity`: Particles are directed towards their velocity.

`Flip`: mirrors a percentage of particles on a given axis. Higher values reverse more particles.

`Enable GPUInstancing`: Control whether to use GPU instantial to render partele system. Use mesh rendering mode and compatible shader.

`Pivot`: Change the central axis point of the rotating particle. This value is a multiplier of the size of the particle.

`Visualize Pivot`: Preview of particle axis points in the panel.



























