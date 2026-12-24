---
title: "Multiple Collider Shapes"
description: "LayaAir 2.x tutorial on Multiple Collider Shapes."
slug: "layaair-as3/3d/physics3d/collidershape"
draft: true
---

##### *version :2.1.1   Update:2019-7-19*

`ColliderShape`Collider shape is the property of rigid body and collider. It is the shape box of the model for physical operation and collision in the 3D world. ColliderShape is the parent of all collision boxes. ([API Address](/docs/en/2.x/api/ColliderShape.html))

![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-1-a488cb77.png)<br> (Figure 1)

Now let's look at all the collider shapes currently supported in LayaAir3D.

#### (1) Box Collider Shape

The box is a basic square collision prototype. The box can be adjusted into cuboids of different sizes, which can be used to make the collision individuals with square walls, doors, etc., and can also replace the shells of vehicles and other means of transportation to calculate the collision. If it's only for boxes or boxes, it's perfect.

![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-2-28d6c068.png)<br> (Figure 2)


```typescript

//Randomly Generate Coordinates
var sX:int = Math.random() * 0.75 + 0.25;
var sY:int = Math.random() * 0.75 + 0.25;
var sZ:int = Math.random() * 0.75 + 0.25;
//Create Box MeshSprite3D
var box:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createBox(sX, sY, sZ))) as MeshSprite3D;
//Create a rigid collator
var rigidBody:Rigidbody3D = box.addComponent(Rigidbody3D);
//Create a box shape collator
var boxShape:BoxColliderShape = new BoxColliderShape(sX, sY, sZ);
//Set the collision shape of the box
rigidBody.colliderShape = boxShape; 
//Set the mass of the rigid body
rigidBody.mass = 10;
```


#### (2) Sphere Collider Shape ball

A sphere is a circular collision box with a basic spherical shape. The sphere can be adjusted by setting the radius. It is often used for collision detection of spherical objects.

! [] (IMG / 3. PNG) < br > (Figure 3)


```typescript

//Randomly Generate Radius Size
var radius:Number = Math.random() * 0.2 + 0.2;
//Create Ball MeshSprite3D
var sphere:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createSphere(radius))) as MeshSprite3D;
//Add a rigid collator
var rigidBody:Rigidbody3D = sphere.addComponent(Rigidbody3D);
//Create a ball collator
var sphereShape:SphereColliderShape = new SphereColliderShape(radius);
//Set the shape of the rigid collator
rigidBody.colliderShape = sphereShape;
//Set the mass of the rigid body
rigidBody.mass = 10;
```


#### (3) Capsule Collider Shape Capsules

The capsule body consists of a cylinder connecting two hemispheres. Usually used in role controllers or other combinations to form irregular shapes.

Players can adjust the radius and height of the capsule by themselves.

! [] (IMG / 4. JPG) < br > (Figure 4)

![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-5-86e9b466.png)<br> (Fig. 5)


```typescript

var raidius:int = Math.random() * 0.2 + 0.2;
var height:int = Math.random() * 0.5 + 0.8;
//Create capsule MeshSprite3D
var capsule:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createCapsule(raidius, height))) as MeshSprite3D;
//Create a rigid collator
var rigidBody:Rigidbody3D = capsule.addComponent(Rigidbody3D);
//Create a ball collator
var sphereShape:CapsuleColliderShape = new CapsuleColliderShape(raidius, height);
//Set the shape of the rigid collator
rigidBody.colliderShape = sphereShape;
//Set the mass of the rigid collator
rigidBody.mass = 10;
```


#### (4) cylindercollidershape cylinder

Cylinders are often used for collision of cylindrical objects such as columns in scenes. The radius and height of the cylinder can be set to adjust the collision body.

![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-6-23bca6ed.png)<br> (fig. 6)


```typescript

var raidius:int = Math.random() * 0.2 + 0.2;
var height:int = Math.random() * 0.5 + 0.8;
//Create a cone MeshSprite 3D
var cylinder:MeshSprite3D = new MeshSprite3D(PrimitiveMesh.createCylinder(raidius, height));
scene.addChild(cylinder);
//Create a rigid collator
var rigidBody:Rigidbody3D = cylinder.addComponent(Rigidbody3D);
//Create a ball collator
var cylinderShape:CylinderColliderShape = new CylinderColliderShape(raidius, height);
//Set the shape of the rigid collator
rigidBody.colliderShape = cylinderShape;
//Set the mass of the rigid collator
rigidBody.mass = 10;
```


#### (5) Cone Collider Shape Cone

The cone can adjust the collision body by setting the height and radius of the cone.

![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-7-947bdf21.png)<br> (fig. 7)


```typescript

var raidius:int = Math.random() * 0.2 + 0.2;
var height:int = Math.random() * 0.5 + 0.8;
//Create a cone MeshSprite 3D
var cone:MeshSprite3D = new MeshSprite3D(PrimitiveMesh.createCone(raidius, height));
scene.addChild(cone);
//Set Material
cone.meshRenderer.material = mat4;
//Set Location
cone.transform.position = new Vector3(Math.random() * 4 - 2, 10, Math.random() * 4 - 2);
var rigidBody:Rigidbody3D = cone.addComponent(Rigidbody3D);
//Create a ball collator
var coneShape:ConeColliderShape = new ConeColliderShape(raidius, height);
//Set the shape of the rigid collator
rigidBody.colliderShape = coneShape;
//Set the mass of the rigid collator
rigidBody.mass = 10;	
```


> ** We generally refer to the five collider shapes in front of us as prototypes. In the example ([Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_BaseCollider)) You can see the effect.******

![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-8-dc943a94.png)<br> (fig. 8)

#### (6) Mesh Collider Shape mesh

A grid is constructed from a grid resource. For collision detection on complex mesh model, it is more accurate than using prototype collider. The biggest difference between the mesh type and the previous prototype is that you can customize the mesh to specify the collision range, which makes the mesh type more flexible. In fact, the front prototype can also be said to be a special mesh type, which is some of the basic collision shapes built into LayaAir3D.

![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-9-26e54c23.png)<br> (fig. 9)
****
**Convx attribute: 2.0.1 BATE does not support this attribute for the time being and will be supported in future versions. * *

The following code is derived from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_MeshCollider)In the example, two lizards are used as static colliders to display the effect of random falling rigid bodies.


```typescript

var lizard:MeshSprite3D = scene.addChild(new MeshSprite3D(mesh)) as MeshSprite3D;
//Add a physical collator component to the object
var lizardCollider:PhysicsCollider = lizard.addComponent(PhysicsCollider);
//Example a grid crash box
var meshShape:MeshColliderShape = new MeshColliderShape();
//Set the grid of the grid crash box
meshShape.mesh = mesh;
//Set Collision Box to Grid Type
lizardCollider.colliderShape = meshShape;
//Set friction
lizardCollider.friction = 2;
//Set the force.
lizardCollider.restitution = 0.3;
```


![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-10-05629785.png)<br> (Fig. 10)

#### (7) Compound Collider Shape Composite

The composite type is a collider shape composed of several prototypes. When you use a complex set of grids on the collider and don't use grid colliders, composite is a good choice. To create a composite collider, you just need to create sub-objects for your composite Collider object, and then add prototype colliders for each sub-object. This allows you to simply move, rotate, or scale each sub-collider independently.

The following code is from the official example（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Physics3D&name=PhysicsWorld_CompoundCollider)The code uses five BoxCollider Shapes to form a table.


```typescript

Mesh.load("res/threeDimen/Physics/table.lm", Handler.create(this, function(mesh:Mesh):void {
    //...and drop the middle.
    //Read Exported Table Model
    var table:MeshSprite3D = scene.addChild(new MeshSprite3D(mesh)) as MeshSprite3D;
	//Sterilize tables and set rigid properties
    var rigidBody:Rigidbody3D = table.addComponent(Rigidbody3D) as Rigidbody3D;
    rigidBody.mass = 10;
    rigidBody.friction = 1;
	//Example a combination collider shape
    var compoundShape:CompoundColliderShape = new CompoundColliderShape();
	//Group a table.
    
  	var boxShape:BoxColliderShape = new BoxColliderShape(0.5, 0.4, 0.045);
    //Get Local Offset
    var localOffset:Vector3 = boxShape.localOffset;
    //Modify Offset
    localOffset.setValue(0, 0, 0.125);
    boxShape.localOffset = localOffset;
    //Add the collator shape to the combined collator shape
    compoundShape.addChildShape(boxShape);

    var boxShape1:BoxColliderShape = new BoxColliderShape(0.1, 0.1, 0.3);
    boxShape1.localOffset = new Vector3(-0.2, -0.148, -0.048);
    compoundShape.addChildShape(boxShape1);

    var boxShape2:BoxColliderShape = new BoxColliderShape(0.1, 0.1, 0.3);
    var localOffset2:Vector3 = boxShape2.localOffset;
    localOffset2.setValue(0.2, -0.148, -0.048);
    boxShape2.localOffset = localOffset2;
    compoundShape.addChildShape(boxShape2);

    var boxShape3:BoxColliderShape = new BoxColliderShape(0.1, 0.1, 0.3);
    var localOffset3:Vector3 = boxShape3.localOffset;
    localOffset3.setValue(-0.2, 0.153, -0.048);
    boxShape3.localOffset = localOffset3;
    compoundShape.addChildShape(boxShape3);

    var boxShape4:BoxColliderShape = new BoxColliderShape(0.1, 0.1, 0.3);
    var localOffset4:Vector3 = boxShape4.localOffset;
    localOffset4.setValue(0.2, 0.153, -0.048);
    boxShape4.localOffset = localOffset3;
    compoundShape.addChildShape(boxShape4);

    rigidBody.colliderShape = compoundShape;

}));

```


![](/zh/2.x/layaair-ts/3d-physics3d-collidershape-11-cc737525.png)<br> (Fig. 11)
