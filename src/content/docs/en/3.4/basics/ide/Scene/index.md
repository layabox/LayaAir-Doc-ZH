---
title: "Scene Panel"
description: "Presentation on the role of the LayaAir IDE landscape panel, the Gizmos-assisted visualization, and display settings and common interactive tools in 2D and 3D scenarios."
slug: "basics/ide/scene"
---

<span id="1场景面板的作用"></span>

## 1, the role of the landscape panel

The scene panel is a visualized work area for viewing and editing the contents of the scene in LayaAir IDE. Developer selects objects, uses mobile, rotating, scale, alignment, etc. tools, or drags resources or node types directly into the creation of the scene. The scene is usually edited by locating objects, confirming the parent structure in Hierarchy panel, then visualizing the scene, and looking at or refining parameters through the Inspector panel; when you set a level, you can also install the terrain, lights, barriers, roles, etc. here. The landscape panel supports both 2D and 3D content and displays the corresponding view and tools according to the current scene and the object.

![The scene panel is related to the location of Hierarchy panel, Inspector](/zh/3.4/basics/ide-scene-scene-panel-overview.png)

<span id="2gizmos-与辅助可视化"></span>

## 2. Gizmos and Auxiliary Visualization

<span id="21-认识-gizmos"></span>

### 2.1 Awareness of Gizmos

Gizmos is an editorial aid that shows the contents of the panels in the scenes, which are used to identify objects that are not easily identified by ordinary images, such as cameras, lights, reflection probe. They serve mainly as scene editors and are not displayed as a regular game.

Gizmos is not just an object icon. After the object is selected, the scene panel may also display assistive frames such as cone, range of exposure, direction, boundary; some help lines have edit handles to drag and can be adjusted directly to the object 's scope, angle or size.

| Type | Role | Common display |
| --- | --- | --- |
| Object Icon | Mark the location and type of objects such as cameras, lights and reflection probe | Display object when currently edited view and not hidden |
| Help Frames | Expression of vision, range of exposure, direction or boundary | Usually displayed after the corresponding object is selected |
| Cross handles. | Adjust the scope, angle, size or change of object | Display after selected object and entered the corresponding editing status |

:::tip
Closes the Display Icon only to hide object icons, not necessarily to hide the range frame and edit handles that appear after the selected object.
:::

<span id="22-gizmos-图标速查"></span>

### 2.2 Gizmos icon quick check

LayaAir IDE there are multiple objects that share the same Gizmos icon, so the table below is grouped by the actual icon instead of repeating the same picture for each object.

| Icon | Subjects Applicable | Functions |
| --- | --- | --- |
| <img src="/zh/3.4/basics/ide-scene-gizmo-camera.png" alt="Camera Gizmos Icon" width="48" /> | 2D camera, 3D camera | Mark the location of the camera. The 2D camera is selected to see the view mouth, the drag range and the limits; the 3D camera is selected to see the visual cone. |
| <img src="/zh/3.4/basics/ide-scene-gizmo-direction-light.png" alt="Directional light Gizmos icon" width="48" /> | 3D directlight, 2D directlight, 2D primer, 2D light shield | Marks the directlight and part 2D lights and covers objects. You can see the direction or edit the range after selection. |
| <img src="/zh/3.4/basics/ide-scene-gizmo-point-light.png" alt="Point light Gizmos icon" width="48" /> | 3D  point light | Marks the position of point light. Checks to view and adjust the lighting range. |
| <img src="/zh/3.4/basics/ide-scene-gizmo-spot-light.png" alt="spot light Gizmos icon" width="48" /> | 2D spot light, 3D spot light, 3D light | Marks spot light or area light. You can view and adjust angles, radiuss, exposure ranges or shapes after selection. |
| <img src="/zh/3.4/basics/ide-scene-gizmo-reflection-probe.png" alt="Reflection probe Gizmos icon" width="48" /> | Reflection probe, part of Volume objects | Marks the probe or volume area. The regional boundary can be viewed and adjusted after selection. |

<span id="23-gizmos-显示设置"></span>

### 2.3 Gizmos Display Settings

Click "Show Settings" in the 3D scene toolbar to adjust the scene window camera and Gizmos. The settings directly related to Gizmos are as follows:

| Set Item | Role |
| --- | --- |
| Show Icons (Show Icons) | Displays or hides the Gizmos object icon in the scene |
| Icon Size (Icon Size) | Adjust the display scale of the 3D Gizmos icon to set range`0.1～5` |
| Show mesh (Show Grid) | Show or hide references in 3D scenes |
| Select Profile | Shows or hides the contour highlight when the 3D object is selected |

![Gizmos display settings in 3D scenes](/zh/3.4/basics/ide-scene-gizmos-settings.png)

<span id="3场景面板中的显示与交互工具"></span>

## 3. Display and interactive tool in the landscape panel

The scene panel provides two separate editorial views, 2D and 3D. When opening a pure 2D, GUI or pure 3D scenario, the editor enters the corresponding mode; for scenarios that contain both 2D and 3D content, the scene panel changes to the corresponding view when the focus is performed on different objects. Each view retains the last selected operating tool, and the previous editing can be continued after the switch.

<span id="31-2d-场景工具"></span>

### 3.1 2D Scene Tool

The 2D scenario tool is mainly used to move the editing view and to select, move, align, arrange and adjust the size of the 2D object.

| Tools category | Main tools included | Main purpose |
| --- | --- | --- |
| View and Object Operation | Window Move, Object Move | Move the canvas view or adjust the location of the selected object |
| Align Horizontal | Left, right, right. | Adjust the horizontal position of the selected object |
| Vertical Alignment | Top, Bottom, Bottom | Adjust the vertical position of the selected object |
| Dimensions and Arranged | Same width, same height, even line spacing, even column spacing, table arranged | Batch sizes and layouts of multiple objects |
| Show Settings | Background colour, scale method, scale speed, design reference diagram | Adjust 2D Edit Environment and Reference |
| View Scale | Scale Scale, Zoom, Zoom Out, Restore 100% | Adjust the scale of view of canvass without changing the actual size of the object |

2D display settings also support the design of reference maps for the current scenario. The developmenter selects the image source and adjusts the deviation, opacity and displays hierarchy before and after the reference diagram; these settings allow for the creation of an interface to fit the design.

![Display and interactive tool in 2D scenes](/zh/3.4/basics/ide-scene-2d-toolbar.png)

<span id="2d-工具效果对比"></span>

#### 2D Tool Effect Comparison

Use Table Arranges to quickly organize multiple selected objects into rule layouts. Just set the number of columns to be used, IDE will automatically generate the number of lines required according to the number of objects, without having to set the number of lines separately. Use the same set of objects as below to compare the effect of executing the table before and after.

| Arrange front | Tables |
| --- | --- |
| ![Layout before table line for multiple 2D objects](/zh/3.4/basics/ide-scene-2d-arrange-before.png) | ![Layout of tables for multiple 2D objects](/zh/3.4/basics/ide-scene-2d-arrange-after.png) |

For details of the operation and shortcuts of the 2D tools, see the document [UI Editor Basic Interaction](/ide/uieditor/basic/).

<span id="32-3d-场景工具"></span>

### 3.2 3D Scene Tool

A 3D scenario tool can control the view position and angle of the scene window, or adjust the position, rotation and scale of the 3D object in space.

| Tools category | Main tools included | Main purpose |
| --- | --- | --- |
| View Control | Diversion, Freedom Watch, Focus Watch, Scale | Adjust the view position, angle and distance of the scene window |
| Object Change | Move (`W`), rotation (`E`), scale (`R`), composite transformation (`T`) | Adjust the space state of 3D objects |
| Coordinate space | Local coordinates, global coordinates | Determines whether to use the object's own direction to change the handle or the world coordinates' direction |
| Projection Mode | Visual projection, orthographic projection | Toggle the way the view camera is observed. |
| Show Settings | Camera Settings, Gizmos Settings | Adjust Edit View Parameters and Help Displays |
| Refresh Mode | Respond (renewed on demand), refresh in real time | Controls the frequency of updates of scene views; responsivenesss are updated only when content changes and up to a maximum of 30 FPS in real time |

3D displays the camera parameters in the settings that are used to adjust the editing view, including the range of the view, near-clip, remote-clip, scale speed and speed of movement. They are not set in the same set as the cameras used as objects in the scene.

| Camera parameters | Role |
| --- | --- |
| Field of View | Adjust the view angle under the lens mode to set range `4～120` |
| Near Plane | Sets the near-cut size of the editing view camera, with a minimum value of `0.01` |
| Far Plane | Sets the remote cut-face for editing view cameras |
| Zoom Speed | Adjust the scale speed of the landscape window, set to `0.1～10` |
| Transform Speed | Adjust the speed of the view window camera to set range to `0.1～10` |
| Post Process | Controls whether the editing view shows reprocessing effects |
| Depth Texture | Control the depth of editing view |

![Display and interactive tool in 3D scenes](/zh/3.4/basics/ide-scene-3d-toolbar.png)

<span id="3d-工具效果对比"></span>

#### 3D Tool Effect Comparison

Local coordinates base their object 's own rotational direction, and the global coordinates base their view on the world coordinates. For objects that have been rotated, there is a clear difference in the direction of the change of hand handles in both modes. The change of coordinates mode does not directly change the object 's position, rotation or scale. It only changes the axis direction of the change of handle and the reference for the subsequent change operation. The object position and rotation in the chart below remain the same, with only the local coordinates and the global coordinates mode being changed.

| local coordinates | Global Coordinates |
| --- | --- |
| ![Rotate object moves handles in local coordinates mode](/zh/3.4/basics/ide-scene-3d-local.png) | ![Rotate object moves handles in global coordinate mode](/zh/3.4/basics/ide-scene-3d-global.png) |

For information on Windows cameras, object changes and shortcuts, see the document [3D Edit Basic Interactions](/ide/sceneeditor/basic/).
