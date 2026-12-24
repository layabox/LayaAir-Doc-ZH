---
title: "Performance statistics and optimization"
slug: "basics/common/stat"
---

From the beginning of the design of the LayaAir engine, performance was the first goal and a lot of performance optimization was done in the engine. Proper use of engines can allow games and other engine products to achieve the experience of native APPs. If developers cannot take advantage of the engine, the final performance experience of the game may not be possible. Therefore, in the process of making games, it is still very necessary to master game and engine optimization skills.



> The performance of the engine is first determined by the understanding of performance statistics panels, which are described in detail below.



<span id="1性能统计面板的调用"></span>

## 1. Calling the performance statistics panel

The performance statistics panel built into the LayaAir engine can detect current performance in real time. The call statistics panel will be different depending on the development language.

The TS language code `Laya.Stat.show(0,0);` can be used to call out performance statistics panels.

The sample Demo.ts code is as follows:

```typescript
//Initialize stage
Laya.init(1136, 640);
//Call performance statistics panel method, (0,0) as panel position coordinates
Laya.Stat.show(0,0);
```

**Tips**: Be careful of case.



<span id="2fps相关的介绍"></span>

## 2. Introduction to FPS

<span id="21--fps概述"></span>

### 2.1 FPS Overview

FPS is the abbreviation of Frames Per Second. Assume that the frame rate of the game is 60FPS, which means that the execution time of each frame when the game is running is 1/60 second. The higher the frame rate value, the smoother it feels visually.

![2-1](/zh/3.0/basics/common-stat-2-1.png)

(Figure 2-1)

The current frame of equipment such as PC and mobile phones is 60 frames, as shown in figure 2-1, but some games have low flow requirements for the image, and the engine speed limit method `Stage.FRAME_SLOW` may be used to limit the FPS speed to a maximum of 30.

Since the actual running environment is in the browser, performance also depends on the efficiency of the JavaScript interpreter. Therefore, the FPS value of the same game may be different in different browsers. This part is not something that developers can decide. What developers can do is to use the best engines and optimization projects as much as possible to improve the FPS frame rate on low-end devices or low-performance browsers. 

<span id="22-webgl模式下的fps"></span>

### 2.2 FPS in WebGL mode

The LayaAir engine supports the rewrite mode of WebG. As shown in figure 2-2;`FPS(WebGL)` is the frame speed under WebGL mode, and the speed of the system is the same as the speed of the system.

![2-2](/zh/3.0/basics/common-stat-2-2.png)

(Figures 2-2)

<span id="23--fps的数值说明"></span>

### 2.3 Numerical description of FPS

First yellow value of FPS in figures 2-1 and 2-2 `60` For Current**FPS Frame Speed**The higher the better.

The second yellow value `16` is **Time spent per twirling** in milliseconds, and this value is as small as possible.

If these two values ​​cannot be maintained at full frame, they will change during product operation, as shown in the animation 2-3. 

![2-3](/zh/3.0/basics/common-stat-2-3.webp)

 (Animation 2-3)

<span id="3drawcall介绍"></span>

## 3. Introduction to DrawCall

**The number of DrawCalls is an important indicator of decisiveness.**, located in the third line of the statistical panel, as shown in figure 4. DrawCall less, the better, **Suggested developer to limit to 100 as much as possible**.

![3-1](/zh/3.0/basics/common-stat-3-1.png)

 (Figure 3-1)

<span id="31-简介"></span>

### 3.1 Introduction

DrawCall can be understood as "drawing instruction", which means that the CPU calls the graphics API and sends graphics drawing commands to the GPU. Generally, the CPU's memory reading and writing or data processing speed is very slow compared to the GPU's rendering speed. That is to say, after the GPU has finished processing the data, there are still many DrawCalls that have not been processed by the CPU, and the GPU is in a low power state at this time. In other words, the root cause is that the CPU does not process DrawCall in time, resulting in performance degradation. So the less DrawCall, the better.

In WebGL, DrawCall counts rendering submissions. Each CPU preparation of data and notification to the GPU to draw is one draw call. Besides drawing, switching materials and shaders during a draw call can also be costly.

<span id="32-优化方法"></span>

### 3.2 Optimization method

To optimize the number of DrawCalls, you can take the following methods: 

1. Merge mesh: Merge multiple meshs of the same material into a large mesh and reduce the number of rendering calls. 
2. Use atlas: Merge several small textures into a large texture atlas, reducing the number of Texture switches.
3. Use batting: Distribute multiple identical objects in a batting line to reduce the number of calls. 
4. Use GPU instantie: use GPU instantie technology to render multiple models of object instantie and reduce the number of calls. 
5. Reducing transparency objects: The rendering of transparency objects requires a mix of operations, which increases the number of DrawCalls and minimizes the number of transparency objects.
6. Use static batting: A static batting is performed by an object that will not change, reducing the number of calls rendered. 

Through the above optimization methods, the number of DrawCalls can be effectively reduced and the performance of the game can be improved.

> For details of the optimisation, please refer to [2D Performance Optimization](/2d/performanceoptimization/) and [3D Performance Optimization](/3d/advanced/performanceoptimization/).

<span id="33-其它类别"></span>

### 3.3 Other categories

There are also a few different categories in the performance statistics panel:

- OpaqueDrawCall: represents the number of non-transparent objects in the built-in render pipeline.
- TransDrawCall: represents the number of transparent objects in the built-in render pipeline.
- DepthCastDrawCall: indicates the number of shade texture caps in the built-in render pipeline.
- InstanceDrawCall: Number of examples of DrawCall.
- CMDDrawCall: Indicates the number of commands rendered in the command stream.
- BlitDrawCall: Indicates the number of times the final image is rendered to the screen with Blit.



<span id="4nodenums的数值说明"></span>

## 4. Numerical description of NodeNums

NodeNums is an indicator in the performance statistics panel, indicating the number of nodes in the current scene. The larger the value of NodeNums, the more nodes there are in the scene and the greater the impact on performance. Therefore, unnecessary nodes in the scene should be minimized during development to improve game performance. As shown in Figure 4-1. 

![4-1](/zh/3.0/basics/common-stat-4-1.png)

(Figure 4-1)



<span id="5sprite3d数值说明"></span>

## 5. Sprite3D numerical description

Sprite3D is an indicator in the performance statistics panel, indicating the number of Sprite3D nodes in the current scene. Sprite3D is the basic class of 3D nodes, which can include 3D models, materials, lighting and other attributes, and can perform operations such as 3D transformation and animation.

The number of Sprite3D is one of the important factors affecting game performance. Too many Sprite3Ds will increase the number of renderings, thus affecting the game's frame rate and performance. Therefore, the number of Sprite3D nodes in the scene should be minimized during development to improve game performance. As shown in Figure 5-1.

![5-1](/zh/3.0/basics/common-stat-5-1.png)

(Figure 5-1)

<span id="6triangleface数值说明"></span>

## 6. TriangleFace value description

TriangleFace is an indicator in the performance statistics panel, indicating the number of triangle faces rendered in the current scene. The larger the value of TriangleFace, the more triangle faces need to be rendered in the scene, and the greater the impact on performance.

In 3D rendering, each MeshRenderer is made up of multiple triangles. Therefore, the number of triangles that need to be rendered should be kept to a minimum in development to enhance the performance of the game. As shown in Figure 6-1.

![6-1](/zh/3.0/basics/common-stat-6-1.png)

(Figure 6-1)

To reduce the number of triangle faces that need to be rendered TriangleFace, you can take the following methods:

1. Optimizing models: Using simpler models to reduce the number of faces. 
2. Merge mesh: Merge multiple meshs of the same material into one mesh and reduce the number of renderings.
3. Using LOD techniques: Reduce the number of faces of remote models based on distance, using models at different levels of detail.
4. Use occlusion curling: remove the invisible model from the camera's visual cone and reduce the number of rendering faces. 

Through the above method, the number of triangle faces that need to be rendered can be effectively reduced and the performance of the game can be improved.

<span id="7rendernode数值说明"></span>

## 7. RenderNode value description

RenderNode is an indicator in the performance statistics panel, which indicates the number of render nodes in the current scenario. Render node refers to node that needs to be rendered, including 2D node and 3D node.

The number of RenderNodes is one of the important factors affecting game performance. Too many RenderNodes will increase the number of renderings, affecting the game's frame rate and performance. As shown in Figure 7-1.

![7-1](/zh/3.0/basics/common-stat-7-1.png)

(Figure 7-1)

<span id="8skinrendernode数值说明"></span>

## 8. SkinRenderNode value description

SkinRenderNode is an indicator in the performance statistics panel, which indicates the number of skelletal animation render nodes in the current scenario. Skelletal animation render node refers to node that requires skelletal animation. As shown in Figure 8-1.

The number of SkinRenderNode is one of the important factors affecting game performance. Too many SkinRenderNodes will increase the number of renderings, thus affecting the game's frame rate and performance. 

![8-1](/zh/3.0/basics/common-stat-8-1.png)

(Figure 8-1)

<span id="9particlerendernode数值说明"></span>

## 9. ParticleRenderNode value description

ParticleRenderNode is an indicator in the performance statistics panel of LayaAir engine version 3.0, indicating the number of particle rendering nodes in the current scene. Particle rendering nodes refer to nodes that require particle rendering, including ParticleSystem. As shown in Figure 9-1.

You can optimize by reducing the number of particles and using reasonable particle emitter settings to avoid excessive particle numbers.

![9-1](/zh/3.0/basics/common-stat-9-1.png)

(Figure 9-1)

<span id="10frustumculling数值说明"></span>

## 10. FrustumCulling value description

Frustum Culling is an indicator in the performance statistics panel, as shown in figure 10-1, indicating that the current scenario determines whether or not render node is inside the cones, plus one and, on several occasions, a number of parameters.

The conical tailoring means that only objects in the cone are rendered and objects beyond the cone are not rendered, thereby reducing unnecessary recitation and increasing the performance of the game.

The greater the number of Frustum Culling, the greater the number of rendering nodes that enable frustum clipping in the scene, and the greater the impact on performance.

> FrustumCulling sometimes equals RenderNode, but usually more than RenderNode, for example, the shadow that produces some gull would make FrustumCulting larger than Render Node.

![10-1](/zh/3.0/basics/common-stat-10-1.png)

(Figure 10-1)

During development, you can avoid unnecessary rendering by setting the appropriate size and position of the view frustum to prevent the view frustum from being too large or too small.

You can also improve the efficiency of Frustum Culling through reasonable node management and frustum clipping settings, thereby improving the performance of the game.

<span id="11gpumemory数值说明"></span>

## 11. GPUMemory value description

GPUMemory is an indicator in the performance statistics panel, indicating the amount of GPU memory occupied in the current scene. GPU memory refers to the memory used to store data required by the GPU, including textures, buffers, etc. As shown in Figure 11-1.

Too much GPUMemory usage can cause game lags, frame drops and other problems.

![11-1](/zh/3.0/basics/common-stat-11-1.png)

(Figure 11-1)

<span id="12textruememory数值说明"></span>

## 12. TextureMemory value description

TextureMemory is an indicator in the performance statistics panel of the LayaAir engine version 3.0, indicating the size of the texture memory occupied in the current scene. Texture memory refers to the memory used to store texture data, including maps, fonts, etc. As shown in Figure 12-1

If TextureMemory takes up too much, it will cause game freezes, frame drops and other problems.

![12-1](/zh/3.0/basics/common-stat-12-1.png)

(Figure 12-1)

<span id="13rendertexturememory数值说明"></span>

## 13. RenderTextureMemory value description

RenderTextureMemory is an indicator in the performance statistics panel, indicating the size of the rendering texture memory occupied in the current scene. Rendering texture memory refers to the memory used to store rendering texture data, including RenderTarget used to dynamically generate textures, etc. As shown in Figure 13-1.

![13-1](/zh/3.0/basics/common-stat-13-1.png)

(Figure 13-1)

In games, RenderTextureMemory is used to store rendering texture data, which can be used to implement some special effects, post-processing, screen capture and other functions. Rendering textures can render the scene onto a texture, and then apply this texture as a material to other objects to achieve some special effects. However, the use of rendering textures will occupy a certain amount of memory resources. If the rendering texture memory occupies too much, it will cause game lags, frame drops and other problems. Therefore, in game development, it is necessary to use rendering textures rationally and avoid excessive rendering texture memory usage to improve game performance.

<span id="14buffermemory数值说明"></span>

## 14. BufferMemory value description

BufferMemory is an indicator in the performance statistics panel, indicating the size of the buffer memory occupied in the current scene. Buffer memory refers to the memory used to store buffer data, including vertex buffers, index buffers, etc. As shown in Figure 14-1.

![14-1](/zh/3.0/basics/common-stat-14-1.png)

(Figure 14-1)

<span id="15uploaduniformnum数值说明"></span>

## 15. UploadUniformNum value description

Uniforms are a way to send data from an application in the CPU to a shader in the GPU, but uniforms and vertex attributes are a little different. First of all, uniform is global. Global means that the uniform variable must be unique within each shader program object, and it can be accessed by any shader at any stage of the shader program. Second, no matter what you set the uniform values ​​to, uniforms will keep their data until they are reset or updated.

> For a detailed description of Uniform, please refer to [Custom Shader](/3d/advanced/customshader/).

uploadUniformNum represents the number of Uniform updates in the Shader. Every time a Uniform is added, a count is increased. As shown in Figure 15-1, the parameters are located in the last row of the statistics panel.

<img src="/zh/3.0/basics/common-stat-15-1.png" alt="15-1" style="zoom:80%;" />

(Figure 15-1)









