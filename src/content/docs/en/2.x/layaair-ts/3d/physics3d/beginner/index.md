---
title: "A 3-D physical engine for LayaAir."
description: "LayaAir 2.x tutorial on A 3-D physical engine for LayaAir.."
slug: "layaair-ts/3d/physics3d/beginner"
---

> *Author: Charley    Date: 2021-01-05       Engine&IDE Version : 2.9.0*

The LayaAir engine, which is the Bullet engine of one of the world's three major physical engines, is by default the Bullet engine that was used when the physics component was used in Unitity and exported with the LayaAir Unitity plugin. Of course, the LayaAir engine also supports the basic function of the lighter Cannon physical engine. The initial scholars for the LayaAir engine present an overview of the basic capabilities of the 3D physical engine.

> When reading this article, except for the exclusive chapter of the Cannon physical engine or the cannon physical engine, the default presentation was based on the Bullet engine in the LayaAir envelope.

[TOC]

## One, fresh

### 1.1 What's a rigid?

The beginnings of physics, whether 2D or 3D, require a first look at the ligid body, which is one of the foundations of the physical engine.

Everyone knows that all physical matter in nature can be called objects.

The rigid body is a scientific abstract concept in mechanics to reflect the character of the object and is also a mechanical expression model in an ideal state.**is an object whose shape and size are constant and the relative position of the internal points is constant, both in motion and after the forces have been activated.** 

However, it is not possible in reality to have this ideal model, and the object will, after it has been made, decide whether or not to change it according to a combination of forces, materials, resilience, plastics, etc. If the change in the object itself does not affect the entire process, the results are still quite consistent with the actual situation if the object is treated as a rigid mass and ignores its size and shape in order to simplify the problems studied. 

### #1.2 Common rigid properties

#### `isKinematic`Whether or not to be a sport.

3D rigidity, default is the kinetic rigidity. Depending on the strength, it can shift.

Once we set it up as a sport type, we're going to...`isKinematic`value set to`true`。

So the motor rigidity triggers physical feedback from third parties, but it is not physically influenced. For example, the motor rigidity reacts when it impacts on the motor rigidity, but the motor rigidity does not react to it, does not cause it to shift, and the movement rigidity moves only by changing the node coordinates through transform.

> Unlike a 2D kinetics type, LayaAir 3D moves out of the physical engine and can't be moved by setting speed. The advantage is to reduce physics and save performance.

#### `mass`Quality

Quality is the measure of the quantity of the substance, and the mass unit in the Bullet engine is kg.

The bigger the mass, the more difficult it is to change the state of motion, for example, two objects of different mass colliding, and a smaller one of the larger mass, as shown on the right side of moving figure 1:

 ![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-1-46de87e4.gif) 

(Moved figure 1)

> Stereotyping and sports are equivalent to unlimited mass and are not affected by force.

#### `gravity` Gravity

In nature, objects are called gravity when they are attracted to the Earth's heart, and in physical engines they are simulated.

The more gravity you get, the faster you get, the faster you get. The contrast is as shown in figure 1-1.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-1-1-8cdab9d3.gif) 

(Moved figure 1-1)

#### `angularVelocity` Angular Speed

AngularVelocity properties are angular velocity, which is understood simply as an angular shift of a unit time, rotating at a radians per second. When we set the kinetic agularVelocity properties as positive, the clockwise shift. When the angularVelocity properties are negative, the counterclockwise shift. The absolute value of the attribute values is larger and the rotation moves faster.

![1-2](/zh/2.x/layaair-ts/3d-physics3d-beginner-1-2-bd07d5a4.gif) 

(Model figures 1-2)

AngulaVelocity properties have 3-dimensional values.`Vector3`Type value, Bullet describes the rotation of the object using Eura Point, and each fraction of a 3D vector represents the speed of rotation around x, y, z axis, in which**radians/secs**. Motion charts 1-2 are the contrast effects of 3.14 to 31.4 at the x-axis.

#### `angularDamping` ♪ The horns are against the horns ♪

Angular rectangular rectangular rectangular rectitude is equivalent to the opposite force applied to the direction of angular rotation, which causes the rotation speed to decline. Motion charts 1-3, at the same 31.4 angle speed, have an agular rectangular value of 1 to the left and 0.9 to the right, compared to the effect.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-1-3-e0d3ba7c.gif) 

(Model figures 1-3)

#### `linearVelocity` Linear Speed

The linearVelocity properties of the rigid are called linear velocity or linear velocity and refer to the linear velocity of the object.

The speed of the kinetic rigidity is 3-dimensional.`Vector3`Type value, the direction of the vector is the direction of the speed, the length of the vector is the size of the speed.

Motion charts 1-4 are the effects of the kinetic rigidities that have no line speeds and y-axis values compared to the same gravity values.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-1-4-3ba8ec79.gif) 

(Model figures 1-4)

#### `linearDamping` Linear blockage.

The rigid linearDamping properties refer to linear velocity resistance factors, which cause linear velocity to decline.

Momentum 1-5 is the effect of the kinetic rigidity relative to the linear resistance values of 0.9 linearly present on the left side and 1 linearly present on the right, when the gravity is 0 and the linear velocity of the y-axis is also set at the level of 1.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-1-5-8b1e582d.gif) 

(Model figures 1-5)




## II. Physical collisions

Collision is the most basic and commonly used function of a physical engine. In this section we have a comprehensive understanding of 3D physical collisions.

### #2.1 Collision and triggers

There are two kinds of collisions and triggers for the detection of 3D physical collisions. We start with conceptual awareness.

#### #2.1.1 Collisioners 

At the time of the 2D physics of the LayaAir engine, physical collisions of the range can be achieved directly through the encapsulation of different shapes.

The 3D physics of the LayaAir engine is no longer the dominant feature, except that the collider is used to detect the three-dimensional shape area of the collision range.

A complete 3D collider consisting of two parts of the shape of the collator and collator.

The 3D collider is divided into static collator, rigid collator and role collator depending on the characteristics.

These colliders need to add three-dimensional collision shapes (e.g. box, spherical, conical, cylindrical, capsule, plane, blend, model grid) to achieve a range of physical collisions.

![img](/zh/2.x/layaair-ts/3d-physics3d-charactercontroller-1-39903d29.png) 

(Figure 2)

Figure 2 shows the editorial preview effect of the capsule shape role collator.

#### 2.1.2 Triggers

The 3D physics trigger is equivalent to a sensor in 2D physics.

The trigger is an attribute of the collider, and the current collider is turned into a trigger when the trigger properties of any collide are set up (e.g., a rigid collator set trigger can be called a rigid trigger). Even if an object is exposed, the physical feedback of the collision is not generated. For example, a moving chart 3-1 is shown on the right side. The box that goes down is blind to the physical engine and passes directly through.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-3-1-a2611aa3.gif) 

(Moved figure 3-1)

After setting the trigger, while no feedback from the physical engine was available, the collision life cycle method of the trigger could be activated to detect collision contact between objects.

> Except in specific cases where the activation trigger life cycle is also present, the specific rules are presented in the physical life cycle section below.

When the trigger`isTrigger`Select when set to True, or check at Unity's Collision Component`Is Trigger`and export for use, as shown in figure 3-2. The trigger is set to take effect.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-3-2-f734928f.png) 

(Figures 3-2)

By setting the trigger by code:

```typescript
/*
……省略若干代码
*/

//Create Box MeshSprite3D
let box = scene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createBox(sX, sY, sZ))) as Laya.MeshSprite3D;
//Create a static collator
let staticCollider:Laya.PhysicsCollider = box.addComponent(Laya.PhysicsCollider);
//Set as trigger, cancel physical feedback
staticCollider.isTrigger = true;

/*
……省略若干代码
*/
```





### #2.2 Understanding Colliders

#### #2.2.1 Static Collider `PhysicsCollider`

LayaAir's 3D Physic Collider class is`PhysicsCollider`And, for the sake of memory and understanding, we call him the static crasher class. Because it's inert and it doesn't produce physical movement.

When physically collided with a kinetic rigidizer or a character collaborator, it triggers a life-cycle method of physical collision, but does not create a physical reaction shift.

This collider can be used for objects that do not require physical displacement, but only to trigger the application of the collision logic.

In Unity, if we add some Collider component, but not the Rigidbody component, then the export is`PhysicsCollider`。

#### 2.2.2 UPS COLOR  `Rigidbody3D `

LayaAir's 2D physical rigidity is separate from the collision body, while the 3D physical rigidity is integrated with the collator.`Rigidbody3D`The class is a solid or a collider, which we can call a solid collator.

By default,`Rigidbody3D`Yes**Dynamic type**A solid collider, a force-resilient type collator, so we usually use the kinetic rigid collator for interactive feedback on the response. For example, a rebound, an exit or a fall, drop in the air, and so on.

♪ When we're going to make it ♪`Rigidbody3D`It's...`isKinematic`When set to true, the default kinetic rigid collator becomes a motor rigid collator.

The motion rigid collator is basically no different from the static collator from the surface. It's not gravitational, it's not fast, it's not subject to other forces, it's still forever in the physical world and it can be moved only by changing the coordinates of nodes by transform.

But in essence, the physical properties of the kinetic body are such that it can be a force-driven object that can generate force on non-movemental solids, for example, by controlling nodes to move the kinetic rigidity, which can be pushed in the front. The static impactor is applied in a way that is never moving or capable of exerting force. And, by moving the static impactor through nodes, it can also be more expendable. If there is a need for a mobile impactor, such as moving a board or a barrier, it can be used using a motion bumper.

By code setting of sports blocks:

```typescript
/*
……省略若干代码
*/

//Create a rigid collator
let _rigidBody = sphere.addComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
//Start sports type rigidity
_rigidBody.isKinematic = true;

/*
……省略若干代码
*/
```

The way in which sports types are set in Unity is shown in figure 4:

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-4-3d39039a.png) 

(Figure 4)

Because of the static crasher in LayaAir's 3D physics.`PhysicsCollider`♪ So not in ♪`Rigidbody3D `A solid-state collisioner is required for a static collision response.

#### #2.2.3 Role Collider `CharacterController`

Role controller class`CharacterController`Often used for control of first person and third person play roles, it is easy to jump, jump speed, landing speed, walking, etc.

Because the role controller inherits`PhysicsComponent`, which also has the characteristics of a collator, which adds a 3D collide shape to generate collision feedback and is therefore also known as a collator of the role, which is one of the collvers.

Both static and rigid collator inherits the physical trigger component.`PhysicsTriggerComponent`Unlike that, role controllers are directly inherited from the parent of the physical component.`PhysicsComponent`. The role controller is therefore not set to be a trigger. However, the role collider contacts the trigger and still activates the trigger life-cycle approach.

### 2.3 Collision shape

Collision shapes are the range used to detect collision exposure, and the collision and triggers can trigger physical feedback and life cycles only if the shape is added.

The LayaAir engine supports eight 3D collision shapes:

Box`BoxColliderShape`Sphere.`SphereColliderShape`Cylinder`CylinderColliderShape`Clank form.`CapsuleColliderShape`Constellation`ConeColliderShape`Flat shapes`StaticPlaneColliderShape`A composite shape.`CompoundColliderShape`Grid shapes`MeshColliderShape`。

#### 2.3.1 Exportable collision shapes in Unity

Box Collision Body in Unity`Box collider`spherical collisions.`Sphere Collider`..capacitated collisions.`Capsule Collider`The grid collide. `Mesh Collider`, the four components can be exported directly through the LayaAir plugin.

These components include collision shapes that do not require the addition of collision shapes through engine code, so it is recommended to edit and use in Unity for box shapes, spherical shapes, capsules, mesh shapes, and composite collision shapes made from the underlying shapes.

> It should be noted that the nodes of these impact body components are static and, after export, the LayaAir engine is static, plus the Rigidbody component, and the LayaAir engine is rigid.

Here's a brief description of the underlying properties of these collision shapes.

##### Box-shaped collision shape

Box collision shapes are those that adjust the shape of a rectangular (including cubes) by setting XYZ. The rectangular objects that are often used in the outer shape of the box, as shown in Figure 5-1.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-5-1-29c56a38.png) 

(Figure 5-1)
Add to Unity, for object node object`Box Collider`Component, setting the size of the XYZ axes, as shown in Figure 5-2, which are available for export.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-5-2-8aca220a.png) 

(Chart 5-2)

##### A spherical collision shape

A spherical collision shape is a collision shape that adjusts the size of the sphere by setting a radius.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-6-1-6e08c660.png) 

(Figure 6-1)

Add to Unity, for object node object`Sphere Collider`Component, set the radius, as shown in figure 6-2 and be usable after export.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-6-2-442ccfb5.png) 

(figures 6-2)

##### Cystic collision shape

The capsule collision shape consists of two hemispheres and one cylinder, which is designed to form the capsule shape by setting the radius of the sphere and the height of the cylinder. It is often used in the role impactor. As shown in figure 7-1.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-7-1-e4c2b838.png)  

(Figure 7-1)

Add to Unity, for object node object`Capsule Collider`Component, setting radius and height, as shown in Figure 7-2 for export.

  ![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-7-2-1d7c448a.png) 

(Figures 7-2)

##### The shape of the grid crashes

Grid collision shapes are shapes constructed using model grid resources, as shown by lizards in figure 8-1. The grid collision shapes are self-defined collision shapes that can be applied to any model grid, as opposed to other fixed pattern collision shapes (the 3D impact shapes in LayaAir).

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-8-1-e6be8cc3.png) 

(Figure 8-1)

Add to Unity, for object node object` Mesh Collider`Component, to set the grid of the model, which can be used after export, as shown in figure 8-2.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-8-2-c254a594.png) 

(figures 8-2)

##### A composite collision shape

A composite collision shape is a collider shape made of multiple base shapes. For example, a table or a stool can be made up of multiple box collision shapes, as shown in figure 8-3.

![img](/zh/3.0/ide/physicseditor-physics3d-2-20.png) 

(Figures 8-3)

The composite collision shape of the LayaAir engine does not actually have a direct counterpart component in Unity. But, in Unity, the developers add more than one base collision body to the same node object, for example, by adding both`Box Collider`Component and`Sphere Collider`Components, as shown in Figure 8-4, are automatically identified as composite collision shapes when exported through the LayaAir export plugin.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-8-4-fad2b6f3.png) 

(figures 8-4)

#### 2.3.2 LayaAir crash shapes not available in Unity

In addition to some of the shapes supported by the Unity Collision Component, there are some basic 3D crash shapes embedded in the LayaAir engine. These can only be added by code.

They are: cylinder, conical, flat shape.

##### Cylindrical collision shape

Cylinder collision shapes are two equal-sized, parallel circulars (the bottom) and geometric shapes surrounding a curve (the side) that connects both sides of the bottom, adjusting the size of the collision shape by setting the bottom radius and connecting altitude. Objects that are often used to view the scene as cylinders. As shown in Figure 9-1.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-9-1-e0dfd873.png)  

(Figure 9-1)

Project code, by creating`CylinderColliderShape`An example is the way in which a radius and height is passed back to a cylindrical collapsing shape object, which is added to the collider Shape properties of the collator.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-9-2-a921a382.png) 

(Figures 9-2)

##### Conical collision shape

The conical collision shape is a rotation axis that is based on a straight line at the straight edge of the rectangular triangle, and the other two sides rotate the geometric shapes of the arc of a 360-degree curve. A bottom radius and cone height are required to adjust the size of the collision shape. It is often used for collisions with objects in the cone ' s appearance.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-10-1-faf074be.png) 

(Figure 10-1)

Project code, by creating`ConeColliderShape`An example is the way in which a radius and height is passed back to a conical collision shape object, which is added to the collider Shape properties of the collator.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-10-2-35e08142.png) 

(Figure 10-2)

##### Flat collision shape

A flat collision shape is an infinite size of a 2D flat collision shape. It is usually used for collision shapes on the entire landscape. A French line is used to determine the direction of the plane in a 3D world, and it is possible to adjust the deviation from the point of origin by a deflection value. API illustrates the pattern as shown in figure 11-1.

![img](/zh/3.0/ide/physicseditor-physics3d-2-17.png) 

(Figure 11-1)

Through API, we can see that normal is a 3-dimensional value, representing a plane line. For example, this value is`Vector3(0, 1, 0)`, which means that the line is located in the direct direction of the y-axis, and that the plane collision shape is in its vertical X-axis at an infinite level.

Figure 11-2 shows that the French line is also located in the positive direction of the Y axis, with the offset value 0 (left) and 1 (right) effects, respectively.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-11-2-a06e128d.png) 

(Figure 11-2)

#### 2.3.3 Add example of the shape of the collator

##### Collision components exported from Unity

The impact components exported by Unity are the easiest to use, and because the components have been integrated into the collider and collision shapes, they can be loaded directly. In some cases, you can even write without the code, so let's give an example of the collision shape using the Unity node objects and rigids.

In Unity, it is possible to directly create a 3D object of a cylinder, but Unity does not have a cylindrical impact component, which is created by default as a capsule impactor component.`Capsule Collider`, so we remove the capsule collage component of the cylinder object and add the raw body component (Rigidbody) to be exported with the following code:

```typescript
   /*
    ……省略若干代码
   */
Laya.Scene3D.load("Conventional/SampleScene.ls", Laya.Handler.create(null, function (_Scene3D: Laya.Scene3D) {
    		//Add 3D scenes to stage
			Laya.stage.addChild(_Scene3D);
			let _camera = _Scene3D.getChildByName("Main Camera") as Laya.Camera;
			_camera.clearFlag = Laya.CameraClearFlags.Sky;
			//Find a cylinder object from the scene
			let _cylinder = _Scene3D.getChildByName("Cylinder");
			//Obtain rigid collator from a cylinder object (a rigid component corresponding to Unity)
			let cyRigid = _cylinder.getComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
    		//Create a cylinder shape (usually the size of the column object)
    		let cyShape = new Laya.CylinderColliderShape(0.5,2);
    		//Adding a collision shape to a rigid collator
			cyRigid.colliderShape = cyShape;
		}));
   /*
    ……省略若干代码
   */
```

##### LayaAir built-in example of a base collision shape

The built-in collator uses the idea of creating node objects, creating collator shapes, adding collision shapes to the collator.

For example, we created a conical crasher with the following code:

```typescript
   /*
    ……省略若干代码
   */

/** Increase in conical rigid collator */
	private addCone(): void {
        //Generate random value radius and height
		let raidius = Math.random() * 0.2 + 0.2;
		let height = Math.random() * 0.5 + 0.8;
		//Create a conical 3D model node object
		let cone = new Laya.MeshSprite3D(Laya.PrimitiveMesh.createCone(raidius, height));
		//Add a conical 3D object to a 3D scenario
		this.newScene.addChild(cone);
		//Set Random Locations
		this.tmpVector.setValue(Math.random() * 6 - 2, 6, Math.random() * 6 - 2);
		cone.transform.position = this.tmpVector;
		//Create a rigid collator for a conical 3D node object
		let _rigidBody = <Laya.Rigidbody3D>(cone.addComponent(Laya.Rigidbody3D));
		//Create a conical collator shape (using node object values, consistency)
		let coneShape = new Laya.ConeColliderShape(raidius, height);
		//Add a crasher shape to a rigid collator
		_rigidBody.colliderShape = coneShape;
	}
    
    /*
    ……省略若干代码
   */
```

> Examples of engines that create reference officer networks in other basic shapes

##### Examples of the use of composite collision shapes

While complex collision shapes can be exported through Unity, it is also necessary to describe separately how composite collision shapes can be added by code.

The composite collision shapes are essentially capable of adding multiple different sub-shaped shapes, and it is very simple to understand.

The way in which complex collision shapes are created is not complicated, first of all, by example, complex collision shapes.`CompoundColliderShape()`, add the basic impact shape sub-objects by means of the add ChildShape method of a composite impact shape object.

We continue to understand it through codes and notes. The code is written as follows:

```typescript
   /*
    ……省略若干代码
   */
Laya.Mesh.load("res/threeDimen/Physics/table.lm", Laya.Handler.create(this, function(mesh:Laya.Mesh) {
    //Read the table model node object from Unity to add to 3D scene node,
    var table = scene.addChild(new Laya.MeshSprite3D(mesh)) as Laya.MeshSprite3D;
    //Add a rigid collator to the table node object
    var rigidBody = table.addComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
    //Example of a composite collision shape object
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
    
    //The codes that follow are similar, adding each sub-shaped shape to a composite impact shape object. Sub-shaped shapes can also be other shapes, such as spherical, cylindrical, etc., depending on the actual situation at the model node.
   /*
    ……省略若干boxShapeXX类似的代码，只保持到boxShape4
   */    
    var boxShape4:Laya.BoxColliderShape = new Laya.BoxColliderShape(0.1, 0.1, 0.3);
    var localOffset4:Laya.Vector3 = boxShape4.localOffset;
    localOffset4.setValue(0.2, 0.153, -0.048);
    boxShape4.localOffset = localOffset3;
    compoundShape.addChildShape(boxShape4);
    
    //Add a combination of collecting shapes to the collision shape properties of the rigid collator
    rigidBody.colliderShape = compoundShape;
    
}));
   /*
    ……省略若干代码
   */
```



### 2.4 Collision life cycle approach

The life cycle is a complete cycle from the beginning to the end, with an active triggering primary life cycle approach, for example`onAwake()`、`onEnable()`, etc. There are also reactively triggered event-type life cycle virtual methods that are automatically activated only when a condition is met, e.g., the method associated with a physical event to be discussed in this subsection.

#### 2.4.1 Life-cycle methodology description of physical events

As described above, there are two ways to detect physical collisions, and the methods for physical events correspond to the same. The methods are the life cycle of the collision event and the life cycle of the trigger event.

##### Life-cycle approach to collision events description:

The auto-activated event illusion method after collision between collisionors.

| Name of life-cycle method of collision event | Description of the life-cycle approach to collision events                                     |
| ------------------------ | ------------------------------------------------------------ |
| onCollisionEnter         | **When the physical collision first occurred,**This is the first collision in the life cycle of a collision event, the automatic implementation of a life cycle virtual approach, which can only be implemented once. |
| onCollisionStay          | **During a continuous physical collision**This is the life-cycle virtual method that is automatically implemented before the second collision within the life cycle of the collision event leaves. |
| onCollisionExit          | **At the end of the physical collision**• A life-cycle disillusionment approach to automatic implementation, which can only be implemented once. |

##### Description of the trigger event life cycle approach:

Sets the event illusion method to be activated automatically by the object ' s contact after the trigger.

| Name of the trigger event life cycle approach | Description of the trigger event life cycle approach                                     |
| ------------------------ | ------------------------------------------------------------ |
| onTriggerEnter           | **When the object first came in contact**This is the first contact within the life cycle of the triggering event, the automatic implementation of the life-cycle deluded approach, which can only be implemented once. |
| onTriggerStay            | **During continuous object contact**, that is, the automatic life-cycle non-viable approach that triggers the second contact within the life cycle of the event before it leaves. |
| onTriggerExit            | **At the end of the object's contact**• A life-cycle disillusionment approach to automatic implementation, which can only be implemented once. |

##### Special note:

- The life-cycle approach of a collision event will never be activated at the same time as the life-cycle approach of the trigger event, but only a collision event or a trigger event. And if one of the parties is a trigger, those two parties must not have access to the collision event, except the possibility of entering the trigger.
- The order of entry to departure is "Enter, Stay, Stay,, Exit", both for collision events and for life-cycle methods of triggering events.

#### 2.4.2 Trigger conditions for the life-cycle approach to collision events

Depending on the type of collator, not all colliders trigger feedback and activate the corresponding life-cycle approach.

The table below corresponds to the life-cycle illusion method of triggering collision events between collisionors.

|                  | Static Collider | Motivation rigid collator | Momentum rigid collator | Role Collider |
| ---------------- | ---------- | ---------------- | -------------- | ---------- |
| Static Collider       | ✘          | ✔                | ✘              | ✔          |
| Motivation rigid collator | ✔          | ✔                | ✔              | ✔          |
| Momentum rigid collator   | ✘          | ✔                | ✘              | ✔          |
| Role Collider       | ✔          | ✔                | ✔              | ✔          |

##### Summary:

Through the above table, we find that a static collisioner and a motor rigid impacter can only trigger a collision with a motor rigidizer or a character impactor, and that a static collisioner and a motor rigid impactor cannot trigger a collisioner life cycle between themselves.

In turn, the kinetic rigidizers and the role colliders, and any collision with the collator, can trigger the life cycle method of the collator.

#### 2.4.3 Trigger conditions for the trigger life-cycle approach

Colliders can only collide with the collator to enter the life cycle of the collator.

Instead, the trigger may enter not only the life cycle of the trigger, but also the life cycle of the trigger when it is in contact with the impactor, so we divide it into two tables.

##### Between trigger and trigger:

|                  | Static Trigger | Motivation rigidity trigger | Momentum trigger. |
| ---------------- | ---------- | ---------------- | -------------- |
| Static Trigger       | ✘          | ✔                | ✔              |
| Motivation rigidity trigger | ✔          | ✔                | ✔              |
| Momentum trigger.   | ✔          | ✔                | ✔              |

##### Between the trigger and the collator:

|                  | Static Trigger | Motivation rigidity trigger | Momentum trigger. |
| ---------------- | ---------- | ---------------- | -------------- |
| Static Collider       | ✘          | ✔                | ✔              |
| Motivation rigid collator | ✔          | ✔                | ✔              |
| Momentum rigid collator   | ✔          | ✔                | ✔              |
| Role Collider       | ✔          | ✔                | ✔              |

##### Summary:

Through the two tables above, we found that physical triggers could not be accessed either between the trigger and the trigger or between the trigger and the collator, except for collisions or contact between the static collator and the static trigger.

Other types of contact, even if the impactor does not turn on the trigger or even has a trigger attribute (the role collator), automatically enter the life cycle of the trigger if any one of the parties is the trigger.

#### 2.4.4 Use of the life-cycle approach

##### Create**Script3D**Script

Life cycle methods are only used in scripts, so we need to create a script, and 3D games have to inherit 3D scripts.**Script3D**. The following is the example code for an empty script:

```typescript
/**
 * Example of 3D script in TypeScript language
 */
export default class TSDemo extends Laya.Script3D {
    constructor() { super(); }
}
```

> 2D scripts are not to be confused with 3D scripts, and if the template is created using IDE, the 2D scripts (Laya.Script) need to be replaced by 3D scripts (Laya.Script3D).

##### Add physical scripts

Only by adding our custom scripts to the node can we allow the node to use a life-cycle approach.

The way it's added is simple. It's in the code. It's node.`addComponent()`The method would be to easily add 3D scripts that inherited the script to the node.

For example, we create a 3D box and bind it to the newly created TSDemo script. The following is the example code:

```typescript
//Introduction of custom script TSDemo
import TSDemo from "./TSDemo";
/**
 * Example: TypeScript Language
 */
export default class GameUI extends ui.TestSceneUI {
    /*
    ……省略若干代码
    */
    private addBox(): void {
		//Create Box MeshSprite3D
		let box = this.newScene.addChild(new Laya.MeshSprite3D(Laya.PrimitiveMesh.createBox(0.75, 0.5, 0.5))) as Laya.MeshSprite3D;
		//Set Material
		box.meshRenderer.material = this.mat1;
        //Set Space Position
		let transform = box.transform;
		let pos = transform.position;
		pos.setValue(1, 6, 0);
		transform.position = pos;
		//Create a rigid collator
		let _rigidBody = box.addComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
		//Create a box shape collator
		let boxShape = new Laya.BoxColliderShape(0.75, 0.5, 0.5);
		//Set the collision shape of the box
		_rigidBody.colliderShape = boxShape;
        
        //Add Custom Script Component TSDemo
        box.addComponent(TSDemo);
    }
    /*
    ……省略若干代码
    */
}
```

##### Rewrite the physical life cycle approach

The life-cycle approach to physical events is described earlier as three collision event methods and three trigger event methods. When we use them, rewrite them, and when physical behavior triggers the corresponding physical event, it is automatically implemented.

Examples of the rewriting life-cycle approach are as follows:

```typescript
/**
 * Example of 3D script in TypeScript language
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

### 2.5 Collision group and filtering group

When we create complex collision needs, for example, to touch one, not one. This time we have to group and specify which collision group we can collide with. And, also, we have a collision group filter that optimizes performance.

Various colliders from the physical components of the parent`PhysicsComponent`It inherits the collision group and the CanCollide With properties for collision clustering and the designation of collision groups.

#### 2.5.1 Collision Group

The value of the collision group, which we usually set to a secondary N value of 2. If the application scenario is more complex, there are more clusters of collisions to be used, too many N values cannot be remembered, and the type of impact group tools built into the LayaAir engine can also be used directly.

The LayaAir engine has 17 impact group properties in place to filter unwanted collisions.

Inner Collision Group Tool Class for Engines`Laya.Physics3DUtils`。

##### All collidable groups

Since collisions between collision groups are based on the bytes and bytes, the bytes result is no more than zero and no more.

Physics3DUtils`COLLISIONFILTERGROUP_ALLFILTER`The attribute value is one, one by one, and none of the two is zero, so when the attribute value is taken as a grouping, all collision groups can collide.
Use the following examples:

```typescript
//Specify which collision group of xxx collator (one group can collide with any inner group of LayaAir)
xxx.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER;
```

##### Custom Collision Clusters

Collision group within LayaAir, excluding the one just mentioned._There are 10 more we can use.`COLLISIONFILTERGROUP_CUSTOMFILTER1......10`It's all two thugs, from 64 to 32768.

For the sake of memory, we can forget the actual value and remember the difference between ID 1 and 10 after CUSTOMFILTER.

Use the following examples:

```typescript
//Specify which collision group the xxx collator belongs to (COLLISIONFILTERROUP_CUSTOMFILTER2 corresponding value 128)
xxx.collisionGroup = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2;
```

##### Specific collision clusters

In addition to the above clusters, LayaAir has also taken up specific clusters reserved for a number of Bullet physical engines for simpler collision filtering requirements.

For example, in the current scenario, where only dynamic rigid impactors, static impactors, kinetic first impacters, are used to filter collisions between these types of collisions, we can use the corresponding default impact groups, static collision groups, and kinematic first impact groups.

The specific setup properties are described below:

| Collision Group Properties Name                         | Properties Value | Annotations             |
| ------------------------------------ | ------ | ---------------- |
| COLLISIONFILTERGROUP_DEFAULTFILTER   | 1      | Default Collision Group       |
| COLLISIONFILTERGROUP_STATICFILTER    | 2      | Static Collision Group       |
| COLLISIONFILTERGROUP_KINEMATICFILTER | 4      | The gymnasium impact group. |
| COLLISIONFILTERGROUP_DEBRISFILTER    | 8      | Debris Collision Group       |
| COLLISIONFILTERGROUP_SENSORTRIGGER   | 16     | Sensor Trigger     |
| COLLISIONFILTERGROUP_CHARACTERFILTER | 32     | Character Filter       |

> The above properties are the original matching of the Bullet physical engines, such as debris impact groups and character filters, the current engine version is not available. Developers want to use it or not, but recommend not, and recommend the use of custom collision clusters, using IDs as group markers to make it easier to remember.

#### 2.5.2 Filter collision group canCollideWith

##### Specifying collisions to individual groups

It's a collator.`canCollideWith`Properties can be used to specify which group to collide with, and which group to collide with. None of the others can collide, and they can filter other collusive groups.

Use the following examples:

```typescript
//Specifies the collision group with which the xxx collator can collide (this case only collide with custom group 1)
xxx.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1;
```

##### Specify multiple groups to crash

If we want to crash into more than one group, we can use a biting by bit or...`|` , to assign multiple collision groups with which it can collide.

Use the following examples:

```typescript
//Specifies the group of collisions with which the xxx collator can collide (this example only collide with custom groups 1, 2 and 5)
xxx.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER1 | Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2 | Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER5;
```

> The basic principles of the biting method for collisions, if you don't understand, can be consulted.[2D physical collision cluster details: https://ldc2.layabox.com/doc/?nav=zh-ts-3-5-5-5](/layaair-ts/ide/use-ide/rigidbodygroup/)

##### Assign non-collidable groups

In the case of multiple collision clusters, how do we deal with collisions with all other collision groups if we just want to exclude one or more of them from colliding with them?

It's possible to use a different or an operator at this time.`^`I'll do it. Use it. `-1`Be different or...`^`Any two-value collide would not be collided.

Use the following examples:

```typescript
//Specifying collision groups with which no collision can occur (this case will not be collided with custom groups 2, 5, except for custom groups 2 and 5)
xxx.canCollideWith = Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER ^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2 ^ Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER5;
```



## III. Physics constraints

In the physical world, the movement of some objects is influenced by other objects, such as human joints, bells, chains, scooters, etc.

This physical method of limiting the movement of objects and avoiding their movement beyond a certain limit is constraint. Because of their properties, some engines are also called joints.

### 3.1 What are the constraints that LayaAir supports?

There are currently only two types of support in the LayaAir engine, each of which is a fixed restraint.`Fixed Constraint`and configable`Configurable Constraint`。

Fixed joint component in Unity`Fixed Joint`Exportable Counterpart**Fixed Constraints**`Fixed Constraint`, which can be configured for joint components`Configurable Joint`Exportable Counterpart**Configureable Constraints**`Configurable Constraint`。

**Fixed Constraints**It's a more common constraint.**Configureable Constraints**It simulates anything.**Constraint**As a result, the two types of constraints could meet the vast majority of the common needs.

### 3.2 Fixed constraints`Fixed Constraint`

Fixed restraint limits the movement of objects to one dependent object, one object produces a change in location, and the other one is bound to change accordingly. Some parent-son node relationships are similar, but unlike the father-son node, the movement is not achieved by transform, but by physical engines.

Fixed joints are like welded joints in 2D physics (Box2D) and apply to the need for objects in the game to be permanently or temporarily stuck together, preferably two physicss that are not father-and-son-free. The advantage is that the desired effect is not to be changed by scripts from the object's hierarchical view. The cost is that all objects using fixed joints must use a rigid body.

LayaAir engine supports fixed joints in Unity`Fixed Joint`The three attributes (Connected Body, Break Force, Break Torque) are used to support the export. Figure 12 below shows.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-12-8725090c.png) 

(figure 12)

#### #3.2.1 Setup connection settingsConnectRigidBody

♪ Unity`Connected Body`Setup connection for LayaAir`setConnectRigidBody`，

`setConnectRigidBody`A rigid body that specifies a fixed restraint to be connected, or if not, the constraint is connected to the world.

#### 3.2.2 Break Force

♪ Unity`Break Force`It corresponds to LayaAir's discomfort.` breakForce`，

`breakForce`The maximum force required to set up a fixed restraint to disrupt it.

#### 3.2.3 Breaktorque

♪ Unity`Break Torque`Decomposition to LayaAir `breakTorque`，

`breakTorque`(b) The maximum to be applied to set up the means to disrupt the fixed restraint.

### 3.3 **Configureable Constraints**`Configurable Constraint`

The configuration of constraints can achieve all functions of various types of constraints, such as fixed restraints described above, can also be achieved by configuring constraints and provide stronger role movement controls.

This is particularly useful when developers want to customise the movement of dolls and impose certain postures on the role.

The LayaAir engine supports the attributes of the configured joints in Unity as shown in the red box in figure 13.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-13-f5e2f0cf.png) 

(figure 13)

> Unity's configurable joint, the break-up power of Break Force and Break Torque, are also supported in LayaAir, and this section is not repeated since the previous section is described. So it is not reflected in figure 14.

#### #3.3.1 Setup connection settingsConnectRigidBody 

♪ Unity`Connected Body`Setup connection for LayaAir`setConnectRigidBody`，

`setConnectRigidBody`A rigid body that specifies a fixed restraint to be connected, or if not, the constraint is connected to the world.

#### 3.3.2 anchor anchor  

♪ Unity`Anchor`The anchor for LayaAir.`anchor` ，

anchor`anchor` is the point used to define the centre of your own rigid restraints. Physical simulations use this point as the central point of calculation.

#### 3.3.3 Main axis axi

♪ Unity`Axis`The main axis for LayaAir `axis` ，

Main axis `axis`The local axis used to define the natural rotation of the object based on physical simulation determines the direction of the object ' s natural rotation under physical simulation.

#### 3.3.4 Connect anchor 

♪ Unity`Connected Anchor` Link anchor for LayaAir`connectAnchor` ，

Connect anchor`connectAnchor` Use to set the binding anchor for the connector.

For example, you're a wheel, you're connected to the body. The anchor is the centre of the wheel, and the anchor is the centre of the body.

#### #3.3.5 Subaxis SecondAxis

♪ Unity`Secondary Axis` Subaxis to LayaAir`secondaryAxis`,

Subaxis`secondaryAxis`It's about the main axis.`axis`The binding local coordinate system is defined together. The third axis is vertical with the plane of the two axes.

#### #3.3.6 Move binding mode along the XYZ axis (X\Y\Z)Motion

♪ Unity`X Motion, Y Motion, Z Motion` It's for LayaAir. `XMotion, YMotion, ZMotion`,

 (X\Y\Z)Motion is a pattern of moving restraints along X, Y, Z axes, depending on the attribute setting, and the mode of restraint varies. The values that can be set are: freedom to move`Free`Locking move. `Locked`Restricted movements `Limited`。

Free movement`Free`It's a movement along a certain axis that doesn't have limits.

Lock Move `Locked`Is no movement, completely fixed.

Restricted Movement `Limited`It is the movement of migrants that is bound by the definition of user only.

#### #3.3.7 Angular Movement Constraint Mode around XYZ Axis

♪ Unity`Angular X Motion, Angular Y Motion, Angular Z Motion` It's for LayaAir. `angularXMotion, angularYMotion, angularZMotion`，

Angular (X\Y\Z)Motion is an angular mode of movement binding around X, Y and Z axes and based on free movement`Free`Locking move. `Locked`Restricted movements `Limited`The three values are set to distinguish between binding mode, similar to (X\Y\Z)Motion, but only between linear side shifts in motion and angular rotations.

#### 3.3.8 Spring linear limits (linearLimitSprint, linearDamp)

♪ Unity `Linear Limit Spring` It is the spring force that pulls back the object when the object exceeds the limit position. There are two configuration parameters, the spring force.`Spring`And the bouncy.`Damper`。

##### Springing

The springing power of it.`Spring` Reciprocal linear limit spring power in LayaAir engine`linearLimitSpring`, if the value here is set to zero, the limit cannot be exceeded; a value other than zero will make the limit flexible.

##### Denied Damper

♪ Of which the resistance ♪`Damper`It's a linear barrier in the LayaAir engine.`linearDamp`, set to values greater than zero to allow restraint to inhibit oscillation (other than constant oscillation).

#### 3.3.9 Linear Movement Limit (minLinearLimit, maxLinearLimit, linearBounce)

♪ Unity**Linear Limit** It's a liner movement limit, and LayaAir's export plugin only supports this restriction.`Limit`And the resilience.`Boundciness`Settings.

##### Restricted Limit

Of which`Limit`is the distance from the original point to the restricted position. The minimum value of the linear mobility limit is set separately in the LayaAir engine.`minLinearLimit`and linear movement limits`maxLinearLimit`。

##### BOUNDCINETH

The strength of the rebound. `Bounciness` It's the elastic force that you have to pull back when the object reaches the limit distance.`linearBounce`。

#### 3.3.10 Spring corner movement restrictions (angular Limit Spring, angularDamp)

In Unity, the corner rotation limit of the spring is divided into**X-axis rotation limit**`Angular X Limit Spring`and**Y and Z rotation limits**`Angular YZ Limit Spring`. The restrictions are spring-strings that are applied in reverse to the object when the object exceeds the limit angle of the constraint, but only the axis. And they all have spring power.`Spring`And the bouncy.`Damper`Two configurations,

##### Springing

The springing power of it.`Spring` Spring power in the proximate rotation limit in the LayaAir engine`angularLimitSpring`, if the value here is set to zero, the limit cannot be exceeded; a value other than zero will make the limit flexible.

##### Denied Damper

♪ Of which the resistance ♪`Damper`Reversed motion blocker in LayaAir engine`angularDamp`, set to values greater than zero to allow restraint to inhibit oscillation (other than constant oscillation).

#### 3.3.11 Corner movement restrictions (minAngularLimit, maxAngularLimit, angularBounce)

In Unity, the limit on angular rotation is the lower limit of the X-axis rotation`Low Angular X Limit`Upper limit of X rotation`Hight Angular X Limit`Limitations on Y rotation`Angular Y Limit`Limitations on Z rotation`Angular Z Limit`. The LayaAir export plugin only supports the restriction`Limit`And the resilience.`Boundciness`Settings.

##### Restricted Limit

Of which`Limit`is the limit to the rotation angle. Set the lower limit to the rotation angle of the object. In the LayaAir engine, the minimum limit to the rotation angle is set separately.`minAngularLimit`Max. and rotation angle limit`maxAngularLimit`. Both values are 3D vectors.

Lower limit for rotation of X corresponding to X-axis with minimum value limit`Low Angular X Limit`Value, Y corresponds to Y rotation limit`Angular Y Limit`Value minus, Z corresponds to Z rotation limit`Angular Z Limit`value is negative.

Maximum rotation limit X corresponding to the X rotation cap`Hight Angular X Limit`Value, Y corresponds to Y rotation limit`Angular Y Limit`Value, Z corresponds to Z rotation limit`Angular Z Limit`value.

##### BOUNDCINETH

The strength of the rebound. `Bounciness` is the rectangular rectangular rectangular rectangular rectangular to the object when the object rotates to a restricted angle.`angularBounce`。

## IV. Physic rays

### 4.1 What's a physical ray

The ray is defined as a straight line that has only one endpoint indefinitely extended. The mathematical object of the LayaAir engine`Laya.Ray()`It's a ray of starting point and direction.

In the LayaAir engine, the rays are often used for basic collision detection, so they have the emission characteristics of the rays, but the rays used for collision detection function are called physical rays.

> It is important to note that rays can be used for physical ray detection, but physical rays are not equivalent to rays.

### 4.2 Create rays

The LayaAir engine provides the class for creating 3D space rays.`Laya.Ray()`And the way that this ray is generated from the screen space point through the camera.`viewportPointToRay()`。

Example code as follows:

```typescript
/*
……省略若干代码
*/
//Create a screenpoint
let point = new Laya.Vector2();
//Create a ray, Laya.Ray.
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

### 4.3 Use of physical rays

In LayaAir 3D, the use of a physical simulator type is achieved.`PhysicsSimulation`。

There are four methods of detection of the first impact object by the ray.`raycast` and `raycastFromTo`And the way the rays detect all impactors.`raycastAll`and`raycastAllFromTo`。

The detection of one and all the differences is easier to understand, namely, the immediate end of the first after-ray encounter and the fact that the rays can penetrate all collision objects, which remain.

![](/zh/3.0/ide/physicseditor-physics3d-4-1.png)

(Figure 15-1)

Why is there a difference between the same functional name and the same one with and without the Fromto?

Unlike the rays of mathematical objects, the physical rays used to detect collisions have a length, or the end position of the world space needs to be set.

FromTo is used as a parameter for two points (the starting and ending points of the ray).

Instead, without FromTo, direct use of the created rays, without the need to set the end position of the ray, but with the length, if we do not set the length, use the default length`2147483647`。

If the ray tests are not carried out without Fromto, we can follow the example of the last section which created the rays, a few additions, with the following codes:

```typescript
/*
……省略若干代码
*/
//Create a screenpoint
let point = new Laya.Vector2();
//Create a ray, Laya.Ray.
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

Examples of the use of ray detection with Fromto are given below:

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
((this.out.collider.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 0.0, 0.0, 1.0);
/*
……省略若干代码
*/
```

### 4.4 Use of heterophysical rays

The conventional physical rays are a single ray for collision detection, and functions similar to those of the physical ray detection are provided in the LayaAir engine, but instead of the physical ray, which is equivalent to the ore-ray detection function, is used in the self-defined collision shape test.

Like normal ray tests, the alien rays are the first and all two methods of detection.`shapeCast`and`shapeCastAll`。

![15](/zh/3.0/ide/physicseditor-physics3d-4-2.png) 

(figure 15-2)

An example of a spherical ray is used for collision detection, as shown in figure 15-2 below:

```typescript
//Create a ball collator
var sphereCollider:Laya.SphereColliderShape = new Laya.SphereColliderShape(0.5);

//By buttonsthis.castAll state switch is the first test for all or for the first test
if (this.castAll) {
    //A spherical collider is used to detect shapes and detect all collisions.
    this.scene.physicsSimulation.shapeCastAll(sphereCollider, this.from, this.to, this.outs);
    for (let i = 0; i < this.outs.length; i++){
        ((this.outs[i].collider.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 0.0, 0.0, 1.0);
} else {
    //A spherical collider is used to detect shapes and detect the first collision object.
    if (this.scene.physicsSimulation.shapeCast(sphereCollider, this.from, this.to, this.out))
        ((this.out.collider.owner as Laya.MeshSprite3D).meshRenderer.sharedMaterial as Laya.BlinnPhongMaterial).albedoColor = new Laya.Vector4(1.0, 0.0, 0.0, 1.0);
}
```

### 4.5 Set the ray impact group

Both ordinary and alien rays can be set up for collision groups, as well as for the identification of groups where the rays can collide.

How to set the collision group value collisonGroup and how to specify the colliding group value cancanCollideWith, as described earlier,

We bring values into the radiation detection corresponding methods to achieve selective collisions of the rays.

> The parameters used in the radiometric survey to specify the collision detection team are the camCollideWith, as described above.



## V. Use of Cannon.js physical engines

The previous chapter has been describing the physical engine API based on the Bullet physical engine. Bullet is powerful, but some developers have low physical accuracy requirements, and the use of physical functions is more fundamental, with only the size of the physical engine bank (cannon physical engine reservoir less than 200 k).

### 5.1 How to switch to Cannon.js physical engine library

If you want to use`Cannon.js`The physical engine bank. We're going to introduce the physical engine library.`cannon.js`And the physical API library where LayaAir's engine is sealed.`laya.cannonPhysics.js`。

Developers who create projects using LayaAirIDE can directly open the project set-up library settings through F9 in IDE, such as by ticking figure 16.

![img](/zh/2.x/layaair-ts/3d-physics3d-beginner-16-f696f46b.png) 
(figure 16)

> If it is not intended to use the Bullet physical engine, the Physics3D-related physical library does not need to be ticked.

Yes, sir.`cannon.js`and`laya.cannonPhysics.js`The engine pool will allow direct access to API of the Cannon.js physical engine.

In the design of the physical API for LayaAir's envelope, it is basically consistent with the Bullet engine, except for the addition of the Cannon logo, such as the 3D rigidity, before the name is named.`Rigidbody3D`It became when the Cannon physical engine was used.`CannonRigidbody3D`。

After all, there are differences between the Cannon.js physical engine and the Bullet physical engine itself, as well as the positioning of the basic physical function of Cannon.js, where there are many APIs in Bullet, which are not in Cannon.

### 5.2 API available in Cannon.js Physics Engine

The physical engine Cannon.js is used in the same way as Butllet, except for class names, which are listed in this subsection for the developers' information.

#### 5.2.1 Collider

| Name                  | Annotations                                                         |
| --------------------- | ------------------------------------------------------------ |
| CannonPhysicsCollider | Physical collider, also known as static collator.                                   |
| CannonRigidbody3D     | A rigid collider, defaulted as a kinetic collator, or a motor collator. |

#### 5.2.2 Commonly used rigid physical properties

| Name            | Annotations                                                       |
| --------------- | ---------------------------------------------------------- |
| angularVelocity | Angular Speed                                                     |
| angularDamping  | ♪ The horns are against the horns ♪                                                     |
| linearVelocity  | Line Speed                                                     |
| linearDamping   | Linear blockage.                                                   |
| mass            | Quality                                                       |
| isSleeping      | Whether or not to be dormant                                           |
| friction        | Friction, attribute inherited from Cannon Physics Component Class CannonPhysicsCompont |
| restitution     | Activation. This attribute inherits Cannon PhysicsCompont   |

#### 5.2.3 Collider shape

| Name                        | Annotations         |
| --------------------------- | ------------ |
| CannonBoxColliderShape      | Box Collision Shapes |
| CannonSphereColliderShape   | spherical Collision Shape |
| CannonCompoundColliderShape | A composite collision shape |

#### 5.2.4 Common collator properties

| Name           | Annotations                                                         |
| -------------- | ------------------------------------------------------------ |
| isTrigger      | Whether or not to be a trigger, the attribute is inherited from Cannon PhysicsTrigerComponent |
| collisionGroup | Collision group to which the attribute is inherited from Cannon PhysicsCompont |
| canCollideWith | Collible collision group, based on biting, inherited from Cannon PhysicsComponent |

#### 5.2.5 Ray detection

The ray detection is based on the Cannon Physical Simulator class`CannonPhysicsSimulation`

| Name             | Annotations                                                     |
| ---------------- | -------------------------------------------------------- |
| raycastFromTo    | Ray detection**First**Collision object, you have to set the place where the ray begins and ends.     |
| raycastAllFromTo | Ray detection**All**The object that collide, the place where the ray begins and ends.     |
| rayCast          | Ray detection**First**Collision objects, using existing rays to set the length of the rays |
| rayCastAll       | Ray detection**All**A collision object, using an already existing ray, can set the length of the ray |

#### 5.2.6 Collision life cycle

The 3D physical collision life cycle of the LayaAir engine applies to the Cannon.js engine and the Bullet engine, as can be seen from the previous collision life cycle approach.



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![pay](/zh/2.x/wechatpay-e161a9be.jpg)
