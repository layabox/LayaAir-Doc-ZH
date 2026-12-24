---
title: "CommandBuffer uses documents"
description: "LayaAir 2.x tutorial on CommandBuffer uses documents."
slug: "layaair-ts/3d/advance/commandbuffer"
---

> Engine Version : 2.9.0 beta  Update : 2020-11-03

## 1. Introduction

CommandBuffer saves a list of rendering orders for the Rendering Command buffer. When we add some Rendering commands to CommandBuffer, we can achieve control over the Rendering Process and execute them at the time we want.

CommandBuffer is a high-level 3D rendering function that expands the rendering effect of the LayaAir engine's reticulation of the tube line. It is very useful to achieve the effects of the fur glass (gloss transparency and ambiguity), the contour lens or the edges, beach footprints, the depths, etc. Everyone understands that CommandBuffer is very powerful, is a regular 3A-grade type of rendering function, and there is no additional loss of functionality, and even some effects are more economical than others. It is a small game platform that can also be used to enhance the 3D rendering function.

 

## 2. Steps to use

### 1. Add the renderer to Comand Buffer after creating a good CommandBuffer

Add the following code interface:

```typescript
var buf:CommandBuffer = new CommandBuffer();

buf.setRenderTarget(renderTexture);

buf.drawRender(renders[i],materials[i],0);
```



### #2 The need to bind CBuffer to the renderer incident in Camera, which is currently supported by laila, is as follows:

```typescript
BeforeForwardOpaque = 0,//Before rendering non-transparent objects

BeforeSkyBox = 2,//Before rewrite the sky box,

BeforeTransparent = 4,//It's rewrited with transparent objects.

BeforeImageEffect = 6,//Before the late disposal.

AfterEveryThing = 8,//After all the renderings
```

Add the interface to the Comand Buffer to the camera event as follows:

```typescript
this.camera.addCommandBuffer(this.cameraEventFlag,this.commandBuffer);
```

Delete the interface of Comand Buffer as follows:

```typescript
this.camera.removeCommandBuffer(this.cameraEventFlag,this.commandBuffer);
```

CommandBuffer is a renderer command set, which is made up of a stand-alone renderer command.

```typescript
setShaderData//Sets the shader data, you can set the texture vector number among others in the shader

setGlobalShaderData//Set global data for all shades

blitScreenQuad//The source texture is rendered to the target texture command via a full-screen quadrilateral.

blitScreenQuadByMaterial//The source texture is rendered through a full-screen quadrilateral to the target rendering texture command.

setRenderTarget//Set the command to render the target, and when called, all the renderings will be rendered to the method-bound image.

clearRenderTarget//Clean-up of bound renderings

drawMesh//Render a Mesh

drawRender//Render
```

Different Rendering instructions can be combined and placed in different Rendering processes, and the official examples are analysed below to better understand the use of Command Buffer.

## 3. Use examples

### 3.1. Example of Blury Glass (Fry Glass example)

#### Effect map

![img](/zh/2.x/layaair-ts/3d-advance-commandbuffer-1-492e85c2.png)  

#### Example principle

The glass is transparent and the three capsules behind it are non-transparent material, so we need to get all the refractory objects behind the glass model out of each frame, blur it, and then sample the picture on screen uv over the glass to achieve this effect.

#### Example code

```typescript
createCommandBuffer(camera:Camera){

    //When you need to get the camera rewrite results before you rewrite the translucency object, call the property below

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

    //Set Fuzzy Material Parameters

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

    //Set global unit variable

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

 

### 3.2, Example of OutLine (by the contours)

#### Effect map:

![img](/zh/2.x/layaair-ts/3d-advance-commandbuffer-2-855ec2f7.png) 

#### Example principle:

Once the rewrite is finished, the other black Redertexture is tied, the particles are redened, the Box, the monkey is red, and then the picture is blurred, the color of the picture is blue, minus the image that is not fuzzy, and the frame is re-shaded and re-inserted to the painted canvas, and the contours are achieved.

#### The code is as follows:

```typescript
createDrawMeshCommandBuffer(camera:Camera,renders:BaseRender[],materials:Material[]):CommandBuffer{

    var buf:CommandBuffer = new CommandBuffer();

    //Set True when you need to use camera rendering in the process

    camera.enableBuiltInRenderTexture = true;

    //Create Redertexture as big as the screen

    var viewPort:Viewport = camera.viewport;

    var renderTexture = RenderTexture.createFromPool(viewPort.width,viewPort.height,RenderTextureFormat.R8G8B8A8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);

    //Set RederTexture as RenderTexture

    buf.setRenderTarget(renderTexture);

    //The color of the rewrite is black, without cleaning the depth.

    buf.clearRenderTarget(true,false,new Vector4(0,0,0,0));

    

    //To rewrite the incoming Render to the texture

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

    //Create Fuzzy Materials

    var blurMaterial:BlurMaterial = new BlurMaterial(texSize,1);

    

    //Create Desamp RenderTexture1

     var downRenderTexture = RenderTexture.createFromPool(downSampleWidth,downSampleheigh,RenderTextureFormat.R8G8B8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);

    //Take a sample using 0 SubShader of blur mater material to render Redertexture to DownRendertexture

     buf.blitScreenQuadByMaterial(renderTexture,downRenderTexture,null,blurMaterial,0);

 

     //Create a drop sample RenderTexture2

    var blurTexture:RenderTexture = RenderTexture.createFromPool(downSampleWidth,downSampleheigh,RenderTextureFormat.R8G8B8,RenderTextureDepthFormat.DEPTHSTENCIL_NONE);

    blurTexture.filterMode = FilterMode.Bilinear;

 

    //Horizontal blur uses a sub-shader of blur material material

    buf.blitScreenQuadByMaterial(downRenderTexture,blurTexture,null,blurMaterial,1);

    //vertical blur using blurMaterial material 2Subshader

    buf.blitScreenQuadByMaterial(blurTexture,downRenderTexture,null,blurMaterial,2);

    //Horizontal blur uses a sub-shader of blur material material

    buf.blitScreenQuadByMaterial(downRenderTexture,blurTexture,null,blurMaterial,1);

    //vertical blur using blurMaterial material 2Subshader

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
