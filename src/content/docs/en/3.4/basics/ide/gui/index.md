---
title: "Overview of IDE main modules"
description: "IDE is the English acronym for the Integration Development Environment, LayaAir3-IDE refers to the integration of the Layair3 engine."
lastUpdated: 2026-08-05
slug: "basics/ide/gui"
---

IDE is the English acronym for the Integration Development Environment, LayaAir3-IDE refers to the integration of the Layair3 engine.

This section is oriented towards beginner developer and provides a preliminary description of the main functions of IDE. The following screenshot is based on LayaAirIDE 3.4.

<span id="1ide帐号登录"></span>

## 1. IDE account login

LayaAir3.x Yes. IDE It's a collection of Asset Store, the community, IDE Core configuration of highly network-dependent features such as cloud storage, so that you must log in the account before you can use it IDE。

There are three ways to log in: micromail sweep login, account login, mobile phone authentication.

![Figure 1-1](/zh/3.4/basics/ide-gui-1-1.png)

(Figures 1-1)

![Figure 1-2](/zh/3.4/basics/ide-gui-1-2.png)

(Figures 1-2)

![Figure 1-3](/zh/3.4/basics/ide-gui-1-3.png)

(Figures 1-3)

<span id="2ide首页"></span>

## 2. IDE home page

Enter after login IDE Home page, mainly for project management: view and search list of items, import items, create a project entry, and enter settings. The sidebar is also displayed below AI The service, engine community, etc. entry is available for each item in the list of items.

<span id="21-项目列表"></span>

### 2.1 Project List

The default module after login is the list of items, displaying imported or created items. Click on an item to open and enter the editor mode. The effect is shown in figure 2-1.

![Figure 2-1](/zh/3.4/basics/ide-gui-2-1.png)

(Figure 2-1)

Defaults the order of the items in the order of their editing time. The list displays the name of the item, local path, **engine version**, date of creation and editing time. When there are more items, the keywords (such as the name of the item) can be entered in the top search box. The effect is shown in figure 2-2.

![Figure 2-2](/zh/3.4/basics/ide-gui-2-2.png)

(Figures 2-2)

The right side of each line in the list of items has a ⋮ menu button that allows you to perform project-related operations (e.g., set up project information, open the item directory, remove from the list, etc.). The list of items and the menu entry are shown in figure 2-3.

![Figure 2-3](/zh/3.4/basics/ide-gui-2-3.png)

(Figures 2-3)

<span id="22-导入项目"></span>

<span id="23-create-project"></span>


### 2.2 Import project

Click " Import item " to re-import to another computer ' s 3.x item, or item that has been removed from the list. The operation is shown in figure 2-4.

![Figure 2-4](/zh/3.4/basics/ide-gui-2-4.png)

(Figures 2-4)

<span id="3创建项目"></span>

## 3、 create a project

To create a New Project, click on "Create a project" on the front page, as shown in figure 3-1.

![Figure 3-1](/zh/3.4/basics/ide-gui-3-1.png)

(Figure 3-1)

<span id="31-选择模板"></span>

### 3.1 Selection Templates

In a New Project Interface, left side is classified as template, often consisting of: **Core Templates**, **Example template**, **Learning Templates**, and **Purchased source code**, **Local Templates**. In the middle is a list of templates (if download icons appear, they can be imported only if downloaded), right side describes the current template and Project Settings, as shown in Figure 3-2.

![Figure 3-2](/zh/3.4/basics/ide-gui-3-2.png)

(Figures 3-2)

- **Core Templates**: 2D and 3D empty project schedule (and some dedicated empty items) suitable for creating a clean engineering environment by getting started projecter.
- **Example template**: A relatively simple, stand-alone module example that allows a function to be understood in a targeted manner.
- **Learning Templates**: The functionality is relatively complete and rich and suitable for learning and project learning.

<span id="32-项目名称"></span>

<span id="32-project-management-panel"></span>


### 3.2 Title of the project

Enter the new project name in the right side " project name " as shown in Figure 3-3.

![Figure 3-3](/zh/3.4/basics/ide-gui-3-3.png)

(Figures 3-3)

<span id="33-项目位置"></span>

### 3.3 Project location

Select the local directory in the " project location " and tick " Create subdirectories in this location " as shown in Figure 3-4.

![Figure 3-4](/zh/3.4/basics/ide-gui-3-4.png)

(Figures 3-4)

<span id="34-完成创建"></span>

### 3.4 Completion of creation

After completing the above option, click on "create a project" to complete the project creation and access, as shown in Figure 3-5 IDE Edit interface.

![Figure 3-5](/zh/3.4/basics/ide-gui-3-5.png)

(Figures 3-5)

<span id="4帐号设置"></span>

## 4. Account Settings

Click the top left corner header/account area on the first page to perform account-related operations (e.g. exit login, etc.). The account area is shown in figure 4-1.

![Figure 4-1](/zh/3.4/basics/ide-gui-4-1.png)

(Figure 4-1)

<span id="5编辑器初始界面"></span>

<span id="3-editor-initial-interface"></span>


## 5. Editor Initial

Opens the item and enters the editor. The initial interface consists mainly of: hierarchy managing panels, Assets panel, UI Small widget panels, scene windows, preview and run, Animator Contractors, Project Settings, build public, control table, time axis motion screens, Inspector, etc. AI Services, panels, etc.

<span id="51-层级管理面板"></span>

<span id="31-hierarchical-management-panel"></span>

<span id="51-project-preview"></span>


### 5.1 Hierarchy Management Panel

The management panel of the hierarchy is used primarily to manage 2D node and 3D node in the scenario. If it is a pure 2D project, only 2D node can be included. The panel is shown in figure 5-1.

![Figure 5-1](/zh/3.0/basics/ide-gui-5-1.png)

(Figure 5-1)

The hirarchy relationship means the father-son node relationship, and the son node is influenced by the father node; for example, the father node changes position or rotates angles, and the sub node changes simultaneously.

The root node of 3D node is the root of scene3D, 2D node is scene2D. The root of 2D and 3D node cannot be mixed to the father 's hierarchy, but they can coexist in the same scene.

<span id="52-项目资源面板"></span>

<span id="52-project-release"></span>


### 5.2  Assets panel

Assets panel contains resources, codes, etc. of the project. The resource is usually located in `assets` directory, and the code is usually located in `src` directory. The panel is shown in figure 5-2.

![Figure 5-2](/zh/3.0/basics/ide-gui-5-2.png)

(Chart 5-2)

<span id="53-ui布局小部件面板"></span>

<span id="33-ui-layout-widget-panel"></span>


### 5.3 UI layout small widget panel

The small widget panels are used to drag node and component into the scene, and the usual classifications include **2D** (e. g. Sprite, Area2D, Animation, Text, etc.) and **UI component** (e. g. GWidget, GImage, GButton, etc.). The panels are shown in figure 5-3.

![Figure 5-3](/zh/3.0/basics/ide-gui-5-3.png)

(Figures 5-3)

<span id="54-场景视窗"></span>

<span id="34-scene-window"></span>


### 5.4 Screen Windows

The landscape window is used to edit 2D and 3D scenarios and is the window for visualizing the virtual world. The panel is shown in figure 5-4.

![Figure 5-4](/zh/3.4/basics/ide-gui-5-4.png)

(Figures 5-4)

<span id="55-预览运行"></span>

<span id="35-preview-window"></span>


### 5.5  preview and run

The " preview and run " tab is used to view the current scenario/project 's running effects. The panel is shown in figure 5-5.

![Figure 5-5](/zh/3.0/basics/ide-gui-5-5.png)

(Figures 5-5)

<span id="56-动画状态机面板"></span>

### 5.6 Animator Contractorr Panel

Animator Contractor is used to control animated logic, and the panel includes animated layers associated with the state machine. Opens the 'Animator Contractor ' tab to enter, as shown in figure 5-6.

![Figure 5-6](/zh/3.0/basics/ide-gui-5-6.png)

(Figures 5-6)

<span id="57-项目设置面板"></span>

<span id="37-project-settings-panel"></span>

<span id="310-property-setting-panel"></span>


### 5.7  Project Settings panel

Project Settings panel includes Run Consultation (resolution, 2D/3D related options, etc.), Engineering Modeles, UI systems, physical systems, WebGPU, Startup Page, script interpretation, preview services, etc.. The panels are shown in figure 5-7.

![Figure 5-7](/zh/3.0/basics/ide-gui-5-7.png)

(Figures 5-7)

<span id="58-控制台面板"></span>

<span id="38-console-panel"></span>


### 5.8 Control table panel

The control panel is used to print log information, support reproduction, empty logs, and can be filtered according to information/warning/ error. The panel is shown in figure 5-8.

![Figure 5-8](/zh/3.0/basics/ide-gui-5-8.png)

(Figures 5-8)

<span id="59-时间轴动画面板"></span>

### 5.9 Time-axis motion screens

Time-axis animation panels are used to edit 2D and 3D animations. When node is selected, you can create a state motor drawing or a segment animation, as shown in figure 5-9.

![Figure 5-9](/zh/3.0/basics/ide-gui-5-9.png)

(Figures 5-9)

<span id="6属性设置面板"></span>

## 6、 Inspector

Inspector is used to set objects or files, such as 2D/3D objects in hierarchy, resource files and previews, and additions to component.

Object compliance settings are shown in figure 6-1.

![Figure 6-1](/zh/3.0/basics/ide-gui-6-1.png)

(Figure 6-1)

The resource compliance settings are shown in figure 6-2.

![Figure 6-2](/zh/3.0/basics/ide-gui-6-2.png)

(figures 6-2)

The code preview is shown in figure 6-3.

![Figure 6-3](/zh/3.0/basics/ide-gui-6-3.png)

(Figures 6-3)

Adds the component (self-defined product) as shown in figure 6-4.

![Figure 6-4](/zh/3.0/basics/ide-gui-6-4.png)

(Figures 6-4)

Click on "Additional Component" to select the component to add by classification (refuse, animation, lighting, physics, multimedia, navigation, custom component script, etc.).

<span id="7其它编辑面板"></span>

<span id="4-other-editing-panels"></span>


## 7. Other editorial panels

In addition to the panel that the initial interface displays, the prefab panel tab can be opened with prefab files and the blueprint editing panel with blueprint files.

<span id="71-预制体面板标签"></span>

<span id="41-prefab-panel-label"></span>


### 7.1 prefab panel labels

The scene files open share the same set of interfaces. Click on the prefab file to form a separate prefab panel label with the effect shown in figure 7-1.

![Figure 7-1](/zh/3.0/basics/ide-gui-7-1.gif)

(Figure 7-1)

The prefab panel tab does not have a unique panel. The main difference is that the root node of the Hierarchy managing panel is different from the root of the scenario file.

<span id="72-蓝图编辑面板"></span>

<span id="42-blueprint-editing-panel"></span>


### 7.2 Blueprint Editor Panel

The blueprint editing panel can quickly create custom mathematical without writing code, lowering the threshold for use.

Opens a Shader blueprint file or a Shader blueprint function file, so you can enter the blueprint edit panel, as shown in figure 7-2.

![Figure 7-2](/zh/3.0/basics/ide-gui-7-2.webp)

(Figures 7-2)

<span id="8项目预览"></span>

<span id="5-project-preview-and-release"></span>


## Project preview

The project preview is used to view the operational effects of the project in different environments.

The top toolbar provides multiple preview/run portals (e.g. running in IDE, browser/Web, mobile end device preview, desktop end preview, etc.), as shown in figure 8-1.

![Figure 8-1](/zh/3.4/basics/ide-gui-8-1.png)

(Figure 8-1)

You can also switch to the " preview and run " tab to see the running image, as shown in figure 8-2.

![Figure 8-2](/zh/3.4/basics/ide-gui-8-2.png)

(figures 8-2)

<span id="81-屏幕显示设置"></span>

### 8.1 Screen Display Settings

After preview and run, preview the top of the window left side is set for screen-related settings, including screen resolution, horizontal erection, screen scale, and reset screen scale, as shown in figure 8-3.

![Figure 8-3](/zh/3.4/basics/ide-gui-8-3.png)

(Figures 8-3)

<span id="82-调试设置"></span>

### 8.2 Debug Settings

After preview and run, preview the top of the window right side is set for debugging related settings, including sound switches, Statuss display switches, developer tool switches, pause and continuation, step by step, and run by restart, as shown in Figure 8-4.

![Figure 8-4](/zh/3.4/basics/ide-gui-8-4.png)

(figures 8-4)

<span id="9项目发布"></span>

## 9, Project Public

Project public is to develop version public as a web version, Mini game version, Natalie APP version, etc.

Opens the "build public" tab in the editor to configure and execute public. left side selects Web, Android, iOS, Windows, Linux, Harmonyos NEXT, and several mini games/OPPO/ vivos/ Mini game and other platforms, as shown in Figure 9-1.

![Figure 9-1](/zh/3.4/basics/ide-gui-9-1.png)

(Figure 9-1)
