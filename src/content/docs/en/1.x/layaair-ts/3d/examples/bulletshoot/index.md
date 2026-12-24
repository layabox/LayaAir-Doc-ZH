---
title: "3D bullet shooting collision detection"
description: "LayaAir 1.x documentation for 3D bullet shooting collision detection."
slug: "layaair-ts/3d/examples/bulletshoot"
---

### requirement analysis

This article mainly demonstrates to beginners a sample application of collision detection between 3D objects. After the release of 3D Engine version 1.7.12, the script function of the engine tends to be perfect, and the triggering method for collision detection is added so that developers can conveniently The use of them for a similar shooting game development.

In previous examples, we used collision detection with ray and Collider, and realized mouse interaction or other collision logic by judging the attributes of collision information. However, it is troublesome to realize the collision detection of a bullet with other 3D objects in the scene during the moving process. Below, methods for implementing the collision detection are mainly described.

Basic needs are:
1. Mouse click on the scene of the 3D space, create a bullet, and aim the mouse point shooting direction.

2. After the bullet is created, it automatically flies according to the mouse click direction, the target point can be the 3D item in the scene, and it can also be a blank space.

3. When the bullet collides with the 3D object, the bullet is destroyed; if the bullet fails to hit the target, the bullet will be destroyed after a far flight trajectory.

4. When the object is hit by a subprojectile in the scene, the item is retreated according to the direction of the bullet, and the HP is reduced. When the HP is less than 0, the item is destroyed.

**Tips：The real shooting game is more complex, need a gun model, which rotates according to mouse movement, rays are emitted from the gun to detect an eventual collision. In this case, for beginners to learn basic concept, the course reduced to strict necessary functions. Bullet is sent out in a fixed position, and the direction of the flight is determined according to the click of the mouse.**

Reference effect as shown in Figure 1

![Figure 1](/zh/2.x/layaair-ts/3d-examples-bulletshoot-1-08f225db.gif)<br>（Picture 1）



### request analysis of engine technical scheme

1. **Resource production：**Scenario are made in Unity and require the inclusion of a box-typ ecollider component on the wrecked 3D items. Currently engine and plug-in versions can export the collider component（MeshCollider grid collider can not be exported temporarily, and later will be supported.）. It does not need to be added to the code.

The bullet was temporarily placed in the scene, after the camera was used, and clone a bullet. As the initiator of the collision detection, the bullet needs to be added to the Collider (ball type) and the rigid body component. In the export, the engine can automatically identify the engine.

2. **Collision detection principle ：** Because of the principle of engine optimization, collision detection is divided into collision initiator and collision passive receiver.

The 3D model of collision initiator needs to add "rigid body" components. The rigid body model is the collision initiator, and the 3D model without rigid components represents the collision receiver. After adding them to the scene, the engine automatically determines whether the initiator and the receiver collider overlap.

Therefore, in this case, the bullet, as a collision initiator, needs to add two components of the rigid body and the collider, and the cube box can only be added to the collider.

3. **Script triggered: ** When the engine determines that collision initiator and the receiver overlap, it queries whether there is a script component in the 3D model. If there is, it will trigger different methods of the script according to the different phases of the collision, similar to issuing various collision events, To implement a different callback method. These methods include triggering methods when the collision of the collision device, triggering method frame by frame when the collision device is overlapped, and triggering method when the collision device separate.

4. **Collider size settings：** From the 1.7.12 version of the engine, the size of the collider can also be set up. Sometimes, the collider is larger than or smaller than the 3D model for collision detection. Therefore, in Untiy, the size of the collider can be modified according to the need.



Create scene bulletShoot in Unity, as shown in Figure 2, add bumper component Box Collider on the cube box, add Sphere Collider and Rigidbody components on the red bullet model, and their component parameters  with default settings.

![Figure 2](/zh/2.x/layaair-ts/3d-examples-bulletshoot-2-7384e3fb.png)<br>（Picture 2）



### Function realization

The implementation of this example can be divided into three categories for logic writing :

**Main Class Laya3D_BulletAttack.as**, mainly used for load resources, add bullets and cube box control script, create a bullet when the mouse click event, generate bullet firing direction and other functions.

**Bullet script class BulletScript.as**, it is used to control the function of bullet flight, through the trigger method of collision detection in the script, to realize the function of judging whether the hit and the bullet are destroyed.

**Cube control script CubeScript.as**, used to judge whether the bullet is hit or not, and when it is hit, it achieves the function of animation, blood reduction and destruction.



#### Knowledge of vector mathematics required in this case

To fully understand the content of this chapter, we need beginners to learn or review the basic knowledge of vectors. We will use vector addition, subtraction, normalization, modulo and other operations.

The 3D vector has many meanings in the development of 3D game. It can table position, distance, speed, angle, arc and so on. In this case, for example, the firing direction of a bullet is a three-dimensional vector, and the velocity of a bullet can also be calculated from the direction vector. All these require vector mathematical formula.

The three dimensional vector basic formula is as follows ：

**Direction from point A to point B:  AB direction 3D vector  = B Target position 3D vector - A Start position 3D vector** 

The engine provides method ：`Vector3.subtract(a:Vector3, b:Vector3, out:Vector3)`。

Use: From the position of two points in 3D space to get a direction vector, such as the direction of the bullet flight, the attack target vector position - the bullet current position vector.


**AC direction vector = AB direction vector + BC direction vector**    

The engine provides method: `Vector3.add(ab:Vector3, bc:Vector3, ac:Vector3)`。

AC represents the direction vector of A point to C point, AB represents the direction vector of A point to B point, and BC represents the direction vector of B point to C point (picture understanding).


**BC direction vector = AB direction vector - AC direction vector**

The engine provides method: `Vector3.subtract(ab:Vector3, ac:Vector3, bc:Vector3)`。

BC means the direction vector from point B to point C, AB means the vector from point A to point B, and AC means the direction vector from point A to point C (understandable).


**AB Standard Direction Vector (Vector with length in units of one) = AB Direction vector normalized**

The engine provides method ：`Vector3.normalize(s:Vector3, out:Vector3)`。

use：The length (modulus) of any vector can be normalized to a standard vector in unity. For example, the direction vector can be normalized, as the standard speed, speed is set to multiples of the normal vector.


**Scaled post vector (length scaling) = original vector * real number**

The engine provides method：`Vector3.scale(v3:Vector3, num:Number, out:Vector3)`。

Scaling the value of the num value can generate a vector of num times the length of the original vector.


**The length of a vector (.X = sqrt square +.Y vector vector vector.Z + square square)**

Engine provides methods ：`Vector3.scalarLength(a:Vector3)`, Return length

We can take the weight of the veter as the target, speak reference, the minimum vector translateth of 3.





#### Main control class function implementation

The main function of the master class Laya3D_BulletAttack.as in three points : 

1. The cube box is found in the scene by the getChildByName() method, and the cube control script CubeScript is added to them for collision detection.

2. In the mouse click event, the cloned method is used to create a bullet, which can clone the bullet's Collider SphereCollider and the rigid body component, rigidbody.
After creating the bullet, add the bullet control script BulletScript to the bullet, and use the BulletScript method setShootDirection (directionV3:Vector3) to set the direction of the bullet's flight.

3. The direction of the bullet's flight is calculated by the ray generated when the mouse clicks on the scene.

   The mouse click on the 3D scene space generated by the camera ray, 3D model to determine whether the intersection of a ray and in the scene (ray collision detection). If intersecting,  the direction of the bullet is the direction that intersects the target position and the starting position of the bullet; if they do not intersect, then according to the ray direction, camera position,  initial position of the bullet to calculate the bullet flight direction.
   
   The main class code is as follows ：

```typescript
class Laya3D_BulletAttack {
    /**3D场景**/
    private scene: Laya.Scene;
    /**3D摄像机**/
    private camera: Laya.Camera;
    /**射线**/
    public ray: Laya.Ray = new Laya.Ray(new Laya.Vector3(), new Laya.Vector3());
    /**鼠标坐标**/
    public mousePos: Laya.Vector2 = new Laya.Vector2();
    /**碰撞信息**/
    public rayCastHit: Laya.RaycastHit = new Laya.RaycastHit();

    /**场景中的初始子弹**/
    public bullet: Laya.MeshSprite3D;
    constructor() {
        //Initialize Engine
        Laya3D.init(1000, 500, true);
        Laya.Stat.show();
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
        //Load 3D resources
        Laya.loader.create("LayaScene_bulletShoot/bulletShoot.ls", Laya.Handler.create(this, this.onComplete));

        //Hint Information
        var txt: Laya.Text = new Laya.Text();
        txt.text = "3D碰撞检测示例：点击鼠标发射子弹，击中盒子时，盒子会根据子弹发射方向被击退，3发子弹可摧毁盒子！！";
        txt.color = "#FFFF00";
        txt.bold = true;
        txt.fontSize = 20;
        txt.pos(10, 10);
        Laya.stage.addChild(txt);
    }
    private onComplete(): void {
        //Create Scene
        this.scene = Laya.loader.getRes("LayaScene_bulletShoot/bulletShoot.ls");
        Laya.stage.addChild(this.scene);
        Laya.stage.setChildIndex(this.scene, 0);

        //Get the camera.
        this.camera = this.scene.getChildByName("Main Camera") as Laya.Camera;
        this.camera.farPlane = 200;

        //			Laya.DebugPanel.init();

        //Add control scripts to the cube box in the scene
        var len: number = this.scene._childs.length;
        for (var i: number = 1; i < len; i++) {
            var cube: Laya.MeshSprite3D = this.scene.getChildByName("Cube (" + i + ")") as Laya.MeshSprite3D;
            if (cube) cube.addComponent(CubeScript);
        }

        //Get bullets from the scene for cloning.
        this.bullet = this.scene.getChildByName("bullet") as Laya.MeshSprite3D;
        //Remove cloned reference bullets when no bullets are produced
        this.bullet.removeSelf();

        //Mouse control to create bullet fire
        Laya.stage.on(Laya.Event.MOUSE_DOWN, this, this.onShoot);
    }

    /**
     * Fire!
     * (b) Basis: mouse clicks generate rays, and if the rays intersect with the model collator, obtain the impact point as the direction of the bullet launch;
     * If no interaction with the 3D model is made, the direction of the launch is direct by the use of the ray direction.
     */
    private onShoot(): void {
        //Cloning a bullet for firing.
        var bulletClone: Laya.MeshSprite3D = this.bullet.clone();
        //Control scripts for bullets.
        var script: BulletScript = bulletClone.addComponent(BulletScript) as BulletScript;
        this.scene.addChild(bulletClone);


        //Mouse click on screen location
        this.mousePos = new Laya.Vector2(Laya.MouseManager.instance.mouseX, Laya.MouseManager.instance.mouseY);
        //Mouse click on screen to generate rays
        this.camera.viewportPointToRay(this.mousePos, this.ray);
        //The rays collide with the 3D modeler for collision detection
        Laya.Physics.rayCast(this.ray, this.rayCastHit, 30, 0);

        //------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------...............................................................
        //Fire in the direction.
        var dirV3: Laya.Vector3 = new Laya.Vector3();

        //If the mouse clicks on the model (rays collid with collator)
        if (this.rayCastHit.distance !== -1) {
            //Shot vector = target position vector by mouse point - bullet starting position vector
            Laya.Vector3.subtract(this.rayCastHit.position, this.bullet.transform.position, dirV3);
            //Set the bullet to control the direction of launch in the script.
            script.setShootDirection(dirV3);
        } else {//如果鼠标未点击到模型上

            /**
             *The ray direction vector is a unit vector that is unicoded and cannot be used directly for vector addition or reduction.
             *An orientation vector equal to a long distance is used for calculation and can be achieved through vector scaling.
             *Routine: The original is the point where the mouse clicks on the near-cut face, and the direction is from the camera position to the mouse click on the remote-cut face.
             *The point above produces a homogenized direction. It can be used to simulate the original direction vector from a remote distance from the camera to the far side.
             **/
            // console.log(Laya.Vector3.scalarLength(this.ray.direction));
            //Camera to mouse click in the direction
            var aV3: Laya.Vector3 = new Laya.Vector3();
            //Scaled to the primary ray vector according to the ray direction vector and the remote cut of the camera (a little error in using the distance but without effect)
            Laya.Vector3.scale(this.ray.direction, this.camera.farPlane, aV3);

            //We're going to get a bullet in the direction of the camera and the bullet.
            var bV3: Laya.Vector3 = new Laya.Vector3();
            Laya.Vector3.subtract(this.camera.transform.position, this.bullet.transform.position, bV3);

            //Fire direction vector = camera to mouse click + bullet to camera direction
            Laya.Vector3.add(aV3, bV3, dirV3);

            //Set the bullet to control the direction of launch in the script.
            script.setShootDirection(dirV3);
        }
    }
}
new Laya3D_BulletAttack();
```



#### Bullet control script class functions

The bullet control script is inherited from Script, engine version 1.7.12 adds the method for triggering the collision detection of the script binding. Of course, the binding requires a collider component, otherwise the trigger will fail.

When other colliders in the scene overlap the collider of the script binding model, multiple states are triggered and different methods are triggered depending on the state.

There are three kinds of triggering States, including : Other Colliders collide with their own collider method `onTriggerEnter(other:Collider)`, other colliders and their colliders overlap each frame method `onTriggerStay(other:Collider)`. Method of reduplication of other Collider and its collider frame by frame`onTriggerExit(other:Collider)`。

They correspond to different triggers methods (see the example code below) , you can override the original trigger method in the script inheritance class and implement its own logic in it. In the trigger method, the other collider will be transferred as a parameter to facilitate the developer to obtain the model objects and attributes and so on.

Bullet control script code is as follows : 

```typescript
class BulletScript extends Laya.Script {
    /**被绑定的子弹对象**/
    private bullet: Laya.MeshSprite3D;
    /**子弹生命周期**/
    private life: number = 200;
    /**子弹发射的速度（方向）**/
    public speedV3: Laya.Vector3 = new Laya.Vector3();
    /*
    子弹控制脚本
    */
    constructor() {
        super();
    }
    /**
		 * Schedule after script executory is loaded
		 * 3D object bound by @paramowner script
		 */
    public _load(owner: Laya.ComponentNode): void {
        //Get the bullet and the bullet position.
        this.bullet = this.owner as Laya.MeshSprite3D;
    }

    /**
     * Set the shot and calculate the speed.
     * @param directionV3
     */
    public setShootDirection(directionV3: Laya.Vector3): void {
        /****
         * Notes:
         * A three-dimensional vector is a location, direction or speed, but a single reference measure is required, such as a "N* standard velocity/frame" or
         * "N* standard velocity/ms", similar to "N*m/frame".
         * And we get directional vectors, they're different sizes, they can't be used as standard velocity values, this time using Vector 3.normalize() methods.
         * Quantifying any vector to produce a vector in one unit as a standard velocity and then scaling it to use as a speed for different objects, for example
         * The standard speed value of 0.2 times, the standard speed value of 1.5 times, can be scaled using the Vector 3.scale() method.
         ****/
        //Set the direction vector to one in one (the length of 1 m in LayaAir)
        Laya.Vector3.normalize(directionV3, this.speedV3);
        console.log("\n子弹攻击速度(方向)：", this.speedV3.elements)

        //To adjust launch speed by scaling, 0.2 times the standard speed (note: bullets are too fast, may cross the scene, no collisions!
        //			Vector3.scale(speedV3,0.2,speedV3);
    }

    /**
     * Script Frame Cycle Update
     */
    public _update(state: Laya.RenderState): void {
        //Bullet position update.
        this.bullet.transform.translate(this.speedV3, false);
        //Life-cycle decline
        this.life--;
        //After the end of the life cycle, the cartridges are destroyed after a frame (the immediate destruction of the bounds in the current script will be misreported and the later version will resolve the problem)
        if (this.life < 0) {
            Laya.timer.frameOnce(3, this, function () { this.bullet.destroy(); });
        }
    }

    /**
     * Trigger when other collator enters the object collator (when the bullet hits the object)
     * Note: If the relative speed of movement is too fast, it may be directly crossed
     */
    public onTriggerEnter(other: Laya.Collider): void {
    }

    /**
     * When other colliders enter the object collator, trigger them frame by frame (when the bullet enters the object)
     * Note: If the relative speed of movement is too fast, it may be directly crossed
     */
    public onTriggerStay(other: Laya.Collider): void {
    }
    /**
     * When other collator exits the object collator, triggers from frame to frame (when the bullet comes out of the object)
     * Note: If the relative speed of movement is too fast, it may be directly crossed
     */
    public onTriggerExit(other: Laya.Collider): void {
        //Destruction of cartridges after a frame (the immediate destruction of the bounds in the current script will be misreported and the later version will solve the problem)
        Laya.timer.frameOnce(1, this,function(){ this.bullet.destroy() });
    }
}
```



#### Cube script class function implementation

Cube control script also inherits the Script, also used the new trigger function of the three trigger method, the difference is that the logic of the three methods are different.

When the bullet collider enters the cube box Collider `onTriggerEnter(other:Collider)` method, script to get a cube based on a cube box Collider，get the speed and direction of the bullet from its script, breakdown speed and direction of the cube box, and in the script update method to simulate the cube box was knocked back effect

When the bullet collider leaves the cube box Collider `onTriggerExit(other:Collider)`, Cube box life reduced. After being hit by three bullets, the cube box destroy and disappear.

The cube control script code is as follows :


```typescript
class CubeScript extends Laya.Script {
    /**被绑定的立方体对象**/
    public cube: Laya.MeshSprite3D;
    /**是否被攻击**/
    private isAttacked: Boolean = false;
    /**盒子被击退的标准速度（方向）**/
    public repelledV3: Laya.Vector3 = new Laya.Vector3();
    /**盒子生命周期**/
    public life: number = 60;
    /**
     * Stereo Box Control Script
     */
    constructor() {
        super();
    }
    /**
		 * Schedule after script executory is loaded
		 * 3D object bound by @paramowner script
		 */
    public _load(owner: Laya.ComponentNode): void {
        //Get Bind Objects
        this.cube = this.owner as Laya.MeshSprite3D;
    }
    /**
     * Trigger when other collator enters the object collator (when the bullet hits the box)
     * Note: If the relative speed of movement is too fast, it may be directly crossed
     */
    public onTriggerEnter(other: Laya.Collider): void {
        //Get a model of other collator binding.
        var sp3D: Laya.MeshSprite3D = other.owner as Laya.MeshSprite3D;
        //Get a bullet object model script
        var script: BulletScript = sp3D.getComponentByType(BulletScript) as BulletScript;
        //Get a bullet speed as
        this.repelledV3 = script.speedV3.clone();
        //The speed of the attack is reduced to a constant unit.
        Laya.Vector3.normalize(this.repelledV3, this.repelledV3);

        //Set as Attacked
        this.isAttacked = true;

        console.log("\n1 子弹碰撞时位置(方向):", sp3D.transform.position.elements);
    }

    /**
     * When other colliders enter the object collator, trigger them frame-to-frame (when the bullet enters the box)
     * Note: If the relative speed of movement is too fast, it may be directly crossed
     */
    public onTriggerStay(other: Laya.Collider): void {
        var sp3D: Laya.MeshSprite3D = other.owner as Laya.MeshSprite3D;
        console.log("2 子弹穿过时位置(方向):", sp3D.transform.position.elements);
    }

    /**
     * When other collator exits the collator that binds the object, triggers it from frame to frame (when the bullet comes out of the box)
     * Note: If the relative speed of movement is too fast, it may be directly crossed
     */
    public onTriggerExit(other: Laya.Collider): void {
        //Get a model of other collator binding.
        var sp3D: Laya.MeshSprite3D = other.owner as Laya.MeshSprite3D;
        console.log("3 子弹穿出时位置(方向):", sp3D.transform.position.elements);

        //Reduce health on hit. When it reaches zero, destroy the object on the next frame. Destroying the bound object directly from this script causes an error in this version.
        this.life -= 20;
        if (this.life <= 0) {
            this.enable = false;
            Laya.timer.frameOnce(1, this, function () { this.owner.destroy() });
        }
    }

    /**
     * Script Frame Cycle
     */
    public _update(state: Laya.RenderState): void {
        //In the attack state, the box has a repulsive effect.
        if (this.isAttacked) {
            //Moves according to direction and speed.
            this.cube.transform.translate(this.repelledV3, false);
            // (a) Console.log("Stuffing position change:"), (this.cube.transform.position.claone() as Laya.Vector3).ements);
            //Fall back gradually.
            Laya.Vector3.scale(this.repelledV3, 0.3, this.repelledV3);
            //When the parties retreated at speeds less than 0.01, the retreat stopped.
            if (Laya.Vector3.scalarLength(this.repelledV3) < 0.01) {
                this.isAttacked = false;
            }
        }
    }
}
```


After the completion of the above three simple class, we can see the effect shown in Figure 1. Of course, to really complete a shooting game, will not be so simple, this code is mainly for beginners to open ideas, you can use it as reference.
