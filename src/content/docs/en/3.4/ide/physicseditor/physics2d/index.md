---
title: "2D physics"
description: "This article deals with all the contents of the 2D Physico-IDE visualizing editing, i.e., physical configuration and effect can be achieved by visualization without the need to write a line of code."
slug: "ide/physicseditor/physics2d"
---

<span id="layaair3-ide可视化2d物理编辑详解"></span>

<span id="detailed-explanation-of-layaair3-ide-visual-2d-physical-editing"></span>


## LayaAir3 - IDE visualizing 2D physical editing details

> Author : Charley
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

Furthermore, the length conversion ratio is open in Project Settings, and the developer can adjust autonomously to the actual needs of the project, as shown in figure 1-1:

![](/zh/3.4/ide/physicseditor-physics2d-1-1.png)

(Figures 1-1)

> This is different from the original version of Box2D physics engine and Layaair3.1, and the old users who used the old version of the engine should pay attention.

<span id="二物理组件"></span>

## II. Physics

The 2D physics system contains the following components, clicking on links to view the detailed documents of the components:

<span id="21-碰撞器组件"></span>

<span id="21-add-rigid-body-component"></span>


### 2.1 Collisioner

| component | illustrate |
| --- | --- |
| [rigid body  RigidBody](/ide/component/physics2d/rigidbody/) | Dynamic or kinetic body, inherited from `ColliderBase`, objects used for stress. |
| [Static Collider StaticCollider](/ide/component/physics2d/staticcollider/) | Static physical objects, inherited from `ColliderBase`, used for non-movable objects such as the ground, walls, etc. |

<span id="22-关节组件"></span>

<span id="22-rigid-body-type-type"></span>


### 2.2 joint

| component | illustrate |
| --- | --- |
| [Distance joint DistanceJoint](/ide/component/physics2d/distancejoint/) | Keep a distance between the two rigid body ancor. |
| [Mouse joint MouseJoint](/ide/component/physics2d/mousejoint/) | Constraint to keep the rigid body following the mouse |
| [Welding joint WeldJoint](/ide/component/physics2d/weldjoint/) | Stare two rigid body together, keep the relative position and angle constant. |
| [Slider joint PulleyJoint](/ide/component/physics2d/pulleyjoint/) | Simulate the slider system, one of the rigid body drops when the other goes up. |
| [Mada joint MotorJoint](/ide/component/physics2d/motorjoint/) | Specify the relative position and angle between two rigid body, maintained by force and torque |
| [Rotation joint RevoluteJoint](/ide/component/physics2d/revolutejoint/) | Allow rigid body to rotate around anchoor, configure motors and angle limits |
| [Move joints PrismaticJoint](/ide/component/physics2d/prismaticjoint/) | Restrict Rigid body Moves a straight line along a particular axis |
| [Roar joint GearJoint](/ide/component/physics2d/gearjoint/) | Connect two joints, simulate gear transfer. |
| [Wheel joint WheelJoint](/ide/component/physics2d/wheeljoint/) | Simulate vehicle wheels and hang systems |

<span id="三碰撞形状-shapes"></span>

## III. Collision shape `shapes`

The original independent collider component(`BoxCollider`, `CircleCollider`, `PolygonCollider`, `ChainCollider`, `EdgeCollider`) has been removed and the collision shape (Shapes) has been used uniformly to define the collision area as shown in figure 3-1.

![](/zh/3.4/ide/physicseditor-physics2d-3-1.png)

(Figure 3-1)

<span id="31-碰撞形状与刚体的关系"></span>

<span id="31-relationship-between-collision-body-and-rigid-body"></span>

<span id="31-ontriggerenter"></span>


### 3.1 Relationship of collision shape to rigid body

Collision shapes are used to define the area in which an object is performing the process in the physical world.

**rigid body**（`RigidBody` or)**Static Collider**（`StaticCollider` is the vehicle of a collision shape, which defines the physical properties of the object (e.g. the rigid body type, gravity, velocity, etc.)**Collision shape**The geometry of the collision area and the physical properties (e.g. density, friction, etc.) when interacting with other objects are defined.

In the physical world, collision shapes, no collision shapes and no collision effects can be produced only by the rigid body.

Both `RigidBody` and `StaticCollider` have `shapes` compliance (type `Physics2DShapeBase[]`) for the mount of collision shapes. The base class for collision shapes is `Physics2DShapeBase`, with specific shape types including the following, as shown in Figure 3-2:

| Shape Class | illustrate |
| --- | --- |
| `BoxShape2D` | Rectangular collision shape, size by `width` and `height` |
| `PolygonShape2D` | Polygonal collision shape, supported only by convex polygons, with 3-8 vertexes |
| `CircleShape2D` | Round collision shape, set radius by `radius` |
| `ChainShape2D` | A chain collision shape, made up of a series of segment connections |
| `EdgeShape2D` | Edge impact shape, line segment between two endpoints |


![](/zh/3.4/ide/physicseditor-physics2d-3-2.png)

(Figures 3-2)

A `RigidBody` or `StaticCollider` can have multiple collision shapes, but only one of the render node objects can have one `RigidBody` or `StaticCollider` component.


<span id="32-碰撞形状基类属性"></span>

<span id="32-collider-base-class-properties"></span>

<span id="32-ontriggerstay"></span>


### 3.2 Collision shape matrix type

All collision shapes are inherited from the base `Physics2DShapeBase` with a common base type.

So let's start by introducing the generic base type and later by presenting the unique properties of each collision shape.

<span id="321-偏移量-x-y"></span>

<span id="321-offset"></span>


#### 3.2.1 Offsets `x` `y`

The deviation of the collision shape is the deviation of the shape from the node coordinates to which it belongs. The XY default value is zero and is consistent with the node coordinates, as shown in Figure 3-3.

 ![](/zh/3.4/ide/physicseditor-physics2d-3-3.png)

(Figures 3-3)

<span id="322-过滤数据"></span>

<span id="322-friction-coefficient-friction"></span>


#### 3.2.2 Filtering data

Each collision shape can control the impact filter by means of a collision group, a collision type and a collision mask to determine which objects can and cannot collide.

**Collision group `group`**

Each collision shape can be assigned an integer collision-group index. The group index determines whether two collision shapes can collide.

The rules for collision groups are as follows:

- If both collision shapes have the same positive collision-group index, they always collide.

- If both collision shapes have the same negative collision-group index, they never collide.

- If both group indices are 0, or the group indices differ, collision detection is determined by the collision categories and masks.

**Collision category `category`**

A collision category specifies which classification a collision shape belongs to. The category value is normally a power of 2, ranging from [1, 2^31], for a maximum of 32 different collision categories.

| Index | 2^N | Index | 2^N | Index | 2^N | Index | 2^N   |
| ---- | -------- | ---- | -------- | ---- | -------- | ---- | ---------- |
| 0    | 1        | 8    | 256      | 16   | 65536    | 24   | 16777216   |
| 1    | 2        | 9    | 512      | 17   | 131072   | 25   | 33554432   |
| 2    | 4        | 10   | 1024     | 18   | 262144   | 26   | 67108864   |
| 3    | 8        | 11   | 2048     | 19   | 524288   | 27   | 134217728  |
| 4    | 16       | 12   | 4096     | 20   | 1048576  | 28   | 268435456  |
| 5    | 32       | 13   | 8192     | 21   | 2097152  | 29   | 536870912  |
| 6    | 64       | 14   | 16384    | 22   | 4194304  | 30   | 1073741824 |
| 7    | 128      | 15   | 32768    | 23   | 8388608  | 31   | 2147483648 |

LayaAirIDE provides visual collision-group definitions. When a category is assigned a group name, the IDE converts it to the corresponding power of 2. As shown in Figure 3-4, Default is 2^0 (value 1), group ID 1 has value 2, and group ID 2 has value 4.

![](/zh/3.4/ide/physicseditor-physics2d-3-4.png)

(Figures 3-4)

If we want to set collision categories by code, it is easier to pass values based on biting, in a way similar to the IDE setting. Collision shapes are accessed and filtered by `filterData` profile (type `FilterData`). Example code:

```typescript
//Specify the type of collision (group) to which the xxx collision shape belongs by code
let filter = xxx.filterData;
filter.category = 1 << 3; // 2^3 = 8, corresponding to group ID 3 in the IDE
xxx.filterData = filter;
```

**Collision mask `mask`**

Collision mask is used to specify which type of collision shape the current collision shape may collide with other collision shapes.

The LayaAirIDE settings are also very intuitive. Directly specify in the option which collision groups you want to collide with, either single or multiple, as shown in figure 3-5.

![](/zh/3.4/ide/physicseditor-physics2d-3-5.png)

(Figures 3-5)

Except for the designation of custom collision groups, figure 3-5 top `Nothing` That means there is no collision with any of the subgroups.`Everything` means that a collision can occur with any of the groups.

The rationale for the masked collision rule is:

When the collision category and collision mask of two shapes are combined using bitwise AND:

- **A nonzero result permits a collision.**
- A result of 0 prevents a collision.

For example, **collision category 2** (binary 10) and **collision mask 3** (binary 11).

The binary `bitwise AND` operation, as shown in diagram 3-6:

![](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-1-ed42d783.png)

(Figures 3-6)

As shown in Figure 3-6, bitwise AND returns binary 10, or decimal 2 (nonzero), so a collision is permitted.

The developer can also be calculated directly by decimal numbers in the Devtools control table through the `&` operator, intuitive understanding of collision relationships, as shown in figure 3-7:

![](/zh/2.x/layaair-ts/ide-use-ide-rigidbodygroup-2-b1617990.png)

(Figures 3-7)

The meaning of the mask default value -1:

The collision mask in IDE is `Everything`, and the value in the code is -1,

Performing a bitwise AND between -1 (all binary bits are 1) and any power of 2 returns that power itself, a nonzero value, so a collision is permitted.

So, by default, all collision categories (groups) can collide.

Specify a mask for collision targets:

To select a specific collision category as a target, assign that category’s value to the collision mask.

Sometimes, we need to assign a common collision mask to multiple collision categories (different collision shapes).

There can be very visual settings in IDE, but there can also be in the code based on intuitive settings for biting operations.

The sample code is as follows:

```typescript
let filter = xxx.filterData;

//Directly specify the shape of a xxx collision that could collide with a collision class (group)
filter.mask = 1 << 2;  //Collision only with cluster ID 2 (value 4)

//By bit or by type, specify the shape of the xxx collision that can collide with multiple collision categories (groups)
filter.mask = (1 << 1) | (1 << 2) | (1 << 5); //Only collisions with cluster IDs 1, 2 and 5

//Specifying the xxx collision shape by a different or by an operation, which categories (groups) can not collide, and all other categories (groups) can collide.
// XOR -1 with a power of 2, then AND the result with that same power of 2: the result is 0, so a collision with that group is excluded.
filter.mask = -1 ^ (1 << 3) ^ (1 << 6);  //No collisions with clusters 3, 6 except for groups 3 and 6.

//When settings are complete, the filter data is given a collision shape
xxx.filterData = filter;
```

<span id="323-密度-density"></span>

<span id="323-recovery-coefficient-restitution"></span>

<span id="324-density-density"></span>


#### 3.2.3 Density `density`

The density property defines the mass per unit area of ​​an object. The role of density is that it can affect multiple physical properties in the game, such as mass, inertia, buoyancy, etc.

> In reality, density is the ratio of the mass of the object to its size. But in a two-dimensional world, because of a missing dimension, size is used instead of volume to simplify calculations.

The density value can be zero or a positive number. If it is zero, the mass will be zero regardless of the area of ​​the shape. This will cause the physical response to be similar to a static rigid body and will not be affected by external forces or gravity.

Density values are usually positive and the density values are larger, the greater the mass of the same area. Excessive density can cause instability in the behaviour of the object, while excessive density can lead to a high mass of the object and a greater calculated consumption. Reasonable densification is essential for achieving a realistic physical simulation, with a default value of 10. The comparative effect of different densities is shown in figure 3-8:

<img src="/zh/3.0/ide/physicseditor-physics2d-12-4.webp" alt="Intensity is 0, default value, larger collisions" style="zoom:67%;" />

(Animation 3-8)

> When multi-object stacks are created, similar density is recommended, which would make stacks more stable.



<span id="324-恢复系数-restitution"></span>

#### 3.2.4 Recovery factor `restitution`

The coefficient of restitution is a property that describes the elasticity of an object during a collision. We can imagine playing table tennis, basketball, etc., and using the recovery properties to make them pop or bounce.

Specifically, the restoration factor indicates the ratio of the rate of ejection of the object to the rate before the collision. When two objects collision, the relative velocity between them affects the result of the collision. If the recovery factor is 1, it means that the collision is fully elastic, the object rebounds at the same rate, and if the recovery factor is 0, it means that the collision is inelastic, the object ceases after the collision.

<img src="/zh/3.0/ide/physicseditor-physics2d-12-3.webp" alt="A comparison effect map with elasticity" style="zoom:67%;" />

(Animation 3-9)

<span id="325-恢复阈值-restitutionthreshold"></span>

#### 3.2.5 Restoration thresholds `restitutionThreshold`

The recovery threshold is the level of compliance on the collision shape `Physics2DShapeBase`, which controls the lowest impact speed at which the recovery factor is effective.

The recovery factor is effective only if the collision rate exceeds the threshold (the object produces a elastic rebound). Collision below this speed will not have a rebound effect, which will help to avoid the unnatural micro-bulk of the object during a low-speed collision.


<span id="326-摩擦系数-friction"></span>

<span id="326-label-label"></span>


#### 3.2.6 Friction factor `friction`

The coefficient of friction is a dimensionless ratio that describes the relative sliding resistance between two contact surfaces and is defined as the ratio of the friction force to the normal force on the two surfaces.

In game development and physics simulation, the friction coefficient is used to ensure the realism and accuracy of object movement. Commonly used values ​​are between 0 and 1, with 0 indicating no friction and 1 indicating strong friction.

For very smooth surfaces (e.g. ice surfaces), friction coefficients may be close to 0.01; for exposed surfaces in daily life, such as rubber and dry surfaces, friction coefficients may be between 0.1 and 1; and the effects of different friction coefficients are illustrated in figure 3-10.

<img src="/zh/3.0/ide/physicseditor-physics2d-12-2.webp" alt="The same force, the friction coefficient 0 and several other values, for example, three squares that slide from the slope at the same time" style="zoom: 67%;" />

(Animation 3-10)

<span id="327-是否为传感器-issensor"></span>

<span id="325-whether-it-is-a-sensor-issensor"></span>


#### 3.2.7 Whether to be a sensor `isSensor`

When the interactive logic is to determine whether two collision shapes are colliding, there is no need for a collision reaction. This can be done by sensors.

After checking this attribute and setting it as a sensor, collision events with other objects can be detected, but there will be no physical collision impact on these objects.

For example, it can be used to detect whether a character reaches a certain area to cause a change in game behavior, or to trigger specific effects such as sounds and animations.

Whether to set the different effects of the sensor, as shown in moving figures 3-11:

<img src="/zh/3.0/ide/physicseditor-physics2d-12-5.webp" alt="Set up comparison with impact feedback without setting sensors" style="zoom:67%;" />

(Animation 3-11)

<span id="328--编辑碰撞形状"></span>

<span id="327-edit-collider-shape"></span>


#### 3.2.8 Edit collision shapes

Click on the edit collision shape to enable the impact shape to enter visual editing in the landscape panel, deflect or change the width of its overall position, mouse out of the collision shape and node range, edit mode exits automatically, and edits again need to click on the button again. The demonstration effect is shown in figure 3-12:

![Click on the edit button and make an operation demo](/zh/3.4/ide/physicseditor-physics2d-3-12.webp)

(Moved figures 3-12)

<span id="33-矩形碰撞形状-boxshape2d"></span>

<span id="33-rectangular-collider-boxcollider"></span>

<span id="33-ontriggerexit"></span>


### 3.3 Rectangular collision shape `BoxShape2D`

> The public propity note above `碰撞形状基类属性` is not repeated in this section.

<span id="331-宽高-width-height"></span>

<span id="331-width-and-height-size"></span>


#### 3.3.1 Width `width` `height`

Rectangular collision shapes are enclosed four-sided four-sided collision frames with a straight angle.

Width is the unique property of the collision shape, which changes the size of the collision shape by setting it up, as shown in figures 3-13.

![](/zh/3.4/ide/physicseditor-physics2d-3-13.png)

(Figures 3-13)

<span id="332-自动适配大小-autofit"></span>

<span id="332-automatic-adaptation-of-size-autofit"></span>

<span id="352-automatic-adaptation-size-autofit"></span>


#### 3.3.2 Auto-adaptation `autoFit`

The size of the collision shape does not automatically follow the change in the width of the node to which the collision shape belongs.

Automatically fit size means that the width of node is set by the button to the width of the collision shape. As shown in Figure 3-14.

![](/zh/3.4/ide/physicseditor-physics2d-3-14.png)

(Figures 3-14)

<span id="34-圆形碰撞形状-circleshape2d"></span>

### 3.4 Circle collision shape `CircleShape2D`

> The public propity note above `碰撞形状基类属性` is not repeated in this section.
>

<span id="341-半径-radius"></span>

<span id="351-radius-radius"></span>


#### 3.4.1 Radius `radius`

A circular collision shape is used to simulate the impact area of a circular object. It is usually a closed circle box with a central point and a radius.

And...**Radius**It is the circle pattern that is unique to a round collision shape, the size of which is controlled by a radius, the greater the radius, the larger the circle frame of the collision shape. The effect is as shown in Figure 3-15:

![Slide modified radius value, effect of changing size of circle collider](/zh/3.4/ide/physicseditor-physics2d-3-15.png)

(Figures 3-15)

<span id="342-自动适配大小-autofit"></span>

#### 3.4.2 Auto-suit size `autoFit`

The automatic size of the round collision shape is different from the rectangular collision shape.

After clicking Auto Adapt Size, not only will half of the shortest side of the node width and center be used as the radius, but the anchor point value of the node will also be modified to 0.5.

This has the advantage of not using the top left corner of node as a focal point, making it more compatible with the usual demand for circular collision shapes. The effects are shown in figures 3-16.

![Automatically fit the size, then modify the width, then specify the size, show the radius fit, and then modify the radius to see the effect of the modified anchor](/zh/3.4/ide/physicseditor-physics2d-3-16.png)

(Figures 3-16)

<span id="35-多边形碰撞形状-polygonshape2d"></span>

<span id="35-circular-collider-circlecollider"></span>


### 3.5 Polygon Collision Shapes `PolygonShape2D`

> The public propity note above `碰撞形状基类属性` is not repeated in this section.

<span id="351-多边形点数据集的设置datas"></span>

<span id="361-settings-of-polygon-point-data-set-datas"></span>


#### 3.5.1 Settings for polygonal point data sets `datas`

Polygonal collision shapes are used to indicate a condensed object consisting of multiple vertexes. The number of vertexes cannot be less than three and not more than eight. Polygon collision shapes can be used to simulate objects of various plane shapes, such as boxes, triangles or other polygonal shapes. Click on `point data set` right side point data list buttons, which can set the coordinates of each vertex (XY, as shown in figure 3-17.

![](/zh/3.4/ide/physicseditor-physics2d-3-17.png)

(Figures 3-17)

> Polygon collision shapes must form a condensed shape, and if they must be dented, they can be combined by multiple impact shapes, and the forced setting of dents may lead to inaccurate or incorrect collision results.
>

<span id="352-可视化设置点数据集"></span>

#### 3.5.2 Visualize the set of setup points

In addition to accurately setting the data in the pop-up window, we can also visually edit the vertices, or first visually edit the rough basic shape, and then accurately correct it in the data set pop-up window.

Enter the visual editing collision state, first click on the top of `编辑碰撞形状` and enter the editing mode of the collision shape. The left mouse button will be used to change the position of the top point by pressing the top point drag.

If you want to add a vertex, you can hold it. `ctrl` Left mouse button collide to the edge of the shape.

If you want to delete the top, you can hold it. `Alt` Left mouse button collides to the top of the shape.

The effects are shown in figure 3-18.

![Demonstration of actions to change the top position, increase the top, remove the top](/zh/3.4/ide/physicseditor-physics2d-3-18.gif)

(Moved figures 3-18)

<span id="36--链形碰撞形状-chainshape2d"></span>

<span id="36-polygon-collider-polygoncollider"></span>


### 3.6 Chain collision shape `ChainShape2D`

> The public propity note above `碰撞形状基类属性` is not repeated in this section.

<span id="361-链形碰撞形状与多边形碰撞形状的主要差异"></span>

<span id="371-the-main-differences-between-chain-collider-and-polygonal-collider"></span>


#### 3.6.1 Main differences between chain collision shapes and polygonal collision shapes

If the chain collision shape is closed, buildild comes out of a polygon that looks exactly the same as the polygon collision shape, and is composed of multiple vertexes.

However, regardless of whether or not the chain collision shape is closed, the collision shape is not of a size, quality, gravity or impact, which is completely different from the characteristics of the polygon collision shape.

So, chain collision shapes are usually used in static collisionors. They are used to create irregular or complex surfaces, such as mountain contours or multi-line paths.

Moreover, in the Box2D engine, collisions occur between at least one side with an area shape, while chain collision shapes are clearly absent, i.e., collision shapes can collide with other physical shapes (rectural, circular, polygon), but do not collide with the physical collision shapes (chain collision shape and edge collision shape).

<span id="362-链形点数据集的设置datas"></span>

<span id="372-settings-of-chain-point-data-set-datas"></span>


#### 3.6.2 Set-up of chain point data sets `datas`

Chain collision shapes are usually formed by a series of lines connected to a vertex, forming an open or closed chain. This structure does not fill an intermediate area, it defines only the boundary of the object.

The data set of chain collision shapes is set in the same way as the polygon, clicking on the point data list button of `point data set` right side, setting the coordinates of each top point through the window panel, which is no longer a map.

Highlights that the chain collision shape consists of a line of at least 2 points, usually 3 or more. The chain collision shapes cannot be intertwined. As figure 3-19 shows.

![](/zh/3.0/ide/physicseditor-physics2d-16-1.png)

(Figures 3-19)

> The self-intersection would make it difficult to determine the exact conduct of the collision and it would be impossible to distinguish clearly which part should be above or below the other part.

<span id="363-可视化设置点数据集"></span>

<span id="362-visualizing-set-point-dataset"></span>

<span id="373-visualizing-set-point-dataset"></span>


#### 3.6.3 Visual setting point data sets

As with polygonal collision shapes, in addition to accurate set-up data in windows, we can visualize the top of the edit, or pre-visualize the base shape, and then correct it precisely in the dataset windows.

Enter the visual editing collision state, first click on the top of `编辑碰撞形状` and enter the editing mode of the collision shape. The left mouse button will be used to change the position of the top point by pressing the top point drag.

If you want to add a vertex, you can hold it. `ctrl` Left mouse button collide to the edge of the shape.

If you want to delete the top, you can hold it. `Alt` Left mouse button collides to the top of the shape.

Note that since the object of a chain collision shape is only the line segment itself, and even a closed chain collision shape does not fill the interior, in editing mode, only the drag shift and the top addition/ deletion of the segment can be performed. Once you leave the width of the object, you can leave the editing mode as long as you do not click on the segment. Therefore, edit within node as much as possible.

The effects are shown in figure 3-20.

![Demonstration of changes to top position, additions to top, removal of top, clicking non-linear parts in node external shape away from editing mode](/zh/3.4/ide/physicseditor-physics2d-3-20.gif)

(Moved figures 3-20)

<span id="364-闭合loop"></span>

<span id="374-closing-loop"></span>


#### 3.6.4 Closure `loop`

Although chain collision shapes are usually used to create open, closed shapes, such as roads or the edges of rivers.

But there will also be a closed demand, for example, for all collision feedback to occur only within a rectangular zone or in circular lakes, to use the closed function of the engine to handle a complete chain collision shape without manual connection between the beginning and the end point, which not only improves the efficiency of the work but also reduces the likelihood of error, and preserves the consistency and accuracy of physical simulations.

The different effects of the ticking up are shown in figure 3-21:

![Check-and-not-tick closed effects](/zh/3.4/ide/physicseditor-physics2d-3-21.webp)

(Model figures 3-21)

<span id="365-反转数据reversaldata"></span>

<span id="375-reverse-data-reversaldata"></span>


#### 3.6.5 Reverse data `ReversalData`

Because the chain collision shape is one-sided, i.e., the direction of the line leads to a collision. The order of the top points is important and it determines the direction of the collision (the direction of the line).

When the top of the chain collide shape is sorted backwards, the line is internal. When the top is sorted in a timewise direction, the line is external.

As figure 3-22 shows, the left side goes in the direction of the French line, and it goes right through it, and it's impossible to get out. Right side, it goes against the direction of the French line, and it goes into collisions, and it's impossible to get in.

![](/zh/3.1/ide/physicseditor-physics2d-16-4.png)

(Figures 3-22)

And we're going to move to the 3-23 intuitive sense of the impact effects of the ball when a closed chain collide collide at the top of the shape is sorted into a closed area in reverse timewise.

![Falling into from the outside, and then falling back inside.](/zh/3.1/ide/physicseditor-physics2d-16-5.webp)

(Model 3-23)

When the dome is sorted around the clockwise, the collision is in the opposite direction and the effects are shown in figure 3-24.

![At the same time, a few objects, some falling from the inside, rebounding and some directly from the outside, were unable to enter.](/zh/3.1/ide/physicseditor-physics2d-16-6.webp)

(Model figures 3-24)

Some developer might want to know how to judge if the chain collision shape is not closed.

In fact, it is the theory above that whether or not to close depends on whether the top counter-clockwise or clockwise ranking is relevant. The example above is merely because when closing, a more visual explanation and understanding of counter-clockwise and clockwise sorting characteristics are shown. For example, moving figures 3-25 show the impact of an unbroken collision.

![At the same time, two types of unenclosed collision effects are demonstrated, one on the opposite-clockwise right opening and the other on the left opening of the clockwise opening.](/zh/3.1/ide/physicseditor-physics2d-16-7.webp)

(Model figures 3-25)

This example, whether closed or not, clearly identifies the direction of the counterclockwise, and how do you judge when the chain collision shape is close to a straight horizontal line?

In fact, it is still the same. The key point is that clockwise starts from left to right and counterclockwise starts from right to left.

When the starting vertex to the final vertex, the direction is from left to right, even if there is no surround and it is horizontal, it is also a clockwise direction, the normal is downward, and collision will only occur from top to bottom.

On the other hand, the right to the left, the opposite of the clockwise direction, the French line up, and the bottom to the bottom. The effects are shown in figures 3-26.

<img src="/zh/3.1/ide/physicseditor-physics2d-16-8.webp" alt="Demonstrate collision effects on both sides of a near horizontal line" style="zoom:80%;" />

(Model figures 3-26)

By way of example above, we can actually fully understand the single-sided collision of chain collision shapes, which is directly related to the ranking of the top points.

The function of reversing data is to reversely rearrange the vertex data, that is, the shape of the chain remains unchanged, but the order of the vertices is reversed. The effect is to directly change the normal direction and change the collisionable direction.

<span id="37-边缘碰撞形状-edgeshape2d"></span>

<span id="37-chain-collider-chaincollider"></span>


### 3.7 Marginal collision shape `EdgeShape2D`

> The public propity note above `碰撞形状基类属性` is not repeated in this section.

The edge collision shape is the collision shape of a segment of a line between the two endpoints. It is mainly used to indicate the boundary of the terrain or other surfaces that do not need to be filled. Because it has no size, no mass-related calculations are performed.

The collision shape, like a chain collision shape, is not large in size, is of no quality, is not subject to gravity or force, and produces physical feedback of force, so it is usually used in static collisionors.

But the shape of the collision with the chain can be very different from the combination of several segments of the line,**The edge collision shape can only form a segment shape from two endpoints.**, as shown in figures 3-27,

![](/zh/3.4/ide/physicseditor-physics2d-3-27.png)

(Figures 3-27)

In addition, in terms of collision relationships,

As with chain collision shapes, they can only collide with an area-based collision shape.

Unlike a chain collision shape, even if it is a line shape of two points, the edge collision shape can collide on both sides, and the chain collision shape is one side. The effects are shown in moving figures 3-28.

<img src="/zh/3.1/ide/physicseditor-physics2d-17-2.webp" alt="Demonstrate the collide of the chain and edge of the same two points, contrasting the impact of a collision on both sides." style="zoom:80%;" />

(Model figures 3-28)



<span id="四-关节-joint"></span>

## IV. kiosks `Joint`

Joints are used to connect two or more rigid bodies, constraining the rigid bodies to the physical world or to each other. Joints define how objects move between each other and are used to simulate the movement of various mechanical structures in the real world, such as hinges, springs, ropes, pendulums, etc. By using different types of joints, developers can create complex physical models that provide more realistic dynamic behavior for games or simulations.

<span id="41-关节的通用功能"></span>

### 4.1 Common functions of joints

A joint's property does not have a large base type of collision shape, so long as it belongs to the base type of collision shape, all collision shapes will have the property.

However, there are also some attributes in joints that appear in several joint attributes. In order to avoid repeated introduction, some common attributes and functions that often appear are explained here.

<span id="411-编辑关节连线"></span>

#### 4.1.1 Edit joint connections

The physical support editing function for joints, mainly the editing of the anchor position that connects two joints. Click `Edit Joint Connections`, two points at the end of the joint link will appear, the red point will be the anchor of its own rigid body, and the green point will be the anchor of another rigid body. As shown in Figure 4-1:

![](/zh/3.4/ide/physicseditor-physics2d-4-1.png)

(Figure 4-1)

In the editing mode of the joint connection, you can change the position of the corresponding rigid body anchor point by long pressing and dragging anchor points of different colors.

When the mouse double-clicks a position outside the rigid body and node, the editing of the joint's continuous anchor points will be automatically canceled. If you need to edit again, click the Edit Joint Connection button again.

<span id="412-绑定另一刚体otherbody"></span>

<span id="412-bind-another-rigid-body-otherbody"></span>


#### 4.1.2 Binding another Rigid body `otherBody`

Among joint components, most of them need to be bound to another rigid body to form a combined joint relationship and effect.

`Other Body` of the joints program specifies which of the current rigid body is bound to form a pair of joints.

We can choose a node with a regird body to bind it by choosing a window, or drag it directly from the Hierarchy panel node with a rigid body body into another propity input bar with a rigid body body, as shown in figure 4-2.

![Demonstrate different ways of binding the rigid body](/zh/3.4/ide/physicseditor-physics2d-4-2.webp)

(Animation 4-2)

<span id="413-设置锚点自身锚点另一锚点"></span>

#### 4.1.3 Set anchor point (self anchor point, another anchor point)

The anchor point specifies the exact location of the joint connecting the rigid body, which tells the physics engine where the joint should act on the rigid body.

The default value of the anchor point is located at the origin of the node. For example, the default node is the upper left corner (0,0 point) as the origin, and the value of the anchor point is based on the offset of this position. If you want to set the anchor point as the center point, it is recommended to directly modify the XY of the node anchor point to 0.5, so that the joint anchor point does not need to set the offset value by default. Otherwise, you need to change the value of the anchor point to the center position.

Regarding the name of the anchor point,

Some joints only need to set the anchor point of their own rigid body, and some joints not only need to set the anchor point of their own rigid body, but also need to set the anchor point of another rigid body bound to the current joint.

When anchor appears to have been set up with the other rigid body, and for the purpose of distinguishing clearly, it is called `Self Anchor (selfAnchor)` and `Other Anchor (otherAnchor)`, and it is not necessary to set another Rigid body anchor, its own Rigid body is directly called `锚点anchor`. The effect is as follows:

![](/zh/3.4/ide/physicseditor-physics2d-4-3.png)

(Figures 4-3)

<span id="414-振动频率-frequency"></span>

<span id="414-vibration-frequency-frequency"></span>


#### 4.1.4 Vibration frequency ` frequency`

Vibration frequency is also expected to occur in many joints, and the higher the frequency, the higher the frequency, which means that a vibration cycle is completed in a shorter time frame, so the vibration is relatively small and the vibration is faster. In contrast, the vibration is relatively large and the vibration is slower. The effects are shown in figure 4-4:

![The effects of the different frequencies of 1, 0.8 and 3, respectively](/zh/3.1/ide/physicseditor-physics2d-18-4.webp)

(Animation 4-4)

Therefore, we can understand that the vibration frequency defines the rate at which the joint rigid body vibrates. Higher vibration frequencies generally correspond to faster vibrations, while lower frequencies correspond to slower vibrations. In some applications, the vibration frequency can be adjusted to simulate different types of motion.

It should be noted that the vibration frequency cannot be too low, especially it cannot be set to 0. Setting it to 0 is equivalent to disabling the spring effect of the joint, which will cause the joint to lose its constraint ability.

<span id="415-阻尼-damping"></span>

<span id="415-damping-damping"></span>


#### 4.1.5 Obstruction `damping`

Damping is generally used to describe the process of gradual loss of energy in a system, such as speed reduction due to friction, air resistance, etc. The basic physical properties of linear damping and angular damping mentioned in the rigid body above are used to reduce the kinetic energy in the system and help the object return to a stable state when there is no external force.

The difference is that rigid body damping acts on a single object, affecting its linear or angular motion.

Joint damping is specifically targeted at two rigid bodies connected together to control the relative motion and vibration between them. It helps control shock and impact transmitted through joint movement, preventing excessive oscillations.

For example, the suspension system of a vehicle is simulated in the game. Proper joint damping can make the vehicle run more smoothly on bumpy roads.

The comparative effect of the barrier is shown in figure 4-5:

![No-no-no-no-no, no-no-no-no-no-no-no.](/zh/3.1/ide/physicseditor-physics2d-18-5.webp)

(Animation 4-5)

<span id="416-碰撞连接刚体collideconnected"></span>

<span id="416-collide-connected-rigid-body-collideconnected"></span>


#### 4.1.6 Collision connection `collideConnected`

Normally, there is no need to collide between joints that are connected to each other, which is also the default setting for joints. There are, however, cases where there is a need for collide between two connected joints, and then the ticking of `碰撞连接刚体` allows collusion between joints that are connected to each other. The effect is as shown in figure 4-6:

![Set up and do not set collision connections between the two links of the rigid body and the impact effects of the rigid body.](/zh/3.1/ide/physicseditor-physics2d-18-6.webp)

(Moved figures 4-6)

> Nintendo: Even if a collision link is ticked, the premise of the collision is that the two rigid body itself is capable of collision.


Detailed Property instructions for each joint:

- [Distance joint DistanceJoint](/ide/component/physics2d/distancejoint/)
- [Mouse joint MouseJoint](/ide/component/physics2d/mousejoint/)
- [Welding joint WeldJoint](/ide/component/physics2d/weldjoint/)
- [Slider joint PulleyJoint](/ide/component/physics2d/pulleyjoint/)
- [Mada joint MotorJoint](/ide/component/physics2d/motorjoint/)
- [Rotation joint RevoluteJoint](/ide/component/physics2d/revolutejoint/)
- [Move joints PrismaticJoint](/ide/component/physics2d/prismaticjoint/)
- [Roar joint GearJoint](/ide/component/physics2d/gearjoint/)
- [Wheel joint WheelJoint](/ide/component/physics2d/wheeljoint/)

<span id="五总结与关联文档"></span>

## V. Summing up and association documents

This document has now completed the introduction to 2D Physics Component, which can visualize the effects of physics (e.g. collisions, joints) in IDE.

However, to achieve a complete physical game or interactive product. It is not enough with the knowledge described here, but also with the logic of interaction, so we need to master the physical collisions that are written by the Script, as well as in the script, so that, through proper handling of collision events, we can provide accurate physical feedback or achieve specific logical effects at the appropriate time when physical collisions occur.

In addition, the 2D physics-related settings of Project Settings need to be familiar with the developer, which helps to deepen the understanding and control of physics, and the document links provided below, in the hope that they will help you to gain a better understanding of physics.

<span id="关联文档链接"></span>

#### Links to associated documents:

[Script - Physical Collision Event](/basics/common/component/#221-physics-events)

[Project Settings - 2D physics](/basics/ide/projectsettings/)

[Custom physics english](/3d/advanced/customphysicsengine/)