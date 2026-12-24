---
title: "IDE shortcut keys and mouse interactive operations encyclopedia"
description: "IDE ' s basic interactives are a combination of keyboard input, shortcuts, mouse interaction, mouse and keyboard functions."
slug: "basics/ide/shortcutkeycombinations"
---

> Author: charley

IDE The underlying interactives are a combination of keyboard input, shortcuts, mouse interaction, mouse and keyboard functions.

This presentation IDE . The following are, unless specified in particular: **Windows Default Keys**;Mac `Ctrl` Corresponding `Command` (in % of source code) `mod` is the cross-platform modifier key.

> Most of the items listed in this section are found in IDE in the project value. The vast majority of them can be viewed and modified in the menu **Edit → Preferences → Shortcuts** (see chapter 6 for details).

<span id="1通用的基础交互"></span>

<span id="1-common-basic-interaction"></span>


## 1. General basis interactions

Hierarchy panel, Inspector, Project Panel, etc. will be used almost everywhere, so the generic interactive and global shortcuts are introduced first.

<span id="11-切换面板显示层级"></span>

### 1.1 Switch panel display level

IDE The functional panel can be randomly drawn; within the same window, click on the panel tab to display the hierarchy, as shown in figure 1-1.

![Figure 1-1](/zh/3.0/basics/ide-shortcutkeycombinations-1-1.gif)

(Figures 1-1)

In addition to clicking on labels, the following shortcuts can be used to focus on common panels:

| Function Name | Operation |
| --- | --- |
| Scene | Ctrl + 1 |
| Run Panel Game | Ctrl + 2 |
| Inspector  Inspector | Ctrl + 3 |
| Hierarchy panel  Hierarchy | Ctrl + 4 |
| Assets panel  Project | Ctrl + 5 |
| Console | Ctrl + 6 |
| Timeline | Ctrl + 7 |

<span id="12-全局编辑与文件节点操作"></span>

### 1.2 Global editing and files, node operations

<span id="121-撤销重做与保存"></span>

#### 1.2.1 Withdrawal, redone and preservation

| Function Name | Operation |
| --- | --- |
| Undo | Ctrl + Z |
| Redo | Ctrl+Y, or Ctrl+Shift+Z |
| Save | Ctrl + S |

> Saves as a global shortcut, and the subsequent modules are not repeated. Mac delete `Delete` It's still available. `Command + Backspace`。

<span id="122-重命名f2"></span>

<span id="121-rename-f2"></span>


#### 1.2.2 Rename: F2

Whether node names or files, folders, use the shortcuts `F2` to enter the renaming mode.

Mouse operation: about half a second after `Click to Select` `Single Click`, the effect being the same as F2.

<span id="123-复制剪切粘贴删除选中"></span>

<span id="122-copy-paste-delete-select"></span>


#### 1.2.3 Copy, cut, paste, delete, select

On Hierarchy panel, project panel, scene panel, etc., select node or file to use after:

| Function Name | Operation |
| --- | --- |
| Copy | Ctrl + C |
| Cut | Ctrl + X |
| Paste | Ctrl + V |
| Paste In situ | Ctrl + Shift + V |
| Paste as a Son | No default key, bind in preference settings |
| Delete | Delete (Mac can also use Comand + Backspace) |
| Select All | Ctrl + A |
| Select Single | Left mouse button |
| Multiple | Ctrl + Left Mouse |
| Uninterrupted multiples | Shift + Left Mouse |

<span id="13-层级面板的常用操作"></span>

### 1.3 Common operations of the hierarchical panel

<span id="131-创建空节点"></span>

#### 1.3.1 Create empty node

Create empty node quickly with shortcuts, except context menu:

| Function description | Operation |
| --- | --- |
| Create an empty node under root | Ctrl + Shift + N |
| Create an empty node for the currently selected node | Alt + Shift + N |
| Create an empty father for the current selection of none (multiple options) | Ctrl + Shift + G |

> 2D empty node for Sprite, 3D empty node for Sprite3D.

<span id="132-层级顺序调整快捷键"></span>

#### 1.3.2 Hierarchy Order Adjustment Shortcuts

| Function description | Operation |
| --- | --- |
| Move down one layer | Ctrl + ↑ |
| Move One Up | Ctrl + ↓ |
| Move to Top / To Bottom | No default key, bind in preference settings |

<span id="133-展开全部子节点alt--鼠标左键单击"></span>

<span id="132-expand-all-sub-nodes-alt--left-mouse-click"></span>

<span id="133-sequence-adjustment-of-hierarchical-panels"></span>


#### 1.3.3 Expand all subnode: Alt+ left mouse click

Normally, the triangle arrows before click node will open a layer of none.

When using the `Alt + 鼠标左键单击` triangle arrow, all sub-hierarchy can be expanded, as shown in figure 1-2.

![Figure 1-2](/zh/3.0/basics/ide-shortcutkeycombinations-1-2.webp)

(Figures 1-2)

<span id="134-层级面板的拖拽调整顺序"></span>

#### 1.3.4 Drag adjustment order for Hierarchy panel

<span id="1341-拖拽为目标节点的下级节点"></span>

##### 1.3.4.1 Drag targets node node

Select node and drag to target node by pressing the left button. The target is untangled when it is green rectangled, as shown in figure 1-3.

![Figure 1-3](/zh/3.0/basics/ide-shortcutkeycombinations-1-3.webp)

(Figures 1-3)

<span id="1342-拖拽为目标节点同级之后"></span>

<span id="1342-drag-after-target-nonee"></span>

##### 1.3.4.2 Drag after target node

Draws the green line when it falls below the target node and node is released after the target is equal to the hierarchy, as shown in figure 1-4.

![Figure 1-4](/zh/3.0/basics/ide-shortcutkeycombinations-1-4.webp)

(Figures 1-4)

<span id="1343-拖拽为目标节点同级之前"></span>

<span id="1343-drag-before-target-nonee-peer"></span>

##### 1.3.4.3 Drag before target node peer

Draw when the green line falls above target node unwinds and node is ahead of target hyerarchy, as shown in figure 1-5.

![Figure 1-5](/zh/3.0/basics/ide-shortcutkeycombinations-1-5.webp)

(Figures 1-5)

> 2D none can only draw under Scene2D, 3D node can draw only under Scene3D, neither of which can be mixed with the other.

<span id="14-层级与场景的通用操作"></span>

<span id="12-common-operations-on-files-and-nodes"></span>


### 1.4 Common operations of levels and scenes

<span id="141-节点视窗聚焦f"></span>

<span id="141-window-focus-of-3d-nodes-f"></span>


#### 1.4.1 node window focus: F

After the Hierarchy panel or scene is selected, press `F` to focus the window camera on the node, as shown in figures 1-6.

![Figure 1-6](/zh/3.0/basics/ide-shortcutkeycombinations-1-6.gif)

(Figures 1-6)

> The left mouse button doesuble-click 3D node, or focus. The focus behaviour of 2D/3D node is based on the current window type of the scene.

<span id="142-复制并粘贴节点ctrl--d"></span>

#### 1.4.2 Copy and paste nodes: Ctrl + D

After 2D/3D node is selected in the hierarchy or scenario, `Ctrl + D` can be quickly copied and pasted (Duplicate).

<span id="15-运行预览功能"></span>

### 1.5 Run preview function

After editing, IDE Provision IDE The buttons are shown in figure 1-7 for internal previews, browser previews, cellular scanning previews, desktop previews, etc.

![Figure 1-7](/zh/3.0/basics/ide-shortcutkeycombinations-1-7.png)

(Figures 1-7)

Except for mouse clicks, the following functions have default shortcuts (the desktop end-of-life player does not have the default shortcut, only clicks or self-bound stop/suspension items are supported):

| Function description | Operation |
| --- | --- |
| IDE Preview of the internal run | Ctrl + P |
| Run preview in browser | Ctrl + Shift + P |
| Mobile Scanning Run Preview | Ctrl + Shift + O |
| Stop playing / Pause Continue / Step Down | No default key, bind in preference settings |

<span id="16-其它全局功能"></span>

<span id="16-property-panel-operation"></span>


### 1.6 Other global functions

| Function description | Operation |
| --- | --- |
| Quick Search | Ctrl + Alt + P |
| Load Editor | Ctrl + Alt + R |

<span id="17-属性面板操作"></span>

### 1.7 Operation inspector

<span id="171-属性数值滑动输入"></span>

#### 1.7.1 Proxy value slide input

When you have a number type, the mouse moves to the input box to a two-way arrow style that allows you to revalue the drag along the arrow or to type on the keyboard after the frame.

<span id="172-属性保存ctrl--s"></span>

<span id="162-attribute-saving-ctrl--s"></span>


#### 1.7.2 Production Save: Ctrl + S

Either inspester or changes in the scene can be saved `Ctrl + S` (same as 1.2.1).

<span id="22d-场景视窗交互"></span>

## 2-D landscape interface

Enables a 2D scene window when located in Scene2D or 2D prefab node.

<span id="21-视窗平移与缩放"></span>

### 2.1 Window Migration and Scale

| Function description | Operation |
| --- | --- |
| Move View Stages | Middle drag and right drag |
| Scroll window contents up and down | Mouse Wheel |
| Scale Window Contents | Ctrl + Mouse Wheel (default) |
| 2D scene magnification | Ctrl + = |
| 2D Scene Shrink | Ctrl + - |
| 2D scene recovery scale | Ctrl + 1 |

The effect is shown in Figure 2-1:

![Figure 2-1](/zh/3.0/basics/ide-shortcutkeycombinations-2-1.webp)

(Figure 2-1)

> **Note:**  
> 1. Scale Hot Keys can be changed to "rolls only " in **Scene View Settings → Painting**; default is `Ctrl + 滚轮` Scale, a simple roller scrolling content.  
> 2. `Ctrl + 1` The default configuration is also a binding key for the "Change to scene panel" and "2D restore scale". Toggle the panel to the menu/ global acceleration keys; the scene is restored to scale when the 2D scene focus is edited. If conflict occurs, one of the preferred settings can be changed.

<span id="22-节点容器与类型"></span>

### 2.2 node packagings and types

| Function description | Operation |
| --- | --- |
| Convert to Pack | Ctrl + B |
| Unggroup | Ctrl + U |
| Convert node type | Ctrl + T |
| Edit Graphic / Physical Help Line Switches | T |

> `T` The editable aids used in 2D scenes to switch collider shapes, joints, Line2D, etc.; in 3D scenes `T` are hybrid transformation tools (see chapter 3), which are effective with the current scenario type.

<span id="23-多选对齐与尺寸"></span>

### 2.3 Multiple alignment and dimensions

After multiple selection of equals 2D node, the following alignment and equivalence shortcuts (default):

| Function description | Operation |
| --- | --- |
| Left Alignment | Ctrl + Alt + 1 |
| Centre right and left | Ctrl + Alt + 2 |
| Right | Ctrl + Alt + 3 |
| Up | Ctrl + Alt + 4 |
| Centre Up and Down | Ctrl + Alt + 5 |
| Align | Ctrl + Alt + 6 |
| Same width | Ctrl + Alt + 7 |
| Same height | Ctrl + Alt + 8 |

<span id="33d-场景视窗交互"></span>

<span id="2-2d-scene-window-interaction"></span>

<span id="3-3d-scene-window-interaction"></span>


## 3, 3D scene window interactive

There are two main types of operations in the 3D scenario:

One is to change the position and angle of the window camera and to observe the scene like a human eye;

The second is to adjust the model position, rotate with scale, and put it in the right position.

> For more systematic illustrations and descriptions see [3D Scene Editors Basic Interactivity](/ide/sceneeditor/basic/). Below is a summary of the shortcuts and core operations that match the 3.4 source code.

<span id="31-操作视窗摄像机"></span>

### 3.1 Operating the window camera

<span id="311-旋转视窗摄像机鼠标右键"></span>

#### 3.1.1 Rotate window camera: right mouse button

Press`Right` on a continuous basis into rotation mode, moving the mouse on the screen to change the view angle; unleashing is exiting. The effect is shown in figure 3-1.

![Figure 3-1](/zh/3.0/basics/ide-shortcutkeycombinations-3-1.webp)

(Figure 3-1)

<span id="312-空间位移视窗摄像机"></span>

<span id="312-spatial-displacement-window-camera"></span>


#### 3.1.2 Space-placed window camera

Press the right-click while using the following key to move relative direction:

| Function description | Operation |
| --- | --- |
| Camera moving up. | right-click  + E |
| Camera moving down. | right-click  + Q |
| Camera to the left. | right-click  + A |
| Camera to the right. | right-click  + D |
| Camera move forward. | right-click  + W |
| Camera moving back. | right-click  + S |

The effects are shown in figure 3-2.

![Figure 3-2](/zh/3.0/basics/ide-shortcutkeycombinations-3-2.webp)

(Figures 3-2)

> The camera is in relative direction, up and down, and is rotated with the perspective.

**Accelerating displacement:** Press on the above combination `Shift`, i.e. right-click + Shift + (E, Q, A, D, W, S).

<span id="313-屏幕内位移视窗摄像机q--鼠标中键"></span>

<span id="313-displace-the-window-camera-in-the-screen-q--middle-mouse-button"></span>


#### 3.1.3 Screen-inward window camera: Q/ Mouse Middle Key

In addition to the Right Key + Q/E/A/D, any directional shift can be made using `Q` or middle mouse buttons.

After pressing `Q`, the left key drag can be used to move the camera, as shown in figure 3-3.

![Figure 3-3](/zh/3.0/basics/ide-shortcutkeycombinations-3-3.webp)

(Figures 3-3)

`Q` Switches tool mode and exits to other tools (e.g. W/E/R/T). Temporary flat-shifting changes are recommended **Middle Key Drag**: drop drag is valid and loose automatic recovery.

<span id="314-视窗摄像机缩放鼠标滚轮"></span>

#### 3.1.4 Window camera zoom: mouse wheel

The wheels were moved by mobile cameras (scale from view), as shown in figure 3-4.

![Figure 3-4](/zh/3.0/basics/ide-shortcutkeycombinations-3-4.webp)

(Figures 3-4)

<span id="315-视窗摄像机绕焦点中心旋转alt--左键拖拽"></span>

#### 3.1.5 Rotate the window camera around the focus center: Alt + left-click drag

Select the object first and focus it with `F` drag`Alt + 左键` to rotate around the focus as shown in Figure 3-5.

![Figure 3-5](/zh/3.0/basics/ide-shortcutkeycombinations-3-5.webp)

(Figures 3-5)

<span id="316-保存与切换摄像机位置"></span>

#### 3.1.6 Preservation and conversion of camera positions

| Function description | Operation |
| --- | --- |
| Save the current edit camera slot to the slot 1～9 | Ctrl + Shift + 1～9 |
| Switch to saved camera position 1～9 | Number Key 1～9 |

<span id="317-标准六视图"></span>

#### 3.1.7 Standard VI view

| Function description | Operation |
| --- | --- |
| Top View | Shift + Alt + 1 |
| Bottom View | Shift + Alt + 2 |
| Left View | Shift + Alt + 3 |
| Right View | Shift + Alt + 4 |
| Front View | Shift + Alt + 5 |
| Back View | Shift + Alt + 6 |

<span id="318-编辑相机与选中物体的对齐"></span>

#### 3.1.8 Edit camera alignment with selected object

| Function description | Operation |
| --- | --- |
| Align selected object to editing camera (select 3D object to edit camera posture) | Ctrl + Shift + F |
| Alignment edit camera to selected object | Shift + F |

<span id="319-烘焙相关快捷键"></span>

#### 3.1.9 Breading Related Shortcuts

| Function description | Operation |
| --- | --- |
| bake | Ctrl + Shift + C |
| bake lightmap | Ctrl + Shift + L |
| bake everything. | Ctrl + Shift + B |

<span id="32-操作模型"></span>

### 3.2 Operation model

Available `W`, `E`, `R`, `T` toggle, rotate, scale and mix:

| Shortcut Name | Press the key. |
| --- | --- |
| Model Offset Tool | W |
| Model Rotation Tool | E |
| Model scale tool | R |
| Mixed Edit Model | T |

<span id="321-模型位移工具w"></span>

#### 3.2.1 Model displacement tool: W

After entering the migration tool, the model has a red green blue axis and a surface plate. The three axes correspond to X/Y/Z, and the colour corresponds to the top right corner coordinate axis. Drag a axis to move along the axis in equals, as shown in figures 3-6.

![Figure 3-6](/zh/3.0/basics/ide-shortcutkeycombinations-3-6.gif)

(Figures 3-6)

> If the rotation is all in 0, the tow single axis is normally only repositioned to that axis; if rotated, it may affect other fractions simultaneously.

Three sides: blue XY, green XZ, red YZ. Drags can be moved evenly within that plane, as shown in figures 3-7.

![Figure 3-7](/zh/3.0/basics/ide-shortcutkeycombinations-3-7.gif)

(Figures 3-7)

<span id="322-模型旋转工具e"></span>

#### 3.2.2 Model rotation tool: E

After entering the rotation tool, the red-green blue arc and the outer white circle appear; there is a semi-transparent circle at the time of suspension.

The drag arc rotates around the corresponding axis, as shown in figures 3-8.

![Figure 3-8](/zh/3.0/basics/ide-shortcutkeycombinations-3-8.gif)

(Figures 3-8)

The outer white circle rotates vertically relative to the screen, as shown in figures 3-9.

![Figure 3-9](/zh/3.0/basics/ide-shortcutkeycombinations-3-9.gif)

(Figures 3-9)

Draws on a semi-transparent circle can rotate from any angle, as shown in figures 3-10.

![Figure 3-10](/zh/3.0/basics/ide-shortcutkeycombinations-3-10.gif)

(Figures 3-10)

<span id="323-模型缩放工具r"></span>

#### 3.2.3 Model scaling tool: R

Enter the scale tool with a three-colour axis, a central white block and an outer white circle. Tow single axis can be a single scale, as shown in figures 3-11.

![Figure 3-11](/zh/3.0/basics/ide-shortcutkeycombinations-3-11.gif)

(Figures 3-11)

The central white block is a three-axis equivalent ratio to the outer white circle, at a different rate, as shown in figures 3-12.

![Figure 3-12](/zh/3.0/basics/ide-shortcutkeycombinations-3-12.gif)

(Figures 3-12)

<span id="324-模型工具集合t"></span>

#### 3.2.4 Model tool collection: T

`T` Enter the mix tool, move/ rotate/ scale controls together. Note that the blend mode drops the central white block scale, using only the outer circle as a whole scale and the single axis of the axis scale, as shown in figures 3-13.

![Figure 3-13](/zh/3.0/basics/ide-shortcutkeycombinations-3-13.gif)

(Figures 3-13)

<span id="325-模型的多选"></span>

#### 3.2.5 Multiple selection of models

Supports box selection, Shift, and Ctrl. The box pulls out the rectangle and the object that falls within the box (relatively or far) is selected; the Shift/Ctrl superpoint is also selected.

> The selected model shows the red border (the contours show the switch in the settings).

<span id="4时间轴动画编辑快捷键"></span>

<span id="4-timeline-animation-editing-shortcut-keys"></span>


## 4. Time-axis Animation Shortcut

<span id="41-时间轴帧面板"></span>

<span id="41-shortcut-keys-for-the-timeline-frame-panel"></span>


### 4.1 Time frame panel

| Function description | Press the key. |
| --- | --- |
| Insert Blank Frame | F5 |
| Remove Blank Frame | Shift + F5 |
| Remove Keyframe | Delete |
| Copy Keyframe | Ctrl + C |
| Paste Keyframe | Ctrl + V |
| Keyframe | Ctrl + A |
| Play / Stop (Focus is not in the input box) | Enter |
| Focus on Selected Keyframe | F |
| Vertical scrolling in frame panels | Ctrl+ Wheel |

<span id="42-时间轴曲线面板"></span>

<span id="42-shortcut-keys-for-the-timeline-curve-panel"></span>


### 4.2 Time axis curve panel

| Function description | Press the key. |
| --- | --- |
| Lock frame scale (no scale), with the mouse centred on unlimited scale accuracy | Ctrl+ Wheel |
| Locked property scale (no scale), with mouse at its centre unlimited scale frame accuracy (extension to visible 0 frames may not be at its centre with the scale 's previous pointer) | Alt+ Wheel |
| Locked property scale, with mouse-centric caps on scale frames (always pointer-centred; to 0 frames are prohibited to shrink again, only to zoom in) | Alt + Shift + Wheel |
| Lock horizontally when moving keyframe | Hold on, Shift. |
| Lock vertically when moving keyframe | Hold on to Ctrl. |

> For more information see ["The Animation of Time Axis."](/ide/animationeditor/timelinegui/).

<span id="5着色器蓝图编辑器快捷键"></span>

<span id="5-blueprint-editor-shortcut-keys"></span>


## 5. Shader Blueprint Editor Shortcuts

This chapter is intended to deal with **Shader Blueprint**(Shader Blueprint). Script logical blueprints with node shortcuts differ. See the corresponding blueprint document.

<span id="51-生成节点快捷键"></span>

### 5.1 Generate node shortcut keys

On the Shader Blueprint canvas, the **Hold it.** letter/numeric key(s) is again **Left mouse click** blank, which quickly generates node (hereinafter are the usual built-in entries):

| Function description | Shortcut Keys |
| --- | --- |
| Fast node | 1 + Left Mouse |
| Quick Generate Vector2 none | 2 + Left Mouse |
| Quick Generate Vector3 none | 3 + Left Mouse |
| Quick Generate Vector4 none | 4 + Left Mouse |
| Quick Generate Boolean none | b + left mouse button |
| Quick Generate If none | i + left mouse button |
| Int none | I + Left mouse button (note upper case I, different from If lower case i) |
| Quick Generate | c + left mouse button |
| Quick Generate sampler2D / Time (same) | t+ Left Mouse |

> Part of node shares the same shortcut keys (e.g. `t` This may be registered at the same time as Time and sampler2D. The actual pop-up or creation is based on the current blueprint version and node registration order; it can also be created by context menu or node search.

<span id="52-画布鼠标交互"></span>

<span id="52-blueprint-mouse-interaction"></span>


### 5.2 Painting Mouse Intersection

| Function description | Press the key. |
| --- | --- |
| Move canvass | Middle or right mouse button press drag |
| Scale canvas | Mouse Wheel |

> For a full description of Shader Blueprint, see [Blueprint Editing Module](/ide/shaderblueprint/).

<span id="6在偏好设置中自定义快捷键"></span>

## 6. Custom shortcuts in preferences

Menu **Edit → Preferences**, select **Shortcut** after opening (corresponding type `ShortcutKeys`), view and modify the default bindings, grouping around as follows:

| Group | Examples of coverage |
| --- | --- |
| Global | Play, browser preview, sweep preview, quick search, menu command hot keys, etc. |
| Scene operation (general) | Copy node, focus, create empty node, paste in situ, hoirarchy move down, etc. |
| Scene Operation (2D) | Packagings, scale, alignment, editing guides, etc. |
| Scene Operation (3D) | Six views, camera alignment, baking, etc. |

If you change the attachment, the shortcut key is used. Clearing a hot key means unbound by default.

This article does not contain all items (e. g. stop playing, step frame, paste to subnode, etc.) that are "free of default value ", which allow custom only, subject to the preference to set the entries listed in the panel.
