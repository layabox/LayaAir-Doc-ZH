---
title: "3D character script control and collision detection"
description: "LayaAir 1.x documentation for 3D character script control and collision detection."
slug: "layaair-ts/3d/examples/rolescriptcontrol"
---

### requirement analysis

This course focuses on beginners' comprehensive application of 3D engine, including 3D scene processing and loading, character collision detection and animation control switching, etc., to show developers a basic development example similar to RPG game level .

basic needs are:

1、The joystick controls the character to move back and forth in the scene. After the rocker controller is released, the character stops moving and standby.
2、The attack button switch to attack animation character, always press the button can not stop the attack, the click of a button to play at least one complete attack animation, animation playback before the end of the attack button, such as priority greater than rocker, rocker still pressed, attack stop after playing mobile animation and displacement.
3、There are barriers in the scene, some places can't walk, and when the characters walk to stop, they stop moving.
4、The same character is cloned, and two characters are controlled simultaneously, such as one of them will not be affected until the barrier stops.

The reference effect is shown in Figure 1

![Figure 1](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-1-5a079665.gif)<br>（Picture 1）



### Analysis of engine technical scheme needed

1. Joystick: 2D engine, mouse monitor, 2D engine mouse event support multi touch, to adapt to the complex operation of mobile phones multi-point.

2. role control: LayaAir3D engine supports component development model, so role control, we use script component mode, effectively control and display separately.

3. when the document is written, the advanced type of the 3D engine is being perfected, so the blocking in the scene is temporarily judged by the walking zone Collider and the ray detection mode.

      Art can be a character model making 3D scene in the walking area, as shown in Figure 2, are in use, not for rendering, but the code needed to add it to the mesh Collider, the position has a ray and a collision for collision detection by the character before, if the information is not without collision, character walk, collision with the character of information can walk. And, of course, you can also create a model in the non walkable region.

     When the advanced land type function is perfect, the technical document will be introduced in detail, and recommend developers to use advanced ground type, better performance.

![Figure 2](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-2-cd7441a2.png)<br>（Picture 2）



### Joystick controller and attack button

The interface between the loading progress page and the "technical document 3D character switch and animation" is basically the same as the code, which is not explained here.

Joystick controller and attack button interface is commonly used in 2D, 3D game, developers can refer to use. Create two interfaces in LayaAir IDE, named Rocker.ui, Attack.ui, Rocker.ui is composed of touch point pictures and background maps, Attack.ui is composed of an attack button, it can also add other skills button to expand. The interface is shown in Figure 3 and figure 4.

![Figure 3](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-3-0d674bbc.png)<br>（Picture 3）

![Figure 4](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-4-220ed97a.png)<br>（Picture 4）



After IDE releases the export resource, the RockerUI.as and AttackUI.as classes are generated in the project UI folder. We build the view folder and create the RockerView, AttackView class to inherit it, and write the joystick control and attack logic code in it. The example is as follows:

```typescript
class RockerView extends ui.RockerUI{
    /***触摸区域****/
    private touchRect:Laya.Sprite;
    /***控制器中心点****/
    private originPiont:Laya.Point;
    /***摇杆与中心点的x轴距离****/
    private deltaX:number;
    /***摇杆与中心点的y轴距离****/
    private deltaY:number;
    /***当前多点触摸id****/
    private curTouchId:number=0;
    /***手指（鼠标）是否按下****/
    private isDown:Boolean=false;
    /***摇杆的角度****/
    public angle:number=-1;        
    /***摇杆的弧度****/
    public radians:number=-1;
    /***是否左手遥控****/
    public isleftControl:Boolean=true; 
    constructor(touchSp:Laya.Sprite) {
        super();
        this.touchRect = touchSp;
        //Mouse to listen to events
        this.touchRect.on(Laya.Event.MOUSE_DOWN,this,this.onMouseDown);
        //Mouse lift event listening
        this.touchRect.on(Laya.Event.MOUSE_UP,this,this.onMouseUp);
        //Whether or not to remove screen event listening
        // this.touchRect.on(Laya.Event.MOUSE_OUT,this,this.onBlur);
        //Initialization of the central point of the controller
        this.originPiont = new Laya.Point(this.width/2,this.height/2);
        //Default not to display the controller
        this.visible = false;
    }
    /*鼠标按下事件回调*/
    private onMouseDown(e:Laya.Event):void{
        //Left and right hands remote.
        if(this.isleftControl){
            //Returns if the position on the right screen is pressed or the mouse is pressed
            if(e.stageX > Laya.stage.width/2 || this.isDown)return;
        }
        else{
            //Returns if the position on the left screen is pressed or the mouse is pressed
            if(e.stageX < Laya.stage.width/2 || this.isDown)return;
        }
        //Record current id
         this.curTouchId = e.touchId;
         //Pressed
         this.isDown = true;
         //Update rocker to the bottom of screen
         this.pos(Laya.stage.mouseX - (this.width / 2),Laya.stage.mouseY - (this.height / 2));
         //Initialization of rock pole control point position
         this.knob.pos(this.width / 2, this.height / 2);
         //Press to show the rocker.
         this.visible = true;
         //Roller mobile control bug.
         this.touchRect.on(Laya.Event.MOUSE_MOVE,this,this.onMove);
    }
    /*鼠标抬起事件回调*/
    private onMouseUp(e:Laya.Event):void{
        //If not last click on id, return (avoids more lifts, whichever is lower for the first time)
        if(e.touchId != this.curTouchId)return;
        this.isDown = false;
        this.visible = false;
        //Remove Rolling Incident Listening
        this.touchRect.off(Laya.Event.MOUSE_MOVE,this,this.onMove);
        //Change rock pole angle to 1 radian (no angle)
        this.radians = this.angle = -1;
    }
    /*鼠标移动事件回调*/
    private onMove(e:Laya.Event):void{
        //If not last click on id, return (avoids more lifts, whichever is lower for the first time)
        if(e.touchId != this.curTouchId)return;
        //Converts the mouse screen coordinates when moving to the rock rod local coordinates
        var locationPos:Laya.Point = this.globalToLocal(new Laya.Point(Laya.stage.mouseX,Laya.stage.mouseY),false);
        //Update rock pole control point position
        this.knob.pos(locationPos.x,locationPos.y);
        //Update the distance between the control point and the center of the pole
        this.deltaX = locationPos.x - this.originPiont.x;
        this.deltaY = locationPos.y - this.originPiont.y;
        //Calculate the angle of the control point in the rock pole
        var dx:number = this.deltaX * this.deltaX;
        var dy:number = this.deltaY * this.deltaY;
        this.angle = Math.atan2(this.deltaX,this.deltaY) * 180 / Math.PI; 
        if(this.angle < 0) this.angle += 360;
        //Angle Integer
        this.angle = Math.round(this.angle);
        //Calculates the radians of the control point in the cradle
        this.radians = Math.PI / 180 * this.angle;
        //Force control point not to exceed 80 pixels
        if(dx+dy >= 80*80){
            //Position of control point at radius of 80 pixels (changed by radians)
            var x:number = Math.floor(Math.sin(this.radians) * 80 +this.originPiont.x);
            var y:number = Math.floor(Math.cos(this.radians) * 80 + this.originPiont.y);
            this.knob.pos(x,y);
        }
        else{
            //No more than 80 pixels to take the original coordinates
            this.knob.pos(locationPos.x,locationPos.y);
        }
    }
}
```

```typescript
class attackView extends ui.attackUI {
    /*是否按下攻击按钮*/
    public isAttack:Boolean = false;
    /*按下时的多点触摸ID*/
    private touchId:number;
    constructor() {
        super();
        //Buttons to listen to events and lift them
        this.btn_attack.on(Laya.Event.MOUSE_DOWN,this,this.onAttack);
        this.stage.on(Laya.Event.MOUSE_UP,this,this.onUp);
    }
    /*抬起攻击按钮事件回调*/
    private onUp(e:Laya.Event):void{
        //If the ID is the same as when you lift it, you don't attack it.
        if(e.touchId == this.touchId) this.isAttack = false;
    }
    /*按下攻击按钮事件回调*/
    private onAttack(e:Laya.Event):void{
        //Get id on press
        this.touchId = e.touchId;
        //Fetching EventMessage
        this.isAttack = true;
    }
}
```

### Example main class

There is almost no control logic in the example primary class, creating scenes, cameras, characters, too. Instead of using lights and lighting maps, developers are advised to have no dynamic light in the scene, without adding lights, and will be much higher in performance. Character shadows can use transparent texture models.

In the scene, we need to get the walking area model moveArea from the scene model, which can be set as no render, and the code is not `moveArea.meshRender.enable=false`, And add it to the grid Collider MeshCollider. The mesh collider is more accurate and consistent with the model itself, and the hollowed out region will not be detected. Of course, the cost of performance will be larger.

The joystick, attack button and camera movement are set as static to facilitate the use and control of the character control script.

The main class code is as follows:

```typescript
class Example_roleControl {
    /*3D场景*/
    private scene:Laya.Scene;
    /*3D角色*/
    private role:Laya.Sprite3D;
    /*3D摄像机*/
    public camera:Laya.Camera;
    /*摇杆控制器*/
    public static rocker:RockerView;
    /*攻击按钮控制器*/
    public static attack:attackView;
    /*摄像机移动向量*/
    public static cameraTranslate:Laya.Vector3;
    constructor() {
        //Initialize Engine
        Laya3D.init(1334,750,true);
        //Draw canvass to centre vertically
        Laya.stage.alignV = Laya.Stage.ALIGN_MIDDLE;
        //Draw canvas horizontally centred
        Laya.stage.alignH = Laya.Stage.ALIGN_CENTER;
        //Equivalent Zoom
        Laya.stage.scaleMode = Laya.Stage.SCALE_FIXED_AUTO;
        //Auto-screen, the horizontal direction of the game remains vertical with the short edge of the browser screen
        Laya.stage.screenMode = Laya.Stage.SCREEN_HORIZONTAL;

        Example_roleControl.cameraTranslate = new Laya.Vector3;
        //Preload 2D resources
        Laya.loader.load("res/atlas/myAssets.atlas",Laya.Handler.create(this,this.on2DComplete));
    }
    /*加载2D资源完成回调*/
    private on2DComplete():void{
        //Example Roller Controler
        Example_roleControl.rocker = new RockerView(Laya.stage);
        Laya.stage.addChild(Example_roleControl.rocker);
        //Example Attack Button
        Example_roleControl.attack = new attackView();
        Laya.stage.addChild(Example_roleControl.attack);
        //Exampleally Load Progress Page
        var progress:ProgressView = new ProgressView();
        Laya.stage.addChild(progress);
        //Load 3D resources
        Laya.loader.create(["LayaScene_scene03/scene03.ls","LayaScene_girl/girl.lh"],Laya.Handler.create(this,this.on3DComplete));
    }
    /*加载3D资源完成回调*/
    private on3DComplete():void{
        //Create 3D scenes
        this.createScene();
        //Create 3D cameras
        this.createCamera();
        //Create a 3D role
        this.createRole();
        //Frame Cycle
        Laya.timer.frameLoop(1,this,this.onFrameLoop);
        
    }
    /*创建3D场景*/
    private createScene():void{
        //Example scene
        this.scene = Laya.loader.getRes("LayaScene_scene03/scene03.ls");
        Laya.stage.addChild(this.scene);
        //Move scenario level to minimum (behind UI interface)
        Laya.stage.setChildIndex(this.scene,0);
        //Retrieve role-mobile impact zone models in scene models
        var moveArea:Laya.MeshSprite3D = this.scene.getChildAt(0).getChildByName("MoveArea") as Laya.MeshSprite3D;
        //Set as No Rendering
        moveArea.meshRender.enable = false;
        //Loading grid collator components
        moveArea.addComponent(Laya.MeshCollider);
    }
    /*创建3D摄像机*/
    private createCamera():void{
        //Example camera
        this.camera = new Laya.Camera();
        //Move the camera position.
        this.camera.transform.translate(new Laya.Vector3(0,4.5,12));
        //Set camera range (angle)
        this.camera.fieldOfView = 25;
        this.scene.addChild(this.camera);
    }
    /*创建3D角色*/
    private createRole():void{
        //Example Roles
        this.role = Laya.loader.getRes("LayaScene_girl/girl.lh");
        this.scene.addChild(this.role);
        //Role Position
        this.role.transform.position = new Laya.Vector3(0,0,1);
        //Add role controller script
        this.role.addComponent(RoleControlScript);
        //The camera is right around the role model.
        this.camera.transform.lookAt(new Laya.Vector3(0,0.5,1),new Laya.Vector3(0,0,0));
        //Cloning a role (cloning includes sub-objects, components, scripts, etc.)
        var role1:Laya.Sprite3D = Laya.Sprite3D.instantiate(this.role);
        this.scene.addChild(role1);
        //Role Position
        this.role.transform.position = new Laya.Vector3(-1,0,1);
    }
    /*游戏帧循环*/
    private onFrameLoop():void{
        //Camera position change (data for role control script change)
        this.camera.transform.translate(Example_roleControl.cameraTranslate,false);
    }
}
new Example_roleControl;
```



### Character control script component

Component functions are powerful, and scripts inherit components. For important attributes and methods, please refer to the script component of “technical document - LayaAir3D”

Script component development model provides us with another set of ways of thinking. Unlike inheritance, it is more flexible and can be added, removed and assembled at any time to achieve the desired effect, and can be completely separated from control and display. Developers can try this method more.

In this case, the character control uses the script component method, in the script, we mainly perform the following functions.

1. get the script belongs to the character of animation components, for the control of animation, in the override component _start () method to obtain animation components.

2. character animation, walk, standby, attack method separation, character animation to complete event monitoring.

3. the character collision detection, in the script update method _update (), the character of location ray and walking area collision detection, judge whether the character is blocked.

4. character update, in the script update method _update (), access to rocker angle, attack button, and according to its properties to control the character of animation switching.

5. the camera follows the displacement of the movement of the characters to update the displacement synchronously.

The script code is as follows:

```typescript
class RoleControlScript extends Laya.Script{
    /*角色模型*/
    public roleModel:Laya.Sprite3D;
    /*角色动画组件*/
    public roleAni:Laya.Animator;
    /*角色当前动作*/
    public currentAction:string = "stand";
    /*角色动画是否完成*/
    public aniComplete:Boolean = true;
    /*角色移动速度*/
    public speed:number = 0.04;
    /*3D摄像机*/
    public camera:Laya.Camera;
    /*摇杆控制器*/
    private rocker:RockerView;
    /*攻击按钮控制器*/
    private attack:attackView;
    /*摇杆上一帧角度*/
    private lastAngle:number = 0;
    /*检测移动区碰撞器的射线*/
    private ray:Laya.Ray;
    /*碰撞检测信息*/
    private outHitInfo:Laya.RaycastHit;
    constructor() {
        super();
        this.ray = new Laya.Ray(new Laya.Vector3(0,0,0),new Laya.Vector3(0,-2,0));
        this.outHitInfo = new Laya.RaycastHit();
    }
    /*覆写3D组件方法，指3D对象加载组件时执行
    *home: 3D object to which this component belongs
    */
    public _load(owner:Laya.Sprite3D):void{
        //Get controller UI
        this.rocker = Example_roleControl.rocker;
        this.attack = Example_roleControl.attack;
    }
    /*覆写加载组件的3D对象实例化完成后，第一次更新时执行*/
    public _start(state:Laya.RenderState):void{
        //Retrieving the model of the bound script awaits the exemplarization of roles
        //Acquisition of inner layer models with animated components (.lh resources wrapping up the skin layer of the role when exported)
        this.roleModel = this.owner.getChildByName("girl1") as Laya.Sprite3D;
        //Model Scale
        this.roleModel.transform.localScale = new Laya.Vector3(0.8,0.8,0.8);
        //Get role animated components
        this.roleAni = this.roleModel.getComponentByType(Laya.Animator) as Laya.Animator;
        //Animation completes event listening
        this.roleAni.on(Laya.Event.COMPLETE,this,this.onComplete);
    }
    /*覆写3D组件更新方法（相当于帧循环）*/
    public _update(state:Laya.RenderState):void{
        //If it's an animated strike in an attack state (prefer to an animated strike)
        if(this.attack.isAttack){
            if(this.currentAction != "play"){
                this.play();
                //Camera moving vector
                Example_roleControl.cameraTranslate = new Laya.Vector3(0,0,0);
            }
        }
        //Do not execute the following code if the last game of animated drawing is not finished
        if(!this.aniComplete)return;
        //If the rock pole has an angle of direction,
        if(this.rocker.angle != -1){
            //Roller controls the spinal direction of the role (brain frame rocker angle - previous frame angle = this frame should rotate angle)
            this.roleModel.transform.rotate(new Laya.Vector3(0,this.rocker.angle - this.lastAngle,0),false,false);

            //Calculate the measure of movement of the role on x, z axis by radians and speed
            var speedX:number = Math.sin(this.rocker.radians) * this.speed;
            var speedZ:number = Math.cos(this.rocker.radians) * this.speed;
            //Record the angle of the role frame
            this.lastAngle = this.rocker.angle;
            //Walking Area Collision Test and not moving if not colliding with the walking area model
            //Ray Point
            var rayOrigin:Laya.Vector3 = new Laya.Vector3(0,0,0);
            //Calculation of the ray origin by role position
            Laya.Vector3.add(this.owner.transform.position,new Laya.Vector3(speedX,2,speedZ),rayOrigin);
            //Update of ray point position
            this.ray.origin = rayOrigin;

            //Physics rays and collider detection
            Laya.Physics.rayCast(this.ray,this.outHitInfo,5);
            //Returns if no collision
            if(this.outHitInfo.distance < 0)speedX = speedZ = 0;
            //Update Role Position
            this.owner.transform.translate(new Laya.Vector3(speedX,0,speedZ),false);
            //Play Walk Animation
            if(this.currentAction != "go")this.go();
        }
        else{
            //If a rocker doesn't have an angle, play the animation.
            if(this.currentAction != "stand")this.stand();
        }
        //Camera moving vector
        //Note: As a result of cloning requirements, mobile vectors are provided to the main class, updated by the master control camera.
        //If there is only a single lead, the camera can be controlled directly in the script.
        Example_roleControl.cameraTranslate = new Laya.Vector3(speedX,0,speedZ);
    }
    /*动画播放完成回调*/
    private onComplete():void{
        //Role Animation Completed
        this.aniComplete = true;
        //Play stand-to-motion if animated clip ends with a play
        if(this.roleAni.currentPlayClip.name == "play") this.stand();
    }
    /*角色行走动画*/
    public go():void{
        this.roleAni.play("go",1.4);
        this.currentAction = "go";
    }
    /*角色待机动画*/
    public stand():void{
        this.roleAni.play("stand");
        this.currentAction = "stand";
    }
    /*角色击球动画*/
    public play():void{
        this.roleAni.play("play");
        this.currentAction = "play";
        this.aniComplete = false;
    }
}
```

If the character walks, go, stands stand, attacks the play animation, when the script is added to this object, it can be controlled like a protagonist. That's the flexibility of the script

Compile and run the code to show the effect of figure 1.
