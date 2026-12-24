---
title: "Example of 3D bullet impact detection"
description: "LayaAir 2.x tutorial on Example of 3D bullet impact detection."
slug: "layaair-ts/3d/examples/bulletshoot"
draft: true
---

### requirement analysis

This chapter mainly demonstrates the simple application of collision detection between 3D objects to beginners. After the release of version 1.7.12 of the 3D engine, the script function of the engine tends to be perfect, and the trigger method of collision detection is added. Developers can easily use them to develop similar shooting games.

In the previous example, we used ray and collider for collision detection, and realized mouse interaction or other collision logic by judging the attributes of collision information. But in order to realize collision detection between bullets and other 3D objects in the scene in the course of moving, this chapter mainly explains their implementation methods.

The basic needs are:
1. Click on the 3D space of the scene, create bullets, and shoot in the direction of the mouse point.

2. After the bullet is created, it will fly automatically according to the direction of mouse click. The target point can be either a 3D object in the scene or a blank space.
3. When a bullet hits a 3D object in flight, the bullet is destroyed; if the bullet misses the target, it will be destroyed after a long flight.
4. When the object in the scene is hit by a bullet, the object is repulsed according to the direction of the bullet, and the blood is reduced. When the blood is less than 0, the object is destroyed.

**Tips: Because real shooting games are more complex, such as the need for a gun model, the gun barrel rotates according to the movement of the mouse, emits radiation from the barrel for collision detection, etc. In this case, in order to meet the learning needs of beginners, the demand is reduced. Bullets are fired at a fixed position and the flight direction is determined by clicking on the mouse.**

The reference effect is shown in Figure 1 below.

![Figure 1](/zh/2.x/layaair-ts/3d-examples-bulletshoot-1-08f225db.gif)<br> (Fig. 1)



### Analysis of Engine Technical Scheme Required

1.**Resource production:**Scenarios are made in Unity. Box-type collider components are added to destroyed 3D items. Current engine and plug-in versions can export collider components (Mesh Collider grid collider can not be exported for the time being, and will be supported later) without adding them to the code.

Bullets are temporarily placed in the scene, behind the camera, for cloning and creating bullets. As the initiator of collision detection, bullets need to add colliders (spheres) and rigid body components. When they are exported, the engine can recognize them automatically.

2.**Collision detection principle:**Because of the principle of engine optimization, collision detection is divided into collision initiator and passive receiver.

The collision initiator 3D model needs to add "rigid body" components. The model with rigid body components is the collision initiator. The 3D model without rigid body components represents the collision acceptor. When they are added to the scene, the engine automatically determines whether the initiator and the receiver colliders overlap.

Therefore, in this case, as the initiator of the collision, the bullet needs to add two components, the rigid body and the collider, and the cube box can only add the collider.

3.**Script trigger:**When the engine determines that the collider of the collision initiator and the acceptor overlaps, it will query whether there is script component in the 3D model. If there is, it will trigger different methods of script according to different stages of collision, similar to sending out various collision events to execute different callback methods. These methods include: triggering method when Collider collides, frame-by-frame triggering method when Collider overlaps, and triggering method when Collider separates.

4.**Collider size settings:**Starting with engine version 1.7.12, collider size can also be set. Sometimes collider size is larger or smaller than 3D model for collision detection. Therefore, in Untiy, the collider size of the model can be modified as needed.



Create the scene bulletShoot in Untiy. As shown in Figure 2, add the collider component Box Collider to the cube box and the Sphere Collider and Rigidbody components to the red bullet model. Their component parameters are set by default.

![Figure 2](/zh/2.x/layaair-ts/3d-examples-bulletshoot-2-7384e3fb.png)<br>(Figure 2)







### Function realization

The functional implementation of this example can be divided into three categories for logical writing:

** Master control class Laya3D_BulletAttack.ts**It is mainly used for loading resources, adding bullets and cube box control scripts, realizing the functions of creating bullets and generating bullet launching direction when mouse clicks on events.****
****
**BulletScript.ts**, which is used to control the flight of bullets. Through the trigger method of collision detection in the script, the function of judging whether the bullets are hit and destroying the bullets can be realized.****
****
**CubeScript.ts**It is used to judge whether a bullet hit or not. When hit, it can animate the repelling effect, reduce blood and destroy.****



#### Vector Mathematics Knowledge Required in this Example

To fully understand the content of this chapter, it is necessary for beginners to learn or review the basic knowledge of vectors, we will use vector addition and subtraction, normalization, modulus and other operations.

Three-dimensional vector has many meanings in the development of 3D games. It can show position, distance, speed, angle, radian and so on. In this case, for example, the shooting direction of a bullet is a three-dimensional vector, and the velocity of a bullet can also be calculated from the direction vector, which requires the use of vector mathematical formulas.

The basic formulas of three-dimensional vectors are as follows:
****
**Direction from Point A to Point B: AB Direction 3-D Vector = B Target Position 3-D Vector - A Starting Position 3-D Vector** ****

The engine provides methods for:`Vector3.subtract(a:Vector3, b:Vector3, out:Vector3)`。

Application: From the position of two points in 3D space, we can get a direction vector, such as the direction of bullet flight, the position vector of target point attacked - the current position vector of bullet.
****

**AC Direction Vector = AB Direction Vector + BC Direction Vector**    ****

The engine provides methods for:`Vector3.add(ab:Vector3, bc:Vector3, ac:Vector3)`。

AC represents the direction vector from point A to point C, AB represents the direction vector from point A to point B, and BC represents the direction vector from point B to point C.
****

**BC Direction Vector = AB Direction Vector - AC Direction Vector******

The engine provides methods for:`Vector3.subtract(ab:Vector3, ac:Vector3, bc:Vector3)`。

BC denotes the direction vector from point B to point C, AB denotes the direction vector from point A to point B, AC denotes the direction vector from point A to point C.
****

**AB Standard Direction Vector (Vector of Unit Length) = Normalization of AB Direction Vector******

The engine provides methods for:`Vector3.normalize(s:Vector3, out:Vector3)`。

Usage: The length (module) of any vector can be normalized into a standard vector in one unit. For example, after normalizing the direction vector, the velocity can be set as a multiple of the normalized vector as the standard value of the velocity.
****

**Scaled Vector (Length Scaling) = Original Vector * Real Number******

The engine provides methods for:`Vector3.scale(v3:Vector3, num:Number, out:Vector3)`。

The num-fold length of the original vector can be generated by zooming the value of num.
****

**Vector length = square (vector. x square + vector. y square + vector. Z square)**

Engine Provision Method:`Vector3.scalarLength(a:Vector3)`Return length

Application: We can use orientation length as distance and speed reference, and the minimum value of vector length is 0.





#### Function Implementation of Main Control Class

The main functions of the main control class Laya3D_BulletAttack.ts are as follows:

1. Cube boxes are found in the scene by getChildByName () method, and cube control scripts CubeScript are added to them for collision detection.

2. In the mouse click event, the bullet is created by cloning method, which can clone the collider Sphere Collider and rigid body of the bullet together.
After the bullet is created, the bullet control script BulletScript is added to the bullet, and the bullet's flight direction is set using the BulletScript method setShootDirection (directionV3: Vector3).

3. The direction of the bullet's flight is obtained by calculating the ray produced when the mouse clicks on the scene.
When the mouse clicks on the 3D scene space, the camera generates rays to determine whether the rays intersect with the 3D model in the scene (ray collision detection). If the rays intersect, the bullet direction is the direction of intersecting the target position and the bullet starting position. If not, the bullet flying direction is calculated according to the ray direction, the camera position and the bullet initial position.

The main class code is as follows:


```typescript

class Laya3D_BulletAttack {
    /*♪ 3D scenes ♪*/
    private scene: Laya.Scene;
    /*♪ 3D camera ♪*/
    private camera: Laya.Camera;
    /**Ray **/
    public ray: Laya.Ray = new Laya.Ray(new Laya.Vector3(), new Laya.Vector3());
    /**Mouse coordinates**/
    public mousePos: Laya.Vector2 = new Laya.Vector2();
    /**Contraction information**/
    public rayCastHit: Laya.RaycastHit = new Laya.RaycastHit();

    /*♪ The first bullet in the scene ♪*/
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
        } else {//If the mouse does not click on the model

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




#### Function Implementation of Bullet Control Script Class

Bullet control scripts inherit from scripts. Engine version 1.7.12 adds a collision detection trigger method for script binders. Of course, the prerequisite is that the binder needs a collider component, otherwise it cannot trigger successfully.

When the other colliders in the scene overlap with the colliders in the script binding model, they trigger multiple states and trigger different methods according to the states.

There are three kinds of trigger states, including the method of collision between other colliders and their own colliders.`onTriggerEnter(other:Collider)`The method of overlapping other colliders with their own colliders frame by frame`onTriggerStay(other:Collider)`The method of separating other colliders from their own Colliders`onTriggerExit(other:Collider)`。

They correspond to different triggering methods (see the code below). They can override the original triggering methods in script inheritance classes and implement their own logic in them. In the triggering method, other colliders are also passed as parameters to facilitate developers to obtain the model objects and attributes of other colliders.

The bullet control script code is as follows:


```typescript

class BulletScript extends Laya.Script {
    /*♪ The object of the tied bullets ♪*/
    private bullet: Laya.MeshSprite3D;
    /*♪ Bullet life cycle ♪*/
    private life: number = 200;
    /** Speed at which the bullet is fired (direction)**/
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




#### Function Implementation of Cube Script Class

The cube control script is also inherited from the script script. Three triggering methods of the new script function are also used. The difference is that the logic of the three methods is different.

Method of Bullet Collider Entering Cube Box Collider`onTriggerEnter(other:Collider)`According to the script of the cube box collider, the bullet velocity and direction are obtained from the script, which is used for the repulsion speed and direction of the cube box, and the effect of the cube box being repulsed is simulated in the script update method.

Method of Bullet Collider Leaving Cube Box Collider`onTriggerExit(other:Collider)`The cube box's life value decreases. After being hit by three bullets, the cube box is destroyed and disappeared.

The cube control script code is as follows:


```typescript

class CubeScript extends Laya.Script {
    /*♪ Tied Cube Object ♪*/
    public cube: Laya.MeshSprite3D;
    /*♪ Are you attacked ♪*/
    private isAttacked: Boolean = false;
    /** Standard speed at which the box is repelled (direction)**/
    public repelledV3: Laya.Vector3 = new Laya.Vector3();
    /*♪ Box life cycle ♪*/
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

        //Loss of life after impact and destruction after 0.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.00.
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




After completing the above three simple classes, we can see the effect shown in Figure 1. Of course, to really complete a shooting game, it will not be so simple. This example code is mainly for beginners to open up ideas, you can draw inferences from one another.
