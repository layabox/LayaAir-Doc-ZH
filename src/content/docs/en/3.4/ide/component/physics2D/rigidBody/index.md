---
title: "rigid body  RigidBody"
description: "The 2D rigid body class in the Layair engine is Laya.RigidBody, inherited from the Collider base group ColliderBase."
slug: "ide/component/physics2d/rigidbody"
---

> Author : Charley

The 2D rigid body class in the Layair engine is `Laya.RigidBody`, inherited from the Collider base group `ColliderBase`.

<span id="一添加刚体组件"></span>

<span id="i-add-a-rich-body-component"></span>

## I. Add a rigid body component

<span id="11-什么是刚体"></span>

### 1.1 What is a rigid body

As we all know, all tangible substances in nature can be called objects.

**rigid body** is a scientific abstraction in mechanics to reflect the character of the object, and a mechanical expression model in an ideal state, **is an object whose shape and size are constant and the relative position of the internal points is constant, both in motion and after the forces have been activated.**

> This ideal model cannot exist in reality, and the object will, after it has been made, determine how much it will change or change depending on a combination of forces, materials, elasticity, plastics, etc. If the change in the object itself does not affect the entire process of movement, the results are still quite consistent with the reality if the object is treated as a rigid body to simplify the problem under study and ignore its size and shape.

<span id="12--如何添加刚体组件"></span>

<span id="12-how-to-add-a-rich-body-component"></span>

### 1.2 How to add a rigid body component

In LayaAirIDE, we can add a rigid body directly to 2D node. As shown in figure 1-1.

![Reflects the full process of adding a rigid body component](/zh/3.4/ide/physicseditor-physics2d-4-2.webp)

(Animation 1-1)

<span id="二刚体类型-type"></span>

## II. Rigid body type `type`

`RigidBody` rigid body type `type` Two types of support:

Dynamic donor body `dynamic`, athletics rigid body `kinematic`, default dynamic rigid body `dynamic`, as shown in figure 2-1.

![](/zh/3.4/ide/component-physics2d-rigidbody-2-1.png)

(Figure 2-1)

> **Note**: Static physical objects are recommended to be performed by an independent `StaticCollider` (static collator) component, rather than by the `RigidBody` settings `static` type. For details see the [Static Collider](/ide/component/physics2d/staticcollider/) document.

<span id="21-动态刚体dynamic"></span>

### 2.1 Dynamic `dynamic`

**Dynamic body** The most common type of rigid body is that of objects that are mobile and subject to external forces, such as roles, spheres, etc. Dynamic rigid body is of quality and inertia and moves and rotates according to external force and torque.

Dynamic rigid body features: **They'll exercise according to the power they've been given.**, **It's subject to gravity and can set speed.**

<span id="22-运动学刚体kinematic"></span>

### 2.2 Gymnasium `kinematic`

 Kinematic rigid bodies are between static and dynamic types. They are not affected by external forces, but can move by setting linear and angular velocities rather than being directly acted upon by external forces. Kinematic rigid bodies are usually used to control joints, platforms, etc.

The following are the characteristics of sports:**No movement according to the power.**，**Free from gravity, speed can be set.**The main difference with a static collaborator is that it is usually moved by setting speed (linear and angular speed).

<span id="23-刚体类型与静态碰撞器特点对比表格"></span>

### 2.3 Rigid body type comparison table with static collator characteristics

|                  | Static Collider `StaticCollider`  | Dynamic body `dynamic` | Sports. `kinematic` |
| ---------------- | ---------------------------- | ------------------- | ---------------------- |
| Is it influenced by external forces? | Stay still and not subject to external force.   | **Subject to external forces**    | Not affected by external forces         |
| Is it affected by gravity?   | Not affected by gravity.                 | **It's affected by gravity.**      | Not affected by gravity.           |
| Whether speed can be set   | Zero speed and **Cannot Set**     | Set speed          | Set speed             |

<span id="三重力"></span>

## III. Gravity

<span id="31-什么是重力"></span>

### 3.1 What is gravity?

Gravity is a fundamental force of nature, the mutual attraction between objects due to their mass. According to the law of universal gravitation, the gravitational force between two objects is directly proportional to their masses and inversely proportional to the square of the distance between them. Near the Earth's surface, the Earth's mass causes objects to experience a gravitational pull toward the Earth's center, giving them a downward acceleration, usually defined as 9.8 meters/second².

In physics engines, gravity is one of the key factors in simulating the gravitational effects experienced by objects in the real world. By simulating gravity, the physics engine can cause objects to be pulled, fall to the ground, or roll on an incline in accordance with natural laws in the simulation environment. The engine usually uses the object's mass and a predefined gravity acceleration value to calculate the gravitational force on the object. These calculations can be based on Newton's laws of classical mechanics by using discrete time steps to simulate the motion of an object.

The concept of gravity in the physics engine involves the calculation of forces, mathematical models of motion, and time stepping of simulations. By realistically simulating gravity, the physics engine provides a more realistic virtual environment, making it easier for developers to create games or other applications with natural physics.

<span id="32-全局的重力参数设置gravity"></span>

### 3.2 Gravity parameters set globally `gravity`

> The expression of gravity is: F = m ⋅ g (where F is the gravity of the object, m is the mass of the object, and g is the acceleration due to gravity.)

In Layaair3-IDE Project Settings, 2D Physics Group `重力加速度` is the global parameter setting for the entire 2D physical gravity, which supports the gravity setting in both directions of X and Y, by default with a gravity acceleration value of 9.8 m/s2 (m/s2) in the direct direction of the Y axis (vertically downwards), as shown in figure 3-1:

![](/zh/3.0/ide/physicseditor-physics2d-3-1.png)

(Figure 3-1)

In the same case, the greater the value of the acceleration of gravity, the faster the body that is affected by gravity will be located.

In addition to setting gravitational acceleration in Project Settings panel, a developer can also set it in a code with the following examples:

```js
// Mode I: Set global default gravity (before physical initialization)
Physics2DOption.gravity = new Vector2(0, 9.8);

// Mode two: Set the gravity of the physical world of the current scene
scene.getComponent(Laya.Physics2DWorldManager).setGravity(new Vector2(0, 9.8));
```

<span id="33-重力缩放系数-gravityscale"></span>

### 3.3 Gravity scale coefficient `gravityScale`

In addition to global gravity acceleration parameter settings, the gravitational scale coefficient of the rigid body is the parameter used to independently influence the effect of individual dynamics of the rigid body.

This value is multiplied by the gravity value, which is the current rigid body that is ultimately affected by gravity. This value can be positive or negative, and includes negative or negative decimals. Default value is 1, the normal global gravity, as shown in figure 3-2.

![](/zh/3.0/ide/physicseditor-physics2d-3-2.png)

(Figures 3-2)

If the value is 0, it means no gravity. A value greater than 1 indicates a multiplier of normal gravity, the greater the value. A number is a negative number, the smaller the value, the greater the gravity of the reverse direction.

![Here's a comparison of the parameters of the gravity effect: decimals, multiples, positive versus reverse gravity.](/zh/3.0/ide/physicseditor-physics2d-3-3.webp)

(Animation 3-3)

<span id="四角速度-angularvelocity"></span>

## IV. Angular velocity `angularVelocity`

Angular velocity, the self-rotation speed around the body ' s heart, is the physical amount of the angular movement over a unit time, and the standard international unit is radians per second.

LayaAir3.1 Started with a direct **Set as angle value** set at 90, which represents a radian value corresponding to 90 degrees per second, as shown in figure 4-1.

![](/zh/3.0/ide/physicseditor-physics2d-4-1.png)

(Figure 4-1)

When we set the angular velocity attribute to a positive value, it will rotate clockwise. When the angular velocity attribute is negative, it rotates counterclockwise. The greater the absolute value of the attribute value, the faster the rotation speed. The default value of the angular velocity attribute is 0, which means there will be no rotation. The effect is shown in Figure 4-2.

![Different effects representing different angles of positive and negative values](/zh/3.0/ide/physicseditor-physics2d-4-2.webp)

(Animation 4-2)

<span id="五角阻尼-angulardamping"></span>

## V. Corner blockers `angularDamping`

In reality, rotating objects usually slow down gradually due to external resistance.

Angular damping is a parameter used to simulate the gradual deceleration of a rigid body during rotation. It is used to represent the gradually declining attenuation characteristics caused by external effects or self-causes.

Specifically, the angular damping of a rigid body is the rotational damping coefficient relative to the angular velocity, which means that angular damping will cause the rotation speed of the rigid body to gradually decrease. By adjusting this value, you can control how much the rigid body decelerates during rotation. The default value is 0, which means no damping.

There is a comparison effect without corner damping, as shown in animation 5.

![Is there a countervailing effect?](/zh/3.0/ide/physicseditor-physics2d-5.webp)

(Moved figure 5)

<span id="六线性速度-linearvelocity"></span>

## VI. linear velocity `linearVelocity`

Linear velocity can also be called linear velocity, which refers to the speed of the rigid body along a straight path in motion, without regard to its rotation.

The property is expressed in two-dimensional vector, describing the linear velocity fractions of the rigid body along the X (hierarchical) and Y axis (vertical) respectively.

Also, the vector value is also a vector value and contains the size and direction.

> Starting with 3.1, the two fractions are in pixels/sec.

The actual size of the velocity of the line is calculated by ticking the contour (X square plus the root of Y square), the size of which is the slow motion of the object. For example, X 3, Y 4, the actual velocity of the line is 5 pixels/s. The formula is as shown in Figure 6-1.

![](/zh/3.0/ide/physicseditor-physics2d-6-1.png)

(Figure 6-1)

The direction of the velocity of the line represents the direction of the object along the straight line, and the direction of movement is understood in the codenate system, or, for example, in 3 and 4, the direction of the line of movement from coordinates point `0,0` to coordinates `3,4`.

default value as `0,0`, in the case of inactivity, indicates that no linear motion is carried out. The speed of the line is shown in figure 6-2.

![Line speed effects in different directions and at different speeds](/zh/3.0/ide/physicseditor-physics2d-6-3.webp)

(Animation 6-2)

<span id="七线性阻尼-lineardamping"></span>

## vii. Linear barriers `linearDamping`

Linear resistance is usually associated with the movement of the rigid body (RigidBody). In the course of the exercise, the rigid body may be associated with a resistance, in addition to external forces, that is known as linear resistance. Linear resistance is introduced to simulate the gradual slowdown and eventual cessation of the activity of the object as a result of the obstruction of the medium while moving in the fluid or air.

Developer can adjust the strength of the linear resistance of the rigid body by setting up a rigid body **Linear blockage.** property. The range ranges range from 0 to infinite. The default value is 0, indicating no resistance. The effect of the blockage is as shown in the motion map 7.

![Is there a countervailing effect?](/zh/3.0/ide/physicseditor-physics2d-7.webp)

(Animation 7)

> Normally, the bar is set between 0 and 1.

<span id="八子弹-bullet"></span>

## VIII. PUNCHS `bullet`

When objects move at very high speeds, traditional collision detection may not be able to accurately capture the occurrence of collisions, leading to problems such as tunneling. This is because between the two time steps of collision detection, the object may have moved a large distance and left the detection range. In this case, enabling the bullet attribute becomes very important.

As shown in animated picture 8, after enabling the bullet attribute, the physics engine uses a more accurate collision detection algorithm (continuous collision detection CCD), which can accurately detect collisions even when moving at high speed. However, the rigid body with elastic properties not turned on exhibits tunneling phenomenon when moving at high speed.

![Whether to enable the high-speed collision comparison of bullets](/zh/3.0/ide/physicseditor-physics2d-8.webp)

(Animation 8)

In addition to avoiding tunneling, bullet attributes can also be used to avoid errors that may occur when high-speed moving objects collide (such as rebound or rotation errors), and to avoid high-speed rigid bodies that may cause violent impacts to other dynamic rigid bodies in the physical world. This will affect the stability of the entire physical world and other issues.

However, it should be noted that checking Enable Bullet Properties will increase the computational burden of the physics engine. Because more accurate collision detection requires more computing resources. Therefore, it is recommended to only enable this property for rigid bodies that really need to move at high speeds to avoid unnecessary performance overhead.

<span id="九刚体休眠"></span>

## IX. Rigid body hibernation

When the physics engine performs motion simulation, there is a performance consumption. When the rigid body stops moving, we actually don't need to simulate it. If a rigid body is set to sleep state, the simulation of the rigid body will be skipped and it will not wake up until it is released by other rigid bodies (joints are destroyed or manually awakened), thus saving performance consumption.

<span id="91-允许休眠-allowsleep"></span>

### 9.1 Rest allowed `allowSleep`

As figure 9-1 shows, ticking `允许休眠`, if the rigid body has not been active for a long time or is exposed to external force, the physics engine puts it in a state of hibernation. Allowing the rigid body to hibernate reduces unnecessary calculations and improves performance.

![](/zh/3.0/ide/physicseditor-physics2d-9-1.png)

(Figure 9-1)

But resuming from hibernation to computing may also result in a lack of immediate response. Whether to enable hibernation depends on specific needs and performance tradeoffs. In most cases, enabling hibernation is usually a reasonable choice.

<span id="92-全局的刚体休眠功能开关"></span>

### 9.2 Global Rigid body hibernation switch

In addition to the dormant properties of the rigid body component, there is also a switch for the rigid body function globally (project settings panel), as shown in Figure 9-2.

![](/zh/3.0/ide/physicseditor-physics2d-9-2.png)

(Figures 9-2)

What needs to be noted is that there's only the global.**Rigid body hibernation switch**Yes**Check**Enabled,**A single rigid body can set whether to allow hibernation.**。

Otherwise, global **Get rid of the ticking.** is **That means that no one in the world can rest.**. Here it is suggested to keep global defaults open.

<span id="十允许旋转-allowrotation"></span>

## X. Allow rotation `allowRotation`

It's a rigid body.`Allow Rotation` It is a natural rotation in accordance with the physical rules when force or shock is at the point of impact. This rotation can provide a more realistic physical interaction, such as a natural roll-over when a vehicle crashes or an object falls. As shown in moving figure 10-1.

![Set the movement chart that allows the object to fall and roll after rotation](/zh/3.0/ide/physicseditor-physics2d-10-1.webp)

(Animation 10-1)

If the default checkout of `允许旋转` is removed, the rigid body is forced to remain non-rotating throughout the physical simulation process, regardless of its mechanics. This setting is also useful in some game designs. For example, in some settings where it is necessary to move or maintain a special posture just along certain axes, the disablement of the rotation can simplify the physical response and make the game experience more direct and manageable. As shown in the moving diagram 10-2, however, it is important to note that this unnatural physical limitation may make the impact less real.

![Remove the receptor effect that allows rotation ticking, same as the above example, and contrast the effect](/zh/3.0/ide/physicseditor-physics2d-10-2.webp)

(Model figure 10-2)

In addition, when performance requirements are high, closing unnecessary object rotations may also contribute to increasing the efficiency of physical simulations, especially when dealing with large numbers of objects.

<span id="十一质量相关属性colliderbase"></span>

## XI. Quality-related (Property) ColliderBase）

`ColliderBase` Quality-related information is provided in the base category,`RigidBody` and `StaticCollider` Both inherited these properties.

<span id="111-自动计算质量-useautomass"></span>

### 11.1 Auto-calculation quality `useAutoMass`

When ticked, the mass of the rigid body is automatically calculated according to the density and area of the collision shape (shapes). Default to start the calculation automatically.

When auto-calculating mass closes, the following property can be set manually:

<span id="112-质量-mass"></span>

### 11.2 Quality `mass`

The mass of the rigid body is only effective when **No auto-calculation mass used**. The higher the mass, the less the strength of the same strength.

<span id="113-质心-centerofmass"></span>

### 11.3 Quality `centerOfMass`

The center of mass of the rigid body. This property is effective only when automatic mass calculation is disabled. It is the center of the rigid body’s mass distribution, expressed as an offset from the node’s (0,0) position. Changing the center of mass affects the rigid body’s rotational behavior.

<span id="114-转动惯量-inertia"></span>

### 11.4 Rotation Inertity `inertia`

Rigid body resistance to angular (rotation) speed changes. It only works when **No auto-calculation mass used**. The greater the rotation, the harder it is to rotate.

