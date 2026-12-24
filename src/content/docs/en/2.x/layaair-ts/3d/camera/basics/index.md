---
title: "One learned to use 3D cameras."
description: "LayaAir 2.x tutorial on One learned to use 3D cameras.."
slug: "layaair-ts/3d/camera/basics"
draft: true
---

> Author : Charley         Date：2022-1-10   

As we all know, the film presents the story and the image to the audience via video cameras.

The virtual 3D world also requires a virtual camera to present three-dimensional images and scenarios to users or players.

In the LayaAir engine, we can have a camera, or we can have multiple cameras working simultaneously, depending on the actual needs of our developers.

In this chapter, we will learn how to control 3D cameras in the LayaAir engine and how to use them on a daily basis.

## I. Exporting from Unity and using cameras

Because the LayaAir engine plugin supports the editing and export of scenes in Unity, it is common practice to export cameras. After all, it is easier to visualize their location and angle.

> Unity Export Plugin Use Note:https://ldc2.layabox.com/doc/?nav=zh-ts-4-2-0

### #1.1 Introduction to Exportable Properties in Unity

First of all, let us know which camera properties LayaAir supports for Unity, as shown in figure 1.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-1-3-01ffb67c.png)

(Figure 1)

#### #1.1 Clear Clear Flags

Each camera, when rendering, stores the color and depth information, namely ColorBuffer and DeepthBuffer, and then reads the color and depth information in the buffer zone directly, rather than in real time.

When multiple cameras are used, there will be a significant amount of refractory data since each camera stores its own color and depth information in the buffer zone.

So Clear Flags (cleanup tags) can decide whether to remove buffer information stored prior to the current rendering, with four options (Skybox, Solid Color, Deepth only, Don't Clear) that serve as a concrete clean-up of buffer information. The LayaAir plugins are all supportive of export, as described below.

#### Skybox Sky Box

The sky box is the default option.

It means...**Clear**All camera buffers before the current rewrite**Colour & Depth Information**. The default background color (the color of the Backgroup properties) is shown if no sky box is specified.

![img](/zh/2.x/layaair-ts/3d-camera-basics-2-945dd71b.png)

(Figure 2)

#### Solid Color

It means...**Clear**All camera buffers before the current rewrite**Colour & Depth Information**, replace with background color (the color of the Backgroup properties), any empty part of the screen will show the background color of the current camera. As shown in figure 3.

![img](/zh/2.x/layaair-ts/3d-camera-basics-3-4cc020cf.png)

(Figure 3)

#### Deep only

It means...**Clear Only**All camera buffers before the current rewrite**Depth Information**，**Reservations**All camera buffers.**Colour Information**。

This function is very practical and can be achieved through the Depth only option, as shown in figure 4-1 if multiple camera images are to be rendered to the same image.

![img](/zh/2.x/layaair-ts/3d-camera-basics-4-1-3e522ebd.png)

(Figure 4-1)

Speaking of which, we need to know the difference between LayaAir and Unity.

In Unity, depth is controlled by the camera Depth properties, while the LayaAir engine plugin does not export Depth. So how does the LayaAir engine handle the Depth only?

When Clear Flags' Deepth only turns on, the LayaAir engine is controlled by the order of rendering the camera. By default, the order of rendering is the order of rendering the node, and the developers can change the order of rendering through the Rendering Order of the LayaAir engine camera.

If Clear Flags on the first camera is Skybox, Clear Flags on the second camera is Dept only,

At this point, the rendering order of the first camera is required before the rendering order of the second camera, as shown in figure 4-2, where the Camera 1 node is above the Camera 2 node, so that the two cameras ' rendering images are combined and have the effect of Figure 4-1.

![img](/zh/2.x/layaair-ts/3d-camera-basics-4-2-d5cbe8b0.png)

(Figures 4-2)

If the order is reversed,

Camera2, if you do it first, although only the depth information is cleared and the color information is kept. But the late-record Camera1 cleans up all the depths and colours of the buffer zone ahead, so it is impossible to see the images that are merged.

Besides, by the way...`Culling Mask`(cut the mask),

In Unity, you can set the Layer (layer) to which you belong for each node, or the default Default layer.

Culling Mask is designed for layer-based refractions, which are usually combined with Deepth only. For example, when the Cube node is set on an independent cube layer, Culling Mask selects the cube layer, the other node object of the camera will be removed, like the mask effect, and only node objects on the cube layer will be retained, so that when the camera is combined, only node objects on the layer will be combined.

Plugins support the document and the available attributes of the camera before this paper mention that the LayaAir engine plugin does not support the export of Culling Mask. However, the LayaAir engine has the properties that correspond, and the camera matrix of Culling Mask corresponds to Culling Mask, with default values equivalent to Everything (without cutting off, rendering each layer) of Crushing Mask in Unity. If you want a single layer setup, you can set the layer at Layer (LayaAir plugins only export the layer ID), and then specify the layer ID that can be rendered in the API of the Layair engine through Culling Mask.

> Sets fulling Mask to specify a single layer or mix multiple layers, such as:
>
> xx.cullingMask=Math.pow(2,0)|Math.Power (2,1); // The code is for displays of floors 0 and 1.

#### Don't Clear

indicates this option**Do Not Clear**Photo of the buffer zone.**Colour & Depth Information**It's all kept. It's going to add the results to the next frame. As figure 5 shows.

![img](/zh/2.x/layaair-ts/3d-camera-basics-5-debcf2fe.gif)

This option does not seem necessary and is not in fact common, but is used in some specific contexts, such as in conjunction with self-defined shader.

#### #1.1.2 Projection mode

There are two options for the camera to project phase effects: the default view mode Perspecive and the orthographic mode.

#### Perspective view mode

The visual projection is a visual cone, which uses a set of radiation projection lines generated by the projection centre to project a three-dimensional object onto the projection plane.

The visual mode is a camera-forming model that simulates the visual effects of the human eye, as shown in figure 6-1.

![Figure 3-1](/zh/3.0/basics/3d-beginner-1-3.png)

(Figure 6-1)

##### Field of view

Perspective mode has a connection attribute`Field of view`, which is used to set the horizon range under the view mode and can be exported directly from the LayaAir plugin for previewing effects in Unity.

#### Orthhographic chronology

The observer of the orthographic projection mode is the rule long-form, which uses a set of parallel projectors to project three-dimensional objects to the projection level.

The orthopaedic mode does not have a perceptive sense and is often used in some 2D-to3D games or model viewers, as shown in figure 6-2.

![Figure 3-2](/zh/3.0/basics/3d-beginner-1-4.png)

(Figures 6-2)

##### Size view size

Current mode has a connection attribute`Size`, which sets the view size under the orthodont mode, which can be exported from the LayaAir plugin for previewing effects directly in Unity.

#### 1.1.3 Clipping Planes Cutping plane

![img](/zh/2.x/layaair-ts/3d-camera-basics-7-492090ba.png)

(figure 7)

The cutting plane is a vertical plane in the direction of the camera's vision. By close-cut and remote-cut surface two sub-parameters, the range of the camera is set and the excess parts are not rendered, as if they were cut off.

##### Near near-cut face,

is a non-reflexation of the nearest cut-face to the camera's view, less than the Near distance value.

##### Far far-fetched face,

is a non-reflexion of the cutting face, which is the most distant from the camera's view, and is larger than the Far distance value.

#### #1.1.4 Viewport Rect View Rect

![img](/zh/2.x/layaair-ts/3d-camera-basics-8-1-ebc0e60f.png)

 (Figure 8-1)

View rectangles with`X\Y\W\H`Four values control the position and size of the camera view on the screen. All four values are using the screen coordinate system. The range is 0-1 and can be set in decimals.

Specific parameters are described as:

- X: Horizontal position starting point
- Y: Vertical position starting point
- W: width
- H: Height

Note that X and Y are set at 0, Unitity is indicated at the lower left corner (0,0) of the screen, while LayaAir is marked at the upper left corner (0,0) of the screen.

If we set the screen horizontal position starting X to 0.3, the screen vertical position starting point Y to 0.1, the effect in LayaAir is as shown in Figure 8-2.

![img](/zh/2.x/layaair-ts/3d-camera-basics-8-2-9de102f7.png)

(figures 8-2)

Width is also easier to understand, with figures 8-3 having the effect of setting X and Y at 0.3 and W and H at 0.5.

![img](/zh/2.x/layaair-ts/3d-camera-basics-8-3-637a728e.png)

(Figures 8-3)

Viewport Rect view rect functions are often used to draw multi-camera view drawings, or multi-view and screen-to-screen games. Details are provided later in this paper.

#### 1.1.5 Allow HDR Allows high-dynamic light rendering

High dynamic range images (High-Dynamic Range) are called HDRs. HDRs can provide more dynamic ranges and image details than normal images, and they can better reflect the visual effects of the real environment.

Alllow HDR is used to turn on high dynamic range rendering functions of the camera, and in Unity the default is a ticking state, representing the default opening of HDR.

Because HDR needs to be based on WebGL 2.0, WebGL 2.0 is not available on all platforms, especially for small games. So, when we publish products on some platforms that do not support WebGL 2.0, we need to remove the Alllow HDR option here. Or turn the camera HDR off in the engine.


> The start of HDR will also render the LayaAir engine inoperable, requiring the start of anti-sawing, and not the start of HDR.

### #1.2 Unity camera exported using LayaAir plugins

We can use the camera in a way that we can export and preset.

> It's not going to be exported. Please go to[description for the unity resource export plugin](/layaair-ts/3d/beginners/layaairunityplugin/)& Document View

#### 1.2.1 Use of cameras guided by scenes

If the scene is exported, the camera node will be captured directly by the camera node name of the camera node, using the Get ChildbyName method provided by the LayaAir engine, and the camera-related properties set in Unity will automatically take effect.

Example:

```typescript
//3d scenes loaded
Laya.Scene3D.load("xx/xx.ls",Laya.Handler.create(null,function(scene:Laya.Scene3D){
    //After loading complete, add the full scenes returned from the loadback to the stage
    Laya.stage.addChild(scene);
    //Get the camera nodes
    let camera = <Laya.Camera>scene.getChildByName("Camera1");
  	//Close HDR
    camera.enableHDR = false;
}));
```

#### 1.2.2 Use of pre-set exported cameras

Presets are exported in two forms, one for all level-I nodes to be exported into a preset and the other for each level node to be exported as a stand-alone preset.

##### Default Export

The default is to export into a preset, where only one hh file can be seen, except for scenario information, where developers need to create a 3D scenario with an engine, which is used in the same way as the scene is exported.

Example:

```typescript
//Create 3D scenes with engine API to add to stage nodes
let scene3d = Laya.stage.addChild(new Laya.Scene3D) as Laya.Scene3D;
//Load Presets
Laya.loader.create('Conventional/test.lh', Laya.Handler.create(this, (test:Laya.Sprite3D) => {
    //Add exported presets to 3D scenario nodes
	scene3d.addChild(test);
    //Get the camera nodes
	let camera = <Laya.Camera>test.getChildByName("Camera1");
    //Close HDR
	camera.enableHDR = false;
}));
```

##### Bulk export level 1 node

If we're ticking in the export plugin,`Batch Export First Node`option, after export in a predefined manner,

Cameras at the first node can be loaded directly and do not need to search for node using the get ChildbyName.

The following examples are used:

```typescript
let resource: Array<any> = [
	"Conventional/Cube.lh",
	"Conventional/Camera1.lh",
];
//3d preset loading
Laya.loader.create(resource, Laya.Handler.create(this, () => {
    //Create 3D scenes with engine API to add to stage nodes
	let scene3d = Laya.stage.addChild(new Laya.Scene3D) as Laya.Scene3D;
	//Get the camera nodes
	let camera = <Laya.Camera>Laya.loader.getRes("Conventional/Camera1.lh");
    //Close HDR
	camera.enableHDR = false;
    //API with engine, reset clean sign options
	camera.clearFlag = Laya.CameraClearFlags.DepthOnly;
	//Create parallel light with engine API
	let directionLight = new Laya.DirectionLight();
	//Set parallel light colours with engine API
	directionLight.color = new Laya.Vector3(1, 1, 1);
    //Set parallel light direction with engine API
	directionLight.transform.rotate(new Laya.Vector3( -3.14 / 1, 0, 0));
    //Add d parallel light to 3d scenario node
	scene3d.addChild(directionLight);
    //Add camera nodes to 3D scene nodes
	scene3d.addChild(camera);
    //Get exported cube preset, add to 3D scenario node
	scene3d.addChild(Laya.loader.getRes("Conventional/Cube.lh"));
}));
```

## II. Movement and rotation of live cameras

The movement and rotation of cameras is one of the most basic 3D requirements to form a protagonist perspective and to observe all the scenes.

LayaAir's camera is inherited from the 3D elf node (Sprite 3D), so it also has the attributes of the elf node. The developers can use the 3D elf node to shift and rotate the camera.

### 2.1 Camera move

#### #2.1.1 Move API:`translate()`

The horizontal movement of cameras is a more common and basic requirement.

Transform 3D with LayaAir engine API. We can see the way to shift.`translate()`It is possible to move nodes at the level of each axis in 3D space, as shown in figure 9. The method has two parameters:`Move a 3-dimensional vector value of distance`and`Whether to be a boolean value of local space (true for moving distance is at local space coordinates and false for moving distance is at world space coordinates)`。

![img](/zh/2.x/layaair-ts/3d-camera-basics-9-6f7ebc4d.png)   

(Figure 9-1)

The example code used by translate is:

```typescript
//3d scenes loaded
Laya.Scene3D.load("xx/xx.ls",Laya.Handler.create(null,function(scene:Laya.Scene3D){
    //After loading complete, add the full scenes returned from the loadback to the stage
    Laya.stage.addChild(scene);
    //Get the camera nodes
    let camera = <Laya.Camera>scene.getChildByName("Camera1");
	//Mobile camera, set the camera to move 0.3 in the direct direction of the z axis.
	camera.transform.translate(new Laya.Vector3(0, 0, 0.3),false);
}));
```

By way of a code note, we can see whether the control of the transition is still relatively simple, and if the value of the axis is set in the direction of the axis, a change in the space position will occur. In the example above, if Vector3 is changed to`Laya.Vector3(0, 0, -0.3)`That's 0.3 to the negative direction of the z-axis.

The LayaAir engine uses the right-hand coordinate system, which is also moving in the direction of the right-hand coordinate system. As to whether it moves by the world space or the local space coordinate system, it is based on the second parameter of Translate.

#### 2.1.2 Camera move live

In order to understand the use of API in greater depth, we are deepening our understanding through the operational processes and codes.

##### Use keyboard keys to move in a fixed direction

The movement of the camera is controlled depending on the equipment, usually using keyboards and virtual rock poles, for example.

In combination with the previous knowledge point, we know that the first parameter of the translate is the distance of movement with direction. Distance is more intuitive, and the direction of movement is the axis of the right hand coordinate system in the space.

But it is important to stress here that, because the camera is a photograph of the scene object, the right move is usually carried in reverse with the coordinate system. If the z axis is moving in the right direction, the camera is moving in the negative direction of the z axis, so that it has a sense of proximity when moving forward. But it needs to move backwards only around and around. It does not need to move up and down.

We're going to use the keyboard WASDQE shortcut used in the PC game to raise our chestnuts.

In the following example code, initialization defines the fixed movement direction and the distance of each key of the camera.

The TS example code is as follows:

```typescript
/*♪ Camera script to inherit Script3D ♪ */
export class cameraScript extends Laya.Script3D {
    /**Key W: Move forward, z axis negative 0.2 */
    private translateW: Laya.Vector3 = new Laya.Vector3(0, 0, -0.2);
    /**Key S: Move backwards, z-axis 0.2 */
    private translateS: Laya.Vector3 = new Laya.Vector3(0, 0, 0.2);
    /**Key A: Move left, x axis negative 0.2 */
    private translateA: Laya.Vector3 = new Laya.Vector3(-0.2, 0, 0);
    /**Key D: Move to the right, x axis 0.2 */
    private translateD: Laya.Vector3 = new Laya.Vector3(0.2, 0, 0);
    /**KeyQ: Move up, y-axis 0.2 */
    private translateQ: Laya.Vector3 = new Laya.Vector3(0, 0.2, 0);
    /**Key W: Move down, y-axis negative 0.2 */
    private translateE: Laya.Vector3 = new Laya.Vector3(0, -0.2, 0);
}
```

After initialization, only two steps are required to complete the effect of horizontal shifts.

The first is to match different key-press events with just-defined mobile behavioral properties. The second is to update this logic when each frame is refreshed.

The key corresponds. The LayaAir engine provides.`Laya.KeyBoardManager.hasKeyDown()`method, you can confirm whether the key has been pressed by going directly to the specified key.

Each frame update is simpler, and it is easier to implement the logic of key-response behaviour directly in the script ' s noUpdate life-cycle approach.

We look directly at the sample code and the notes.

The additional TS example code is as follows:

```typescript
/*♪ Camera script to inherit Script3D ♪ */
export class cameraScript extends Laya.Script3D {
    /**Key W: Move forward, z axis negative 0.2 */
    private translateW: Laya.Vector3 = new Laya.Vector3(0, 0, -0.2);
    /**Key S: Move backwards, z-axis 0.2 */
    private translateS: Laya.Vector3 = new Laya.Vector3(0, 0, 0.2);
    /**Key A: Move left, x axis negative 0.2 */
    private translateA: Laya.Vector3 = new Laya.Vector3(-0.2, 0, 0);
    /**Key D: Move to the right, x axis 0.2 */
    private translateD: Laya.Vector3 = new Laya.Vector3(0.2, 0, 0);
    /**KeyQ: Move up, y-axis 0.2 */
    private translateQ: Laya.Vector3 = new Laya.Vector3(0, 0.2, 0);
    /**Key W: Move down, y-axis negative 0.2 */
    private translateE: Laya.Vector3 = new Laya.Vector3(0, -0.2, 0);
    /*:: Camera nodes */
    private camera:Laya.Camera;

    /**
     * Life-cycle approach,
     * Execute before noUpdate, only once
     */
    onStart(): void {
        //Tie nodes of scripts to camera properties in scripts
        this.camera = <Laya.Camera>(this.owner);
    }

    /**
     * Logical method when keyboard pressed
     * @tips on KeyDown is not a life-cycle approach in 3D
     */
    onKeyDown(): void {
        //When you press the corresponding keyboard button, do the camera shift logic
        Laya.KeyBoardManager.hasKeyDown(Laya.Keyboard.W) && this.camera.transform.translate(this.translateW);
        Laya.KeyBoardManager.hasKeyDown(Laya.Keyboard.S) && this.camera.transform.translate(this.translateS);
        Laya.KeyBoardManager.hasKeyDown(Laya.Keyboard.A) && this.camera.transform.translate(this.translateA);
        Laya.KeyBoardManager.hasKeyDown(Laya.Keyboard.D) && this.camera.transform.translate(this.translateD);
        Laya.KeyBoardManager.hasKeyDown(Laya.Keyboard.Q) && this.camera.transform.translate(this.translateQ);
        Laya.KeyBoardManager.hasKeyDown(Laya.Keyboard.E) && this.camera.transform.translate(this.translateE);
    }

    /*:: Implemented on each frame update */
    onUpdate(): void {
        //Every frame needs to be implemented ononKeyDown for continuous real-time feedback.
        this.onKeyDown();
    }

}
```

So, without taking into account the collision avoidance logic, a simple camera control script is complete, and we can see the effect by adding this script to the camera.

The TS example code for adding camera scripts is as follows:

```typescript
//3d scenes loaded
Laya.Scene3D.load("xx/xx.ls",Laya.Handler.create(null,function(scene:Laya.Scene3D){
    //After loading complete, add the full scenes returned from the loadback to the stage
    Laya.stage.addChild(scene);
    //Get the camera nodes
    let camera = <Laya.Camera>scene.getChildByName("Camera1");
	//Add a camera control script where references have been omitted
	camera.addComponent(cameraScript);
}));
```

The effect of moving figure 10 is the application of the camera mobile control script to the actual scene.

![img](/zh/2.x/layaair-ts/3d-camera-basics-10-71da11a3.gif)

(Model chart 10)

> In moving figure 10, the key 2D UI is shown, not in the range described here, and the developers can control the corresponding 2D logic.

##### Use the rocker to keep the camera moving

On the moving end, a virtual rock pole is usually used to move in all directions from the control camera.

This movement is more free than in a fixed direction, from a code point of view.

The camera's base is the same API.







#### 2.1.3 Large-scale scenario jump









### #2.2 Camera rotates

Transform rotates in a variety of ways: world rotation, rotation transition, world-space rotation angles, rotation Euler,





Rotation camera nodes are rotated by switching.`rotate()`Achieved, the methodology had three parameters, as shown in figure 9-2.

It's different.`The three-dimensional vector value of the rotation coordinates`、`Whether to be a boolean value for local space (true for local space false for world space)`、`Whether the boolean values of the radians (true to radians false to angle)`。

![img](/zh/2.x/layaair-ts/3d-camera-basics-11-d4377749.png)

(Figures 9-2)

The example code used by romate is:

```typescript
//3d scenes loaded
Laya.Scene3D.load("xx/xx.ls",Laya.Handler.create(null,function(scene:Laya.Scene3D){
    //After loading complete, add the full scenes returned from the loadback to the stage
    Laya.stage.addChild(scene);
    //Get the camera nodes
    let camera = <Laya.Camera>scene.getChildByName("Camera1");
	//The camera is rotated 45 degrees in an angle-based manner at the world coordinates in the negative direction of the y-axis and 90 degrees in the positive direction of the z-axis.
	camera.transform.rotate(new Laya.Vector3(0, -45, 90),false,false);
    //Rotate radians of 3.14 degrees in a radian mode at the local space coordinates in the negative direction of the z axis
	//camera.transform.rotate(new Laya.Vector3(0, 0, -3.14));
}));
```
