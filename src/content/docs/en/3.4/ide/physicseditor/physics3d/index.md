---
title: "3D Physics"
description: "In the LayaAir3.1 engine version, we have reconstructed the interface architecture of the physics engine, so that 3D physics not only improves the functions of the physical components, but also completely meets the need for free access to third-party physics libraries."
slug: "ide/physicseditor/physics3d"
---

<span id="layaair3-ide可视化3d物理编辑详解"></span>

## Detailed explanation of LayaAir3-IDE visual 3D physical editing

In the LayaAir3.1 engine version, we have reconstructed the interface architecture of the physics engine, so that 3D physics not only improves the functions of the physical components, but also completely meets the need for free access to third-party physics libraries.

In other words, in addition to the integrated Bullet physics engine and PhysX physics engine, developers can also easily access other physics engines by themselves.

For example, we're providing it in Asset Store.*Cannon.js*This light physics engine library is introduced by developer in a customised way to be used in LayaAir.

This document will focus on detailed instructions for using visual 3D physics components, the use of physics component scripts, how to introduce third-party physics libraries, etc., to guide developers to quickly get started with the basic use of the physics engine.

<span id="一刚体"></span>

### 1. Rigid body

<span id="11-什么是刚体"></span>

#### 1.1 What is a rigid body

Whether it is 2D or 3D, to start with physics, you need to first understand the rigid body (RigidBody), which is one of the foundations of the physics engine.

As we all know, all tangible substances in nature can be called objects.

Rigid body is a scientific abstraction in mechanics to reflect the properties of the object, and a mechanical expression model in an ideal state, **is an object whose shape and size are constant and the relative position of the internal points is constant, both in motion and after the forces have been activated.**. 

However, such an ideal model cannot exist in reality. After an object is subjected to force, it will decide whether or how much to change based on comprehensive factors such as force, material, elasticity, and plasticity. If the change of the object itself does not affect the entire motion process, in order to simplify the problem under study, the object is still treated as a rigid body and the volume and shape of the object are ignored. In this way, the obtained results are still quite consistent with the actual situation. 

<span id="12-常用的刚体属性"></span>

#### 1.2 Commonly used rigid body properties

<span id="iskinematic是否为运动刚体"></span>

##### `isKinematic` whether it's a sport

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

<span id="angularvelocity-angular-velocity"></span>


##### `angularVelocity` Angular Speed

The angularVelocity attribute of a rigid body is the angular velocity. The simple understanding of angular velocity is the angular displacement per unit time, which rotates in radians per second. When we set the angularVelocity property of the dynamic rigid body to a positive value, the displacement is rotated clockwise. When the angularVelocity property is a negative value, the displacement is rotated counterclockwise. The greater the absolute value of the attribute value, the faster the rotation displacement speed.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-2.webp" alt="1-2" style="zoom:33%;" />  

(Animation 1-2)

AnangularVelocity value is a 3-dimensional vector `Vector3` type value, Bullet uses the Eura Point to describe the rotation of the object, and each fraction of 3D vector represents the velocity of rotation around x, y, z axle, in **radians/secs**. Motionchart 1-2 is a comparison of 3.14 and 31.4 for x axis.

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

<span id="linearvelocity-linear-velocity"></span>


##### `linearVelocity` Linear speed

The linearVelocity property of a rigid body is called linear velocity or linear velocity, which refers to the linear motion speed of the object.

The speed of the dynamic rigid body is 3D vector `Vector3` type value, the direction of the vector is the direction of the velocity, the length of the vector is the size of the velocity.

Animated picture 1-5 shows the comparison effect of a dynamic rigid body with no linear velocity set and a linear velocity value set on the y-axis with the same gravity value of 0.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-5.gif" alt="img" style="zoom:33%;" />  

(Animation 1-5)

<span id="lineardamping-线性阻尼"></span>

<span id="lineardamping-linear-damping"></span>


##### `linearDamping` Linear resistance.

The linearDamping attribute of the rigid body refers to the damping coefficient of the linear speed, which causes the linear speed to attenuate.

Animation Figure 1-6 shows the comparative effect of a dynamic rigid body with a linear damping value of 0.9 on the left and a linear damping value of 1 on the right when the gravity is 0 and the y-axis is set to a linear velocity value of -1.

<img src="/zh/3.0/ide/physicseditor-physics3d-1-6.gif" alt="img" style="zoom:33%;" />  

(Animation 1-6)

<span id="linearfactor-线性因子"></span>

<span id="linearfactor-linear-factor"></span>


##### `linearFactor` Linear factors

The linearFactor compliance of the rigid body refers to the linear factor of the physical value (velocity and strength) of scale on each axis direction.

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

<span id="222-rigidbody-collider-rigidbody3d"></span>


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

<span id="223-character-collider-charactercontroller"></span>


##### 2.2.3 Role collator `CharacterController`

The role controller class `CharacterController` is often used to control first-person and third-person game roles, which can easily control the jump, jump speed, landing speed, walking, etc.

As the role controller inherited from `PhysicsColliderComponent` and also possessed the characteristics of the collision vehicle, it was possible to add a three-dimensional collision shape that generated feedback on the collision and was therefore also known as the role collator, which was one of the collisionors.

The static collider, the rigid body collider and the character controller all inherit the physical collator `PhysicsColliderComponent`. But only the static collator `PhysicsCollider` provides `isTrigger` property, so the role controller cannot be set up as a Trigger. However, the role collator is in contact with the Trigger and still activates the life cycle method of Trigger.

  <img src="/zh/3.0/ide/physicseditor-physics3d-2-5.png" alt="img" style="zoom:43%;" /> 

(Figures 2-4)

Figure 2-4 is the role controller class `CharacterController`

<span id="23-碰撞形状"></span>

#### 2.3 Collision shape

Collision shapes are the range used to detect collision contact. Only shapes, colliders and triggers can trigger physics feedback and lifecycles.

The LayaAir engine supports 8 3D collision shapes, which are:

Box `BoxColliderShape` Sphere.`SphereColliderShape` Cylinder `CylinderColliderShape` Clank form.`CapsuleColliderShape` Constellation `ConeColliderShape` High field shape `HeightFieldColliderShape` A composite shape.`CompoundColliderShape`, mesh shapes `MeshColliderShape`。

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

<span id="summarize-1"></span>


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

<span id="创建脚本"></span>

<span id="create-script3d-script"></span>


###### Create Script

The life-cycle approach can only be used in the script class, so we need to create a script to inherit the **Script** script class. The empty script code is as follows:

```typescript
/**
 * Example 3D script for TypeScript
 */
export default class TSDemo extends Laya.Script {
    constructor() { super(); }
}
```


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
export default class TSDemo extends Laya.Script {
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

Collisionors inherited the collosion group from the physical collider patrimony `PhysicsColliderComponent` and the canCollide With group to achieve the collision grouping and the designation of the collision group.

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

The LayaAir engine supports four types of constraints, namely, fixed constraints, chain constraints, spring constraints and configurable constraints.

<span id="32-固定约束"></span>

<span id="32-fixed-constraintfixed-constraint"></span>


#### 3.2 Fixed constraints

Fixed restraints (FixedConstraint) bind the two objects together, limiting all relative smoothing and rotation movements, as if welded together as a whole. They are often used to fix weapons to the hands of the players, parts to the machines, etc.

> Please refer to detailed description [Fixed Constraint Document](/ide/component/physics3d/fixedconstraint/).

<span id="33-铰链约束"></span>

<span id="33-configurable-constraintconfigurable-constraint"></span>


#### 3.3 Chain constraints

Chain constraints (HingeConstraint) allow two objects to rotate around a common axis, similar to structures such as door chains, wheel bearings and so on. Support angle limits and motor drive functions.

> Please refer to detailed description [Chain Constraint Constraint Document](/ide/component/physics3d/hingeconstraint/).

<span id="34-弹簧约束"></span>

#### 3.4 Spring constraints

Spring restraints (SpringConstraint) are used to simulate spring connections between the two objects, generating resilience when the distance between the objects deviates from the balanced position. They are often used to simulate scenarios such as hanging systems, flex-lines, bouncing platforms, etc.

> Please refer to detailed description [Spring Constraint](/ide/component/physics3d/springconstraint/).

<span id="35-可配置约束"></span>

#### 3.5 Configured Constraints

Configureable restraints (ConfigurableConstraint) are the most powerful and flexible types of restraints that allow developer to control the horizontal and rotational freedom of movement of each axis separately. The full functionality of the other types of restraints can be achieved through the configuration of restraints, and complex binding effects such as doll joints, mechanical arms, elastic slides, etc. can also be created.

> Please refer to detailed description [Configureable Constraint Document](/ide/component/physics3d/configurableconstraint/).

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

The radiometric detection in LayaAir 3D is carried out through the scene `physicsSimulation` protocol, which returns the physical manager interface `IPhysicsManager`.

The radiometric detection methods are 2, the method of detection of the first impact object`rayCast` and the method of detection of all impact objects `rayCastAll`. Note that the method name `C` is capitalised.

The difference between detecting one and all is easier to understand, that is, the ray ends immediately after hitting the first object, and the ray can penetrate all colliding objects and never ends. As shown in Figure 4-1.

![](/zh/3.0/ide/physicseditor-physics3d-4-1.png) 

(Figure 4-1)

Unlike the rays of mathematical objects, the physical rays used to detect collisions are long. Both methods use already created rays as parameters and set the detection length of the rays through the third parameter `distance`. If we do not set the length, then we use the length of default value `2147483647`.

For the detection of all collision objects `rayCastAll`, we can follow the example of the last subsection creating rays, adding a few more, with the following codes:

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

For the detection of the first collision object `rayCast`, the following examples are used:

```typescript
/*
……省略若干代码
*/
/*I'm going to do a radiometric survey, and I'm going to test all collisions.
//_scene3D.physicsSimulation.rayCastAll(ray, this.outs);
//The rays used to detect all objects are similar to the previous example.
*/

//I'm going to test the first impact object.
_scene3D.physicsSimulation.rayCast(ray, this.out);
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

LayaAir 3.x The physics engine used is based on the Bullet physics engine envelope. Bullet physics engine is a powerful, high-calculation open source physics engine, which is widely applied in the field of games and simulations and meets the needs of most 3D physical simulations.
