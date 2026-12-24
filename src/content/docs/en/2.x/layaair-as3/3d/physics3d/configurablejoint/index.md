---
title: "ConfigurableConstraint of Physics"
description: "LayaAir 2.x tutorial on ConfigurableConstraint of Physics."
slug: "layaair-as3/3d/physics3d/configurablejoint"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-2*

All functions with other types of constraints can be configured and better control of role movements. 
They are particularly useful when you want to customise the movement of dolls and impose certain positions on their roles. They can also be used to modify the highly professional constraints that you design for yourself.



**Presentation by ConfuguableConstraint**

Configureable restraints give users the ability to configure the six degrees of freedom that bind them. These six levels of freedom include three linear axes of motion, i.e., the smooth movement, and three angles around the axis. Each degree of freedom can be configured as locks, limitations, and freedom. They can also be configured as whether or not they can break limits, whether or not they are refracturing in the maximum or minimum of the limits. Users have a stronger self-defined capacity to bind themselves.

**Introduction to ConfigurableConsline Related Properties and Functions**

| Properties                                       | Unity Properties                      | Meaning                                       |
| ---------------------------------------- | ------------------------------ | ---------------------------------------- |
| setAxis(axis:Vector3,secondaryAxis:Vector3) | Axis and Secondary Axis            | Sets the local axis axis for the object to rotate naturally                           |
| XMotion                                  | XMotion                        | Set the mode of motion on the x-axis                            |
| YMotion                                  | YMotion                        | Sets the mode of movement on the y-axis linear axis                            |
| ZMotion                                  | ZMotion                        | Sets the mode of movement on the z-axis                            |
| angularXMotion                           | Angular X Motion               | Set the mode for rotation around the x-axis                             |
| angularYMotion                           | Angular Y Motion               | Set the mode around the y-axis                             |
| angularZMotion                           | Angular Z Motion               | Set the pattern around the z-axis                             |
| linearLimitSpring                        | Linear Limit  Spring           | Sets the spring strength on the linear axis, and the three linear axes in Unity are uniform values, and Laya can set them separately. Any non-0 values of strength applied to move objects back to the limit (Limit) will soften the boundary implicitly. |
| linearDamp                               | Linear Limit  Damper           | The drag factor, the reduction of spring power, is proportional to the speed of binding motion. A value greater than zero can "constrict" binding oscillations, otherwise the oscillations continue indefinitely. |
| #MaxLinearLimit and MinLinearLimit           | Linear Limit  Limit            | Sets a limit for the linear movement of the constraint (i.e., the movement along distance rather than rotation), which is specified as the distance from the original point of the constraint. The minimum value in Unity is reversed by the maximum value. Laya can set different values separately. |
| linearBounce                             | Linear Limit  Bounciness       | Sets the backlash to the object to push it back when it reaches the limit distance.    |
| Not achieved                                      | Linear Limit  Contact Distance |                                          |
| angularLimitSpring                       | Angular X Y Z Limit Spring     | When the object exceeds the limit angle of the constraint, the spring torque is applied to allow the object to rotate backwards.            |
| angularDamp                              | Angular X  Y Z Limit Damper    | The drag factor, the reduction of the spring torque, is proportional to the speed of binding rotation. A value greater than zero can "constraint" the constraint, otherwise the oscillation will continue indefinitely. |
| minAngularLimit/ maxAngularLimit         | Low/High Angular X Y Z Limit   | The lower/ceiling limit of the rotation around the x y z axis is specified as the angle of the original rotation with the constraint.         |
| angularBounce                            | Angular X Bounciness           | Sets the backstretch to the object when the object rotates to its limit angle.               |
| Not achieved                                      | Low Angular X Contact Distance |                                          |
|                                          |                                |                                          |

Additional information:

1. In setting Angular ' s three degrees of freedom, Unity is fragmented and requires the developers to find a good match, and Laya is set up through the angular Limit Spring, angularDamp, amin Angular Limit, max Angular Limit and angular Bounce properties.

The joint-driven mode in Unity is not fully realized in the current version (2.7.0 Beta) and will be realized in subsequent versions.



**Use ConfigurableConstraint in LayaAir**

- 1. Creates two rigids, creates constraints, binds two rigids for restraint

```typescript
var boxA:MeshSprite3D = this.addRigidBodySphere(new Vector3(7, 3, 0),1);
var boxARigid:Rigidbody3D = boxA.getComponent(Rigidbody3D);
boxARigid.overrideGravity = true;
boxARigid.isKinematic = true;

var boxB:MeshSprite3D = this.addRigidBodyBox(new Vector3(10, 0, 0),1);
(boxB.meshRenderer.material as BlinnPhongMaterial).albedoColor = new Vector4(1, 0, 0, 1);
var boxBRigid:Rigidbody3D = boxB.getComponent(Rigidbody3D);
//Create Constraint
var configurableConstraint:ConfigurableJoint = boxA.addComponent(ConfigurableConstraint); 
//Set two connectors for constraint
configurableConstraint.setConnectRigidBody(boxARigid,boxBRigid);
```

- 2. Set anchor anchor and connection anchor

```typescript
//Set anchoranchor
configurableConstraint.anchor = new Vector3(0, -3, 0);
//Set up connection anchor
configurableConstraint.connectAnchor = new Vector3(0,0,0);
```

Description of anchor and connection anchor:

The six degrees of freedom are locked, restricted and free are calculated on the basis of two anchor points. The anchor anchor is the first rigidity of the setConnectRigid Body, and the connection anchor connectAchor is the second rigidity of the setConnectRigid Body. Both anchor points are calculated on the basis of the coordinates of the new body (the anchor coordinates of the anchor are the physical local space).

boxarigid is (0, 0, 0), anchor is (0, 0, 0), and the anchor world coordinate is (0, 0, 0)

BoxBRigid is located at 5, 0, 0, and ConnectAnchor at 0, 0, 0, and the world coordinates of ConnectAnchor are 5, 0, 0.

Only in the case of linear movement of x axes:

If the mode locks (locked), the world coordinates of anchor are required to equal the world coordinates of ConnectAnchor, i.e., the two points need to be merged. If the world coordinates of anchor are 0, 0, 0, and the world coordinates of ConnectAnchor are 5, 0, 0, and the two anchor points do not overlap, the physical engine will drive the movement of the rigids to combine the two anchors. That is, the boxarigid is moved flat (5, 0, 0) or the boxBrigid is moved flatly (5, 0, 0). If the anchor is (0, 0), the world coordinates of the connectAchor are just reconnected, the two anchors are kept intact (on x-axis, linear).

If the mode is Limited, the maxLinearLimit set x-axis 2 and the miniLinearLimit set x-axis 2 then the x values of the world coordinates of the two anchor points may not be matched and the distance between the two is allowed within [-2,2].

If the model is Free, then the two anchors are allowed to do no overlap, and the limitation on the x axis is the freedom set.

- 3. Set a limit for the linear motion of restraint (i.e., the movement along distance rather than rotation) with maximum and minimum values

```typescript
configurableConstraint.minLinearLimit = new Vector3(-3,0,0);
configurableConstraint.maxLinearLimit = new Vector3(3,0,0);
```

- 4. Set up six degrees of freedom (with Locked, Limited, Free)

   configurableConstraint.XMotion = ConfigurableConstraint.CONFIG_MOTION_TYPE_LIMITED;
   	configurableConstraint.YMotion = ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
   	configurableConstraint.ZMotion = ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
   	configurableConstraint.angularXMotion= ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
   	configurableConstraint.angularYMotion= ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
   	configurableConstraint.angularZMotion= ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
- 5. Set spring strength and resistance factors on linear axes

```typescript
configurableConstraint.linearLimitSpring = new Vector3(100,0,0);
configurableConstraint.linearDamp = new Vector3(0,0,0);
```

- 6. Set up a rebound force

```typescript
configurableConstraint.linearBounce = new Vector3(0.5, 0, 0);
```



**Example of LayaAir:**

```typescript
bounceTest(): void {
    var boxA:MeshSprite3D = this.addRigidBodySphere(new Vector3(7, 3, 3),1);
    var boxARigid:Rigidbody3D = boxA.getComponent(Rigidbody3D);

    var boxB:MeshSprite3D = this.addRigidBodyBox(new Vector3(7, 0, 3),1);
    (boxB.meshRenderer.material as BlinnPhongMaterial).albedoColor = new Vector4(1, 0, 0, 1);
    var boxBRigid:Rigidbody3D = boxB.getComponent(Rigidbody3D);

    var configurableConstraint:ConfigurableJoint = boxA.addComponent(ConfigurableConstraint); 
    configurableConstraint.setConnectRigidBody(boxARigid,boxBRigid);
    configurableConstraint.anchor = new Vector3(0, -3, 0);
    configurableConstraint.connectAnchor = new Vector3(0,0,0);

    configurableConstraint.minLinearLimit = new Vector3(-2,0,0);
    configurableConstraint.maxLinearLimit = new Vector3(2,0,0);
    configurableConstraint.XMotion = ConfigurableConstraint.CONFIG_MOTION_TYPE_LIMITED;
    configurableConstraint.YMotion = ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
    configurableConstraint.ZMotion = ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
    configurableConstraint.angularXMotion= ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
    configurableConstraint.angularYMotion= ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;
    configurableConstraint.angularZMotion= ConfigurableConstraint.CONFIG_MOTION_TYPE_LOCKED;

    configurableConstraint.linearBounce = new Vector3(0.5, 0, 0);
    boxBRigid.applyImpulse(new Vector3(100, 0, 0));

}
```

Example:

		1. Two rigids were created in locations (7, 3, 3), (7, 0, 3)

		2. Create a Configurable Constraint bind with two rigids.

3. Sets anchor and connectAnchor anchors, which, by calculation, will result in the two anchor points that overlap in the world coordinates.

		4. Set limits for the linear motion of the constraint, with a maximum value of 2 in the x direction and a minimum value of 2;

5. The mode of movement on the x-axis is LIMITED, and other freedoms are LOCKED, so that the physical engine does not force the movement of the solids at the six degrees of freedom, since the two anchor points have been merged.

		6. Set the spring strength on the x linear axis at 0.5.

		7. Give a charge to the rigid body

The ultimate effect is that rigid B will move along the x-axis, and, with linearBounce set up, it will be bounced back (like hitting a flexible wall) and back and forth, as the default friction coefficients will slow down.

Example effects demonstration:

![](/zh/2.x/layaair-ts/3d-physics3d-configurablejoint-demo-37c19b9c.jpg)
