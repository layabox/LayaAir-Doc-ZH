---
title: "3D RigidBody"
description: "In the LayaAir3 engine, 3D rigid body class is Rigidbody3D, inherited from PhysicsColliderComponent. This document describes the generic property, rigid body, and the method of application of force."
slug: "ide/component/physics3d/rigidbody3d"
---

> Author : Charley

In the LayaAir3 engine, 3D rigid body class is **Rigidbody3D**, inherited from PhysicsColliderComponent. This document describes the generic property, rigid body, and the method of application of force.

<span id="1碰撞器基类属性"></span>

## 1\. Collider Base Class Properties

<span id="11-碰撞形状-collidershape"></span>

<span id="11-collision-shape"></span>


### 1.1 Collision shape colliderShape

**Collision shape** is a geometry used to describe how a collision is detected and responded to when an object is in collision with another object. It defines the physical boundary of the object, i.e. the shape of the object, so that physics engine can accurately determine whether there is contact between objects and calculate the response to the collision on that basis.

The LayaAir engine supports several collision shapes, including Box, Sphere, Capsule, Cylinder, Cone, and Mesh, each suitable for different types of objects, as shown in Figure 1-1:

![](/zh/3.3/ide/component-physics3d-1-1.png) 

(Figures 1-1)

The choice of collision shape not only affects the accuracy of physical collision calculations but also directly impacts the performance of the game or physical simulation.

For dynamic objects, simpler collision shapes are usually chosen to improve efficiency, while for static objects, more complex collision shapes can be used to ensure higher accuracy. Choosing the right collision shape is a crucial step in 3D physical simulation, as it allows you to optimize system performance while ensuring the realism of physical effects.

<span id="111-盒子碰撞形状"></span>

#### 1.1.1 Box Collision Shape

A box collision shape is a rectangular prism or cube, as shown in Figure 1-2. It is suitable for simple, box-shaped objects like crates, building walls, and can be used for most regular-shaped objects.

![](/zh/3.0/ide/physicseditor-physics3d-2-6.png) 

(Figures 1-2)

We can set the position and size of the collision shape of the box by deflecting the localoffffffest and size as shown in figure 1-3.

![](/zh/3.3/ide/component-physics3d-1-3.png) 

(Figures 1-3)

<span id="112-球体碰撞形状"></span>

#### 1.1.2 Sphere Collision Shape

The sphere collision shape is the simplest collision shape, using a sphere to represent the object's collision boundary, as shown in Figure 1-4. The physics engine checks the distance between spheres to determine if a collision has occurred.

Because its calculations are simple, it is more performant. The sphere collision shape is suitable for objects that are small and have a spherical shape, such as bullets, balls, and other simple objects.

![](/zh/3.0/ide/physicseditor-physics3d-2-8.png) 

(Figures 1-4)

We can set the position and size of a sphere impact shape by deflecting the localofffffest and the radius Radius, as shown in figures 1-5.

![](/zh/3.3/ide/component-physics3d-1-5.png) 

<span id="113-胶囊碰撞形状"></span>

#### 1.1.3 Capsule impact shapes

The capsule collision shape consists of a cylinder and two hemispheric endpoints, similar to a capsule shape. As shown in figures 1-6, it is usually used to simulate objects with a higher vertical direction but a less wide width, and the common application is the person role controller. In addition, the capsule shape also applies to other cylinder-shaped objects, such as the stylized or similar shapes of mechanical components.

![](/zh/3.0/ide/physicseditor-physics3d-2-10.png) 

(Figures 1-6)

We can set the position of the capsule collision shape, the capsule's thickness, the capsule length, the capsule's direction, as shown in figure 1-7 by deflecting the local radius, the radius radius, the length of lingth, or the orientation of the capsule.

![](/zh/3.3/ide/component-physics3d-1-7.png) 

(Figures 1-7)

<span id="114-圆柱体碰撞形状"></span>

#### 1.1.4 Cylinder Collision Shape

A cylinder collision shape is used to represent the collision boundary of a cylindrical object, typically for objects with a symmetrical shape. It is suitable for simulating tall, regular-shaped objects like pipes or columns, as shown in Figure 1-8. The cylinder shape is also often used for rotating objects, such as gears or rollers. Due to its simple geometric structure, calculations are relatively efficient.

![](/zh/3.0/ide/physicseditor-physics3d-2-12.png) 

(Figures 1-8)

We can set the position of the cylindrical collision shape, the thickness of the cylinder, the shortness of the cylinder, the direction of the capsule, as shown in figure 1-9, by deflection of the localoft, Radius, height and direction.

![](/zh/3.3/ide/component-physics3d-1-9.png) 

(Figures 1-9)

<span id="115-圆锥体碰撞形状"></span>

<span id="113-capsule-collision-shape"></span>


#### 1.1.5 Cone Collision Shape

The cone collision shape is used to represent the collision boundary of a cone-shaped object. It has a circular base and a vertex, making it suitable for objects shaped like cones, as shown in Figure 1-10. The cone shape is often used to simulate objects with a conical structure, such as cone-shaped rocks, conical mechanical parts, spikes, and missiles, ensuring a natural physical reaction during collisions.

![](/zh/3.0/ide/physicseditor-physics3d-2-14.png) 

(Figures 1-10)

We can set the position of a conical collision shape, the size of the cone base, the cone's height, and the cone's direction, as shown in figure 1-11, by deflection of the localofus, the radius Radius, the height of the height and the direction of the objectation.

![](/zh/3.3/ide/component-physics3d-1-11.png) 

(Figures 1-11)

<span id="116-网格碰撞形状"></span>

#### 1.1.6 Mesh Collision Shape

The mesh collision shape uses the object's 3D model (mesh) as its collision boundary, as shown in Figure 1-12, allowing it to precisely match the object's shape. It is suitable for complex or irregular-shaped objects and provides very high collision accuracy. Due to the high computational cost of mesh colliders, they are typically only used for static objects (static colliders) and are not suitable for dynamic objects (3D rigid bodies). If you must use one on a dynamic object, the LayaAir engine will force it to use a convex hull for performance optimization.

![](/zh/3.3/ide/component-physics3d-1-12.png) 

(Figures 1-12)

We can set the position of the mesh collision shape, the mesh resources, whether the engine automatically handles the convex polygon (optimal performance), as shown in figure 1-13, by deflecting the localoffffest, mesh mesh mesh mesh, convex.

![](/zh/3.3/ide/component-physics3d-1-13.png) 

(Figures 1-13)

<span id="117-组合碰撞形状"></span>

#### 1.1.7 Compound Collision Shape

A compound collision shape combines multiple sub-collision shapes into a single collider using local offsets relative to the parent node. Its essence is to create a "compound body" made up of multiple shapes at the physics engine's core, which is then treated as one rigid body.

In IDE, when we add a combination of collision shapes, there's only one set, a pattern combination (shapes), which adds sub-shaped shapes by clicking on the `+` button, as shown in figures 1-14.

![](/zh/3.3/ide/component-physics3d-1-14-2.png) 

(Figures 1-14)

> It is important to note that when sub-shaped shapes are added, a combined collision shape cannot be used again.

<span id="118-碰撞形状编辑工具"></span>

#### 1.1.8 Collision Shape Editing Tool

Starting with LayaAir 3.2.4, in addition to property adjustments, a visual editing tool for collision shapes is provided, making it more intuitive for developers to edit collision shapes (except for mesh collision shapes).

The operation is simple: just click "Show Collision Shape Editing Tool" at the top of the collision shape. Once in editing mode, you will see several white cubes, which are the editing points, as shown in Figure 1-15.

![](/zh/3.3/ide/component-physics3d-1-15.png) 

(Figures 1-15)

By dragging these editing points, you can easily change the shape's appearance.

<span id="12-所属碰撞组-collisiongroup"></span>

<span id="12-collision-group"></span>

### 1.2 Collision Group (`collisionGroup`)

When you have complex collision requirements, for example, wanting to collide with some objects but not others, you need to use grouping and specify which collision groups can collide with each other.

The impact group is used to specify which collision group the current collator belongs to. In IDE, you can click `Edit Groups` Editor Group jumps to `Project Settings` It's...`Physics System` column, add the name of the collision group and the group. As shown in figures 1-15.

![](/zh/3.3/ide/component-physics3d-2-1-2.png)

(Figures 1-15)

It's important to note that the name of the collision group is for easy identification in the IDE, but the engine's API uses values that are powers of 2.

For example, in figure 2-1, Default is 2 **0 times.**, i.e. 1, while the npc group added itself is 2 **2 Thing.**, the actual value is 4, by which the actual impact group of group ID 3 is 8.

Therefore, if you set collision groups in the code instead of the IDE, the value for the engine's API must be a power of 2.

The sample code is as follows:

```typescript
//Use the code to specify which collision group the xxx collator belongs to.
xxx.collisionGroup = 1 << 3  ;// 3 times (8) with a value of 2, a simple understanding of group ID 3 would make it easier to harmonize with the concept in IDE
```

<span id="13-可碰撞组-cancollidewith"></span>

<span id="13-can-collide-with"></span>

### 1.3 Can Collide With (`canCollideWith`)

Values in IDE may be set to **Colliable Group** by multiple choice of group names, as shown in figures 1-16, to specify which clusters of impactors may be collided.

![](/zh/3.3/ide/component-physics3d-3-1-2.png) 

(Figures 1-16)

Except for the designation of a custom collision group, the top of `Nothing` indicates that there is no collision with any of the subgroups, whereas `Everything` indicates that there can be a collision with any of the subgroups.

If developers need to pass values through code, they can also use bitwise operations, as shown in the following example:

```typescript
//The xxx collator is designated to collide with a group of collisions.
xxx.canCollideWith = 1 << 2;  //Collision only with cluster ID 2 (value 4)

//The xxx collator is specified to collide with multiple collision groups.
xxx.canCollideWith = (1 << 1) | (1 << 2) | (1 << 5); //Only collisions with cluster IDs 1, 2 and 5

//Specify the xxx collator, which groups you cannot collide with, which groups you can collide with.
xxx.canCollideWith = -1 ^ (1 << 3) ^ (1 << 6)  //不与分组3、6进行碰撞，除3与6组之外都可以发生碰撞)
```

<span id="14-恢复系数-restitution"></span>

### 1.4 Restitution

Restitution describes the elasticity of an object during a collision. A higher restitution value means a stronger bounce and less energy loss after a collision. A lower value means less bounce and more energy loss. In animated Figure 1-17, the restitution values for the falling boxes (3D rigid bodies) from left to right are 0, 0.5, and 1, respectively. The floor (static collider) has a restitution of 0.5.

![](/zh/3.3/ide/component-physics3d-4-1.webp) 

(Animated Figure 1-17)

> Note that the effect of the recovery factor is related to both sides of the collision, e.g., the one-party recovery factor for the collision is zero, so that there is no rebounding effect regardless of the other-party recovery factor is zero.

<span id="15-摩擦力-friction"></span>

### 1.5 Friction

Friction is a force that resists relative motion or the tendency of relative motion between two objects in contact.

Friction is an important parameter used to simulate the resistance between objects in contact, affecting how easily an object slides on a surface. A higher value means greater friction, making it harder for the object to slide.

We set the friction of the boxes (3D rigid bodies) from left to right to 0.1, 0.3, 0.5, and 1. The friction of the ramp (static collider) is set to 0, and the floor (static collider) is set to 0.5. The effect is shown in animated Figure 1-18.

![](/zh/3.3/ide/component-physics3d-5-1.gif) 

(Moved figures 1-18)

When we set the friction force on the slope (static collator) at 0.8, the other frictions remain unchanged, with effects as shown in moving figures 1-19,

![](/zh/3.3/ide/component-physics3d-5-2.gif) 

(Moved figures 1-19)

<span id="16-滚动摩擦力-rollingfriction"></span>

<span id="16-rolling-friction"></span>


### 1.6 Rolling friction rollingFriction

Rolling friction is the ability of an object to prevent the object from rolling when it rolls over the surface of another object and between the object and the surface of contact. When friction is too high, it even affects the rolling.

We set the rolling friction of the sphere (3D rigid body) at zero, 0.2, 0.3 from left to right. The rolling friction of the slope (static collator) is zero.

![](/zh/3.3/ide/component-physics3d-6-1.gif) 

(Animated Figure 1-20)

We keep the rolling friction of the spheres the same but set the ramp's (static collider) rolling friction to 0.1. The effect is shown in animated Figure 1-21. Only the leftmost sphere continues to roll, while the rightmost one slides slowly and is almost stationary.

 ![](/zh/3.3/ide/component-physics3d-6-2.gif)

(Moved figure 1-21)

<span id="17-动态摩擦力-dynamicfriction"></span>

### 1.7 Dynamic friction dynamicFriction

Dynamic friction is the friction that two objects generate during relative motion. Unlike static friction, dynamic friction acts on an object already in motion. The greater the value, the more difficult it is for an object in motion to continue to slide.

<span id="18-静态摩擦力-staticfriction"></span>

### 1.8 Static friction staticFriction

Static friction is the friction between two static objects which is used to prevent the object from moving from its stationary state. The greater the value, the more difficult it is for the object to begin to slide.

<span id="19-摩擦力组合模式-frictioncombine"></span>

### 1.9 Fragmentation grouping mode frictionCombine

The friction combination mode is used to define how the friction between two colliders is combined. When two objects are exposed, the final friction factor is determined and the method of the combination is determined by the application.

<span id="110-弹力组合模式-restitutioncombine"></span>

### 1.10 Stretch grouping mode restitutionCombine

The ballistic combination mode is used to define how the restoration coefficient between two colliders is combined. Similar to the friction combination mode, the matrix determines the method of calculating the combined force of both collision sides.

<span id="111-ccd连续碰撞检测阈值-physicssettingsccdthreshold"></span>

### 1.11 CCD consecutive threshold for reporting detection PhysicsSettings.ccdThreshold

> Notice:CCD (continuing collidion detection) is not a compliance device on the collator, but a global physical setting. `PhysicsSettings` , the configuration is required to pass `PhysicsSettings.enableCCD` Open (default is) `false` It's in effect for the entire physical world.

The speed threshold used to maintain continuous movement (CCD). When an object moves at a speed exceeding that value, the physics engine activates a continuous movement detection to prevent a rapidly moving object (e.g. a bullet) from piercing another object.

<span id="112-ccd扫描球半径-physicssettingsccdsphereradius"></span>

### 1.12 CCD Scanning Ball Radius PhysicsSettings.ccdSphereRadius

Also global physical setup `PhysicsSettings`. Scanning radius for continuous collection detection (CCD), which defines the size of the sphere to be used for the CCD test, in conjunction with `PhysicsSettings.ccdThreshold`, to achieve an accurate continuous continuous measurement.

<span id="23d刚体属性"></span>

<span id="2-3d-rigidbody-properties"></span>


## 2、3D rigid body  property

<span id="21-触发器-trigger"></span>

<span id="21-trigger"></span>


### 2.1  trigger  trigger

In 3D rigid body, after ticking Trigger, you do not engage in collision interactions in physical simulations, i.e. do not create collision forces, or affect the trajectory of the rigid body. As shown in moving diagrams 2-1 right side. The drop box ignores the ground (static crasher) and penetrates it directly.

![](/zh/3.0/ide/physicseditor-physics3d-2-1.gif)  

(Animation 2-1)

The main purpose of a trigger is to detect if another rigid body enters, stays in, or leaves its defined area. When these conditions are met, it triggers a pre-defined event or logic, enabling a wide range of game or simulation effects. 

<span id="22-运动学刚体-iskinematic"></span>

<span id="22-kinematic-rigidbody"></span>

### 2.2 Kinematic RigidBody (`isKinematic`)

A kinematic rigid body is a type of rigid body that is not affected by physical forces. Its motion is controlled by the program, for example, by modifying its 3D transform properties rather than being driven by the physics engine's force calculations.

Unlike a normal rigid body, a kinematic rigid body is not affected by physical factors like gravity or friction, allowing for precise control over its position and rotation.

Furthermore, kinematic rigid bodies can significantly improve performance because the physics engine does not need to calculate every movement for them. This is especially important for scenes with many objects, as it can reduce the burden on the physics engine.

Kinematic rigid bodies are often used in conjunction with triggers, as they only detect collision events but are not affected by forces. This makes them suitable for scenarios that require interaction with other objects but do not need physical collision feedback.

Based on the properties of sports rigid body, when you tick sports rigid body, the power-related process is automatically hidden, as shown in figure 2-2.

![](/zh/3.3/ide/component-physics3d-rigidbody3d-8-1.png) 

(Figures 2-2)

<span id="23-重力-gravity"></span>

### 2.3 Gravity

Gravity refers to a constant acceleration applied by the physics engine to a rigid body, typically simulating real-world gravitational pull.

Gravity affects a rigid body's motion, causing it to continuously accelerate in a certain direction (usually downwards, i.e., in the negative Y-axis direction), thereby simulating a realistic free-fall effect.

The default gravity value **(0, -10, 0)** indicates that the object falls down at an acceleration of 10 m/s2.

For dynamic rigid bodies with the same mass, a greater gravity value results in a greater acceleration of fall. The comparison is shown in animated Figure 2-3.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-1.webp" alt="img" style="zoom:33%;" />  

(Animation 2-3)

<span id="24-质量-mass"></span>

### 2.4 Mass

Mass is a physical quantity that measures the amount of matter in an object. In a 3D rigid body's digital simulation environment, mass can be understood as a quantitative description of the rigid body's "inertia."

It is a scalar value, has no direction, and represents a physical characteristic of the rigid body. Different rigid bodies can have different mass values to simulate the weight differences of real-world objects.

In physics engine the mass is usually used to calculate the object **Sports equations**, in accordance with the Second Law of Newton: `F=m*a`.

Of these, **F** is the combined effect on the rigid body,**m** is the mass of the rigid body, **a** is the acceleration generated by the rigid body. Thus, if a rigid body is of greater quality and is subject to the same force, the acceleration is smaller; conversely, the smaller quality of the rigid body is more likely to be pushed.

As shown in animated Figure 2-4, the box on the left has a significantly greater mass than the box on the right.

 <img src="/zh/3.0/ide/physicseditor-physics3d-1.webp" alt="img" style="zoom: 33%;" />  

(Animation 2-4)

<span id="25-线速度-linearvelocity"></span>

<span id="25-linear-velocity"></span>

### 2.5 Linear Velocity (`linearVelocity`)

Linear velocity is a physical property that describes a rigid body's straight-line motion in a certain direction. It is represented by a three-dimensional vector (x, y, z), with each component corresponding to the rigid body's velocity along the X, Y, and Z axes. This value has both magnitude and direction.

Animated Figure 2-5 shows the comparison when the gravity is 0, between not setting a linear velocity and setting a linear velocity value on the y-axis.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-5.gif" alt="img" style="zoom:33%;" />  

(Animation 2-5)

<span id="26-线速度阻尼-lineardamping"></span>

<span id="26-linear-damping"></span>

### 2.6 Linear Damping (`linearDamping`)

If no external force is applied, linear velocity would remain constant, causing the rigid body to move indefinitely.

Line speed is used to simulate effects such as **Air resistance** or **Sticky drag.**, which reduces the speed of the wire of the rigid body over time, so that the rigid body does not move indefinitely without external force.

Motion 2-6. Same thing.`重力为0` and `y轴线速度为-1`, left side-line is 0.9, right side-line is 0.9, and the speed of the box-line is 1.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-6.gif" alt="img" style="zoom:33%;" />  

(Animation 2-6)

<span id="27-角速度-angularvelocity"></span>

<span id="27-angular-velocity"></span>

### 2.7 Angular Velocity (`angularVelocity`)

Angular velocity is the physical rate that describes the rigid body that rotates around a axis, expressed by a three-dimensional vector (Vector 3), corresponding to the rotation rate fractions of the rigid body that rotate around X, Y, and Z axes, which are both large and directed.**radians/secs**。

Simply put, angular velocity measures how fast and in what direction a 3D rigid body rotates around a specific axis. It reflects the change in the angle of rotation per unit of time.

Imagine a spinning top: the higher the angular velocity, the greater the angle it rotates in the same amount of time, meaning it spins faster. Conversely, a smaller angular velocity means it spins slower.

Animated Figure 2-7 shows the comparison when the x-axis angular velocity is set to 3.14 and 31.4, respectively.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-2.webp" alt="1-2" style="zoom:33%;" />  

(Animation 2-7)

<span id="28-角速度阻尼-angulardamping"></span>

<span id="28-angular-damping"></span>

### 2.8 Angular Damping (`angularDamping`)

Angular damping is a physical property used to simulate the factors that resist a rigid body's rotation. Just as objects in the real world are affected by air resistance and friction, which prevent them from rotating forever, angular damping is the parameter used to quantify this resistance in 3D physics simulations.

Animated Figure 2-8 shows the comparison between the left side with an angular damping of 1 and the right side with an angular damping of 0.9, both under the same angular velocity of 31.4.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-3.webp" alt="img" style="zoom:33%;" />  

(Animation 2-8)

<span id="29-线性自由度-linearfactor"></span>

<span id="29-linear-factor"></span>

### 2.9 Linear Factor (`linearFactor`)

**Linear Freedom** means **Rigid body transfer capacity in three axes: X, Y and Z.**, i.e., whether or not it is possible to move freely in a given direction. For example, if you push boxes on a plane, X, Z, you can drive and y, you know, is locked in a straight direction.

**Control mode, by 0 or 1 of a axis, whether or not to be locked:**

- **Freedom (1)** → Allows the rigid body to move in that direction.
- **Lock (0)** → Rigid body is locked in that direction and cannot be moved.

The setting in Figure 2-9 indicates that the rigid body can move freely in the X and Z directions, while the Y-axis direction is locked and it cannot move.

![](/zh/3.3/ide/component-physics3d-rigidbody3d-2-9.png) 

(Figures 2-9)

> It is important to note that freedom limits are based on the axial movement of physical force. For example, the speed of the line is not limited by linear freedom.

<span id="210-角度自由度-angularfactor"></span>

<span id="210-angular-factor"></span>

### 2.10 Angular Factor (`angularFactor`)

**Angle Freeness** means **Rigid body rotation capability at X, Y and Z axes**, i.e., whether you can rotate in a certain direction. For example, a chain door allows only rotations around the Y axis, and rotations of the X, Z axis are locked.

**Means of control:**

- **Freedom (1)** → Allowed the rigid body to rotate around that axis.
- **Lock (0)** → The rotation of the axis is locked, and the rigid body cannot rotate around the axis.

The setting in Figure 2-10 indicates that rotation is free around the Y-axis, while rotation around the X and Z axes is locked.

![](/zh/3.3/ide/component-physics3d-rigidbody3d-2-10.png) 

(Figure 2-10)

> It is important to note that freedom limits are based on the axial movement of physical force. For example, angular velocity is not limited by an angle freeness.

<span id="211-碰撞检测模式-collisiondetectionmode"></span>

### 2.11 Collision detaction mode collisionDetectionMode

The collision detection mode is used to set the taxión detection mode for the rigid body. The default dissociation detection is sufficient for most scenarios, but penetrating may occur when the object moves very fast. This can be changed to a continuous collision detection mode to improve detection accuracy.

<span id="212-允许休眠-allowsleep"></span>

### 2.12 Allowed hibernation allowSleep

Allows hibernation to be used to set whether the rigid body can enter a hibernation state. When the rigid body is at a speed below the hibernation threshold, physics engine marks it as a hibernation state to save the computational resources. The hibernation rigid body does not participate in physical simulation until it is awakened by outside force.

<span id="213-休眠阈值-sleepthreshold"></span>

### 2.13 Pause threshold sleepThreshold

Rigid body sleeps at a line speed threshold. When the line speed of the Rigid body is below that threshold, rigid body may be dormant. The greater the value, the easier the rigid body is to sleep.

<span id="214-休眠角速度阈值-sleepangularthreshold"></span>

### 2.14 Threshold for hibernation angular velocity sleepAngularThreshold

Rigid body sleep threshold. When the angle speed of the Rigid body is below that threshold, the line speed threshold determines whether the Rigid body can be dormant.

<span id="215-是否正在休眠-issleeping"></span>

### 2.15 Whether or not to be dormant isSleeping

This program is used to obtain whether the rigid body is currently in hibernation. This is a read-only version, returning the boolean value.

<span id="216-唤醒刚体-wakeup"></span>

<span id="216-awakening-of-the-rich-body-wakeup-"></span>

### 2.16 Awakening of the rigid body wakeUp ()

This method is used to manually awaken a dormant rigid body to re-engage in physical simulations.

Code example:
```typescript
//Wake up, Rigid body
rigidbody3D.wakeUp();
```

<span id="3力的应用方法"></span>

## 3. Methods of application of force

In the code, the physically driven motor effects can be achieved by the application of force and impulse to the rigid body by the following means.

<span id="31-施加力-applyforce"></span>

### 3.1 Force applyForce ()

To use a continuous force on the rigid body. The force will accelerate according to the quality of the rigid body, and the force will continue to exert force to maintain the acceleration effect. It will specify the direction and size of the force, as well as the point at which the force will be applied (local caordinates offset).

Examples of code settings are as follows:

```typescript
//Put a force up on the rigid body.
rigidbody3D.applyForce(new Laya.Vector3(0, 10, 0));

//Force on the specified location of the rigid body (local caordinates offset)
rigidbody3D.applyForce(new Laya.Vector3(0, 10, 0), new Laya.Vector3(1, 0, 0));
```

<span id="32-施加冲量-applyimpulse"></span>

### 3.2 Imposition of impulses applyImpulse ()

To apply a instant impulse to a rigid body. Unlike a continuous force, the impulse immediately changes the speed of a rigid body. It applies to simulating the impact of an explosion, ejection, etc.

Examples of code settings are as follows:

```typescript
//Put a forward thrust on the rigid body.
rigidbody3D.applyImpulse(new Laya.Vector3(0, 0, 5));

//Apply an impulse to a given position of the rigid body
rigidbody3D.applyImpulse(new Laya.Vector3(0, 0, 5), new Laya.Vector3(1, 0, 0));
```

<span id="33-施加扭转力-applytorque"></span>

### 3.3 Impose a reversal applyTorque ()

To apply a reversal to a rigid body to make it rotate.

Examples of code settings are as follows:

```typescript
//Apply a reversal around the Y-axis to the rigid body.
rigidbody3D.applyTorque(new Laya.Vector3(0, 10, 0));
```

<span id="34-施加扭转冲量-applytorqueimpulse"></span>

### 3.4 Impose a reversal charge applyTorqueImpulse ()

To apply an instant reversal of the impulse to a rigid body, immediately changing the angle speed of a rigid body.

Examples of code settings are as follows:

```typescript
//Apply a reversal impulse around the y-axis to the rigid body
rigidbody3D.applyTorqueImpulse(new Laya.Vector3(0, 5, 0));
```

<span id="4关联文档"></span>

## 4. Associated documents

<span id="3d物理系统"></span>

### [3D Physics System](/ide/physicseditor/physics3d/)