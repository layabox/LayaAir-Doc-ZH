---
title: "Example of 3D bullet impact detection"
description: "LayaAir 1.x documentation for Example of 3D bullet impact detection."
slug: "layaair-ts/3d/bulletshoot"
draft: true
---

### Needs analysis

The course in this chapter is primarily a demonstration to starters of the simple application of collision detection between 3D objects, which, with the release of version 1.7.12 of the 3D engine, has led to improved scripting of engines, adding trigger methods for impact detection, which developers can easily use to develop similar shooting games.

In the previous example, we used the ray to collider for collision detection to interact with the mouse or other collision logic through the properties of the collision information. But if bullets are to be more difficult to detect during the process of movement with other 3D objects on the scene, the course of this session is mainly about how they are to be realized.

Basic needs are:
1. Mouse clicks on 3D space in the scene, creates bullets and shoots in the direction of the go-ahead.

2. Once a bullet is created, it is automatically flown in the direction of the mouse click. The target point may be a 3D item in the scene or a blank space.
3. When a bullet strikes a 3D object in flight, the bullet is destroyed; if the bullet fails to hit the target, the bullet is destroyed at a distance.
4. After the item was hit by a bullet, the object was repelled from the direction of the bullet and the blood was reduced and destroyed when the blood was less than 0.

**Tips: Because of the complexity of a real shooting game, for example, the need to model a gun, rotate the barrel according to the mouse movement, send a ray from the barrel to detect collisions, etc. This example reduces the demand for starters' learning needs, the bullet is sent in a fixed position, and the direction of the flight is determined by the mouse click.**

The reference effect is shown in figure 1 below.

![Figure 1](/zh/2.x/layaair-ts/3d-examples-bulletshoot-1-08f225db.gif)<br>(Figure 1)



### Analysis of engine technology options to be used

1、**Resource production:**The scene is produced in Unity and requires the inclusion of a box-based collider component in a damaged 3D object, and the current engine and plugin version can export the collider component (MeshCollider grid collider is temporarily unexportable and will be supported at a later stage) without the need to add it to the code.

The bullet is temporarily placed in the scene, behind the camera, and is used to clone and create a bullet. The bullet, as the initiator of the collision detection, needs to be added to the collider (ball type) and a rigid component, which is automatically identified by the engine at the time of export.

2、**Rationale for impact detection:**Collision detection is divided between the cause of the collision and the passive recipient of the collision because of the principle of engine optimization.

Collision sponsors' 3D models require the addition of a "hard" component, with a rigid component model being the collision sponsors, and a non-rigid component 3D model representing the collision receivers, which, when added to the scene, automatically determine whether the sponsors overlap with the recipient's collator.

In this case, therefore, a bullet, as the cause of the collision, requires the addition of two components: a solid and a collider, and a cube box with only a collider.

3、**Script trigger:**When the engine determines that the collator overlaps with the recipient, the 3D model is asked whether it has a script component, and if so, it will trigger the script by different methods based on the different stages of the collision, similar to the various collision events that have been sent out to perform different echo methods. These methods include: trigger methods during collision, frame-to-frame trigger methods when the collusor overlaps, trigger methods when the collator separates.

4、**Collisioner size settings:**Starting with the engine version 1.7.12, the size of the collator can also be set up, sometimes requiring a collator greater than or less than 3D models for impact detection, so in Untey the size of the collator of the model can be modified as necessary.



Create scene bulletShoot in Unty, adding collision unit Box Collider to the cube box and Sphere Collider and Rigidbody to the red bullet model, as shown in figure 2, whose component parameters are set by default.

![Figure 2](/zh/2.x/layaair-ts/3d-examples-bulletshoot-2-7384e3fb.png)<br>(Figure 2)



### Function accomplished

This example of functional realization can be logically prepared in three categories:

**Master Laya3D_BulletAttack.ts**, used mainly to load resources, add bullets to the cube box control script, and to create bullets when the mouse clicks on the event, to generate the direction of the bullet.

**Bullet Script Class BulletScript.ts**, used to control the flight of bullets, and to achieve the function of determining whether to hit and destroy the bullet by means of the trigger method of collision detection in the script.

**CubeScript.ts**, used to determine whether a bullet was shot and, when hit, to achieve a repulsive animation, blood loss and destruction.



#### The vector math required in this case

In order to fully understand the content of this chapter, it is necessary for the beginners to learn or to review the basic knowledge of the vector, which we use to add to the vector, to add to it, to add to it, to model, etc.

Three-dimensional vectors have a variety of implications in 3D game development, which can be seen in position, distance, speed, angle, radians, etc. In this case, a bullet is fired in a three-dimensional direction, and its speed can be calculated from the direction vector, which requires vector mathematical formulas.

The three-dimensional base formula is as follows:

**A point to B point: AB 3-D vector = B target 3-D vector — A start position 3-D vector** 

Engines are provided by:`Vector3.subtract(a:Vector3, b:Vector3, out:Vector3)`。

Application: The position of two points in 3D space gives a direction vector, such as the direction of the bullet, the target point vector - the current position vector of the bullet.


**AC orientation vector = AB orientation vector + BC orientation vector**    

Engines are provided by:`Vector3.add(ab:Vector3, bc:Vector3, ac:Vector3)`。

AC indicates a directional vector from point A to point C, AB from point A to point B, and BC from point B to point C (picable).


**BC orientation vector = AB orientation vector — AC orientation vector**

Engines are provided by:`Vector3.subtract(ab:Vector3, ac:Vector3, bc:Vector3)`。

BC indicates the direction vector of point B to point C, AB indicates the direction vector of point A to point B, and AC indicates the direction vector of point A to point C (picable map).


**AB standard vector (long vector in unit) = AB recalibrated**

Engines are provided by:`Vector3.normalize(s:Vector3, out:Vector3)`。

Application: The length (mode) of any vector can be assimilated to a standard vector in one. For example, you can combine the direction vector to a standard value of speed, set as a multiple of the constant.


**Scale Reverse (Slong Zoom) = Original Vector * Actual**

Engines are provided by:`Vector3.scale(v3:Vector3, num:Number, out:Vector3)`。

Zooms according to the size of the Num, which produces a Num twice the length of the original vector.


**Length value of vector = square (vector.x squared + vector.y squared + vector.z squared)**

Engine supply methods:`Vector3.scalarLength(a:Vector3)`, returns length

Application: We can use the length of the vector as a reference for distance, speed and a minimum vector length of zero.





#### Main control class function is achieved

Master Laya3D_The main function of BulletAtttacks is three points:

1. CubeScript, which is used for collision detection, is added to the cube control script by finding cube boxes in the scene using the GetChildByName() method.

2. The mouse click incident uses cloning to create a bullet, which can clone the bullet's collider, SphereCollide, and the rigid component, rigidbody.
   After the bullets were created, the bullet was added to control the script, BulletScript, and the direction of the bullet was set using the BulletScript method setShootDirection (direction V3:Vector3).

3. The direction of the bullet is obtained by the light calculated when the mouse clicks on the scene.
   The mouse clicks on 3D scene space to generate a ray from a camera to determine whether the ray is in contact with the 3D model in the scene (ray impact detection), and if it does, the direction of the bullet is the direction in which the object position intersects with the bullet ' s initial position; if it does not, the direction of the bullet ' s flight is calculated on the basis of the direction of the ray, the camera ' s position and the bullet ' s initial position.

   The main class code is as follows:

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



#### Bullet control script type functional

The bullet control script was inherited from the script Script, and engine version 1.7.12 added the collator ' s impact detection trigger method to the combustible, provided, of course, that the collator needed the collator ' s component, otherwise it could not be triggered successfully.

Other colliders in the scene overlap with the collator of the script-bound model, trigger multiple states and trigger different methods according to state.

Trigger states are three types of: other collator collating method`onTriggerEnter(other:Collider)`Other collator-to-self collator-to-frame approach`onTriggerStay(other:Collider)`Other collator and self collator exit method`onTriggerExit(other:Collider)`。

They correspond to different trigger methods (see the next code) and can cover the original trigger method in the script successor category and achieve their own logic. The trigger method also transmits other colliders as parameters, facilitating developers' access to model objects, properties, etc.

The bullet control script code is as follows:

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



#### Cube script class functional

The Cube Control Script also inherits the Script, using the same three triggers for adding the script function, the difference being the logic of the three methods.

Method when the bullet collider enters the Cube Box Collider`onTriggerEnter(other:Collider)`, obtained from the Cube Box Collider, obtained the bullet velocity and direction from the Cube Box, used to repel velocity and direction of the Cube Box, and simulated the effect of the Cube Box being repelled in the Scene Update method.

Method when the bullet collider leaves the Cube Box collator`onTriggerExit(other:Collider)`The Cube Box lost its life value and was destroyed and destroyed by three bullets.

Cube control script code is as follows:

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



After completing the three simple categories mentioned above, we can see the effects shown in figure 1, which, of course, is not so simple to actually finish a shooting game, and this case code is primarily open to starters and can be counter-productive.
