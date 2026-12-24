---
title: "SixedConstraint of the Physics System"
description: "LayaAir 2.x tutorial on SixedConstraint of the Physics System."
slug: "layaair-as3/3d/physics3d/fixedconstraint"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-2*

This is somewhat like a sub-patrilineal relationship, but it is achieved by physical rather than transfiguring structures. Fixed restraints are well suited to the objects that you want to be able to easily separate, or to the movement that connects two objects without sub-patrilineal relationships at Transform levels.



**Use of FixedConstraint in LayaAir**

- 1. Create two rigids

```typescript
        //Create Box MeshSprite3D
		var box: MeshSprite3D = this.scene.addChild(new 	      MeshSprite3D(PrimitiveMesh.createBox(1, 1, 1))) as MeshSprite3D;
		//Set Material
		var transform: Transform3D = box.transform;
		var pos: Vector3 = transform.position;
		pos.setValue(0, 5, 0);
		transform.position = pos;

		//Create a rigid collator
		var rigidBody: Rigidbody3D = box.addComponent(Rigidbody3D);
		//Create a box shape collator
		var boxShape: BoxColliderShape = new BoxColliderShape(1, 1, 1);
		//Set the collision shape of the box
		rigidBody.colliderShape = boxShape;
		
		//Set the mass of the rigid body
		rigidBody.mass = 10;
		rigidBody.isKinematic = true;

		//Create Box MeshSprite3D
		var box2: MeshSprite3D = this.scene.addChild(new MeshSprite3D(PrimitiveMesh.createBox(1, 1, 1))) as MeshSprite3D;
		//Set Material
		var transform2: Transform3D = box2.transform;
		var pos2: Vector3 = transform2.position;
		pos2.setValue(0, 3, 0);
		transform2.position = pos2;
		//Create a rigid collator
		var rigidBody2: Rigidbody3D = box2.addComponent(Rigidbody3D);
		//Create a box shape collator
		var boxShape2: BoxColliderShape = new BoxColliderShape(1, 1, 1);
		//Set the collision shape of the box
		rigidBody2.colliderShape = boxShape2;
		//Set the mass of the rigid body
		rigidBody2.mass = 10;
```

- 2. Created FixedConstraining

```typescript
//Add a FixedConstraint to the rigid body as a component
var fixedConstraint:FixedConstraint = box.addComponent(FixedConstraint);
//Set a bound anchor
fixedConstraint.anchor = new Vector3(0,0,0);
//Set bound connection anchor
fixedConstraint.connectAnchor = new Vector3(0,2,0);
box.addComponent(FixedEventTest);
//Connect two rigids with constraint
fixedConstraint.setConnectRigidBody(rigidBody,rigidBody2);
```

- 3. Break Force

```typescript
override public function onStart()
{
  this.fixedConstraint = this.owner.getComponent(FixedConstraint);
  //Set a threshold for breaking the constraint
  this.fixedConstraint.breakForce = 1000;
}

override public function onUpdate()
{
  if(this.fixedConstraint)
  {
    var mass = this.fixedConstraint.connectedBody.mass;
    this.fixedConstraint.connectedBody.mass = mass+1;
    //Output the current constraints
	console.log(this.fixedConstraint.currentForce);
	//Output the current constraint to the right.
	console.log(this.fixedConstraint.currentTorque);
  }	

}

override public function onJointBreak()
{
  console.log("break");
}
```

- 4. Demonstration of the effects of the example

At the beginning, both box and box2 possessed the Rigidbody 3D component, the box rigidity attribute is Kinematic to tue, creating a sixedConstraint, the box rigidity as the first concrete for binding connection, the box2 rigidity as the second rigid for binding connection, and the anchor for binding anchors and bindings (the anchors and the connection anchors will be described in ConfuturableJoint), and at the time of non-constrainting, the box rigidity attribute is Kinematic to tuue. So it won't be affected by gravity, so the box2x attribute is the false. But then the box2 is the first of the binding connectors, so the box2 is limited and static. (It can be understood that the box and box2 are bound in the direction of y, so the distance between the two is not so wide that the box2 is still)

![](/zh/2.x/layaair-ts/3d-physics3d-configurablejoint-fixdemo-f49b8fd0.jpg)



With the addition of the script, the binding break Force is 1000, the mass of the box2 body is constantly increasing in the unUptate, the gravity of the box2 body is increasing, and when the bound breakforce threshold is reached, the box2 body is free-falling. As shown below:

![](/zh/2.x/layaair-ts/3d-physics3d-configurablejoint-fixconstraint2-cb2aebc5.jpg)



- 5. Use of FixedConstraining in Unity

  (1) Two cubes were added to the scene: Cube_Up and Cube._Down

  ![](/zh/2.x/layaair-ts/3d-physics3d-configurablejoint-fixconstraint-5b9f8f10.jpg)

  (2) Cube, respectively_Up and Cube._Down Adds a rigid component

  (3) For Cube_Down adds a sixed Joint component and sets Conneced Body as Cube_Up at the hard side.

  ![](/zh/2.x/layaair-ts/3d-physics3d-configurablejoint-fixunity2-19d1ea22.jpg)

  (4) Use the Raina Unity plugin preview.

  The effects are shown in the figure:

  ![](/zh/2.x/layaair-ts/3d-physics3d-configurablejoint-fixunity3-456fdb7d.jpg)
