---
title: "An article to learn to customize Shader"
description: "This document is an advanced document for 3D use of the LayaAir engine. Before reading, you need to have general 3D basic knowledge such as 3D vertices, normals, UVs, etc. If there are nouns you do not understand, please read the relevant basic concept documents first."
slug: "3d/advanced/customshader"
---

This document is an advanced document for 3D use of the LayaAir engine. Before reading, you need to have general 3D basic knowledge such as 3D vertices, normals, UVs, etc. If there are nouns you do not understand, please read the relevant basic concept documents first.

<span id="一shader基础知识"></span>

## 1. Basic knowledge of Shader

<span id="11-shader是什么"></span>

### 1.1 What is Shader?

Shader is called shader in Chinese. Shader is essentially a program written in the GLSL shading language to run on the GPU. It is used to tell the graphics software how to calculate and output images. From every pixel to the entire screen.

> There are several coloured languages, and the LayaAir engine is based on WebGL and can only be spoken in GLSL.

Shaders are mainly divided into two categories: vertex shader Vertex Shader and fragment shader Fragment Shader (also called fragment shader).

<span id="111-顶点着色器vertex-shader"></span>

#### 1.1.1 Vertex Shader

A vertex shader is a program used to process vertex data, such as vertex coordinates, normals, colors, and texture coordinates. 

It is called on each vertex and can transform a geometry (for example: a triangle) from one position to another, for example, for vertex transformation, texture coordinate generation, texture coordinate transformation, etc. 

Since 3D graphics are composed of triangular patches, the vertex Shader must calculate the vertices on each triangular patch and prepare for the final pixel rendering.

<span id="112-片段着色器fragment-shader"></span>

#### 1.1.2 Fragment Shader Fragment Shader

Fragment shaders are used to calculate and fill the color of each pixel, so they are also called pixel shaders. It can be used for interpolation operations, texture access, texture application, fog, color calculation, etc.

For each sample of pixels covered by a primitive, a "fragment" is generated. Each fragment has a "window space" position along with some other values, and it contains the per-vertex output values ​​from all interpolations of the previous "vertex processing" stage. The output of the fragment shader is a depth value, possibly a stencil value (unmodified by the fragment shader), and zero or more color values ​​that may be written to a buffer in the current framebuffer. The fragment shader takes a single fragment as input and produces a single fragment as output.

<span id="12-layaair引擎的shader"></span>

### 1.2 Shader of LayaAir engine

<span id="121-结构与组成"></span>

#### 1.2.1 Structure and composition

The Shader in the LayaAir engine mainly revolves around the .shader file as the core. In the core of the engine, the .shader file is the result of the Shader3D class object abstracted into a textual representation. When selecting different Shader effects, different .shader files will be generated. These. The shader file becomes the core factor for different model materials.

How to create .shader file?

There are 12 internal Shader options in the project resource window column - > Select to create - > Select Shader (as shown in Figure 1-1).

<img src="/zh/3.0/3d/advanced-customshader-1-1.png" alt="1-1" style="zoom:50%;" />

(Figures 1-1)

<span id="122-应用范围"></span>

#### 1.2.2 Application scope

The application of Shader in the LayaAir engine is mainly reflected in the expression of material effects on different objects. By selecting different Shaders, the material of the object changes accordingly to form different effects.

The default Shaders built into the LayaAir engine are: BlinnPhong (Blinn Fong), Unlit (unlit), PBR (physically based rendering), Particle (particle), PostProcess (post-processing).
<span id="2如何自定义shader"></span>

## 2. How to customize Shader
<span id="21-mesh中常见的属性"></span>

### 2.1 Common attributes in Mesh
> The term polygon is drawn from Greek and consists of poly (many) and gnow (gnow) and, by definition, polygon means a closed plane image with a line segment as a boundary

We can find the most basic common 3D objects in different 3D software or game engines: spheres, cylinders, capsules, and blocks. These basic 3D objects are composed of several polygons. The shapes of these 3D objects are different. But their properties are similar. They all have attributes such as vertices, normals, UV coordinates, and vertex colors, which are all stored in a data structure defined as Mesh. We can access all of these properties independently in a Shader and save them in some common data structure, such as Vector, which is great because we can modify their values ​​to produce exciting effects.

Figure 2-1 below shows the three visualization forms of vertices, polygons, and edges.

![2-1](/zh/3.0/3d/advanced-customshader-2-1.png)

(Figure 2-1)

Next, we will introduce the common attributes in the Mesh data structure separately:

- Top 

What is the apex? A vertex is the point where two sides of a triangle intersect, so each triangle is composed of three vertices, so a most basic triangle fragment has three vertices,

Figure 2-2 below shows the transformation of the object object and the visual form of the object's vertex coordinates.

![2-2](/zh/3.0/3d/advanced-customshader-2-2.png)

(Figures 2-2)

- Line

Suppose we have a blank piece of paper and we ask a friend to draw on the front of the paper. If both sides are equal, how do we determine which one is the front side of the blank page? This is why normals exist. Normals correspond to vertical vectors on a polygonal surface and are used to determine the direction or direction of a face or vertex.

In 3D software, we can choose to visualize the normals of vertices, which allows us to see the position of the vertices in space.

Figure 2-3 below shows the result of normal visualization of the object.

![2-3](/zh/3.0/3d/advanced-customshader-2-3.png)

(Figures 2-3)

- UV coordinates

Texture coordinates, also called UV coordinates, map the width and height of the texture; the process of locating vertices on UV coordinates is called "UV mapping". It is a process of creating, editing, and organizing UVs that appear as flat, two-dimensional representations of object meshes. In our shader, we can access this property to position the texture on the 3D model or save information in it. Figure 2-4 shows the morphological relationship of Mesh and UV coordinates.

![2-4](/zh/3.0/3d/advanced-customshader-2-4.png)

(Figures 2-4)

The area of ​​UV coordinates is equal to the range from 0.0f to 1.0f, where 0.0f represents the starting point and 1.0 represents the end point. Figure 2-5 below shows the visual expression of UV coordinates.

![2-5](/zh/3.0/3d/advanced-customshader-2-5.png)

(Figures 2-5)

- VertexColor

When we export objects from a 3D software, the software assigns a color to the object to be affected, either by lighting or copying another color. This color is called the vertex color and corresponds to white by default, with the value "1.0" in the RGBA channel.

<span id="22-规则说明"></span>

### 2.2 Rule Description

`Shader3D Start/End` Shader Header/end

Used to declare rendering pass, rendering status, material parameters and other parameters

```typescript
Shader3D Start
{
	//Enter here Shader render pass, render state, marial parameters, etc.
}
Shader3D End
```

` name ` Shader name

Used to explain the name of the Shader and distinguish the functions and effects of different Shaders.

```typescript
Shader3D Start
{
	//Here Shader Name is Shader's name, not.shader's name, actually the name of the Shader3D object
	name: ShaderName 
}
Shader3D End
```

`type` Shader type

Currently, LayaAir only supports the Shader3D type. We are considering supporting advanced Shader types such as Compute Shader in the future.

```typescript
Shader3D Start
{
	type:Shader3D
}
Shader3D End
```

## 3.uniformMap

Uniforms are a way to send data from an application in the CPU to a shader in the GPU, but uniforms and vertex attributes are a little different. First of all, uniform is global. Global means that the uniform variable must be unique within each shader program object, and it can be accessed by any shader at any stage of the shader program. Second, no matter what you set the uniform values ​​to, uniforms will keep their data until they are reset or updated.

UniformMap is a data structure that stores a bunch of Uniform variables. Through combination, developers can more intuitively understand the Uniform variables used in Shader.

<span id="31-uniform常见变量类型"></span>

#### 3.1 Uniform common variable types

Common types of Uniform variables: Texture2D, Color, Vector2, Vector3, Vector4, Bool, Float, Matrix4x4, TextureCube

`Texture2D` Picture type for 2D texture sampling, image local support format: JPG, PNG

`Color` Colour type, with a vector value of four float types, in RGB variable of 0-1 range

`Vector2` Vector 2 type, mostly for coordinates of 2D, often for UV coordinates and screen coordinates

`Vector3` Vector 3 type, the most commonly used 3D coordinates indicates that three fractions xyz express the exact position in 3D space

`Vector4` Vector 4 type, mostly used for the equivalency of coordinates in 3D space

`Bool` Boolean type

`Float` Float type

`Matrix4x4` 4x4 times matrix

`TextureCube` Picture type for 3D texture sampling, image local support format: PNG, JPG, HDR

```typescript
Shader3D Start
{
	//Links the reference to section 2.2 above
	type: Shader3D
	name: ExampleShader
	uniformMap : {
		u_Color : {type: Color, default:[1,1,1,1]},
		u_MainTex : {type: Texture2D, default: "white"},
		u_SampleTexcoord : {type: Vector2, default:[1,1]},
		u_LightDir : {type: Vector3, default:[1,1,1]},
		u_vecPos : {type:Vector4, default:[1,1,1,1]},
		u_isWebGL2 : {type: Bool, default: true},
		u_spend : {type:Float, default:1.0},
		u_SkyMap : {type:TextureCube, default: "black"}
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

#### 3.2 Common built-in uniforms in engines

> Note: The following list of Uniform variables is only the Uniform variable commonly used for engines, the remaining Uniform variable is not described in detail in this paper as a high-level use, and interested developer can find the corresponding Uniform variable in the engine ' s xx.glsl file, which describes only some of the high-frequency Uniform variables used in the commonly used Shader.

| Variable Name                                                       | Description        | Affiliated GLSL files (high-level operations are not recommended for direct use) |
| :----------------------------------------------------------- | :---------- | ------------------------------------ |
| u_WorldMat                                                   | World    | Sprite3DCommon.glsl                  |
| u_ProjectionParams(near,   far,  invert,  1 / far)           | Projection Parameters    | Camera.glsl                          |
| u_Viewport(x,   y,   width,   height)                        | Watch mouth        | Camera.glsl                          |
| u_CameraDirection                                            | Camera orientation    | Camera.glsl                          |
| u_CameraUp                                                   | Heads up on the camera.  | Camera.glsl                          |
| u_CameraPos                                                  | Camera Position    | Camera.glsl                          |
| u_ZBufferParams：<br />1.0 - far / near,   far / near,   (near - far) / (near * far),   1 / near | Zbuffer parameters | Camera.glsl                          |
| u_CameraDepthTexture                                         | Depth    | Camera.glsl                          |
| u_Time                                                       | Time        | Scene.glsl                           |
| u_FogParams (Start, range, Density, default)                     | Fog Effect Parameters    | Scene.glsl                           |
| u_FogColor                                                   | Mist Colours    | Scene.glsl                           |

<span id="4子着色器subshader"></span>

## 4. Child colorer SubShader

<span id="41-什么是subshader"></span>

### 4.1 What is SubShader

SubShader sub-shader can be understood as Shader's rendering scheme. Each Shader has at least one SubShader, and there can be multiple SubShaders. Sub-shaders divide the Shader object into multiple parts, which are compatible with different hardware, rendering pipelines and run setting information.

Contained in a subShader:

- Information about hardware, pipes and running hours settings for this subshader.
- One or more pass.

<span id="42-什么是pass"></span>

### 4.2 What is Pass

Pass is the basic element of the Shader object. A series of Passes are defined in SubShader, which includes setting the quality of the GPU state and the Shader program running on the GPU.

However, the presence of too many Passes in a SubShader will cause a decrease in rendering efficiency and create a performance bottleneck.

```typescript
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

<span id="5shader文件结构详述"></span>

## 5.Shader file structure details

### 5.1 Instancing

<span id="511-什么是instancing"></span>

#### 5.1.1 What is Instancing

When rendering, if there is a type of object with the same vertex data, but the world space position is different, such an object is suitable for Instancing rendering. Imagine a scene full of grass: each blade of grass is a small model containing several triangles. You may need to draw many grass roots, and ultimately you may need to render thousands or tens of thousands of grass roots per frame. Because each blade of grass is only composed of a few triangles, rendering is almost instantaneous, but thousands of rendering function calls will greatly affect performance.

If you start Instancing, send this data to GPU once and then call a drawing function to enable OpenGL to use it to map multiple objects, which is very convenient. Instancing allows us to use a DrawCall to map multiple objects, saving the CPU->GPU communication at each drawing.

<span id="512-enableinstancing开关"></span>

#### 5.1.2 enableInstancing switch

`enableInstancing`: Whether to enable Instancing.

When enableInstancing is true, the Shader enables the Instancing function. When enableInstancing is false, the Shader does not enable the Instancing function.

```typescript
Shader3D Start
{
	....
    enableInstancing:true,
    ....
	....
}
Shader3D End
```



### 5.2 ReflectionProbe

<span id="521-什么是reflectionprobe"></span>

#### 5.2.1 What is ReflectionProbe

Reflection probes can capture the surrounding environment from all directions and then store the captured content as a CubeMap (cube map), which can be used by objects with reflective materials. Multiple reflection probes can be used in a scene, and the probes sample the visual environment at key points in the scene. When a reflective object is close to the probe, the reflections sampled by the probe can be used in the object's reflection map. Additionally, when several probes are located near each other, the engine can interpolate between them, allowing for gradual changes in reflection. Therefore, using reflection probes can produce very realistic reflections while keeping the processing overhead to an acceptable level.

<span id="522-反射探针的工作原理"></span>

#### 5.2.2 Working principle of reflection probe

The capture environment of the probe can be represented by a CubeMap. The CubeMap is conceptually very similar to a box with six-sided images of a cube drawn on the internal surface. The Shader must be able to sample the CubeMap's image. Each point on the object's surface "sees" a small area of ​​the cubemap in the direction the surface is facing (that is, the direction of the surface normal vector). Here the shader uses the color of the cube map to calculate what color the object's surface should be. Figure 5-1 below shows the comparison results between CubeMap and skybox.

![5-1](/zh/3.0/3d/advanced-customshader-5-1.png)

(Figure 5-1)

<span id="523-supportreflectionprobe开关"></span>

#### 5.2.3 supportReflectionProbe switch

`supportReflectionProbe`: ReflectionProbe switch.

Enable the switch to True when the probe exists in the scene, and enable the switch to False when the probe does not exist in the scene.

```typescript
Shader3D Start
{
	....
	....
    supportReflectionProbe:false,
    ....
	....
}
Shader3D End
```

### 5.3 attributeMap

`attribute` The variable value is read-only, usually not required, the engine has a set of arributeMap, meets the common mesh top type, and a special variable is required only if special mesh data are needed.

The vertex data in LayaAir3D is elf-by-elf. Here we only introduce the vertex data related to commonly used model sprites. (That is, it does not include trailing sprites and particle sprites)

> The table lists all current top-point data that have engine input and the corresponding top-point channel.

| Description                       | Channel                               |
| :------------------------- | :--------------------------------- |
| Position of the vertex under the model space     | VertexMesh.MESH_POSITION0          |
| Law of the vertex under model space | VertexMesh.MESH_NORMAL0            |
| Cut of model space                     | VertexMesh.MESH_TANGENT0           |
| First uv coordinates               | VertexMesh.MESH_TEXTURECOORDINATE0 |
| Second uv coordinates               | VertexMesh.MESH_TEXTURECOORDINATE1 |
| Bone weight.                   | VertexMesh.MESH_BLENDWEIGHT0       |
| Bones index                   | VertexMesh.MESH_BLENDINDICES0      |
| World                   | VertexMesh.MESH_WORLDMATRIX_ROW0   |
| Top Color                     | VertexMesh.MESH_COLOR0             |
| User-defined preset           | VertexMesh.MESH_CUSTOME0           |



### 5.4 defines

<span id="541-基本用法"></span>

#### 5.4.1 Basic usage

Use macro switches to control the Shader instructions that generate different branch conditions in the vertex shader and fragment shader. The basic composition of the macro switch in defines is:

defineName: The name of the macro switch.

type: Generally bool, true or false triggers two different branches.

private: When the private value is false, in the material property setting panel, the macro switch will be displayed as a check switch in the Shader window, allowing developers to control the opening and closing of macros in the panel as needed; when the private value is true, The check switch is not displayed.

(Figure 5-2 below shows the display of the check switch in the Shader window, and Figure 5-3 shows the specific use of defines in the Shader file)

![5-2](/zh/3.0/3d/advanced-customshader-5-2.png)

(Chart 5-2)

![5-3](/zh/3.0/3d/advanced-customshader-5-3.jpg)

(Figures 5-3)

<span id="542-与uniformmap联动"></span>

#### 5.4.2 Linkage with uniformMap

The macro switches in defines can be set in conjunction with the global properties in uniformMap, for example, the following sample code:

```glsl
	uniformMap:{
        //Modify u_AlbedoTexture1 simultaneously decine A
        u_AlbedoTexture1: { type: Texture2D, define: A },
        //Modify u_AlbedoTexture2 simultaneously decine A and B
        u_AlbedoTexture2: { type: Texture2D, define: [A,B] }
    },
        
	defines: {
        A : { type: Bool },
        B : { type: Bool },
        C : { type: Bool }
    },
```

In the material property setting panel, adding texture to u_AlbedoTexture1 will cause A to be checked; adding texture to u_AlbedoTexture2 will cause A and B to be checked, and the effect is as shown in the animation 5-4.

![5-4](/zh/3.0/3d/advanced-customshader-5-4.webp)

(Animation 5-4)

### 5.5 styles

It used to be that in uniformMap or define, you could directly adjust the display details of uniform or define on the UI. Now you can move these details to the styles section to make uniformMap and define more concise.

<span id="551-对于uniformmap"></span>

#### 5.5.1 For uniformMap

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

<span id="552-对于defines"></span>

#### 5.5.2 For defines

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

RAIN and SNOWY are in defines, but the inspector of RAIN in styles is null, so they are not displayed. SNOWY is displayed normally. Weather is an attribute that is only used in the UI and does not belong to uniform and define. The effect is shown in Figure 5-5.

![5-5](/zh/3.0/3d/advanced-customshader-5-5.png)

(Figures 5-5)

<span id="6glsl语法简述"></span>

## 6. Brief description of GLSL syntax

The variable types of GLSL partially overlap with uniformMap. The Shader file of the LayaAir engine is encapsulated based on the GLSL language, with the purpose of improving the ease of use of developers writing shaders. GLSL is a shader language based on the graphics API of the GL series. It includes some common variable types and operations on vectors and matrices, making the rendering pipeline programmable.

<span id="61-常见的变量类型"></span>

<span id="61-common-variable-types"></span>


### 6.1 **Common variable type**

| Variable type             | illustrate                         | LayaAir                          |
| :------------------- | :--------------------------- | :----------------------------------------------- |
| bool                 | Boolean scalar data type           | false                                            |
| float/vec2/vec3/vec4 | Contains 1,2,3,4 floating point | 0/[0, 0]/[0, 0, 0]/[0, 0, 0, 0]                  |
| sampler2D            | For 2D texture                 | “white”                                          |
| samplerCube          | Express Cube               |                                                   |
| mat4                 | matrix for 4x4              |                                                  |

<span id="62-常见的向量类型"></span>

<span id="62-common-vector-types"></span>


### **6.2 Common vector type**

Vectors can be constructed in the following three forms:

```glsl
vec2 v1 = vec2(1.0, 0.0);
vec3 v2 = vec3(1.0); // v2 = [1.0, 1.0, 1.0]
vec4 v3 = vec4(1.0, 0.0, vec2Value); //v3 = [1.0, 1.0, vec2Value.x, vec2Value.y]
```

Vectors can be accessed through x, y, z, w and r, g, b, a. glsl supports simultaneous access to multiple subscripts eg: vec.xyz

<span id="63-常见的矩阵类型"></span>

<span id="63-common-matrix-types"></span>


### **6.3 Common type of matrix**

```glsl
mat4 marixt4x4 = mat4(1.0); // marixt4x4 = { 1.0, 0.0, 0.0, 0.0, 
                            //                0.0, 1.0, 0.0, 0.0 
                            //                0.0, 0.0, 1.0, 0.0                    
                            //                0.0, 0.0, 0.0, 1.0 }
 mat2 matrix2x2 = mat2(coll1, col2);     
 mat3 matrix3x3 = mat3(0.0, 0.0, 0.0,   // 第一列
                      0.0, 0.0, 0.0,   // 第二列
                      0.0, 0.0, 0.0);  // Third column
```

### **6.4 varying**

`varying` The variable is exported by vetex shadow and transmitted to the fagment shadow. The variable value is not consistent with the vetex shadow output, but is performed by the pipe, which may lead to a situation where the line of the top output has not been normalized. This time, it needs to be manually re-corporated, for example:

```glsl
// Normalize the legal line
vec3 normal = normalize(v_normal);
```



## 7.ShaderPass

Earlier we briefly introduced the function of Pass in SubShader. In this section we will combine the detailed Shader content to show the specific functions of ShaderPass.

```typescript
Shader3D Start
{
	type:Shader3D
	name:exmpleShader
    enableInstancing:true,
    supportReflectionProbe:false,
	uniformMap: {
		u_MVPMatrix : {type: Matrix4x4},
		u_OutLineWidth : {type: Float, default:0.0}
	}
	shaderPass:[
		{
			pipeline:Forward,
			VS:OutLineVS,
			FS:OutLineFS
		}
		{
			pipeline:Forward,
			VS:OutLine1VS,
			FS:OutLine1FS
		}
	]
}
Shader3D End
```

Shader3D Block sets the type and name of the Shader as well as the support for instancing and probes. It declares the uniform variables required in the shader. The shaderpass defines the rendering method as forward rendering and relative to glsl's vs and fs. GLSL Block content.

## 8.GLSL Block

The content of this part is mainly to define the content of glsl statements in vs and fs in different rendering fragments in the above ShaderPass.

Start and end flags: GLSL Start / GLSL End

Pass corresponding VS and FS fragment tags: #defineGLSL "name" / #endGLSL 

Among them, the contents contained in #defineGLSL and #endGLSL are glsl statements relative to the shader function.

```glsl
GLSL  Start
#defineGLSL  OutlineVS
    void main()
    {
        vec4 position = vec4(a_Position.xyz + a_Normal * u_OutlineWidth, 1.0);
        gl_Position = u_MvpMatrix * position;
    }
#endGLSL 

#defineGLSL  OutlineFS
	varying vec3 v_Normal; 
    varying vec2 v_Texcoord0; 
    void main() 
    { 
        gl_Position = u_MvpMatrix * a_Position; 
        mat3 worldMat=mat3(u_WorldMat); 
        v_Normal=worldMat*a_Normal; 
        v_Texcoord0 = a_Texcoord0; 
        gl_Position=remapPositionZ(gl_Position); 
    }
#endGLSL 
GLSL  End
```

<span id="9开始编写一个layaair-shader"></span>

## 9. Start writing a LayaAir Shader

<span id="91-创建一个shader"></span>

### 9.1 Create a Shader

In LayaAir IDE interface, find the project resource window -> Right Key Opens the menu interface -> Select Create Options -> Select Shader Options (see Figure 9-1 below). You can create a.shader file of the " No Light " type, then open with an editor to create a custom Shader.

<img src="/zh/3.0/3d/advanced-customshader-1-1.png" alt="1-1" style="zoom:50%;" />

(Figure 9-1)

> When learning from this section, developer focuses on the functions performed by the FS and VS segments, the specific principles are explained in sections 10 and 11.

<span id="92-编写一个shader"></span>

### 9.2 Write a Shader

<span id="921-基本属性信息"></span>

#### 9.2.1 Basic attribute information

The Shader file just created, the Shader created by default contains some common functions that may be encountered in actual development:

`Shader3D Start` Shader file starts.

`Shader3D End` End of Shader file.

> Shader3D Start/End contains some information about Shader, not about the glsl statement.

Figure 9-2 below shows the basic information contained in a basic Shader3D Start/Shader3D End structure:

![9-2](/zh/3.0/3d/advanced-customshader-9-2.png)

(Figures 9-2)

`type`: Set type to Shader3D.

`name`: Set the Shader name to New Shader (formerly Unlit Shader).

`enableInstancing`: Whether to enable Instancing.

`supportReflectionProbe`: Whether to enable lighting probe support.

`UniformMap`: Four Uniform variables were created, and figure 9-3 below shows the results shown on the IDE panel after the binding of the matrinal and Shader. When the binding of the matricial and Shader is done, the variables in the UniformMap become a panel interface on the IDE material editor and the uniform values can be modified on the panel interface.

![9-3](/zh/3.0/3d/advanced-customshader-9-3.png)

(Figures 9-3)

`shaderPass`: Shader currently has only one pass, vs unlitVS, fs unlitPS, rendering mode forward.



<span id="922-fs片段与vs片段"></span>

#### 9.2.2 FS fragment and VS fragment

`GLSL  Start  /  GLSL End`: Start and end of each Pass vs. FS pair, # defineGLSL Defines the glsl segment of VS or FS.

<span id="fs片段"></span>

##### FS fragment

Delete the contents in the original UnlitShader.shader and FS fragment main().

Here are a few simple effects:

(1) Fill the object with a solid color and set gl_FragColor to a vec4 variable with a transparent channel. The actual result is as shown in Figure 9-4 below.

![9-4](/zh/3.0/3d/advanced-customshader-9-4.png)

(Figures 9-4)

(2) Fill the object with the color of the texture, and set gl_FragColor to the color value of the sampled texture. The specific effect is shown in Figure 9-5 below. The upper left corner of the figure is a schematic diagram of the original texture.

![9-5](/zh/3.0/3d/advanced-customshader-9-5.png)

(Figures 9-5)

(3) Fill the color of the object with the color of the uniform variable, and adjust the color in the IDE. The specific effect is shown in Figure 9-6 below.

![9-6](/zh/3.0/3d/advanced-customshader-9-6.png)

(Figures 9-6)

(4) Use TilingOffset to offset the UV texture sampling. The specific effect is shown in Figure 9-7 below.

![9-7](/zh/3.0/3d/advanced-customshader-9-7.png)

(Figures 9-7)

> Note: The v_Texcoord0 at this time was converted in VS by scaling inverse, not in FS, and this is not shown here, and is explained in detail in the VS.

When offsetting the UV texture sampling, you need to use a power-of-two texture map to display the effect shown in Figure 9-7. If it is a non-power-of-two image, you need to set it as shown in Figure 9-8. After scaling the image to power-of-two, click Apply.

![9-8](/zh/3.0/3d/advanced-customshader-9-8.png)

(Figures 9-8)

<span id="vs片段"></span>

##### VS fragment

The sample code is as follows:

```glsl
#defineGLSL unlitVS

    #define SHADER_NAME UnlitShader

    #include "Math.glsl";
    #include "Scene.glsl";
    #include "SceneFogInput.glsl";
    #include "Camera.glsl";
    #include "Sprite3DVertex.glsl";
    #include "VertexCommon.glsl";

    #ifdef UV
    varying vec2 v_Texcoord0;
    #endif // UV

    #ifdef COLOR
    varying vec4 v_VertexColor;
    #endif // COLOR

    void main()
    {
        Vertex vertex;
        getVertexParams(vertex);

    #ifdef UV
        v_Texcoord0 = transformUV(vertex.texCoord0, u_TilingOffset);
    #endif // UV

    #ifdef COLOR
        v_VertexColor = vertex.vertexColor;
    #endif // COLOR

        mat4 worldMat = getWorldMatrix();
        vec4 pos = (worldMat * vec4(vertex.positionOS, 1.0));
        vec3 positionWS = pos.xyz / pos.w;
        gl_Position = getPositionCS(positionWS);
        gl_Position = remapPositionZ(gl_Position);

    }
#endGLSL
```

#include in LayaAir Shader is similar to include in C language. xxx.glsl has built-in shader algorithms that have been packaged by the engine. The above code shows the usage of some of these algorithms.

In graphics, there are often some usages surrounding transformations: such as world matrix, projection matrix, clipping space, UV transformation, etc. There are some such usages in LayaAir's .glsl header file, as follows:

- getWorldMatrix() returns to a matrix() of the mat4 type of world, model space coordinates* world matrix = world space coordinates.Sprite3DVertex.glsl
- getVertexParams() Returns a Vertex structure containing original data from Mesh: top point coordinates, lines, UV (UV macro), cut wires (NEEDTBN macro), by-lines (NEEDDBN macro), top colours (COLOR macros).VertexCommon.glsl
- transformUV.00]() Returns a new UV coordinates for vec2, scaling and deflection in accordance with the second parameter of the function, the actual algorithm being: newUV = (oldUV.x. x + tilloffset.z, oldUV.y y + tilloffset.w) Xy Xy Xy Xy for tilleffset, zw & xy offset value for Xy.Sprite3DCommon.glsl
- Structures PixelParams define a number of tops under world space: tops, lines, UV (UV macro), cuts (NEEDTBN macro), and by-lines (NEEDTBN macro). Structures PixelParams just define the tops of these worlds, without initialization,initPixelParams () return to the pre-modified PixelPaams variable.BlinnPhongVertex.glsl
- getPositionCS() Entering world coordinates returns the coordinates of the cropspace.Camera.glsl
- remapPositionZ() Remap coordinates Z of the cropping space.Camera.glsl



<span id="923-shader引用glsl文件"></span>

#### 9.2.3 Shader references glsl file

In the .shader file of LayaAir IDE, if the glsl built into the engine is referenced (usually registered in ShaderInit3D.ts through the addInclude method of Shader3D.ts), then it can be referenced directly. For example:

```glsl
#include "Color.glsl";
```

If it is a custom .glsl file, it can be placed anywhere under the assets folder. Then the .shader file refers to the .glsl file through a relative path. Even if it is a directory of the same level, it must start with ./, for example:

```glsl
#include "./abc.glsl";
#include "./path/to/abc.glsl";
#include "../path/abc.glsl";
```



<span id="10顶点着色器片段"></span>

## 10. Vertex shader fragment

The main function of the vertex shader is to transform the input vertices, transform them from model space to clipping space, and output them to the fragment shader. Figure 10-1 shows the simple input and output of a vertex shader.

<img src="/zh/3.0/3d/advanced-customshader-10-1.png" alt="10-1" style="zoom: 80%;" />

(Figure 10-1)

Readers do not need to understand the running details of WebGL in depth. They only need to focus on the content of GLSL statements to easily complete the creation of Shader content. The previous chapters briefly describe some of the contents of GLSL. Figure 10-2 below shows the vertex shader in Illustration of the run stages in the graphics rendering pipeline.

<img src="/zh/3.0/3d/advanced-customshader-10-2.png" alt="10-2" style="zoom: 50%;" />

(Figure 10-2)

At the stage shown in the figure above, the vertices in the model go through a series of transformations in Figure 10-3.

![10-3](/zh/3.0/3d/advanced-customshader-10-3.png)

(Figures 10-3)

- Local Space local coordinates, also known as model coordinates. Understandably the coordinates relative to father node.
- World Space world coordinates. World coordinates is a large spatial area, relative to the world's originals. It is derived by multiplying the world's matrix with model coordinates.
- View Space Observation Coordinates. It is understood that the conversion value is relative to the camera origin to the coordinates of the camera space. This is obtained by multiplying the world coorders with the observation matrix.
- Clip Space cropes coordinates. This is to process observation coordinates to the range of -1.0 ~ 1.0, which is the standard equipment coordinates that we provide in WebGL, and eventually removes coordinates that exceed -1 ~1. This is done by observing coordinates combined with matrix projectors.
- The process is to convert the coordinates of the -1.0 ～ 1.0 range to the coordinates defined in gl.viewport. The last coordinates are sent to the raster and converted into segments.



<span id="11片段着色器片段"></span>

## 11. Fragment Shader Fragment

The main function of the fragment shader is to calculate the color of each pixel fragment, obtain the color difference from the vertex shader, and sample the color data from the texture. Figure 11-1 shows the shading results of the model sampled texture.

![11-1](/zh/3.0/3d/advanced-customshader-11-1.png)

(Figure 11-1)



<span id="12glsl数据传递"></span>

## 12.GLSL data transfer

<span id="121-应用处理阶段"></span>

### 12.1 Application processing stage

In the application processing stage, the model is integrated into basic fragments (triangles), and different attribute coordinate information is obtained from the model. The red framed part in Figure 12-1 is the application processing stage.

<img src="/zh/3.0/3d/advanced-customshader-12-1.png" alt="12-1" style="zoom:50%;" />

(Figure 12-1)



<span id="122-顶点着色器阶段"></span>

### 12.2 Vertex Shader Stage

Some values ​​after calculation in the application phase are passed to the vertex shader as uniforms to participate in the calculation, and then passed to the rasterization and subsequent fragment shader parts in the form of varing types. The red framed part in Figure 12-2 is the vertex shader. stage. 

<img src="/zh/3.0/3d/advanced-customshader-12-2.png" alt="12-2" style="zoom:50%;" />

(Figure 12-2)




<span id="123-片段着色器片段"></span>

### 12.3 Fragment Shader Fragments

The varing type result after color interpolation is completed in the rasterization stage is passed to the fragment shader. The fragment shader processes the color value and outputs the result to the corresponding buffer (divided into a color buffer and a depth buffer). This step is the red box selection in Figure 12-3.

<img src="/zh/3.0/3d/advanced-customshader-12-3.png" alt="12-3" style="zoom:50%;" />

(Figures 12-3)



<span id="13-材质的渲染模式与shader的渲染模式"></span>

## 13. Material rendering mode and Shader rendering mode

Different materials in LayaAir have different rendering modes, and the rendering results in different modes are different. Common rendering modes are shown in the red box in Figure 13-1 below:

<img src="/zh/3.0/3d/advanced-customshader-13-1.png" alt="13-1" style="zoom: 80%;" />

(Figure 13-1)

> The relevant information is available for reference ["Material Edit Module"](/ide/materialeditor/).

- OPAQUE (untransparent)

  There is no transparency effect. Even if there is translucency in the texture, the model will not be translucent. The Alpha value does not affect the final rendering effect and is always 1.

- CUTOUT (infinity)

   ![13-2](/zh/3.0/3d/advanced-customshader-13-2.png)

  (Figure 13-2)

  Transparent cropping can be performed based on the Alpha value sampled from the texture containing Alpha information. You can also crop based on the comparison of the AlphaTest value in Figure 13-2 with the Alpha value sampled in the texture. This will cause holes in the cropped result. Parts and normal parts will produce severe aliasing, but the efficiency is high. If the aliasing effect is serious, it is recommended to sample the TRANSPARENT mode, and the transparent result will be more linear.

- TRANSPARENT (semi-transparent)

  Translucent rendering is performed based on the Alpha value in the texture or rendering is given a fixed Alpha value.

- ADDTIVE (colour mix)

   It is mainly used for some materials that are transparent and have high color brightness. It will perform additive color mixing according to the brightness of the texture pixels. The texture colors of the front and back of the model and the texture colors of overlapping models will superimpose on each other to form a highlight translucent effect.

   ![13-3](/zh/3.0/3d/advanced-customshader-13-3.png)

  (Figures 13-3)

- ALPHABLENDED (transparent mix)

  This means that the object is semi-transparent, but ultimately the colored bend mode of pixels is different, AlphaBlended mixes up to SrcAlpha * SrcColor + （1 - SRCAlpha）* DstColor, usually from the texture alpha value.
  
  ![13-4](/zh/3.0/3d/advanced-customshader-13-4.png)
  
  (Figures 13-4)

The RenderMode of the Shader inside the engine will be compared with the RenderMode of the material. Generally, the RenderMode of the material is the main one.
