---
title: "2D Camera"
description: "The 2D camera is a camera node applied in a 2D scene. It causes the rendered area in the scene to follow the movement of this node. Through the 2D camera, developers can conveniently and quickly achieve many game effects, such as scrolling the scene, following the movement of the character with the viewpoint, etc."
slug: "ide/uieditor/area2d/camera2d"
---

The 2D camera is a camera node applied in a 2D scene. It causes the rendered area in the scene to follow the movement of this node. Through the 2D camera, developers can conveniently and quickly achieve many game effects, such as scrolling the scene, following the movement of the character with the viewpoint, etc.

![4-3-1](/zh/3.3/ide/uieditor-area2d-camera2d-4-3-1.webp)

<span id="一创建2d相机"></span>

## 1. Creating a 2D Camera

It should be noted that the 2D camera must be used as a child node of the 2D area node. Adding a 2D camera alone to the scene is not allowed.

<span id="11-通过layaair-ide创建2d相机"></span>

### 1.1 Creating a 2D Camera through LayaAir IDE

First, we create a 2D area node in the hierarchy panel, or we can also drag and add a 2D area node in the widget window:

![1-1-1](/zh/3.3/ide/uieditor-area2d-camera2d-1-1-1.png)

Next, add a 2D camera node as a child node of the 2D area node in the hierarchy panel.

![1-1-2](/zh/3.3/ide/uieditor-area2d-camera2d-1-1-2.png)

<span id="12-通过代码创建2d相机"></span>

### 1.2 Creating a 2D Camera through Code

If developers want to create a 2D camera dynamically during program runtime, they need to create it through code. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
/**
 * Creates a 2D camera's script, developer can add script to 2D scene to view effects
 */
export class Script extends Laya.Script {

    declare owner : Laya.Scene;

    area2D: Laya.Area2D;
    camera2D: Laya.Camera2D;

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        this.createCamera2D();
    }

    createCamera2D() {
        //2D cameras must be added to 2D node, so a 2D node needs to be created first
        this.area2D = new Laya.Area2D();
        //Set the position and size of 2D area node
        this.area2D.pos(100, 100);
        this.area2D.size(200, 200);
        this.owner.addChild(this.area2D);

        //Create 2D camera
        this.camera2D = this.area2D.addChild(new Laya.Camera2D);

        //Developer can set up cameras of its own on demand, for example:
        //Set camera as main camera
        this.camera2D.isMain = true;
        //Enable smooth biting
        this.camera2D.positionSmooth = true;
        //Set smooth move speed
        this.camera2D.positionSpeed = 2;
    }
}
```



<span id="二2d相机的属性"></span>

## 2. Attributes of 2D Camera

<span id="21-场景中可视化的相机"></span>

### 2.1 Visualized Camera in the Scene

After the 2D camera is added to the scene, we can see it in the scene panel:

![2-1-1](/zh/3.3/ide/uieditor-area2d-camera2d-2-1-1.png)

There are four boxes of different colors on the camera. Let's briefly introduce these four boxes here:

**Red Box**: Camera boundary, representing the range of the camera window that can be moved, is prevented from moving beyond the boundary. (Developer adds the camera to the scene and may not be able to see the red box because the default camera boundary of the engine is large, developer can appropriately adjust the boundary value to observe the camera boundary).

**Purple Box**: Camera window, a cone similar to a camera in 3D scenes, can only be observed if the camera is inside the window. The camera default view is in the frame of the camera's coordinates, the size of the stage.

**Green Box**: The camera's drag boundary, divided into horizontal and vertical drags, will not be effective until the corresponding propity is enabled by the developer. Camera node does not move the camera window when moving within the drag boundary.

**White Box**: Camera node, camera window centered on camera node ancher, camera window follows camera node.



<span id="22-2d相机的特有属性"></span>

### 2.2 Specific Attributes of 2D Camera

The specific attributes of the 2D camera are as follows:

![1-2-2](/zh/3.3/ide/uieditor-area2d-camera2d-1-2-2.png)

| Attributes                           | Functions                                                         |
| ------------------------------ | ------------------------------------------------------------ |
| Ignore rotation (ignoreRotation)       | Enables this program to have a rotation value of 0 for the 2D camera.                        |
| Set as Main Camera isMain             | Enables this production before the 2D camera becomes effective.                               |
| Left boundary (`limit_Left`) | The leftmost limit of camera viewport movement, in pixels. |
| Right boundary (`limit_Right`) | The rightmost limit of camera viewport movement, in pixels. |
| Bottom boundary (`limit_Bottom`) | The downward limit of camera viewport movement, in pixels. |
| Top boundary (`limit_Top`) | The upward limit of camera viewport movement, in pixels. |
| Smooth Offset (positionSmooth)       | Enables this program to move smoothly to its target at `Position Speed` speed. |
| Offset speed positionSpeed        | This is only effective if smooth-smoking is enabled and controls the slowness of the camera during smooth moves. |
| Horizontal drag (`dragHorizontalEnable`) | Enables horizontal drag following. When enabled, the camera maintains a horizontal dead zone defined by `drag_Left` and `drag_Right`; movement within that range does not move the viewport. When disabled, the viewport follows the camera node strictly, without buffering or dragging, and the node remains at its center. |
| Left Drag Border (drag_Left)          | The camera window follows when the camera moves to the left and beyond this margin. Its value represents the relative ratio of the camera 's node distance window edge. |
| Right Drag Border (drag_Right)         | The camera window follows when the camera moves to the right and beyond this margin. Its value represents the relative ratio of the camera node from the edge of the camera's right side window. |
| Vertical Drag (dragVerticalEnable)   | Controls whether the camera is able to follow vertically. When enabled, the opportunity to follow vertically a range of draggs, controlling the size of the dragg range by the values of the top drag_Top and bottom drag_Bottom. This allows the camera to move buffers not strictly with the target, but within a range below the target. When disabled, the opportunity to follow the target position strictly in a vertical direction, with no buffer or drag effect, the camera 's y coordinates will always be equal to the target ' s y coordinates. |
| Top Drag Border (drag_Top)           | The camera window follows when the camera moves up and beyond this margin. Its value represents the relative ratio of the camera node to the edge of the top of the window. |
| Bottom Drag Border (drag_Bottom)        | The camera window follows when the camera node moves down and beyond this margin. The value is the relative ratio of the camera node to the edge of the bottom of the window. |

 

<span id="三-使用2d相机"></span>

## 3. Using 2D Camera

Before starting to learn about the 2D camera, it is recommended that developers first understand the RenderTexture in the engine. A typical usage of the render texture is to set it as the "target texture" attribute of the 3D camera, which will cause the 3D camera to render to the texture instead of the screen, and thus be used in the Sprite object like an ordinary texture. The usage of the 2D camera has many similarities to the render texture. Let's introduce the usage method of the 2D camera below.

<span id="31-2d相机与2d区域"></span>

### 3.1 2D Camera and 2D Area

For 2D area node, if there is no 2D camera on which the `isMain` production is enabled, this node is just a container with no other functions. In the previous text, we mentioned that the 2D camera must be used as a sub of 2D node node. Thus, 2D camera node and 2D node are two nodes that need to be used in conjunction.

![3-1-1](/zh/3.3/ide/uieditor-area2d-camera2d-3-1-1.png)

N.B. Only 2D cameras added to 2D and enabled the `isMain` production camera will be valid and therefore all 2D cameras referred to in this section will be added to 2D and have been activated with the `isMain` production camera unless otherwise indicated.



<span id="32-2d相机的使用方式"></span>

### 3.2 Usage Methods of 2D Camera

After understanding the relationship between the 2D camera and the 2D area, let's explain the usage methods of the 2D camera through several demonstration examples.

As shown in the following figure, set a 2D area within the scene range and add a white Sprite2D on it; move this node outside the scene range but keep it within the camera viewport. Run and view the effect:

![3-2-1](/zh/3.3/ide/uieditor-area2d-camera2d-3-2-1.webp)

(Figures 3-2-1)

Next, we change the position of the white node but keep it within the camera viewport. Run again and we can find that the position of the white node in the scene has changed:

![3-2-2](/zh/3.3/ide/uieditor-area2d-camera2d-3-2-2.webp)

(figures 3-2-2)

Next, we move the white node outside the camera viewport but keep it within the scene range. After running and viewing, we can find that the white node does not appear in the scene:

![3-2-3](/zh/3.3/ide/uieditor-area2d-camera2d-3-2-3.webp)

(figures 3-2-2)

Then move the white node into the camera range, and then move the 2D area to the right to leave the scene range but keep the camera and the white node within the scene range. After running and viewing, we can find that the white node does not appear in the scene:

![3-2-4](/zh/3.3/ide/uieditor-area2d-camera2d-3-2-4.webp)

(Figures 3-2-4)

Through these four examples, we explain the usage method of the 2D camera. When a node meets the following conditions:

**1.** node added to subcode 2D;

**2.** 2D cameras added to this 2D area;

**3.** node is located within the camera window of the 2D camera;

At this time, this node will be displayed at the corresponding position of the 2D area node (the size of the camera viewport is the same as the size of the 2D area where it is located). The 2D area itself is also a node, and it will be displayed in the scene along with other nodes in the scene. As shown in Figure (3-2-4), like other nodes, when the 2D area node leaves the scene range, it will not appear in the scene.

In the example shown in Figure (3-2-3), we can find that when a node added on the 2D area leaves the camera viewport, even if this node is within the scene range, this node will not be displayed in the scene.



<span id="四2d相机的使用示例"></span>

## 4. Usage Examples of 2D Camera

Through the use of the 2D camera, developers can achieve many interesting game effects. Let's show some simple Demos and explain the usage methods of the 2D camera on them.

<span id="41-通过切换主相机来切换游戏场景"></span>

### 4.1 Switching the Game Scene by Switching the Main Camera

In some games that require frequent changes of scenes, such as the player needs frequent in and out of the room, the developer can set node in both rooms at two remote locations in the scene and add 2D cameras to the two rooms, which can be used to enable the corresponding room camera`isMain` by code when the player enters and exits the room.

![4-1-1](/zh/3.3/ide/uieditor-area2d-camera2d-4-1-1.webp)



<span id="42-限制游戏地图大小"></span>

### 4.2 Limiting the Size of the Game Map

The map size of most games is limited, and players cannot move within an infinitely large range. Therefore, the game needs to limit the player's viewpoint range. Developers can limit the player's viewpoint range by setting the four boundaries of the camera.

![4-2-1](/zh/3.3/ide/uieditor-area2d-camera2d-4-2-1.webp)

It can be seen that within a certain range, the camera follows the movement of the character, but when reaching the boundary, the movement of the camera is limited.

<span id="43-相机跟随玩家运动"></span>

### 4.3 The Camera Follows the Movement of the Player

Sometimes, developers need the game screen to move along with the movement of the player. At this time, we can let the 2D camera follow the player. Combined with the various attributes of the 2D camera, many picture effects can be designed.

![4-3-1](/zh/3.3/ide/uieditor-area2d-camera2d-4-3-1.webp)

In this example, we can find that the position of the restart button in the upper right corner has never changed. If a node is not affected by the 2D camera, then this node will still appear in the scene normally. Developers can add a UI system to the game in this way.



































































