---
title: "2D Physics System"
slug: "ide/physicseditor/physics2d"
---

<span id="layaair3-ide可视化2d物理编辑详解"></span>

<span id="detailed-explanation-of-layaair3-ide-visual-2d-physical-editing"></span>


<span id="starlight__on-this-page"></span>
<span id="1-a-must-read-for-novices"></span>
<span id="enable-constraints-enablelimit-lower-limit-angle-lowerangle-upper-limit-angle-upperangle"></span>
<span id="axial-direction-axis-open-motor-enablemotor-motor-speed-motorspeed-maximum-motor-force-maxmotorforce"></span>
<span id="enable-constraints-enablelimit-lower-translation-limit-lowertranslation-upper-translation-limit-uppertranslation"></span>
<span id="step-one"></span>
<span id="step-2"></span>
<span id="step-n"></span>
<span id="layaair2121-new-attributes"></span>
<span id="show-results"></span>
<span id="3-life-cycle-of-physical-collision"></span>

## LayaAir3 - IDE visualizing 2D physical editing details

> Author: Charley. Version >= LayaAir 3.2
>

<span id="一新手必读"></span>

## I. Beginner must read

<span id="11--前言"></span>

<span id="11-preface"></span>


### 1.1 Foreword

This article deals with all the contents of the 2D Physico-IDE visualizing editing, i.e., physical configuration and effect can be achieved by visualization without the need to write a line of code.

If you are a beginner who has just touched physics engine, this will inevitably involve some basic concepts of physics, and the document will be as brief as possible, so that you can understand the effects and effects.

However, this section focuses on the role and use of engine physics, which may not be described in too much detail for the sake of document consistency.

At this point, if a fundamental concept is not understood or is intended to be further understood, the basic knowledge associated with the training needs to be searched for on its own, depending on the keyword.

<span id="12---物理引擎长度转换需知必读"></span>

<span id="12-what-you-need-to-know-about-the-length-of-the-physics-engine-required-reading"></span>


### 1.2 physics engine length conversion information (readable)

> The LayaAir3 engine is built to support version Box2D physics engine 2.4.1. All parts of this document are based on that version of physics engine.
>

In Box2D physics engine, the unit of length is an abstract concept, and the unit of physics engine is concerned only with relative length and proportionality, not with specific physical units.

However, in the conventional case, the unit system is based on the actual rice, kg, s (MKS).

For example, the default gravitational acceleration value of 9.8 corresponds to 9.8 m/ s2 (m/ s2) in the real world.

The physical density is divided by mass, and if the MKS unit system is used, the density is in kg/m2.

Since pixels are used as length units in games, rice as length units is not intuitive for games developer.

Therefore, for visual expression, the Layaair3 engine IDE by default converts the 1 length units of the physics engine to 50 Rendering Pixels, in addition to the acceleration of gravity.

Moreover, the length conversion ratio is open in Project Settings, and the developer can adjust autonomously to the actual needs of the project, as shown in figure 1:

![](/zh/3.0/ide/physicseditor-physics2d-1.png)

(Figure 1)

> This is different from the original version of Box2D physics engine and Layaair3.1, and the old users who used the old version of the engine should pay attention.

<span id="二刚体-rigidbody"></span>

<span id="bind-rigid-body"></span>

## 2. RigidBody

<span id="21-添加刚体组件"></span>

### 2.1 Add rigid body component

<span id="211-什么是刚体"></span>

#### 2.1.1 What is a rigid body

As we all know, all tangible substances in nature can be called objects.

**rigid body** is a scientific abstraction in mechanics to reflect the character of the object, and a mechanical expression model in an ideal state, **is an object whose shape and size are constant and the relative position of the internal points is constant, both in motion and after the forces have been activated.**

> This ideal model cannot exist in reality, and the object will, after it has been made, determine how much it will change or change depending on a combination of forces, materials, elasticity, plastics, etc. If the change in the object itself does not affect the entire process of movement, the results are still quite consistent with the reality if the object is treated as a rigid body to simplify the problem under study and ignore its size and shape.
>

The 2D rigid body class in the Layair engine is `Laya.RigidBody`, inherits the base class that created the component.

<span id="212--如何添加刚体组件"></span>

#### 2.1.2 How to add rigid body components

In LayaAirIDE, we can directly add rigid body components to 2D nodes. As shown in animation 2-1.

![Reflects the full process of adding a rigid body component](/zh/3.0/ide/physicseditor-physics2d-2-1.webp)

(Animation 2-1)

> When actually used, it's less frequent to add a separate rigid body, because when adding a collider and joint, it automatically adds a rigid body.

<span id="22-刚体类型-type"></span>

### 2.2 Rigid body type `type`

Rigid body type for Box2D physics engine `type` Divisions:

Static rigid body `static`, dynamic rigid body `dynamic`, kinid body `kinematic`, defaulted dynamic rigid body `dynamic`, as shown in figure 2-2.

![](/zh/3.0/ide/physicseditor-physics2d-2-2.png)

(Figures 2-2)

<span id="221-静态刚体static"></span>

<span id="221-static-rigid-body-static"></span>


#### 2.2.1 Rigid body `static`

**Static** is usually used to indicate non-movable objects, such as the ground, walls, etc.. The quality and inertia of the static rigid body is infinite, so that they are not subject to external forces or exert force on the rest of the rigid body.

Static rigid body is characterized by: **Still still.**, no force of any kind can move, **Not affected by gravity.**, **Speed is zero and cannot be set**.

<span id="222-动态刚体dynamic"></span>

<span id="222-dynamic-rigid-body-dynamic"></span>


#### 2.2.2 Dynamics of Rigid body `dynamic`

**Dynamic body** The most common type of rigid body is that of objects that are mobile and subject to external forces, such as roles, spheres, etc. Dynamic rigid body is of quality and inertia and moves and rotates according to external force and torque.

Dynamic rigid body features: **They'll exercise according to the power they've been given.**, **It's subject to gravity and can set speed.**

<span id="223-运动学刚体kinematic"></span>

<span id="223-kinematic-rigid-body-kinematic"></span>


#### 2.2.3 Sports `kinematic`

 Kinematic rigid bodies are between static and dynamic types. They are not affected by external forces, but can move by setting linear and angular velocities rather than being directly acted upon by external forces. Kinematic rigid bodies are usually used to control joints, platforms, etc.

The following are the characteristics of sports:**No movement according to the power.**，**Free from gravity, speed can be set.**The main difference with static rigid body is that usually it is moved by setting speed (line and angle speed).

<span id="224-三种刚体类型特点对比表格"></span>

#### 2.2.4 Comparison table of characteristics of three rigid body types

|                  | Static                   | Dynamic body         | Sports.     |
| ---------------- | -------------------------- | ---------------- | -------------- |
| Is it influenced by external forces? | Stay still and not subject to external force. | **Subject to external forces** | Not affected by external forces |
| Is it affected by gravity?   | Not affected by gravity.               | **It's affected by gravity.**   | Not affected by gravity.   |
| Whether speed can be set   | Zero speed and **Cannot Set**   | Set speed       | Set speed     |

<span id="23-重力"></span>

### 2.3 Gravity

<span id="231-什么是重力"></span>

#### 2.3.1 What is gravity

Gravity is a fundamental force of nature, the mutual attraction between objects due to their mass. According to the law of universal gravitation, the gravitational force between two objects is directly proportional to their masses and inversely proportional to the square of the distance between them. Near the Earth's surface, the Earth's mass causes objects to experience a gravitational pull toward the Earth's center, giving them a downward acceleration, usually defined as 9.8 meters/second².

In physics engines, gravity is one of the key factors in simulating the gravitational effects experienced by objects in the real world. By simulating gravity, the physics engine can cause objects to be pulled, fall to the ground, or roll on an incline in accordance with natural laws in the simulation environment. The engine usually uses the object's mass and a predefined gravity acceleration value to calculate the gravitational force on the object. These calculations can be based on Newton's laws of classical mechanics by using discrete time steps to simulate the motion of an object.

The concept of gravity in the physics engine involves the calculation of forces, mathematical models of motion, and time stepping of simulations. By realistically simulating gravity, the physics engine provides a more realistic virtual environment, making it easier for developers to create games or other applications with natural physics.

<span id="232-全局的重力参数设置gravity"></span>

<span id="232-global-gravity-parameter-setting-gravity"></span>


#### 2.3.2 Gravity Parameter Settings for Global `gravity`

> The expression of gravity is: F = m ⋅ g (where F is the gravity of the object, m is the mass of the object, and g is the acceleration due to gravity.)

In Layaair3-IDE Project Settings, 2D Physics Group `Gravity Acceleration` is the global parameter setting for the entire 2D physical gravity, which supports the gravity setting in both directions of X and Y, by default with a gravity acceleration value of 9.8 m/s2 (m/s2) in the direct direction of the Y axis (vertically downwards), as shown in figure 3-1:

![](/zh/3.0/ide/physicseditor-physics2d-3-1.png)

(Figure 3-1)

In the same case, the greater the value of the acceleration of gravity, the faster the body that is affected by gravity will be located.

In addition to setting gravitational acceleration in Project Settings panel, a developer can also set it in a code with the following examples:

```js
Physics2D.I.gravity= new Vector2(0,9.8)
```

<span id="233-重力缩放系数-gravity-scale"></span>

<span id="233-gravity-scaling-coefficient-gravity-scale"></span>


#### 2.3.3 Gravity scale coefficient `gravity Scale`

In addition to global gravity acceleration parameter settings, the gravitational scale coefficient of the rigid body is the parameter used to independently influence the effect of individual dynamics of the rigid body.

This value is multiplied by the gravity value, which is the current rigid body that is ultimately affected by gravity. This value can be positive or negative, and includes negative or negative decimals. Default value is 1, the normal global gravity, as shown in figure 3-2.

![](/zh/3.0/ide/physicseditor-physics2d-3-2.png)

(Figures 3-2)

If the value is 0, it means no gravity. A value greater than 1 indicates a multiplier of normal gravity, the greater the value. A number is a negative number, the smaller the value, the greater the gravity of the reverse direction.

![Here's a comparison of the parameters of the gravity effect: decimals, multiples, positive versus reverse gravity.](/zh/3.0/ide/physicseditor-physics2d-3-3.webp)

(Animation 3-3)

<span id="24-角速度-angularvelocity"></span>

### 2.4 Angular velocity `angularVelocity`

Angular velocity, the self-rotation speed around the body ' s heart, is the physical amount of the angular movement over a unit time, and the standard international unit is radians per second.

LayaAir3.1 Started with a direct **Set as angle value** set at 90, which represents a radian value corresponding to 90 degrees per second, as shown in figure 4-1.

![](/zh/3.0/ide/physicseditor-physics2d-4-1.png)

(Figure 4-1)

When we set the angular velocity attribute to a positive value, it will rotate clockwise. When the angular velocity attribute is negative, it rotates counterclockwise. The greater the absolute value of the attribute value, the faster the rotation speed. The default value of the angular velocity attribute is 0, which means there will be no rotation. The effect is shown in Figure 4-2.

![Different effects representing different angles of positive and negative values](/zh/3.0/ide/physicseditor-physics2d-4-2.webp)

(Animation 4-2)

<span id="25-角阻尼-angulardampin"></span>

<span id="25-angular-damping-angulardampin"></span>


### 2.5 Corner resistance `angularDampin`

In reality, rotating objects usually slow down gradually due to external resistance.

Angular damping is a parameter used to simulate the gradual deceleration of a rigid body during rotation. It is used to represent the gradually declining attenuation characteristics caused by external effects or self-causes.

Specifically, the angular damping of a rigid body is the rotational damping coefficient relative to the angular velocity, which means that angular damping will cause the rotation speed of the rigid body to gradually decrease. By adjusting this value, you can control how much the rigid body decelerates during rotation. The default value is 0, which means no damping.

There is a comparison effect without corner damping, as shown in animation 5.

![Is there a countervailing effect?](/zh/3.0/ide/physicseditor-physics2d-5.webp)

(Moved figure 5)

<span id="26-线性速度-linearvelocity"></span>

### 2.6 Linear velocity `linearVelocity`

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

<span id="27-线性阻尼-lineardamping"></span>

<span id="27-linear-damping-lineardamping"></span>


### 2.7 Linear barriers `linearDamping`

Linear resistance is usually associated with the movement of the rigid body (RigidBody). In the course of the exercise, the rigid body may be associated with a resistance, in addition to external forces, that is known as linear resistance. Linear resistance is introduced to simulate the gradual slowdown and eventual cessation of the activity of the object as a result of the obstruction of the medium while moving in the fluid or air.

Developer can adjust the strength of the linear resistance of the rigid body by setting up a rigid body **Linear blockage.** property. The range ranges range from 0 to infinite. The default value is 0, indicating no resistance. The effect of the blockage is as shown in the motion map 7.

![Is there a countervailing effect?](/zh/3.0/ide/physicseditor-physics2d-7.webp)

(Animation 7)

> Normally, the bar is set between 0 and 1.
>

<span id="28-子弹-bullet"></span>

<span id="28-bullet-bullet"></span>


### 2.8 Bullets `bullet`

When objects move at very high speeds, traditional collision detection may not be able to accurately capture the occurrence of collisions, leading to problems such as tunneling. This is because between the two time steps of collision detection, the object may have moved a large distance and left the detection range. In this case, enabling the bullet attribute becomes very important.

As shown in animated picture 8, after enabling the bullet attribute, the physics engine uses a more accurate collision detection algorithm (continuous collision detection CCD), which can accurately detect collisions even when moving at high speed. However, the rigid body with elastic properties not turned on exhibits tunneling phenomenon when moving at high speed.

![Whether to enable the high-speed collision comparison of bullets](/zh/3.0/ide/physicseditor-physics2d-8.webp)

(Animation 8)

In addition to avoiding tunneling, bullet attributes can also be used to avoid errors that may occur when high-speed moving objects collide (such as rebound or rotation errors), and to avoid high-speed rigid bodies that may cause violent impacts to other dynamic rigid bodies in the physical world. This will affect the stability of the entire physical world and other issues.

However, it should be noted that checking Enable Bullet Properties will increase the computational burden of the physics engine. Because more accurate collision detection requires more computing resources. Therefore, it is recommended to only enable this property for rigid bodies that really need to move at high speeds to avoid unnecessary performance overhead.

<span id="29-刚体休眠"></span>

### 2.9 Rigid body sleep

When the physics engine performs motion simulation, there is a performance consumption. When the rigid body stops moving, we actually don't need to simulate it. If a rigid body is set to sleep state, the simulation of the rigid body will be skipped and it will not wake up until it is released by other rigid bodies (joints are destroyed or manually awakened), thus saving performance consumption.

<span id="291-允许休眠-allowsleep"></span>

<span id="291-allow-sleep-allowsleep"></span>


#### 2.9.1 Rest is permitted `allowSleep`

As figure 9-1 shows, ticking `Allow Sleep`, if the rigid body has not been active for a long time or is exposed to external force, the physics engine puts it in a state of hibernation. Allowing the rigid body to hibernate reduces unnecessary calculations and improves performance.

![](/zh/3.0/ide/physicseditor-physics2d-9-1.png)

(Figure 9-1)

But resuming from hibernation to computing may also result in a lack of immediate response. Whether to enable hibernation depends on specific needs and performance tradeoffs. In most cases, enabling hibernation is usually a reasonable choice.

<span id="292-全局的刚体休眠功能开关"></span>

#### 2.9.2 Global rigid body sleep function switch

In addition to the dormant properties of the rigid body component, there is also a switch for the rigid body function globally (project settings panel), as shown in Figure 9-2.

![](/zh/3.0/ide/physicseditor-physics2d-9-2.png)

(Figures 9-2)

What needs to be noted is that there's only the global.**Rigid body hibernation switch**Yes**Check**Enabled,**A single rigid body can set whether to allow hibernation.**。

Otherwise, global **Get rid of the ticking.** is **That means that no one in the world can rest.**. Here it is suggested to keep global defaults open.

<span id="210-允许旋转-allowrotation"></span>

<span id="210-allow-rotation-allowrotation"></span>


### 2.10 Allowed rotation `allowRotation`

It's a rigid body.`Allow Rotation` It is a natural rotation in accordance with the physical rules when force or shock is at the point of impact. This rotation can provide a more realistic physical interaction, such as a natural roll-over when a vehicle crashes or an object falls. As shown in moving figure 10-1.

![Set the movement chart that allows the object to fall and roll after rotation](/zh/3.0/ide/physicseditor-physics2d-10-1.webp)

(Animation 10-1)

If the default checkout of `Allow Rotation` is removed, the rigid body is forced to remain non-rotating throughout the physical simulation process, regardless of its mechanics. This setting is also useful in some game designs. For example, in some settings where it is necessary to move or maintain a special posture just along certain axes, the disablement of the rotation can simplify the physical response and make the game experience more direct and manageable. As shown in the moving diagram 10-2, however, it is important to note that this unnatural physical limitation may make the impact less real.

![Remove the receptor effect that allows rotation ticking, same as the above example, and contrast the effect](/zh/3.0/ide/physicseditor-physics2d-10-2.webp)

(Model figure 10-2)

In addition, when performance requirements are high, closing unnecessary object rotations may also contribute to increasing the efficiency of physical simulations, especially when dealing with large numbers of objects.

<span id="211-碰撞相关的属性"></span>

<span id="211-collision-related-properties"></span>


<span id="collision-rules"></span>

### 2.11 Collision-related

<span id="2111-碰撞组-group"></span>

#### 2.11.1 Collision group `group`

Every rigid body, we can assign an integer collision group index value. The indexing of the collision group determines whether the two rigid body should collide.

The rules for collision groups are as follows:

One, if two rigid body**Collision Group**Index**Equal**And they're all bigger than zero, and they're always going to crash.

2 if two rigid body**Collision Group**Index**Equal**But they're all smaller than zero, and they'll never crash.

Three. If two rigid body**Collision Group**Index**All equals 0**，**Or...**Index of Collision Groups**Not equal**In the case of collision behaviour, the index values of the collision group are no longer relied upon, but rather the collision classes and collision masks of the rigid body are used to determine whether a collision is carried out.

<span id="2112-碰撞类别category"></span>

#### 2.11.2 Collision category `category`

The collision category specifies the collision classification of a rigid body. **Category** values are normally powers of 2, in the range [1, 2^31], allowing up to 32 different collision categories.

| Index | 2 N-shirts | Index | 2 N-shirts | Index | 2 N-shirts | Index | 2 N-shirts   |
| ---- | -------- | ---- | -------- | ---- | -------- | ---- | ---------- |
| 0    | 1        | 8    | 256      | 16   | 65536    | 24   | 16777216   |
| 1    | 2        | 9    | 512      | 17   | 131072   | 25   | 33554432   |
| 2    | 4        | 10   | 1024     | 18   | 262144   | 26   | 67108864   |
| 3    | 8        | 11   | 2048     | 19   | 524288   | 27   | 134217728  |
| 4    | 16       | 12   | 4096     | 20   | 1048576  | 28   | 268435456  |
| 5    | 32       | 13   | 8192     | 21   | 2097152  | 29   | 536870912  |
| 6    | 64       | 14   | 16384    | 22   | 4194304  | 30   | 1073741824 |
| 7    | 128      | 15   | 32768    | 23   | 8388608  | 31   | 2147483648 |

Starting with LayaAirIDE 3.2, the IDE provides a visual collision group definition. Choose a group name for the collision category and the IDE converts it into a power of 2. As shown in Figure 11-1, Default is 2^0 (actual value 1), a user-defined test group with ID 1 has value 2, and a group with ID 2 has value 4.

![](/zh/3.2/ide/physicseditor-physics2d-11-1.png)

(Figure 11-1)

If we want to set collision categories by code, it is easier to pass values based on biting, in a manner similar to the IDE setup. The following are the examples:

```typescript
//Specify the collision category (group) to which xx collider belongs by code
xxx.category = 1 << 3  ;// 3 times (8) with a value of 2, a simple understanding of group ID 3 would make it easier to harmonize with the concept in IDE
```

<span id="2113-碰撞掩码-mask"></span>

#### 2.11.3 Collision mask `mask`

Collision mask is used to specify which kind of rigid body the current donor body may be colliding with.

LayaAirIDE starts with version 3.2 and is also very intuitive. It is sufficient to specify directly in the option which groups of collisions are to collide with. It is possible to choose either one or more options, as shown in figure 11.2.

![](/zh/3.2/ide/physicseditor-physics2d-11-2.png)

(Figure 11-2)

Except for the designation of custom collision groups, figure 11-2 top `Nothing` That means there is no collision with any of the subgroups.`Everything` means that a collision can occur with any of the groups.

<span id="掩码碰撞规则原理说明"></span>

#### The rationale for the masked collision rule is:

When two rigid body collision classes and collision maskes `bitwise AND` Calculate

- **It's not zero. It's collide.**；
- The result was 0, so no collisions were allowed.

For example, **Collision category 2** (age 10), **Collision mask is three.** (age 11),

The binary `bitwise AND` operation, as shown in diagram 11-3:

![](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-1-ed42d783.png)

(Figure 11-3)

Figure 11-3 shows that the binary bitwise AND result is 10, corresponding to decimal 2 (nonzero), so a collision is permitted.

The developer can also be calculated directly by decimal numbers in the Devtools control table through the `&` operator, with a visual understanding of collision relationships as shown in figure 11-4:

![](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-2-b1617990.png)

(Figures 11-4)

<span id="掩码默认值-1的意义"></span>

#### The meaning of the mask default value -1:

The collision mask in IDE is `Everything`, and the value in the code is -1,

Performing a bitwise AND between -1 (all binary bits are 1) and any power of 2 returns that power itself, a nonzero value, so a collision is permitted.

So, by default, all collision categories (groups) can collide.

<span id="指定碰撞目标的掩码"></span>

<span id="mask-to-exclude-collision-targets"></span>

#### Specify a mask for collision targets:

If you want to specify a specific rigid body as the object of a collision, then you want to touch a category of rigid body `collision mask` Set that straight.`collision category` Value is good enough.

Sometimes, we need to specify a common collision mask for multiple collision categories (different rigid bodies).

There can be very visual settings in IDE, but there can also be in the code based on intuitive settings for biting operations.

The sample code is as follows:

```typescript
//Directly specifies that xx collider can collide with a collision class (group)
xxx.mask = 1 << 2;  //Collision only with group IDs of 2 (value 4)

//By bit or by, specify that xx collider can collide with multiple collision classes (groups)
xxx.mask = (1 << 1) | (1 << 2) | (1 << 5); //Only collisions with cluster IDs 1, 2 and 5

//Specifying xx collider by diffraction or operation may not collide with which categories (groups) other categories (groups) may collide.
//The results obtained from the use of -1 for the diversion or operation of any 2 N sub-altitude shall then be calculated by location with that value for the 0, i.e. not subject to collision.
xxx.mask = -1 ^ (1 << 3) ^ (1 << 6)  //No collisions with groups 3 or 6; all other groups can collide.
```



<span id="三碰撞体-collider"></span>

<span id="3-collider-collider"></span>


## III. collider `collider`

The LayaAir engine and IDE encapsulate a collider that is easier to understand and use based on the shape of the Box2D physics engine. The following is an introduction to the LayaAir3 collision body.

<span id="31-碰撞体与刚体的关系"></span>

<span id="31-ontriggerenter"></span>


### 3.1 Relationship between collision body and rigid body

Collider, as the name suggests, is a shape component used to detect collisions.

**rigid body** is a carrier of collider, which defines the physical properties of an object (e.g., rigid body type, gravity, velocity, etc.), while **collider** defines the collision shape of rigid body and physical properties (e.g. density, friction, etc.) when interacting with other objects.

In the physical world, collision detection and response are actually colliders. If there is no shape area of ​​the collider and only a rigid body, the collision effect cannot be produced.

A rendering node object can have multiple colliders of different shapes, but can only have one rigid body.

<span id="32-碰撞体基类属性"></span>

<span id="32-ontriggerstay"></span>


### 3.2 Collider base class properties

Collider inherits the base class `ColliderBase` and has a common base category.

Therefore, let's first introduce the common attributes and base class attributes. The unique properties of each collision body will be introduced later.

<span id="321-偏移量"></span>

#### 3.2.1 Offset

The offset of the collider refers to the offset value of the collider shape relative to the coordinates of the node it belongs to. The default values ​​of XY are 0, which is consistent with the node coordinates, as shown in Figure 12-1.

 ![](/zh/3.0/ide/physicseditor-physics2d-12-1.png)

(Figure 12-1)

<span id="322-摩擦系数-friction"></span>

<span id="322-friction-coefficient-friction"></span>


<span id="correction-factor-correctionfactor"></span>

#### 3.2.2 Friction factor `friction`

The coefficient of friction is a dimensionless ratio that describes the relative sliding resistance between two contact surfaces and is defined as the ratio of the friction force to the normal force on the two surfaces.

In game development and physics simulation, the friction coefficient is used to ensure the realism and accuracy of object movement. Commonly used values ​​are between 0 and 1, with 0 indicating no friction and 1 indicating strong friction.

For very smooth surfaces (such as ice), the friction coefficient may be close to 0.01; for contact surfaces in daily life, such as rubber and dry pavement, the friction coefficient may be between 0.1 and 1; animated figure 12-2 demonstrates different frictions The effect of the coefficient.

<img src="/zh/3.0/ide/physicseditor-physics2d-12-2.webp" alt="The same force, the friction coefficient 0 and several other values, for example, three squares that slide from the slope at the same time" style="zoom: 67%;" />

(Animation 12-2)

<span id="323-恢复系数-restitution"></span>

<span id="323-recovery-coefficient-restitution"></span>


#### 3.2.3 Recovery factor `restitution`

The coefficient of restitution is a property that describes the elasticity of an object during a collision. We can imagine playing table tennis, basketball, etc., and using the recovery properties to make them pop or bounce.

Specifically, the coefficient of restitution represents the proportion of the speed at which an object bounces back upon a collision relative to its speed before the collision. When two objects collide, the relative speed between them affects the outcome of the collision. If the restitution coefficient is 1, it means that the collision is completely elastic, and the objects will rebound at the same speed; and if the restitution coefficient is 0, it means that the collision is inelastic, and the objects will stop after the collision. The effect is shown in Figure 12-3:

<img src="/zh/3.0/ide/physicseditor-physics2d-12-3.webp" alt="A comparison effect map with elasticity" style="zoom:67%;" />

(Animation 12-3)

<span id="324-密度-density"></span>

#### 3.2.4 Density `density`

The density property defines the mass per unit area of ​​an object. The role of density is that it can affect multiple physical properties in the game, such as mass, inertia, buoyancy, etc.

> In reality, density is the ratio of the mass of the object to its size. But in a two-dimensional world, because of a missing dimension, size is used instead of volume to simplify calculations.

The density value can be zero or a positive number. If it is zero, the mass will be zero regardless of the area of ​​the shape. This will cause the physical response to be similar to a static rigid body and will not be affected by external forces or gravity.

Density values ​​are usually positive numbers. The greater the density value, the greater its mass under the same area. A density that is too small may cause the object to behave unstable, while a density that is too large may cause the object to be extremely massive and computationally expensive. Properly setting density is crucial to achieve realistic physics simulation, and the default value within the IDE is 10. The contrast effect of different densities is shown in the animation 12-4:

<img src="/zh/3.0/ide/physicseditor-physics2d-12-4.webp" alt="Intensity is 0, default value, larger collisions" style="zoom:67%;" />

(Animation 12-4)

> When multi-object stacks are created, similar density is recommended, which would make stacks more stable.
>

<span id="325-是否为传感器-issensor"></span>

<span id="325-whether-it-is-a-sensor-issensor"></span>


#### 3.2.5 Whether to be a sensor `isSensor`

When the interaction logic needs to determine whether two colliders collide, but there is no need for a collision reaction. At this time, it can be done through sensors.

After checking this attribute and setting it as a sensor, collision events with other objects can be detected, but there will be no physical collision impact on these objects.

For example, it can be used to detect whether a character reaches a certain area to cause a change in game behavior, or to trigger specific effects such as sounds and animations.

There are different effects depending on whether it is set to the sensor, as shown in the animation 12-5:

<img src="/zh/3.0/ide/physicseditor-physics2d-12-5.webp" alt="Set up comparison with impact feedback without setting sensors" style="zoom:67%;" />

(Animation 12-5)

<span id="326-标签-label"></span>

#### 3.2.6 Label `label`

The label of the collision body is used to identify the collision body in scripted physical collision events. When the label name is customized, it is shown in Figure 12-6.

![](/zh/3.0/ide/physicseditor-physics2d-12-6.png)

(Figures 12-6)

Sample code to deal with:

```typescript
    onTriggerEnter(other: any): void {
        //Other is a collider object, which handles the corresponding logic according to the collapsing label.
        if (other.label === "buttle") {
            //When you hit the bullet, you add the points and you play the sound effects.
            //Deletes a number of codes...
        } else if (other.label === "ground") {
            //As long as one box touches the floor, stop the game.
            //Deletes a number of codes...
        }
    }
```

<span id="327--编辑碰撞体形状"></span>

#### 3.2.7 Edit Collider Shape

Click to edit the shape of the collider, which will allow the collider to enter a visual editing state in the scene panel. You can offset its overall position or change its width and height. When the mouse leaves the range of the collider and node, the edit mode will automatically exit. Edit again. The button needs to be clicked again. The demonstration effect is shown in the animation 12-7:

![Click on the edit button and make an operation demo](/zh/3.0/ide/physicseditor-physics2d-12-7.webp)

(Animation 12-7)

<span id="33-矩形碰撞体-boxcollider"></span>

<span id="33-ontriggerexit"></span>


### 3.3 Rectangular collider `BoxCollider`

> The public propity note above `common collider properties` is not repeated in this section.

<span id="331-宽高-size"></span>

<span id="331-width-and-height-size"></span>


#### 3.3.1 Width `Size`

A rectangular collision body is a closed right-angled parallelogram collision box.

Width and height are unique attributes of the collision body. As shown in Figure 13-1, the size of the collision body can be changed by setting the width and height.

![](/zh/3.0/ide/physicseditor-physics2d-13-1.png)

(Figure 13-1)

<span id="332-自动适配大小-autofit"></span>

<span id="332-automatic-adaptation-of-size-autofit"></span>


#### 3.3.2 Auto-adaptation `autoFit`

After the width and height of the node to which the collision body belongs changes, the size of the collision body will not automatically change accordingly.

Automatic size adaptation means that you can use this button to set the width and height of the node to the width and height of the collision body with one click. As shown in Figure 13-2.

![](/zh/3.0/ide/physicseditor-physics2d-13-2.png)

(Figure 13-2)

<span id="35-圆形碰撞体-circlecollider"></span>

<span id="35-circular-collider-circlecollider"></span>


### 3.5 Circle collider `CircleCollider`

> The public propity note above `common collider properties` is not repeated in this section.
>

<span id="351-半径-radius"></span>

#### 3.5.1 Radius `radius`

A circular collider is a collision shape used to simulate round objects. It is usually a closed circular box consisting of a center point and a radius.

And...**Radius**It is the circle circle specific product, the size of which is controlled by a radius, and the greater the radius, the larger the circle frame of the circle. The effect is as shown in figure 14-1:

![Slide modified radius value, effect of changing size of circle collider](/zh/3.1/ide/physicseditor-physics2d-14-1.webp)

(Animation 14-1)

<span id="352-自动适配大小-autofit"></span>

<span id="352-automatic-adaptation-size-autofit"></span>


#### 3.5.2 Auto-adaptation `autoFit`

The automatic adaptation size of circular collider is different from that of rectangular collider.

After clicking Auto Adapt Size, not only will half of the shortest side of the node width and center be used as the radius, but the anchor point value of the node will also be modified to 0.5.

The advantage of this is that the upper left corner of the node is no longer used as the center point, making it more in line with the common requirements of circular collision bodies. The effect is shown in Figure 14-2.

![Automatically fit the size, then modify the width, then specify the size, show the radius fit, and then modify the radius to see the effect of the modified anchor](/zh/3.1/ide/physicseditor-physics2d-14-2.webp)

(Animation 14-2)

<span id="36-多边形碰撞体-polygoncollider"></span>

### 3.6 Polygon collider `PolygonCollider`

> The public propity note above `common collider properties` is not repeated in this section.

<span id="361-多边形点数据集的设置datas"></span>

<span id="361-settings-of-polygon-point-data-set-datas"></span>


#### 3.6.1 Settings for polygonal point data sets `datas`

Polygon collider is used to denote a condensed object consisting of multiple vertexes. The number of vertexes cannot be less than three and not more than eight. Polygon collider can be used to simulate objects of various plane shapes, such as boxes, triangles or other polygonal shapes. Click on the `point data set` right side data list button, which can set the coordinates of each vertex (XY, as shown in figure 15-1.

![](/zh/3.0/ide/physicseditor-physics2d-15-1.png)

(Figure 15-1)

> Polygon collider must form a condensed shape that, if it must be dented, can be combined by multiple collider combinations, and the forced setting of dimples may result in inaccurate or incorrect collision results.
>

<span id="362-可视化设置点数据集"></span>

#### 3.6.2 Visualizing Set Point Dataset

In addition to accurately setting the data in the pop-up window, we can also visually edit the vertices, or first visually edit the rough basic shape, and then accurately correct it in the data set pop-up window.

Enter the visual editing collision state, first clicking on the top of the collider protocol `Edit Collider Shape`, entering the editing mode of the collider shape. The left mouse button will then be used to hold the top drag to change the top position.

If you want to add a vertex, you can hold the edge of the Click Collider shape of the left mouse button `ctrl`.

If you want to delete the top, you can hold it. `Alt` The top of the left mouse button click collider.

The effect is shown in Figure 15-2:

![Demonstration of actions to change the top position, increase the top, remove the top](/zh/3.1/ide/physicseditor-physics2d-15-2.gif)

(Animation 15-2)

<span id="37--链形碰撞体-chaincollider"></span>

### 3.7 Chain collider `ChainCollider` 

> The public propity note above `common collider properties` is not repeated in this section.

<span id="371-链形碰撞体与多边形碰撞体的主要差异"></span>

#### 3.7.1 The main differences between chain collider and polygonal collider

If the chain collider is closed, a polygon with the same appearance is constructed. On the surface, it is no different from the polygon collider, and is also composed of multiple vertices.

However, regardless of whether the chain collider is closed or not, the collider has no area, no mass, and cannot be affected by gravity or collision force, which is completely different from the characteristics of the polygonal collider.

Therefore, chain colliders are usually used for static rigid bodies. Used to create irregular or complex ground, such as mountain outlines or polyline paths.

In addition, in the Box2D engine, when two parties collide, at least one of them must have an area shape, but the chain collider obviously does not. That is to say, when the chain collider collides with other solid shapes (rectangle, circle, polygon ) can collide, but will not collide with non-entity colliders (chain colliders and edge colliders).

<span id="372-链形点数据集的设置datas"></span>

<span id="372-settings-of-chain-point-data-set-datas"></span>


#### 3.7.2 Chain point data set settings `datas`

A chain collider is usually composed of a series of line segments connected by vertices, forming an open or closed chain. This structure does not fill the middle area, it only defines the boundaries of the object.

The data set of the chain collider is set in the same way as the polygon, clicking on the point data list button of `point data set` right side, and setting the coordinates of each top point through the window panel, which is no longer a map.

It is important to remind that the chain collider consists of at least 2 point line segments, usually 3 or more. Line segments of chain-shaped collider cannot intersect through each other. As shown in Figure 16-1.

![](/zh/3.0/ide/physicseditor-physics2d-16-1.png)

(Figure 16-1)

> The self-intersection would make it difficult to determine the exact conduct of the collision and it would be impossible to distinguish clearly which part should be above or below the other part.

<span id="373-可视化设置点数据集"></span>

#### 3.7.3 Visualizing Set Point Dataset

Like the polygonal collider, in addition to accurately setting the data in the pop-up window, we can also visually edit the vertices, or first visually edit the rough basic shape, and then accurately correct it in the data set pop-up window.

Enter the visual editing collision state, first clicking on the top of the collider protocol `Edit Collider Shape`, entering the editing mode of the collider shape. The left mouse button will then be used to hold the top drag to change the top position.

If you want to add a vertex, you can hold the edge of the Click Collider shape of the left mouse button `ctrl`.

If you want to delete the top, you can hold it. `Alt` The top of the left mouse button click collider.

It should be noted that since the entity of the chain collider is only the line segment itself, even the closed chain collider does not fill the interior, so in edit mode, only the line segment can be dragged and moved, and vertices can be added or deleted. After leaving the width and height range of the node display object, as long as you do not click on the line segment, you will leave the edit mode. So perform editing operations within the node range as much as possible.

The effect is shown in Figure 16-2:

![Demonstration of changes to top position, additions to top, removal of top, clicking non-linear parts in node external shape away from editing mode](/zh/3.1/ide/physicseditor-physics2d-16-2.gif)

(Animation 16-2)

<span id="374-闭合loop"></span>

<span id="374-closing-loop"></span>


#### 3.7.4 Closures `loop`

Although chain colliders are typically used to create open, unclosed shapes, such as the edges of roads or rivers.

But there will also be closure requirements. For example, when all collision feedback needs to occur only within a rectangular area, or when there are requirements such as a circular lake, the engine's closure function can be used to process a complete chain collision body, eliminating the need for developers to manually connect it. Starting and ending vertices, this not only improves work efficiency, but also reduces the possibility of errors and maintains the consistency and accuracy of the physical simulation.

The different effects of checking and closing are shown in animation 16-3: 

![Check-and-not-tick closed effects](/zh/3.1/ide/physicseditor-physics2d-16-3.webp)

(Mobile figure 16-3)

<span id="375-反转数据reversaldata"></span>

<span id="375-reverse-data-reversaldata"></span>


#### 3.7.5 Inverted data `ReversalData`

Because the chain collider uses one-sided collisions, i.e., the direction of the line towards the other side can cause a collision. The order of the top points is therefore very important, and it determines the direction of the collision (the direction of the line).

When the top of the chain collide is sorted backwards to the clockwise, the French line is internal. When the top is sorted in a timewise fashion, the French line is external.

As figure 16-4 shows, the left side goes in the direction of the French line, it goes right through, it's not going out. The right side creates motion relative to the direction of the French line, it goes into collisions, and it's not going to go in.

![](/zh/3.1/ide/physicseditor-physics2d-16-4.png)

(Figures 16-4)

And we're going to move to the 16-5 intuitive sense of the impact of the ball when the closed chain collider top is sorted to form a closed area in reverse timewise.

![Falling into from the outside, and then falling back inside.](/zh/3.1/ide/physicseditor-physics2d-16-5.webp)

(Animation 16-5)

When the vertices are sorted clockwise, the opposite is true. You can penetrate out of the area (no collision), but cannot enter outside the area (collision will occur). The effect is shown in the animation 16-6.

![At the same time, a few objects, some falling from the inside, rebounding and some directly from the outside, were unable to enter.](/zh/3.1/ide/physicseditor-physics2d-16-6.webp)

(Animation 16-6)

Some developers may want to know, how to judge if the chain collision body is not closed?

In fact, it is still the above theory. It is judged based on whether the vertices are sorted counterclockwise or clockwise, and it has nothing to do with whether it is closed or not. The above example is only used to explain and understand the counterclockwise and clockwise sorting characteristics more vividly when closed. For example, the animation in Figure 16-7 demonstrates the unclosed collision effect.

![At the same time, two types of unenclosed collision effects are demonstrated, one on the opposite-clockwise right opening and the other on the left opening of the clockwise opening.](/zh/3.1/ide/physicseditor-physics2d-16-7.webp)

(Animation 16-7)

In the above example, whether it is closed or not, the clockwise and counterclockwise directions can be clearly identified. So how to judge when the chain-shaped collision body is close to a horizontal straight line?

In fact, it is still the same. The key point is that clockwise starts from left to right and counterclockwise starts from right to left.

When the starting vertex to the final vertex, the direction is from left to right, even if there is no surround and it is horizontal, it is also a clockwise direction, the normal is downward, and collision will only occur from top to bottom.

On the contrary, the direction is from right to left, which is counterclockwise. The normal line is upward, and collision will only occur from bottom to top. The effect is shown in the animation 16-8.

<img src="/zh/3.1/ide/physicseditor-physics2d-16-8.webp" alt="Demonstrate collision effects on both sides of a near horizontal line" style="zoom:80%;" />

(Animation 16-8)

Through the above examples, we can actually fully understand that the one-sided collision of the chain collider is directly related to the sorting of vertices.

The function of reversing data is to reversely rearrange the vertex data, that is, the shape of the chain remains unchanged, but the order of the vertices is reversed. The effect is to directly change the normal direction and change the collisionable direction.

<span id="38-边缘碰撞体-edgecollider"></span>

<span id="38-edge-collider-edgecollider"></span>


### 3.8 Edges `Edgecollider`

> The public propity note above `common collider properties` is not repeated in this section.

An edge collider is a collider in the shape of a line segment between two endpoints. It is mainly used to represent the boundaries of terrain or other planes that do not need to be filled. Since it has no volume, no mass-related calculations occur.

This collider, like the chain collider, has no area, no mass, and cannot be affected by gravity or collision force, but produces physical feedback of force, so it is usually used for static rigid bodies.

But completely different from a chain of colliders, which can be combined in multiple segments, **Edge collider can only form a segment shape with two endpoints**, as shown in figure 17-1,

![](/zh/3.0/ide/physicseditor-physics2d-17-1.png)

(Figure 17-1)

In addition, in terms of collision relationships,

The same as chain colliders, they can only collide with colliders with area.

Different from the chain-shaped collider, even if it is a line segment shape composed of two points, collision can occur on both sides of the edge collider, while the chain-shaped collider is unilateral. The effect is shown in the animation 17-2.

<img src="/zh/3.1/ide/physicseditor-physics2d-17-2.webp" alt="Demonstrate the collide of the chain and edge of the same two points, contrasting the impact of a collision on both sides." style="zoom:80%;" />

(Animation 17-2)



<span id="四-关节-joint"></span>

## IV. kiosks `Joint`

Joints are used to connect two or more rigid bodies, constraining the rigid bodies to the physical world or to each other. Joints define how objects move between each other and are used to simulate the movement of various mechanical structures in the real world, such as hinges, springs, ropes, pendulums, etc. By using different types of joints, developers can create complex physical models that provide more realistic dynamic behavior for games or simulations.

<span id="41-关节的通用功能"></span>

### 4.1 Common functions of joints

The attributes of joints do not have a large number of base class attributes like colliders. As long as they belong to the attributes of the base class of colliders, all colliders will have this attribute.

However, there are also some attributes in joints that appear in several joint attributes. In order to avoid repeated introduction, some common attributes and functions that often appear are explained here.

<span id="411-编辑关节连线"></span>

#### 4.1.1 Edit joint connections

The physical assistant editing function for joints is mainly to edit the anchor position that connects two joints. Click `Edit Joint Connections`, the end of the joint will be two points, the red dot will be the anchor of the rigid body, and the green dot will be the anchor of the other rigid body. As shown in Figure 18-1:

![](/zh/3.0/ide/physicseditor-physics2d-18-1.png)

(Figure 18-1)

In the editing mode of the joint connection, you can change the position of the corresponding rigid body anchor point by long pressing and dragging anchor points of different colors.

When the mouse double-clicks a position outside the rigid body and node, the editing of the joint's continuous anchor points will be automatically canceled. If you need to edit again, click the Edit Joint Connection button again.

<span id="412-绑定另一刚体otherbody"></span>

<span id="412-bind-another-rigid-body-otherbody"></span>


#### 4.1.2 Binding another Rigid body `otherBody`

Among joint components, most of them need to be bound to another rigid body to form a combined joint relationship and effect.

`Other Body` of the joints program specifies which of the current rigid body is bound to form a pair of joints.

We can select a node with a rigid body for binding through the rigid body selection pop-up window, or we can directly drag a node with a rigid body component from the hierarchy panel and drag it into the attribute input field of another rigid body. The operation is as shown in Figure 18. -2 shown.

![Demonstrate different ways of binding the rigid body](/zh/3.1/ide/physicseditor-physics2d-18-2.webp)

(Animation 18-2)

<span id="413-设置锚点自身锚点另一锚点"></span>

#### 4.1.3 Set anchor point (self anchor point, another anchor point)

The anchor point specifies the exact location of the joint connecting the rigid body, which tells the physics engine where the joint should act on the rigid body.

The default value of the anchor point is located at the origin of the node. For example, the default node is the upper left corner (0,0 point) as the origin, and the value of the anchor point is based on the offset of this position. If you want to set the anchor point as the center point, it is recommended to directly modify the XY of the node anchor point to 0.5, so that the joint anchor point does not need to set the offset value by default. Otherwise, you need to change the value of the anchor point to the center position.

Regarding the name of the anchor point,

Some joints only need to set the anchor point of their own rigid body, and some joints not only need to set the anchor point of their own rigid body, but also need to set the anchor point of another rigid body bound to the current joint.

When anchor appears to have been set up with the other rigid body, and for the purpose of distinguishing clearly, it is called `Self Anchor (selfAnchor)` and `Other Anchor (otherAnchor)`, and it is not necessary to set another Rigid body anchor, its own Rigid body is directly called `锚点anchor`. The effect is as follows:

![](/zh/3.0/ide/physicseditor-physics2d-18-3.png)

(Figures 18-3)

<span id="414-振动频率-frequency"></span>

<span id="414-vibration-frequency-frequency"></span>


<span id="vibration-frequency"></span>

#### 4.1.4 Vibration frequency ` frequency`

Vibration frequency is also an attribute that appears in many joints. The larger the value of this attribute, the higher the vibration frequency, which means that a vibration cycle is completed in a shorter time. Therefore, the vibration amplitude is relatively small and the vibration speed is faster. On the contrary, the vibration amplitude is relatively large and the vibration speed is slower. The effect is shown in Figure 18-4:

![The effects of the different frequencies of 1, 0.8 and 3, respectively](/zh/3.1/ide/physicseditor-physics2d-18-4.webp)

(Animation 18-4)

Therefore, we can understand that the vibration frequency defines the rate at which the joint rigid body vibrates. Higher vibration frequencies generally correspond to faster vibrations, while lower frequencies correspond to slower vibrations. In some applications, the vibration frequency can be adjusted to simulate different types of motion.

It should be noted that the vibration frequency cannot be too low, especially it cannot be set to 0. Setting it to 0 is equivalent to disabling the spring effect of the joint, which will cause the joint to lose its constraint ability.

<span id="415-阻尼-damping"></span>

<span id="415-damping-damping"></span>


<span id="other-instructions"></span>

#### 4.1.5 Obstruction `damping`

Damping is generally used to describe the process of gradual loss of energy in a system, such as speed reduction due to friction, air resistance, etc. The basic physical properties of linear damping and angular damping mentioned in the rigid body above are used to reduce the kinetic energy in the system and help the object return to a stable state when there is no external force.

The difference is that rigid body damping acts on a single object, affecting its linear or angular motion.

Joint damping is specifically targeted at two rigid bodies connected together to control the relative motion and vibration between them. It helps control shock and impact transmitted through joint movement, preventing excessive oscillations.

For example, the suspension system of a vehicle is simulated in the game. Proper joint damping can make the vehicle run more smoothly on bumpy roads.

The comparison effect with and without damping is shown in the animation 18-5:

![No-no-no-no-no, no-no-no-no-no-no-no.](/zh/3.1/ide/physicseditor-physics2d-18-5.webp)

(Animation 18-5)

<span id="416-碰撞连接刚体collideconnected"></span>

<span id="416-collide-connected-rigid-body-collideconnected"></span>


#### 4.1.6 Collision connection `collideConnected`

Normally, there is no need to collide between joints that are connected to each other, which is also the default setting for joints. However, there are also cases where there is a need to collide between two interconnected joints, and then the ticking of `碰撞连接刚体` allows collusion between joints that are connected to each other. The effect is shown in figure 18-6:

![Set up and do not set collision connections between the two links of the rigid body and the impact effects of the rigid body.](/zh/3.1/ide/physicseditor-physics2d-18-6.webp)

(Animation 18-6)

> Nintendo: Even if a collision link is ticked, the premise of the collision is that the two rigid body itself is capable of collision.

<span id="42-距离关节distancejoint"></span>

<span id="42-distance-joint-distancejoint"></span>


### 4.2 Distance joints `DistanceJoint`

> This section only introduces the features of distance joints, other generic sections. Please see < <4.1 common functions of joints>

The distance joint describes the distance between two rigid body anchor points, and ultimately maintains this constrained distance.

According to the characteristics of distance joints, the characteristic attributes of this joint are length-related, which are length, minimum length, and maximum length, as shown in Figure 19-1:

![](/zh/3.0/ide/physicseditor-physics2d-19-1.png)

(Figure 19-1)

<span id="421-长度length"></span>

<span id="421-lengthlength"></span>


#### 4.2.1 Length `length`

The default value of length is 0, which does not mean there is no length, but the length between the two joint anchor points of the joint is automatically obtained.

If we set a length manually, the length here is the final length of the two joints after the oscillation stops.

However, when we set the minimum length and maximum length, the setting of the length will be affected by these two properties. Let's continue reading.

<span id="422-最小长度minlength与最大长度maxlength"></span>

#### 4.2.2 Minimum length `minLength` and maximum length `maxLength`

The minimum length refers to the minimum distance that can be achieved between two rigid bodies connected by a joint. When two rigid bodies are constrained by a joint, the distance between them will not be less than this minimum length. This prevents the two rigid bodies connected by the joint from getting too close, ensuring that the objects do not penetrate or behave abnormally during movement.

Maximum length refers to the maximum distance that can be achieved between two rigid bodies connected by a joint. When two rigid bodies are joint-constrained, they will never be farther apart than this maximum length. This helps limit the distance between the two objects connected by the joint, ensuring they don't separate too far.

Therefore, these two joints are parameters that affect the distance range from the joint. Even large oscillation amplitudes (low frequencies) will be affected by this range.

For example, in the pendulum example, if the minimum and maximum lengths are not set, during the oscillation process, the shortest elastic distance will be smaller than the length setting, and the maximum elastic distance will be larger than the length setting. After setting the minimum and maximum lengths, the minimum and maximum oscillation amplitude ranges will be fixed within these two set ranges. Even when the minimum and maximum lengths are consistent, they no longer vibrate. Just like an iron rod, the two rigid bodies constrained by the joint are fixed at the distance of this length. The effect is shown in Figure 19-2.

![](/zh/3.1/ide/physicseditor-physics2d-19-2.webp)

(Animation 19-2)

<span id="43-鼠标关节-mousejoint"></span>

### 4.3 Mouse joint `MouseJoint`

> This subsection only introduces features of mouse joints, other generic sections. Please see < <4.1 common functions of joints>

Mouse joints are physical constraints used to simulate the user dragging objects with the mouse. It usually allows a rigid body to follow the movement of the mouse, but it can also be affected by other physical effects such as collision, gravity, etc.

<span id="431-锚点"></span>

<span id="anchor-point"></span>

#### 4.3.1 Anchor point

The anchor points of mouse joints are somewhat special, so in addition to the introduction of common properties, they are explained here again.

Other joints need to manually specify another rigid body, and the other rigid body anchor point of the mouse joint will automatically point to the position of the mouse. In other words, the mouse joint is a joint in which the mouse point and the rigid body anchor point form a motion constraint.

In addition, other joint anchor points are offset based on the position of node 00, while the mouse anchor point is offset based on the rigid body position in the mouse point.

When the vibration frequency is low, it is easier to observe the connection relationship between the mouse anchor point and the joint's own rigid body anchor point. The effect is shown in Figure 20-1.

![](/zh/3.1/ide/physicseditor-physics2d-20-1.webp)

(Mobile figure 20-1)

<span id="432-最大力-maxforce"></span>

<span id="432-maximum-force-maxforce"></span>


#### 4.3.2 Maximum strength `MaxForce`

In mouse joints, the core property is the maximum force `maxForce`, which is used to limit the maximum force that the mouse joint can exert when trying to move the object to the mouse position, avoiding abnormal and unnatural effects caused by over-powering.

For example, if a force of 10 newtons can barely lift an object, a force of 100 newtons makes the rigid body attached to the mouse joint follow the mouse quickly. See Animation 20-2.

![Comparison of the effects of different pulls](/zh/3.1/ide/physicseditor-physics2d-20-2.webp)

(Animation 20-2)

The greater the value of the property, the greater the pull of the joint, the more gravity it pulls to the mouse position, the faster it moves. The too small value does not even overcome the power of other objects (e.g. gravity).

<span id="44-焊接关节weldjoint"></span>

<span id="44-welded-joint-weldjoint"></span>


<span id="binding-joint-joint"></span>

### 4.4 Welding joints `WeldJoint`

> This section only presents the features of welding joints, other generic sections. Please see < <4.1 common functions of joints>

Welding joints are a common type of joint that binds two rigid body together to keep their relative positions and rotations in physical simulations constant, as welded together to achieve integration.

Welding joints can be used to connect and move complex objects like organs, vehicles, etc. In engineering simulations, welding joints can be used to simulate the movement and control of robots, industrial equipment, etc.

Welding joints are very simple joints, as simple as their general function has already been described, and the reason why they are introduced after the mouse joint is simply because the mouse joint is needed to impact the welding joint to show the binding relationship of the welding joint.

Momentum 21 shows the binding effect of welding joints.

![](/zh/3.1/ide/physicseditor-physics2d-21.webp)

(Model figure 21)

And by moving the graph, we can see that, in any event, the rigid body between the joints is as welded by the joints, and it always returns to the same position and angle. That's what welds the joint.

<span id="45-滑轮关节-pulleyjoint"></span>

<span id="45-pulley-joint-pulleyjoint"></span>


### 4.5 Slider joint `PulleyJoint`

> This subsection only presents the features of the slider joints, other generic sections. Please see < <4.1 generic functions of the joints>

Slider joints are linked to two rigid body, simulate movement and behaviour of a current rope or chain-connected slider system, transfer of force and change of direction, and limit the relative movement between a link to a rigid body. When one rigid body rises, the other declines. The effect is as shown in figure 22-1:

![](/zh/3.0/ide/physicseditor-physics2d-18-1.webp)

(Mobile figure 22-1)

> In Motionchart 22-1, take a triangle and drag not the function of the slider joint itself, but the mouse joint is superimposed

<span id="451-自身地面点selfgroundpoint另一地面点othergroundpoint"></span>

<span id="441-self-ground-point-selfgroundpoint-another-ground-point-othergroundpoint"></span>


#### 4.5.1 Self-ground point `selfGroundPoint`, another ground point `otherGroundPoint`

The ground point is a direct translation of the words used in the Box2D engine, not the Chinese word for "ground" and is used to indicate a static fixed point. It is equivalent to a slider support in the slider system.

In the slider joint, there are two slider staircases, one that connects itself to the rigid body ancor and the other that connects to the other.

When the rigid body on one side moves, the rigid body on the other side moves associated with it on the basis of the connected "line," and the movement limits are the ground points. The effect is shown in figure 22-2.

![Demonstrate the effect of shifting sides on another rigid body](/zh/3.1/ide/physicseditor-physics2d-22-2.webp)

(Animation 22-2)

The initial ground point is aligned with ancor, and the object of the same mass is static in the state of default value. If we adjust the position of the ground point to make it no longer compatible with ancor, the rigid body is driven by gravity. As figure 22-3 shows.

![Demonstrate visualization of two ground points and differential effects for alignment and disequilibrium](/zh/3.1/ide/physicseditor-physics2d-22-3.webp)

(Movement 22-3)

<span id="452-传动比率ratio"></span>

#### 4.5.2 Rates of motion `ratio`

The motion ratio simulates the movement of the wheel group in reality, and it defines the ratio of the length of the rope between the two links to the rigid body. That is, there is a fixed multiplier relationship between the distance of your own rigid body and the distance of another rigid body.

For example, if the ratio of motion is set at 2, it means that when your own rigid body rises by 1 metre in its wheel, the other rigid body slides down by 2 metres. Similarly, when the other rigid body rises by 2 metres, your own rigid body falls by 1 metre.

So, at the same time,`other-body travel = self-body travel * ratio` or,`self-body travel = other-body travel / ratio`

The effects are shown in figure 22-4.

 <img src="/zh/3.1/ide/physicseditor-physics2d-22-4.webp" alt="Default ratio, ratio less than 1 and ratio larger than 1, relative to effect of 3" style="zoom:80%;" />

(Model figures 22-4)

<span id="46-马达关节-motorjoint"></span>

<span id="4-joint-joint"></span>
<span id="236-motor-joint-motorjoint"></span>

### 4.6 Mada joint `motorJoint`

> This subsection only presents features of motor joints, other generic features.

The motor joint allows for the relative position and angle between two rigid body to be specified, then attempts to achieve these objectives by force and torque, and tries to maintain this configuration.

<span id="461-线性偏移-linearoffset"></span>

<span id="linear-offset-linearoffset"></span>

#### 4.6.1 Linear deviation `linearOffset`

Linear deviation is an attempt to keep the other rigid body connected to itself in a relative position based on its own rigid body ancor. The default deviation is zero, which means that the location of the other rigid body will coincide with its own rigid body, and by adjusting its linear deviation, one of the rigid body will be able to reach its intended target position, such as achieving the effects of the automatic door, as shown in figure 23-1:

<img src="/zh/3.1/ide/physicseditor-physics2d-23-1.webp" alt="Displays the contrast of linear deviations and non-sets, for example, with automatic door effects" style="zoom:80%;" />

(Model figure 23-1)

> If a linear deviation is required and one of the joints is static, it is suggested that the motor joint be added to static rigid body so that the end of the other rigid body anchor directly coincides with the static rigid body 's linear deflection point and looks more visible. Otherwise the dynamic regress of rigid body will coincide with static rigid body anchor ' s active regression, which results in a linear deviation that is not consistent with the position of the editor when it is running (without prejudice to the result, the same operational effects can be achieved).

<span id="462-角度偏移-angularoffset"></span>

<span id="angular-offset-angularoffset"></span>

#### 4.6.2 Angle offset `angularOffset`

An angle deviation defines the desired angle difference between two rigid body units, and the motor joint tries to rotate the rigid body to the target angle by force and torque, and to maintain the angle as far as possible.

An angle shift starts with the direct direction of the X axis, calculating the angle with a clockwise. This function can be applied to the realization of the effects of a revolving door in a level or of a ping bridge opening, as shown in figure 23-2 of the moving figure:

![Shows the effects of the offset settings and settings, and destroys the angles to the point where they can be restored](/zh/3.1/ide/physicseditor-physics2d-23-2.webp)

(Model figure 23-2)

Here's a detail to be noticed: when power is working on itself, the angle is a clockwise direction. If the power of the power is static, the power is working on the power of the power against the power of the other, the power of the power is working against the timewise angle of the power. The effect is as shown in figure 23-3:

<img src="/zh/3.1/ide/physicseditor-physics2d-23-3.webp" alt="The difference between a static, rigid body and a dynamic rigid body" style="zoom:80%;" />

(Model figure 23-3)

> [!tip]
>
> Because an angle deviation involves the calculation of power and mass. Sets the object of an angle deflection by the object by the object by which a collider must be added, otherwise the angle is not effective.

<span id="463-最大力-maxforce"></span>

#### 4.6.3 Maximum strength `maxForce` 

The most powerful is the size of the maximum force that is applied to the rigid body in motor joints. The most powerful is designed to limit the strength of the rigid body in motor joints to prevent excessive force from destabilizing or causing uncontrolled behavior. When the force is greater than the maximum, the engine automatically pulls off the force, so that it does not exceed the maximum value set.

But if the most robust is too small, it may also lead to other forces not being able to achieve the desired function. The most rational is helping to maintain stability and control over motor bindings.

The effect is shown in figure 23-4.

<img src="/zh/3.1/ide/physicseditor-physics2d-23-4.webp" alt="Compared to the small force with the normal maximum force setting effect" style="zoom:80%;" />

(Mobile figure 23-4)

<span id="464-最大扭矩-maxtorque"></span>

<span id="maximum-force-maxforce-and-maximum-torque-maxtorque"></span>
<span id="maximum-motor-torque-maxmotortorque"></span>

#### 4.6.4 Maximum torque `maxTorque`

The force of the motor joint is linear (pull or pull), whereas torque is the angular force of the rotation of the axis, which rotates the rigid body.

Similar to the strongest, the maximum torque is used to automatically sever the size of the torque when the torque imposed by motor joints exceeds the maximum torque value to ensure that it does not exceed the maximum value set.

The size of the torque affects the speed of rotation, the smallest torque value, and may even lead to a deviation from the angle of the motor. Thus, in order to achieve an angle deviation, it is necessary both to maintain the stability of the rigid body and to allow the torque to rotate.

The effects are shown in figure 23-5.

<img src="/zh/3.1/ide/physicseditor-physics2d-23-5.webp" alt="Compare small to normal maximum torque settings" style="zoom:80%;" />

(Model figure 23-5)

<span id="465-修正系数-correctionfactor"></span>

<span id="gear-coefficient-ratio"></span>

#### 4.6.5 Revised coefficient `correctionFactor`

When the rigid body connected to the motor joints has a position deviation (not on the designated deflection position), the correction factor affects how fast the deviation is corrected, bringing the object back to the desired position.

The range of correction coefficients is between 0-1, which affects the speed of correction of deviations in motor joints, which can be understood as a parameter that controls the speed of response in motor joints. The larger correction factor leads to faster deviations, but causes oscillation. The smaller correction factor leads to slower offsets, but more stable ones.

It allows developer to set a balance of responsiveness to the joints so that the rigid body can move in the desired way without being unstable by excessive correction.

The effects are shown in figure 23-6.

<img src="/zh/3.1/ide/physicseditor-physics2d-23-6.webp" alt="Comparison of coefficients for no oscillation and coefficient settings for oscillation" style="zoom:80%;" />

(Moved figure 23-6)

<span id="47-旋转关节-revolutejiont"></span>

<span id="237-revolving-joint-revolutejiont"></span>

### 4.7 Rotation joint `RevoluteJiont`

> This subsection only presents the features of the spinal joints, other generic features. Please see < <4.1 generic functions of the joints>

Rotation joints allow arigid body to rotate around itself. This joint can configure motors, impose torque to achieve continuous rotations, such as simulation of wheel rotation effects; it can also set angle limits to achieve chain action effects, allowing only a rigid body to rotate within a given range.

<span id="471-启用马达-enablemotor"></span>

#### 4.7.1 Introduction of motors `enableMotor`

After the check **Enable motors**, there are two associated property, motor velocity `motorSpeed` and maximum torque `maxMotorTorque`, as shown in figure 24-1:

![](/zh/3.1/ide/physicseditor-physics2d-24-1.png)

(Figure 24-1)

The maximum torque is usually not set, it is sufficient to use the default value, which is the same function as the motor joint in the previous text.

Key function is motor speed, which directly affects the speed and direction of rotation. This value, combined with torque, allows the spinal joints to generate a continuous rotation.

In addition, positive and negative values of motor speed affect the direction of rotation, which is reversed when negative values are rotated if motor speed is positive, rotation is rounded to clockwise.

The effects of the different speeds and directions are compared with those of the moving figure 24-2:

<img src="/zh/3.1/ide/physicseditor-physics2d-24-2.webp" alt="Three examples, two different positive and one negative." style="zoom:80%;" />

(Model figure 24-2)

<span id="472-角度限制enablelimit"></span>

#### 4.7.2 Angle limits `enableLimit` 

After the check **Angle Limit**, there are also two associated properties with a lower angle of `lowerAngle` and a higher angle limit of `upperAngle`, as shown in figure 24-3:

![](/zh/3.1/ide/physicseditor-physics2d-24-3.png)

(Figure 24-3)

An angle limit consists of a floor and a ceiling from an angle, the floor being the smallest range of perspectives and the ceiling being the largest range of perspectives.

When motors are activated or external force is applied, the joint's rigid body has the freedom to rotate within that angle. The effect is as shown in figure 24-4;

![Demonstrating the limit effect with motor and gravity without motors](/zh/3.1/ide/physicseditor-physics2d-24-4.webp)

(Mobile 24-4)

<span id="48-平移关节-prismaticjoint"></span>

<span id="238-translation-joint-prismaticjoint"></span>

### 4.8 Transfer joints `PrismaticJoint`

> This subsection only presents the features of the moving joints, other generic sections. Please see < <4.1 common functions of the joints>

The transversal joint is also referred to as the prism joint, which is translated directly from the English name "Prismatic Joint" in Box2D and derives from the parallel geometric properties of the sides of the prism. The term "convergence joint" describes more intuitively the physical movement allowed by the joint – that is, the straight line along a particular axis.

Moreover, in understanding its working principles, the flat joints can be similar to linear thrusts in motors, representing the corner wobbles in motors as opposed to the rotor joints (RevoluteJoint). This comparison helps us to understand the different types of joints and their functions: the spinning joints allow the rigid body to rotate around a point, like the corner movements generated by motors; the smoothing joints limit the linear flat moves along a direction, similar to the straight motion applied by motors. 

Thus, although two trigid body units have two characteristics that can only be carried out in parallel and in a specific straight direction, we prefer to use the term "stemperate joint" because it more graphically reflects the primary role of the joint.

<span id="481-平移方向angle"></span>

#### 4.8.1 Shifting direction `angle`

The direction of shift is the direction in which the joint can only move in which direction, in which angle. For example, 0 degrees means the horizontal direction to the right, 90 degrees means the vertical direction to the bottom, 180 degrees means the horizontal direction to the left, using the angle of the clockwise as a point of direction. The effect is as shown in figure 25-1:

![A few different angles after the launch of Madali.](/zh/3.1/ide/physicseditor-physics2d-25-1.webp)

(Moved figure 25-1)

<span id="482-启用马达enablemotor"></span>

<span id="start-the-motor-enablemotor-motor-speed-motorspeed"></span>

#### 4.8.2 Launch of the motor `enableMotor`

After the check `Enable Motor`, there are two associated property, motor velocity `motorSpeed`, maximum force `maxMotorForce`, as shown in figure 25-2:

![](/zh/3.1/ide/physicseditor-physics2d-25-2.png)

(Figure 25-2)

The strongest is usually not set, and the use of the desired value is sufficient, which is consistent with the motor joints in the previous text.

The key property is motor speed, which directly affects the speed and direction of the movement. The greater the absolute value of motor speed, the faster it moves, usually set to positive, and if negative values are set, it moves in the opposite direction.

The effects of different speeds and directions are compared in figure 25-3:

![Three examples, two different positive and one negative.](/zh/3.1/ide/physicseditor-physics2d-25-3.webp)

(Movement 25-3)

<span id="483-平移限制enablelimit"></span>

#### 4.8.3 Diffusion limits `enableLimit`

After the check `Translation Limits`, there are two associated property, the flat limit `lowerTranslation` and the flat ceiling `upperTranslation`, as shown in figure 25-4:

![](/zh/3.1/ide/physicseditor-physics2d-25-4.png)

(Figures 25-4)

Similar to the rotational joints, the scale of the shift is subject to a floor and a ceiling, with a limit in pixels.

Move the lower limit `lowerTranslation` is the shortest distance from ancor `anchor`. When moving, the lower limit is the starting point.

The upper limit of the movement `upperTranslation` is the maximum distance from ancor `anchor` and, after reaching the limit, does not exceed the limit, regardless of how much motor capacity is set.

The floor and ceiling, even if the motor is not activated, will be affected by this restriction.

The comparison effect between the lower limit and the upper limit is shown in the animation 21-4.

![When no joints are set, understand the scope of the lower and upper limits by drawing the mouse joints](/zh/3.1/ide/physicseditor-physics2d-25-5.webp)

(Movement 25-5)

<span id="49-齿轮关节-gearjoint"></span>

### 4.9 Coar joints `GearJoint`

> This section only presents the features of gear joints, other generic sections. Please see < <4.1 generic functions of the joints>

The gear joint is a type of joint that simulates the effect of the two gear connections and can be used to connect the movement of the two joints through a proportional relationship.

<span id="491-绑定关节joint"></span>

<span id="239-gear-joint-gearjoint"></span>

<span id="2310-wheel-joint-wheeljoint"></span>


#### 4.9.1 Tie joints `joint`

The gear joint, unlike other joints, is not tied to the rigid body, but to two joints, as shown in figure 26-1. Moreover, the type of joint can only be rotational (RevoluteJoint) or smoothing (PrismaticJoint).

![](/zh/3.1/ide/physicseditor-physics2d-26-1.png)

(Figure 26-1)

<span id="齿轮关节应该添加在哪个节点上"></span>

##### Where should the gear joint be added to?

For gear joints, it is not directly connected to any rigid body, but rather to the movement and restraint by connecting to two other joints (1 and 2 joints). So it doesn't matter which node is added to the gear joint, which is the key point is which joints 1 and 2 are affected by which node objects are affected. Normally, it is suggested to be added to a joint 1 or 2 object, or to their father.

<span id="被连接的关节有什么要注意的"></span>

##### What's to be noticed about the joints that are connected?

- The choice of a joint between joints 1 and 2 has no sequential effect, as long as it is either a rotating joint or a moving joint, and the other joint types should not be applied to the gear joint.
- Because neither spin nor move joints can set a connection to other rigid body, the connection between joint 1 and joint 2 is dependent on the actual need.
- If Madali is needed, and although a Madali can be set up for both joints, normally **Only one joint has a Madali.** is a better option. This is because of the potential conflict between the two margaritas, which can destabilize the movement of the gear joints.

The basic process for gear joint settings is demonstrated in moving figure 26-2:

![In order to reduce the size of the motion map, add joints and set motors to the core, and then run the base process to demonstrate it.](/zh/3.1/ide/physicseditor-physics2d-26-2.gif)

(Model figure 26-2)

<span id="492-齿轮比率-ratio"></span>

<span id="movement-ratio-ratio"></span>

#### 4.9.2 Rat ratio `ratio`

The gear ratio is the coefficient that determines the movement of two joints connected by gear joints. When you set a gear ratio, which is equivalent to a "exchange rate" that defines a rotation or a shift. For example, a rotor joint is connected to a moving joint through a gear joint, and a specific gear ratio is set. This ratio determines how far each rotation of a rotor joint would lead to a smoothing of the joint, and vice versa.

- **Positive**: If the gear ratio is positive, this means that two joints will be rotated or moved in the same direction (i.e. a clockwise rotation of one joint would result in a corresponding movement or rotation of another joint at a positive rate).

- **Negative**: If the gear ratio is negative, this means that two joints will rotate or move in the opposite direction (i.e. a clockwise rotation of one joint would result in a corresponding negative ratio of the other joint moving or rotating in reverse).

The effects are shown in figure 26-3.

![Ratio of positive to negative, effect](/zh/3.1/ide/physicseditor-physics2d-26-3.webp)

(Movement 26-3)

<span id="410-轮子关节wheeljoint"></span>

### 4.10 Wheel joints `WheelJoint`

> This section only presents the features of wheel joints, other generic sections. Please see < <4.1 generic functions of joints>

Wheel joints are joints that can simulate vehicle wheels and hang systems. They allow an object to move on another object with a fixed axial direction, while also enabling it to bounce back along the axial springs. Wheel joints are widely used to simulate vehicle dynamics, such as motorbikes, cars, etc., in games. The wheel joints can easily achieve complex motor moves such as smoothing, jumping and bending of vehicles.

<span id="4101-启用马达-enablemotor"></span>

#### 4.10.1 Launch of the motor `enableMotor`

The use of motors, as described above, is exactly the same as the use of basics, and here we will only mention some of the points that require attention.

Since wheel joints are usually used to simulate vehicles, we usually connect multiple wheels to the same body. For example, the other member of the two wheel joints of the motorcycle is connected to the same body.

It is important to note that we keep at least one wheel running motors to simulate the driving power of vehicles, but we do not need all wheels to enable motors, which is equivalent to whether the motorcycle is a rear-wheel drive or a front-wheel drive. Of course, it is also allowed if you need a full-wheel drive (all wheels running motors).

The effects are shown in figure 27-1.

![A comparison of different wheel-driven effects](/zh/3.1/ide/physicseditor-physics2d-27-1.webp)

(Model figure 27-1)

<span id="4102-弹性方向-angle"></span>

#### 4.10.2 Flexible orientation `angle`

Flexible direction is an angle value that defines the flexible motion direction of the simulator, that is, the direction in which the wheels can be compressed and extended as springs, such as 0 degrees to the right along the X axis and 90 degrees to the lower direction along the Y axis.

> More flexible orientations combined with mobility restrictions

<span id="4103-移动限制-enablelimit"></span>

#### 4.10.3 Movement restrictions `enableLimit`

A flexible direction is set to define only the simulator's spring direction, and, after the movement limit ticking, the range of moves in this direction is defined. As figure 27-2 shows:

![](/zh/3.1/ide/physicseditor-physics2d-27-2.png)

(Figure 27-2)

This range is a linear range based on flexible direction and anccher position.

When running, if we tick the drawing joint, we can visualize the moving range as shown in figure 27-3:

![](/zh/3.1/ide/physicseditor-physics2d-27-3.png)

(Figure 27-3)

With this range, we can climb up and land, and the visual sense of the simulator effect is more stable when it is limited by the range. Otherwise, it may have an unrealistic elastic effect. The contrast effect is shown in figure 27-4:

<img src="/zh/3.1/ide/physicseditor-physics2d-27-4.webp" alt="Compare the effect of limiting and unrestricted hanging shocks" style="zoom:80%;" />

(Mobile figure 27-4)

> The effect of the suspension is also matched by the vibration frequency, which can be affected by both low and high.

If the upper limit of movement is zero and the lower limit of movement is zero, the effect of the suspension cannot be achieved even if the direction is flexible. The contrast effect is shown in figure 27-5:

<img src="/zh/3.1/ide/physicseditor-physics2d-27-5.webp" alt="Compare normal limits to upper limit to zero effect" style="zoom:80%;" />

(Model figure 27-5)

<span id="五总结与关联文档"></span>

## V. Summing up and association documents

This document has now completed the introduction to 2D Physics Component, which can visualize the effects of physics (e.g. collisions, joints) in IDE.

However, to achieve a complete physical game or interactive product. It is not enough with the knowledge described here, but also with the logic of interaction, so we need to master the physical collisions that are written by the Script, as well as in the script, so that, through proper handling of collision events, we can provide accurate physical feedback or achieve specific logical effects at the appropriate time when physical collisions occur.

In addition, the 2D physics-related settings of Project Settings need to be familiar with the developer, which helps to deepen the understanding and control of physics, and the document links provided below, in the hope that they will help you to gain a better understanding of physics.

<span id="关联文档链接"></span>

<span id="points-to-note-about-wheel-joints"></span>

#### Links to associated documents:

[Script - Physical Collision Event](/basics/common/component/#221-physics-events)

[Project Settings - 2D physics](/basics/ide/projectsettings/) 

[Custom physics english](/3d/advanced/customphysicsengine/)
