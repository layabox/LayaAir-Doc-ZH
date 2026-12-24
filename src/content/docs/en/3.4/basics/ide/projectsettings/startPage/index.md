---
title: "Startup Page Configuration"
description: "Startup Page refers to the first image displayed before the game formally enters the loading and running process to display the game or company logo (please list the LOGO logo for the engine) while buffering the black screen waiting time brought by the Engineering Fundamentals library."
slug: "basics/ide/projectsettings/startpage"
---

> Author: Charley

<span id="1启动页配置"></span>

## 1, Startup Page Configuration

Startup Page means **First image before the game formally enters the loading and running process**, which is used to display the game or the company ' s logo (please list the LOGO logo for the engine) while buffering the black screen waiting time brought by the Engineering Fundamentals library from the visual load.

If no settings are available, the system uses only default start icons built in the engine. A developer can also customize the display content and style of Startup Page to enhance product professionalism and brand recognition, depending on project requirements.

Startup Page Configure interface, as shown in Figure 1-1:

![1-1](/zh/3.3/basics/ide-projectsettings-startpage-1-1.png) 

(Figures 1-1)

<span id="11-激活"></span>

### 1.1 Activation

Use to control whether Startup Page is enabled.

When ticked, the Startup Page will be displayed before the game is officially running;

When not ticked, the Startup Page feature closes and the game goes directly to the load or first scene.

<span id="12-背景颜色"></span>

### 1.2 Background Colours

Background colour for setting the Startup Page.

Check to customize the plain colour background of Startup Page, which is often used to match the colours of LOGO to avoid visual smugs resulting from the default background colours and the non-concording of the custom LOGO.

<span id="13-图片"></span>

### 1.3 Photos

Specifies the icon or picture contents that are displayed in Startup Page.

Use the icon that the engine carries itself by default; **Picture resources must be placed under `bin` directory** when custom pictures are defined to ensure that they can be properly loaded during the start-up phase.

It is recommended that a clear and proportionate picture resource be used to match different resolution devices.

<span id="14-适配"></span>

### 1.4 Fitness

The following modes are supported by setting the display of Startup Page pictures on screen and scale:

- **center** (centre): Pictures are centered and no scale is performed
- **fill** (fill): stretching the picture to fill the screen, which may result in a deformation
- **contain** (includes): Scale to full screen sizes, with full picture displays, may leave blanks
- **cover** (overwrite): Scale to cover the entire screen, subject to a ratio, which may be trimmed in parts

The appropriate fit model can be selected according to the graphic design and the characteristics of the platform.

<span id="15-最小显示时间"></span>

### 1.5 Minimum display time

The minimum display time used to set the Startup Page is in seconds.

Even if the game starts very quickly, Startup Page will show at least the time to avoid flashing over and influencing perception.

This parameter is usually used to ensure the integrity of brand displays.

<span id="16-允许在预览中激活"></span>

### 1.6 Allow activation in preview

To control whether Startup Page is effective under preview mode.

When ticked, startup Page effects can be seen in the editor or preview environment;

When not ticked, Startup Page only shows in a post-official public version that allows for rapid debugging of the development phase without disruption.

<span id="2其它说明"></span>

## 2. Other notes

Although technically, we have opened up the image replacement of Startup Page and the ability to display it.

But recommend developer and custom LOGO Keep side by side LayaAir Engine brand. LOGO the display of the

If the Startup Page is not shown in exceptional circumstances, keep the text identification of the copyright of the engine in any visible location of the Startup Page or load the page, as follows:

```
Powered by LayaAir Engine
```

