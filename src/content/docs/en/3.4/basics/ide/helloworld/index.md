---
title: "Development Workflow: Hello World"
description: "This article is intended to provide a preliminary understanding of the basic development process of the LayaAir engine, after having completed the basic Development Environment."
slug: "basics/ide/helloworld"
---

This article is intended to provide a preliminary understanding of the basic development process of the LayaAir engine, after having completed the basic Development Environment.

> If the environment is not ready, please check [Building Foundations](/basics/developmentenvironment/download/).

<span id="一使用layaair-ide创建一个空项目"></span>

<span id="1-creating-an-empty-project-with-layaair-ide"></span>


## I. Creation of an empty project using LayaAir-IDE

The development process of LayaAir is highly dependent on LayaAir-IDE.

IDE is an integrated Development Environment, which, by its name, brings together all the workflows for the development of the LayaAir engine from project creation to visualizing editing, as well as for the operation of preview and project public.

<span id="11-创建项目"></span>

<span id="11-creating-a-project"></span>


### 1.1  create a project

First, open the IDE of Layaair3 and click on the field a project after login. As shown in Figure 1-1.

![1-1](/zh/3.2/basics/ide-helloworld-1-1.png)

(Figures 1-1)

In the new project created panel, project project project selects a project to create a project as required. This creates an empty item using the example of 2D or 3D empty items. As shown in figure 1-2, fill out the name of the project and select the location of the project, click on the project a project.

![1-2](/zh/3.2/basics/ide-helloworld-1-2.png)

(Figures 1-2)

When creation is finished, the created items are automatically loaded and opened, as shown in Figure 1-3,

![1-3](/zh/3.2/basics/ide-helloworld-1-3.png)

(Figures 1-3)

The 2D empty project defaults no 3D scenario, while the 3D empty project will have 3D scenario node and 2D scenario node simultaneously. As shown in Figure 1-4.

![1-4](/zh/3.2/basics/ide-helloworld-1-4.png)

(Figures 1-4)

<span id="12-基础环境配置"></span>

### 1.2 Basic environment configuration

When installed, IDE will normally associate itself with the Vscode encoding tool.

If the developer is to use another encoding tool or, in some cases, IDE is not able to identify the encoding tool automatically, it can be assigned manually through the preferences, as shown in Figure 1-5.

![1-5](/zh/3.2/basics/ide-helloworld-1-5.png)

(Figures 1-5)

> External browser for debugging and previewing, if you do not want to use IDE defaults, can also be set here.

<span id="13-ide的语言设置"></span>

### 1.3 IDE Language Settings

The IDE of Layaair3 supports Chinese and English, and the option is left to the people.

It is important to mention that, in Chinese Interface, the property name is supported for its own translation.

Considering that some developer names are more used in English for visual use in the code, and that some developers are more used to Chinese property names for ease of understanding.`勾选翻译引擎符号` Use the Chinese-only interface (the English version of the Tips is still available) and remove the ticking, as shown in figures 1-6, the engine will not be translated.

![](/zh/3.2/basics/ide-helloworld-1-6.png)

(Figures 1-6)



<span id="二预览运行"></span>

## 2. Preview and Run

Project previews are used to view the effects of the project in different environments. LayaAir - IDE provides four models (version > = 3.2), as shown in figure 2-1, i.e., inside IDE previews, browser previews, moving end previews, Windows end previews.

![2-1](/zh/3.2/basics/ide-helloworld-2-1.png)

(Figure 2-1)

<span id="21-ide内预览与调试"></span>

<span id="21-ide-preview-and-debug"></span>


### 2.1 Preview and debugging in IDE

IDE has built the browser preview environment and clicks on the IDE to preview and run effects directly within the IDE. In this mode, developer can see more clearly the post-run effects of node hierarchy and directly adjusts the node effect of change.

![](/zh/3.2/basics/ide-helloworld-2-2.webp)

(Animation 2-2)

> This effect is " 2D getting started example " item.

The toolbar on the preview panel can adjust the resolution of the preview, scale, reset, sound switch, developer tool, refresh as shown in figure 2-3.

![2-3](/zh/3.2/basics/ide-helloworld-2-3.png)

(Figures 2-3)

<span id="22--浏览器预览"></span>

### 2.2 Browser Preview

The browser preview is to call the system browser to run and debug. We usually recommend chrome browser, but if the default in the developmenter system is not chrome browser, we can also use it. `Preferences` -> `General`   -> `外部工具`  -> `浏览器` Select the volume of the lister specified by the developer. As shown in figure 2-4.

![2-4](/zh/3.2/basics/ide-helloworld-2-4.png)

(Figures 2-4)

<span id="23-移动端预览"></span>

<span id="23-mobile-preview"></span>


### 2.3 Mobile End Preview

A mobile-end preview is used to preview the real machine effects of mobile-end browser run. As shown in figure 2-5.

> It should be noted that mobile end equipment is under the same local area network as computer equipment.

![2-5](/zh/3.2/basics/ide-helloworld-2-5.png)

(Figures 2-5)

<span id="24--windows端预览"></span>

<span id="24-windows-preview"></span>


### 2.4 Windows End Preview 

The Windows end preview is based on a preview model of the Windows native exe environment, which is usually used to detect problems such as whether the performance of the Natalie installation package is stable or consistent.

In the case of the first operation, the corresponding native module is not installed, the hints shown in figures 2-6 are ejected, starting with the support package for the environment build.

![](/zh/3.2/basics/ide-helloworld-2-6.png)

(Figures 2-6)

Click to set up the device automatically. Click to install it.

![](/zh/3.2/basics/ide-helloworld-2-7.png)

(Figures 2-7)

Once the installation is complete, the effects of the operation can be viewed by clicking, as shown in figures 2-8.

![2-8](/zh/3.2/basics/ide-helloworld-2-8.png)

(Figures 2-8)

> This effect is " 2D getting started example " item.

<span id="三入口场景说明"></span>

## III. Description of the entrance

<span id="31-运行的入口"></span>

<span id="31-runtime-entry"></span>


### 3.1 Operational portals

The Layaair3 engine is site-based and supports the designation of startup script (mainScript) in `项目设置->脚本编译`, using a purely code as the project entry.

In other words, either test runs or officially online, both the entry scene and the start-up script are the same.

Click on the icon shown in figure 3-1 to select the entrance to preview and run, which is the scene that you want to load and run after clicking on preview and run.

![3-1](/zh/3.2/basics/ide-helloworld-3-1.png)

(Figure 3-1)

<span id="32-当前场景"></span>

### 3.2 Current scene

`Current Scene` refers to the scene that is currently being edited, as shown in figure 3-2. The model is used only for preview testing.

![3-2](/zh/3.2/basics/ide-helloworld-3-2.png)

(Figures 3-2)

<span id="33-启动场景"></span>

<span id="33-launch-scene"></span>


### 3.3 Start scene

The start-up scenario is the entry scene for the entire project, usually for loading pages, loading the game resources in the interface and displaying the progress bars.

To set up the startup scenario, the setup is opened in sequence `Build and Publish` - > `General` - > `Startup Scene`, as shown in figure 3-3.

![3-3](/zh/3.2/basics/ide-helloworld-3-3.png)

(Figures 3-3)

When the setup is completed, the start-up scenario will be used as the entry point for the project, whether the project preview is ticked`Startup Scene` or the builded project (build output).

<span id="四脚本"></span>

<span id="4-scripts"></span>


## IV. Script

Script supports two kinds of running, one UI running, using only the root of 2D UI. The other is a custom script, which applies to any scenario and node. Regardless of which one is selected, the screent logic is followed by the scene running.

As beginer, this subsection uses custom Script as an example to guide the development of the screenper on the scene to create and run the script.

<span id="41-创建脚本"></span>

<span id="41-creating-a-script"></span>


### 4.1 Create Script

The root node of Hierarchy panel is first selected, in Inspector clicks on `Add Component` and `New Script`, then `Enter Name`, and then on `Create and Add`. As shown in moving figure 4-1, the creation of the script is completed, and the scene is tied to the script operation.

![4-1](/zh/3.2/basics/ide-helloworld-4-1.webp)

(Animation 4-1)

In addition to this approach, we can create the script in Assets panel, and then bind the script drag to Inspect, as shown in moving figure 4-2.

![4-2](/zh/3.2/basics/ide-helloworld-4-2.webp)

(Animation 4-2)

<span id="42-脚本编码"></span>

<span id="42-writing-script-code"></span>


### 4.2 Script Encoding

Script encoded environment, as described above, we recommend Vscode for encoding. When we double-click Inspector or script of the resource panel, we open the Vscode encoding tool, as shown in figure 4-3.

![4-3](/zh/3.2/basics/ide-helloworld-4-3.webp)

(Figures 4-3)

After entering the vscode encoding tool, we add the first line of code to the OnAwake life cycle approach, printing "Hello, World!" as shown in figure 4-4,

![4-4](/zh/3.2/basics/ide-helloworld-4-4.png)

(Figures 4-4)

Go back to LayaAir-IDE and run the view control table, and you can see the logs printed, as shown in moving figure 4-5.

![4-5](/zh/3.2/basics/ide-helloworld-4-5.webp)

(Animation 4-5)

If we debug using the browser, press F12 to view the log in DevTools.

![4-6](/zh/3.2/basics/ide-helloworld-4-6.webp)

(Moved figures 4-6)

For more information about how to base the LayaAir component system, you must look at the document [Entity Component SystemECS](/basics/common/component/).

<span id="五可视化开发"></span>

<span id="5-visual-development"></span>


## V. Visual development

LayaAir3-IDE supports a rich visual development module, which lists some of the main functional module document links, which can be viewed by the Developmenter on a case-by-case basis when available.

[UI editing module](/ide/uieditor/basic/)

[Animation editing module](/ide/animationeditor/timelinegui/)

[2D Physics Editor](/ide/physicseditor/physics2d/)

[3D Physics Editor](/ide/physicseditor/physics3d/)

[2D particle editor](/ide/particleeditor2d/)

[3D particle editor](/ide/particleeditor3d/)

[MATERIAL EDITING Module](/ide/materialeditor/)

[Program blueprint editing module](/ide/shaderblueprint/blueprint/)

[Shader blueprint editing module](/shader-blueprint/)

[IDE plug-in system](/ide/layapackage/plug-in/)

<span id="六构建发布"></span>

<span id="6-build--publish"></span>


## VI. Build public

When the development is completed, you can get the project public out and click on the " Build Web" panel, click on the "Build Web", click on the run, and run in the browser.

![6-1](/zh/3.2/basics/ide-helloworld-6-1.webp)

(Animation 6-1)

> More of the building public contents can be consulted [Universal public](/released/generalsetting/).







