---
title: "Hierarchy panel description"
description: "The hierarchical management panel provides visual operations of nodes and facilitates management between nodes. It mainly includes 2D nodes and 3D nodes. If it is a purely 2D project, it can also only include 2D nodes. The panel is shown in Figure 1-1."
slug: "basics/ide/hierarchy"
---

<span id="一层级面板的作用"></span>

## 1. The function of the hierarchical panel

The hierarchical management panel provides visual operations of nodes and facilitates management between nodes. It mainly includes 2D nodes and 3D nodes. If it is a purely 2D project, it can also only include 2D nodes. The panel is shown in Figure 1-1.

![1-1](/zh/3.0/basics/ide-hierarchy-1-1.png)

(Figures 1-1)

The hierarchical relationship represents the relationship between parent and child nodes. Child nodes will be affected by the parent node. For example, if the parent node changes its position or rotates its angle, the child nodes will also change synchronously.

The root node of 3D nodes is Scene3D, and the root node of 2D nodes is Scene2D. 2D and 3D nodes cannot be mixed to form a parent-child hierarchical relationship.

<span id="二层级面板的通用操作"></span>

## 2. Common operations of hierarchical panels

<span id="21-创建节点"></span>

### 2.1 Create node

The 3D nodes that can be created are:

- Sprite3D (this is an empty node);
- Base 3D node (Cube, Sphere, Cylinder, Capsule, Cone, Plane);
- Special effects (Partique 3D, PixelLine, Trail);
- Lights (DirectionLight, PointLight, SpotLight, AreaLight;
- Camera.

The 2D nodes that can be created are:

- Base 2D node (Sprite, Animation, Text, SoundNode, VideoNode);
- UI component （Box、HBox、VBox、Image、Clip、Button、CheckBox、Radio、RadioGroup、ComboBox、Label、TextInput、TextArea、FontClip、ProgressBar、HSlider、VSlider、List、Panel、Tree、Tab、ViewStack、HScrollBar、VScrollBar、ColorPicker、View、Dialog、OpenDataContextView）；
- 2D skeletal animation （Spine、Skeleton）。



The above lists the node types that can be created. The following is an introduction to the ways to create nodes. There are two main ways: one is to create a separate node without a parent relationship, that is, 3D nodes are under Scene3D, and 2D nodes are under Scene2D; The other is to create it under a certain node as its child node.

As shown in Figure 1-1, Sprite is a separate node, and Sphere is a child node of Cube.

<span id="221-单独节点"></span>

#### 2.2.1 Single node

If a given node is not selected, as shown in figure 2-1 of the motion, then if a check is made, you can cancel the selection by clicking on the blank space.`+` Can create node, the node created at this time is a separate node.

![2-1](/zh/3.0/basics/ide-hierarchy-2-1.webp)

(Animation 2-1)

As shown in the animation 2-2, when the node is not selected, right-click on the blank space to create it. At this time, a separate node is created.

![2-2](/zh/3.0/basics/ide-hierarchy-2-2.webp)

(Animation 2-2)



A careful developer may find that two of the created menu bars can create Sprite, one being a direct choice `创建Sprite` and one being created under `2D节点->Sprite`, as shown in figure 2-3. The two ways are created are the same. Mode 1 is for ease of operation, and mode 2 is based on the Sprite display, which is the basic 2D node for classification.

![2-3](/zh/3.0/basics/ide-hierarchy-2-3.png)

(Figures 2-3)

> Note: An empty node shortcut is created to refer to section 1.3.1 of the document [IDE Shortcut Interact with Mouse](/basics/ide/shortcutkeycombinations/).



<span id="222-父子节点"></span>

#### 2.2.2 Parent-child nodes

As shown in figure 2-4, if a selected node is selected for creation, either by clicking on `+` or by right button, it is the son of the selected node.

![2-4](/zh/3.0/basics/ide-hierarchy-2-4.webp)

(Animation 2-4)



<span id="22-搜索节点"></span>

### 2.2 Search nodes

In the search bar, you can search for the created nodes based on the node name, as shown in the following animation to search for Sphere nodes:

![2-5](/zh/3.0/basics/ide-hierarchy-2-5.webp)

(Animation 2-5)

You can also combine it with the project resource panel. For example, there is a picture LayaAir.png in the project resource panel, and set the skin of the Image component in the scene to this picture. At this time, you can right-click the picture and choose to find references in the scene, such as moving As shown in Figure 2-6, you can search for components that reference this resource.

![2-6](/zh/3.0/basics/ide-hierarchy-2-6.gif)

(Animation 2-6)



<span id="23-隐藏节点"></span>

### 2.3 Hidden nodes

You can hide node by moving figure 2-7, but the hidden effect at this point is only in `Scene` On the panel,`Game` The time node still exists.

![2-7](/zh/3.0/basics/ide-hierarchy-2-7.gif)

(Animation 2-7)

If it is a parent-child node and hiding the child node, only the node itself will be hidden. If the parent node is hidden, the child node will also be hidden. The effect is as shown in Figure 2-8.

![2-8](/zh/3.0/basics/ide-hierarchy-2-8.gif)

(Animation 2-8)

<span id="24-锁定节点"></span>

### 2.4 Lock node

As shown in Figure 2-9, you can lock the node. After locking the node, the node will be in the scene panel and will not be operated. For example, in the animation, the Cube can be selected for movement before locking, but the Cube cannot be selected after locking.

![2-9](/zh/3.0/basics/ide-hierarchy-2-9.gif)

(Animation 2-9)

If it is a parent-child node, as shown in Figure 2-10, locking the child node will not affect the parent node. If the parent node is locked, the child nodes will also be locked.

![2-10](/zh/3.0/basics/ide-hierarchy-2-10.gif)

(Animation 2-10)

> Here you need to note that lock node is simply to prevent the mouse from being selected in the view panel, which is still operational in the Infoctor. This feature is often used for background pictures, and the background drawings are set, so that they can be locked to prevent errors.

<span id="25-节点的收缩与展开"></span>

### 2.5 Contraction and expansion of nodes

The IDE provides a shrink all button, as shown in animation 2-11. After clicking, all child nodes can be shrunk.

<img src="/zh/3.0/basics/ide-hierarchy-2-11.webp" alt="2-11" style="zoom:67%;" />

(Animation 2-11)

> Note: A shortcut to expand the entire subnode can be consulted in section 1.3.2 of the document [IDE Shortcut Interact with Mouse](/basics/ide/shortcutkeycombinations/).

<span id="26-节点排序"></span>

### 2.6 Node sorting

3D node in 3D coordinate system has a connection to their coordinates and the location of their cameras. For 2D node, however, if added sequentially, the additions are added down in Hierarchy panel, as shown in figure 2-12, the additions are covered by the later additions. At this point, if you want to change their cover relationships, you can change [ZOrder](/2d/displayobject/sprite/).

![2-12](/zh/3.0/basics/ide-hierarchy-2-12.gif)

(Animation 2-12)

Of course, in addition to modifying the ZOrder attribute, you can also change the occlusion relationship by dragging the target node. There are three main types:

- drop target node node;
- Draw after target node;
- Drag to target node before grade level.

> Note: Operational demonstration of drag target node can refer to section 1.3.3 of the document [IDE Shortcut Interact with Mouse](/basics/ide/shortcutkeycombinations/).

<span id="27-右键菜单的通用功能"></span>

### 2.7 Common functions of right-click menu

In addition to the function of creating nodes in 2.1, the right-click menu also has some common functions:

`Copy`, `Paste`: As shown in figure 2-13 of the moving figure, select node for reproduction (and also multiple node) and then paste, and if rename node, IDE will automatically rename it.

![2-13](/zh/3.0/basics/ide-hierarchy-2-13.gif)

(Animation 2-13)

> 2D node can only be pasted under Scene2D, 3D node can be pasted under Scene3D.



`Rename`: The selected node can be renamed as shown in figure 2-14.

<img src="/zh/3.0/basics/ide-hierarchy-2-14.webp" alt="2-14" style="zoom:80%;" />

(Animation 2-14)



`Duplicate`: As shown in figure 2-15 of the action, the selected node can be created to produce a copy that retains the original node profile (position, size, unique profile, etc.).

![2-15](/zh/3.0/basics/ide-hierarchy-2-15.gif)

(Animation 2-15)



`删除`: As shown in figure 2-16 of the moving figure, the selected node can be deleted, the father node can be deleted, and the sub node will be deleted.

<img src="/zh/3.0/basics/ide-hierarchy-2-16.webp" alt="2-16" style="zoom:80%;" />

(Animation 2-16)

>Note: Shortcut keys for the above operations can be consulted in section 1.2 of the document [IDE Shortcut Interact with Mouse](/basics/ide/shortcutkeycombinations/).



<span id="28-节点树"></span>

### 2.8 Node tree

When running, the hierarchy panel displays the node tree in the running state. As shown in animation 2-17, whichever scene is switched to, the node tree of that scene will be displayed.

![2-17](/zh/3.0/basics/ide-hierarchy-2-17.gif)

(Animation 2-17)

> The example in the action chart is " Example 2D getting started".



<span id="三3d场景节点操作"></span>

## 3. 3D scene node operation

<span id="31-3d场景根节点的删除与创建"></span>

### 3.1 Deletion and creation of 3D scene root node

As mentioned at the beginning of this article, if it is a purely 2D project, it can only include 2D nodes. In other words, 3D nodes can be deleted, including the 3D root node Scene3D. As shown in animation 3-1, the root node Scene3D is deleted. After deletion, it becomes a pure 2D scene.

![3-1](/zh/3.0/basics/ide-hierarchy-3-1.webp)

(Animation 3-1)

If you create a pure 2D project and want to add a 3D scene, you only need to add the required 3D nodes, as shown in animation 3-2, and the node will be automatically created under Scene3D.

![3-2](/zh/3.0/basics/ide-hierarchy-3-2.webp)

(Animation 3-2)



<span id="32-3d基础节点"></span>

### 3.2 3D basic nodes

The 3D nodes that can be created have been listed in Section 2.1. This section will outline their functions and provide detailed links to the documents corresponding to the nodes.

- Sprite3D

  This is an empty node, the most basic 3D node, which contains many 3D basic functions. Once created, you can give Mesh and others the benefit to show the effect. Detailed use and method reference document [Use 3D Sprite](/3d/sprite3d/).

- Base 3D node

  Comprises: Cube, Sphere, Cylinder, Capsule, Cone, Plane. They are display objects of the 3D base, which can be used as support tools in the development of 3D, e.g., by beginners to quickly learn the 3D development process, and by skilled developer for simulation and testing. For detailed use, please refer to the document [3D Basic Display Objects](/3d/displayobject/).

- Special effects

  Nodes related to special effects include: Particle3D, PixelLine, and Trail;

  Particle3D is a 3D particle system that can be used to simulate natural phenomena in non-fixed forms, such as smoke, fog, water, fire, rain, snow, fluorescent, etc.[3D particle editing module](/ide/particleeditor3d/)。

  PixelLine is a pixel line that draws 3D sprite by rendering a group of coloured lines. For more information, please refer to the document [Pixels Line](/ide/component/pixelline/).

  Trail is a tug tail, and drag tail renderer can make tug tail effects behind objects, such as the air column produced by the bullet. For details, please refer to the document ["Trailing the tails."](/ide/component/trail/).

- Lights

  Lights node total four, directly Light (directional light), PointLight (point light), SpotLight (spot light), AreaLight (area light). They determine the color and atmosphere of the environment, and light time will have different effects. For details, please refer to the document [3D Lights and Shadows](/3d/light/).

- Camera

  Camera none corresponds to the eye and everything is rendered through it. For a detailed description, please refer to the document ["Use 3D Cameras."](/3d/camera/).



<span id="33-创建3d渲染节点"></span>

### 3.3 Create 3D rendering nodes

Render node refers to node that needs to be rendered, such as static mesh sprite, mesh skin animation etc. As shown in figure 3-3, it is sufficient to move directly from the resource panel to Hierarchy panel.

![3-3](/zh/3.0/basics/ide-hierarchy-3-3.png)

(Figures 3-3)



<span id="四2d场景节点操作"></span>

## 4. 2D scene node operation

The 2D nodes that can be created have been listed in Section 2.1. This section will outline their functions and provide detailed links to the documents corresponding to the nodes. Developers need to note that Scene2D nodes are different from Scene3D nodes and cannot be deleted.

<span id="41-2d基础节点"></span>

### 4.1 2D basic nodes

[Sprite](/2d/displayobject/sprite/) is 2D sprite, is a display that can be controlled on screen.

[Animation](/2d/displayobject/animation/) is node animation that can easily be created atlas animation, multi-frame animation.

[Text](/2d/displayobject/text/) is the basis for static text.

[SoundNode](/2d/displayobject/soundnode/) is a sound playing component.

[VideoNode](/2d/displayobject/videonode/) is a display of video component.



<span id="42-ui节点"></span>

### 4.2 UI node

[Box](/ide/uieditor/uicomponent/box/) is the base class of the packaging component used to load other display objects.

[HBox](/ide/uieditor/uicomponent/hbox/) is a container often used in horizontal layouts. 

[VBox](/ide/uieditor/uicomponent/vbox/) is a container often used for vertical layouts.

[Image](/ide/uieditor/uicomponent/image/) is the most common display of images in UI by component to display bitmap images.

[Clip](/ide/uieditor/uicomponent/clip/) Component can be used to display animated bitmap slices.

[Button](/ide/uieditor/uicomponent/button/) is the button component that displays text labels, icons or both.

[CheckBox](/ide/uieditor/uicomponent/checkbox/) is multi-check box component.

[Radio](/ide/uieditor/uicomponent/radio/) is a single box for component.

[RadioGroup](/ide/uieditor/uicomponent/radiogroup/) is a single box button group.

[ComboBox](/ide/uieditor/uicomponent/combobox/) is a drop-down list option box.

[Label](/ide/uieditor/uicomponent/label/) to display a text.

[TextInput](/ide/uieditor/uicomponent/textinput/) is a text input box that you can use whenever you want to enter.

[TextArea](/ide/uieditor/uicomponent/textarea/) is a text domain inherited from TextInput.

[FontClip](/ide/uieditor/uicomponent/fontclip/) The bitmap is equivaleously cut in direction.

[ProgressBar](/ide/uieditor/uicomponent/progressbar/) to show progress.

[HSlider](/ide/uieditor/uicomponent/hslider/) is a horizontal slide bar, which can be selected by moving sliders between slider orbits.

[VSlider](/ide/uieditor/uicomponent/vslider/) is a vertical slider.

[List](/ide/uieditor/uicomponent/list/) A list of items can be displayed.

[Panel](/ide/uieditor/uicomponent/panel/) is a panel container class with a crop function, which is often used to set the display area of the element.

[Tree](/ide/uieditor/uicomponent/tree/) Component is used to show tree structure.

[Tab](/ide/uieditor/uicomponent/tab/) Component defines the tab button group.

[ViewStack](/ide/uieditor/uicomponent/viewstack/) is used mainly for multi-page view switching.

[HScrollBar](/ide/uieditor/uicomponent/hscrollbar/) is a horizontal scrollbar

[VScrollBar](/ide/uieditor/uicomponent/vscrollbar/) is a vertical scrollbar for component.

[ColorPicker](/ide/uieditor/uicomponent/colorpicker/) Displays a list of multiple colour samples.

[Dialog](/ide/uieditor/dialog/) Used mainly for window panels.

[OpenDataContextView](/ide/uieditor/uicomponent/opendatacontextview/) is the component to use for open data fields.

<span id="43-骨骼节点"></span>

### 4.3 Bone nodes

[Spine](/ide/component/2d/2drender/spine2drendernode/) Animation is achieved by tying pictures to the bones and then controlling the bones.

[Skeleton](/ide/uieditor/uicomponent/skeleton/sk/) Some frequently used skelletal animation formats can be converted to skelletal animation formats supported by the LayaAir engine.

