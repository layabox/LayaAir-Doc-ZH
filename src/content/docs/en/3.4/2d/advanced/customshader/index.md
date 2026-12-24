---
title: "Custom 2D Shader"
description: "The 2D custom shader (Shader) is a kind of advanced engine capability. This feature may not be common in the vast majority of projects. However, for those projects that pursue more refined effects and unique styles, the demand for custom shaders also exists."
slug: "2d/advanced/customshader"
---

<span id="一概述"></span>

## 1. Overview

The 2D custom shader (Shader) is a kind of advanced engine capability. This feature may not be common in the vast majority of projects. However, for those projects that pursue more refined effects and unique styles, the demand for custom shaders also exists.

Currently, LayaAir can implement custom 2D texture rendering (Texture2D) and basic primitive rendering (Primitive).

This document is an evolutionary document that requires Shader ' s basic knowledge before reading, and can refer to some of the concepts in 3D Shacher [Document](/3d/advanced/customshader/).



<span id="二结构与应用"></span>

## 2. Structure and Application

<span id="21-着色器文件"></span>

### 2.1 Shader File

The Shader in the LayaAir engine mainly centers around the.shader file. In the engine core, the.shader file is the textual representation of the Shader class object. Different.shader files will produce different shading effects, and these.shader files become the core factors for different materials.

In the project Assets window, open the context menu → Create → Shader (Figure 2-1). Five built-in 2D shaders are available: Particle2D, Trail2D, Spine2D, Sprite2DTexture, and BaseRender2D.

![2-1](/zh/3.2/2d/advanced-customshader-2-1.png)

(Figure 2-1)



<span id="22-应用范围"></span>

### 2.2 Application Scope

The Shader application in LayaAir is mainly reflected in the different performances, which are changed by the choice of different Shaders. As shown in figure 2-2, the custom Shader is chosen in the "property setting" panel of the resource, while the Shader in the map `Laya` is built into the engine.

![2-2](/zh/3.2/2d/advanced-customshader-2-2.png)

(Figures 2-2)

Then, the material file with the shader added can be added to the 2D node. As shown in Figure 2-3, taking Sprite as an example, add the material to the Material property.

> Each 2D component has a Mauritanian product.

![2-3](/zh/3.2/2d/advanced-customshader-2-3.png)

(Figures 2-3)

To sum up, Shader is applied to the material, and the material is applied to the 2D node.



<span id="23-文件结构"></span>

### 2.3 File Structure

In the LayaAir engine, to customize a.shader file, the following structure is required:

`Shader3D Start/End`: Shader header/end.

Used to declare the rendering pass, rendering state, material parameters, etc.,

```glsl
Shader3D Start
{
	//Enter here Shader render pass, render state, marial parameters, etc.
}
Shader3D End
```

` name `: Shader name

Used to explain the name of the Shader to distinguish the functions and effects of different Shaders. This name is also the name displayed in Figure 2-2.

```glsl
Shader3D Start
{
	//Here Shader Name is Shader's name, non.shader's name
	name: ShaderName 
}
Shader3D End
```

`shaderType`: Shader type (2D texture shadow set to `D2_TextureSV`, 2D base rendering Shader set to `D2_BaseRenderNode2D`).

```glsl
Shader3D Start
{
	shaderType:D2_TextureSV
}
Shader3D End
```



<span id="三uniformmap"></span>

<span id="3-uniformmap"></span>


## III uniformMap

The uniform variable is a global variable in the shader program, which remains unchanged during a rendering process and is set and passed to the GPU by the CPU side. Global means that the uniform variable must be unique in each shader program object and can be accessed by any shader (vertex shader, fragment shader) of the shader program at any stage. Moreover, no matter what the uniform value is set to, the uniform will always retain their data until they are reset or updated.

And the uniformMap is a data structure that stores such a bunch of uniform variables, and allows developers to understand the uniform variables used in the Shader more intuitively in a combined form.

<span id="31-uniform常见变量类型"></span>

### 3.1 Common Variable Types of uniform

Common types of uniform variables: Texture2D, Vector2, Vector4, Float, Matrix4x4.

`Texture2D`: Picture type for 2D texture sampling.

`Vector2`: 2D vector for the coordinates of 2D.

`Vector4`: Four-D Vector for colours.

`Float`: Float type.

`Matrix4X4`: 4x4 times matrix.

```glsl
Shader3D Start
{
    name:Sprite2DTextureShader,
    shaderType:D2_TextureSV,
    uniformMap:{
		u_MainTex : {type: Texture2D, default: "white"},
		u_SampleTexcoord : {type: Vector2, default:[1,1]},
		u_Color : {type:Vector4, default:[1,1,1,1]},
		u_spend : {type:Float, default:1.0},
		u_defaultMat : {type:Matrix4x4, default:[
		1,0,0,0
		0,1,0,0,
		0,0,1,0,
		0.0,0,
		]}
    }
}
Shader3D End
```



<span id="32-引擎常见内置uniform"></span>

### 3.2 Common Built-in uniforms in the Engine

> Note: The uniform variables involved in the remaining engines can be found in the xx.glsl file in the LayaAir engine source code.

| Variable Name          | Description       | Affiliated GLSL files (high-level operations are not recommended for direct use) |
| :-------------- | :--------- | ------------------------------------ |
| u_NMatrix_0、u_NMatrix_1 | 2D conversion | Sprite2DVertex.glsl                  |
| u_spriteTexture | sprite  texture   | Sprite2DFrag.glsl                    |
| u_color         | Colours       | SpineVertexCommon.glsl               |
| u_clipMatPos    | Crop Location   | ClipVertex.glsl                      |
| u_clipMatDir    | Crop Orientation   | ClipVertex.glsl                      |
| u_blurInfo      | Fuzzy Information   | BlurEffect2D.fs                      |



<span id="四attributemap"></span>

<span id="4-attributemap"></span>


## IV. attributeMap

AttributeMap is made up of an atribute. Attribute consists mainly of both base toppoint and texture-related data, which are usually read-only. These attribute data are processed in **vertex shader** and passed to Snipe Shader for the final colour calculation. The whole process is managed through the engine 's `Value2D` category for Shader ' s status and data.

- Basic vertex data:

`a_position`: Top position data.

`a_attribColor`: Top colour data.

- Texture-related data:

`a_posuv`: composite data containing location and UV coordinates.

`a_attribColor`: Top colour data.

`a_attribFlags`: Texture Tag Data.

Regarding attributes, when developers customize the Shader, they usually need to follow the following rules:

(1) Must use the attribute names and structures predefined by the engine.

(2) These attributes can only be used in the vertex shader. If they need to be used in the fragment shader, they need to be passed through varying.

(3) Generally, do not add new attributes at will, just use the predefined ones of the engine directly.

```glsl
Shader3D Start
{
    ......
    attributeMap: {
        a_posuv: Vector4,
        a_attribColor: Vector4,
        a_attribFlags: Vector4,
    },
    ......
}
Shader3D End
```



<span id="五defines"></span>

<span id="5-defines"></span>


## V. DEFINES

<span id="51-基本用法"></span>

### 5.1 Basic Usage

Macro switches can be used to control the Shader instructions of different branch conditions in the vertex shader and the fragment shader. In defines, the basic structure of the macro switch is:

`defineName`: Name of macro switch.

`type`: Generally, two different branches are triggered by a bool, true or false.

`default`: Set as true, default as ticking status in the maternal Inspector; set as false, and display as non-ticking state in the technical Inspector.

`private`: At the value of false, the macro switch in the matrinal, Shader window is displayed as a ticking switch for developer to control the opening and closing of the macro as required on the panel; when the privat value is true, the ticking switch is not shown.

```glsl
Shader3D Start
{
    ......
    defines: {
        TEXTUREVS: { type: bool, default: true, private: false },
        GRAY: { type: bool, default: false, private: false }
    }
    ......
}
Shader3D End
```

The figure 5-1 below shows the effect of the above defines in the material's property settings panel,

![5-1](/zh/3.2/2d/advanced-customshader-5-1.png)

(Figure 5-1)



<span id="52-与uniformmap联动"></span>

### 5.2 Linkage with uniformMap

The macro switches in defines can be set in conjunction with the global properties in uniformMap, for example, the following sample code:

```glsl
Shader3D Start
{
    ......
    uniformMap:{
        //Modify u_mainTex simultaneously definine A
        u_mainTex: { type: Texture2D, define: A },
    
        //_noiseMap changes simultaneously decine B and C
        u_noiseMap: { type: Texture2D, define: [B,C] }
    },
    defines: {
        A : { type: Bool },
        B : { type: Bool },
        C : { type: Bool }
    }
    ......
}
Shader3D End
```

In the material's property settings panel, adding a texture to u_mainTex will make A checked; adding a texture to u_noiseMap will make B and C checked. The effect is shown in Animated GIF 5-2.

![5-2](/zh/3.2/2d/advanced-customshader-5-2.webp)

(Animation 5-2)



<span id="六styles"></span>

<span id="6-styles"></span>


## VI. STYLES

In uniformMap or defines, the display details of uniform or define on the UI can be adjusted directly, or these details can be moved to the styles section to make uniformMap and defines more concise.

<span id="61-对于uniformmap"></span>

### 6.1 For uniformMap

It turns out that in uniformMap, more details need to be defined, for example (original writing):

```glsl
    uniformMap:{
        u_Number: { type: Float, default:0, alias:"数字",  range:[0,100], fractionDigits: 2 }
    },
```

If there are many details, these details can be moved to styles for the simplicity of uniformMap:

```glsl
    uniformMap:{
        u_Number: { type: Float, default:0 }
    },
    styles: {
        u_Number: { caption:"数字", range:[0,100], fractionDigits: 2 }
    },
```

<span id="62-对于defines"></span>

### 6.2 For defines

The more important function of styles is that you can define attributes that are only used in the UI and do not belong to uniform and define. For example:

```glsl
    defines: {
        RAIN : { type: Bool, default: true },
        SNOWY : { type: Bool, default: false }
    },

    styles: {
        RAIN : { caption: "下雨", inspector : null }, //inspector为null，不显示在属性面板
        SNOWY : { caption: "下雪"},

        // Definition does not belong to uniform anddefinine
        weather : { caption:"天气", inspector: RadioGroup, options: { members: [RAIN, SNOWY] }}
    },
```

RAIN and SNOWY are in defines, but in styles, the inspector of RAIN is null, so it is not displayed. SNOWY is displayed normally. Weather is an attribute that is only used for the UI and does not belong to uniform and define. The effect is shown in Figure 6-1.

![6-1](/zh/3.2/2d/advanced-customshader-6-1.png)

(Figure 6-1)



<span id="七shaderpass"></span>

<span id="7-shaderpass"></span>


## VII. shaderPass

<span id="71-什么是shaderpass"></span>

### 7.1 What is shaderPass

The shaderPass can be understood as the rendering scheme of the Shader. Each Shader has at least one shaderPass and can have multiple shaderPasses. It divides the Shader object into multiple parts, which are respectively compatible with different hardware, rendering pipelines and runtime setting information. However, too many shaderPasses can cause a decrease in rendering efficiency and performance bottlenecks.

```glsl
Shader3D Start
{
    .....
    shaderPass:[
        {
            //Shader VS/FS Info here
        }
    ]
}
Shader3D End
```

The shaderPass mainly defines the vertex shader and the fragment shader. For example,

```glsl
Shader3D Start
{
    type:Shader3D,
    name:Sprite2DTextureShader,
    shaderType:D2_TextureSV,
    uniformMap:{
    },
    attributeMap: {
        a_posuv: Vector4,
        a_attribColor: Vector4,
        a_attribFlags: Vector4,
    },
    defines: {
        TEXTUREVS: { type: bool, default: true, private: false },
        GRAY: { type: bool, default: false, private: false }
    },
    shaderPass:[
        {
            pipeline:Forward,
            VS:textureVS,
            FS:texturePS
        }
    ]
}
Shader3D End
```

This Shader has only one shaderPass. The content of the vertex shader is textureVS, the content of the fragment shader is texturePS, and the rendering mode is forward rendering.

For specific vetex shadow (VS) and snippets (PS, the beginning and end sign shall be added: `GLSL Start`/ `GLSL End`.

```glsl
GLSL Start
    
#defineGLSL textureVS
    // VS
#endGLSL

#defineGLSL texturePS
    // PS
#endGLSL
    
GLSL End
```

Among them, #defineGLSL "name" / #endGLSL are the VS and FS fragment markers corresponding to the shaderPass.



<span id="72-顶点着色器"></span>

### 7.2 Vertex Shader 

In the VS fragment, vertex information needs to be obtained and the final vertex position needs to be calculated. The code is as follows:

```glsl
#defineGLSL textureVS

    #define SHADER_NAME Sprite2DTextureShader
    #include "Sprite2DVertex.glsl";

    void main() {
	    vertexInfo info;
	    getVertexInfo(info);

	    v_cliped = info.cliped;
	    v_texcoordAlpha = info.texcoordAlpha;
	    v_useTex = info.useTex;
	    v_color = info.color;

	    gl_Position = getPosition(info.pos);

    }

#endGLSL
```

`#define SHADER_NAME Sprite2DTextureShader` is a macro definition used to define the name of the shadow.

`#include "Sprite2DVertex.glsl"` This post is part of our special coverage Global Voices Online. LayaAir #include in Shader is like a C-language include, engine. xxx.glsl Some of the engines were built into the document and the Shader algorithms were packed.

If the built-in glsl of the engine is referenced, it can be referenced directly; if it is a custom.glsl file, it can be placed anywhere under the assets folder. Then the.shader file references the.glsl file through a relative path. Even in the same level directory, it needs to start with./, for example:

```glsl
#include "./abc.glsl";
#include "./path/to/abc.glsl";
#include "../path/abc.glsl";
```



<span id="73-片段着色器"></span>

### 7.3 Fragment Shader

In the PS fragment, the actual pixel rendering, that is, shading, needs to be completed. The code is as follows:

```glsl
#defineGLSL texturePS
    #define SHADER_NAME Sprite2DTextureShader
    #if defined(GL_FRAGMENT_PRECISION_HIGH) 
        precision highp float;
    #else
        precision mediump float;
    #endif

    #include "Sprite2DFrag.glsl";

    void main()
    {
        clip();
        vec4 color = getSpriteTextureColor();

        #ifdef GRAY
            float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114)); // Convert to Grayscale
            color.rgb = vec3(gray);
        #endif

        setglColor(color);
    }
    
#endGLSL
```

The final effect is shown in the animated GIF 7-1. By controlling whether the image is grayscale through the macro switch, it can be seen that it becomes grayscale after checking.

<img src="/zh/3.2/2d/advanced-customshader-7-1.webp" alt="7-1" style="zoom:80%;" />

(Animation 7-1)



<span id="八layaair-ide内置2d着色器"></span>

## 8. Built-in 2D Shaders in LayaAir-IDE

In LayaAir-IDE, three built-in 2D shaders can be created, as shown in Figure 8-1,

![8-1](/zh/3.3/2d/advanced-customshader-8-1.png)

(Figure 8-1)

These three shaders are templates provided for developers and can be changed based on them. But it should be noted that they are three types of shaders and are not universal:

- Texture (uv) is the 2D texture type. It can be assigned as a Sprite material (Figure 8-2). It cannot be used on BaseRenderNode2D types, such as Mesh2DRender, Line2DRender, or Trail2DRender.

![8-2](/zh/3.3/2d/advanced-customshader-8-2.png)

(figures 8-2)

- Primitive (mesh) types, which are 2D graphic types. The value of the matrinal values available for Sprite is the same as in figure 8-2. The difference with the first type is that the Primitive type cannot use the default texture map, which is that Sprite cannot give value to the texture.
- BaseRender2D is the base 2D rendering type. It can be assigned to a Sprite’s rendering component, but not as the Sprite material in Figure 8-2. It supports 2D lighting and is generally used by rendering components derived from BaseRenderNode2D (Mesh2DRender, Line2DRender, and Trail2DRender), as shown in Figure 8-3.

<img src="/zh/3.3/2d/advanced-customshader-8-3.png" alt="8-3" style="zoom:50%;" />

(Figures 8-3)



























