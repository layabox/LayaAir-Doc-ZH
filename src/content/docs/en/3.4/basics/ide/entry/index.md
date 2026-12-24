---
title: "Project start-up portal description"
description: "The project entry is the first place where the project is executed after the engine is initialized."
slug: "basics/ide/entry"
---

> Author：Charley
>

The project entry is the first place where the project is executed after the engine is initialized.

For large projects, it is usually the entry point for resource preloading and global initialization. For micro products that do not require preloading, it is usually the main interface and global entry logic.

<span id="1项目运行的启动入口"></span>

## 1. Start-up portal for project operations

There are two ways to set up the Laya Air3 project portal.

One is...**build  publish**Interface**Specifies start scene**And then public will follow the designated scene as the entrance.

The other one is...**Project Settings**Lee,**Specify Start Script**, the developer can use the script to determine which scene to open as the entry point according to the code logic.

<span id="11-设置启动场景"></span>

<span id="11-a-must-read-for-layaair20-users-the-entrance-has-changed"></span>


### 1.1 Setup start-up scenario

Let's start with how to get through it.`Build and Publish` Sets the start scene.

First of all...`File` Open in Navigation Menu `Build and Publish` Panel. Then on `General` column, find `Asset Options` It's...`Startup Scene` Set the entry,

Select the target scene by entering the right side of the frame or directly drag the scene to the input box.

 ![1-1](/zh/3.3/basics/ide-entry-1-1.png) 

(Figures 1-1)

It should be noted that the setup here is mainly used to start the scene at the entrance after the public, and, if it is in IDE, more often, to run the current open scene, rather than to start the scene.

So when running, we can choose whether to run the current scene or start it. As shown in figure 1-2.

![](/zh/3.3/basics/ide-entry-1-2.png) 

(Figures 1-2)

<span id="12-设置启动脚本"></span>

<span id="12-set-startup-scene"></span>


### 1.2 Setup Startup Script

First, we need to create a start-up script (TS).

**This script must be an anesthetic main function and cannot change a name.** Our entry logic is in the main function.

Create `Entry.ts` with the following example code:

```typescript
export async function main() {
    console.log("Hello LayaAir!");

    //Load scenes and open scenes
    Laya.Scene.open('Scene.ls');
}
```

And then, we...`Project Settings` It's...`Compiler` column, find `Script Compilation Options` Category `Startup Script` Set the entry,

Select the target script by entering the right side selecter, or directly drag script into the input box. As shown in figure 1-3.

![1-7](/zh/3.3/basics/ide-entry-1-3.png) 

(Figures 1-3)

The default scenario will not be opened again once the script settings are activated, either inside the IDE or public.

Even if the default scenario is ticked in the running settings, the default will only perform the logic in the start-up script main function.

For example, in figures 1-3, the Open scene Scene.ls logic is implemented in Entry.ts, where we can open different entry scenarios depending on the environment if we add the logic to the judgement.

:::tip

What needs to be highlighted is that the execution of the script is started only**Post-publish**or preview mode**Start scene.**♪ Instead of**Current scene**It will not enter into force until it has become effective.
:::

<span id="13-如何快速切换启动入口"></span>

<span id="13-engine-configuration-items-before-project-entry"></span>


### 1.3 How to switch the start-up portal quickly

During the development process, part of the developer may need to be switched frequently between the "entry scene" and the "current scene" as a start-up portal.IDE A quick switch can now be made in two ways:

One is to set a custom shortcut; the other is to add additional shortcut buttons by plugin.

<span id="131-自定义场景预览快捷键"></span>

#### 1.3.1 Custom scene preview shortcuts

The field-down menu of the scene preview settings has several quick functions: **Current scene** play previews in the editor or browser, **Start scene.** play previews in the editor or browser.

Direct use of shortcuts can significantly increase the efficiency of operations compared to each time you open the drop-down menu with a mouse. Therefore, you can enter in turn at the top of the navigation bar:

Edit (macOS is the application menu) → Preferences → Shortcut Key → Global, binds the required shortcut keys by clicking on the "+" number next to the target command, as shown in Figure 1-4.

![](/zh/3.3/basics/ide-entry-1-4.png) 

(Figures 1-4)

<span id="132--添加快捷按钮"></span>

#### 1.3.2 Add shortcut buttons

If you prefer to operate with a mouse, you can also add a new button to the main panel by plugin to perform a logic different from the default preview button.

For example, the default button is set to play (run preview) the current scene. As shown in figures 1-5.

![](/zh/3.3/basics/ide-entry-1-5.png) 

(Figures 1-5)

Then, while maintaining IDE defaulting to " preview the current scene " behaviour remains unchanged, add an additional button to the plugin " Run the scene as an entry ". The effect is shown in figure 1-6.

So the developer can quickly meet the needs of the different start-up portals by clicking on different buttons.

![](/zh/3.3/basics/ide-entry-1-6.png) 

(Figures 1-6)

The plugin code is as follows:

```typescript
//PlayButton.ts
class PlayButton {
    @IEditor.onLoad
    addPackButton() { //Add Play button to run preview
        let playControls = gui.GRoot.inst.getChildByPath("MainView.topButtons.playControlls.Box");
        let btn = playControls.getChild("packUI"); //Get Play button to run preview
        if (!btn) {
            btn = playControls.addChild(gui.UIPackage.createWidgetSync("~/ui/basic/Button/FlatIconButton.widget"));
            btn.name = "packUI";
            btn.setSize(16, 16);
            btn.icon = "~/ui/icons/global.svg"; //Here you can change icons.
            btn.onClick(() => {
                //False is the starting scene, True is the current scene.
                //Editor run mode for editor, browser for browser
                SceneEditor.playControls.play(false, "editor");
                console.log("播放按钮点击");
            });
        }
    }
}
```

> Creates a blank script directly under theassets directory, which can be used to copy the above example code to the script file.

<span id="2其它入口相关"></span>

## 2. Other entrance-related

<span id="21-自定义引擎启动配置"></span>

<span id="21-basic-usage-process-of-custom-component-scripts"></span>


### 2.1 Custom Engine Start Configuration 

The engine also has some initial start-up configurations before the project entrance starts.

Normally, we can simply configure it in the`Project Settings` panel, as shown in figure 2-1.

![1-4](/zh/3.3/basics/ide-entry-2-1.png)  

(Figure 2-1) 

Specific parameter setting instructions, see document [《 Project Settings panel 》](/basics/ide/projectsettings/).

In addition to the settings that can be configured directly in `IDE`, we can also add engine configurations or logic by means of codes before or after engine initialization.

If we are added to startup script, the example code is as follows:

```typescript
// Perform custom logic before engine initialization (this method is called before Laya.init)
Laya.addBeforeInitCallback(() => {
    // Enable WebGL2 rendering mode by default
    Laya.Config.useWebGL2 = true;
    console.log("before init");
});
// Implement custom logic after engine initialization (this method is called after Laya.init)
Laya.addAfterInitCallback(() => {
    console.log("after init");
});

export async function main() {
    console.log("Hello LayaAir!");
    //Load scenes and open scenes
    Laya.Scene.open('Scene.ls');
}
```

If no script is started, only the scene is started, then we add the engine initial logic configuration before the script class of the scene is activated.

The sample code is as follows:

```typescript
// Perform custom logic before engine initialization (this method is called before Laya.init)
Laya.addBeforeInitCallback(() => {
    // Enable WebGL2 rendering mode by default
    Laya.Config.useWebGL2 = true;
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

<span id="22-场景的脚本说明"></span>

<span id="22-ui-component-script"></span>


### 2.2 Script description of the scene

We talked about the entrance to the project.

This section briefly describes the scene's script. The scene's script is essentially two categories.

One is a custom `Component Script`. This type of script, whether 2D or 3D, is common, and usually we prefer to use a custom script.

The other category is `UI运行时`, which can only be used for 2D scene root node, and 2D prefab. This is a UI successor category that meets the need to rewrite UI component and manage more UI node.

<span id="221-自定义组件脚本的基础使用流程"></span>

#### 2.2.1 Customised basic use process for component script

**Custom** inherits from the Laya.Script category, defining the component event approach and its own life-cycle approach.

Motion diagram 2-1 shows how to add custom component script. On the `Inspector` panel click `Add Component`-> `New Script` and then rename the script to be created (aaa) with a final click `Create and Add`.

![2-2](/zh/3.0/basics/ide-entry-2-1.webp)

(Animation 2-2)

 A custom class added to the above-mentioned movement chart, which generates the script template class called aaa, is sufficient to write the code directly in the script, as shown in figure 2-3.

![2-2](/zh/3.0/basics/ide-entry-2-2.png)  

(Figures 2-3)

For more information on custom component compt (designer exposure, event approach, life-cycle approach, etc.), please refer to [Entity Component SystemECS](/basics/common/component/)

<span id="22-ui运行时的使用"></span>

#### 2.2 USE OF UI RUNING

In addition to custom co-defined scripts, UI running hours (**UI component  script**) can be used as logical code for project entry.

UI can be used independently or in conjunction with the component script when running.

UI operates on a more numerous nodes that need to be managed, and on opening the scenes that need to pass parameters (e. g. dynamic tips for windows, etc.), rewrite the UI engine, reorganize the UI data source, etc.

UI runs with an addition to the `UI运行时（Runtime）` portal, as shown in Figure 2-4. Also, only 2D scenario node (Scene2D) or 2D prefab root node can be added.

![2-4](/zh/3.0/basics/ide-entry-2-3.png) 

(Figures 2-4)

First double-click `Runtime` enter the box and then select a good directory and rename the filename of the script in the pop-up panel and click on `Save`, as shown in figure 2-5.

<img src="/zh/3.0/basics/ide-entry-2-5.webp" style="zoom:80%;" /> 

(Animation 2-5)

For specific uses of UI when running, please refer to the relevant document: [UI Run-time](/ide/uieditor/runtime/)


