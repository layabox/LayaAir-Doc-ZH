---
title: "2D Physics Editing"
slug: "ide/physicseditor/physics2d"
---


<span id="starlight__on-this-page"></span>
<span id="detailed-explanation-of-layaair3-ide-visual-2d-physical-editing"></span>
<span id="1-a-must-read-for-novices"></span>
<span id="11-preface"></span>
<span id="12-what-you-need-to-know-about-the-length-of-the-physics-engine-required-reading"></span>
<span id="224-comparison-table-of-characteristics-of-three-rigid-body-types"></span>
<span id="23-gravity"></span>
<span id="232-global-gravity-parameter-setting-gravity"></span>
<span id="233-gravity-scaling-coefficient-gravity-scale"></span>
<span id="292-global-rigid-body-sleep-function-switch"></span>
<span id="the-meaning-of-the-mask-default-value--1"></span>
<span id="specify-a-mask-for-collision-targets"></span>
<span id="mask-to-exclude-collision-targets"></span>
<span id="321-offset"></span>
<span id="332-automatic-adaptation-of-size-autofit"></span>
<span id="352-automatic-adaptation-size-autofit"></span>
<span id="361-settings-of-polygon-point-data-set-datas"></span>
<span id="362-visualizing-set-point-dataset"></span>
<span id="372-settings-of-chain-point-data-set-datas"></span>
<span id="373-visualizing-set-point-dataset"></span>
<span id="375-reverse-data-reversaldata"></span>
<span id="41-common-functions-of-joints"></span>
<span id="441-self-ground-point-selfgroundpoint-another-ground-point-othergroundpoint"></span>
<span id="layaair2121-new-attributes"></span>
<span id="points-to-note-about-wheel-joints"></span>

## Getting started with visual 2D physics editing in LayaAirIDE

## 1. Fundamentals

### 1.1 Prerequisite knowledge

##### Basic physics concepts

This article briefly explains the basic physics concepts needed to understand the effects and uses of the engine’s properties. If a concept is unfamiliar or you want to study it in greater depth, use the corresponding keyword to consult physics references. The focus here is the engine’s properties and how to use them.

### 1.2 LayaAir’s built-in physics engine

LayaAir 1.x used Matter.js as its built-in physics engine because it was compact and lightweight. As WeChat mini-games and physics-based games became more popular, greater accuracy, circular shapes, and anti-tunneling support were needed. Starting with LayaAir 2.0, the more mature and widely used Box2D became the built-in 2D physics engine. Its integration with LayaAirIDE enables visual physics editing.

> If your physics requirements are simple and a small engine size is important, LayaAir can still be used with Matter.js. This article covers the 2D physics components provided by LayaAirIDE.

## 2. Physics engine fundamentals

Start by understanding rigid bodies, colliders, and joints.

<span id="2-rigidbody"></span>

### 2.1 Rigid body (`RigidBody`)

Box2D is a 2D rigid-body simulation library for games. A rigid body is therefore the first concept to understand.

<span id="231-what-is-gravity"></span>

#### 2.1.1 What is a rigid body?

A rigid body is an idealized mechanical model of an object that does not change shape or size during motion or under force. The relative positions of all its points remain fixed.

Real objects deform according to the applied force and their material, elasticity, and plasticity. When deformation does not substantially affect the motion under study, treating the object as a rigid body simplifies the calculation while remaining a useful approximation.

<span id="21-add-rigid-body-component"></span>
<span id="212-how-to-add-rigid-body-components"></span>

#### 2.1.2 Rigid body component properties

LayaAir’s 2D rigid-body component is `Laya.RigidBody`, derived from `Component`. In LayaAirIDE you can add it directly to a UI component (Figure 1).

<img src="/zh/3.0/ide/physicseditor-physics2d-1-b66041060b.png" alt="image-20221115100908553" style="zoom:20%;" />

(Figure 1)

<span id="22-rigid-body-type-type"></span>

##### Body type (`type`)

Box2D defines three rigid-body types: `static`, `dynamic`, and `kinematic`. The IDE defaults to `dynamic` (Figure 2-1).

<img src="/zh/3.0/ide/physicseditor-physics2d-2-1.png" alt="image-20221115101152758" style="zoom:45%;" />

(Figure 2-1)

<span id="221-static-rigid-body-static"></span>

###### Static (`static`)

Statics studies force equilibrium, simplification of force systems, and force analysis.

A `static` body remains stationary regardless of applied forces. Gravity does not affect it, and its velocity is zero and cannot be set.

> The stationary floor in the LayaAirIDE 2D example uses a static rigid body.

<span id="222-dynamic-rigid-body-dynamic"></span>

###### Dynamic (`dynamic`)

Dynamics studies the relationship between applied forces and an object’s motion.

A `dynamic` body moves under applied forces and gravity, and its velocity can be set.

> Falling boxes in the LayaAirIDE 2D example use dynamic bodies.

<span id="223-kinematic-rigid-body-kinematic"></span>

###### Kinematic (`kinematic`)

Kinematics describes motion geometrically, such as trajectory, displacement, velocity, and acceleration, independently of force and mass.

A `kinematic` body does not move in response to force or gravity, but its velocity can be set. Unlike a static body, it is generally moved by its linear and angular velocities.

> The circular projectile that moves upward to strike the boxes in the 2D example uses a kinematic rigid body.

##### Gravity scale (`gravityScale`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-2-2f7eb55284.png" alt="image-20221115101758570" style="zoom:45%;" />

(Figure 2-2)

Set to 0 to disable gravity.

Gravity is the attraction exerted on objects; the physics engine simulates it and lets you adjust relevant parameters.

`gravityScale` scales gravity for the rigid body. It accepts positive or negative values, including fractions. The default is 1 (normal gravity, Figure 2-2); 0 disables gravity. Values greater than 1 multiply normal gravity. Negative values reverse gravity, with larger negative magnitudes producing stronger reversed gravity.

<span id="24-angular-velocity-angularvelocity"></span>

##### Angular velocity (`angularVelocity`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-3.png" alt="image-20221115102012417" style="zoom:45%;" />

(Figure 2-3)

`angularVelocity` is angular displacement per unit time, in radians per second. Positive values rotate clockwise; negative values rotate counterclockwise. A greater absolute value means faster rotation. Default: 0, no rotation (Figure 2-3).

<span id="25-angular-damping-angulardampin"></span>

##### Angular damping (`angularDamping`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-4.png" alt="image-20221115102134416" style="zoom:45%;" />

(Figure 2-4)

Angular damping attenuates angular velocity. Default: 0, no damping (Figure 2-4). Typical values are between 0 and 0.1.

<span id="26-linear-velocity-linearvelocity"></span>

##### Linear velocity (`linearVelocity`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-5.png" alt="image-20221115102229864" style="zoom:45%;" />

(Figure 2-5)

`linearVelocity` is the speed of translational motion. Along a curved trajectory, instantaneous velocity is tangent to the path.

Linear velocity is a vector with both magnitude and direction.

In LayaAirIDE, `linearVelocity` contains x and y velocity components. For example, `10,10` in Figure 2-5 means speed 10 to the right along x and speed 10 downward along y. Negative components are supported; larger absolute values indicate faster motion.

> For motion along a curve around an origin, angular velocity is the change in angle divided by elapsed time, while linear speed is the distance along the curve divided by elapsed time.

<span id="27-linear-damping-lineardamping"></span>

##### Linear damping (`linearDamping`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-6.png" alt="image-20221115102328633" style="zoom:45%;" />

(Figure 2-6)

`linearDamping` attenuates linear velocity. Range: 0 to infinity. Default: 0 (no damping, Figure 2-6). Typical damping values are between 0 and 0.1.

<span id="28-bullet-bullet"></span>

##### Bullet (`bullet`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-7.png" alt="image-20221115102446320" style="zoom:45%;" />

(Figure 2-7)

A physics engine can sometimes miss a collision, letting objects pass through or become stuck inside each other.

`bullet` is intended for fast-moving objects such as projectiles and helps prevent high-speed tunneling.

Default: `false` (Figure 2-7), which saves processing by disabling continuous collision detection for the body. `true` enables continuous collision detection to prevent high-speed tunneling.

<span id="291-allow-sleep-allowsleep"></span>

##### Allow sleeping (`allowSleep`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-8.png" alt="image-20221115102545359" style="zoom:45%;" />

(Figure 2-8)

Physics simulation costs processing time. A stationary body can be put to sleep and skipped until it is awakened by another body, joint destruction, or manual wake-up, saving processing work.

`allowSleep` defaults to `true` (Figure 2-8). Set it to `false` to keep the rigid body awake.

<span id="210-allow-rotation-allowrotation"></span>

##### Allow rotation (`allowRotation`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-9.png" alt="image-20221115102624006" style="zoom:45%;" />

(Figure 2-9)

`allowRotation` controls whether collisions can change body orientation. Default: `true` (Figure 2-9), enabling natural rotation during collisions. When `false`, collisions do not change the body’s orientation.

For example, this property determines whether a pointed knife falling under gravity can lie flat after hitting the floor or always remains upright.

<span id="2111-collision-group-group"></span>
<span id="collision-rules"></span>
<span id="374-closing-loop"></span>

##### Collision group (`group`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-10.png" alt="image-20221115102758303" style="zoom:45%;" />

(Figure 2-10)

`group` assigns a rigid body to a collision group. Default: 0 (Figure 2-10).

Collision group rules:

- Two bodies with the same positive group value always collide.

- Two bodies with the same negative group value never collide.

- When both group values are 0 or the values differ, the `category` and `mask` properties determine whether the bodies collide.

<span id="2112-collision-category-category"></span>

##### Collision category (`category`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-11.png" alt="image-20221115102849536" style="zoom:45%;" />

(Figure 2-11)

`category` identifies a collision category and works together with `group`. Default: 1 (2^0), as shown in Figure 2-11.

When group indices are 0 or differ, use powers of 2 for collision categories. This property accepts a bit field with values from 1 through 2^31, allowing 32 different categories.

> Powers of 2 are not enforced by the API. For other values, verify the bitwise AND of `mask` and `category`; simply summing category values may produce unintended results.

<span id="2113-collision-mask-mask"></span>

##### Collision mask (`mask`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-12.png" alt="image-20221115103031183" style="zoom:45%;" />

(Figure 2-12)

`mask` specifies the collision mask. Default: -1 (Figure 2-12).

Where `category` defines the collision-category ID, `mask` specifies which categories the body may collide with, implementing collision filtering.

Set a mask using bitwise operations such as bitwise OR and XOR.

For example, to collide with four bodies whose categories are 1, 2, 8, and 4, set the mask to 15 (`1 | 2 | 8 | 4`). For distinct powers of 2 this happens to equal their decimal sum (1+2+8+4), but the operation is bitwise OR.


<span id="29-rigid-body-sleep"></span>

##### Rigid body label (`label`)

<img src="/zh/3.0/ide/physicseditor-physics2d-2-13.png" alt="image-20221115103116625" style="zoom:45%;" />

(Figure 2-13)

`label` is the body’s label. Default: `RigidBody` (Figure 2-13).

Set a custom label to identify the rigid body in project code and implement conditional logic.

### 2.2 Colliders

LayaAir and its IDE wrap Box2D shapes in easier-to-use colliders. The following sections describe these colliders.

<span id="31-relationship-between-collision-body-and-rigid-body"></span>

#### 2.2.1 Relationship between colliders and rigid bodies

A collider specifies the geometry used for collision detection. A rigid body enables an object to receive gravity and forces. Without collider geometry, a rigid body alone cannot produce a collision.

When you add a collider component without a rigid body in LayaAirIDE, a rigid body is automatically added. Colliders are 2D collision geometry attached to rigid bodies, with material properties such as friction and restitution.

<span id="327-edit-collider-shape"></span>

#### 2.2.2 Collider types

![img](/zh/3.0/ide/physicseditor-physics2d-3.png)

(Figure 3)

LayaAir has five collider types (Figure 3): rectangular `BoxCollider`, circular `CircleCollider`, chain `ChainCollider`, polygon `PolygonCollider`, and edge `EdgeCollider` (added in Box2D 2.4.1).

> `BoxCollider` is also called a box collider.

<span id="211-collision-related-properties"></span>
<span id="32-collider-base-class-properties"></span>

#### 2.2.3 Common collider properties

All five collider types inherit from `ColliderBase` and share the following properties. Later sections describe their individual properties.

##### Coordinates (`x`, `y`)

<img src="/zh/3.0/ide/physicseditor-physics2d-4-1-00507dbd52.png" alt="image-20221115104857283" style="zoom:45%;" />

(Figure 4-1)

`x` and `y` specify the offset from the node that owns the collider. Both default to 0 (Figure 4-1). Changing them moves the collider relative to its node.

<span id="322-friction-coefficient-friction"></span>

##### Friction (`friction`)

<img src="/zh/3.0/ide/physicseditor-physics2d-4-2.png" alt="image-20221115104950743" style="zoom:45%;" />

(Figure 4-2)

The friction coefficient is the ratio of friction force between surfaces to the normal force. In real-world mechanics it depends on surface roughness rather than contact area.

The physics engine’s friction coefficient ranges from 0 to 1. Larger values increase friction: 0 represents no friction, and 1 represents strong friction. Default: 0.2 (Figure 4-2).

<span id="323-recovery-coefficient-restitution"></span>

##### Restitution (`restitution`)

<img src="/zh/3.0/ide/physicseditor-physics2d-4-3.png" alt="image-20221115105037437" style="zoom:45%;" />

(Figure 4-3)

Restitution describes the elasticity of a collision, such as a table-tennis ball or basketball bouncing off a surface.

Range: 0 to 1, with larger values producing a more elastic collision. Default: 0 (Figure 4-3), no elastic rebound. A value of 1 represents a perfectly elastic collision at the same relative rebound speed.

<span id="324-density-density"></span>

##### Density (`density`)

<img src="/zh/3.0/ide/physicseditor-physics2d-4-4.png" alt="image-20221115105323824" style="zoom:45%;" />

(Figure 4-4)

Density is mass per unit area in a 2D simulation. Greater density gives an object more mass, making it harder to move in a collision.

`density` can be zero or positive. A zero value produces a stationary object according to this version’s example. The IDE default is 10 (Figure 4-4). Similar densities are recommended for stacked bodies to improve stability.

<span id="325-whether-it-is-a-sensor-issensor"></span>

##### Sensor (`isSensor`)

<img src="/zh/3.0/ide/physicseditor-physics2d-4-5.png" alt="image-20221115105626704" style="zoom:45%;" />

(Figure 4-5)

Use a sensor when the game must detect an overlap without a collision response. Sensors detect collisions without producing a physical reaction.

Default: `false`, a normal collider (Figure 4-5). Set `true` to emit collision events without a collision response.

<span id="326-label-label"></span>

##### Collider label (`label`)

<img src="/zh/3.0/ide/physicseditor-physics2d-4-6.png" alt="image-20221115105712138" style="zoom:45%;" />

(Figure 4-6)

Like a rigid-body label, a custom collider label lets project code identify and control the collider.

`label` defaults to the type name. The floor BoxCollider in the LayaAirIDE 2D example has the custom label `ground` (Figure 4-6).

<span id="3-collider-collider"></span>
<span id="33-rectangular-collider-boxcollider"></span>
<span id="36-polygon-collider-polygoncollider"></span>

#### 2.2.4 Box collider (`BoxCollider`)

<img src="/zh/3.0/ide/physicseditor-physics2d-5-1.png" alt="image-20221115114855952" style="zoom:50%;" />

(Figure 5-1)

##### Width and height (`width`, `height`)

`BoxCollider` is a closed rectangular collision shape. On creation its width and height default to those of the node. If the node changes size, adjust `width` and `height` manually or use the fitsize function.

<span id="331-width-and-height-size"></span>

##### Fit width and height (`fitsize`)

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-5-2-4e24a7bf.png) 

(Figure 5-2)

Changing the node size does not automatically resize the collider. Click the fitsize button in Figure 5-2 to match the collider’s dimensions to the current node.

<span id="35-circular-collider-circlecollider"></span>
<span id="37-chain-collider-chaincollider"></span>

#### 2.2.5 Circle collider (`CircleCollider`)

<img src="/zh/3.0/ide/physicseditor-physics2d-6-1-fa9e03c820.png" alt="image-20221115114809591" style="zoom: 50%;" />

(Figure 6-1)

<span id="351-radius-radius"></span>

##### Radius (`radius`)

`CircleCollider` is a closed circular shape, whose size is controlled by its radius.

The radius defaults to half of the node’s width. If the node changes size, set `radius` manually or use fitsize to set it to half the node’s width.

##### Fit radius (`fitsize`)

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-6-2-5456f83b.png) 

(Figure 6-2)

CircleCollider’s fitsize works like BoxCollider’s but uses a radius rule. Only BoxCollider and CircleCollider support this automatic fitting function.

<span id="371-the-main-differences-between-chain-collider-and-polygonal-collider"></span>

#### 2.2.6 Chain collider (`ChainCollider`) and polygon collider (`PolygonCollider`)

ChainCollider and PolygonCollider share the Points property in addition to their base properties. Each x,y pair describes a vertex, and neighboring vertices form edges. Add points to create a multi-segment chain or a convex polygon.

##### Point coordinates (`Points`)

<img src="/zh/3.0/ide/physicseditor-physics2d-7-1.png" alt="image-20221115115118874" style="zoom:50%;" />

(Figure 7-1)

Points contains a list of x,y pairs, with each coordinate separated by commas.

You can enter coordinates directly or edit vertices visually. Drag a point to move it, click an edge to add a point, and double-click a point to remove it.

A ChainCollider contains at least 2 points. Its own segments must not intersect, although different chain colliders can cross one another.

A PolygonCollider has at least 3 vertices forming a closed triangle and at most 8 vertices (exceeding this limit produces an error). It must be convex.

A ChainCollider must be a non-self-intersecting chain or line segment, while a PolygonCollider is a single convex polygon (Figure 7-2).

<img src="/zh/3.0/ide/physicseditor-physics2d-7-2.png" alt="img" style="zoom:63%;" />

(Figure 7-2)

> Concave polygons are unsupported. Combine multiple convex polygons to form a concave outline if needed.

In LayaAir 3.0, ChainCollider supports one-sided collisions. The collision normal faces outward for counterclockwise winding and inward for clockwise winding (Figure 7-3).

For a counterclockwise closed chain, motion from the inside outward can collide, while movement from outside inward passes through. For a clockwise chain, the collision normal faces inward: movement from outside inward can collide, while movement from inside outward passes through.

![7-7](/zh/3.0/ide/physicseditor-physics2d-7-3.png)

(Figure 7-3)

The following two animations illustrate the behavior:

Counterclockwise winding is shown in Animation 7-4.

<img src="/zh/3.0/ide/physicseditor-physics2d-7-1.webp" alt="7-1" style="zoom:67%;" />

(Animation 7-4)

Clockwise winding is shown in Animation 7-5.

<img src="/zh/3.0/ide/physicseditor-physics2d-7-2.webp" alt="7-2" style="zoom:67%;" />

(Animation 7-5)

What if the chain is a straight line without a closed winding?

For a horizontal line:

If the start point is on the left and the endpoint on the right, upward movement passes through, while downward movement collides.

If the start point is on the right and the endpoint on the left, downward movement passes through, while upward movement collides.

Try the effect in LayaAirIDE. For a straight line without a one-sided collision requirement, use EdgeCollider instead.

<span id="38-edge-collider-edgecollider"></span>

#### 2.2.7 Edge collider (`EdgeCollider`)

EdgeCollider is similar to ChainCollider. Their properties and appearance are alike, especially when both have two vertices.

The difference is the `points` collection. EdgeCollider supports only a segment with two endpoints (Figure 7-6).

<img src="/zh/3.0/ide/physicseditor-physics2d-7-6.png" alt="image-20221115115632358" style="zoom:50%;" />

(Figure 7-6)

ChainCollider can contain a two-point segment or a multi-point polyline (Figure 7-7).

<img src="/zh/3.0/ide/physicseditor-physics2d-7-7.png" alt="7-4" style="zoom: 67%;" />

(Figure 7-7)

**ChainCollider collides on one side and permits passage from the other. EdgeCollider can collide from both sides.**

Neither EdgeCollider nor ChainCollider is affected by gravity in this version. In earlier physics versions, ChainCollider could be affected by gravity.

EdgeCollider can collide with BoxCollider, CircleCollider, and PolygonCollider. It cannot collide with another edge or an unclosed chain because Box2D requires at least one of the shapes to have area.

### 2.3 Joints

Joints constrain rigid bodies to the physics world or to one another, such as in marionettes and pendulums.

LayaAir provides 10 joint component types (Figure 8): DistanceJoint, GearJoint, MotorJoint, MouseJoint, PrismaticJoint, PulleyJoint, RevoluteJoint, RopeJoint, WeldJoint, and WheelJoint. The RopeJoint section below documents its historical removal in 2.12.1.

<img src="/zh/3.0/ide/physicseditor-physics2d-8.png" alt="image-20221115141530661" style="zoom:55%;" />

(Figure 8)

<span id="42-distance-joint-distancejoint"></span>

#### 2.3.1 Distance joint (`DistanceJoint`)

A distance joint maintains a specified distance between two rigid-body anchor points. By default it acts like a rigid rod, but it can also act like a spring between the two points.

<img src="/zh/3.0/ide/physicseditor-physics2d-9-1-48064711bb.png" alt="image-20221115143706814" style="zoom:50%;" />

(Figure 9-1)

<span id="412-bind-another-rigid-body-otherbody"></span>

##### Other body (`otherBody`)

DistanceJoint requires two rigid bodies. Drag the target node or its rigid body from Hierarchy into `otherBody` (Figure 9-1). Double-click the assigned input to select that body in Hierarchy.

Choose which body owns the joint and which is `otherBody` according to the game logic. For simply illustrating the constraint between the bodies, the choice of owner makes no difference.

<span id="413-set-anchor-point-self-anchor-point-another-anchor-point"></span>

##### Other anchor and self anchor (`otherAnchor`, `selfAnchor`)

Each rigid body has an anchor that defaults to its top-left (0,0). When selecting DistanceJoint, a green point marks the self anchor and a red point the other body’s anchor. If not specified, the latter defaults to (0,0) on the other body. Figure 9-2 shows this behavior. The line is drawn using a script attached to Scene2D; the colored markers were annotated for the screenshot and are not rendered by the engine.

```
Laya.PhysicsDebugDraw.enable();
```

![img](/zh/3.0/ide/physicseditor-physics2d-9-2-f04fc60758.png)

(Figure 9-2)

The anchor can be specified explicitly, such as in the pendulum example in Figure 9-3.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-9-3-d24905f6.png) 

(Figure 9-3)

<span id="414-vibration-frequency-frequency"></span>

##### Frequency (`frequency`)

<img src="/zh/3.0/ide/physicseditor-physics2d-10-1.png" alt="image-20221115143946863" style="zoom:50%;" />

(Figure 10-1)

The distance is fixed by default. Adjust the vibration frequency with `frequency` to make the joint elastic.

Animation 10-2 compares the default frequency (left), 0.8 (middle), and 3 (right).

![10-2](/zh/3.0/ide/physicseditor-physics2d-10-2-3b19188d44.webp)

(Animation 10-2)

<span id="415-damping-damping"></span>

##### Damping (`damping`)

<img src="/zh/3.0/ide/physicseditor-physics2d-11-1.gif" alt="image-20221115144409198" style="zoom:50%;" />

 

(Figure 11-1)

`damping` controls the attenuation of elastic oscillations. 0 means no damping. Although larger values are possible, the recommended range is 0 to 1.

Compared with Animation 10-2, set `damping` to 1. Animation 11-2 shows the effect on oscillation amplitude and rebound.

![11-2](/zh/3.0/ide/physicseditor-physics2d-11-2.webp)

(Animation 11-2)

<span id="421-lengthlength"></span>

##### Rest length (`length`)

<img src="/zh/3.0/ide/physicseditor-physics2d-12-1-4f77e46626.png" alt="image-20221115144503605" style="zoom: 67%;" />

(Figure 12-1)

`length` is the distance between the anchor points when the constrained target is stationary, influenced by the vibration frequency. Default: 0, meaning no specified length.

Remove damping from the preceding frequency example and set the lengths to 20 to obtain the effect in Animation 12-2.

![12-2](/zh/3.0/ide/physicseditor-physics2d-12-2-8b1164af1e.webp)

(Animation 12-2)

<span id="416-collide-connected-rigid-body-collideconnected"></span>

<span id="collide-connected-bodies-collideconnect"></span>

##### Collide connected bodies (`collideConnected`)

<img src="/zh/3.0/ide/physicseditor-physics2d-13-1-90d8c0133b.png" alt="image-20221115144552149" style="zoom:67%;" />

(Figure 13-1)

`collideConnected` controls whether bodies attached to the joint can collide. `true` allows collision, preventing the bodies from passing through each other (right of Animation 13-2). Default: `false`, so they can pass through one another (left).

![13-2](/zh/3.0/ide/physicseditor-physics2d-13-2.webp)

(Animation 13-2)

<span id="422-minimum-length-minlength-and-maximum-length-maxlength"></span>

##### Minimum length (`minLength`)

<img src="/zh/3.0/ide/physicseditor-physics2d-13-3.png" alt="image-20221115144654319" style="zoom:67%;" />

(Figure 13-3)

`minLength` sets the minimum distance between the two anchors. -1 uses the default.

##### Maximum length (`maxLength`)

`maxLength` sets the maximum distance between the two anchors. -1 uses the default.

##### Important notes

The DistanceJoint properties `otherBody`, `selfAnchor`, `otherAnchor`, and `collideConnected` are read-only after initial assignment in this version. Configure them before the joint is created, such as in the IDE.

#### 2.3.2 Rope joint (`RopeJoint`, removed in LayaAir 2.12.1)

> RopeJoint was removed in LayaAir 2.12.1. Use the DistanceJoint in this version to replace an existing rope joint.

RopeJoint was similar to DistanceJoint, except that DistanceJoint supports elasticity through vibration frequency, while RopeJoint could only set a fixed maximum length through `maxLength`.

##### Maximum length (`maxLength`)

![img](/zh/3.0/ide/physicseditor-physics2d-14-1.png)

(Figure 14-1)

`maxLength` specifies the maximum distance between the two anchor points. Regardless of the placement in the IDE, runtime constrains the distance to this value. Animation 14-2 compares the default 1 (left) and a fixed value of 200 (right).

![14-2](/zh/3.0/ide/physicseditor-physics2d-14-2.webp)

(Animation 14-2)

<span id="other-instructions"></span>

##### Other notes

Other properties are interpreted the same way as DistanceJoint.

<span id="43-mouse-joint-mousejoint"></span>

#### 2.3.3 Mouse joint (`MouseJoint`)

The mouse joint controls an object by attempting to drag it toward the current mouse position.

##### Anchor (`anchor`)

<img src="/zh/3.0/ide/physicseditor-physics2d-15-1-13ef6bd09f.png" alt="image-20221115145102100" style="zoom: 50%;" />

(Figure 15-1)

The control point is an offset from the body’s top-left corner. When not set, the mouse-click position becomes the connection point.

By default, the location clicked on the rigid body is the anchor of the mouse joint (Animation 15-2).

![img](/zh/3.0/ide/physicseditor-physics2d-15-2.webp)

(Animation 15-2)

If `anchor` is explicitly set to the center (for example, 50,50), that point is always the control point regardless of where the mouse clicks (Animation 15-3).

![img](/zh/3.0/ide/physicseditor-physics2d-15-3.webp)

(Animation 15-3)

> `anchor` is read-only after its initial assignment, such as in the IDE, and cannot be modified dynamically.

<span id="432-maximum-force-maxforce"></span>

##### Maximum force (`maxForce`)

<img src="/zh/3.0/ide/physicseditor-physics2d-16-1-bf6030cc20.png" alt="image-20221115145203706" style="zoom: 67%;" />

(Figure 16-1)

Maximum force is the maximum pulling force applied while dragging the target body. Default: 10000. Reducing it to 100 produces much weaker traction and may prevent the body from being lifted (Animation 15-2).

![16-2](/zh/3.0/ide/physicseditor-physics2d-16-2.webp)

(Animation 16-2)

##### Other notes

Other properties work as described for DistanceJoint.

<span id="4-joint-joint"></span>
<span id="44-welded-joint-weldjoint"></span>

#### 2.3.4 Weld joint (`WeldJoint`)

A weld joint constrains two rigid bodies so they cannot move relative to one another, as if welded together.

![img](/zh/3.0/ide/physicseditor-physics2d-17-1.webp)

(Animation 17-1)

Animation 17-1 compares a DistanceJoint and WeldJoint. The trapezoid constrained by a static body can change direction when struck with the mouse joint while maintaining its distance. The sphere constrained by the weld joint remains fixed, as if welded to the static body.

The lower welded bodies are both non-static, but preserve their relative position and orientation as a single unit.

To retain relative positions while allowing some flexibility, adjust `frequency` to make the welded pair elastic (Animation 17-2).

![img](/zh/3.0/ide/physicseditor-physics2d-17-2.webp)

(Animation 17-2)

##### Other notes

<img src="/zh/3.0/ide/physicseditor-physics2d-17-3.png" alt="image-20221115145353929" style="zoom: 50%;" />

(Figure 17-3)

See DistanceJoint and MouseJoint for the remaining properties.

<span id="45-pulley-joint-pulleyjoint"></span>

#### 2.3.5 Pulley joint (`PulleyJoint`)

The pulley joint simulates a physical pulley that changes the direction of force. Moving one constrained body causes the body on the other side to move; for example, one rises while the other descends (Animation 18-1).

![img](/zh/3.0/ide/physicseditor-physics2d-18-1.webp)

(Animation 18-1)

> Animation 18-1 uses a mouse joint to drag the triangle.

##### Ground points (`otherGroundPoint`, `selfGroundPoint`)

The ground points are fixed limits of the pulley motion, as illustrated in Animation 18-1. After reaching them, the body no longer moves in the original direction. Figure 18-2 marks `selfGroundPoint` in green and `otherGroundPoint` in red.

![img](/zh/3.0/ide/physicseditor-physics2d-18-2.png)

(Figure 18-2)

Initially, the ground points coincide with the anchors at (0,0). Adjust them according to the project requirements (Animation 18-3).

![18-3](/zh/3.0/ide/physicseditor-physics2d-18-3.webp)

(Animation 18-3)

##### Movement ratio (`ratio`)

`ratio` simulates a pulley system in which one side’s speed and travel distance are a multiple of the other’s. With a ratio of 2.5 in Animation 18-4, the triangle on the left descends 2.5 times as fast and far as the square rises on the right.

![img](/zh/3.0/ide/physicseditor-physics2d-18-4.webp)

(Animation 18-5)

##### Other notes

- These PulleyJoint properties are read-only after initial assignment.
- See DistanceJoint for other properties.

#### 2.3.6 Motor joint (`MotorJoint`)

A motor joint constrains body A (self) to a target offset from body B by applying limited force and torque.

Even when body B moves, body A approaches its relative target position and maintains the relative position and angle.

##### Linear offset (`linearOffset`)

<img src="/zh/3.0/ide/physicseditor-physics2d-19-1-4cbe82544b.png" alt="image-20221115145616985" style="zoom:50%;" />

(Animation 19-1)

The linear offset is relative to body B (`otherBody`). Animation 19-2 compares the default (0,0) on the left and the offset (50,50) on the right after applying force.

![img](/zh/3.0/ide/physicseditor-physics2d-19-2.webp)

(Animation 19-2)

##### Angular offset (`angularOffset`)

<img src="/zh/3.0/ide/physicseditor-physics2d-19-3.png" alt="image-20221115145746562" style="zoom:50%;" />

(Figure 19-3)

The angular offset is relative to body B’s rotation. After applying torque, Animation 19-4 compares default 0 on the left and a rotation offset of 180 degrees on the right.

![img](/zh/3.0/ide/physicseditor-physics2d-19-4.webp)

(Animation 19-4)

`angularOffset` is expressed in radians, rather than directly in degrees.

> Radians = degrees × (π / 180).

##### Maximum force (`maxForce`) and maximum torque (`maxTorque`)

<img src="/zh/3.0/ide/physicseditor-physics2d-19-5.png" alt="image-20221115145918777" style="zoom:50%;" />

(Figure 19-5)

Meeting constraints can require very large forces. Limiting the maximum force helps make the physics calculation stable.

In a motor joint:

`maxForce` limits the force used to achieve `linearOffset`.

`maxTorque` limits the torque used to achieve `angularOffset`.

Both default to 1000 and can be adjusted as needed. Setting either to 0 limits its corresponding force or torque to zero, preventing the associated position or angle constraint from being fulfilled.

Animations 19-2 and 19-4 demonstrate the effects of the maximum force and torque, respectively.

##### Correction factor (`correctionFactor`)

<img src="/zh/3.0/ide/physicseditor-physics2d-19-6.png" alt="image-20221115150004634" style="zoom:50%;" />

(Figure 19-6)

The correction factor controls how quickly the self body moves to its target. Range: 0 to 1. Larger values move the body faster.

![img](/zh/3.0/ide/physicseditor-physics2d-19-7.webp)

(Animation 19-7)

Animation 19-7 compares the default 0.3 on the left with 0.05 on the right. The smaller value produces visibly slower movement.

<span id="237-revolving-joint-revolutejiont"></span>

#### 2.3.7 Revolute joint (`RevoluteJoint`)

A revolute joint constrains two rigid bodies to share an anchor point, called the hinge. It has one degree of freedom: rotation relative to one another.

> Previously described properties are not repeated here.

<span id="start-the-motor-enablemotor-motor-speed-motorspeed"></span>

##### Enable motor (`enableMotor`) and motor speed (`motorSpeed`)

<img src="/zh/3.0/ide/physicseditor-physics2d-20-1.png" alt="image-20221115151607889" style="zoom:50%;" />

(Figure 20-1)

To drive the revolute joint, enable its motor by setting `enableMotor` to `true`.

> Motor speed and maximum motor torque have an effect only when the motor is enabled.

Set the maximum rotation speed with `motorSpeed`. Animation 20-2 shows that the left body rotates faster because its motor speed is higher.

![img](/zh/3.0/ide/physicseditor-physics2d-20-2.webp)

(Animation 20-2)

The triangle in Animation 20-2 was fixed to demonstrate the speed difference. Set it back to a dynamic body to see relative rotation under high motor speed (Animation 20-3).

![img](/zh/3.0/ide/physicseditor-physics2d-20-3.webp)

(Animation 20-3)

##### Maximum motor torque (`maxMotorTorque`)

<img src="/zh/3.0/ide/physicseditor-physics2d-20-4.png" alt="image-20221115151738774" style="zoom:50%;" />

(Figure 20-4)

Limits the torque the motor can apply. Greater values produce higher initial rotational force. With 0, the motor cannot cause rotation.

In previous animations, `motorSpeed` caps the speed and `maxMotorTorque` defaults to 10000, so the initial rotation speed is high.

Lower `maxMotorTorque` produces a slower initial speed, gradually approaching `motorSpeed`, as illustrated in the center of Animation 20-5.

![img](/zh/3.0/ide/physicseditor-physics2d-20-5.webp)

(Animation 20-5)

The left side of Animation 20-5 does not rotate because `maxMotorTorque` is 0.

Even a very large `maxMotorTorque` cannot exceed the maximum speed specified by a small `motorSpeed` (right side of Animation 20-5).

<span id="enable-constraints-enablelimit-lower-limit-angle-lowerangle-upper-limit-angle-upperangle"></span>

##### Enable limits (`enableLimit`), lower angle (`lowerAngle`), and upper angle (`upperAngle`)

<img src="/zh/3.0/ide/physicseditor-physics2d-20-6.png" alt="image-20221115151830782" style="zoom:50%;" />

(Figure 20-6)

The lower and upper angles take effect when `enableLimit` is `true`.

`lowerAngle` specifies the minimum rotation angle in radians. It applies even with insufficient motor torque or when the motor is disabled.

`upperAngle` specifies the maximum rotation angle in radians. It limits rotation regardless of motor torque.

See Animation 20-7 for the effect.

![img](/zh/3.0/ide/physicseditor-physics2d-20-7.webp)

(Animation 20-7)

<span id="238-translation-joint-prismaticjoint"></span>

#### 2.3.8 Prismatic joint (`PrismaticJoint`)

A prismatic joint locks two rigid bodies to translation along a specified axis, either toward or away from each other. It has one degree of freedom and does not allow rotation.

<span id="axial-direction-axis-open-motor-enablemotor-motor-speed-motorspeed-maximum-motor-force-maxmotorforce"></span>

##### Axis (`axis`), enable motor (`enableMotor`), motor speed (`motorSpeed`), and maximum motor force (`maxMotorForce`)

<img src="/zh/3.0/ide/physicseditor-physics2d-21-1.png" alt="image-20221115151935198" style="zoom:50%;" />

(Figure 21-1)

Motor joints use force and torque.

Revolute joints use motor torque. Prismatic joints use translational motor force.

Set `enableMotor` to `true` to drive translation. Instead of maximum motor torque, the prismatic joint uses `maxMotorForce`, and `motorSpeed` specifies the maximum translation speed.

The `axis` vector specifies direction. Default (1,0) moves right along x; (-1,0) moves left. See Animation 21-2.

![img](/zh/3.0/ide/physicseditor-physics2d-21-2.webp)

(Animation 21-2)

<span id="enable-constraints-enablelimit-lower-translation-limit-lowertranslation-upper-translation-limit-uppertranslation"></span>

##### Enable limits (`enableLimit`), lower translation (`lowerTranslation`), and upper translation (`upperTranslation`)

<img src="/zh/3.0/ide/physicseditor-physics2d-21-3.png" alt="image-20221115152032658" style="zoom:50%;" />

(Figure 21-3)

Enabling `enableLimit` applies the lower and upper translation limits, analogous to the revolute joint’s limits.

`lowerTranslation` is the minimum travel distance from `anchor`. It applies even without motor force.

`upperTranslation` is the maximum travel distance from `anchor`. Once reached, greater motor force cannot move the body beyond it.

Animation 21-4 compares the lower and upper limits.

![img](/zh/3.0/ide/physicseditor-physics2d-21-4.webp)

(Animation 21-4)

<span id="gear-coefficient-ratio"></span>

#### 2.3.9 Gear joint (`GearJoint`)

<img src="/zh/3.0/ide/physicseditor-physics2d-22-1.png" alt="image-20221115152305935" style="zoom:50%;" />

(Figure 22-1)

The first joint to bind must be a RevoluteJoint or PrismaticJoint.

<span id="binding-joint-joint"></span>

##### Bind joints (`joint1`, `joint2`)

Figure 22-1 shows that GearJoint’s `joint1` and `joint2` bind two joints rather than rigid bodies. Each must be revolute or prismatic.

This simulates gears by using one joint to drive another, producing rotational or translational movement.

![img](/zh/3.0/ide/physicseditor-physics2d-22-2.webp)

(Animation 22-2)

Animation 22-2 shows a compound gear system made from two prismatic and two revolute joints.

GearJoint has few IDE properties but its setup can be difficult to visualize. The following steps illustrate how to build one.

The central idea is that one joint’s motor drives all the connected joints.

First configure a drive joint, such as the top prismatic joint in Animation 22-2.

> Tips:
>
> To prevent the joints from falling, set the gravity of all joint bodies to 0.
>
> Bodies that must move under the applied force should be dynamic, rather than static or kinematic.

<span id="step-one"></span>
<span id="step-n"></span>

##### Step 1

<img src="/zh/3.0/ide/physicseditor-physics2d-22-3.png" alt="image-20221115153204894" style="zoom: 33%;" />

(Figure 22-3)

In Figure 22-3, add a rigid body and BoxCollider to a node named `box`. Add a PrismaticJoint, set `axis`, enable the motor with `enableMotor`, and configure `motorSpeed`.

> No other constrained rigid body (`otherBody`) needs to be assigned for this joint.
>
> The same applies to all subsequent joints in this gear example.

##### Step 2

<img src="/zh/3.0/ide/physicseditor-physics2d-22-4.png" alt="image-20221115155346038" style="zoom:33%;" />

(Figure 22-4)

In Figure 22-4, add a rigid body and CircleCollider to `laya1`, then add a RevoluteJoint with its anchor at the center. Keep the motor disabled. Add GearJoint to `laya1` and connect its RevoluteJoint to `box`’s PrismaticJoint (the arrows in Figure 22-4). The box’s motor then drives the rotation of `laya1`.

The gear joint is now configured. When run, `box` moves left along x and drives `laya1` counterclockwise.

##### Additional steps

For additional gears, add the corresponding revolute or prismatic joint and a GearJoint to the node. Bind its own joint to `joint1` or `joint2`, and bind the other slot to the joint that should mesh with it. Figures 22-5 and 22-4 repeat the same setup as step 2.

<img src="/zh/3.0/ide/physicseditor-physics2d-22-5.png" alt="image-20221115160118934" style="zoom:33%;" />

(Figure 22-5)

##### Gear ratio (`ratio`)

The ratio is similar to the pulley-joint ratio. It affects translational speed or rotational speed and may be negative.

#### 2.3.10 Wheel joint (`WheelJoint`)

WheelJoint is designed for vehicle suspension, providing both translation and rotation. Translation uses springs and damping to simulate suspension, while the rotary motor drives starting and braking.

> Previously described properties are not repeated in this section.

##### Properties added in LayaAir 2.12.1

Movement limit (`enableLimit`)

![23-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-23-2-3b26a786.png) 

(Figure 23-1)

Controls whether to constrain the body’s travel range.

When `enableLimit` is `true`, `lowerTranslation` and `upperTranslation` take effect.

Lower travel limit (`lowerTranslation`)

<img src="/zh/3.0/ide/physicseditor-physics2d-23-2.png" alt="image-20221115163955863" style="zoom: 50%;" />

(Figure 23-2)

Once enabled, the lower travel limit is an offset from `anchor`.

`lowerTranslation` sets the minimum travel distance from `anchor` even when the motor is disabled.

Upper travel limit (`upperTranslation`)

<img src="/zh/3.0/ide/physicseditor-physics2d-23-3.png" alt="image-20221115164038013" style="zoom:50%;" />

(Figure 23-3)

Once enabled, the upper travel limit is also an offset from `anchor`.

`upperTranslation` defines the maximum travel distance; beyond it, increasing motor force cannot produce further motion.

<span id="411-edit-joint-connections"></span>

##### WheelJoint considerations

<span id="bind-rigid-body"></span>

###### Bind rigid bodies

All rotating wheels can be bound to the same chassis rigid body (Figure 23-1).

<img src="/zh/3.0/ide/physicseditor-physics2d-23-1.png" alt="image-20221115164943631" style="zoom: 33%;" />

(Figure 23-4)

<span id="431-anchor-point"></span>
<span id="anchor-point"></span>

###### Anchor

A wheel rotates around its center. Use the circle center as the WheelJoint control `anchor`, as shown on the right of Figure 23-1.

<span id="vibration-frequency"></span>

###### Frequency

Vibration frequency controls spring elasticity. The engine default is 5. Tune it to your needs, but avoid values that are too low, which can destabilize the wheel and chassis combination.

<span id="show-results"></span>

##### Result

Animation 23-2 shows the configured wheel joints in motion.

![img](/zh/3.0/ide/physicseditor-physics2d-23-2.webp)

(Animation 23-5)

<span id="3-life-cycle-of-physical-collision"></span>

## 3. Physics collision lifecycle

All physics properties introduced above can be set in the IDE and previewed by running the scene without writing code.

This section covers physics-related script lifecycle methods.

> Beginners unfamiliar with lifecycle methods should first consult the component-based development documentation.

### 3.1 onTriggerEnter

`onTriggerEnter` is a lifecycle callback automatically invoked at the start of a physical collision, the first entry in the collision lifecycle.

### 3.2 onTriggerStay

`onTriggerStay` is invoked automatically every frame during a continuing physical collision, after the initial entry until the bodies separate.

### 3.3 onTriggerExit

`onTriggerExit` is invoked automatically when the physical collision ends.

> Tips:
>
> These methods belong to each complete collision lifecycle, for example Enter, Stay, Stay, …, Exit.
>
> After setting up colliders on display nodes, attach a Script component and override these methods. Their code executes automatically when the corresponding collision conditions occur.
