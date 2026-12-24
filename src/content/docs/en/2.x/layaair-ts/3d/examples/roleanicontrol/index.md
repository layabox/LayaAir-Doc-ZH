---
title: "3D Character Switching and Animation"
description: "LayaAir 2.x tutorial on 3D Character Switching and Animation."
slug: "layaair-ts/3d/examples/roleanicontrol"
draft: true
---

### 3D case analysis and resource preparation

Through the study of technical documents, we have mastered the basic knowledge of 3D game development. Next, we will explain the comprehensive application of 3D technology through examples.

To observe the following example effect (Figure 1), which is similar to the 3D role selection interface in the game, let's first analyze the components of the 3D game world in the example.

![1](/zh/2.x/layaair-ts/3d-examples-roleanicontrol-1-4032ddcc.gif)(Fig. 1) </br>

#### Combination of 2D Interface and 3D

In this example, the UI part of the interface is edited by LayaAirIDE, including the resource loading progress page and the control UI page in the game. They are made in exactly the same way as 2D games. If you are not familiar with the editing interface of IDE, you can refer to "Technical Documents - LayaAirIDE Chapter".



#### 3D scene

In the example, the scenario model is produced and exported into FBX in 3ds max, and then imported into unty to edit. There are two main tasks:

One is to create a scene lighting map for editors, which can produce static shadows, lighting color and atmosphere between models. Therefore, it is very important to enhance the art quality of the game.

Second, edit the material of mobile advertising UV animation. It should be noted that material UV animation in 3ds Max is not supported in unty, so it needs to be made in unity.

For the method of making material UV animation unit, see "Technical Document - LayaAir 3D Engine - Animation II of LayaAir3D"



#### 3D Characters and Skeletal Animation

Both 3D character model and skeleton animation are edited and exported in 3ds max, then imported into unit to process animation clips and add animation components.

Note that when making skeletal animation in max, it is better to edit a number of actions at one time on the time axis, edit the actions separately and then make the animation by animation connection. After importing unit, erroneous actions and jitter will easily occur.

In this example, several animation links are made. After linking, there are many problems in the animation, such as jitter and intersection of models. It takes a long time to achieve the above effect.

For editing method of skeletal animation unit, see "Technical Document - LayaAir 3D Engine - Animation I of LayaAir3D"



#### 3D special effects

The halo effect is rigid animation (transform animation: rotation, displacement, zoom). It can be edited and imported into Unity in 3ds max. However, it is recommended that only 3ds Max be used to make models and animation in Unity, because in unty, animation combining material with rigid body can be made, and the effect is better.

The halo effect unit animation is similar to the process and material animation.

After the above 3D resources are produced in Unity, they are exported into four resource folders through LayaAir export tool, namely, scene resource LayaScene_scene02, two role resources LayaScene_girl and LayaScene_boy, and halo special effect resource LayaScene_effect. Copy the resources to the project H5 directory for use.



### Code Implementation of 3D Instance Function

#### Implementation of UI Interface Function

Edit the interface in IDE, and set the VaR and name attributes of the elements in the interface for code invocation, such as (Figure 2) (Figure 3).

Notice that the interface resolution is the same as the resolution set in Laya. init (), and the screen adaptation will be correct.

Resource loading progress interface ProgressBar.ui parsing

![2](/zh/2.x/layaair-ts/3d-examples-roleanicontrol-2-6560c074.png)(Fig. 2) </br>

Role Control Button Interface Control.ui Analysis

![3](/zh/2.x/layaair-ts/3d-examples-roleanicontrol-3-8271f3ae.png)(Fig. 3) </br>

After editing the above interface, resources are exported in IDE, and corresponding packaged resources and UI classes are generated in the project folder. We build two UI display control classes that inherit from them, respectively. The code is as follows:

The progress UI displays the control class ProgressView, in which we use false progress bars (otherwise, if the initial resources are small, the interface will flash by)


```typescript

class ProgressView extends ui.ProgressUI{
    private progress:number = 0;
    constructor() {
        super();
        //Frame cycle of increased progress
        Laya.timer.loop(30,this,this.onLoop);
    }
    /*Resource Load Progress Simulation (Fake Progress)*/
    private onLoop():void{
        //Increased progress
        this.progress++;
        //Up to 100% Progress
        if(this.progress > 100){
            this.progress = 100;
            this.tips.text = "游戏加载完毕，即将进入游戏...";
            //Clear all event listening, including frame loops
            Laya.timer.clearAll(this);
            //Automatically remove interface after 100% progress
            this.removeSelf();
        }
        else{
            //Update Component Show Progress
            this.pro.value = this.progress/100;
            this.tips.text = "游戏正在加载中，当前进度为："+this.progress+"%!";
        }
    }
}
```


The role control UI displays the control class ContorlView, which sends the name of the button currently clicked to the main class by event.


```typescript

class ControlView extends ui.ControlUI {
    constructor() {
        super();
        //Listen to the UI click event
        this.on(Laya.Event.MOUSE_DOWN,this,this.onClick);
    }
    private onClick(e:Laya.Event):void{
        //Sending the component name of the click
        this.event("btn_action",e.target.name);
    }
}
```


Realization of the Combination of 2D and 3D

The Scene class of 3D scene is inherited from the Sprite class of 2D display object, so it can be loaded onto the stage like a 2D display object, and its hierarchy is adjusted by setChildIndex () method to deal with its occlusion relationship with the upper and lower layers of background and interface.

In this example, the resource loading progress interface and the role control interface need to be set to the upper level of the 3D scene. We can use the above method to achieve the code of Laya. stage. setChildIndex (scene, 0). The code of loading interface and scene in the main class is as follows:


```typescript

class Example_roleChange {
    /***** 3D scene***/
    private scene: Laya.Scene;
    /***** Role Control Interface** ****/
    private control: ControlView;
    /***** Role resource array *****/
    private roleArray: Array<any> = ["LayaScene_girl/girl.lh", "LayaScene_boy/boy.lh"];

    constructor() {
        //Initialize Engine
        Laya3D.init(1280, 720, true);
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_EXACTFIT;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Load 2D interface resources
        Laya.loader.load(["res/atlas/comp.atlas","res/atlas/myAssets.atlas"], Laya.Handler.create(this, this.onUIComplete));
    }
    /*When interface resources are loaded*/
    private onUIComplete(): void {
        //Load 3D scenes and role resources (Resources suffix to create default 3D display object type)
        Laya.loader.create([{ url: "LayaScene_scene02/scene02.ls" },
        { url: this.roleArray[0] }, { url: this.roleArray[1] },
        { url: "LayaScene_effect/effect.lh" }
        ], Laya.Handler.create(this, this.onSceneOK));
        //Create a role control interface
        this.control = new ControlView();
        Laya.stage.addChild(this.control);
        //Create Resource Load Interface
        var assetLoad: ProgressView = new ProgressView();
        Laya.stage.addChild(assetLoad);
    }
    /**
     * Recall when the scene role is loaded
     */
    private onSceneOK(): void {
        //Create Load Scene
        this.scene = Laya.loader.getRes("LayaScene_scene02/scene02.ls");
        Laya.stage.addChild(this.scene);
        //Set scene at the end of 2D interface (bottom floor zero)
        Laya.stage.setChildIndex(this.scene, 0);
        //Create a camera (Wide Ratio, Close Cut, Remote Cut)
        var camera: Laya.Camera = new Laya.Camera(0, 0.1, 1000);
        //Load to scene
        this.scene.addChild(camera);
        //Move the camera position.
        camera.transform.position = new Laya.Vector3(-3, 1.5, 6);
        //Rotate camera angle.
        camera.transform.rotate(new Laya.Vector3(-6, 0, 0), true, false);
        //Set camera range (angle)
        camera.fieldOfView = 33;
    }
}
new Example_roleChange;
```


By compiling and running the above code, we can see that after the end of the resource interface, there is a 3D scene, and the control interface is above the 3D scene.

There is material UV animation in 3D scene. After loading. ls, the animation will be loaded and played automatically. If you need to control the animation, you can press the character's animation control mode, first get the animation component, then control it through the animation component.



#### Creation and Control of 3D Characters

The most important thing in character animation control is to acquire the animation components, because the preload is used in this case, so the role can be created directly from the role model.

Tips: If you don't use preloading, use Sprite. load () to load asynchronously directly. You need to add listening resources to load events before you can get the animation components, otherwise you will report an error.

##### Create roles:

In the main class, add the global attributes related to roles, including current role resources, current role animation components, current role action names, and add the method of creating roles. The code is as follows:


```typescript

class Example_roleChange {
    /***** 3D scene***/
    private scene: Laya.Scene;
    /*3D role*/
    private role3D:Laya.Sprite3D;
    /***** Role Control Interface** ****/
    private control: ControlView;
    /***** Role resource array *****/
    private roleArray: Array<any> = ["LayaScene_girl/girl.lh", "LayaScene_boy/boy.lh"];
    /*Role Resources in the Current Scene*/
    private currentRole:string = "LayaScene_girl/girl.lh";
    /*Current Role Animation Component*/
    private roleAni:Laya.Animator;
    /*Current Role Action Name*/
    private currentActive:string = "stand";
    /*3D special effects*/
    private effect3D:Laya.Sprite3D;
    constructor() {
        //Initialize Engine
        Laya3D.init(1280, 720, true);
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_EXACTFIT;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Load 2D interface resources
        Laya.loader.load(["res/atlas/comp.atlas","res/atlas/myAssets.atlas"], Laya.Handler.create(this, this.onUIComplete));
    }
    /*When interface resources are loaded*/
    private onUIComplete(): void {
        //Load 3D scenes and role resources (Resources suffix to create default 3D display object type)
        Laya.loader.create([{ url: "LayaScene_scene02/scene02.ls" },
        { url: this.roleArray[0] }, { url: this.roleArray[1] },
        { url: "LayaScene_effect/effect.lh" }
        ], Laya.Handler.create(this, this.onSceneOK));
        //Create a role control interface
        this.control = new ControlView();
        Laya.stage.addChild(this.control);
        //Create Resource Load Interface
        var assetLoad: ProgressView = new ProgressView();
        Laya.stage.addChild(assetLoad);
    }
    /**
     * Recall when the scene role is loaded
     */
    private onSceneOK(): void {
        //Create Load Scene
        this.scene = Laya.loader.getRes("LayaScene_scene02/scene02.ls");
        Laya.stage.addChild(this.scene);
        //Set scene at the end of 2D interface (bottom floor zero)
        Laya.stage.setChildIndex(this.scene, 0);
        //Create a camera (Wide Ratio, Close Cut, Remote Cut)
        var camera: Laya.Camera = new Laya.Camera(0, 0.1, 1000);
        //Load to scene
        this.scene.addChild(camera);
        //Move the camera position.
        camera.transform.position = new Laya.Vector3(-3, 1.5, 6);
        //Rotate camera angle.
        camera.transform.rotate(new Laya.Vector3(-6, 0, 0), true, false);
        //Set camera range (angle)
        camera.fieldOfView = 33;

        //Create Role
        this.createRole3D();
    }
    /*Create role and get animation components*/
    private createRole3D():void{
        //Create Role
        this.role3D = Laya.loader.getRes(this.currentRole);
        //Retrieve role animated components (.lh formatting uses scene as a layer of Sprite3D exported, so components are on sub-objects)
        this.roleAni = (this.role3D.getChildAt(0) as Laya.Sprite3D).getComponentByType(Laya.Animator) as Laya.Animator;
        //Listen to Animation Finish
        this.roleAni.on(Laya.Event.COMPLETE,this,this.onAniComplete);
        //Plays the current action of the last role
        this.roleAni.play(this.currentActive);
        //Role Position
        this.role3D.transform.position = new Laya.Vector3(-3,0,1);
        this.scene.addChild(this.role3D);
    }
    /*Recall when the animation is finished*/
    private onAniComplete():void{
        //If the current finished animated clip is called "play"
        if(this.roleAni.currentPlayClip.name == "play"){
            //Play action animated after hitting.
            this.roleAni.play("ready");
            this.currentActive = "ready";
        }
    }
}
new Example_roleChange;
```


In the above code, we also add callbacks after animation playback.`this.roleAni.on(Laya.Event.COMPLETE,this,this.onAniComplete);`, which is basically the same as 2D animation. It refers to the scheduling after an animation clip is played. You can judge which animation has been completed by the current animation clip name currentplayclip.name, which is convenient for developers to edit the game logic.



##### Character animation control

Role control is controlled by clicking on buttons in UI. We add monitor event callback of control interface in main class.`this.control.on("btn_action",this,this.onBtnAction)`Control roles.

The role switching method is to change the role resource and recreate it. However, when Laya. loader. create () loads the resource, the role has been created according to the type and put into the object pool. Therefore, when the role switching method createRole3D () is called repeatedly, there is no need to worry about the performance problem, it will be created directly from the object pool.

Animation switching mainly through animation components to play, stop, switch action. The code modifications are as follows:


```typescript

/*When interface resources are loaded*/
private onUIComplete(): void {
  ......
  //Create a role control interface
  this.control = new ControlView();
  Laya.stage.addChild(this.control);
  //Listening interface button information
  this.control.on("btn_action", this, this.onBtnAction);
  ......
}
  /*Control interface action listening back
     action:当前执行的控制名称
    */
  private onBtnAction(action: string): void {
    if (action == "change") {
      //Toggle Roles
      this.changeRole();
    } else if (action == "playAni") {
      //Play the current action
      this.roleAni.play(this.currentActive);
    }else if(action == "stopAni"){
      //Stop Animation
      this.roleAni.stop();
    }else if(action == "stand"||action == "go"||action == "ready"||action == "play"){
      //Play Action
      this.roleAni.play(action);
      this.currentActive = action;
    }
  }
  /*Toggle Roles*/
  private changeRole():void{
    //Remove Role
    this.role3D.removeSelf();
    //Remove all events listening
    this.roleAni.offAll();
    //Current Role Index
    var index:number = this.roleArray.indexOf(this.currentRole);
    //Next role
    index++;
    if(index>this.roleArray.length-1){
      index = 0;
    }
    this.currentRole = this.roleArray[index];
    //Create Role
    this.createRole3D();
  }
  /**
     * Recall when the scene role is loaded
     */
  private onSceneOK(): void {
    //Create Load Scene
    this.scene = Laya.loader.getRes("LayaScene_scene02/scene02.ls");
    Laya.stage.addChild(this.scene);
    //Set scene at the end of 2D interface (bottom floor zero)
    Laya.stage.setChildIndex(this.scene, 0);
    //Create a camera (Wide Ratio, Close Cut, Remote Cut)
    var camera: Laya.Camera = new Laya.Camera(0, 0.1, 1000);
    //Load to scene
    this.scene.addChild(camera);
    //Move the camera position.
    camera.transform.position = new Laya.Vector3(-3, 1.5, 6);
    //Rotate camera angle.
    camera.transform.rotate(new Laya.Vector3(-6, 0, 0), true, false);
    //Set camera range (angle)
    camera.fieldOfView = 33;

    //Create Role
    this.createRole3D();
  }
```




#### Creation of special effects animation

Special effects animation calls are fairly simple. We don't need to control it here, so we can load it directly into the foot of the character. The code is as follows:


```typescript

/*Create special effects*/
private createEffect3D():void{
  //Create special effects
  this.effect3D = Laya.loader.getRes("LayaScene_effect/effect.lh");
  this.scene.addChild(this.effect3D);
  //Special Effects Location
  this.effect3D.transform.position = new Laya.Vector3(-3,0.01,1.2);
  //Emergence
  this.effect3D.transform.localScale = new Laya.Vector3(0.15,0.15,0.15);
}
```


After compiling and running, the effect is shown in Figure 1.



#### The final code of the main class


```typescript

class Example_roleChange {
    /***** 3D scene***/
    private scene: Laya.Scene;
    /*3D role*/
    private role3D: Laya.Sprite3D;
    /***** Role Control Interface** ****/
    private control: ControlView;
    /***** Role resource array *****/
    private roleArray: Array<any> = ["LayaScene_girl/girl.lh", "LayaScene_boy/boy.lh"];
    /*Role Resources in the Current Scene*/
    private currentRole: string = "LayaScene_girl/girl.lh";
    /*Current Role Animation Component*/
    private roleAni: Laya.Animator;
    /*Current Role Action Name*/
    private currentActive: string = "stand";
    /*3D special effects*/
    private effect3D: Laya.Sprite3D;
    constructor() {
        //Initialize Engine
        Laya3D.init(1280, 720, true);
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_EXACTFIT;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;

        //Load 2D interface resources
        Laya.loader.load(["res/atlas/comp.atlas", "res/atlas/myAssets.atlas"], Laya.Handler.create(this, this.onUIComplete));
    }
    /*When interface resources are loaded*/
    private onUIComplete(): void {
        //Load 3D scenes and role resources (Resources suffix to create default 3D display object type)
        Laya.loader.create([{ url: "LayaScene_scene02/scene02.ls" },
        { url: this.roleArray[0] }, { url: this.roleArray[1] },
        { url: "LayaScene_effect/effect.lh" }
        ], Laya.Handler.create(this, this.onSceneOK));
        //Create a role control interface
        this.control = new ControlView();
        Laya.stage.addChild(this.control);
        //Listening interface button information
        this.control.on("btn_action", this, this.onBtnAction);
        //Create Resource Load Interface
        var assetLoad: ProgressView = new ProgressView();
        Laya.stage.addChild(assetLoad);
    }
    /*Control interface action listening back
     action:当前执行的控制名称
    */
    private onBtnAction(action: string): void {
        if (action == "change") {
            //Toggle Roles
            this.changeRole();
        } else if (action == "playAni") {
            //Play the current action
            this.roleAni.play(this.currentActive);
        } else if (action == "stopAni") {
            //Stop Animation
            this.roleAni.stop();
        } else if (action == "stand" || action == "go" || action == "ready" || action == "play") {
            //Play Action
            this.roleAni.play(action);
            this.currentActive = action;
        }
    }
    /*Toggle Roles*/
    private changeRole(): void {
        //Remove Role
        this.role3D.removeSelf();
        //Remove all events listening
        this.roleAni.offAll();
        //Current Role Index
        var index: number = this.roleArray.indexOf(this.currentRole);
        //Next role
        index++;
        if (index > this.roleArray.length - 1) {
            index = 0;
        }
        this.currentRole = this.roleArray[index];
        //Create Role
        this.createRole3D();
    }
    /**
     * Recall when the scene role is loaded
     */
    private onSceneOK(): void {
        //Create Load Scene
        this.scene = Laya.loader.getRes("LayaScene_scene02/scene02.ls");
        Laya.stage.addChild(this.scene);
        //Set scene at the end of 2D interface (bottom floor zero)
        Laya.stage.setChildIndex(this.scene, 0);
        //Create a camera (Wide Ratio, Close Cut, Remote Cut)
        var camera: Laya.Camera = new Laya.Camera(0, 0.1, 1000);
        //Load to scene
        this.scene.addChild(camera);
        //Move the camera position.
        camera.transform.position = new Laya.Vector3(-3, 1.5, 6);
        //Rotate camera angle.
        camera.transform.rotate(new Laya.Vector3(-6, 0, 0), true, false);
        //Set camera range (angle)
        camera.fieldOfView = 33;

        //Create Role
        this.createRole3D();
        //Create special effects
        this.createEffect3D();
    }
    /*Create special effects*/
    private createEffect3D(): void {
        //Create special effects
        this.effect3D = Laya.loader.getRes("LayaScene_effect/effect.lh");
        this.scene.addChild(this.effect3D);
        //Special Effects Location
        this.effect3D.transform.position = new Laya.Vector3(-3, 0.01, 1.2);
        //Emergence
        this.effect3D.transform.localScale = new Laya.Vector3(0.15, 0.15, 0.15);
    }
    /*Create role and get animation components*/
    private createRole3D(): void {
        //Create Role
        this.role3D = Laya.loader.getRes(this.currentRole);
        //Retrieve role animated components (.lh formatting uses scene as a layer of Sprite3D exported, so components are on sub-objects)
        this.roleAni = (this.role3D.getChildAt(0) as Laya.Sprite3D).getComponentByType(Laya.Animator) as Laya.Animator;
        //Listen to Animation Finish
        this.roleAni.on(Laya.Event.COMPLETE, this, this.onAniComplete);
        //Plays the current action of the last role
        this.roleAni.play(this.currentActive);
        //Role Position
        this.role3D.transform.position = new Laya.Vector3(-3, 0, 1);
        this.scene.addChild(this.role3D);
    }
    /*Recall when the animation is finished*/
    private onAniComplete(): void {
        //If the current finished animated clip is called "play"
        if (this.roleAni.currentPlayClip.name == "play") {
            //Play action animated after hitting.
            this.roleAni.play("ready");
            this.currentActive = "ready";
        }
    }
}
new Example_roleChange;
```
