---
title: "Application examples of 3D multi-scene"
description: "LayaAir 2.x tutorial on Application examples of 3D multi-scene."
slug: "layaair-ts/3d/examples/multiscene"
draft: true
---

### Application of multi-scene

The 3D scene can not only be mixed with 2D, but also have many 3D scenes on the stage. It can also be embedded in the 2D scene, and the size and position of the scene screen can be controlled by the camera's viewport in the scene.

In the game, we often use this method, such as the role equipment attribute interface, which shows the model and animation of 3D characters. After replacing the equipment icon in the equipment bar, the role model can also be changed.

In the following example, we simulate the equipment attribute interface (Fig. 1). The function is to double-click the screen to open the equipment interface, display the 3D character waiting animation and the equipment display on the body, click and hold the title of the interface to drag the interface, and the internal 3D scenes and roles follow the movement.

![1](/zh/2.x/layaair-ts/3d-examples-multiscene-1-ab8f7356.gif)(Fig. 1) </br>



### Development Ideas and Codes

1. The background is 3D main scene, loading game scene map;

2. Create a simple Dialog type UI in the IDE (Dialog can set drags) and publish it (Figure 2). Create a RolePropView class that inherits from the UI and is set to the singleton mode (most UIs are singletons). Create another 3D scene in the interface to display roles, and set the camera viewport to be the same size or smaller as the 2D interface.

![2](/zh/2.x/layaair-ts/3d-examples-multiscene-2-802a6f5d.png)(Fig. 2) </br>

3. After the interface is added, when the mouse is pressed or moved on the interface, the camera script in the main scene fails, and the interface is removed or the mouse is not pressed on the interface. The enable property of the script component can be set.

4. Adding interface drag event monitoring, dragging interface, the camera viewport in the interface scene moves with it (otherwise the 3D scene character will be in the initial position).

The main class LayaAir3D_MultiScene code is as follows:


```typescript

class LayaAir3D_MultiScene {
    /*Game Main Camera*/
    private camera:Laya.Camera;
    /*Role Device Show Interface*/
    private roleProp:RolePropView;
    /*Main camera control script*/
    private cameraScript:CameraMoveScript;
    constructor() {
        //Initialize Engine
        Laya3D.init(1280,720,true);
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_EXACTFIT;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
        //Enable statistical information
        Laya.Stat.show();
        //Load 3D resources
        Laya.loader.create(["LayaScene_loveScene/loveScene.ls","LayaScene_girl/girl.lh"],Laya.Handler.create(this,this.on3DComplete));
    }
    private on3DComplete():void{
        //Create Scene
        var scene:Laya.Scene = Laya.Scene.load("LayaScene_loveScene/loveScene.ls");
        Laya.stage.addChild(scene);
        //Create camera to add to scene
        this.camera = new Laya.Camera();
        scene.addChild(this.camera);
        //Change camera position and direction
        this.camera.transform.translate(new Laya.Vector3(0,2,8),true);
        this.camera.transform.rotate(new Laya.Vector3(-23,0,0),true,false);
        //Add camera script and get
        this.cameraScript = this.camera.addComponent(CameraMoveScript) as CameraMoveScript;

        //Load 2D interface resources
        Laya.loader.load("res/atlas/comp.atlas",Laya.Handler.create(this,this.on2DComplete));
    }
    private on2DComplete():void{
        //Double-click stage creation character UI
        Laya.stage.on(Laya.Event.DOUBLE_CLICK,this,this.createRoleUI);
    }
    private createRoleUI():void{
        //Create role attribute UI (single case model, prevent multiple openings)
        this.roleProp = RolePropView.getInstance();
        Laya.stage.addChild(this.roleProp);
        //Interface drag event listening
        this.roleProp.on(Laya.Event.DRAG_MOVE,this,this.onDragMove);
        //The camera control script is disabled when the mouse presses the interface
        this.roleProp.on(Laya.Event.MOUSE_DOWN,this,this.onScriptFalse);
        //Interface remove or mouse lift back camera script enabled
        this.roleProp.on(Laya.Event.RECOVERED,this,this.onScriptTrue);
        Laya.stage.on(Laya.Event.MOUSE_UP,this,this.onScriptTrue);
    }
    /*Interface dragback*/
    private onDragMove():void{
        //Camera control script is disabled.
        this.onScriptFalse();
        //Cameras on the interface follow.
        this.roleProp.camera.viewport = new Laya.Viewport(this.roleProp.x,this.roleProp.y,this.roleProp.width,this.roleProp.height);
    }
    /*Camera control script enabled*/
    private onScriptTrue():void{
        //Camera control script enabled
        this.cameraScript.enable = true;
    }
    /*Camera control script is disabled.*/
    private onScriptFalse():void{
        //Camera control script is disabled.
        this.cameraScript.enable = false;
    }
}
new LayaAir3D_MultiScene;
```


The interface class RolePropView creates 3D scenes, roles and cameras internally. The reference code is as follows


```typescript

/*Role-equipment UI interface (including 3D scenes and roles)*/
class RolePropView extends ui.RolePropUI{
    /*Interface Examples*/
    private static instance:RolePropView;
    /*3D scene in interface*/
    private UIScene:Laya.Scene;
    /*Camera in interface*/
    public camera:Laya.Camera;
    /*3D role in interface*/
    private role:Laya.Sprite3D;
    /*Center stage horizontally in interface*/
    private xx:number = 0;
    /*Vertical centering of stage in interface*/
    private yy:number = 0;
    /*Role-equipment UI interface single-case approach*/
    public static getInstance():RolePropView {
        if(this.instance == null){
            this.instance = new RolePropView();
        }
        return this.instance;
    }
    constructor() {
        super();
        //Set the UI position to be displayed in the centre
        this.xx = (1280 - this.width)/2;
        this.yy = (720 - this.height)/2;
        this.pos(this.xx,this.yy);

        //3D scenes with UI
        this.UIScene = new Laya.Scene();
        this.addChild(this.UIScene);

        //In dialogue box, the mouse clicks the area triggering the drag
        this.dragArea = "0,0,520,80";

        //Create Role
        this.role = Laya.loader.getRes("LayaScene_girl/girl.lh");
        this.UIScene.addChild(this.role);
        //Change role position (not shown beyond camera view)
        this.role.transform.translate(new Laya.Vector3(0,0,0),false);

        //Create a camera
        this.camera = new Laya.Camera();
        this.UIScene.addChild(this.camera);
        //Set up camera size matching UI
        this.camera.viewport = new Laya.Viewport(this.xx,this.yy,this.width,this.height);
        //Camera position.
        this.camera.transform.translate(new Laya.Vector3(0,1.2,3),false);
        //Close button event listening
        this.btn_close.on(Laya.Event.MOUSE_DOWN,this,this.onClose);
    }
    /*Close Button Event Back*/
    private onClose():void{
        //Remove UI Interface
        Laya.stage.removeChild(this);
        //Restore UI position as centered
        this.pos(this.xx,this.yy);
        //Resume camera viewing and position.
        this.camera.viewport = new Laya.Viewport(this.xx,this.yy,this.width,this.height);
    }
}
```


Compile and run the above code, as shown in Figure 1.
