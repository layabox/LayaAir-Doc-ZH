---
title: "Overview of IDE main modules"
slug: "basics/ide/gui"
---

IDE is the English acronym for the Integration Development Environment, LayaAir3-IDE refers to the integration of the Layair3 engine.

This section is intended to provide a preliminary understanding of the main functions of IDE.

<span id="一ide帐号登录"></span>

## 1. IDE account login

LayaAir3.x uses resource store, community, IDE core configuration cloud storage and other highly network-dependent functions within the IDE, so you must log in to your account before you can use the IDE.

There are three ways to log in to your account. The Chinese version of the account supports WeChat scan code login and mobile phone account login. The English version account supports email registration and login.

The login interface is shown in Figure 1-1.

![](/zh/3.0/basics/ide-gui-1-1.png) 

(Figures 1-1)

> Only micro-entry is supported prior to public opinion.

<span id="二ide首页"></span>

## 2. IDE home page

The IDE homepage after logging in integrates account module, project list, create project, delete project reference, project description settings, resource store, web links (engine updates, version logs, developer community, engine documentation) and other functions.

<span id="21-项目列表"></span>

### 2.1 Project List

The default module after logging in is the project list. Here is the list of imported or created projects. Click the highlighted area selected by the mouse to open the project and enter the editor mode.

The effect is shown in Figure 2-1.

![](/zh/3.0/basics/ide-gui-2-1.png)

(Figure 2-1)

The default project sorting order is based on the most recent editing time. If there are a large number of projects, you can also enter the project keyword in the search box to find the corresponding project.

The effect is shown in Figure 2-2.

![](/zh/3.0/basics/ide-gui-2-2.png)

(Figures 2-2)

In the right menu of the project list unit, there are project-related setting functions, namely: setting the project icon, setting the project description, opening the project directory, and removing the project from the list. The effect is shown in the animation 2-3.

![](/zh/3.0/basics/ide-gui-2-3.webp)

(Animation 2-3)

<span id="22-导入项目"></span>

### 2.2 Import project

Click Import Project to import 3.x projects created on other computers or projects that have been removed from the list into the project list. The operation is shown in Figure 2-4.

![](/zh/3.0/basics/ide-gui-2-4.png)

(Figures 2-4)

<span id="23-创建项目"></span>

### 2.3 Create project

If we want to create a new project, we can click Create Project, as shown in Figure 3-1, to create a new project.

![](/zh/3.0/basics/ide-gui-3-1.png)

(Figure 3-1)

<span id="231-选择模板"></span>

#### 2.3.1 Select template

In the interface for creating new projects, we have three types of templates for developers to choose from, as shown in Figure 3-2.

![](/zh/3.0/basics/ide-gui-3-2.png)

(Figures 3-2)

Core templates refer to 2D and 3D empty project templates, which are suitable for developers who have already started to create a pure template environment.

Example templates are examples of functional modules with relatively simple and independent functions, suitable for understanding certain specific functions.

Learning templates refer to project functions in the template that are relatively complete and rich, and are suitable for introductory learning and reference for project development.

<span id="232-项目名称"></span>

#### 2.3.2 Project name

As shown in Figure 3-3.

![](/zh/3.0/basics/ide-gui-3-3.png)

(Figures 3-3)

<span id="233-项目位置"></span>

#### 2.3.3 Project location

As shown in Figure 3-4.

![](/zh/3.0/basics/ide-gui-3-4.png)

(Figures 3-4)

<span id="234-创建项目"></span>

#### 2.3.4 Create project

After completing the above options, click Create Project, as shown in Figure 3-5. You can complete the creation of the project and enter the IDE editing interface. As shown in Figure 3-5.

![](/zh/3.0/basics/ide-gui-3-5.png)

(Figures 3-5)

<span id="24-开发者商城"></span>

### 2.4 Developer Mall

https://store.layaair.com/

<span id="25-web链接"></span>

### 2.5 Web link

The link function is under construction and will be launched later.



<span id="26-帐号设置"></span>

### 2.6 Account settings

The account setting function currently only supports logging out. Other features are under construction. As shown in Figure 4-6.

![](/zh/3.0/basics/ide-gui-4-6.png) 

(Figures 4-6)

<span id="三编辑器初始界面"></span>

## 3. Editor initial interface

The initial interface of the editor includes the hierarchical management panel, project management project, UI layout widget panel, scene window, preview window, animation state machine panel, project settings panel, console, timeline animation panel, and properties panel.

<span id="31-层级管理面板"></span>

### 3.1 Hierarchical management panel

The management panel for hierarchy includes mainly 2D node and 3D node, and in the case of pure 2D items only 2D node. The panel is shown in figure 5-1.

![](/zh/3.0/basics/ide-gui-5-1.png) 

(Figure 5-1)

The hierarchical relationship represents the relationship between parent and child nodes. Child nodes will be affected by the parent node. For example, if the parent node changes its position or rotates its angle, the child nodes will also change synchronously.

The root node of 3D nodes is Scene3D, and the root node of 2D nodes is Scene2D. 2D and 3D nodes cannot be mixed to form a parent-child hierarchical relationship.

<span id="32-工程管理面板"></span>

### 3.2 Project Management Panel

The project management panel includes all the resources and code of the project. The resources are located in the assets directory and the code is located in the src directory. The panel is shown in Figure 5-2.

![](/zh/3.0/basics/ide-gui-5-2.png) 

(Chart 5-2)

<span id="33-ui布局小部件面板"></span>

### 3.3 UI layout widget panel

 The UI layout widget panel includes three parts: 2D basic display objects, UI components, and bone nodes, which are used for UI typesetting and layout. The panel is shown in Figure 5-3.

![](/zh/3.0/basics/ide-gui-5-3.png) 

(Figures 5-3)

<span id="34-场景视窗"></span>

### 3.4 Scene window

The scene window is a place for editing 2D scenes and 3D scenes. It is a window for developers to visually edit the virtual world. The panel is shown in Figure 5-4.

![](/zh/3.0/basics/ide-gui-5-4.webp) 

(Animation 5-4)

<span id="35-预览窗口"></span>

### 3.5 Preview window

The preview window is a visual effect preview window displayed to the user through developer layout editing and code logic. The panel is shown in Figure 5-5.

![](/zh/3.0/basics/ide-gui-5-5.png) 

(Figures 5-5)

<span id="36-动画状态机面板"></span>

### 3.6 Animation State Machine Panel

Animation state machine is a tool for controlling timeline animation logic. The animation state machine panel includes functions related to animation layers and state machines. The panel is shown in Figure 5-6.

![](/zh/3.0/basics/ide-gui-5-6.png) 

(Figures 5-6)

<span id="37-项目设置面板"></span>

### 3.7 Project settings panel

The project settings panel includes screen adaptation settings, engine initialization settings, project startup settings, etc. The panel is shown in Figure 5-7.

![](/zh/3.0/basics/ide-gui-5-7.png) 

(Figures 5-7)

<span id="38-控制台面板"></span>

### 3.8 Console Panel

The console panel is used to print log information, and the printed log information can be copied and cleared. The panel is shown in Figure 5-8.

![](/zh/3.0/basics/ide-gui-5-8.png) 

(Figures 5-8)

<span id="39-时间轴动画面板"></span>

### 3.9 Timeline animation panel

The timeline animation panel is used for editing 2D and 3D animations. It has two modes, namely keyframe mode and curve mode. As shown in Figure 5-9.

![](/zh/3.0/basics/ide-gui-5-9.png) 

(Figures 5-9)

<span id="310-属性设置面板"></span>

### 3.10 Property setting panel

The properties panel is the place used to set the properties of objects or files.

For example, 2D and 3D object properties in the IDE hierarchy panel, property settings or preview viewing of resource files. and the addition of components.

**Object compliance settings, as shown in figure 6-1:**

![](/zh/3.0/basics/ide-gui-6-1.png) 

(Figure 6-1)

 **The resource compliance settings, as shown in figure 6-2:**

![](/zh/3.0/basics/ide-gui-6-2.png) 

(figures 6-2)

 **Code preview, as shown in figure 6-3:**

![](/zh/3.0/basics/ide-gui-6-3.png)

(Figures 6-3)

 **Add a component (self-defined product), as shown in figure 6-4:**

![](/zh/3.0/basics/ide-gui-6-4.png)  

(Figures 6-4)

<span id="四其它编辑面板"></span>

## 4. Other editing panels

In addition to the panels displayed on the initial interface, there are also prefab panel tabs opened through prefab files, and blueprint editing panels opened through blueprint files.

<span id="41-预制体面板标签"></span>

### 4.1 Prefab panel label

The tags used to open scene files are all the same. Clicking on the prefab file will form an independent prefab panel label. The effect is shown in Figure 7-1.

![](/zh/3.0/basics/ide-gui-7-1.gif)

(Animation 7-1)

Prefab panel tags actually do not have their own unique panels. Only the root node of the hierarchical management panel is different from the root node of the scene file.

<span id="42-蓝图编辑面板"></span>

### 4.2 Blueprint editing panel

The blueprint editing panel allows you to quickly write custom materials without writing code, greatly lowering the threshold for developers.

Open the Shader blueprint file or Shader blueprint function file to enter the blueprint editing panel. As shown in Figure 7-2.

![](/zh/3.0/basics/ide-gui-7-2.webp)

(Animation 7-2)



<span id="五项目预览与发布"></span>

## 5. Project preview and release

<span id="51-项目预览"></span>

### 5.1 Project Preview

Project preview is used to view the running effect of the project in different environments.

Project preview is divided into three modes, namely in-IDE preview, browser preview, and mobile preview. As shown in Figure 8.

![](/zh/3.0/basics/ide-gui-8.png)  

(figure 8)

After opening the preview in the IDE, two buttons will appear, namely restart and open developer tools.

<span id="511-重新启动"></span>

#### 5.1.1 Restart

Restart, as the name suggests, restarts the current preview running scene, as shown in Figure 8-1.

![](/zh/3.0/basics/ide-gui-8-1.png) 

(Figure 8-1)

<span id="512-打开开发者工具"></span>

#### 5.1.2 Open developer tools

Click to open the developer tool to move out of Development Tools, to facilitate debugging by developer, or to open the developer tool using `Ctrl + Alt + I` shortcuts.

![](/zh/3.0/basics/ide-gui-8-2.png) 

(figures 8-2)

<span id="52--项目发布"></span>

### 5.2 Project Release

Project release is to release the development version into a web version, a mini game version, and a Naitve APP version.

Call up the publishing interface through Build in the File menu, as shown in Figure 9.

![9](/zh/3.0/basics/ide-gui-9.png) 

(Figure 9)

