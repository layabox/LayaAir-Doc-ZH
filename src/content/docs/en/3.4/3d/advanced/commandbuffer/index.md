---
title: "CommandBuffer Tutorial"
description: "CommandBuffer is the rendering command buffer, which saves the rendering command list. When we add some rendering instructions to the CommandBuffer, we can control the rendering process and execute these instructions at the time we want. The command buffer sets the render target or draws a given mesh, which can be set to be executed at different points during camera rendering."
slug: "3d/advanced/commandbuffer"
banner:
  content: "⚠️ This article contains old 2.x example code and is being rewritten. Do not copy the sample code into 3.4 projects."
---

:::danger[This example is 2.x old code to rewrite]
This example as a whole is left in version 2.x, multiple places API changed or removed in LayaAir 3.4, directly copied **Could not run**:

- `RenderTextureFormat` / `RenderTextureDepthFormat` Two types have been removed and are now `RenderTargetFormat`
- `CommandBuffer.setRenderTarget()` Clear parameters (clearColor / clearDepth) are required
- `CommandBuffer` No Method `clearRenderTarget` Clear is incorporated into the `setRenderTarget` parameter
- `setShaderData` / `setGlobalShaderData` Splitd into `setShaderDataTexture/Color/Vector…` equals `setGlobalTexture/Color…` subtypes
- `new ShaderData()` Constructive function marked as internal method (@internal) and will drop abnormality

Please refer to the official example `CommandBuffer_BlurryGlass.ts`. This section will be rewritten with reference to the entire example, and do not copy this code until then.
:::

<span id="1简介"></span>

### 1. Introduction

CommandBuffer is the rendering command buffer, which saves the rendering command list. When we add some rendering instructions to the CommandBuffer, we can control the rendering process and execute these instructions at the time we want. The command buffer sets the render target or draws a given mesh, which can be set to be executed at different points during camera rendering.

CommandBuffer is a high-end 3D rendering function used to expand the rendering effects of the LayaAir engine rendering pipeline. It is very useful when realizing effects such as frosted glass (transparent glass blur), outline perspective strokes or edge light effects, beach footprints, depth of field, etc. Everyone who knows it knows that CommandBuffer is very powerful and is also a rendering often used in 3A-level masterpieces. function, and there will be no additional loss of functions, and some effects are even more performance-efficient than other solutions. It is a rendering extension function that can also be used to enhance 3D rendering effects in small game platforms.

<span id="2使用步骤"></span>

### 2. Usage steps

<span id="1创建好commandbuffer后添加渲染指令给commandbuffer"></span>

#### 1. After creating the CommandBuffer, add rendering instructions to the CommandBuffer

Add the code interface as follows:

```typescript
var buf:CommandBuffer = new CommandBuffer();buf.setRenderTarget(renderTexture);buf.drawRender(renders[i],materials[i],0);
```

<span id="2需要将cbuffer绑定到camera的渲染事件中目前laya支持的camera事件如下"></span>

#### 2. CBuffer needs to be bound to the rendering event of the Camera. The Camera events currently supported by laya are as follows:

```typescript
BeforeForwardOpaque = 0,//在渲染非透明物体之前BeforeSkyBox = 2,//在渲染天空盒之前BeforeTransparent = 4,//在渲染透明物体之BeforeImageEffect = 6,//在后期处理之前AfterEveryThing = 8,//所有渲染之后
```

The interface for adding CommandBuffer to camera events is as follows:

```typescript
this.camera.addCommandBuffer(this.cameraEventFlag,this.commandBuffer);
```

The interface to delete CommandBuffer is as follows:

```typescript
this.camera.removeCommandBuffer(this.cameraEventFlag,this.commandBuffer);
```

CommandBuffer is a rendering instruction set. This rendering instruction set is composed of independent rendering instructions one by one.

```typescript
setShaderData//设置shader数据，可以设置shader中的texture vector number等 setGlobalShaderData//设置全局数据，可以用于所有的shaderblitScreenQuad//通过全屏四边形将源纹理渲染到目标渲染纹理指令。blitScreenQuadByMaterial//通过全屏四边形将源纹理渲染到目标渲染纹理指令setRenderTarget//设置指令渲染目标，调用后，所有的渲染都会渲染到方法绑定的图片上clearRenderTarget//清理绑定的渲染纹理drawMesh//渲染一个MeshdrawRender//渲染一个Render
```

You can combine different rendering instructions and put them into different rendering processes. Let’s analyze the official examples to better understand the usage of CommandBuffer.

<span id="3使用示例"></span>

### 3.Usage examples

<span id="31blurryglass示例毛玻璃示例"></span>

#### 3.1.BlurryGlass example (frosted glass example)

<span id="效果图"></span>

##### Renderings

 <img src="/zh/3.0/3d/advanced-commandbuffer-image-20221222111440722.png" alt="image-20221222111440722" style="zoom:67%;" />

<span id="示例原理"></span>

<span id="example-principle-1"></span>


##### Example principle

Frosted glass is a transparent material, and the three capsules behind it are all opaque materials, so we need to take out all the rendering objects behind the frosted glass model every frame, blur them, and then sample the picture according to the screen UV to the frosted glass, and it can be achieved Such effect

<span id="示例代码"></span>

##### Sample code

```typescript
createCommandBuffer(camera:Camera){
    //When you need to get the camera rewrite results before the translucency object is rendered, you can call the next property True
    camera.enableBuiltInRenderTexture = true;
    //Create Comand Buffer
    var buf:CommandBuffer = new CommandBuffer();
    //Create screen that needs fuzzy useRenderTexture
    var viewPort:Viewport = camera.viewport;
     //Create a new RenderTexture
    var renderTexture = RenderTexture.createFromPool(viewPort.width,viewPort.height,RenderTextureFormat.R8G8B8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);
    this.texture = renderTexture; 
    //Copy the results of the current render to the created RenderTexture
buf.blitScreenTriangle(null,renderTexture);
    //Get Fuzzy Shader
    var shader:Shader3D = Shader3D.find("blurEffect");
    //Set Fuzzy Parameters
var shaderValue:ShaderData = new ShaderData();
    //Down Sample level to set down the sampling level
    var downSampleFactor:number = 4;
    var downSampleWidth:number = viewPort.width/downSampleFactor;
    var downSampleheigh:number = viewPort.height/downSampleFactor;
    //Set Fuzzy MATERIAL Arguments
    var texSize:Vector4 = new Vector4(1.0/viewPort.width,1.0/viewPort.height,viewPort.width,downSampleheigh);
    shaderValue.setNumber(BlurEffect.SHADERVALUE_DOWNSAMPLEVALUE,1);
    shaderValue.setVector(BlurEffect.SHADERVALUE_TEXELSIZE,texSize);
    //Create Desamp RenderTexture1
    var downRenderTexture = RenderTexture.createFromPool(downSampleWidth,downSampleheigh,RenderTextureFormat.R8G8B8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);
    //Lower Sample Command Stream
    buf.blitScreenTriangle(renderTexture,downRenderTexture,null,shader,shaderValue,0);
    //Create a drop sample RenderTexture2
    var blurTexture:RenderTexture = RenderTexture.createFromPool(downSampleWidth,downSampleheigh,RenderTextureFormat.R8G8B8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);
    blurTexture.filterMode = FilterMode.Bilinear;
    //Horizontal blur
    buf.blitScreenTriangle(downRenderTexture,blurTexture,null,shader,shaderValue,1);
    //vertical blur
    buf.blitScreenTriangle(blurTexture,downRenderTexture,null,shader,shaderValue,2);
    //Horizontal blur
    buf.blitScreenTriangle(downRenderTexture,blurTexture,null,shader,shaderValue,1);
    //vertical blur
    buf.blitScreenTriangle(blurTexture,downRenderTexture,null,shader,shaderValue,2);
    //So, the blurry picture has been generated in the DownRenderTexture
    //Set globaluniform variable 
    var globalUniformNameID:number = Shader3D.propertyNameToID("u_screenTexture");
    //Give global variableu_screenTexture a vague picture
    buf.setGlobalTexture(globalUniformNameID,downRenderTexture);
    //Add Comand Buffer to Rendering
    camera.addCommandBuffer(CameraEventFlags.BeforeTransparent,buf);
    //Used RenderTexture
    RenderTexture.recoverToPool(downRenderTexture);
    RenderTexture.recoverToPool(blurTexture);
    return;
  }
```

<span id="32outline示例轮廓线描边"></span>

#### 3.2.OutLine example (outline stroke)

<span id="效果图-1"></span>

##### Rendering:

 ![image-20221222111753897](/zh/3.0/3d/advanced-commandbuffer-image-20221222111753897.png)

<span id="示例原理-1"></span>

##### Example principle:

After the rendering is completed, bind another black Rendertexture, redraw the particles, Box, and monkey as pure red, and then blur the image. Subtract the unblurred image from the blurred image color to get the rendering border. Finally, the rendering border Add it back to the rendered canvas to achieve the outline effect.

<span id="代码如下"></span>

##### code show as below

```typescript
createDrawMeshCommandBuffer(camera:Camera,renders:BaseRender[],materials:Material[]):CommandBuffer{
    var buf:CommandBuffer = new CommandBuffer();
    //Set True when you need to use camera rendering in the process
    camera.enableBuiltInRenderTexture = true;
    //Create Redertexture as big as the screen
    var viewPort:Viewport = camera.viewport;
    var renderTexture = RenderTexture.createFromPool(viewPort.width,viewPort.height,RenderTextureFormat.R8G8B8A8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);
    //Set RederTexture to Reder Target
    buf.setRenderTarget(renderTexture);
    //Clear color of reder target without cleaning depth
    buf.clearRenderTarget(true,false,new Vector4(0,0,0,0));
    //Rewrite incoming Render to texture
    for(var i = 0,n = renders.length;i<n;i++){
      buf.drawRender(renders[i],materials[i],0);
    }
    //Create a new RenderTexture
     var subRendertexture = RenderTexture.createFromPool(viewPort.width,viewPort.height,RenderTextureFormat.R8G8B8A8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);
    //Copy the results of the renderTexture to subRenderTexture
     buf.blitScreenQuad(renderTexture,subRendertexture);
    //Set Fuzzy Parameters
     var downSampleFactor:number = 2;
     var downSampleWidth:number = viewPort.width/downSampleFactor;
     var downSampleheigh:number = viewPort.height/downSampleFactor;
    var texSize:Vector4 = new Vector4(1.0/viewPort.width,1.0/viewPort.height,viewPort.width,downSampleheigh);
    //Create Fuzzy
    var blurMaterial:BlurMaterial = new BlurMaterial(texSize,1);
    //Create Desamp RenderTexture1
     var downRenderTexture = RenderTexture.createFromPool(downSampleWidth,downSampleheigh,RenderTextureFormat.R8G8B8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);
    //Take a sample using 0 SubShader of blurMaterial Data to render Redertexture to DownRenderexture
     buf.blitScreenQuadByMaterial(renderTexture,downRenderTexture,null,blurMaterial,0);
     //Create a drop sample RenderTexture2
    var blurTexture:RenderTexture = RenderTexture.createFromPool(downSampleWidth,downSampleheigh,RenderTextureFormat.R8G8B8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);
    blurTexture.filterMode = FilterMode.Bilinear;
    //Horizontal blur uses a sub-shader from blurMaterial system
    buf.blitScreenQuadByMaterial(downRenderTexture,blurTexture,null,blurMaterial,1);
    //vertical blur uses blurMaterial 2 SubShader
    buf.blitScreenQuadByMaterial(blurTexture,downRenderTexture,null,blurMaterial,2);
    //Horizontal blur uses a sub-shader from blurMaterial system
    buf.blitScreenQuadByMaterial(downRenderTexture,blurTexture,null,blurMaterial,1);
    //vertical blur uses blurMaterial 2 SubShader
    buf.blitScreenQuadByMaterial(blurTexture,downRenderTexture,null,blurMaterial,2);
    //Inserts a set picture command stream in the command stream, setting blurMadeial photo data when calling
    buf.setShaderDataTexture(blurMaterial._shaderValues,BlurMaterial.SHADERVALUE_SOURCETEXTURE0,downRenderTexture);
    buf.setShaderDataTexture(blurMaterial._shaderValues,BlurMaterial.ShADERVALUE_SOURCETEXTURE1,subRendertexture);
    //capule edge calculates the edge picture
    buf.blitScreenQuadByMaterial(blurTexture,renderTexture,null,blurMaterial,3);
    //Retransmit pictures
    buf.setShaderDataTexture(blurMaterial._shaderValues,BlurMaterial.SHADERVALUE_SOURCETEXTURE0,renderTexture);
    //Copy camera rendering results to subRendertexture using blurMaterial's 4th channel shader
    buf.blitScreenQuadByMaterial(null,subRendertexture,null,blurMaterial,4);
    //Revalue subRenderTexture to the renderer results of Camera
    buf.blitScreenQuadByMaterial(subRendertexture,null);
    return buf;
  }
```

