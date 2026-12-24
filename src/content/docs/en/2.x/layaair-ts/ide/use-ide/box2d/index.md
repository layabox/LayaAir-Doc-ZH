---
title: "A visual 2D physics editor introduction for LayaairIDE"
description: "LayaAir 2.x tutorial on A visual 2D physics editor introduction for LayaairIDE."
slug: "layaair-ts/ide/use-ide/box2d"
---

> Author: Charley    Date: 2020-12-8   Engine&IDE Version : 2.9.0

Many developers know that the 3D function of the LayaAir engine is mature and powerful, but they don't know much about the 2D and IDE of LayaAir, or that it is still in the era of LayaAir 1.0. This document is designed to make developers more aware of one of the important functions of LayaAirIDE, the visualizing editor of the physical components. The editor of physics is also one of the important new features of LayaAirIDE 2.0. It is hoped that this paper will provide a more comprehensive understanding of the use of the LayaAir engine and IDE, the rapid up-to-work physics component, and the quick development of the physical little game.

[TOC]

## I. Basic knowledge

## #1.1 Pre-knowledge required to learn from this paper

#### LayaAir engine-related

For this document to be fully completed, it is first necessary to understand the foundations of LayaAirIDE, such as the skilled use of the UI component.

Video lesson links: https://ke.qq.com/course/275321 

If a third section is seen, the life-cycle approach to physical collisions will also be familiar with the development of the LayaAirIDE component.

Video lesson links: https://ke.qq.com/course/427324

If you are not familiar with either of these, you can see a video collection of the two classes:

 Video lesson links:https://ke.qq.com/course/417469 

#### The basic concept of physics is relevant

This article inevitably addresses some basic concepts related to physics, which are as brief as possible to understand effects and effects. If it involves a basic concept that is not understood, or is intended to be further understood, it requires a self-search of basic knowledge related to the completion of the lessons based on keywords. The focus is on the role and use of related attributes in the engine.

## #1.2 LayaAir built-in physical engine

At 1.x, the LayaAir engine was built into the Macher.js physics engine, with the core being lightly light. But with the rise of the micro-trust game industry and the explosion of the physics game, there is an increasing demand for physics games, which can be easily edited through the LayaAirIDE visualization of physics games.

>  If the need for physical engine functions is simpler, and if the size of the engine is to be reduced, the LayaAir engine can still be combined with the Macher physical engine. But not in the context of this section, the 2D physical engine component of LayaAirIDE is described comprehensively.

## II. Physics engine base

To understand the foundations of the physical engine, it is necessary to have a full understanding of the solids, collisions, joints.

## 2.1  **Rigid body `RigidBody`** 

Box2D can be a 2D simulation library for the game. So, it's a concept that we need to understand first.

### 2.1.1 What's a rigid body

Everyone knows that all physical matter in nature can be called objects. The rigid body is a scientific abstraction in mechanics to reflect the properties of the object, and a mechanical expression model in an ideal state.**is an object whose shape and size are constant and the relative position of the internal points is constant, both in motion and after the forces have been activated.** 

However, it is not possible in reality to have this ideal model, and the object will, after it has been made, decide whether or not to change it according to a combination of forces, materials, resilience, plastics, etc. If the change in the object itself does not affect the entire process, the results are still quite consistent with the actual situation if the object is treated as a rigid mass and ignores its size and shape in order to simplify the problems studied. 

### #2.1.2 Statement of the properties of the rigid components

The 2D rigid assembly category in the LayaAir engine is `Laya.RigidBody` , inherits the base class that created the component. In LayaAirIDE, we can add a rigid component directly to the UI component.

![Figure 1](/zh/2.x/layaair-ts/ide-use-ide-box2d-1-6431d08c.png) 

(Figure 1)

#### Type of rigid `type`

Based on the theoretical foundation of theoretical mechanics, the physical engine type of box2D is divided into: the static type`static`Type of dynamics`dynamic`Type of gymnastics`kinematic`, the IDE default is`dynamic`as shown in figure 2-1.

![Figure 2-1](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-1-722e2d3e.png) 

(Figure 2-1)

##### The static type:`static`

Geodynamics, the main research system of which is the balancing conditions, the simplification of the power chain and the basic methods of the analysis of the object's resilience.

Still.`static`The type of rigid is...**Still still.**No matter what force is exerted, **Not affected by gravity.**，**Speed is zero and cannot be set **。

> In the 2D example item created in LayaAirIDE, the floor is never moved, i.e., the stateic type rigidity used.

##### Dynamic type:`dynamic` 

Motivation, which mainly studies the relationship between the power of the object and the movement of the object.

Dynamics`dynamic`Type of rigid**It moves according to the power it gets.**， **It's subject to gravity and can set speed.**

> In the 2D example item created in LayaAirIDE, a box of diamonds that is subject to gravitational effects and falls down, using dynamic type rigids.

##### Sports type:`kinematic`

Sport, it is a geometry approach to studying the motion of an object, regardless of the effects of force and quality. The focus is on the trajectories, movement, speed, acceleration, etc.

Sports`kinematic`Type of rigid**No movement according to the power.**，**Free from gravity, speed can be set.**The main difference from the static type of rigidity is that it is usually moved by setting speed (linear and angular speed).

> In the 2D example project created in LayaAirIDE, round bullets that impact upwards or crush square boxes are used in the Kinematic type rigid.

#### Gravity scaling coefficient `gravityScale`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-2-1013c163.png) 

(Figures 2-2)

In nature, objects are called gravity when they are attracted to the Earth ' s heart, and gravity is simulated in the physical engine and can be changed by parameters.

The rigid gravityScale attribute is a gravity zoom factor that can be changed by adjusting the value, which can be positive or negative, including positive or negative. The default value is 1, that is normal gravity, and the IDE is shown in figure 2-2 above. If the value is 0, it means no gravity. A value greater than 1 means a multiple of normal gravity, and the greater the gravity is. The negative value is the negative value of the gravityScale attribute, which is the opposite gravity, and the smaller the value is the opposite gravity.

#### Angular speed `angularVelocity`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-3-c03e6064.png) 

(Figures 2-3)

AngularVelocity properties are angular velocity. Angular velocity is simply understood to be an angular shift of unit time and rotates at radians per second. When we set the agularVelocity properties as a positive value, the clockwise shift. When the angularVelocity properties are negative, the counterclockwise shift. The absolute value of the attribute values is larger, the faster the rotation move. The default value for the angulaVelocity properties is 0, and there is no rotation shift at this time, as shown in Figure 2-3.

#### ♪ The horns are blocked ♪ `angularDampin`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-4-6efa4c0e.png) 

(Figures 2-4)

The resistance is a declining feature caused by external effects or by its own causes, while the rigid angular agular agular agular agular agglomerations relative to angular velocity, which causes the rotation rate to decline. The default value is 0, which means there is no resistance, such as figure 2-4. The resistance is usually between 0 and 0.1.

#### Linear speed `linearVelocity`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-5-d4afe109.png) 

(Figures 2-5)

The linearVelocity properties of the solid are called linear velocity or linear velocity, which refers to the linear velocity of the object and, if the object moves in a curve, the unit velocity in the direction of the line of the curve path is immediate.

Line velocity is a vector value, a physical amount of both size and direction that describes the speed and direction of a mass point that moves a curve.

In LayaairIDE, linearVelocity attribute value, for`x,y`velocity values in coordinates direction, for example, as exemplified in Figure 2-5`10,10`, which indicates a velocity of 10 for x coordinates (right) and 10 for y coordinates (down). The coordinates can be negative and the absolute values of the coordinates are larger and faster.

> In understanding the relationship between an angular speed and a line speed, if we draw a curve around a point of origin, the curve is an angular speed from the beginning to the end, and the length of the curve is a line speed divided by a unit of time.

#### Linear blockage `linearDamping`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-6-f5e577c9.png) 

(Figures 2-6)

The rigid linearDamping properties are linear speed resistance factors, which cause linear speed to decline. The range ranges from zero to infinite. The default value is zero, which means there is no barrier, such as figure 2-6. Usually the barter values should be between zero and 0.1.

#### ♪ Bullets `bullet`

![IMG](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-7-9e52c520.png) 

(Figures 2-7)

In some cases, physical engines may fail to capture some of the collisions that have occurred, leading to the penetrating of each other.

The rigid bullet attribute, which is a bullet in Chinese, describes objects that move at the same speed as a bullet fired, and the bullet attribute is used to prevent high-speed penetration.

The default value of bullet is false, as in figure 2-7, which saves performance without puncture treatment (continuing collision detection). When set to true, a high-speed penetration is prevented by continuous collision detection.

#### ♪ Allow hibernation `allowSleep`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-8-c12e8123.png) 

(Figures 2-8)

The physical engine is used to simulate performance. When the body stops moving, we can actually not simulate it. When the body is set to be dormant, it skips the simulation of the body until it is removed from it by another body, saving performance.

The rigid alowSleep attribute, in Chinese, allows hibernation, with a default value of sure, as shown in figure 2-8. If you want to remain awake, set to false to close the allowed hibernation.

#### Allow rotation `allowRotation`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-9-393daa7e.png) 

(Figures 2-9)

The rigid alowRotation attribute, which is allowed to rotate in Chinese, actually understands or is somewhat different from the literal meaning. Here it is possible to control whether or not the angle of the rotation changes during a solid collision. The default value is True, as shown in figures 2-9. It is more natural to allow a natural impact to be simulated when a first impact occurs. When set to false, the angle does not change after a collision.

For example, a sharp knife that is free to go by gravity, hoping to touch the floor and end up lying flat on it. Still, it's still standing, and it can be controlled by alllowRotation properties.

#### Collision group `group` 

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-10-249f2b41.png) restitution

(Figure 2-10)

Group properties set the collision group to which the current rigid body belongs. The default value is 0, for example, figure 2-10.

The rules for collision groups are as follows:

1. If two objects have a rigid group equal and the group value is greater than zero, they will always collide.

2- If two objects have an object of the same size group and the value of the group is less than zero, they will never collide.

3. If the rigid group value of the two objects is equal to 0 or not equal, the impact class category and the collision mask mask are used to determine whether a collision is occurring.

#### Collision category  `category`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-11-84722c6c.png) 

(Figure 2-11)

Category properties represent the type of collision, used in association with the collision group group group group, with a default value of 1 (two sub-pliers of 0), as shown in figure 2-11.

When the collision group (group) of two objects is equal to 0 or not equal, the type of collision is specified using the lower side value of 2. This attribute receives a field with a range of 2 in [1,2,31], and 32 different types of collision are available.

> The cavity set value of 2 is not mandatory and the absence of such a rule does not trigger a misreporting, but a mask value and category are required to be used in advance to perform a position check, otherwise simple category fixation may lead to an error.

#### Collision mask `mask`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-12-82eb0a63.png)  

(Figure 2-12)

The mask properties represent the collision mask with a default value of 1, as shown in figure 2-12.

If category is the type ID used to set the collision group, the collision mask mask is used to specify which object you want to collide with.

You need to know how to set the value of mask. You can use it.**Bitwise or**Operations and adjustments**Different or different**Operations get the specified value.

Usually, we use a lot of bit-by-post or a lot of calculations, for example, to collide with four objects with category properties, 1, 2, 8 and 4, respectively. Then we set the object to collide with mask properties to 15 (i.e. 1).|2|8|4 bit result. To simplify the understanding of costs, we can also interpret the binary by bit or by operation, by appearance, as a decimal sum (1+2+8+4) but it must be understood, in essence, that**by bit or by**bit result.

> For more information on collision clusters, categories, masks, and location calculations, reference can be made to web files:[2D physical collision grouping details](/layaair-ts/ide/use-ide/rigidbodygroup/)

#### New body tags `label` 

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-2-13-c5e5c23b.png) 

(Figure 2-13)

Label properties are the name of the rigidized label, the default value is RigidBody.

When we want to identify the rigid body in the project code by custom label name, we can set it in the label properties.

## #2.2 Collision body `collider` 

The LayaAir engine and IDE, based on the Box2D physical engine shape (shape) cover collisions (collider) that are easier to understand and use.

### #2.2.1 Collision-surgery relationship

Collision bodies, by definition, are components of a shape that detects collisions, whereas rigids are components that enable the object to acquire gravity and acceptance.

In LayaAirIDE, a collision body component is used, but if it does not add a rigid body, it is forcibly added. The collision body is a 2D collision geometric structure that must be attached to the rigid body. The material is friction and restoration.

### 2.2.2 Types of collision body

<img src="/zh/3.0/ide/physicseditor-physics2d-3.png" alt="img" style="zoom:80%;" />  

(Figure 3)

There are five types of LayaAir collisions, as shown in figure 3. We call them rectangular collisions based on the physical characteristics of the 2D geometry.`BoxCollider`, circle collide`CircleCollider`Linear collide.`ChainCollider`Polygonal Collision`PolygonCollider`♪ On the edge of the rim ♪`Edgecollider`(Box2D 2.4.1 Added)

> BoxCollider can also be called box impactors, and chainCollider can be called chain collision bodies.

### #2.2.3 Foundation properties of the collision body

All five collision bodies are inherited by the ColliderBase, which has common sub-class properties. We will first describe the properties of the generic properties and sub-category properties. Later we will describe the properties of each impact body separately.

#### Coordinates `x`、`y`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-4-1-81eb9790.png) 

(Figure 4-1)

The coordinates of the collision body are the same as the coordinates of the parent-son node. The x and y properties are the coordinates of the deflection of the node to which the collision body belongs, with a default value of 0. As shown in figure 4-1, the coordinates of the collision body x and y are modified by the position of the deviation of the node.

#### Friction coefficient `friction`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-4-2-9259178c.png) 

(Figures 4-2)

The friction coefficient is the ratio of friction and action between the two surfaces to the vertical force on one surface. In reality, it is related to the roughness of the surface of the object and not to the size of the area of exposure.

The physical engine simulates the friction coefficient, with a property value set range of 0 to 1, the greater the value, the greater the friction, the 0 for no friction, the 1 for strong friction, and the almost immobilized friction. The default value is 0.2, as shown in Figure 4-2. 

#### Restore `restitution`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-4-3-23341995.png) 

(Figures 4-3)

The restitution properties of the collision body are restored, and the recovery allows the object to bounce, and we can imagine playing ping-pong, basketball, etc. to restore the properties that make it pop-up or pop-up. So it is a elastic collision.

For restic properties, we can understand as a elasticity factor. Values range from 0 to 1, the larger the elasticity. If the default value in figure 4-3 is 0, it is not flexible at this time, and one collision is fully elastic and bounces at the same speed. 

#### Density `density`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-4-4-cab6178f.png) 

(Figures 4-4)

Density is the mass of the volume. When an object has a greater density, the quality of an object is greater, and it is relatively more difficult to move when it crashes.

The density density value can be zero or positive, and if zero, it will be a static object. The default value in IDE is 10, as shown in figure 4-4. It is suggested to use a similar density, which would make the stack more stable when multiple objects are stacked together.

#### Is it a sensor? `isSensor`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-4-5-e45bc48a.png) 

(Figures 4-5)

When the logic of the game is to determine whether the two collision bodies are in contact with each other, there is no need for a collision reaction. This can be done through sensors. Sensors detect collisions without a collision reaction.

isSensor's default value is false, which means that it is not a sensor, as shown in Figure 4-5. When set to true, it is a sensor, which triggers a collision event, but does not generate a collision reaction.

#### Collision body label `label`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-4-6-5e61ac3f.png) 

(Figures 4-6)

Collision body labels, like rigid labels, are used for identification control in the project code when the label name is customised.

The default value for the label properties is the current type of collision body, and in the 2D example project created by LayaAirIDE, the rectangular collision body of the floor, BoxCollider, uses a custom label round, as shown in figures 4-6.

### 2.2.4 Rectangular collisions `BoxCollider`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-5-1-3c505854.png) 

(Figure 5-1)

#### Wide `width、height`

The rectangular collision body BoxCollider, or a straight translation into a box impact, is a closed rectangular parallel quadrilateral collision box, and the default BoxCollider width equals the width of the node. If the width of the node changes, the Width and height change of the BoxCollider can be manually changed. Or the width of the node is matched by the fitsize function.

#### Fit for width `fitsize`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-5-2-4e24a7bf.png) 

(Chart 5-2)

The size of the collision body does not automatically follow when the width of the node to which the BoxCollider collide is based is changed. The quick approach is to click on the fitsize button shown in figure 5-2 to automatically change the size of the collide by the current width of the node and to make the size of the collide larger than the width of the node.

### 2.2.5 Circular collision body `CircleCollider`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-6-1-3a9d21fb.png) 

(Figure 6-1)

#### Radius `radius`

The circle collision body, CircleCollider, is a closed circle box, the size of which is controlled by radius, the greater the radius, the larger the circle frame of the collision.

When a node is added to the CircleCollider component, the radius value is defaulted to half of the width of the node. If the width of the node is changed, a manual modification of the radius radius value is required, or half of the node width is set by a fast fix of the fitsize.

#### Fit for radius size`fitsize`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-6-2-5456f83b.png) 

(figures 6-2)

In the case of the four different types of collisions, only BoxCollide and CircleCollider support the function of automatic collating body size.

### 2.2.6 Chain-string collision body `ChainCollider` Polygonally collided bodies `PolygonCollider`

The two collision bodies, ChainCollider and PolygonCollider, have a common attribute, in addition to the underlying properties of succession, Points. They all use x, y coordinates to indicate a line node, a segment or a side between the two nodes, both of which can add points directly to allow ChainCollider to be a chain node of any kind and Polygon Collider to become a random polygonal collider.

#### Set up the coordinates `Points`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-7-1-01e25b24.png)  

(Figure 7-1)

Points attribute is a pool of points consisting of x-y coordinates, each of which is a point, and each of which is separated by commas.

In addition to entering coordinates directly in the property bar, you can move faster in the editing interface. Drag a line or point on the edge to change the position, click a segment or edge to add a new line point. A point on the double-click line or point on the edge can remove the point.

ChainCollider consists of a minimum of two point segments, and the link shape cannot be intertwined (the different linear collage bodies are intertwined).

PolygonCollider consists of a closed triangle of at least three points, with a maximum of eight points (more than reporting) and a condensed polygon.

So let's note that ChainCollider collide is an uncomplicated shape or line segment, and PolygonCollider is an overall contour polygon. As shown in figure 7-2 below.

![img](/zh/3.0/ide/physicseditor-physics2d-7-2.png)  

(Figures 7-2)

> The diagonal polygon is not supported. If it has to be dimpled, it can be combined with multiple convex polygons.

The chain collision body ChainCollider can automatically eliminate a heavy collision and provide a one-sided collision in Laya Air2.1.1. The single-sided collision of the chain collision body depends on the entanglement order of the chain collision body, and the collision hairline is outward when the chain collide is reversible; and the collision hairline is inward when it is entangled. As shown in Figure 7-3:

 ![7-7](/zh/3.0/ide/physicseditor-physics2d-7-3.png)  

(Figures 7-3) 

The dynamic demonstration of anti-clockwise collisions is shown in figure 7-4 of the Motion:

<img src="/zh/2.x/layaair-ts/ide-use-ide-box2d-7-1-9c6a96d4.gif" alt="7-1" style="zoom:50%;" />   

(Model figures 7-4)

A dynamic demonstration of the timewise entanglement of collisions is shown in figure 7-5 of the Motion:

<img src="/zh/2.x/layaair-ts/ide-use-ide-box2d-7-2-a29c2c47.gif" alt="7-2" style="zoom:50%;" />  

(Model figure 7-5)



### #2.2.7 Borderline impact body `Edgecollider`

Sideline Collision Body`EdgeCollider`It's a new collision body for LayaAir 2.2.1. This collision body collide with the chain.`ChainCollider`Very similar. The attribute parameters are exactly the same, and the appearance looks similar, especially when they are also in a two-point segment.

But the difference is the point coordinates.`points`the value of the borderline collision`EdgeCollider`Only the lines of the two endpoints are available, as shown in figures 7-6.

![7-5](/zh/2.x/layaair-ts/ide-use-ide-box2d-7-5-1343370b.png)   

(Figures 7-6)

Chain collision body`ChainCollider`These may be lines of two endpoints or folds of multiple points, as shown in figure 7-7:

<img src="/zh/3.0/ide/physicseditor-physics2d-7-7.png" alt="7-4" style="zoom:50%;" />   

(Figures 7-7)

Also, ChainCollider can only collide unilaterally, and the other side can cross through. `Edgecollider`But when multiple edge collisions are connected through the dome, the mechanism of storing adjacent dots is used to remove the dots from the dots in order to prevent collisions within the dots. As shown in figure 7-8, because the Box2D algorithm for processing dotted collisions only supports single-sided collisions, the dotted collisions can only occur unilaterally at this time.

![7-6](/zh/2.x/layaair-ts/ide-use-ide-box2d-7-6-cbcee78a.png)  

(Figures 7-8)

It is important to note that, beginning with the Laya Air2.1 version, both the edged collision body and the chain colliding body are not affected by gravity. The former version of physics, the chain collision body ChainCollider, is capable of being affected by gravity.

Side-collecting bodies can collide with rectangular bodies, circular collage bodies and polygonal collage bodies, but they cannot collide with themselves or with unclosed chain collision bodies. Because the collision algorithm used by Box2D requires at least one of the two collision shapes to be large.

## 2.3 joints `Joint`

 The joints are used to bind the physical world to the physical world or to bind each other. For example, puppets, bells, etc. in games are the applications of joints.

The LayaAir engine has 10 joint components that can be added directly to IDE, as shown in figure 8.`DistanceJoint`The gear joint. `GearJoint`The motor joint.`MotorJoint`Mouse joints`MouseJoint`, transvestite joint`PrismaticJoint`Slider joint`PulleyJoint`Rotation joints`RevoluteJoint`The rope joint.`RopeJoint`Welding joints.`WeldJoint`, wheel joints`WheelJoint`。

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-8-91814e3f.png) 

(figure 8)

### 2.3.1 Distance joint`DistanceJoint`

Distance joints describe the distance between two rigid anchors, and maintain the distance of this constraint. By default, they always connect two points like iron bars. They can also connect two rigid points like springs.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-9-1-0e5dde37.png) 

(Figure 9-1)

#### ♪ Another rigid `otherBody`

Distance joints must consist of two rigid bodies, and the other BodyD properties are used to bind another rigid body, where the target node or target node in the layer is dragged to the attribute field. After drag, as figure 9-1 shows. Double-click the tied other BodyD properties input bar, where the bound target is automatically rolled out and continuously blinked in the layer panel, so that we can quickly locate which of the bound.

As for the relationship between the two rigids, who is bound or bound (otherbody), combines the practical business logic considerations. Just to reflect the binding relationship between the two, who is the bounder, and there is no difference.

#### Another anchor point `otherAnchor`I don't know. I don't know. `selfAnchor` 

Each has a solid anchor, defaulting on the upper left corner of its own.`(0,0)`(Coordinate) When you use distance joints, the selected mid-distance joints, a red and green dot will appear in the scene editor panel, a green dot will be your anchor, SelfAnchor, and a red dot will be another hardened anchor for another Body. If the developers do not specify manually, they will be bound to another original IDE defaulted creation.`(0,0)`. The effect is shown in figure 9-2 below.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-9-2-5ed31262.png) 

(Figures 9-2)

Usually we specify anchor positions, such as examples of bells, as shown in figures 9-3 below.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-9-3-d24905f6.png) 

(Figures 9-3)

#### Vibration frequency `frequency`

![10-1](/zh/2.x/layaair-ts/ide-use-ide-box2d-10-1-f275f836.png) 

(Figure 10-1)

By default, the joint link is fixed. If you want the joint to be flexible, you can adjust`frequency`(Voice frequency)

In order to make it more intuitive, figure 10-2 is a motion picture.`frequency`Default, middle`frequency`It's worth 0.8. Right is.`frequency`Value 3.

![10-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-10-2-70be7c53.gif)  

(Model figure 10-2)

#### Denied rate`damping`

![11-1](/zh/2.x/layaair-ts/ide-use-ide-box2d-11-1-0bfb5621.png) 

(Figure 11-1)

Disruption rate`damping`It affects the elastic vibrations, zero is either unstoppable or unlimited. But it's suggested to take values between 0 and 1.

We're going to have to do it against the figure 10-2.`damping`The set value is 1, so the effects are seen, as shown in figure 11-2 of the motion, affecting the range of vibrations and the rebound effect.

![11-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-11-2-85f417a7.gif)  

(Model figure 11-2)

#### Static length`length`

![12-1](/zh/2.x/layaair-ts/ide-use-ide-box2d-12-1-2da79de5.png) 

(Figure 12-1)

`length`The value is the distance from the anchor point to the other anchor point (which is affected by the vibration frequency value). The default value 0 is not the length.

An example of the effect of the vibration frequency map above, we remove the blockage effect and set the length value to 20 hours, as shown in the moving figure 12-2.

![12-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-12-2-238e1924.gif) 

(Model figure 12-2)

#### Whether the connector crashes `collideConnect`

![13-1](/zh/2.x/layaair-ts/ide-use-ide-box2d-13-1-13e8260c.png)  

(Figure 13-1)

`collideConnect`It's to control whether the hard body connecting the joints to the two ends can collide, and the value to the True is allowed to collide, so the connected hard body does not form a penetrating phenomenon, as shown by the effect on the right side of the moving chart 13-2. However, the default value is false, and there is no physical collision, so the two spheres on the left side of the moving chart 13-2 penetrate directly.

![13-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-13-2-e3e59dda.gif) 

(Model figure 13-2)

#### Minimum length`minLength`(LayaAir2.1 new)

![13-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-13-2-b2f9d791.png)  

(Figures 13-3)

Minimum length`minLengh`Properties added by LayaAir2.1, minimum length`minLength`Sets the minimum distance length between the two rigid anchors, the default value being 1.

#### Maximum length`maxLengh`(LayaAir2.1 new)

![13-3](/zh/2.x/layaair-ts/ide-use-ide-box2d-13-3-0687b17f.png) 

(Figures 13-4)

Maximum length`maxLengh`Properties added by LayaAir2.1, maximum length`maxLength`Sets the maximum distance between the two rigid anchors, with the first meaning that the default value is used.

#### Note points:

It's from the joint.`otherBody`、`selfAnchor`、`otherAnchor`、`collideConnected`All of these properties are read-only properties, but only for the first time the value is valid (e.g., with attribute values in IDE), and do not support dynamic change of attribute values.

### 2.3.2 Rope joints`RopeJoint`(LayaAir2.1 deleted)

> The rope joint Rope Joint was deleted in LayaAir2.1.1.1 and, if it is used, it could be replaced by the distance joint DistanceJoint in this version.

The rope joints are similar to the distance joints, with a slight difference that the distance joints are flexible (vibrating frequency) and subject to their influence; the rope joints can only set fixed maximum distance lengths through maxLength.

#### Maximum length `maxLength`

![img](/zh/3.0/ide/physicseditor-physics2d-14-1.png) 

(Figure 14-1)

Maximum length`maxLength`Sets the maximum distance between your anchor point and the anchor point at the other end of the joint.`maxLength`attribute. As shown in figure 14-2 below, the left is the default value 1 and the right is the fixed value of 200.

![14-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-14-2-622ec57a.gif) 

(Mobile figure 14-2)

#### Other notes:

Other attributes are understood as distance joints and are not repeated.

### 2.3.3 Mouse joints `MouseJoint`

Mouse joints are used to manipulate objects by mouse. It tries to drag the object to the current mouse position.

#### The anchor point `anchor`

![15-1](/zh/2.x/layaair-ts/ide-use-ide-box2d-15-1-c5e9ccc6.png)  

(Figure 15-1)

Because the mouse joint is a constraint between the rigid and the mouse, by default, the anchor point is where the rigid is in the mouse point. As shown in moving figure 15-2.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-15-2-f6ba0c43.gif)  

 (Model chart 15-2)

If we set the anchor,`anchor`, the control point of the joint is bound by the anchor point. As shown in moving figure 15-3.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-15-3-320fc2a1.gif)  

 (Model Chart 15-3)

> `anchor`is a read-only attribute, but only for the first time the value is valid (e.g., the attribute value is set in IDE) and does not support dynamic change of the attribute value.

#### The strongest `MaxForce`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-16-1-175bbf92.png)  

(Figure 16-1)

The strongest is the maximum force that the mouse will exert when dragging the target of the mouse joint, the default value of 10,000. If we change to 100, we will find only a relatively small pull. For example, the target is not able to pull up. The effect is shown in figure 15-2.

![16-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-16-2-e951ccbb.gif) 

 (Model figure 16-2)

#### Other notes:

Other attributes are understood as distance joints and are not repeated.

### 2.3.4 Welding joints`WeldJoint`

Welding joints are characterized by the fact that the hardened body at both ends cannot move relatively, as the whole welded together.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-17-1-45f8f8e0.gif) 

 (Mobile figure 17-1)

The movement chart 17-1 above is a comparison of the effect of the distance joints, and we can see that the right-hand ladder is a distance joint bound by the static rigidity, and we hit it with the mouse joint, although the distance bound is constant. But the direction of the movement has changed. The left sphere is also bound by the static rigidity. Because of the properties of the welding joint, the left sphere does not move, and it is like welding above the static rigidity.

Moreover, we note that the welding joints below, although not static, maintain relative angles and positions as a whole.

So if we want him to stay in relative position or move a little bit, we can set the vibration frequency.`frequency`, leave the two welded rigids with some elasticity, as shown in Motion Chart 17-2.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-17-2-5142ed85.gif) 

 (Mobile figure 17-2)

#### Other notes:

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-17-3-0c143337.png) 

 (Figures 17-3)

Other attributes can be understood by reference to distance joints and mouse joints, so that they are not repeated.

### 2.3.5 Slider joints `PulleyJoint`

The slider joint is a physical slider that simulates the leverage of a change in the flow direction. When one of the chromosomes of the slider joint moves, the chromosomes at the other end of the wheel follows the movement by constraints. For example, when one object rises, the other falls. The effect is as shown in figure 18-1:

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-18-1-4b673a1c.gif) 

 (Model figure 18-1)

> Motion diagram 18-1, drag the triangle and combine the mouse joints

#### Another range point`otherGroundPoint`The point of scope.`selfGroundPoint`

Because the slider is based on the principle of leverage, the range is the end of the movement, and as figure 18-1 shows, the range does not continue to move in the same direction as the original motion. Figure 18-2 below, the green point in the red circle is the point where the slider binds itself.`selfGroundPoint`, the red dot in the red circle is another range point of the slider binding connection.`otherGroundPoint`。

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-18-2-1dfb98eb.png)  

 (Figure 18-2)

The initial range and the anchor are reconnected, all of them.`0,0`At this point, adjustments would be required to project requirements, as shown in figure 18-3.

![18-3](/zh/2.x/layaair-ts/ide-use-ide-box2d-18-3-aff54320.gif) 

 (Mobile figure 18-3)

#### Move ratio`ratio`

`ratio`The attribute value can be used to simulate a slider group, which can make the speed of movement of one party multiplier to the distance of the other. For example, we add a slider joint to the square and set it up.`ratio`The attribute value is 2.5. As shown in figure 18-4, it is clear that the speed of the drop in the left triangle is 2.5 times higher than that of the right cube.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-18-4-73d4beb6.gif) 

 (Mobile figure 18-5)

#### Other notes:

- These properties of the slider joints are read-only properties, which are only valid for the first time.
- Other non-presented attributes can be understood by reference to the properties of the distance joint.

### 2.3.6 Mada joint `motorJoint`

The Mada joint is a constraint by setting maximum force and maximum torque, allowing A (self) to reach the target position (the deviation of B).

Even if B. is in motion, it will eventually reach the relative target of B. and always maintain its relative position and angle.

#### Linear offset `linearOffset`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-19-1-861239dd.png)  

 (Model figure 19-1)

Linear deviation values, based on the position of the other Body, and when the force is exerted, the left side of the figure 19-2 is the default.`0,0`The effect. The right side is set.`50,50`Offset effect.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-19-2-318947e4.gif) 

 (Model figure 19-2)

#### An angle shift `angularOffset`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-19-3-b9297658.png) 

 (Figure 19-3)

The value of the angle deviation is a rotational deviation based on the Bx1 (other Body) angle, and when a tortile is applied, the effect of the angle deviation is not set on the left side of the moving figure 19-4 (default value 0) and the angle deviation effect of the 180 degree rotation is set on the right side.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-19-4-f6b266c9.gif)    

 (Movement 19-4)

It's not the first time that a person is in a state of emergency, but it's the only way.`angularOffset`, the attribute value is the radian value, not the angle value.

> radians calculation formula: angle X (⁇ / 180)
>
> Here's an additional explanation for finding out when writing this document.`angularOffset`Not valid, BUG, a physical engine belonging to box2d, which we have repaired in the official version of LayaAir 2.9.0, or replace the 2D physical engine library by copying >2D = 2.9.0.

#### The strongest `maxForce` With maximum torque `maxTorque`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-19-5-13809901.png) 

 (Figure 19-5)

In the calculation of physical engines, a stress needs to be calculated to meet the constraints, which can be very strong. Usually, to increase the stability of the calculation, a maximum stress limit needs to be set.

In the motor joint,

`maxForce`It's used to limit it to linear deviation.`linearOffset`The maximum strength at the time of the constraint.

`maxTorque`It's used to limit it to an angle deviation. `angularOffset`The maximum value of the twisting effect at the time of this constraint.

The default value of the strongest and maximum torque is 1000, which the developers can adjust to their actual needs. If set at 0, it is limited to zero, which leads to a failure to reach the binding conditions. For example, it cannot reach linear deviations, or it cannot reach the angle of deviation.

The previous figures 19-2 and 19-4 respectively set the strongest and the greatest twist effect.

#### Revision factor `correctionFactor`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-19-6-de8e13b2.png)  

(Charts. 19-6)

The correction factor is the movement rate parameter that changes your body when you reach the target material position. The range of values is 0-1, the faster the value moves.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-19-7-6d5ebfff.gif) 

 (Model 19-7)

The left side of the figure 19-7 is the default 0.3, the right is 0.05, and it is clear that 0.05 is much slower.

### 2.3.7 Rotation joints `RevoluteJiont`

Rotation joints will force two rigids to share the same anchor, which is often referred to as the knob. Rotation joints have only one degree of freedom and two rigids are in relative rotation.

> Skip the properties that were introduced to the previous section. Ununderstandable ones can be turned forward.

#### Start the motor `enableMotor`..Mada speed `motorSpeed`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-20-1-1ec50ee2.png) 

(Figure 20-1)

We need to start the motor.`enableMotor`Properties Value Set to`true`。

> When the motor is turned on, the speed of the motor and the value of the maximum motor twist will be effective.

And then set the maximum speed of motors to turn.`motorSpeed`, the effect shown in figure 20-2 of the action chart shows that the left is clearly faster, and that is the effect of setting the motor at a higher rate than the right.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-20-2-129f796e.gif)  

 (Mobile figure 20-2)

To demonstrate only the speed contrast, the triangulation is fixed in the figure 20-2. If the triangle is restored to the default dynamic rigidity, when the motor is high, we can see the effect of the relative rotational joint movement, as shown in the figure 20-3.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-20-3-6300a3ef.gif) 

(Mobile figure 20-3)

#### The biggest motor twister `maxMotorTorque`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-20-4-d352bdc5.png) 

(Figures 20-4)

The maximum motor torque is the greatest torque that motors have. The higher the value, the higher the initial spin. Zero hours, no rotation.

In the effects of the previous action chart, because`motorSpeed`It's the maximum turn, and the maximum motor twist.`maxMotorTorque`The default value is 10,000, so there's a higher speed from the start.

♪ When we put`maxMotorTorque`When the value is set to a smaller value, the initial speed is slow, and then gradually reaches the settings for the motorSpeed properties. The effect is shown in the middle of figure 20-5.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-20-5-e0b30e50.gif) 

(Model figure 20-5)

And as we can see, the left side of the 20-5 figure is not even turned.`maxMotorTorque`Set to zero cause.

And even if it's not...`maxMotorTorque`The value set is big when `motorSpeed`The value set is smaller, and the speed of the transition is still limited by the maximum motor speed and is not going to be faster. The effect is shown on the right side of the figure 20-5.

#### Enable constraint`enableLimit` Bottom angle`lowerAngle`The ceiling angle.`upperAngle`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-20-6-48a24ce1.png) 

(Figures 20-6)

When Enabled (`enableLimit`Yes.`true`After, lower angle`lowerAngle`The angle with the cap`upperAngle`These two attributes will only be effective.

Lower limit angle`lowerAngle`It is a radial value that sets the minimum rotation angle of the spinal joint, which remains valid when the motor is not able to turn enough, even if the motor is not activated.

Maximum angle`upperAngle`is the radians to set the maximum rotational angle of the spinal joint. Even if the motor's torque is greater, it is subject to the maximum angle.

The results are shown in figure 20-7.

 ![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-20-7-c4f2fd78.gif) 

(Model figure 20-7)

### 2.3.8 Transient joints `PrismaticJoint`

`PrismaticJoint`, which is the object of a transverse or reverse movement of two rigid bodies in a specified transverse axis, which has only one degree of freedom and cannot rotate. So, although prismic translates directly to the prism, we're going to have to move the`PrismaticJoint`It's called the smoothing or moving joints that make memory easier to understand.

#### Axis`axis`Open the motor.`enableMotor`The motor speed.`motorSpeed`Max. Madali.`maxMotorForce`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-21-1-63063fff.png) 

(Figure 21-1)

When I introduced the motor joint, there were two kinds of forces, action and torque.

The last spin joint only used the torque of motors. The torque joint of this to the torque of motors.

So, like a spin joint, when you use a transvestite joint, you have to turn on the motor.`enableMotor`Set As`true`It's only the biggest motor torque of the spin joint here.`maxMotorForce`The speed of motors.`motorSpeed`It has become the maximum speed of movement after motors have been activated.

And the direction of movement depends on the axis properties.`axis`, the attribute value is a vector, default`1,0`is to move right along the X axis, and vice versa, move left on the X axis`-1,0`. The specific effects can be referenced in figure 21-2.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-21-2-44c610c5.gif)  

(Model figure 21-2)

#### Enable constraint`enableLimit`Move lower limit`lowerTranslation`Ceilings of transfers`upperTranslation`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-21-3-1ec2c96d.png) 

(Figure 21-3)

When moving joints are enabled (`enableLimit`Set As`true`After that, there is a lower and upper limit to the scale of the movement, similar to the rotational joint.

Move lower limit`lowerTranslation`It means the shortest distance to move is to move to the anchor.`anchor`How far? Even if the Madalis were not activated, they would be affected by this restriction.

Move caps`upperTranslation`It means that the maximum distance to move can be at the anchor point.`anchor`No matter how far, and no matter how big the Madalis are set, they will not move.

The effect of the floor versus the ceiling is shown in figure 21-4.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-21-4-e87b83e7.gif) 

(Model figures 21-4)

### 2.3.9 Gravity joint `GearJoint`

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-22-1-30feb86f.png) 

(Figure 22-1)

#### Tie the joints`joint`

We see gear joints through figure 22-1.`joint1`and`joint2`It is no longer rigid but two joints, and it must be rotational or smoothing.

This is because the gear joint is a simulation of the actual gear effect by means of a gear that drives another gear to rotate or move.

 ![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-22-2-56ac201c.gif) 

(Model figure 22-2)

In figure 22-2, we use two moving joints and two rotating joints to form a complex set of gear joints.

The joints of the gears seem to be the simplest in terms of the number of properties on IDEs. They are actually a joint that is not easily understood by the newcomers, and in this section, they are designed in detail for the developers.

First of all, we need to understand the nature of the gear joint, which is to use a joint's motor to drive all the associated joints.

So, let's start with a power joint, for example, in moving diagram 22-2, where we use the upper level of moving joints as an engine joint for gears.

> Tips：
>
> To keep joints from falling, all joints should be set at zero weight, or they will fall directly.
>
> A hardened and physically active body should not be in the form of static or kinetic type, otherwise it would be unable to function by force.

#### First step:

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-22-3-6c5de491.png) 

(Figure 22-3)

As figure 22-3 shows, we add a solid and rectangular collision to a node called box. Then we add a flat joint and set a flat direction (axis)`axis`), turn on the motor.`enableMotor`, set the moving speed (`motorSpeed`)。

> Here, on joint properties, there's no need to bind other restraints.`otherBody`）。
>
> After this gear example, all joint properties are not tied to other binding rigids.

#### Second step:

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-22-4-dbdb6975.png) 

(Figures 22-4)

As figure 22-4 shows, we add a rigid and circular collision to a node called lala1, and then we add a rotating joint, with anchors as the central point. The motors and other switches are left untangled, so as to keep the default shut. Because we add gear joints to lala1 and we link the rotor joints of the lala1 node to the flat migration joints of the box node (as figure 22-4 arrows indicate), the flat knobs of the box node provide a boost to the rotor knobs of lala1.

And so, the gear joints are fully made. And when you run, you can see that the box that moves along the x-axis to the left side is driving a counterclockwise rotation of the lata1.

#### Step N:

When more gear structures are needed, all the subsequent joints, the way we connect, whether rotation joints or flat joints, to be part of a gear group, not only add the corresponding physical joints, but also add the gear joints to the nodes to which they belong. And binding the relationships is basically to tie your rotor joints or the flat joints to the joint1 or jonit2 of the gear joint. The other binds the joints with which you intend to have the gear bite. You can refer to figures 22-5 and 22-4. It is basically a repetition of the second step of the process.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-22-5-21e40b02.png) 

(Figure 22-5)

#### Rodent coefficient `ratio`

The gear coefficient is a ratio value similar to the move rate described earlier in the slider joint. For smoothing it is the rate that affects movement, and for rotation it is the rate that influences the swing, the value can be negative.

### 2.3.10 Wheel joints`WheelJoint`

Wheel joints are specially designed for vehicles, and they provide both smoothing and rotation, with springs and stifling shocks to simulate the car's hangar. Rotating motors can be used to simulate the start-up and brakes of cars.

> The attributes described in the preceding subsections are not repeated in this subsection, and what is not understood can be reversed in the past.

#### LayaAir2.1 Add properties:

Strength moves bound.`enableLimit`

![23-2](/zh/2.x/layaair-ts/ide-use-ide-box2d-23-2-3b26a786.png)  

(Figure 23-1)

When Enabled (`enableLimit`Yes.`true`After, move the lower range`lowerTranslation`And move range cap`upperTranslation`It will not enter into force.

Move range lower limit`lowerTranslation`

![23-3](/zh/2.x/layaair-ts/ide-use-ide-box2d-23-3-d2087fcb.png)  

(Figure 23-2)

Lower limit of the scope of the rigid move`lowerTranslation`It means the shortest distance to move from the anchor.`anchor`How far can it be, and even without the use of the Madary, it will be affected by this limitation.

Move range ceiling`upperTranslation`

![23-4](/zh/2.x/layaair-ts/ide-use-ide-box2d-23-4-6631054f.png)   

(Figure 23-3)

Upper limit of the scope of the movement of the rigid body`upperTranslation`It means the maximum distance to move from the anchor.`anchor`How far can it be, no matter how big the Madalis can be when they reach the limit.

#### Watch out for wheel joints

##### ♪ Tie the hardened

In wheel joints, all rotation wheels can be tied to the same body size, as shown in figure 23-1.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-23-1-8af93353.png) 

(Figures 23-4)

##### The anchor point

Since the wheels rotate around their own circles, they must be used as the control anchor for the wheel joints.`anchor`, as shown in figure 23-1 for wheel joints to the right`anchor`attribute configuration.

##### Vibration frequency

The vibration frequency is actually a spring elasticity factor, with the default value in the engine being 5, which can be adjusted for business needs, but not too small, which could result in unstable combinations of wheels and cars.

#### Effect presentation

Finally, we will show the running effects of wheel joints that adjust the attribute values, as shown in moving figure 23-2.

![img](/zh/2.x/layaair-ts/ide-use-ide-box2d-23-2-77b93bc7.gif) 	

(Model figure 23-5)

## III. Life cycle of physical collisions

For all physical attributes described earlier, the developers can adjust the properties in IDE and then run directly to see the effects without having to write a line of code.

From this chapter, we'll see what the physical life-cycle approach is in the script.

> If there are new people who do not understand the life cycle, then go to the Layabox web-based documentation and develop the relevant documentation to fill in the base.

## 3.1 onTriggerEnter

`onTriggerEnter`It is the first time that a physical collision occurs, i.e., the first collision within the life cycle of the collision, an automatic life cycle false method.

## 3.2 onTriggerStay

`onTriggerStay`It is the auto-executed life-cycle virtual approach that triggers each frame before the second collision within the collision life cycle and before it leaves.

## 3.3 onTriggerExit

`onTriggerExit`It is an automatic life-cycle virtual approach at the end of a physical collision.

> Tips:
>
> The above approach occurs throughout the life cycle of each collision, for example, from entry to departure as "Enter, Stay, Stay,, Exit"
>
> When we set the collision body for the display nodes, the developers can attach the Script scripts to these nodes. In the scripts, you can rewrite the code logic of the above-mentioned false methods. When running triggers these physical collision conditions, you can automatically execute the corresponding code logic.



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![pay](/zh/2.x/wechatpay-e161a9be.jpg)
