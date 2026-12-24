---
title: "The constraints of physical systems"
description: "LayaAir 2.x tutorial on The constraints of physical systems."
slug: "layaair-as3/3d/physics3d/constraint"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-2*

The binding component connects one rigid body to a fixed point in another rigid body or space. The force of the restraint moves the rigid body, and the limits of the constraint limit the movement. The constraint gives the following degree of freedom to the rigid body:

![](/zh/2.x/layaair-ts/3d-physics3d-configurablejoint-degreesoffreedom-f9944e0a.png)







| Constraint                      | Functions                                       |
| ----------------------- | ---------------------------------------- |
| Character Constraint    | Ball and block joints, such as the hips or shoulders. The movement of all linear freedom of movement in the solids of the three angles will not be restricted. The rigids attached to the role joints rotate around each axis and based on a certain point. (Unrealized) |
| Configurable Constraint | Simulates any bone joints, such as those in a doll. You can configure this joint to force the rigid to move at random freedom or limit its movement. |
| Fixed Constraint        | Restricts the movement of a rigid body with the attached rigid body. This is useful when you need a rigid body that can easily be separated from each other, or when you want to connect to the movement of the two rigids without having to set the sub-parental node in the Transform hierarchy. |
| Hinge Constraint        | Attaching a rigid body to another rigid or a point in space that rotates around a particular axis of the point. This is used to simulate doors and finger joints. (Not achieved yet) |
| Spring Constraint       | The springs are used to connect the two rigids and allow for a change in distance between them, as if they were connected by springs. (Unrealized) |

There are other options for restraints, which you can enable for specific effects. For example, you can set the constraint to be separated when the force on the rigid exceeds a specific threshold. Some restrictions allow for driving between the connected rigids to move automatically.

In Unity, the restraints are known as joints.



**LayaAir constraints and their main function**

The LayaAir restraint consists of the FixedConstraint (fixed) and ConfutureConstraint (configurable) which are the basic sub-consort of ConstrainingComponent, which achieves the basic common binding functions and functions, as follows:

- Sets the current constraint available or not

```typescript
set enabled(value: Boolean)
```

- Set the first rigid for binding connection

```typescript
set ownBody(value:Rigidbody3D)
```

- Set the second rigid for binding connection

```typescript
set connectedBody(value:Rigidbody3D)
```

- Set maximum tolerance, and when the strength of the body exceeds that threshold, the constraint will be broken and rendered ineffective.

```typescript
set breakForce(value:Number)
```

- Sets the maximum tolerance to the limit when the hard weight is greater than that threshold, the constraint will be broken and disabled.

```typescript
set breakTorque(value:Number)
```

- Sets the anchor of the constraint, defines the point of the centre of the constraint, and all physics-based simulations use this as the centre of calculation.

```typescript
set anchor(value:Vector3)
```

- Set the connection anchor in the constraint

```
set connectAnchor(value:Vector3)
```

- Set the number of bound calculation turns, the higher the number, the more accurate (default 80)

```
setOverrideNumSolverIterations(overideNumIterations:Number)
```

- You can get a hardened object as a binding connected Body-by-body.

```
rigid.constaintRigidbodyA;
```

- You can get a connected body from a hardened object as a binding local body.

```
rigid.constaintRigidbodyB;
```
