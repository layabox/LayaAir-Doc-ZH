---
title: "Article Learn to use a 3D camera"
description: "We all know that movies present stories and images to the audience through cameras."
slug: "3d/camera"
---

<span id="一概述"></span>

## 1. Overview

We all know that movies present stories and images to the audience through cameras.

The virtual 3D world also requires a virtual camera to present three-dimensional images and plots to users or players. In 3D games, the Camera is equivalent to the eye, through which you see the world, and all scenes are rendered through the Camera. That is to say, if there is no camera in the scene, no objects will be displayed in the game screen. The camera in the scene can also be placed in a child node in the scene, such as being added to the protagonist character model, which can also present a 3D picture.

In the LayaAir engine, we can have one camera or multiple cameras working at the same time, depending on the actual needs of our developers.

In this article, we will learn how to control the LayaAir engine 3D camera and introduce the functions of daily use of the camera.



<span id="二ide中的摄像机"></span>

## 2. Camera in IDE

Let's first understand what the parameters of the camera in a 3D scene are, and refer to it by creating a 3D-RPG project, as shown in Figure 2-1

<img src="/zh/3.0/3d/camera-2-1.png" alt="2-1" style="zoom: 50%;" />

(Figure 2-1)

When we create a new 3D scene, the engine will automatically add a main camera. `Main Camera` Under Scene3D node. More cameras can also be added. When we select the main camera, as shown in figure 2-1, there will be one in the Scene window.`Camera Preview` Window, to show the view that the main camera sees, so that we can preview it, and when we move or rotate the camera, the view in the preview changes, and of course the other parameters will change, and we will explain it in detail later.

As shown in Figure 2-2, the camera in LayaAir has the following parameter settings. These parameters can well meet the needs of the project. The red parameters will be our commonly used settings.

<img src="/zh/3.0/3d/camera-2-2.png" alt="2-2" style="zoom:80%;" />

(Figures 2-2)



<span id="三变换"></span>

## 3. Transformation

As shown in Figure 2-2, the parameters in the top red area are the position and rotation of the camera. They are different from objects in other scenes. The position and rotation of the camera are not only their own parameters, but can also affect our Vision changes.

<span id="31-移动和旋转"></span>

### 3.1 Movement and rotation

Usually we can adjust the position of the camera by moving and rotating under the Scene window, as shown in animation 3-1.

<img src="/zh/3.0/3d/camera-3-1.gif" alt="3-1" style="zoom:80%;" />

(Animation 3-1)

You can also position the camera in another way, as shown in the animation 3-2. First move the scene in the Scene window, find the position and angle that suits you, click the Main Camera node, and press Ctrl+Shift+F at the same time. The camera's position and angle will change to the point you positioned.

<img src="/zh/3.0/3d/camera-3-2.webp" alt="3-2" style="zoom:80%;" />

(Animation 3-2)

The above is just adjusting the position of the camera in the editor, probably the initial position of the camera when initializing the scene.



<span id="32-跟随移动"></span>

### 3.2 Follow the move

In 3D games, we often need to adjust the camera position through code. For example, the camera always follows the movement and rotation of the protagonist to make adjustments, as shown in animation 3-3.

![3-3](/zh/3.0/3d/camera-3-3.webp)

(Animation 3-3)

It can be handled through code. Add the CameraControll script under the Main Camera node. As the protagonist moves, the position of the camera also moves synchronously. The code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export default class CameraControll extends Laya.Script {
    @property( { type: Laya.Sprite3D } )
    public target: Laya.Sprite3D;
    private camera: Laya.Camera;
    public distanceUp: number = 0.5;//Vertical height parameters for camera and target
    public distanceAway: number = 10;//Horizontal distance parameters of camera to target
    public smooth: number = 2;//Position smooth move argument value
    public camDepthSmooth: number = 20
    public curpos: Laya.Vector3;
    private delatpos: Laya.Vector3;
    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     * This is a false method, rewrite overlaying when used.
     */
    onAwake(): void {
        this.curpos = new Laya.Vector3();
    }

    /**
     * Only one execution before the first execution of the update.
     * This is a false method, rewrite overlaying when used.
     */
    onStart(): void {
        this.camera = this.owner as Laya.Camera;
        if (this.target) {
            this.target.transform.position.cloneTo(this.curpos);
            this.delatpos = new Laya.Vector3();
        }
    }

    /**
     * Do it on every frame update, try not to write large cycle logic here or use the GetComponent method.
     * This is a false method, rewrite overlaying when used.
     */
    onUpdate(): void {
        if (!this.target || !this.camera) return;
        this.target.transform.position.vsub(this.curpos, this.delatpos);
        this.camera.transform.position.vadd(this.delatpos, this.delatpos);
        this.camera.transform.position = this.delatpos;
        this.target.transform.position.cloneTo(this.curpos);
    }

}
```



<span id="四projection"></span>

<span id="4-projection"></span>


## IV. PROJECT

<img src="/zh/3.0/3d/camera-4-1.png" alt="4-1" style="zoom:80%;" />

(Figure 4-1)

There are two options for the projection method of the camera phase effect, namely the default perspective mode and the orthogonal mode Orthographic. In LayaAir IDE, choose which method to use by checking Orthographic.

<span id="41-perspective-透视模式"></span>

### 4.1 Perspective perspective mode

When we do not check Orthographic, we use the Perspective method, which is also the most commonly used method. The observation volume of perspective projection is the viewing frustum, which uses a set of radial projection lines generated by the projection center to project three-dimensional objects onto the projection plane. This perspective mode is a camera imaging mode that simulates the human eye's near-large and far-small visual effects, as shown in animation 4-2.

<img src="/zh/3.0/3d/camera-4-2.gif" alt="4-2" style="zoom:80%;" />

(Animation 4-2)

`Field of view` It is a range of visions, as can be seen from figure 4-2 of the action, that by modifying Field Of View, it can be adjusted from 4 to 120 degrees from the view mode, and Field Of View is valid only when a visual projection is used.

The clipping plane is the plane perpendicular to the direction of the camera's field of view. Use the two sub-parameters of the near clipping plane and the far clipping plane to set the camera rendering range. The parts beyond the range will not be rendered and displayed, as if they were cropped.

`Near Plane` is a near-cut, meaning the closest clipping face to the camera's view, less than the unrepairable value of this distance.

`Far Plane` is a remote, i.e. a clipping face that is the furthest away from the camera's view, and is larger than the unreflexible value of this distance.

These two parameters are valid both in a visual and a ortho projection. As figure 4-3 shows, let's look at the effect of modifying these two parameters.

<img src="/zh/3.0/3d/camera-4-3.gif" alt="4-3" style="zoom:80%;" />

(Animation 4-3) 



<span id="42-orthographic-正交模式"></span>

### 4.2 Orthographic Orthographic mode

The observation volume in orthogonal projection mode is a regular cuboid, which uses a set of parallel projections to project three-dimensional objects onto the projection plane, as shown in Figure 4-4.

<img src="/zh/3.0/3d/camera-4-4.png" alt="4-4" style="zoom:80%;" />

(Figures 4-4)

`Orthographic Vertical Size` is the view size, which is used to set the view size under the orthopaedic mode, as shown in moving figure 4-5. Orthographic Vertical Size is only valid in orthopaedic mode.

<img src="/zh/3.0/3d/camera-4-5.gif" alt="4-5" style="zoom:80%;" />

(Animation 4-5) 



<span id="五render"></span>

<span id="5-render"></span>


## V. Render

<img src="/zh/3.0/3d/camera-5-1.png" alt="5-1" style="zoom:80%;" />

(Figure 5-1)

<span id="51-清除标志"></span>

<span id="51-clear-flag"></span>


### 5.1 Clear markings

Each camera, when rendering, stores color and depth information, namely, ColorBuffer and DeepBuffer, and then reads the colour and depth information directly from the buffer zone instead of real-time calculations. When using multiple cameras, since each camera stores its colour and depth information in the buffer zone, it accumulates a lot of rendering data.

So,`Clear Flags` (Remove tags) Whether to remove buffer information stored before the current rendering. The utility has four options (Sky, SolidColor、DepthOnly (Nothing), what buffers are they specifically cleared for?

- Sky Box

The sky box is the default option, which means**Clear**All camera buffers before the current rewrite**Colour & Depth Information**, replace with the sky box. If the sky box is not specified, the default clear colour (Clear Color color) is shown.

- SolidColor Pure Color

It means...**Clear**All camera buffers before the current rewrite**Colour & Depth Information**, replace with Clear Color colour, any empty parts on the screen will show the color of the current camera.

- Nothing

indicates this option**Do Not Clear**Photo of the buffer zone.**Colour & Depth Information**It's all kept. It's going to add the results to the next frame.

This option does not seem necessary and is not in fact common, but is used in some specific contexts, such as in conjunction with self-defined shader.

- DepthOnly Depth only

It means...**Clear Only**All camera buffers before the current rewrite**Depth Information**，**Reservations**All camera buffers.**Colour Information**。

This function is very practical and can be achieved through the DepthOnly option if you want to render multiple camera images to the same image.

For example, with a new camera camera, Camera2, Clear Flag uses DeepOnly to view camera Camera2 towards the main actor, and clicks on it. As you can see, the scene is still rehearsing and is still in the sky box, but the main camera is the view that the main player sees, but there is also the main player on the screen, that is, what Camera2 sees, that is, the depth of the information is preserved.

> When Clear Flags' DeepthOnly is turned on, the LayaAir engine is controlled by the order of rendering the camera. The default order of rendering is the order of rendering node, and the developer can also change the order of rendering through the rendering Order of the LayaAir engine camera.

If Clear Flags of the first camera is Skybox, Clear Flags of the second camera is DepthOnly, and then the order of rehearsing of the first camera is required before the order of rehearsing of the second camera, as shown in figure 5-2, Main Camera node is above Camera2 node, so that the two cameras are combined.

![5-2](/zh/3.0/3d/camera-5-2.png)

(Chart 5-2)

If the order is reversed and Camera2 renders first, although only the depth information is cleaned up, the color information is retained. However, the post-rendered Main Camera will clear all the depth and color of the previous buffer, so there is no way to see the merged images.

Multiple cameras can be used in the same scene, and when loaded into the scene, they will produce their own game views. In the games we have encountered before, such as the two-player 3D game, two 3D cameras are used. The left half of the screen displays one player and the right half of the screen displays the other, which greatly enriches the gameplay. However, the disadvantage of multiple cameras is that it consumes a lot of performance. The number of model triangles and the number of DrawCalls will increase exponentially. Several more cameras will cause several times more performance loss, so developers need to consider it appropriately.



<span id="52-高动态光照渲染"></span>

### 5.2 High dynamic lighting rendering

High dynamic range image (High-Dynamic Range) is referred to as HDR. HDR can provide more dynamic range and image details than ordinary images, and it can better reflect the visual effects in the real environment.

`Enable HDR` The default is not a ticking state, which means the default is not to turn on the HDR.

Since HDR needs to be based on webGL 2.0, when we release products on some platforms that do not support webGL 2.0, we need to remove this option or turn off the camera's HDR in the engine.


> The opening of HDR also results in the ineffectiveness of the LayaAir engine ' s anti-saw function, which requires the opening of anti-saw function or the opening of the HDR.



<span id="53-抗锯齿"></span>

### 5.3 Anti-aliasing

`MSAA`: Multiple sampling against sawing. MSAA is first from OpenGL, specifically, MSAA deals with data in Z-Buffer and Stencil Buffer only. It can be understood that only the edges of the polygon are treated against sawing.

`FXAA`: Fast approximation of anti-sawing. The FXAAA rationale is the same as MSAA, which removes the scavenging of high contrast interface by extracting colour information around pixels Interface and completing mixing. But FXAAA assigns the extraction and mixing of pixels to ALU within GPU, so it uses much less visible bandwidth than the traditional MSAA.



<span id="54-剔除遮罩"></span>

### 5.4 Culling Mask

In LayaAir, you can set the corresponding Layer for each node. If not set, it will be the default Default layer. As shown in Figure 5-3, it is the protagonist node, which uses the Default layer by default.

<img src="/zh/3.0/3d/camera-5-3.png" alt="5-3" style="zoom:80%;" />

(Figures 5-3)

`Culling Mask` (cut mask), which is set for laminates, usually in combination with DeepthOnly.

For example, if the Cube node is set to an independent cube layer and the Culling Mask selects the cube layer, then during rendering, other node objects of the camera will be eliminated, just like the mask effect, only the node objects on the cube layer will be retained. In this way, when the cameras are merged and displayed, only the node objects on the retained layer will be merged. As shown in Figure 5-4,

![5-4](/zh/3.0/3d/camera-5-4.png)

(Figures 5-4)

> The code setting Culling Mask can specify a single layer or mix multiple layers, for example:
>
> xx.cullingMask = Math.pow (2,0) ° Math.pow (2,1); / / the code indicates the display of layers 0 and 1.



<span id="六output"></span>

<span id="6-output"></span>


## VI. Output

<img src="/zh/3.0/3d/camera-6-1.png" alt="6-1" style="zoom:80%;" />

(Figure 6-1)

<span id="61-视图矩形"></span>

### 6.1 View rectangle

View rectangles with `X\Y\W\H` Four values to control the position and size of the camera view on the screen. All four values use the Screen coordinates system. The range of values is 0～1, which allows decimals to be set.

The specific parameter description is:

- X: Horizontal position starting point
- Y: Vertical position starting point
- W: width
- H: Height

It should be noted that in LayaAir, it represents the position of the upper left corner of the screen (0,0). As shown in Figure 6-2,

<img src="/zh/3.0/3d/camera-6-2.png" alt="6-2" style="zoom:60%;" />

(figures 6-2) 

If we set the screen horizontal position X to 0.25, the screen vertical position starting Y to 0.25, the width W to 0.5, the height H to 0.5, and the effect in LayaAir is shown in Figure 6-3.

<img src="/zh/3.0/3d/camera-6-3.png" alt="6-3" style="zoom:60%;" />

(Figures 6-3) 



<span id="62-深度贴图"></span>

### 6.2 Depth map

`Depth Texture Mode`: Deep texture map mode.

- `None`: do not generate depth depth map.
- `Depth`: Generate depth depth cap. This mode allows the depth of the camera to be generated only with depth information. The depth of the feature contains the distance of each pixel point relative to the camera (deep value).
- `DepthNormals`: Generating depth + normal map. In this mode, the depth of the camera is not only carrying depth information, but also contains information on the legal lines of the object ' s surface.
- `DepthAndDepthNormals`: This model is a combination of Deepth and DeepNormals. In this mode, the camera will generate texture containing both deep information and depth line information. This type of depth is stored not only at depth values per pixel (distance from the camera), but also at the line information.

`Depth Texture Format`: The camera depth format and depth value is DEPTH_32, and the 16-and 24-bit depth mode can be selected as required. For setting **depthTextureFormat** depth.

![6-4](/zh/3.0/3d/camera-6-4.png)

(Figures 6-4)



<span id="63-目标纹理"></span>

### 6.3 Target texture

Target texture is the camera 's **RenderTarget** profile. It places the camera view on one texture, which can be applied to another object. This will make it easier to create mirrors, monitor cameras, and so on. Note that the camera uses the camera to disable the rendering to the screen.

> Related functions are also [render texture](/ide/uieditor/use3d/).



<span id="64-其它"></span>

### 6.4 Others

`Opaque Pass`: When opaquepass is turned on, it produces a non-transparent object. In Shader, you can introduce u_CameraOpaqueTextture to get a non-transparent picture of the camera render pipeline. Use the non-transparent object texiture map function to achieve glass refractions, water refractions, heat waves, etc.

`Enable Blit Depth`: Set whether to use built-in depth texture Map (if turned on, only depth can be used at a later stage, not in the rendering process).



<span id="七通过代码使用摄像机"></span>

## 7. Using the camera through code

<span id="71-如何从摄像机创建一条射线"></span>

### 7.1 How to create a ray from a camera

Create a ray from the camera. It's a camera. **viewportPointToRay** Method. This ray is generated from a point on the near-cut surface of the camera, a point on the far-cut surface. The reverse extension of the ray goes through the original point of the camera.

```typescript
    /**
     * Calculates the rays generated from screen space.
     * Position of the @param point screen space.
     * @param out output rays.
     */
    viewportPointToRay(point: Vector2, out: Ray): void {
        _tempVector20.setValue(point.x * ILaya.stage.clientScaleX * Config3D.pixelRatio, point.y * ILaya.stage.clientScaleY * Config3D.pixelRatio);
        this._rayViewport.x = this.viewport.x;
        this._rayViewport.y = this.viewport.y;
        this._rayViewport.width = this.viewport.width;
        this._rayViewport.height = this.viewport.height;
        Picker.calculateCursorRay(_tempVector20, this._rayViewport, this._projectionMatrix, this.viewMatrix, null, out);
    }
```

Referring to the 3D-RPG project, we add a piece of code. When the mouse clicks on the screen, a ray will be emitted. The point where this ray hits will create a cube. The code and effect are as follows:

```typescript
	//In the conStart() method under the CameraControll.ts class, add mouse button to listen
	//Laya.stage.on(Laya.Event.MOUSE_DOWN,this, this.onMouseDown);
	
	
	//Incidents under mouse point, handling launch rays, detection of collision objects
	onMouseDown(e: Laya.Event) {

        let point = new Laya.Vector2();
		point.x = Laya.stage.mouseX;
        point.y = Laya.stage.mouseY;
		//Generate rays.
        let ray = new Laya.Ray(new Laya.Vector3(0, 0, 0), new Laya.Vector3(0, 0, 0));
		this.camera.viewportPointToRay(point,ray);
		//Get the object of a ray collision.
        let outs : any[] = [];
		this.scene.physicsSimulation.rayCastAll(ray,outs);
		//If you crash into an object,
		if (outs.length !== 0)
		{
			for (let i = 0; i <  outs.length; i++){
				//Add a cube to the position of a ray impact
                let box = new Laya.MeshSprite3D(Laya.PrimitiveMesh.createBox(1, 1, 1));
                box.transform.position = new Laya.Vector3(outs[i].point.x, outs[i].point.y, outs[i].point.z);
                this.scene.addChild(box);
            }
		
		}
	}
```

<img src="/zh/3.0/3d/camera-7-1.webp" alt="7-1" style="zoom:80%;" />

(Animation 7-1)



<span id="72-可视遮罩层layer"></span>

### 7.2 Visible mask layer

The use of Culling Mask was also mentioned in Section 5.4 earlier. When we make games, we can also use code to achieve the "invisibility" effect.

Still using the 3D-RPG project as an example, we first set up two Layers.

![7-2](/zh/3.0/3d/camera-7-2.png)

(Figures 7-2)

Then change the Layers of these two rooms to Building1 and Building2, as shown in Figures 7-3 and 7-4.

<img src="/zh/3.0/3d/camera-7-3.png" alt="7-3" style="zoom:80%;" />

(Figures 7-3)

![7-4](/zh/3.0/3d/camera-7-4.png)

(Figures 7-4)

We add the following code to the CameraControll.ts class:

```typescript
	private layerIndex: number = 0;
	onMouseDown(e: Laya.Event) 
    {
        //Clear All Layers
        this.camera.removeAllLayers();
        this.layerIndex++;
        //Set Viewable Layer
        this.camera.addLayer(this.layerIndex%2+ 1);
	}
```

The effect is shown in the animation 7-5.

![7-5](/zh/3.0/3d/camera-7-5.gif)

(Animation 7-5)



<span id="73-捕捉目标"></span>

### 7.3 Capture target

When creating a camera, we often need to adjust the position of the camera to align and display a certain three-dimensional object or display a certain area. For beginners, spatial thinking has not yet formed a habit, and it will take a lot of time to adjust the position. LayaAir's 3D transformation provides a lookAt() method for capturing the target and automatically adjusting the 3D object to the target point. The camera can also use it to achieve our purpose of adjusting the viewing angle.

```typescript
	/**
	 * Look at the target position.
	 * @paramtarget Watch Target.
	 * @param up up up up to Vector.
	 * @paramisLocal is local space.
	 */
	lookAt(target: Vector3, up: Vector3, isLocal: boolean = false, isCamera: boolean = true): void
```

Similarly, in our 3D-RPG project, we switch the visible area by clicking the mouse. The code is as follows:

```typescript
    //CameraControll.ts class script Add 3 node objects and drag 3 different house buildings into the program
    @property( { type: Laya.Sprite3D } )
    public target1: Laya.Sprite3D;
    @property({ type: Laya.Sprite3D })
    public target2: Laya.Sprite3D;
    @property({ type: Laya.Sprite3D })
    public target3: Laya.Sprite3D;   
    private _up = new Laya.Vector3(0, 1, 0);    
```

```typescript
	private index: number = 0;
	//Similarly, add a mouse event to modify the direction of the camera to 3 buildings
	onMouseDown(e: Laya.Event) 
    {
        this.index++;
        if (this.index % 3 === 1 ){
            //Camera captures model targets
            this.camera.transform.lookAt(this.target1.transform.position, this._up);
        }
        else if (this.index % 3 === 2){
            //Camera captures model targets
            this.camera.transform.lookAt(this.target2.transform.position, this._up);
        }
        else{
            //Camera captures model targets
            this.camera.transform.lookAt(this.target3.transform.position,this._up);
        }
	}
```

The effect is as follows:

![7-6](/zh/3.0/3d/camera-7-6.webp)

(Animation 7-6)



<span id="74-横纵比"></span>

### 7.4 aspect ratio

We generally do not set the aspect ratio of the screen manually. The aspect ratio is automatically set through calculation during operation. However, in some special cases when you need to manually set the aspect ratio, you can set it manually. If you need to reset the aspect ratio and go back to automatically changing the aspect ratio, just set this value to 0.

```typescript
//Manual set horizontal ratio
camera.aspectRatio = 2;
```

```typescript
//Reset
camera.aspectRatio = 0;
```



<span id="75-目标纹理"></span>

### 7.5 Target Texture

We still use the 3D-RPG project as an example. Main Camera is the main rendering camera of the scene, and a new renderTargetCamera is added as the camera with the RenderTarget attribute turned on. At the same time, add a Plane to the scene, facing the main camera, as shown in Figure 7-7.

<img src="/zh/3.0/3d/camera-7-7.png" alt="7-7" style="zoom:70%;" />

(Figures 7-7)

Next, we add Plane and renderTargetCamera to the CameraControll.ts script,

```typescript
    @property({ type: Laya.Camera })
    public renderTargetCamera: Laya.Camera;
    @property({ type: Laya.Sprite3D })
    public plane: Laya.Sprite3D;
```

And add code in onStart():

```typescript
        //Select reder target as texture
        this.renderTargetCamera.renderTarget = Laya.RenderTexture.createFromPool(512, 512, Laya.RenderTargetFormat.R8G8B8A8, Laya.RenderTargetFormat.DEPTH_16, false, 1);
        //Render Order
        this.renderTargetCamera.renderingOrder = -1;
        //Clear Tags
        this.renderTargetCamera.clearFlag = Laya.CameraClearFlags.Sky;
        //Create an Unlit Material Material
        var mat1: Laya.UnlitMaterial = new Laya.UnlitMaterial();
		mat1.albedoColor = new Laya.Color(1.0, 1.0, 1.0, 1.0);
		mat1.cull = Laya.RenderState.CULL_NONE;
        //Specifies that the matrinal of plane is created as the matural
		this.plane.getComponent(Laya.MeshRenderer).sharedMaterial = mat1;
        //Specify texture as a camera's render target
        mat1.albedoTexture = this.renderTargetCamera.renderTarget;
```

> In the LayaAir engine, the smaller the rendering order, the higher the priority of the rendering.

The running effect is shown in the animation 7-8. There is an additional camera view in the scene and is placed on the Plane as a texture.

![7-8](/zh/3.0/3d/camera-7-8.webp)

(Animation 7-8)






