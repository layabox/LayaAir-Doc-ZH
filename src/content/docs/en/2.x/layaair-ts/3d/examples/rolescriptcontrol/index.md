---
title: "3D Character Script Control and Collision Detection"
description: "LayaAir 2.x tutorial on 3D Character Script Control and Collision Detection."
slug: "layaair-ts/3d/examples/rolescriptcontrol"
draft: true
---

### requirement analysis

This chapter mainly explains the comprehensive application of 3D engine to beginners, including the processing and loading of 3D scenes, role collision detection and control switching of animation, etc. Show developers a basic development example similar to RPG game levels.

**The basic needs are:**

1. The rocker controller controls the role to move back and forth in the scene. When the rocker controller is released, the role stops moving and standby.

2. Attack button can be switched to character attack animation by pressing the button all the time. At least once a button is clicked to play a complete attack animation. After playing the animation before, the priority of attack button is higher than that of rocker. If rocker is still pressed, mobile animation will be played and displaced after the attack stops.

3. The scene needs to be blocked. In some places, the characters can not walk. When the characters walk to the blocking area, they stop moving.

4. Clone a same role, two roles are controlled at the same time. If one of them encounters blocking stop, the other role will not be affected.

The reference effect is as follows: Fig. 1:

![1](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-1-5a079665.gif)(Fig. 1) </br>



### Analysis of Engine Technical Scheme Required

1. Rocker: Using 2D engine mouse monitoring mode, 2D engine mouse events support multi-touch, to adapt to the complex operation of mobile phones.

2. Role control: LayaAir3D engine supports component-based development model, so role control uses script component to effectively separate control from display.

3. Scene: When writing documents, the advanced terrain of 3D engine is being perfected, so the obstacles in the scene are judged by walking area Collider and ray detection temporarily.

Art can create a separate model of the walkable area of a character in a 3D scene, as shown in Figure 2. When the derivation is used, no rendering is needed, but a grid collider is added to the code. A ray is generated from the forward position of the role to detect the collision with the collider. If there is no collision information, the role can not walk, and the role with collision information can walk. Of course, you can also make a model in the non-walkable area.

When the advanced terrain function is improved, the technical documentation will be introduced in detail, and developers are recommended to use advanced terrain for better performance.

![2](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-2-cd7441a2.png)(Figure 2)</br>







### Rocker Controller and Attack Button

The loading progress page is basically the same as the interface and code in the "Technical Documents - 3D Role Switching and Animation" example, which is not explained much here.

The interface of remote pole controller and attack button is used in 2D and 3D games, and developers can refer to it. Create two interfaces in LayaAirIDE, named Rocker. UI and Attack. ui. Rocker. UI is composed of touch point pictures and background pictures. Attack. UI is composed of an attack button, which can be extended by adding other skill buttons. The interface is shown in Figures 3 and 4 below.

![3](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-3-0d674bbc.png)(Fig. 3) </br>

![4](/zh/2.x/layaair-ts/3d-examples-rolescriptcontrol-4-220ed97a.png)(Fig. 4) </br>

After IDE publishes the exported resources, the corresponding classes will be generated in the project UI folder. We build the View folder and create RockerView and AttackView classes to inherit it. We write rocker control and attack logic code in it. The examples are as follows:


```typescript

class RockerView extends ui.RockerUI{
    /*** Touch area****/
    private touchRect:Laya.Sprite;
    /*** Control central point****/
    private originPiont:Laya.Point;
    /***Rock pole x axis distance from centre ****/
    private deltaX:number;
    /*** Rolling poles at the center of the y-axis****/
    private deltaY:number;
    /*** Current multitouch id****/
    private curTouchId:number=0;
    /***Does your fingers press ****/
    private isDown:Boolean=false;
    /*♪ The angle of the pole ♪*/
    public angle:number=-1;        
    /*♪ Rocking pole's radians****/
    public radians:number=-1;
    /*** Whether the left hand is remote ****/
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
    /*Mouse to Event Resume*/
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
    /*Mouse Lift Event Back*/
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
    /*Mouse Move Event Back*/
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
    /*Whether to press the attack button*/
    public isAttack:Boolean = false;
    /*Press the multiple touch ID.*/
    private touchId:number;
    constructor() {
        super();
        //Buttons to listen to events and lift them
        this.btn_attack.on(Laya.Event.MOUSE_DOWN,this,this.onAttack);
        this.stage.on(Laya.Event.MOUSE_UP,this,this.onUp);
    }
    /*Raise Attack Button Recall*/
    private onUp(e:Laya.Event):void{
        //If the ID is the same as when you lift it, you don't attack it.
        if(e.touchId == this.touchId) this.isAttack = false;
    }
    /*Press the attack button to echo.*/
    private onAttack(e:Laya.Event):void{
        //Get id on press
        this.touchId = e.touchId;
        //Fetching EventMessage
        this.isAttack = true;
    }
}
```


### Sample main class

In the main class of the example, there is basically no logic of control, and the same is to create scenes, cameras, and roles. In the example, we will not use light, just use light mapping. It is suggested that if there is no dynamic light in the scene, developers can not add light, performance will be much higher, role shadow can use transparent mapping model.

In a scenario, we need to get the moving area model from the scenario model, which can be set as non-rendering and coded as`moveArea.meshRender.enable=false`And add Mesh Collider to it. Mesh Collider is more accurate and consistent with the model itself. The hollow area will not be detected. Of course, performance overhead will be high.

Rocker, attack button and camera movement are set to static to facilitate the use and control of role control scripts.

The main class code is as follows:


```typescript

class Example_roleControl {
    /*3D scenes*/
    private scene:Laya.Scene;
    /*3D role*/
    private role:Laya.Sprite3D;
    /*Camera 3D.*/
    public camera:Laya.Camera;
    /*Roller controller.*/
    public static rocker:RockerView;
    /*Attack button controller*/
    public static attack:attackView;
    /*Camera moving vector*/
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
    /*Loading 2D resources to complete recall*/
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
    /*Loading 3D resources to complete return*/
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
    /*Create 3D scenes*/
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
    /*Create 3D cameras*/
    private createCamera():void{
        //Example camera
        this.camera = new Laya.Camera();
        //Move the camera position.
        this.camera.transform.translate(new Laya.Vector3(0,4.5,12));
        //Set camera range (angle)
        this.camera.fieldOfView = 25;
        this.scene.addChild(this.camera);
    }
    /*Create a 3D role*/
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
    /*Frame Cycle*/
    private onFrameLoop():void{
        //Camera position change (data for role control script change)
        this.camera.transform.translate(Example_roleControl.cameraTranslate,false);
    }
}
new Example_roleControl;
```




### Role Control Script Component

Components are powerful, and scripts inherit from components. For the important attributes and methods, please refer to "Technical Documents - LayaAir3D Scripting Components"

Script component development mode provides us with another way of thinking, which is different from inheritance in that it is more flexible and changeable. It can add, remove and combine components at any time to achieve the effect we need, and it can also achieve the complete separation of control and display. Developers can try this method more often.

In this case, we use the script component approach to role control. In the script, we mainly perform the following functions.

1. Get the character animation component of the script for controlling the animation. Get the animation component in the override component _start() method.

2. Character animation, separation of walking, standby and attack methods, role animation to complete event monitoring.

3. Role collision detection. In the script updating method _update(), the role position ray collides with the walking area to determine whether the role is blocked.

4. Character updating. In the script updating method _update(), the rocker angle, attack button and character animation switching are acquired and controlled according to their attributes.

5. The displacement of the camera following the role movement is updated synchronously.

The script code is as follows:


```typescript

class RoleControlScript extends Laya.Script{
    /*Role models*/
    public roleModel:Laya.Sprite3D;
    /*Role Animation Component*/
    public roleAni:Laya.Animator;
    /*Role Current Action*/
    public currentAction:string = "stand";
    /*Whether role animation is complete*/
    public aniComplete:Boolean = true;
    /*Role move speed*/
    public speed:number = 0.04;
    /*Camera 3D.*/
    public camera:Laya.Camera;
    /*Roller controller.*/
    private rocker:RockerView;
    /*Attack button controller*/
    private attack:attackView;
    /*Rocker up a frame angle.*/
    private lastAngle:number = 0;
    /*Test the rays of the impactor in the mobile zone.*/
    private ray:Laya.Ray;
    /*Collision detection information*/
    private outHitInfo:Laya.RaycastHit;
    constructor() {
        super();
        this.ray = new Laya.Ray(new Laya.Vector3(0,0,0),new Laya.Vector3(0,-2,0));
        this.outHitInfo = new Laya.RaycastHit();
    }
    /*Overwrite 3D component method, which is implemented when a 3D object is loaded on component
    *home: 3D object to which this component belongs
    */
    public _load(owner:Laya.Sprite3D):void{
        //Get controller UI
        this.rocker = Example_roleControl.rocker;
        this.attack = Example_roleControl.attack;
    }
    /*Implementation on first update after 3D objects overlaying the load component have been exaggerated*/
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
    /*Overwrite 3D component update method (equivalent to frame loop)*/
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
    /*Animated playback complete*/
    private onComplete():void{
        //Role Animation Completed
        this.aniComplete = true;
        //Play stand-to-motion if animated clip ends with a play
        if(this.roleAni.currentPlayClip.name == "play") this.stand();
    }
    /*Activate Animation*/
    public go():void{
        this.roleAni.play("go",1.4);
        this.currentAction = "go";
    }
    /*Roles to Motion*/
    public stand():void{
        this.roleAni.play("stand");
        this.currentAction = "stand";
    }
    /*Activate Ball Animation*/
    public play():void{
        this.roleAni.play("play");
        this.currentAction = "play";
        this.aniComplete = false;
    }
}
```


If the characters have walking go, standing stand, attack play animation, when the script is added to the object, it can be controlled like the protagonist. This is the flexibility of the script.

Compile and run the code to get the demonstration effect of Figure 1.
