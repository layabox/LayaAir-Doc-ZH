---
title: "Project entry description"
slug: "basics/ide/entry"
---

> Author: Charlie, Monxing
>

The project entry is the first place where the project is executed after the engine is initialized.

For large projects, it is usually the entry point for resource preloading and global initialization. For micro products that do not require preloading, it is usually the main interface and global entry logic.

<span id="一启动场景"></span>

## 1. Startup scene

<span id="11-layaair20用户必看入口变了"></span>

### 1.1 A must-read for LayaAir2.0 users, the entrance has changed

In the LayaAir2.x engine, the Main class is used as the entry class of the project, so the initial configuration of some engines can only be set through code in the entry class (Figure 1-1).

<img src="/zh/3.0/basics/ide-entry-1-1.png" alt="image-20221227201757905" style="zoom:50%;" />

(Figures 1-1)

Starting with LayaAir 3.0, to simplify the workflow, the project no longer uses an entry class. Instead, the entry is a custom component script or UI runtime attached to the **startup scene**.

Starting with the official version of 3.2.0, **Add settings to start the script to allow the developer custom set its own game start-up entrance** to allow more flexible controls on the start-up of the game.

In other words, the initial configuration of the engine will be completed only if it is visualized in IDE.



<span id="12-设置启动场景"></span>

### 1.2 Set startup scene

LayaAir 3.x Engines can only set the start-up scene in IDE as the entry to the project. If you need to initialize the global configuration of the engine, you can configure it directly in the IDE Project Settings. If you need a code logic, you can perform the code logic if you want a script connection to the scene.

In this section, we first introduce how to set up the startup scene.

We open the `File` navigation menu on the `Build and Publish` panel. As shown in figure 1-2,

 ![1-2](/zh/3.0/basics/ide-entry-1-2.png)

(Figures 1-2)

`Build and Publish` Panel.`Startup Scene` The start-up scenario for the specified project is shown in figures 1-3.

 ![1-3](/zh/3.0/basics/ide-entry-1-3.png) 

(Figures 1-3) 

Developers can select a scene file in the pop-up panel and designate it as the startup scene. The operation is as shown in the animation 1-4.

![1-4](/zh/3.0/basics/ide-entry-1-4.webp) 

(Animation 1-4) 

<span id="13-项目入口之前的引擎配置项"></span>

### 1.3 Engine configuration items before project entry 

Before executing the project entrance, developer can also configure some engine initialization settings, such as graphs 1-5, and we can open the `Project Settings` panel and configure it directly in the engine options.

![1-5](/zh/3.0/basics/ide-entry-1-5.png) 

(Figures 1-5) 

Specific parameter setting instructions, see document [Project Settings](/basics/ide/projectsettings/).

<span id="14-预览运行的入口设置"></span>

### 1.4 Entry settings for preview operation

After the startup scene is released online in the build release, it is undoubtedly the first to be loaded and displayed as the entrance to the project.

But in the project,**preview and run**Sometimes we do not want the start-up scenario to be prioritized when debugging, which will make the debugging process very long.

So, click on the lower arrows in the red circle 1-6, click on the button, and you can click on the button.`Startup Scene` Or...`Current Scene` As preview and run**Entrance**。

![](/zh/3.0/basics/ide-game-1-5.png) 

(Figures 1-6) 

> The current scenario is the scene that is currently open for editing in IDE.

<span id="15-启动脚本"></span>

### 1.5 Start Script

Start scenes are set in the build public panel, and after preview and run entry has been selected, the developer can set up**Start Script**. It can be used to customize the entrance.**Replace startup scene**And it's self-determined how much logic it's going to take before the scene starts, and when it's going to open.

![1-7](/zh/3.2/basics/ide-entry-1-7.png)

(Figures 1-7)

This script needs to export a function called main. The engine initializes and calls it directly. The default scenario is no longer open. The developer decides to open it in the entry function. The code example is as follows:

```typescript
export async function main() {
    console.log("Hello LayaAir!");
}
```

If the developer does not use the start-up screen as an entry, it is also possible to use the start-up scene as an entry point, as set in section II below.



<span id="二入口的逻辑脚本"></span>

## 2. Entry logic script

From the normal process, the code logic must follow the entry scene and implement the corresponding logic by activating the entry scene and the life cycle approach of the engine, which is added to the stage, etc.

For the 3D root node Scene3D of the scene, the only scripts that can be bound are custom component scripts. The 2D root node of the scene, Scene2D, can also bind UI component scripts in addition to custom component scripts.

> For the distinction between custom component and UI userscript, please consult the relevant document, which describes only the core process at the project entrance.
>
> Custom component compt (deficit exposure property, event approach, life cycle approach, etc.) please refer [Entity Component SystemECS](/basics/common/component/)
>
> UI component script (relations to UI component, differences to custom component script, etc.) [UI Succession Category](/ide/uieditor/runtime/)



<span id="21-自定义组件脚本的基础使用流程"></span>

### 2.1 Basic usage process of custom component scripts

**Custom** inherits from the Laya.Script category, defining the component event approach and its own life-cycle approach.

Motionchart 2-1 shows how to add a custom component competit to Scene2D node. In `Inspector` Panel, click `Add Component`->`New Script`, and then rename the script to create (aaa in the figure), and click `Create and Add` You can create the script.

![2-1](/zh/3.0/basics/ide-entry-2-1.webp)

(Animation 2-1)

 According to the custom component script aaa.ts added in the above animation, a script template class named aaa is generated, as shown in Figure 2-2. Just write the code directly in the script.

![2-2](/zh/3.0/basics/ide-entry-2-2.png) 

(Figures 2-2)

> [!Tip]
>
> Use specific document for reference [Entity Component SystemECS](/basics/common/component/)



<span id="22-ui组件脚本"></span>

### 2.2 UI component script

In addition to custom component scripts, UI component scripts can also be used as the logic code for project entry.

> UI component is used mainly for 2D scenes where there are more node times to manage, and applications where parameters (e.g. dynamic tips for windows, etc.) need to be passed on to the scene when it is opened.
>
> UI component can be used either independently or in conjunction with the component compt.

**UI component  script** Added to the `Runtime` portal as shown in figure 2-3. Also, only in the Schene2D node or 2D prefab panel of the scene `Inspector`

![2-3](/zh/3.0/basics/ide-entry-2-3.png) 

(Figures 2-3)

> 2D prefab has an UI running while root node is running.

Here's the example of Scene2D node, which describes the way UI component screent is created. In `Runtime` Property input box**Mouse duble-click**Operation, IDE will pop window tips to create UI copont script files, default is `RuntimeScript.ts`, the developer can rename it, for example by clicking on the bbb shown in moving diagrams 2-5 `Save` You can create the script.

![2-5](/zh/3.0/basics/ide-entry-2-5.webp)

(Animation 2-5)

> It is recommended to learn from the custom component and its use before learning from the UI component script.



<span id="三自定义初始化"></span>

## 3. Custom initialization

Because of the previous process, the engine was initialized first, and then the entry scene was loaded and started. However, in some special cases, developers may need to execute some logic before engine initialization, for example, they need to determine different operating environments in advance.

So we also provide a custom code process, the logic to be implemented prior to the initialization of the `Laya.addBeforeInitCallback` definition engine, the logic to be implemented after the initialization of the `Laya.addAfterInitCallback` definition engine.

For example, when developing a project, an `Main.ts` is automatically generated, adding the following code:

```typescript
// Perform custom logic before engine initialization (this method is called before Laya.init)
Laya.addBeforeInitCallback(() => {
    console.log("before init");
});


// Implement custom logic after engine initialization (this method is called after Laya.init)
Laya.addAfterInitCallback(()=>{
    console.log("after init");
});


const { regClass, property } = Laya;
@regClass()
export class Main extends Laya.Script {

    onStart() {
        console.log("Game start");
    }
}
```

It should be noted that you need to ensure that the script file where these codes are located is referenced in the scene, otherwise the unused code in the project will be eliminated when the version is released, and it will be invalid.

**Note: This subsection is not recommended for initialization if there are no special needs. Developer should be mounted as a scenario.**

You can see the output when running, as shown in Figure 3-1:  

![3-1](/zh/3.0/basics/ide-entry-3-1.png)

(Figure 3-1)

