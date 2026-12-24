---
title: "Laya Air3D physical system mouse pick (ray pick)"
description: "LayaAir 1.x documentation for Laya Air3D physical system mouse pick (ray pick)."
slug: "layaair-as3/3d/physical-systems/mouse-pick"
draft: true
---

### 1, Collider Collider, Layer

　　After the engine version 1.7.1, we optimized the mouse pick function. Before introducing it, you have to know two points of knowledge: Collider, the concept of layers.

#### 1.1 Collider

　　Three types of collider are currently supported by Layaair3D, which is: **SphereCollider**，**Box Collider BoxCollider**，**Grid Collider MeshCollider**From**Accuracy of impact detection**and**Expendable performance**SphereCollider-BoxCollider-MeshCollider from low to high; suitable collator can be selected based on the need to develop in the game.

#### 1.2 Layer concept

　　There are 32 floors in the scene, and you can choose to throw the elves in any layer.**You can control what you're going to do, not what you're going to do.**。

```java
   /**
    * A light that could collide with all the colliders was dropped in the scene to obtain the first collator to collide.
    * @param ray ray
    * @paramoutHitInfo Collision information on the first collisioner that crashed with the ray
    * @paramface ray length by default
    * @param player selects the collator in the formation, the other collator ignores
    */

Physics.rayCast(ray:Ray, outHitInfo:RaycastHit, distance:Number = Number.MAX_VALUE, layer:int = 0)

  /**
   * A light that can collide with all impactors is dropped in the scene to capture all collisions.
   * @param ray ray
   * @paramoutHitAllInfo Collision information on all collisionors that collided with the ray
   * @paramface ray length by default
   * @param player selects the collator in the formation, the other collator ignores
   */
  
Physics.rayCastAll(ray:Ray, outHitAllInfo:Vector.<RaycastHit>, distance:Number = Number.MAX_VALUE, layer:int = 0)
```

**Tips: The difference is that the first and most recent collisioner information that can be detected by the first function, and the second that can be obtained by all collisioner information that meets the rays.**



### #2. Application for mouse picks

Just to say that the concept may be alien to some beginners, here's an example of the three mouse picks that are most commonly used in 3D games. Here's a simple explanation, specific example code!

#### 2.1 3D scene pick-up of objects -- pick-up equipment

　　First of all, we add some basic 3D geometry to the scene. Look, we add to each geometry the collider, and here we consider the true items for the exact purpose of the collision.

　　Secondly, I need a ray, which is generated from the camera's angle from the mouse coordinates.

　　Finally, the radiation collide with all geometric objects and the normal equipment pick function is only the nearest one. Since the next two shows are the function of rayCast, here we know what it means to change the function to rayCast and select only the nearest object. Since I did not add a layer to any model, default is the 0th layer, the maximum detection distance is 30 metres.
![](/zh/1.x/layaair-as3/3d-physical-systems-mouse-pick-196562d2516afdec6138277906c2a096-20325b26.png)
![](/zh/1.x/layaair-as3/3d-physical-systems-mouse-pick-a37c936b9bd5e51faf4a2eae85bd7882-794d713d.png)



#### #2.2 Placement of objects in 3D scenes - Roles in Royal War

      Here is the idea of starting the terrain in 3D scenes, where we replace the plane with a flat surface. To get more accurate collision information, the ground must use a grid collider and not understand the Mesh in 3D. Then the rays generated on the screen collide with the grid collator and extract the collision information._OutHitInfo.position is the intersection of the rays and the topography. 
![](/zh/1.x/layaair-as3/3d-physical-systems-mouse-pick-8dfe3d40f56107f7d8c0cdedb01b40f3-79427cad.png)

**III. Acquisition of coordinates in 3D scenes -- characters following the mouse**
    The idea of this realization is the same as it was upstairs.
![](/zh/1.x/layaair-as3/3d-physical-systems-mouse-pick-5eee60584820907180f358275a11d226-70cef63f.png)


And finally, the resource and source code that is attached to the three examples.[Mouse picking demo](https://layaair.ldc.layabox.com/demo/?D3Advance_MousePickingSample)。
