---
title: "Scene management"
description: "LayaAir 3.0 continues to use the 2.0 development ideas for componentization, scripting, and scene management development. The project uses Scene management to manage scenes. LayaAir has made a series of solutions for Scene, so that developers do not need to consider scenes, levels, and pages. For resource and memory management, you only need to simply call the interface and manage the scene, and leave the rest to the engine. You only need to focus on game logic development."
slug: "basics/common/scene"
---

LayaAir 3.0 continues to use the 2.0 development ideas for componentization, scripting, and scene management development. The project uses Scene management to manage scenes. LayaAir has made a series of solutions for Scene, so that developers do not need to consider scenes, levels, and pages. For resource and memory management, you only need to simply call the interface and manage the scene, and leave the rest to the engine. You only need to focus on game logic development.

In the 2.0 project development, whether you are creating a scene Scene, page View, dialog box Dialog, or 3D scene scene3d, the file type and suffix are all scene. However, the division of scenes in 3.0 is different, and it is no longer a unified suffix scene method.



<span id="一ide中的场景"></span>

## 1. Scenarios in IDE

<span id="11-新建场景"></span>

### 1.1 Create a new scene

Use the IDE to create a new 3D project, create a scene in the IDE, and save it. By default, it will be saved as Scene1.ls in the assets directory. As shown in the animation 1-1

<img src="/zh/3.0/basics/common-scene-1-1.webp" style="zoom:50%;" />  

(Animation 1-1) 

Open the assets directory through the resource manager, and you can see that the suffix of Scene1 is the ls file. The difference between this scene ls file and 2.0 is that it includes the Scene3D scene and the Scene2D scene. As shown in Figure 1-2

<img src="/zh/3.0/basics/common-scene-1-2.png" alt="1-2" style="zoom:50%;" /> 

(Figures 1-2)

`Scene3D`: Edit the root node of 3D scenes to provide a detailed understanding of the operation and use of 3D scenes by reference to the [3D Scene Editors Basic Interactions](/ide/sceneeditor/basic/) and [3D Environment Settings](/ide/sceneeditor/environment/) documents, as shown in figures 1-3

<img src="/zh/3.0/basics/common-scene-1-3.png" style="zoom:50%;" />

(Figures 1-3)

`Scene2D`: Edit the root node of 2D scenes to provide a detailed understanding of the operation and code use of 2D scenes by reference to the ["UI Editor Basic Interactions"](/ide/uieditor/basic/) and [UI Run-time](/ide/uieditor/runtime/) documents, as shown in figures 1-4

<img src="/zh/3.0/basics/common-scene-1-4.png" style="zoom:50%;" /> 

(Figures 1-4)

**But what's important is that in the same IDE scenes, 3D and 2D are supported.**



<span id="12-场景划分"></span>

### 1.2 Scene division

What if the developer only needs a 3D scene or a 2D scene for a certain scene?

- For only 2D scenes, click on Scene3D, click on right-click to delete, so the rest of the scene is a simple Scene2D scene, as shown in figures 1-5.

<img src="/zh/3.0/basics/common-scene-1-5.png" style="zoom:50%;" />                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        

(Figures 1-5)

- For only 3D scenes, it can be seen that Scene2D cannot be deleted, as shown in figure 1-6.

<img src="/zh/3.0/basics/common-scene-1-6.png" style="zoom:50%;" /> 

(Figures 1-6)

The reason why it could not be deleted is because Scene2D has a very important property `Auto Destroy At Closed`

As long as Scene2D is not edited, Scene2D is just a Sprite node with attributes and will not have any impact on the 3D scene.



<span id="13-autodestroyatclosed属性"></span>

### 1.3 autoDestroyAtClosed attribute

```typescript
/**Whether to destroy automatically (destruction of node and use of resources) when the scene is closed by default is false*/
autoDestroyAtClosed: boolean = false;
```

When ticking `Auto Destroy At Closed`, the scene closes and automatically calls the Destroy() method of destroying the scene



<span id="14-mousethrough属性"></span>

### 1.4 mouseThrough attribute

The other propity is `Mouse Through`, the default is checked.

Since both 2D scenes and 3D scenes can receive mouse events, there may be conflicts at this time.

If ticking `Mouse Through`, Script events under Scene2D and so on onMouseClick will not respond and will be passed on to Scene3D

If not checked `Mouse Through` Script incidence under Scene2D onMouseClick I'll be back.



<span id="二代码中使用"></span>

## 2. Used in code

<span id="21-场景类"></span>

### 2.1 Scene class

```typescript
/**
 * Scenes, scene creation, loading, destruction, etc.
 * The scene is removed from nonee and will not be recycled by automatic garbage mechanisms. If you want to recycle, call the destroy interface and view the list of scenes that have not been destroyed through unDestroyed Scenes compliance.
 */
export class Scene extends Sprite {
    /**Creates a list of scenes that have not been destroyed, facilitates access to a list of scenes that have not been destroyed, facilitates memory management, Ben Superty read-only, please do not directly modify*/
    static readonly unDestroyedScenes: Set<Scene> = new Set();

    /**Whether to destroy automatically (destruction of node and use of resources) when the scene is closed by default is false*/
    autoDestroyAtClosed: boolean = false;
    _scene3D: any;
```

The scene class first inherits from Sprite, which is itself a Scene2D node. Editing the 2D interface actually means adding 2D sub-node components under it. The attribute _scene3D is used to manage Scene3D, which is associated with the corresponding Scene2D and Scene3D in the IDE.



<span id="22-打开场景"></span>

### 2.2 Open the scene

<span id="1基础使用"></span>

#### 1. Basic use 

First, let’s take a look at the most basic usage of the scene class, opening a scene

```typescript
    /**
     * Load and open scene
     * @param url scene address
     * @paramcloseOther Whether to close other scenes by default to True, [note] closed scenes, if not set autoDestroyAtClosed=True, resources may not be recycled and will need to be manually recovered
     * The parameters for opening the page will be passed on to the onOpened method (optional)
     * @paramcomplete Opens the echo and returns the scene example (optional)
     * @paramprogress Loading Progress Back (optional)
     */
    static open(url: string, closeOther?: boolean, param?: any, complete?: any, progress?: any): Promise<Scene> {
        if (typeof (complete) === "function") {
            progress = complete;
            complete = null;
        }
        if (typeof (param) === "function") {
            complete = param;
            param = null;
        }

        if (progress instanceof Handler) {
            let h = progress;
            progress = (value: number) => h.runWith(value);
        }

        return Scene._load(url, progress).then(scene => {
            scene.open(closeOther, param);

            if (complete instanceof Handler)
                complete.runWith(scene);
            else if (complete)
                complete(scene);

            return scene;
        });
    }
```

<img src="/zh/3.0/basics/ide-usescene-1.png" alt="image-20221103165707451" style="zoom:25%;" />        

(Figure 2-1)

For example, create a scene named OpenScene and save it in the assets path uiDemo/page/OpenScene.ls. You can open the scene like this in the code without closing other scenes.

```typescript
Laya.Scene.open("uiDemo/page/OpenScene.ls", false);
```

You can also open a UI implemented by a prefab, such as code

```typescript
Laya.Scene.open("dailog.lh");
```

The running effect is shown in the animation 2-2

<img src="/zh/3.0/basics/common-scene-2-2.webp" alt="2-2" style="zoom: 25%;" />

(Animation 2-2)



<span id="2传参与接收参数"></span>

#### 2. Pass and receive parameters

The project includes two scenes, Scene.ls and Msg.ls, which can be passed through the Scene scenes `Laya.Scene.open` with parameters to the Msg scene, with the following codes:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type: Laya.Button })
    public uiBtn: Laya.Button;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {

        this.uiBtn.on(Laya.Event.CLICK, this, () => {
            //Open the Msg scene after clicking
            Laya.Scene.open("Msg.ls", false, { "text": "点击成功！" });
        });
    }

}
```

Among them, the Scene scene has a Button component, which needs to be dragged into the property entrance exposed by @property in the IDE.

The parameter data passed from the Scene scene is `{ "text": "点击成功！" }`, and in the Runtime of the Msg scene, the method `onOpened` accepts the input parameter, and the value `param.text` is the text " Click successful!", code as follows:

```typescript
const { regClass } = Laya;
import { MsgRTBase } from "./MsgRT.generated";

@regClass()
export class MsgRT extends MsgRTBase {
    
    onOpened(param: any): void {
        console.log(param.text);
    }
}
```

In this way, when you click the Button in the Scene scene, the log "Click successful!" will be printed, and the effect is as shown in the animation 2-3:

![2-3](/zh/3.0/basics/common-scene-2-3.webp)

(Animation 2-3)



<span id="23-关闭场景"></span>

### 2.3 Close scene

<span id="1关闭指定的场景"></span>

#### 1. Close the specified scene

```typescript
/**
 * Based on the address, close the scene (including the dialog box)
 * @param url scene address
 * @param name If name is not empty, name must be the same to close
 * @return returns whether to close successfully and if url cannot find it, not successfully
*/
static close(url: string, name?: string): boolean {
```

For example, you can close a scene by passing in the specified address parameter.

```typescript
Laya.Scene.close("uiDemo/page/OpenScene.ls");
```



<span id="2关闭当前场景"></span>

#### 2. Close the current scene

`this.close()`

<img src="/zh/3.0/basics/ide-usescene-5.png" alt="image-20221103174431210" style="zoom: 50%;" /> 

(Figures 2-4)

Runtime is a convenient way to use `this.close()` To close the scene.



<span id="3关闭所有场景不包括dialog"></span>

#### 3. Close all scenes (excluding dialog)

```typescript
/**
 * Closes all scenes, not the dialogue box, and if close, use Dialog.closeAll()
 * [Note:] The closed scene, without the setup of autoDestroyAtRemoved=true, may not be recycled and require manual recovery.
*/
static closeAll(): void {
```



<span id="4关闭后调用的生命周期方法"></span>

#### 4. Life cycle method called after closing

```typescript
/**
 * Call this method after closure is completed (executed when animation is completed if there is animated closure)
 * @param type If click on the default close button to trigger, enter the name of the closing button, otherwise it is null.
 */
onClosed(type: string = null): void {
}
```

 The Runtime class of the scene will be called when the scene is closed. `onClosed()` Methods, within which resources can be released



<span id="24-场景的加载页面"></span>

### 2.4 Scene loading page

 `Laya.Scene.setLoadingPage(loadPage: Sprite)`

Set the loading interface. The engine will delay opening the loading interface after calling the open method, and close the loading interface after the page is added to the stage.

 `Laya.Scene.showLoadingPage(param: any = null, delay: number = 500)`

Displays the loading interface, opens the parameter, and in the case of scene it is passed on to the `onOpened` method. Delayed opening time, default 500 ms

 `Laya.Scene.hideLoadingPage(delay: number = 500)` 

Hide the loading interface and delay the closing time, the default is 500 milliseconds.



For example, if you want to open a new scene and use the loading page, first define a script code and add the Laya.Prefab attribute that may be dragged into the loading scene. The code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    @property({ type: Laya.Prefab })
    private loadingScenePrefab: Laya.Prefab;

    private loadingScene: Laya.Node;

    constructor() {
        super();
    }

    /**
     * Only one execution before the first execution of the update.
     */
    onStart(): void {
        //Create a Loading scene
        this.loadingScene = this.loadingScenePrefab.create();
        //Set up Loading scenes
        Laya.Scene.setLoadingPage(this.loadingScene as Laya.Sprite);
        //Manually call to show the Loading scene
        Laya.Scene.showLoadingPage(this.loadingScene);
        Laya.timer.once(3000,this,()=>{
            //3 Jump to Game scene in a second.
            Laya.Scene.open("Game.ls");
        })
    }

}
```

Under the open scene Scene.ls, hang up the script and drag in Loading.lh as the scene.

![2-5](/zh/3.0/basics/common-scene-2-5.png)

(Figures 2-5)

In this way, the Loading scene can be used as the loading scene.



<span id="25-销毁和垃圾回收"></span>

### 2.5 Destruction and garbage collection

```typescript
/**
 * Disable scenes (including dialogue boxes) by address
 * @param url scene address
 * @param name If name is not empty, name must be the same to close
 * @return returns destruction success or failure if url cannot find it
*/
static destroy(url: string, name?: string): boolean {
```

```typescript
/**
 * Destroys resources that are not currently used, and this function ignores the resources of rock=true.
*/
static gc(): void {
    Resource.destroyUnusedResources();
}
```

The code is used as follows:

```
Laya.Scene.destroy("scene.ls");
Laya.Scene.gc();
```

