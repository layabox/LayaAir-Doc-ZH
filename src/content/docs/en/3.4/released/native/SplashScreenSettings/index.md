---
title: "Startup Page Settings"
description: "This document describes how to configure the application Startup Page (Splash Screen) in the LayaNative project, including by using both visualization settings of IDE and manual modification of the configuration file."
slug: "released/native/splashscreensettings"
---

This document describes how to configure the application Startup Page (Splash Screen) in the LayaNative project, including by using both visualization settings of IDE and manual modification of the configuration file.

<span id="1-ide-设置"></span>

## 1. IDE Settings

In LayaAir IDE, Startup Page can be configured in a visual manner through Project Settings Interface.

![IDE Startup Page Settings](/zh/3.3/released/native-splashscreensettings-ide.jpg)

<span id="配置步骤"></span>

### Configure Steps
1.  Open LayaAir IDE.
2.  Found and opened in the top menu bar or toolbar **Project Settings  (Project Settings)**.
3.  Select the left side navigation bar **Startup Page  (Splash Screen)**.
4.  Configure the following in the right side panel:

<span id="参数说明"></span>

### Description of parameters

*   **Activate (Enable)**: Tick this to enable Startup Page.
*   **Background Color (Background Color)**: Click on the color block to select the background colour for Startup Page.
*   **Picture (Image)**: Sets the image resource path (e. g. `bin/splash.png`) displayed by Startup Page. Click on the folder icon to browse the selected file.
*   **Fit Mode**: Select the pattern for the display of pictures.
    *   **Centre**: Keep the original image in the centre.
    *   **scale  (Contain)**: Keep the width scale scale and ensure that the picture is fully displayed on the screen.
    *   **Overwrite (Cover)**: Keep the width ratio scale and fill the entire screen (possibly crop the edge).
    *   **Pull.**: Stretch pictures full of screens (possibly deformed).
*   **Minimum Display Time (Min Display Time)**: Sets the shortest time (usually in seconds) that Startup Page displays. Slider blocks or direct input values are adjusted.
*   **Allow active in preview**: After ticking, startup Page will also be shown when the inside of IDE preview and run.

---

<span id="2-手动设置-configini"></span>

## 2. Manual settings (config.ini)

Except in. IDE , you can directly modify the print directory `config.ini` Filed `[waterMark]` Node to configure Startup Page. This is very useful when you need to fine-tune or automate the existing public package.

**Configure File Location**: Under the post-publish resource directory `config.ini` (e. g. `publish/windows/resource/config.ini`)

<span id="参数详解"></span>

### Parameter Details

| Parameter Name | Type | Example value [v] | illustrate |
| :--- | :--- | :--- | :--- |
| **Enabled** | Boolean | `true` | Whether to start Startup Page functionality. <br> `true`: Open <br> `false`: Close |
| **BackgroundColor** | String | `'#000000'` | Background colour, supporting hexadecimal colour string. |
| **Image** | String | `image/splash.png` | Path to the image file (as opposed to the resource root directory). |
| **FitMode** | String | `Center` | Photo adaption mode corresponding to options in IDE <br>- **Center** (centre) <br>- **Contain** (scale) <br>- **Cover** (cover) <br>- **Fill** (extension) |
| **Duration** | Integer | `5000` | Displays the duration, note the unit here is **milliseconds (ms)**. |
| **PositionX** | Float | `0.5` | The percentage of the horizontal position of the centre of the picture (0.0 ~ 1.0).<br> `0.5` is in the centre. |
| **PositionY** | Float | `0.3` | The percentage of the vertical position of the centre of the picture (0.0 ~ 1.0). <br> `0.3` indicates 30% of the position at the top. |

<span id="配置示例"></span>

### Configure Example

```ini
[waterMark]
Enabled=true
BackgroundColor='#000000'
Image=image/splash.png
FitMode=Center
Duration=5000       #5000ms = 5秒
PositionX=0.5
PositionY=0.3
```
