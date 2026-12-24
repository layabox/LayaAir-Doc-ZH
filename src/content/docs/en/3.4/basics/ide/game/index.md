---
title: "Preview run panel description"
description: "The project preview is used to view the effects of the project in different environments. The project preview is divided into four modes, as shown in figure 1-1."
slug: "basics/ide/game"
---

<span id="一项目预览"></span>

## 1. Project preview

<span id="11-预览运行"></span>

### 1.1 Preview run

The project preview is used to view the effects of the project in different environments. The project preview is divided into four modes, as shown in figure 1-1.

![1-1](/zh/3.0/basics/ide-gui-8.png)

(Figures 1-1)

> A preview of the relevant shortcut keys can be found in section 1.5 of [IDE Shortcut Interact with Mouse](/basics/ide/shortcutkeycombinations/).

Two buttons will appear after opening the preview in IDE, namely `Restart` and `Open Developer Tools`:

Restart, as the name suggests, restarts the current preview running scene, as shown in Figure 1-2.

<img src="/zh/3.0/basics/ide-gui-8-1.png" alt="1-2" style="zoom:50%;" />

(Figures 1-2)

Click to open the developer tool to move out of Development Tools, to facilitate debugging by developer, or to open the developer tool using `Ctrl + Alt + I` shortcuts.

![1-3](/zh/3.0/basics/ide-gui-8-2.png)

(Figures 1-3)



<span id="12--预览运行的入口"></span>

### 1.2 Entrance to preview operation

♪ Start the scene ♪[build  publish](/released/web/) You can certainly be the first to load and display as a project entry after you have the print version on the line. As figure 1-4 shows, set the start-up scene in the build public.

<img src="/zh/3.0/basics/ide-game-1-4.png" alt="1-4" style="zoom:80%;" />

(Figures 1-4)

But in the project,**preview and run**When debug, sometimes it is not hoped that the start-up scenario will be prioritized, which will make the debugging process very long. So, click on the lower arrow in the red circle 1-5, click on the click, click on the check-out.`Startup Scene` Or...`Current Scene` As preview and run**Entrance**。

<img src="/zh/3.0/basics/ide-game-1-5.png" alt="1-5" style="zoom:80%;" />

(Figures 1-5) 

> The current scenario is the scene that is currently open for editing in IDE.



<span id="二ide预览运行面板的作用"></span>

## 2. The role of IDE preview run panel

<span id="21-不运行时"></span>

### 2.1 Not running

First.[Customise Interface Layout](/basics/ide/layouts/), preview and run windows are drawn in the manner shown in figure 2-1 below to facilitate observation of effects.

<img src="/zh/3.0/basics/ide-game-2-1.webp" alt="2-1" style="zoom:50%;" />

(Animation 2-1)

The advantage of this layout is that it can facilitate developers to perform UI layout and typesetting. This is also a function of the preview running window when it is not running. As shown in the animation 2-2, in the scene panel, the 2D and 3D interfaces cannot be displayed at the same time. If I want to display a label under the model and need to align their positions, then I need to preview the run window Observe the effect.

![2-2](/zh/3.0/basics/ide-game-2-2.webp)

(Animation 2-2)

In fact, before clicking the run button, the preview run window only does not execute the script, and other effects will be displayed. For example, the particle effect is shown in the animation 2-3. However, for the sake of efficiency, the particle effect is not displayed in real time in the preview running window. It is refreshed every once in a while.

![2-3](/zh/3.0/basics/ide-game-2-3.gif)

(Animation 2-3)

<span id="22-运行时"></span>

### 2.2 Runtime

Click to run, and then run even the script. As shown in figure 2-4, click to run buttons will jump to preview and run interface, adding to Main Camera a script (section VI of the reference document [Use 3D Sprite](/3d/sprite3d/). This script will not be executed if you do not click to run.

<img src="/zh/3.0/basics/ide-game-2-4.webp" alt="2-4" style="zoom:50%;" />

(Animation 2-4)



<span id="三预览运行面板的功能"></span>

## 3. Preview the function of running panel

<span id="31-分辨率"></span>

### 3.1 Resolution

When not running, as shown in animation 3-1, the resolution at which the preview runs is the resolution in the project settings.

<img src="/zh/3.0/basics/ide-game-3-1.gif" alt="3-1" style="zoom:50%;" />

(Animation 3-1)

If it is running, there are many options to choose from for resolution, as shown in the animated picture 3-2. You can also create your own options. Dimensions is the name of the option. After clicking the check mark, you can set the required resolution value.

<img src="/zh/3.0/basics/ide-game-3-2.webp" alt="3-2" style="zoom:50%;" />

(Animation 3-2)

<span id="32-横屏和竖屏"></span>

### 3.2 Horizontal and vertical screens

When running, click the icon as shown in Figure 3-3 to switch between horizontal and vertical screen display.

<img src="/zh/3.0/basics/ide-game-3-3.webp" alt="3-3" style="zoom:50%;" />

(Animation 3-3)

<span id="33-缩放恢复1x"></span>

### 3.3 Zoom, restore 1X

The preview run panel supports scaling and can be quickly restored to 1x the size. The operation is as shown in the animation 3-4.

<img src="/zh/3.0/basics/ide-game-3-4.webp" alt="3-4" style="zoom:50%;" />

(Animation 3-4)

<span id="34-静音"></span>

### 3.4 Mute

If there is audio in the project, click the icon as shown in Figure 3-5 to mute the demo while the preview is running.

<img src="/zh/3.0/basics/ide-game-3-5.webp" alt="3-5" style="zoom:80%;" />

(Animation 3-5)