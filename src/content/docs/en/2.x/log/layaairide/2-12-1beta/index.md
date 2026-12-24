---
title: "LayaAirIDE 2.12.1beta release notes"
description: "LayaAirIDE 2.12.1beta release notes"
slug: "log/layaairide/2-12-1beta"
draft: true
---

## Additional functionality:

  Increase late disposal of ScalableAO

  Add 1 byte, 2 byte, 3 byte vertex description, which can be passed on to the antribute parameters according to the project requirements and can be condensed to the top data.

  Add global static and dynamic merge switches

## Functional adjustment and optimization:

   Converts DepthNomalTexture values from a line value in world space to a line value in a view space

   Modify the initial value in DepthNomalTexture

   The life cycle of a strong RenderableSprite3D

## 2D:

   Upgrade box2d.js source code, corresponding to box2d version 2.4.1

   New spine adaptation, currently 3.7, 3.8 versions

   2D default opens anti-saw teeth

   After restoring the Workder Loader operation, load the picture with the alpha channel on the Fire Fox Browser flower screen

   Fix the LED secondary re-refug

   Show bugs when restoring HSlider, VSlider max < min

   Opened up a library of live2d adaptation, git address:https://gitee.com/layabox/live2d

## Unity plugin:

   Fixing the misreported bugs from the export scenario file hierarchy
  
   Texture compression options to local tools

## IDE:

## Add:

   Create new prefabricated structures at the same level as new scenes 

   Add a new text component (Text, TextArea, etc.) box input 

   Full support for new box2D 2.4.1 version API 

   Add project bar to refresh shortcuts (Win: Ctrl+Shift+F5, MAC:command+Shift+F5)

   Project Settings (F9) add spine 3.7, spine 3.8 library check

   Add IDE installation package to MAC version (.dmg)  

   MAC version supports M1 chip

   MAC Version Add Shortcut: Full Screen and Exit Full Screen (control + Company + F), Minimize (command + M)

## Optimization:

   Optimizing Texture Photo Conversion Efficiency (VIP) 

   Optimize texture compressed images with a 2-size resized sub-dimensional/symmetrical image without stretching (auto-processed according to format) (VIP)

   Bin Directory Redundant File Remove

   Optimization: Non-UI components do not display preset save buttons 

   Optimization: add component menus to exclude components that do not inherit Laya.Script  

   Optimization: batchable to set default properties for multiple resources

   Optimization: version.json joins administration when version management is enabled

   Optimization: View layout effects that can be seen in IDE for VBox, HboxUI components 

   Optimization: The original UI editor ' s selection box will vary with scaling and may cause a side to disappear by scaling, and the optimisation will fix the border pixel size and never disappear.

   Update the pppo game development toolkit

## #Bug repair:

   Fixing the wrong bug released by the Open Area Project 

   Malformed setup 9 m3 for the TextArea component IDE

   Fix bitmap font Bitmapfong with no instant update problem in IDE

   Repair of the label component and conversion of bugs of the button-type component 

   Fixing script components to select and drag problems 

   Fix colorPicker skin  

   Fix with Alt+left, copy a component, unrenewed bug in the hierarchy panel

   Errors caused by restoring file drag-and-drop from same folder deleting bugs
