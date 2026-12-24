---
title: "3D multi-scene application example"
description: "LayaAir 1.x documentation for 3D multi-scene application example."
slug: "layaair-js/3d/examples/multiscene"
draft: true
---

### Multi-scene use

3D scene can not only mix and 2D, also can have more than one 3D scene on the stage, and can be embedded in 2D 3D scene, through the camera viewport in the scene to control the display size and location of the scene.

We often use it in games, such as the role of equipment attributes interface, the interface shows the role of 3D model and animation, equipment replacement equipment icon in the column, the role model can also be facelift changes.

In the next example, we have a simple simulation of the equipment property interface (Figure 1), the function is to double-click the screen to open the equipment interface, display the 3D role animation and equipment display, click and hold the interface title can drag the interface, the internal 3D scene, the role also follows the move.

![Picture 1](/zh/2.x/layaair-ts/3d-examples-multiscene-1-ab8f7356.gif)<br> （Picture 1）



### Development ideas and code

1. The background is the 3D main scene, loading the game scene map

2. Create a simple Dialog type UI in IDE (Dialog can be set drag) and publish (Figure 2). The RolePropView class is inherited from UI and is set to singleton pattern (most UI are singleton). Create add another 3D scene for displaying a character in the interface, and set the camera viewport and the 2D interface are uniform in size or smaller.

![Picture 2](/zh/2.x/layaair-ts/3d-examples-multiscene-2-802a6f5d.png)<br> （Picture 2）

3. After the interface is added, the camera script fails in the main scene when the mouse is pressed or moved on the interface, and the interface is removed or the mouse is not pressed on the interface. It can be set by the enable property of script component.

4. Add a drag event listener interface, drag interface, ViewPort interface moves follow the camera viewport scene (or 3D scene character in the first position).

The main class LayaAir3D_MultiScene reference code is as follows ：

```typescript
//Initialize Engine
Laya3D.init(1280,720,true);
//Fitting Mode
Laya.stage.scaleMode = Laya.Stage.SCALE_EXACTFIT;
Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
//Enable statistical information
Laya.Stat.show();
//Load 3D resources
Laya.loader.create(["LayaScene_loveScene/loveScene.ls","LayaScene_girl/girl.lh"],Laya.Handler.create(this,on3DComplete));

function on3DComplete(){
    //Create Scene
    var scene = Laya.Scene.load("LayaScene_loveScene/loveScene.ls");
    Laya.stage.addChild(scene);
    //Create camera to add to scene
    this.camera = new Laya.Camera();
    scene.addChild(this.camera);
    //Change camera position and direction
    this.camera.transform.translate(new Laya.Vector3(0,2,8),true);
    this.camera.transform.rotate(new Laya.Vector3(-23,0,0),true,false);
    //Add camera script and get
    this.cameraScript = this.camera.addComponent(CameraMoveScript);

    //Load 2D interface resources
    Laya.loader.load("res/atlas/comp.atlas",Laya.Handler.create(this,on2DComplete));
}
function on2DComplete(){
    //Double-click stage creation character UI
    Laya.stage.on(Laya.Event.DOUBLE_CLICK,this,createRoleUI);
}
function createRoleUI(){
    //Create role attribute UI (single case model, prevent multiple openings)
    this.roleProp = RolePropView.getInstance();
    Laya.stage.addChild(this.roleProp);
    //Interface drag event listening
    this.roleProp.on(Laya.Event.DRAG_MOVE,this,onDragMove);
    //The camera control script is disabled when the mouse presses the interface
    this.roleProp.on(Laya.Event.MOUSE_DOWN,this,onScriptFalse);
    //Interface remove or mouse lift back camera script enabled
    this.roleProp.on(Laya.Event.RECOVERED,this,onScriptTrue);
    Laya.stage.on(Laya.Event.MOUSE_UP,this,onScriptTrue);
}
/*界面拖动回调*/
function onDragMove(){
    //Camera control script is disabled.
    this.onScriptFalse();
    //Cameras on the interface follow.
    this.roleProp.camera.viewport = new Laya.Viewport(this.roleProp.x,this.roleProp.y,this.roleProp.width,roleProp.height);
}
/*摄像机控制脚本启用*/
function onScriptTrue(){
    //Camera control script enabled
    this.cameraScript.enable = true;
}
/*摄像机控制脚本失效*/
function onScriptFalse(){
    //Camera control script is disabled.
    this.cameraScript.enable = false;
}
```

Interface class RolePropView, create 3D scene, role, camera, reference code is as follows:

```typescript
var RolePropView = (function(_super){
    function RolePropView(){
        RolePropView.super(this);

        //Set the UI position to be displayed in the centre
        this.xx = (1280 - this.width)/2;
        this.yy = (720 - this.height)/2;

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
        this.btn_close.on(Laya.Event.MOUSE_DOWN,this,onClose);
    }
    Laya.class(RolePropView,"RolePropView",_super);
     /*角色装备UI界面单例方法*/
    RolePropView.getInstance = function () {
        if (this.instance == null) {
            this.instance = new RolePropView();
        }
        return this.instance;
    };
    /*关闭按钮事件回调*/
    function onClose(){
        //Remove UI Interface
        Laya.stage.removeChild(this);
        //Restore UI position as centered
        this.pos(this.xx,this.yy);
        //Resume camera viewing and position.
        this.camera.viewport = new Laya.Viewport(this.xx,this.yy,this.width,this.height);
    }
    return RolePropView;
})(ui.RolePropUI);
```

Compile and run the above code, the effect is shown in figure 1.
