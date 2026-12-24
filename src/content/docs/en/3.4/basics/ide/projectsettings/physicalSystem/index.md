---
title: "Project Settings"
description: "LayaAir The engine supports both 2D and 3D physical systems, and in default, the engine is adapted to mainstream physics engine:"
slug: "basics/ide/projectsettings/physicalsystem"
---

> Author: Charley

LayaAir The engine is supported simultaneously **2D and 3D physical systems**, and in the default realization the engine is adapted to mainstream physics engine:

- **2D physics**：Box2D
- **3D physics**: Bullet with PhysX

In addition, LayaAir is supported **Custom access for physics engine** to meet the needs of specific projects or industry scenarios.

In Project Settings **Physics system** In the configuration item, a global setup entry for 2D and 3D physics is provided for the uniform management of the overall physical parameters.

<span id="12d物理"></span>

## 1- 2-D physics

<span id="11-2d物理碰撞组定义"></span>

### 1.1 2D definition of physical collision group

2D Physical Collision Group definitions are used for visualization and semantic management of **Physical Collision Cluster** and are a user-friendly envelope for the Bit Mask (Bit Mask) mechanism.

In the absence of a collision group definition, a collision mask is normally required to be operated directly through the code. Example code is as follows:

```typescript
//Directly specifies that xx collider can collide with a collision class (group)
xxx.mask = 1 << 2;  //Collision only with group IDs of 2 (value 4)

//By bit or by, specify that xx collider can collide with multiple collision classes (groups)
xxx.mask = (1 << 1) | (1 << 2) | (1 << 5); //Only collisions with cluster IDs 1, 2 and 5

//Exclude the specified collision group by inverse by bit
xxx.mask = ~((1 << 3) | (1 << 6)); // No collisions with clusters 3, 6 except for groups 3 and 6.
//-1 In biting, indicate 1 (32-bit mask) and clear the group slots by a different or a different way
xxx.mask = -1 ^ (1 << 3) ^ (1 << 6)  //不与分组3、6进行碰撞，除3与6组之外都可以发生碰撞
```

This approach, while flexible, is also detrimental to project maintenance in **IDE The visual configuration environment is not visualised**.

For this reason, LayaAir Provided **2D Definition of Physical Collision Group** Function to convert a grouping based on number and bit operation to **Named label form**This has significantly improved readability and ease of use.

As shown in Figure 1-1, a developer can add two groups to the collision group definition, such as `role` with `npc`, and sets the rigid body collision shape of the character object:

**Collision category (category)**：`role`

**Collision mask (mask)**：`npc`

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-1-1.png)

(Figures 1-1)

The configuration indicates that the collider type `role` can collide with the collide type `npc`. When the collision category of another object is set at `npc`, the two can normally collide in the physical world.

The configuration process was clearly visualized, avoiding the cost of understanding the direct position mask.

Operationally:

- Click **“+”** to add a new collision group definition;
- Click to delete the icon before ID to remove the corresponding collision group definition.

<span id="12-默认配置与自定义2d物理配置"></span>

### 1.2 Default configuration and custom 2D physical configuration

In **Default Configuration**, the engine provides a global set of 2D physical parameters settings. Since the default configuration is fully consistent with the specific parameters included in the custom configuration, the description of the parameters will be presented in the following subsections.

This subsection highlights **Customise the process of enabling and using the 2D physical configuration**.

At the bottom of the 2D physical setting interface, the **"Add 2D Physical Configuration"** entrance is provided, as shown in figure 1-2.

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-1-2.png) 

(Figures 1-2)

Click **“+”** to create a custom configuration group. The group will have a set of **Independent 2D physical global parameters** and can be selected and applied in the 2D root node (Scene2D) on the scene, as shown in figure 1-3.

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-1-3.png) 

(Figures 1-3)

In this way, the developer can **Different physical global configurations used in different scenarios**, thus meeting the need for multiple levels, multiplaying methods or the coexistence of different physical rules, with a significant increase in overall flexibility.

<span id="13-刚体休眠功能开关-allowsleeping"></span>

### 1.3 Rigid body hibernation switch `allowSleeping`

Enable this option to allow the rigid body system to decide whether or not to sleep. Turn off the open option, all rigid body can't set up the hibernation. Setup the rigid body to use hibernation saves performance costs, but whether or not to use hibernation depends on the specific needs and the trade-off between performance.

<span id="14-重力加速度-gravity"></span>

### 1.4 Gravity acceleration `gravity`

Gravity is the gravitational force of a simulated object on the surface of the Earth, which is influenced by two parameters: mass and acceleration, where the XY of the parameter affects the direction of gravity, X indicates the gravity of the horizontal direction, Y means the gravity of the vertical direction, usually only the gravity of the vertical direction. On the surface of the Earth, the Gravity acceleration value is 9.8, corresponding to 9.8 m/s2 (m/s2) in the real world.

<span id="15-速度迭代次数-velocityiterations"></span>

### 1.5 Speed rotations `velocityIterations`

**Speed iterative number `velocityIterations`** is a key parameter in the physical world for each update to control the number of turns during the speed constraint phase. This parameter directly affects collision response, friction effects, and the stability of the joint system, and is an important factor for reconciling the accuracy of physical simulations with operational performance.

Box2D uses an iterative numeric method based on **Sequential Impulse** to solve complex physical restraint systems. Physical systems cannot be accurately solved in single calculations because multiple collision points of contact, joint constraints and different quality and inertia are often present in the scene. Thus, the engine moves towards a relatively stable and reasonable solution within the current time frame by gradually spreading and correcting impulses over multiple periods of time, thus obtaining credible physical effects that guarantee real-time performance.

In each physical time step, the Box2D constraint resolution process is divided into two main stages. The first stage is **Speed constraint resolution phase**, which calculates and corrects the velocity of the object and the velocity of the angle under collisions, frictions and joints; the second stage **Position Constraint Solver Phase**, which corrects the overlap and the deviation of the object due to numerical errors. **Speed iterative number `velocityIterations`** only works in the first phase, **Number of repeats used to determine speed constraints for resolution.**

The core objective of the speed constraint phase is not simply to calculate velocity values, but to achieve consistency and balance over time through multiple rotations of impulses generated by the various points of contact and joints of the system. As the number of velocity rotations increases, the distribution of collision impulses and frictions will become more stable, and the interaction between objects will be closer to real physical behaviour. This usually takes the form of smoother collision responses, a more stable stack of objects, and a marked reduction in the shaking of the joint system.

It is important to note that the improvement of penetrating problems in the number of speed rotations is **Indirect effects**. By increasing the stability of velocity resolution, it reduces the probability that the next frame will continue to produce unreasonable penetration, but it is not directly responsible for the overlapping correction of geometry. What is really used to repair overlaps and location errors is the resolution phase of position constraints, namely **Number of position overlaps `positionIterations`**. Therefore, in the case of severe penetrating or instability, consideration should be given to the length of time, the mass ratio of the object and the number of rotations of the location, rather than relying solely on increasing the number of velocity rotations.

In practical projects, the Box2D official and industry generally recommended setting **Speed iterative number `velocityIterations`** with a value of **8**, which can strike a good balance between stability and performance in most games and interactive settings. In platforms with limited performance (e.g. mobile devices) or in sites with low physical complexity, it can be reduced to **6** to reduce costs CPU; and in scenarios with higher physical accuracy and stability requirements (e.g. puzzle games or systems with complex joint structures), it can be increased to **10–12** to obtain more reliable physical performance.

**Speed iterative number `velocityIterations`** is a engineering parameter for regulating the quality of physical simulations, and there is no "better value than better". When the number of turns exceeds a certain threshold, the calculation costs increase continuously, while the physical effects decrease. When used, the most appropriate range of values should be selected by testing and adjusting.

<span id="16-位置迭代次数-positioniterations"></span>

### 1.6 Number of position overlaps `positionIterations`

**Number of position overlaps `positionIterations`** is 2D physical system used for control in every step step**Position Constraint Solver Phase**The key parameter for the number of turns. This parameter determines the strength and extent to which the location errors resulting from collisions, stacking and joint constraints are modified in a single time step.

The core problem that it addresses is that when the rigid body collisions, stacks, and is connected to the joints, the system not only calculates how the speed changes (speed constraints), but also corrects the location errors that have occurred (e.g. minor penetrations, stacking traps, joint stretches/shaking).positionIterations The higher the gap, the better it usually is, the better it is to absorb these "position-level" errors in one step, in the form of fewer penetrations/downs, more stable stacks, less shaking or stretching; the more expensive it is to find a solution. CPU

Understanding and using it as an isolated knob. Time moves in the engine and subStep have a significant impact on stability: when the framerate rate becomes larger by one step, it is easier to penetrate and shake, which rises subStep is often more effective than simply pulling positionIterations, and then increases proportionately positionIterations to absorb position errors; and **Speed iterative number `velocityIterations`** is more inclined to collision response, friction, and knot speed constraints, which need to be matched.

On the application scene, the desired value 3 is a more "balance of performance and effect" for light collisions and low-speed movements. If you have such stability problems as apparent stacking of boxes, chain/vehicle hanging joint structure tremors or stretching, and apparent overlaps after high-speed motion contact, a small incremental approach (e.g. 4→6→8) can be used to observe improvements, while focusing on changes in performance; if the problem arises primarily, give priority to examining the need for additional subStep or improved frame time stability, and to decide whether to improve this parameter.

<span id="17-长度单位转换比率-pixelratio"></span>

### 1.7 Length unit conversion rate `pixelRatio`

The length unit conversion ratio (`pixelRatio`) is used to define the ratio of the conversion of the rendering pixels (px) to the 2D physical world length unit (the "m" of Box2D). Default value is 50, meaning: 1 length unit in the physical world; 50 pixels. From the perspective of developer, the sprite position, collision box width, anchor, etc. that you see in the scene is usually in the sense of "pixels", whereas physics engine is more appropriate within a stable unit of the "m" level; pixelRatio is the bridge that matches the two.

In the engine, Physics2DWorldManager reads and caches this ratio as `_pixelRatio` and `_RePixelRatio=1/_pixelRatio` for two-way coordinate and length conversion. It also writes the value to `box2DWorld._pixelRatio` so the WASM physics factory consistently scales shapes, joints, and rigid bodies when creating them. Conversion: `physical value (meters) = pixel value / pixelRatio`; `pixel value = physical value (meters) * pixelRatio`.

<span id="171-它会影响哪些内容"></span>

#### 1.7.1 What does it affect?

pixelRatio affects every conversion from pixel units to physics units: rigid-body positions and linear velocities, shape dimensions (box, circle, polygon vertices), joint anchors and joint lengths or travel limits, raycast/query inputs and outputs (hit points are converted back to pixels), and debug-draw positions converted from physics to screen coordinates. The engine’s `physics2DwasmFactory.convertLayaValueToPhysics()` uses `1/world._pixelRatio` for scaling, so pixel-space inputs are converted by that ratio before entering Box2D.

A key point accompanying this is gravity: the engine uses gravity directly as Box2D (default 9.8, understood by "m2/s2."). When pixelRatio = 50, 9.8 m/s2 is about the equivalent of 9.8 x 50 = 490 px/s2 on the screen; if you change pixelRatio, the "pixel performance of the drop rate" will also change linearly (because of the change in the image of pixels and rice).

<span id="172-典型应用场景与推荐用法"></span>

#### 1.7.2 Typical application scenarios and recommended uses

In most 2D games/interactive applications, default pixelRatio =50 is often a good starting point: for example, the 50~100px role is high relative to the physical height of 1~2m, and is both intuitive and stable. If you have a larger ratio of the project as a whole (e.g. 300px high) or small (e.g. pixel wind 16px/32px), you can adjust pixelRatio to keep the role high to rice within reasonable limits, rather than allowing the role to become a giant or a small point of several metres in the physical world.

When you encounter a "need to be more stable" scenario (such as heavy stacking, complex joint chains, higher speed movements), priority is given to the use of pixelRatio for "hard fixation stability" because it is a measure definition rather than a solver precision parameter. The more appropriate way to do so is to improve stability by matching the resolution parameters of subStep, velocityIterations, positionIterations, etc.; pixelRatio should only be adjusted when you confirm that the "integral scale" is not reasonable, otherwise it will drag the whole body (the physical significance of all length/speed/band parameters will change).

<span id="18-是否开启-2d-物理绘制-debugdraw"></span>

### 1.8 Whether to open 2D physical drawings `debugDraw`

When 2D node adds physics (e. g. rigid body, collider, joints, etc.) **2D Physics drawings (`debugDraw`)** Debugging information on physical systems, including collision shapes, joint connections and associated supporting visual elements, can be shown in real time in the scene.

This feature is mainly used for physical debugging and parameter calibration, which can visualize the actual computation of physical data in the engine and help to quickly locate collision anomalies, joint configuration errors and stability problems. It is usually recommended to be activated only during the development and debugging phase.

<span id="181-绘制形状-drawshape"></span>

#### 1.8.1 Draw shape `drawShape`

Whether to draw a physical collision shape is by default enabled.

When started, the scene shows the shapes of collision boxes, circles, polygons, etc. actually used for physical calculations, as shown in figure 1-4. This visualization information allows visual confirmation of the size of collider, its location and rotation to be aligned with the artist node, often used to check problems such as "seeming to encounter but not trigger collisions" or "extract collision ranges".

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-1-4.png) 

(figures 1-4)

<span id="182-绘制关节-drawjoint"></span>

#### 1.8.2 Draw joints `drawJoint`

Whether to draw physical joints is enabled by default.

When turned on, links and binding positions at both ends of the joint are shown in the form of a connection or assistive graphic, as shown in figure 1-5, to see whether the joint is correctly connected to the target rigid body, and whether there is an abnormal stretching, shaking, or breakage during the process. This option is particularly useful when debugging the chain structure, vehicles, hammers, etc.

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-1-5.png) 

(figures 1-5)

<span id="183-绘制包围盒-drawaabb"></span>

#### 1.8.3 Draw siege boxes `drawAABB`

Whether to draw the axis of the physical object (AABB), by default, is closed.

When turned on, the encirclement box range used for the wide-phase scenario will be shown, as shown in graphs 1-6, to help analyse the area of the object's participation in the physical system. When performance problems, abnormally triggered collisions, or suspected collectision detection are too large, this option will support the cause of the location.

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-1-6.png) 

(Charts. 1-6)

<span id="184-绘制质心-drawcenterofmass"></span>

#### 1.8.4 Ploting `drawCenterOfMass`

Whether to draw the rigid body's physique position by default is closed.

When turned on, it will be shown on the rigid body, as shown in figure 1-7. This information is very useful for analysing the subject's resilience, rotation behaviour and stability, especially when the shape of the rigid body is asymmetric, the mass distribution is abnormal or the rotation results are not in line with expectations.

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-1-7.png) 

(Figures 1-7)

<span id="23d物理"></span>

## 2-D Physics

<span id="21-固定模拟步长fixedtimestep"></span>

### 2.1 Fixed simulation steps `fixedTimeStep`

**Fixed simulator length fixedTimeStep** Defines the physical world **Length of time for single physical simulation steps (Step)** (unit: seconds). Physical systems do not solve directly using the renderer frame `deltaTime`, but always carry on simulations with the fixed time snippet, thus reducing the impact of the fraame rate fluctuations on physical results.

In engine realization, each frame accumulates a true passage of time and press `fixedTimeStep` Cut into a few complete physical steps. When the frame rate is higher, physical steps may not be required in one frame; when the frame rate is lower, physical steps may be implemented in one frame to "catch up" the real time.`fixedTimeStep` The real decision is that**Time accuracy and updating frequency of physical simulations**。

`fixedTimeStep` The smaller the physical steps are carried out within the unit time, the more stable collisions, joints and stacks are usually, but... CPU Cost increases are also expected to occur; rather, the longer the pace, the lower the performance pressure, but more likely to arise from high-speed penetrating, weak joints or stacking instability.

It is generally recommended that the starting point be **1/60 seconds**.00], adjusted to the project ' s need for stability and performance.

<span id="22-单帧最大追帧步数maxsubsteps"></span>

### 2.2 Single frame maximum frame steps (maxSubSteps)

**Maximum single frame trail (maxSubSteps)** is used to limit it to **How many complete physical simulators are allowed to perform in individual rendering frames**. The primary effect of this parameter is to prevent the physical system from performing too many steps in a frame to catch up on time when the frame is seriously lost, leading to a peak of CPU that is too high to further exacerbate Carton.

When a frame `deltaTime` is larger, the physics system theoretically needs to perform more fixed steps to catch up with the real time; `maxSubSteps` a cap cut is made. If the ceiling is exceeded, the extra time will be delayed, as the physical world may experience a slight "slowness" during the frame breakup, but it will be effective to avoid the physical calculations dragging down the main thread.

The parameter is in essence **Protector valve between stability and performance**. The larger the value, the closer the physical result is to the true time when the frame is dropped, the higher the single frame load; the smaller the value, the more restrictive and volatile. The usual configuration range is **1～4**, and should be considered in conjunction with `fixedTimeStep`.

<span id="23-连续碰撞检测全局开关enableccd"></span>

### 2.3 Continuous collection switch`enableCCD`

**Continuous Collision Detection Global Switch `enableCCD`** The mechanism used to indicate whether the physical system is capable of continuous collosion detection (CCD, Continuous Collision Detection) is used to reduce the probability that high-speed, small-sized objects can penetrate under discrete conditions of dispersive community.

This parameter expresses **Global-level enabling intent or default policy** and the physical system will not be enabled to handle any CCD when the option is closed; when the option is opened, it means that the physical system will be allowed to use CCD, provided that the condition is met, but **It doesn't guarantee that all of the rigid body actually uses continuous continuity detection.**. Whether it is actually valid, it will also need to be determined jointly with the rigid body ' s own unision detection model, and CCD the relevant threshold parameters (e.g. movement threshold, sweep radius).

<span id="24-ccd-启动位移阈值ccdthreshold"></span>

### 2.4 CCD Start-up position shift threshold value (ccdThreshold)

**CCD Start-up shift threshold value (ccdThreshold)** For definition: The continuous continuous collosion detection logic is triggered only when the rigid body exceeds this threshold in **Offset within a single physical simulation step**. The purpose is to avoid all objects using higher costs CCD in any case.

The physical intuition of the parameter can be understood as:

One-step movement equals approximately `速度 × fixedTimeStep`. When the movement is close to or above the effective thickness of the object, there is a clear penetrating risk and it is necessary to activate CCD.

A reasonable setting should be consistent with the scenario scale, the size of the object, and the upper limit of the speed and `fixedTimeStep`. A very small threshold would cause a frequent trigger of CCD, increasing the costing; a very large threshold could lose its permeability.

<span id="25-ccd-扫掠球半径ccdsphereradius"></span>

### 2.5 CCD Scatter radius (ccdSphereRadius)

**CCD Scrubbing ball radius ccdSphereRadius** used to define the continuum of collectision detection **The sweep is nearing radius.**. In CCD calculations, the movement trajectory of an object within a physical step is usually approximated as a "ball of motion" that determines the conservativeness of the sweeper.

This parameter does not represent the true geometry of the object, but is an approximate value used to increase the reliability of the test. The radius is too small, the body is "fine" and leaks may still occur; the radius is too large to make the object physically "brought", which may cause an earlier collision or introduce unnecessary contact.

It is generally recommended that the setting be based on the object's **Minimum thickness or effective radius** and that a balance be struck between "permeability" and "physical conservativeness" through physical testing.

<span id="26-3d物理碰撞组定义"></span>

### 2.6 Definition of 3D physical collision group

3D Physical Collision Group Definition, like the definition of 2D Physical Collision Group as presented in sub-section 1.1, is visualized and semantic management **Physical Collision Cluster** and is an easy-to-use envelope for the Bit Mask mechanism.

The difference is that the name of the collision group defined here is used for the collision shape of the 3D physics component, as shown in Figure 2-1.

![](/zh/3.3/basics/ide-projectsettings-physicalsystem-2-1.png)

(Figure 2-1)