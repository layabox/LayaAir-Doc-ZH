---
title: "Detailed explanation of LayaAir3-IDE visual 3D physical editing"
slug: "ide/physicseditor/physics3d/readme"
---

In the LayaAir3.1 engine version, we have reconstructed the interface architecture of the physics engine, so that 3D physics not only improves the functions of the physical components, but also completely meets the need for free access to third-party physics libraries.

That is, starting with LayaAir3.1, apart from Bullet physics engine and PhysX physics engine, the developmenter can easily access the physics engine.

For example, we're providing it in Asset Store.*Cannon.js*This light physics engine library is introduced by developer in a customised way to be used in LayaAir.

This document will guide the basic use of the developer quick-starters physics engine around detailed instructions for the use of visual 3D physics components, and the use of physics component script.

<span id="13d物理基础"></span>

## 1, 3D physical foundation

In LayaAir3, the developer can use 3D physics directly to perform the 3D physics function, and before we can describe each of them in detail, we can understand the underlying concepts and environmental configurations.

<span id="11-3d刚体"></span>

### 1.1 3D rigid body

In either 2D or 3D physics engine, the rigid body (RigidBody) is one of the foundations for understanding physical simulations.

We know that all tangible matter in nature can be called an object.

**rigid body**It's an abstract concept of mechanics that describes the properties of an object. It's an idealistic mechanical model.**means that the shape and size of the object remain unchanged during the process of resistance or movement and the relative position between points within the object remains unchanged. ]**。

However, a perfectly rigid body model cannot exist in the real world. When an object is subjected to force, factors like the magnitude of the force, the material's elasticity, and plasticity cause the object to deform. Nevertheless, in many physical simulations, if the object's deformation has a negligible effect on its overall motion, or to simplify the problem, we still treat the object as a rigid body and ignore changes in its shape and volume. This approximation usually yields results that are consistent with real-world scenarios.

In the Laya Air3 engine,**3D rigid body class is Rigidbody3D**, which is a physical component class, inherited from the physical collator class PhysicsColliderComponent, **It provides all the core functions required for physical simulation.**, including power applications, speed control, gravity effects, collision response, etc., was added by the component as shown in Figure 1-1.

![]()

(Figures 1-1)

<span id="12-静态碰撞器"></span>

### 1.2 Static Collider

In the design of physics engine there are several key features of static collision devices.

First, they remain absolutely static on the position unless the change is modified directly by the developer through the script.

Unlike dynamic objects (e.g., the rigid body in the form of Rigidbody3D), a static collider is not subject to gravity, impulse or other extraneous forces. This means that no matter how other objects collide with it, the static collator remains in its original position and does not generate displacement or rotation.

The main function of a static collaborator is to provide physical boundaries and barriers to the scene, such as topography, buildings, walls, platforms, etc., a fixed environmental element. When a dynamic object (e.g. a character or object controlled by physics engine) is in contact with a static collaborator, a dynamic object can react to physical rules, such as a rebound, slide or stop. This allows objects in a game to interact with the environment in a de facto manner, without causing the environment itself to move.

From a performance point of view, static collisionors are more efficient than dynamic rigid body. Because they do not need to calculate dynamics such as position, speed, acceleration, etc., they help to enhance performance and reduce unnecessary physical calculations.

In the Layaair3 engine,**Static Collider**Category is**PhysicsCollider**This is a physical component class, inherited from the physical collator class PhysicsColliderComponent It's for simulations.**It's not moving.**or**Objects not affected by physical force**. Component is added as shown in figure 1-2.

![]()

(Figures 1-2)

<span id="13-角色控制器"></span>

### 1.3 Role controller

**Character Controller**(Character Controller) is a component used in game engines to control player or NPC (non-player role) movement. It is usually used to simplify and optimize the movement and collision processing of characters in three dimensions, providing a dedicated interface for character movement, jump, collision detection, etc.

In essence, the role controller represents a limited physical entity. Unlike the rigid body, which follows the laws of Newton physics fully, the role controller uses a hybrid approach that combines the movement of certain characters with the interaction of the physical environment. It is neither a static collider nor a fully dynamic rigid body, but rather a special existence between the two.

Unlike static physical collator PhysicsCollider, the role controller can move proactively in the scene;

Unlike the dynamic rigid body (Rigidbody3D), the movement of the role controller is not entirely controlled by the physics engine mechanical system, but is achieved by visible mobile instructions, which ensures that the movement of the game players is more accurately controlled.

In physical expression, the role controller defaults to use capsules (CapsuleColliderShape) as collision shapes because the capsule shapes are best suited to simulate human characters and to deal effectively with collisions with the environment while maintaining stability. Developer can adjust the size of the capsule through radius (radio) and height (altitude) production, and adjust the capsule by changing the position of the capsule in the character local coordinates.

Role controllers have built a variety of practical features to handle common role movement scenarios. For example, stepHeight profile defines the largest height of the steps that the role can automatically cross, allowing the role to climb a small step smoothly without jumping. MaxSlope feature sets the largest slope angle in which the role can climb, and the slope above that angle will be considered uncrowdable. Move controls the movement and jump function of the role separately from the jump method.

In game development practice, role controllers are particularly applicable to the lead player control in first- or third-person games, which solves problems that may arise in the traditional use of 3D rigid body control roles, such as slide, flip or collision instability. Through role controllers, role controllers can achieve precise role control, including movement, leaping, climbing and interaction with the environment, while maintaining a proper physical truth.

In the Layaair3 engine,**Character Controller**Category is**CharacterController**This is a physical component class, inherited from the physical collator class PhysicsColliderComponent, is a physical component designed to move the role, which is the ideal choice for achieving a high-quality role control system. Compont added as shown in figure 1-3.

![]()

(Figures 1-3)

<span id="14-固定约束"></span>

### 1.4 Fixed Constraint

<span id="15-铰链约束"></span>

### 1.5 Hinge Constraint

<span id="16-弹簧约束"></span>

### 1.6 Spring Constraint

<span id="17-可配置约束"></span>

### 1.7 Configurable Constraint

<span id="18-3d物理系统使用"></span>

### 1.8 3D use of physical systems

<span id="181-选择物理引擎库"></span>

#### 1.8.1 Select physics engine library

<span id="182-选择相应的物理组件"></span>

#### 1.8.2 Select the corresponding physics

<span id="183-物理系统的项目设置"></span>

#### 1.8.3 Project Settings

<span id="184-物理引擎的生命周期"></span>

#### 1.8.4 Life cycle of physics engine

<span id="2碰撞体"></span>

## 2、 collider





<span id="3物理约束"></span>

## 3. Physical constraints







<span id="11-什么是刚体"></span>

### 1.1 What is a rigid body



<span id="12-常用的刚体属性"></span>

### 1.2 Commonly used rigid body properties

<span id="iskinematic是否运动学刚体"></span>

##### `isKinematic` Is gymnastics

The 3D rigid body is a dynamic rigid body by default. Affected by force, it can be displaced.

Once we set the rigid body to a motion rigid body type, set the value of `isKinematic` to `true`.

Then the moving rigid body can trigger physical feedback from the third party, but it is not affected by physics. For example, if a moving rigid body collides with a dynamic rigid body, the dynamic rigid body will rebound due to force, but the moving rigid body will not be affected by the force and will not produce force displacement. The displacement of the moving rigid body can only change the node coordinates through transform.

> Unlike a 2D kinetic type, LayaAir The 3D sport, the rigid body, is separated from the physics engine, and it can't be moved by setting speeds. The benefits of this are less physical calculations and less performance.

<span id="mass质量"></span>

##### `mass` Quality

Mass is a measure of the amount of matter, and the unit of mass in the Bullet engine is kg.

The greater the mass of a rigid body, the more difficult it is to change its motion state. For example, if two objects of different masses collide, the one with the larger mass will change smaller, as shown on the left side of the animation 1:

 <img src="/zh/3.0/ide/physicseditor-physics3d-1.webp" alt="img" style="zoom: 33%;" />  

(Animation 1)

> Static rigid body and motion rigid body are equal to infinite mass, not subject to force.

<span id="gravity-重力"></span>

##### `gravity` Gravity

The force exerted by objects in nature due to the attraction of the earth's center is called gravity. Gravity is also simulated in the physics engine.

For a dynamic rigid body with the same mass, the greater the gravity, the greater the acceleration of falling. The comparison effect is as shown in the animation 1-1.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-1.webp" alt="img" style="zoom:33%;" />  

(Animation 1-1)

<span id="angularvelocity-角速度"></span>

##### `angularVelocity` Angular Speed

The angularVelocity attribute of a rigid body is the angular velocity. The simple understanding of angular velocity is the angular displacement per unit time, which rotates in radians per second. When we set the angularVelocity property of the dynamic rigid body to a positive value, the displacement is rotated clockwise. When the angularVelocity property is a negative value, the displacement is rotated counterclockwise. The greater the absolute value of the attribute value, the faster the rotation displacement speed.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-2.webp" alt="1-2" style="zoom:33%;" />  

(Animation 1-2)

AnangulaVelocity compliance values are 3-D vector `Vector3` type values, Bullet uses the Eura Point to describe the rotation of the object, and each fraction of 3D vector represents the velocity of the spin around x, y, z axle, in **radians/secs**. Motionchart 1-2 is a comparison of 3.14 and 31.4 per x axis.

<span id="angulardamping-角阻尼"></span>

#####  `angularDamping` Corner resistance.

The angular damping of a rigid body is equivalent to applying an opposite force to the direction of rotation of the angular velocity, causing the rotation speed to attenuate.

Animation 1-3 shows the angular damping value of 1 on the left and 0.9 on the right under the same angular velocity of 31.4, for comparison.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-3.webp" alt="img" style="zoom:33%;" />  

(Animation 1-3)

<span id="angularfactor-角度因子"></span>

#####  `angularFactor` Angle factor

The angle factor of a rigid body is the angle factor that scales the physics value in each axis direction (velocity and force)

Animation 1-4 shows the comparative effect of the angle factor of 1 on the left and the angle factor of 2 on the right under the same angular velocity of 31.4.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-4.webp" alt="img" style="zoom:33%;" />   

(Animation 1-4)

<span id="linearvelocity-线性速度"></span>

##### `linearVelocity` Linear speed

The linearVelocity property of a rigid body is called linear velocity or linear velocity, which refers to the linear motion speed of the object.

The speed of the dynamic rigid body is 3D vector `Vector3` type value, the direction of the vector is the direction of the velocity, the length of the vector is the size of the velocity.

Animated picture 1-5 shows the comparison effect of a dynamic rigid body with no linear velocity set and a linear velocity value set on the y-axis with the same gravity value of 0.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-5.gif" alt="img" style="zoom:33%;" />  

(Animation 1-5)

<span id="lineardamping-线性阻尼"></span>

##### `linearDamping` Linear resistance.

The linearDamping attribute of the rigid body refers to the damping coefficient of the linear speed, which causes the linear speed to attenuate.

Animation Figure 1-6 shows the comparative effect of a dynamic rigid body with a linear damping value of 0.9 on the left and a linear damping value of 1 on the right when the gravity is 0 and the y-axis is set to a linear velocity value of -1.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-6.gif" alt="img" style="zoom:33%;" />  

(Animation 1-6)

<span id="linearfactor-线性因子"></span>

##### `linearFactor` Linear factors

The linearFactor attribute of a rigid body refers to the linear factor that scales physical values ​​(velocity and force) in the direction of an axis.

The linearDamping attribute of the rigid body refers to the damping coefficient of the linear speed, which causes the linear speed to attenuate.

Animation Figure 1-7 shows the comparative effect of a dynamic rigid body with a linear factor of 1 on the left and a linear factor of 2 on the right when the gravity is 0 and the y-axis is set to a linear velocity value of -1.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-7.webp" alt="img" style="zoom:33%;" />  

(Animation 1-7)


<span id="二物理碰撞"></span>

### 2. Physical collision

Collision is the most basic and commonly used function in the physics engine. In this section, we have a comprehensive understanding of 3D physical collision.

<span id="21-碰撞器与触发器"></span>

#### 2.1 Colliders and triggers

There are two ways to detect 3D physical collisions: collider and trigger. Let's start with conceptual awareness.

<span id="211-碰撞器"></span>

##### 2.1.1 Collider 

In the 2D physics of the LayaAir engine, physical collisions with a range can be directly realized through encapsulated colliders of different shapes.

In the 3D physics of the LayaAir engine, shape is no longer the most important feature, it is just the three-dimensional shape area used by the collider to detect the collision range.

A complete 3D collider consists of two parts: the collider and the collider shape.

3D colliders are divided into static colliders, rigid body colliders, and character colliders according to different characteristics.

These colliders must add three-dimensional collider shapes (for example: box, sphere, cone, cylinder, capsule, plane, blend, model mesh) to achieve ranged physical collision.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-1.png" alt="img" style="zoom:38%;" />  

(Figure 2-1)

Figure 2 is the editing preview effect of the capsule-shaped character collider.

<span id="212-触发器"></span>

##### 2.1.2 Trigger

The triggers of LayaAir 3D physics are equivalent to the sensors in 2D physics.

Trigger is an attribute of the collider. After the trigger attribute setting of any collider takes effect, the current collider is converted into a trigger (for example, a rigid body collider can be called a rigid body trigger after setting a trigger). Even if object contact occurs, there will be no physical feedback of collision. For example, as shown on the right side of Figure 3-1. The falling box ignores the physics engine and passes directly through it.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-1.gif" alt="img" style="zoom:33%;" />  

(Animation 2-1)

After setting the trigger, although the physics engine feedback is lost, the collision life cycle method of the trigger can be activated to detect the occurrence of collision and contact between objects.

> The activation of the life cycle of Trigger is subject to specific exceptions, and the specific rules are presented in the physical life cycle section below.

When the trigger `isTrigger` is set to True, as shown in figure 2-2. Trigger is set to take effect.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-2.png" alt="img" style="zoom:42%;" />  

(Figures 2-2)

How to set triggers through code:

```typescript
/*
……省略若干代码
*/

//Get physical
this.rigidbody1 = this.cube1.getComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
this.rigidbody2 = this.cube2.getComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;

//Set rigidbody1 to trigger, cancel physical feedback
this.rigidbody1.isTrigger = true;
this.rigidbody2.isTrigger = false;

/*
……省略若干代码
*/
```





<span id="22-理解各种碰撞器"></span>

#### 2.2 Understand various colliders

<span id="221-静态碰撞器-physicscollider"></span>

##### 2.2.1 Static Collider `PhysicsCollider`

The 3D physical collider class of LayaAir is `PhysicsCollider`, and for the sake of memory and understanding, we call him the static collator class. Because it is inert and does not generate physical movement.

When it physically collides with a dynamic rigid body collider or a character collider, the physical collision lifecycle method can be triggered, but no physical force displacement will be generated.

This kind of collider can be used in application scenarios that do not require physical force displacement and only need to trigger collision logic. For example, if you hit a wall, the game will be over.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-3.png" alt="image-20221114173326345" style="zoom:50%;" /> 

(Figures 2-3)

Figure 2-3 is a 3D physical collider added to LayaAir `PhysicsCollider`

<span id="222-刚体碰撞器--rigidbody3d"></span>

##### 2.2.2 Rigid body collator `Rigidbody3D `

LayaAir's 2D physics rigid body is separated from collide, while the 3D physics rigid body is integrated with the collider, and the `Rigidbody3D` class of rigid body is also collider, which we can call the collider rigid body.

By default,`Rigidbody3D` Yes**Dynamic type**And so we usually use the kinetic rigid body collator for interactive feedback. For example, a rebound, a fly-off or a fall, drop in the air, and so on.

♪ When we're gonna ridged body ♪`Rigidbody3D` It's...`isKinematic` When set to True, the default kinetic rigid body collider becomes a motion rigid body collator.

From the appearance point of view, the moving rigid body collider is basically no different from the static collider. They are not affected by gravity, speed, or other forces. They are always stationary in the physical world and can only be moved by changing the node coordinates through transform.

But in essence, a moving rigid body has physical characteristics. It can be a force-exerting object and can generate force on a non-moving rigid body. For example, moving a moving rigid body through a control node will push the dynamic rigid body in front of it. The application scenario of static collider is that it will never move and cannot exert force. Moreover, moving static collider through nodes also consumes performance. If you need a moving collider, such as a springboard or obstacle that moves back and forth, you can use a kinematic rigidbody collider.

How to set up the motion rigid body through code:

```typescript
/*
……省略若干代码
*/

//Get a rigid body collider
this.rigidbody = this.cube1.getComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
//Turn on motion type
this.rigidbody.isKinematic = true;

/*
……省略若干代码
*/
```

The way to set the motion type rigid body in LayaAir is as shown in Figure 2-4:

<img src="/zh/3.0/ide/physicseditor-physics3d-2-4.png" alt="img" style="zoom:43%;" />  

(Figures 2-4)

Because the 3D physics of LayaAir contains static colliders `PhysicsCollider`, there is no rigid body collator of static types in `Rigidbody3D `.

<span id="223-角色碰撞器-charactercontroller"></span>

##### 2.2.3 Role collator `CharacterController`

The role controller class `CharacterController` is often used to control first-person and third-person game roles, which can easily control the jump, jump speed, landing speed, walking, etc.

As the role controller inherited from `PhysicsComponent` and also possessed the characteristics of the collision vehicle, it was possible to add a three-dimensional collision shape that generated feedback on the collision and was therefore also known as the role collator, which was one of the collisionors.

Unlike the physical trigger component `PhysicsTriggerComponent`, the role controller is directly inherited from the parent of the physics component `PhysicsComponent`. Therefore, the role controller cannot be set as a Trigger. However, the role collator is in contact with the Trigger and still activates the life-cycle method of Trigger.

  <img src="/zh/3.0/ide/physicseditor-physics3d-2-5.png" alt="img" style="zoom:43%;" /> 

(Figures 2-4)

Figure 2-4 is the role controller class `CharacterController`

<span id="23-碰撞形状"></span>

#### 2.3 Collision shape

Collision shapes are the range used to detect collision contact. Only shapes, colliders and triggers can trigger physics feedback and lifecycles.

The LayaAir engine supports 8 3D collision shapes, which are:

Box `BoxColliderShape` Sphere.`SphereColliderShape` Cylinder `CylinderColliderShape` Clank form.`CapsuleColliderShape` Constellation `ConeColliderShape` Flat shapes `StaticPlaneColliderShape` A composite shape.`CompoundColliderShape`, mesh shapes `MeshColliderShape`。

<span id="231-layaair中可创建的碰撞形状"></span>

##### 2.3.1 Collision shapes that can be created in LayaAir

Box `Box collider`, sphere collider `Sphere Collider`, capsule-shaped collider `Capsule Collider` Cylinder `CylinderColliderShape` Constellation `ConeColliderShape`、 mesh  collider `Mesh Collider`, this 6 type of component is available for use in LayaAir.

Below we briefly introduce the basic attribute settings of these collision body shapes.

<span id="盒形碰撞形状"></span>

###### Box collision shape

The box collision shape is a rectangular (including cube) shape whose length, width and height are adjusted by setting XYZ. It is often used for box-shaped cuboid objects, as shown in Figure 2-6.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-6.png" alt="img" style="zoom:33%;" />  

(Figures 2-6)
In LayaAir, set the size of each XYZ axis of the box collision, as shown in Figure 2-7.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-7.png" alt="img" style="zoom:50%;" />  

(Figures 2-7)

<span id="球形碰撞形状"></span>

###### Spherical collision shape

The spherical collision shape is a collision shape that adjusts the size of the sphere by setting the radius. Often used for objects with a spherical appearance, as shown in Figure 2-8.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-8.png" alt="img" style="zoom:35%;" />  

(Figures 2-8)

In LayaAir, set the spherical collision radius, as shown in Figure 2-9.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-9.png" alt="img" style="zoom: 50%;" /> 

(Figures 2-9)

<span id="胶囊形碰撞形状"></span>

###### Capsule Collision Shape

The capsule collision shape is composed of two hemispheres and a cylinder. You need to set the radius of the sphere and the height of the cylinder to form the capsule shape. Commonly used with character colliders. As shown in Figure 2-10.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-10.png" alt="img" style="zoom:33%;" />   

(Figure 2-10)

In LayaAir, set the capsule collision radius, height, and axis direction, as shown in Figure 2-11. It can be used after exporting.

  <img src="/zh/3.0/ide/physicseditor-physics3d-2-11.png" alt="img" style="zoom:50%;" /> 

(Figure 2-11)

<span id="圆柱形碰撞形状"></span>

###### Cylindrical collision shape

The cylindrical collision shape is a collision shape that adjusts the size of the sphere by setting the radius and height. As shown in Figure 2-12.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-12.png" alt="img" style="zoom:35%;" />  

(Figure 2-12)

In LayaAir, set the cylindrical collision radius and height, as shown in Figure 2-13.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-13.png" alt="img" style="zoom: 50%;" /> 

(Figure 2-13)

<span id="圆锥形形碰撞形状"></span>

###### Conical collision shape

The conical collision shape is a collision shape that adjusts the size of the sphere by setting the radius and height. As shown in Figure 2-14.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-14.png" alt="img" style="zoom:35%;" />  

(Figures 2-14)

In LayaAir, set the cone collision radius and height, as shown in Figure 2-15.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-15.png" alt="img" style="zoom: 50%;" /> 

(Figures 2-15)

<span id="网格形碰撞形状"></span>

###### Grid-shaped collision shape

The grid-shaped collision shape is a shape constructed using model grid resources, as shown in the monkey in Figure 2-16-1. Compared with other fixed-rule collision shapes (LayaAir's built-in 3D collision basic shape), grid-shaped collision shapes are collision shapes with customized arbitrary appearances and can be applied to any model mesh.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-16.jpg" alt="img" style="zoom: 41%;" /> 

(Figures 2-16-1)

In LayaAir, set the model grid, as shown in Figure 2-16-2.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-16.png" alt="image-20221114211401062" style="zoom: 50%;" /> 

(figures 2-16-2)

<span id="232-其它layaair碰撞形状"></span>

##### 2.3.2 Other LayaAir collision shapes

In addition to some shapes supported by the collision body component, some basic 3D collision shapes are also built into the LayaAir engine. These can only be added via code.

<span id="平面碰撞形状"></span>

###### Plane collision shape

The plane collision shape is an infinite 2D plane collision shape. Collision shape usually used for the entire scene ground. The plane orientation in the 3D world is determined by the normal, and the offset from the origin can be adjusted by the offset value. The API description is shown in Figure 2-17.

![img](/zh/3.0/ide/physicseditor-physics3d-2-17.png) 

(Figures 2-17)

Through API, we can see that normal is a 3-dimensional vector value, which represents a plane line. For example, the value is `Vector3(0, 1, 0)`, which means that the line is located in the direct direction of the y-axis, and the flat collision shape is in its vertical X-axis with an infinite large horizontal dimension.

Figures 2-18 and 2-19 are comparisons of the effects when the normal is also located in the positive direction of the Y-axis, and the offset values ​​are 0 (left) and 1 (right) respectively.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-18.png" alt="img" style="zoom:31%;" />   <img src="/zh/3.0/ide/physicseditor-physics3d-2-19.png" alt="img" style="zoom:38%;" />

(Figure 2-18) (Figure 2-19)

<span id="233-碰撞器的形状代码添加示例"></span>

##### 2.3.3 Example of adding shape code to collider

<span id="layaair内置的基础碰撞形状使用示例"></span>

###### Example of using LayaAir’s built-in basic collision shape

The idea of ​​using the built-in collider is to create a node object, create a collider, create a collider shape, and add a collision shape to the collider.

Let's take creating a conical rigid body collider as an example and write the code as follows:

```typescript
   /*
    ……省略若干代码
   */

    /**Increase the codicod body collider */
    private addCone(): void {
        //Generate random value radius and height
        let raidius = Math.random() * 0.2 + 0.2;
        let height = Math.random() * 0.5 + 0.8;
        //Create a conical 3D model node object
        let cone = new Laya.Sprite3D;
        let coneMesh = cone.addComponent(Laya.MeshFilter);
        let coneRender = cone.addComponent(Laya.MeshRenderer);
        // Create mesh
        coneMesh.sharedMesh = Laya.PrimitiveMesh.createCone(0.25, 0.75);
        // Create matrinal
        let coneMaterial: Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
        coneRender.sharedMaterial = coneMaterial;
        //Add a conical 3D node object to 3D scene node
        this.scene.addChild(cone);
        //Set Random Locations
        this.tmpVector.setValue(Math.random() * 6 - 2, 6, Math.random() * 6 - 2);
        cone.transform.position = this.tmpVector;
        //Create a rich body collider for a conical 3D node object
        let _rigidBody = <Laya.Rigidbody3D>(cone.addComponent(Laya.Rigidbody3D));
        //Create a conical collator shape (use value of node object, consistency)
        let coneShape = new Laya.ConeColliderShape(raidius, height);
        //Add a collator shape to the rigid body collator
        _rigidBody.colliderShape = coneShape;
    }
    
    /*
    ……省略若干代码
   */
```

> Examples of engines that create reference officer networks in other basic shapes

<span id="复合碰撞形状的使用示例"></span>

###### Example of using composite collision shapes

A compound collision shape is a collider shape that is composed of multiple base shapes. For example, a table or stool can be composed of multiple box-shaped collision shapes, as shown in Figure 2-20.

<img src="/zh/3.0/ide/physicseditor-physics3d-2-20.png" alt="img" style="zoom:81%;" /> 

(Figures 2-20)

The main purpose of compound collision shape is to add multiple different sub-shapes, which is actually very simple after understanding.

The way in which composite collision shapes are created is not complicated, starting with instantial collision shapes `CompoundColliderShape()` and adding basic impact shape sub-objects by the add ChildShape method of a composite impact shape object.

We continue to understand through code and comments. Write the code as follows:

```typescript
   /*
    ……省略若干代码
   */
Laya.Mesh.load("res/threeDimen/Physics/table.lm", Laya.Handler.create(this, function(mesh:Laya.Mesh) {
    //Read table model node objects, add to 3D scene node,
    var table: Sprite3D = this.scene.addChild(new Laya.Sprite3D(res));
    //Add a rich body collider to the table node object
    var rigidBody = table.addComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
    //It's a complex collision shape object.
    var compoundShape:Laya.CompoundColliderShape = new Laya.CompoundColliderShape();
    
    //Create box crash shape
    var boxShape:Laya.BoxColliderShape = new Laya.BoxColliderShape(0.5, 0.4, 0.045);
    //Get Local Offset
    var localOffset:Laya.Vector3 = boxShape.localOffset;
    //Modify Offset
    localOffset.setValue(0, 0, 0.125);
    boxShape.localOffset = localOffset;
    //Add sub-shaped shapes to composite impact shape objects (just created box collision shapes)
    compoundShape.addChildShape(boxShape);
    
    //The codes that follow are similar, adding each sub-shaped shape to a composite collision shape object. Sub-shaped shapes can also be other shapes, such as spherical, cylindrical, etc., depending on the model node.
   /*
    ……省略若干boxShapeXX类似的代码，只保持到boxShape4
   */    
    var boxShape4:Laya.BoxColliderShape = new Laya.BoxColliderShape(0.1, 0.1, 0.3);
    var localOffset4:Laya.Vector3 = boxShape4.localOffset;
    localOffset4.setValue(0.2, 0.153, -0.048);
    boxShape4.localOffset = localOffset3;
    compoundShape.addChildShape(boxShape4);
    
    //Add a combined compound collision shape to the collator shape of the rich body collator, perfect.
    rigidBody.colliderShape = compoundShape;
    
}));
   /*
    ……省略若干代码
   */
```



<span id="24-碰撞生命周期方法"></span>

#### 2.4 Collision life cycle method

The life cycle is a complete cycle from the beginning to the end, with active triggering primary life cycle approaches, such as `onAwake()`, `onEnable()`, etc. There are also passive trigger event-type life cycle virtual approaches, which can only be activated automatically when a condition is met, such as the physical event-related approach to which this subsection refers.

<span id="241-物理事件的生命周期方法说明"></span>

##### 2.4.1 Description of life cycle methods of physical events

As introduced before, there are two ways to detect physical collisions, and there are also two corresponding methods for physical events. They are the collision event life cycle method and the trigger event life cycle method.

<span id="碰撞事件生命周期方法说明"></span>

###### Collision event life cycle method description:

An event virtual method that is automatically activated after a collision occurs between colliders.

| Name of life-cycle method of collision event | Description of the life-cycle approach to collision events                                     |
| ------------------------ | ------------------------------------------------------------ |
| onCollisionEnter         | **When the physical collision first occurred,**, the first collision within the life cycle of a collision event, the automatic implementation of a life cycle false approach, which can only be implemented once. |
| onCollisionStay          | **During a continuous physical collision**, the automatic life-cycle illusion method between the second collision within the life cycle of the collision event and the departure of the collision. Each frame is implemented during the continuous collision. |
| onCollisionExit          | **At the end of the physical collision** A life cycle indelible approach that is automatically implemented only once. |

<span id="触发事件生命周期方法说明"></span>

###### Trigger event life cycle method description:

After being set as a trigger, the event virtual method is automatically activated due to object contact.

| Name of the trigger event life cycle approach | Description of the trigger event life cycle approach                                     |
| ------------------------ | ------------------------------------------------------------ |
| onTriggerEnter           | **When the object first came in contact**, the first contact within the life cycle of the triggering event, the automatic implementation of the life cycle deluded approach, which can only be implemented once. |
| onTriggerStay            | **During continuous object contact**, the automatic life cycle non-existent approach that triggers contact for the second time within the life cycle of the event. |
| onTriggerExit            | **At the end of the object's contact** A life cycle indelible approach that is automatically implemented only once. |

<span id="特别说明"></span>

###### Special Note:

- The life-cycle approach to a collision event will never be activated at the same time as the life-cycle approach to the trigger event, but only a collision event or a trigger event. And, if one is a Trigger, the two sides must not be able to enter the collision event, only the possibility of entering the trigger event.
- The order of entry to departure is "Enter, Stay, Stay,, Exit", both for collision events and for life-cycle methods of triggering events.

<span id="242-碰撞事件生命周期方法的触发条件"></span>

##### 2.4.2 Trigger conditions of collision event life cycle method

Depending on the type of collider, not all colliders will trigger collision feedback and activate the corresponding life cycle methods.

The following is a table that corresponds to the life cycle virtual methods of whether collision events can be triggered between colliders.

|                  | Static Collider | Motivator: Rigid body collator | Momentum Rigid body collider | Role Collider |
| ---------------- | ---------- | ---------------- | -------------- | ---------- |
| Static Collider       | ✘          | ✔                | ✘              | ✔          |
| Motivator: Rigid body collator | ✔          | ✔                | ✔              | ✔          |
| Momentum Rigid body collider   | ✘          | ✔                | ✘              | ✔          |
| Role Collider       | ✔          | ✔                | ✔              | ✔          |

<span id="总结"></span>

###### Summarize:

From the above table, we find that static colliders and moving rigid body colliders can only trigger the collider life cycle method when they collide with dynamic rigid body colliders or character colliders. Static colliders and moving rigid body colliders are mutually exclusive. time, the collider life cycle cannot be triggered.

The dynamic rigid body collider and character collider can trigger the collider life cycle method when colliding with any collider.

<span id="243-触发事件生命周期方法的触发条件"></span>

##### 2.4.3 Trigger conditions that trigger event life cycle methods

Colliders can only collide with colliders before they can enter the life cycle of the collider.

This is not the case with triggers. Not only is it possible for a trigger to enter the life cycle of the trigger, but when the trigger contacts a collider, it is also possible to enter the life cycle of the trigger. Therefore, we divide it into two tables. understand.

<span id="触发器与触发器之间"></span>

###### Between triggers:

|                  | Static Trigger | Power | rigid body tripger |
| ---------------- | ---------- | ---------------- | -------------- |
| Static Trigger       | ✘          | ✔                | ✔              |
| Power | ✔          | ✔                | ✔              |
| rigid body tripger   | ✔          | ✔                | ✔              |

<span id="触发器与碰撞器之间"></span>

###### Between trigger and collider:

|                  | Static Trigger | Power | rigid body tripger |
| ---------------- | ---------- | ---------------- | -------------- |
| Static Collider       | ✘          | ✔                | ✔              |
| Motivator: Rigid body collator | ✔          | ✔                | ✔              |
| Momentum Rigid body collider   | ✔          | ✔                | ✔              |
| Role Collider       | ✔          | ✔                | ✔              |

<span id="总结-1"></span>

###### Summarize:

Through the above two tables, we found that whether it is between triggers and triggers, or between triggers and colliders, only static colliders and static triggers collide or contact each other, and they cannot enter the physical trigger event. of.

For other types of contact, even if the collider does not turn on the trigger, or even has no trigger attribute (character collider), as long as either party is a trigger, it will automatically enter the life cycle of the trigger.

<span id="244-使用生命周期方法"></span>

##### 2.4.4 Using life cycle methods

<span id="创建script3d脚本"></span>

###### Create **Script3D** Script

The life cycle approach is only used in the script class, so we need to create a script, and the 3D game has to inherit the 3D script **Script3D**. The empty script code is as follows:

```typescript
/**
 * Example 3D script for TypeScript
 */
export default class TSDemo extends Laya.Script3D {
    constructor() { super(); }
}
```

> 2D script and 3D script do not mix, and if the script template is created with IDE, the 2D script categoryLaya.Script will need to be changed to 3D script classLaya.Script3D.

<span id="添加物理脚本"></span>

###### Add physics script

Only by adding our custom script to the node can we make the node use life cycle methods.

The way it's added is simple, directly in the code, with node `addComponent()` Method to easily add 3D script to node after the script class.

For example, we create a 3D box and bind it to the TSDemo script we just created. The sample code is as follows:

```typescript
//Introduction of Custom Script TSDemo
import TSDemo from "./TSDemo";
/**
 * Example: TypeScript Language
 */
export default class GameUI extends GameUIBase {
    /*
    ……省略若干代码
    */
    private addBox(): void {
        //Create Box Body
        let box = new Laya.Sprite3D;
        let boxMesh = box.addComponent(Laya.MeshFilter);
        let boxRender = box.addComponent(Laya.MeshRenderer);
        // Create mesh
        boxMesh.sharedMesh = Laya.PrimitiveMesh.createBox(0.75, 0.5, 0.5);
        //Settings
        boxRender.sharedMaterial = this.mat1;
        this.newScene.addChild(box);
        //Set Space Position
        let transform = box.transform;
        let pos = transform.position;
        pos.setValue(1, 6, 0);
        transform.position = pos;
        //Create a rich body collider
        let _rigidBody = box.addComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
        //Create a box shape collator
        let boxShape = new Laya.BoxColliderShape(0.75, 0.5, 0.5);
        //Set the collision shape of the box
        _rigidBody.colliderShape = boxShape;

        //Add Custom Script Compont TSDemo
        box.addComponent(TSDemo);
    }
    /*
    ……省略若干代码
    */
}
```

<span id="重写物理生命周期方法"></span>

###### Override physical life cycle methods

As introduced before, the life cycle methods of physical events are three collision event methods and three trigger event methods. When we use it, we can just rewrite these virtual methods, and when the physical behavior triggers the corresponding physical event, it will be automatically executed.

Sample code for overriding life cycle methods is as follows:

```typescript
/**
 * Example 3D script for TypeScript
 */
export default class TSDemo extends Laya.Script3D {
    constructor() { super(); }

    onTriggerEnter(): void {
        /*
   	 	……省略若干逻辑代码
    	*/
        console.log("触发器物理事件onTriggerEnter");
    }
    onTriggerStay(): void {
        /*
   	 	……省略若干逻辑代码
    	*/
        console.log("触发器物理事件onTriggerStay");
    }    
    onTriggerExit(): void {
        /*
   	 	……省略若干逻辑代码
    	*/
        console.log("触发器物理事件onTriggerExit");
    }

    
    onCollisionEnter(): void {
        /*
   	 	……省略若干逻辑代码
    	*/
        console.log("碰撞器物理事件onCollisionEnter");
    }
    onCollisionStay(): void {
        /*
   	 	……省略若干逻辑代码
    	*/
        console.log("碰撞器物理事件onCollisionStay");
    }
    onCollisionExit(): void {
        /*
   	 	……省略若干逻辑代码
    	*/
        console.log("碰撞器物理事件onCollisionExit");
    }
}
```

<span id="25-碰撞分组与过滤碰撞组"></span>

#### 2.5 Collision grouping and filtering collision groups

When we have complex collision requirements, for example, which one we want to touch and which one we don’t want to touch. At this time, you need to group them and specify which collision group they can collide with. In addition, setting collision group filtering will also optimize performance.

Collisionors inherited from the physical conponent parent `PhysicsComponent` the collision group and the canCollide With group for collision clustering and the designation of collision groups.

<span id="251-碰撞组-collisiongroup"></span>

##### 2.5.1 collision group collisionGroup

The value of the collision group is usually set to the Nth power of 2. If the application scenario is more complex, a lot of collision groups need to be used, and you cannot remember too many Nth power of 2 values, you can also directly use the collision group tool class built into the LayaAir engine.

The LayaAir engine has 17 built-in collision group attribute values ​​for filtering unnecessary collisions.

The internally built into the engine's collision grouping tool class is `Laya.Physics3DUtils`.

<span id="全部可碰撞的组"></span>

###### All collided groups

Since the collision between collision groups is based on the bitwise AND of bit operations, if the calculation result of the bitwise AND is not 0, it can be collided, and if it is 0, it cannot be collided.

Physics3DUtils `COLLISIONFILTERGROUP_ALLFILTER` The property value is -1，-1 and any hyphenate value of 2 is not proportional to 0, so when the property value is taken as a grouping, all collision groups can collide.
Usage examples are:

```typescript
//Specify which collision group of xxx collator (one group can collide with any inner group of LayaAir)
xxx.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER;
```

<span id="自定义碰撞分组"></span>

###### Custom collision grouping

In addition to -1 (`COLLISIONFILTERGROUP_ALLFILTER`), LayaAir provides 10 built-in custom collision groups: `COLLISIONFILTERGROUP_CUSTOMFILTER1......10`. They are powers of 2, ranging from 64 to 32768.

In order to facilitate memory, we can not remember the actual value, just remember the difference in ID number from 1 to 10 after CUSTOMFILTER.

Usage examples are:

```typescript
//Specify which collision group the xxx collator belongs to (COLLISIONFILTERROUP_CUSTOMFILTER2 corresponding value 128)
xxx.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
```

<span id="特定的碰撞分组"></span>

###### Specific collision grouping

In addition to the above groups, LayaAir also interfaces with some specific groups reserved by the Bullet physics engine for relatively simple collision filtering requirements.

For example, in the current scene we only have dynamic rigid body colliders, static colliders, and kinematic rigid body colliders. We only perform collision filtering between these types of colliders. Then we can use the corresponding default collision group, static collision group, and kinematic collision group respectively. Learn rigid body collision group.

The specific reserved group attributes are described as follows:

| Collision Group Property Name                         | Property Value | illustrate             |
| ------------------------------------ | ------ | ---------------- |
| COLLISIONFILTERGROUP_DEFAULTFILTER   | 1      | Default Collision Group       |
| COLLISIONFILTERGROUP_STATICFILTER    | 2      | Static Collision Group       |
| COLLISIONFILTERGROUP_KINEMATICFILTER | 4      | Sports, rigid body collision group |
| COLLISIONFILTERGROUP_DEBRISFILTER    | 8      | Debris Collision Group       |
| COLLISIONFILTERGROUP_SENSORTRIGGER   | 16     | Sensor Trigger     |
| COLLISIONFILTERGROUP_CHARACTERFILTER | 32     | Character Filter       |

> The above version is a version of the Bullet physics engine, such as the concepts of debris collision groups and character filters, which are not yet available. The developer would like to use it, but recommends that it not be used, recommending the use of custom collision groups, and using IDs as grouping to be more memory-friendly.

<span id="252-过滤碰撞组-cancollidewith"></span>

##### 2.5.2 Filter collision group canCollideWith

<span id="指定碰撞单个组"></span>

###### Specify collision of a single group

The collider's `canCollideWith` program can be used to specify which group to collide with, which to specify. None of the others can collide, and it can filter the other groups.

Usage examples are:

```typescript
//Specifies the collision group with which the xxx collator can collide (this case only collide with custom group 1)
xxx.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;
```

<span id="指定碰撞多个组"></span>

###### Specify multiple groups to collide with

If we want to collide with more than one group, we can use a bitwise or `|` to assign multiple collision groups with which we can collide.

Usage examples are:

```typescript
//Specifies the group of collisions with which the xxx collator can collide (this example only collide with custom groups 1, 2 and 5)
xxx.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1 | Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2 | Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER5;
```

> On the rationale for the operation of bits for collisions, if not understood, we can refer to [2D physics](/ide/physicseditor/physics2d/)

<span id="指定不可碰撞的组"></span>

###### Specify non-collision groups

In the case of multiple collision groups, if we only want to exclude one or a few collision groups from colliding with them, how to deal with collisions with all other collision groups?

This can be done by a different or operator `^`. The collision group of this value will not be collided with the value `-1` decoupled or any 2 value`^`.

Usage examples are:

```typescript
//Specifying collision groups with which no collision can occur (this case will not be collided with custom groups 2, 5, except for custom groups 2 and 5)
xxx.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER ^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2 ^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER5;
```



<span id="三物理约束"></span>

### 3. Physical constraints

In the physical world, the movement of some objects is affected by other objects, such as human joints, pendulums, chains, pulleys, etc.

This physical method of limiting the movement of an object and preventing its movement from exceeding a certain limit is a constraint. Because they also have the characteristics of joints, some engines are also called joints.

<span id="31-layaair支持哪些约束"></span>

#### 3.1 What constraints does LayaAir support?

There are currently only two types of support in the LayaAir engine, which are fixed constraints `Fixed Constraint` and manoeuvrable constraints `Configurable Constraint`.

**Fixed Constraint**It's a more common constraint.**Configurable Constraints**It simulates anything.**Constraint**As a result, the two types of constraints could meet the vast majority of the common needs.

<span id="32-固定约束fixed-constraint"></span>

#### 3.2 Fixed constraints `Fixed Constraint`

Fixed constraints limit the movement of an object to depend on another object. When one object changes its displacement, the other object constrained to it will also change accordingly. It is somewhat similar to the parent-child node relationship, but it is different from the parent-child node. The displacement is not implemented through transform, but based on the physics engine.

Fixed joints are similar to welded joints in 2D physics (Box2D). They are suitable for objects in the game that are permanently or temporarily stuck together. It is best for two physics objects that have no parent-child relationship to move together. The benefit is that you don't have to script the hierarchical view of the object to achieve the desired effect. The trade-off is that all objects using fixed joints must use rigid bodies.

<span id="321-设置连接刚体-setconnectrigidbody"></span>

##### 3.2.1 Set the connection rigid body setConnectRigidBody

`setConnectRigidBody` is used to specify the rigid body to be connected by a fixed restraint, which, if not specified, is connected to the world.

<span id="322-断开力-breakforce"></span>

##### 3.2.2 breakForce

`breakForce` The maximum force to be applied to set up a fixed restraint to destroy.

<span id="323-断开力矩-breaktorque"></span>

##### 3.2.3 breakTorque breakTorque

`breakTorque` is used to set the maximum of the toxes that are required to disrupt a fixed restraint.

<span id="33-可配置约束configurable-constraint"></span>

#### 3.3 **Configurable Constraints**`Configurable Constraint`

Configurable constraints can realize all the functions of various constraint types, such as the fixed constraints introduced above, which can also be implemented through configurable constraints, and provide more powerful character movement control.

This constraint is particularly useful when a developer wants to customize the ragdoll's movement and enforce certain poses on the character. Using configurable constraints also allows you to modify constraints into highly specialized constraints of your own design.

<span id="331-设置连接刚体-setconnectrigidbody"></span>

##### 3.3.1 Set the connection rigid body setConnectRigidBody 

`setConnectRigidBody` is used to specify the rigid body to be connected by a fixed restraint, which, if not specified, is connected to the world.

<span id="332-锚点--anchor"></span>

#####  3.3.2 Anchor point anchor  

Ancchor `anchor` is the point that defines the centre of your own rigid body. Physical simulations use this point as the central point of calculation.

<span id="333--主轴-axis"></span>

#####  3.3.3 Spindle axis

The main axis `axis` is used to define the local axis of the natural rotation of the object based on physical simulation, which determines the direction of the object ' s natural rotation under physical simulation.

<span id="334-连接锚点-connectanchor"></span>

##### 3.3.4 Connect Anchor connectAnchor 

Connect anchor `connectAnchor` is used to set the constraint of the rigid body connected.

For example, it is the wheel, and the connected rigid body is the body. The anchor point is the constraint center point of the wheel, and the connection anchor point is the connected body constraint center point.

<span id="335--副轴-secondaryaxis"></span>

##### 3.3.5 secondary axis secondaryAxis

The function of the subaxis `secondaryAxis` is to define the binding local coordenates system in common with the main axis `axis`. The third axis will be vertical with the plane of the two axes.

<span id="336--沿xyz轴平移约束模式-xyzmotion"></span>

##### 3.3.6 Translation constraint mode along the XYZ axis (X\Y\Z)Motion

 (X\Y\Z)Motion is the mode of moving restraints along X, Y, Z axes, depending on the property setup, and the mode of restraint varies. The values that can be set are: freedom to move.`Free` Locking move. `Locked` Restricted movements `Limited`。

The free movement `Free` is an unrestricted movement along an axis.

Lock Move `Locked` Is no movement, completely fixed.

Restricted movement `Limited` is restricted to user-defined movements.

<span id="337-绕xyz轴旋转的角运动约束模式angular-xyzmotion"></span>

##### 3.3.7 Angular motion constraint mode angular (X\Y\Z)Motion rotating around the XYZ axis

Angular (X\Y\Z)Motion is an angular mode of movement binding around X, Y and Z axes, and is also based on free movement `Free`, locking to move `Locked`, restricted movement `Limited`, which is similar to (X\Y\Z) Motion, but only a linear side shift in motion form and angular rotation.

<span id="338-弹簧线性限制-linearlimitspringlineardamp"></span>

##### 3.3.8 Spring linear limit (linearLimitSpring, linearDamp)

<span id="弹簧力spring"></span>

###### Spring force Spring

The spring force`Spring` corresponds to the linear limit in the LayaAir engine `linearLimitSpring`, which cannot be exceeded if the value is set at zero; a value other than zero will make the restriction flexible.

<span id="阻尼damper"></span>

###### Damping Damper

Among them are the resistance `Damper` to linear resistance `linearDamp` in the LayaAir engine, set at values greater than zero, allowing restraint to inhibit oscillation (or constant oscillation).

<span id="339-线性移动限制minlinearlimitmaxlinearlimitlinearbounce"></span>

##### 3.3.9 Linear movement limits (minLinearLimit, maxLinearLimit, linearBounce)

<span id="限制limit"></span>

###### LimitLimit

Of which `Limit` is the distance from the original point to the restricted position. The minimum value of the linear mobility limit is set separately in the LayaAir engine.`minLinearLimit` and linear movement limits `maxLinearLimit`。

<span id="反弹力boundciness"></span>

###### Boundciness

The strength of the rebound. `Bounciness` It's the elastic force that you have to pull back when the object reaches the limit distance.`linearBounce`。

<span id="3310-弹簧角运动限制angularlimitspringangulardamp"></span>

##### 3.3.10 Spring angle motion limit (angularLimitSpring, angularDamp)

<span id="弹簧力spring-1"></span>

###### Spring force Spring

The springing power of it.`Spring` Spring power in the proximate rotation limit in the LayaAir engine `angularLimitSpring`, if the value here is set to zero, the limit cannot be exceeded; a value other than zero will make the limit flexible.

<span id="阻尼damper-1"></span>

###### Damping Damper

Among them, the resistance `Damper` rotated in the LayaAir engine and the counter-regular blockage `angularDamp` was set to be greater than zero to allow restraint to inhibit oscillation (otherwise, constant oscillation).

<span id="3311-角运动限制minangularlimitmaxangularlimitangularbounce"></span>

##### 3.3.11 Angular motion limits (minAngularLimit, maxAngularLimit, angularBounce)

<span id="限制limit-1"></span>

###### LimitLimit

Of which `Limit` is the limit to the rotation angle. Set the lower limit to the rotation angle of the object. In the LayaAir engine, the minimum limit to the rotation angle is set separately.`minAngularLimit` Max. and rotation angle limit `maxAngularLimit`. Both values are 3D value.

Lower limit for rotation of X corresponding to X-axis with minimum value limit `Low Angular X Limit` Value, Y corresponds to Y rotation limit `Angular Y Limit` Value minus, Z corresponds to Z rotation limit `Angular Z Limit` value is negative.

Maximum rotation limit X corresponding to the X rotation cap `Hight Angular X Limit` Value, Y corresponds to Y rotation limit `Angular Y Limit` Value, Z corresponds to Z rotation limit `Angular Z Limit` value.

<span id="反弹力boundciness-1"></span>

###### Boundciness

The strength of the rebound. `Bounciness` is the rectangular rectangular rectangular rectangular rectangular to the object when the object rotates to a restricted angle.`angularBounce`。

<span id="四物理射线"></span>

### 4. Physical rays

<span id="41-什么是物理射线"></span>

#### 4.1 What is physical ray

The ray is defined as a straight line that has only one endpoint indefinitely extended. The mathematical object of the LayaAir engine `Laya.Ray()` is a ray with only starting point and direction.

In the LayaAir engine, rays are often used for basic collision detection, so they have the emission characteristics of rays, but the rays used for the collision detection function are called physical rays.

> It is important to note that rays can be used for physical ray detection, but physical rays are not equivalent to rays.

<span id="42-创建射线"></span>

#### 4.2 Create ray

The LayaAir engine provides a class of 3D space rays `Laya.Ray()` and the method of generating this ray through cameras from the screen space point `viewportPointToRay()`.

Sample code looks like this:

```typescript
/*
……省略若干代码
*/
//Create a screenpoint
let point = new Laya.Vector2();
//Create a ray Laya.Ray (the beginning of the ray, the direction of the ray)
let ray = new Laya.Ray(new Laya.Vector3(0, 0, 0), new Laya.Vector3(0, 0, 0));
//Use the point of the mouse click as the point of origin
point.x = Laya.stage.mouseX;
point.y = Laya.stage.mouseY;
//Calculate a ray generated from screen space
_camera.viewportPointToRay(point, ray);
/*
……省略若干代码
*/
```

<span id="43-使用物理射线"></span>

#### 4.3 Using physical rays

The use of the physical simulator class `PhysicsSimulation` for the radiometric detection in LayaAir 3D.

The radiometric detection methods were 4, the first impacting object method `raycast` and `raycastFromTo` and all impacting object methods `raycastAll` and `raycastAllFromTo` respectively.

The difference between detecting one and all is easier to understand, that is, the ray ends immediately after hitting the first object, and the ray can penetrate all colliding objects and never ends. As shown in Figure 4-1.

![](/zh/3.0/ide/physicseditor-physics3d-4-1.png) 

(Figure 4-1)

So why do we have the same function name with FromTo and without FromTo? What is the difference?

Unlike the rays of mathematical objects, the physical rays used to detect collisions have a length, or the end position in world space needs to be set.

With FromTo, two points (the starting position point and the ending position point of the ray) are used as parameters.

Instead, without FromTo, direct use of the created rays is not required to set the end position of the ray, but to set the length, if we do not set the length, use the length of the desired value `2147483647`.

If it is ray detection without FromTo, we can continue to use the example of creating rays in the previous section, with a little addition, the specific code is as follows:

```typescript
/*
……省略若干代码
*/
//Create a screenpoint
let point = new Laya.Vector2();
//Create a ray Laya.Ray (the beginning of the ray, the direction of the ray)
let ray = new Laya.Ray(new Laya.Vector3(0, 0, 0), new Laya.Vector3(0, 0, 0));
//Use the point of the mouse click as the point of origin
point.x = Laya.stage.mouseX;
point.y = Laya.stage.mouseY;
//Calculate a ray generated from screen space
_camera.viewportPointToRay(point, ray);
//We've got a radio impact in 3D.
_scene3D.physicsSimulation.rayCastAll(ray,this.outs);
//If a ray hits an object,
if (this.outs.length !== 0) {
    for (let i = 0; i < this.outs.length; i++){
        //Add a cube to the position of a ray impact
        this.addBoxXYZ(this.outs[i].point.x, this.outs[i].point.y, this.outs[i].point.z );
    }        
}
/*
……省略若干代码
*/
```

An example of using ray detection with FromTo, the specific code is as follows:

```typescript
/*
……省略若干代码
*/
/*I'm going to do a radiometric survey, and I'm going to test all collisions.
//_scene3D.physicsSimulation.raycastAllFromTo(this.from, this.to, this.outs);
//The rays used to detect all objects are similar to the previous example.
*/

//I'm going to test the first impact object.
_scene3D.physicsSimulation.raycastFromTo(this.from, this.to, this.out);
//Sets the object that hits the ray to red.
((this.out.collider.owner).getComponent(Laya.MeshRenderer).sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Color(0.0, 1.0, 0.0, 1.0);
/*
……省略若干代码
*/
```

<span id="44-使用异形物理射线"></span>

#### 4.4 Using alien physical rays

Conventional physical rays use a ray to detect collisions. The LayaAir engine also provides functions similar to physical ray detection, but uses custom collider shape detection instead of physical rays, which is equivalent to the abnormal ray detection function.

As with normal radiometric tests, heterogeneous rays are the first to be tested and all two to be tested, respectively `shapeCast` and `shapeCastAll`.

![15](/zh/3.0/ide/physicseditor-physics3d-4-2.png) 

(Figures 4-2)

The example in Figure 4-2 uses spherical rays to implement collision detection. The specific code is as follows:

```typescript
//Create a ball collator
var sphereCollider:Laya.SphereColliderShape = new Laya.SphereColliderShape(0.5);

//By buttonsthis.castAll state switch is the first test for all or for the first test
if (this.castAll) {
    //A spherical collider is used to detect shapes and detect all collisions.
    this.scene.physicsSimulation.shapeCastAll(sphereCollider, this.from, this.to, this.outs);
    for (let i = 0; i < this.outs.length; i++){
        ((this.outs[i].collider.owner).getComponent(Laya.MeshRenderer).sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Color(1.0, 0.0, 0.0, 1.0);
} else {
    //A spherical collider is used to detect shapes and detect the first collision object.
    if (this.scene.physicsSimulation.shapeCast(sphereCollider, this.from, this.to, this.out))
        ((this.out.collider.owner).getComponent(Laya.MeshRenderer).sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Color(1.0, 0.0, 0.0, 1.0);
}
```

<span id="45-设置射线碰撞组"></span>

#### 4.5 Set ray collision group

Whether it is an ordinary ray or a special-shaped ray, you can set a collision group and specify the group that the ray can collide with.

How to set the collision group value collisonGroup and how to specify the group value canCollideWith that can cause collision have been introduced in the previous article.

We bring the value into the corresponding method of ray detection to achieve selective collision of rays.

> The parameters used in the radiometric survey to specify the collision detection team are the camCollideWith, as described above.



<span id="五其它物理引擎的使用"></span>

### 5. Use of other physics engines

The previous chapters have been introducing the physics engine API encapsulated by LayaAir based on the Bullet physics engine. Although Bullet is powerful, some developers do not have high requirements for physical accuracy and the use of physics functions is relatively basic. They only have requirements for the size of the physics engine library. For example, the Cannon physics engine library has a size of less than 200k. Currently, the physics engine interface of LayaAir 3.0 is being improved to support more third-party physics engines. Therefore, the Cannon physics engine has been temporarily removed from the IDE. Developers will be notified after subsequent improvements are completed.
