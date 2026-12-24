---
title: "ShaderBlueprint"
slug: "ide/shaderblueprint/shaderblueprint"
---

<span id="1蓝图概述"></span>

## 1. Blueprint Overview

<span id="11-创建蓝图"></span>

###  1.1 Create a blueprint

Right-click the Create menu in the Assert window and select Shader BluePrint to create a blueprint file.

> The Shader file corresponding to the blueprint file was not created when the blueprint file was not opened; the Shader file will be created only when the blueprint file is opened and the blueprint will be matched to the Shader map

 ![image-20221109201659272](/zh/3.0/ide/shaderblueprint-image-20221109201659272.png)

Figure 1-1

<span id="12-蓝图界面预览"></span>

### 1.2 Blueprint interface preview

![image-20221109202804652](/zh/3.0/ide/shaderblueprint-image-20221109202804652.png)

Figure 1-2

1. Blueprint FileInspector Window
2. Blueprint Params Window
3. Blueprint File Pass Window
4. Blueprint Preview Window

<span id="2与shader的异同"></span>

## 2. Similarities and differences with Shader

<span id="21-固定的三种基础材质类型"></span>

### 2.1 Three fixed basic material types

#### 2.1.1 PBR

Common Shader properties:

- NormalWS

The world normal calculates the lighting results of each vertex in world coordinates.

- alphaTest

After the AlphaTest switch is enabled, Shader uses the value of alphatest to determine whether to discard the pixel.

- AlbedoColor

Surface color (excluding lighting)

- Metallica

Metallicity, a value that describes the metallic properties of an object, actually controls the extent to which a surface is like "metal". For a pure surface, the value of metallicity may be 0 or 1. Most objects in reality are actually somewhere between this. between intervals

- Smoothness

Smoothness describes the smoothness of an object. It can usually be determined based on the blur or clarity of reflection or the breadth or density of specular reflection highlights.

- Occlusion

Ambient Occlusion Parameters, Ambient Occlusion is an effect that approximates the attenuation of light due to occlusion, a subtle representation that makes corners, crevices darker to create a more natural, realistic look

- Emission

Self-illuminating color

- Anisotropy

Anisotropic parameters, increase the number of samples to supplement the details displayed on the model

- Alpha

Transparency, if TRANSPARENT rendering mode is selected, different transparency levels will be selected based on the Alpha value.

Figure 2-1 shows the fragment shader content where the PBR material type is a Shader Blueprint.

 ![image-20221109114315663](/zh/3.0/ide/shaderblueprint-pbrfs.png)

Figure 2-1

#### 2.1.2 UnLit

NormalWS

The world normal calculates the lighting results of each vertex in world coordinates.

AlphaTest

After the AlphaTest switch is enabled, Shader uses the value of alphatest to determine whether to discard the pixel.

Color

base color

Alpha

Transparency, if TRANSPARENT rendering mode is selected, different transparency levels will be selected based on the Alpha value.

Figure 2-2 shows the fragment shader content where the UnLit material type is a Shader Blueprint.

 ![image-20221109144301512](/zh/3.0/ide/shaderblueprint-unlit.png)

Figure 2-2

#### 2.1.3 Blinnphong

NormalWS

The world normal calculates the lighting results of each vertex in world coordinates.

AlphaTest

After the AlphaTest switch is enabled, Shader uses the value of alphatest to determine whether to discard the pixel.

DiffuseColor

Diffuse color (the color of places where no light is produced)

SpecularColor

Specular color (the color of where the light is generated)

Shininess

surface smoothness

Gloss

Surface roughness

Aplha

Transparency, if TRANSPARENT rendering mode is selected, different transparency levels will be selected based on the Alpha value.

Figure 2-3 shows the fragment shader content where the Blinnphong material type is a Shader Blueprint.

 ![image-20221109144324042](/zh/3.0/ide/shaderblueprint-blinphong.png)

Figure 2-3

<span id="22-材质混合方式"></span>

### 2.2 Material mixing method

- OPAQUE (untransparent)

  final color = source color. This means that the material will be drawn in front of the background.

- CUTOUT (infinity)

  If the Aplha value > AlphaTestValue is sampled in texture map, the final colour is the source colour, otherwise waste pixels.

- TRANSPARENT (semi-transparent)

  Final color = source color opacity + destination color (1 - opacity).

- ADDTIVE (colour mix)

  Final color = source color + target color

- ALPHABLENDED (transparent mix)

  This means that objects are translucent mode, but ultimately the colored bend mode of pixels is different, AlphaBlend is mixed with SrcAlpha * SrcColor + （1 - SRCAlpha）* DstColor, usually from the texture alpha value.

<span id="23-shadername-待定项"></span>

### 2.3 ShaderName //Pending items

ShaderName is entered in the ShaderName text box.

### 2.4 ShadowCaster

Shadow calculation switch. When this switch is turned on,

### 2.5 DepthNormal

DepthNormal switch, when this switch is turned on, DepthNormal Pass will be added to calculate the normal information of the scene (this function may be used in some post-processing)

### 2.6 AlphaTest

Alpha test switch. When this switch is turned on, the Value function of the AlphaTest variable of the fragment shader is enabled, transparent clipping is enabled, and pixels that trigger the alphatest Value condition are directly discarded without filling color.

### 2.7 SceneFog

Scene fog effect switch. When this switch is turned on, sceneFog is enabled to calculate the scope of the fog effect through the w value of the screen space.

<span id="3简单示例"></span>

## 3. Simple example

<span id="31-显示一个简单的模型"></span>

### 3.1 Display a simple model

 ![image-20221108113419944](/zh/3.0/ide/shaderblueprint-simple.png)

Figure 3-1

1. Send a texture through Params

2. Texture passed through UV sampling
3. Colours sampled from texture to pass into Unlit Color
4. Sending the world line to Unlit



The results of the blueprint are shown below

 ![image-20221108113238028](/zh/3.0/ide/shaderblueprint-show1.png)

Figure 3-2

<span id="32-显示一个简单的blinnphong材质球"></span>

### 3.2 Display a simple Blinnphong shader

![image-20221109173541755](/zh/3.0/ide/shaderblueprint-blinphongshow.png)

Figure 3-3

1. Sending to World Law.
2. Enter surface colour through Params



The results of the blueprint are displayed as shown in the figure

 ![image-20221109173504079](/zh/3.0/ide/shaderblueprint-image-20221109173504079.png)

Figure 3-4

<span id="4节点数据的传输方式"></span>

## 4. Node data transmission method

In a node in the blueprint, the left side is the input data and the right side is the output data.

Input data can come from a source data, Params variable or the output of other nodes

  ![image-20221108141934874](/zh/3.0/ide/shaderblueprint-data.png)

Figure 4-1

<span id="5常见的节点类型"></span>

## 5. Common node types

<span id="51-坐标类"></span>

### 5.1 Coordinate class

| Coordinate Type   | Coordinate interpretation                                                     |
| ---------- | ------------------------------------------------------------ |
| PositionWS | ![image-20221110114949954](/zh/3.0/ide/shaderblueprint-image-20221110114949954.png) <br> Top of the world's space world coordinates |
| normalWS   | ![image-20221110114232930](/zh/3.0/ide/shaderblueprint-image-20221110114232930.png) <br /> Toppoint line under world space |
| tangentWS  | ![image-20221110114258098](/zh/3.0/ide/shaderblueprint-image-20221110114258098.png) <br /> World sign of the top line under world space |
| biNormalWS | ![image-20221110114313020](/zh/3.0/ide/shaderblueprint-image-20221110114313020.png) <br /> Top of the world space choreographs |
| worldMat   | ![image-20221110114326370](/zh/3.0/ide/shaderblueprint-image-20221110114326370.png) <br /> World space matrix |

<span id="52-相机类"></span>

### 5.2 Camera class

| Property Type        | Property Interpretation                                                     |
| --------------- | ------------------------------------------------------------ |
| viewDirection   | ![image-20221110114359754](/zh/3.0/ide/shaderblueprint-image-20221110114359754.png)<br />Visible Vector (mathematical expression of vision in 3D world space) |
| cameraPosition  | ![image-20221110114413242](/zh/3.0/ide/shaderblueprint-image-20221110114413242.png) <br /> Camera position world space coordinates |
| cameraDirection | ![image-20221110114430610](/zh/3.0/ide/shaderblueprint-image-20221110114430610.png) <br /> Camera forward direction |
| cameraUp        | ![image-20221110114500835](/zh/3.0/ide/shaderblueprint-image-20221110114500835.png) <br /> Camera Up orientation |
| cameraNear      | ![image-20221110115017386](/zh/3.0/ide/shaderblueprint-image-20221110115017386.png) <br /> Camera near plane size |
| cameraFar       | ![image-20221110115029665](/zh/3.0/ide/shaderblueprint-image-20221110115029665.png) <br /> Camera size |

<span id="53-数学类"></span>

### 5.3 Mathematics

| Property Type                        | Property Interpretation                                                     |
| ------------------------------- | ------------------------------------------------------------ |
| add / minus / multiply / divide | ![image-20221110115105618](/zh/3.0/ide/shaderblueprint-image-20221110115105618.png) <br /> Four operations |
| sin / cos / tan                 | Triangular function ![image-20221110115131475](/zh/3.0/ide/shaderblueprint-image-20221110115131475.png) <br /> |
| clamp                           | ![image-20221110115154811](/zh/3.0/ide/shaderblueprint-image-20221110115154811.png) <br /> clamp values in the range of min and max |
| mix / max                       | ![image-20221110115210217](/zh/3.0/ide/shaderblueprint-image-20221110115210217.png) <br /> Minimum, max. |
| step  / smoothstep              | ![image-20221110115224545](/zh/3.0/ide/shaderblueprint-image-20221110115224545.png)<br />x > value : 0.0 : 1.0 |
| pow                             | ![image-20221110115316442](/zh/3.0/ide/shaderblueprint-image-20221110115316442.png) <br /> Quadratic |
| dot / cross                     | ![image-20221110115329467](/zh/3.0/ide/shaderblueprint-image-20221110115329467.png) <br /> Points by vector, fork by vector |

<span id="54-纹理类"></span>

### 5.4 Texture class

| Property Type                  | Property Interpretation                                                     |
| ------------------------- | ------------------------------------------------------------ |
| sampler2D                 | ![image-20221110115416842](/zh/3.0/ide/shaderblueprint-image-20221110115416842.png) <br /> Normal sample 2D texture texture map |
| samplerCube               | ![image-20221110115429042](/zh/3.0/ide/shaderblueprint-image-20221110115429042.png) <br /> Sampling 3D CubeMap |
| sampler2DNormal（OpenGL） | ![image-20221110115451690](/zh/3.0/ide/shaderblueprint-image-20221110115451690.png) <br /> Sample nonmal map (GL in lower left corner) |
| sampler2DNormal(Directx)  | ![image-20221110115504884](/zh/3.0/ide/shaderblueprint-image-20221110115504884.png) <br /> Sample map (DX in upper left corner) |

<span id="55-颜色类"></span>

### 5.5 Color Class

| Property Interpretation      | Property Type                                                     |
| ------------- | ------------------------------------------------------------ |
| GammaToLinear | ![image-20221110115541500](/zh/3.0/ide/shaderblueprint-image-20221110115541500.png) <br /> Gamma space converted to linear space |
| LinearToGamma | ![image-20221110115552505](/zh/3.0/ide/shaderblueprint-image-20221110115552505.png) <br /> Linear space converted to gamma space |

<span id="6常见的params类型"></span>

## 6. Common Params types

 Add a Params variable. Select "+" in the Params window and select the corresponding Parmas variable type.

 ![image-20221108155907654](/zh/3.0/ide/shaderblueprint-pararms.png)

Figure 6-1

### 6.1 Float

Define a float value and try a float type object in the inspection panel first.

 ![image-20221110142339130](/zh/3.0/ide/shaderblueprint-image-20221110142339130.png)

Figure 6-2

### 6.2 Texture2D

Define the value of a 2D texture and display a 2D texture type object in the inspection panel

 ![image-20221110142630085](/zh/3.0/ide/shaderblueprint-image-20221110142630085.png)

Figure 6-3

### 6.3 Vector2/3/4

Define a vector type, which is divided into Vector2, Vector3, and Vector4 according to the number of components.

 ![image-20221110142656598](/zh/3.0/ide/shaderblueprint-image-20221110142656598.png)

Figure 6-4

### 6.4 Color

Define a color value, usually there are four components of RGBA data

 ![image-20221110142723775](/zh/3.0/ide/shaderblueprint-image-20221110142723775.png)

Figure 6-5

### 6.5 Define

Macro definition is used to execute different result content for different trigger results of macro conditions, and is more efficient than if-else

 ![image-20221110142746677](/zh/3.0/ide/shaderblueprint-image-20221110142746677.png)

Figure 6-6

<span id="7自定义函数"></span>

## 7. Custom function

<span id="71创建蓝图函数"></span>

#### 7.1 Create blueprint function

Right-click the Create menu in the Project window and select Shader BluePrint Function to create a blueprint function.

 ![image-20221110104114705](/zh/3.0/ide/shaderblueprint-image-20221110104114705.png)

Figure 7-1

<span id="72-添加参数"></span>

#### 7.2 Add parameters

In the blueprint editing window, right-click on the blank space, select the ShaderFunction option, and select the Input In tab.

 ![image-20221108110248738](/zh/3.0/ide/shaderblueprint-func.png)

Figure 7-2

<span id="73-自动返回值"></span>

#### 7.3 Automatic return value

In the final Default Output Result node, the input data type determines the output type of the Shader function. The function blueprint will automatically determine the output type, as shown in the figure below

 ![image-20221110105721791](/zh/3.0/ide/shaderblueprint-image-20221110105721791.png)

 ![image-20221110105826038](/zh/3.0/ide/shaderblueprint-image-20221110105826038.png)

Figure 7-3

<span id="74-函数中调用函数"></span>

#### 7.4 Calling functions within functions

In the blueprint function interface, right-click where you want to place the blueprint function node, and select the function defined when creating the blueprint function (blueprint function file name) in the CustomFun-BlueMap item.

 ![image-20221110105132325](/zh/3.0/ide/shaderblueprint-image-20221110105132325.png)

Figure 7-4



<span id="8进阶示例"></span>

## 8. Advanced examples

> Simple grass.

 ![image-20221108113822608](/zh/3.0/ide/shaderblueprint-simple2.png)

Figure 8-1

<span id="81-顶点着色器片段"></span>

### **8.1 vetex shadow clips**

1. Simulate a Vec4 Vector using Berlin noise

 ![image-20221111115321264](/zh/3.0/ide/shaderblueprint-image-20221111115321264.png)

Figure 8-2

2. Make some special changes to the noise value.

Reduce the generated noise value by 0.016, multiply it by the g channel and a channel of the external Color, sum the multiplied results, add the obtained sum to an interference value, and finally multiply it with the world matrix

![image-20221111162359520](/zh/3.0/ide/shaderblueprint-image-20221111162359520.png)

Figure 8-3

Add the results of the world matrix to the new positionOS Xz fractions of the Xz fraction of the Xz fraction of the Xz fraction of the OS

 ![image-20221111170752684](/zh/3.0/ide/shaderblueprint-image-20221111170752684.png)

Figure 8-4

<span id="82-片段着色器片段"></span>

### 8.2 Fragment Shader Fragments

1. Determines whether SNOW macros are enabled and the macros are enabled with the result that two times the 1-top colour g values are calculated (0,1) at 0

 ![image-20221111172019508](/zh/3.0/ide/shaderblueprint-image-20221111172019508.png)

Figure 8-5

2. Diverse UV coordinates to 2x2 matrix of a trigonometric function and then reverse to the original position

![image-20221111173037213](/zh/3.0/ide/shaderblueprint-image-20221111173037213.png)

Figure 8-6

3. Sample herb texture texture map to extract alpha values from channel A converted to gamma as grass to PBR functions, Alberto values as coloured values * texture sampling values + macro-judged values

![image-20221111195609867](/zh/3.0/ide/shaderblueprint-image-20221111195609867.png)

Figure 8-7

The results of the blueprint are shown below

 ![image-20221109154947714](/zh/3.0/ide/shaderblueprint-show2.png)

Figure 8-7

<span id="拓展快捷操作"></span>

## Expansion: Quick operations

|   Node Type   |   Generate by   |
| ---- | ---- |
| Quick Generate | Long numeric button 1, left click where you want to place |
| Quick Generate Vector2 none | Long numeric button 2, left click where you want to place |
| Quick Generate Vector3 none | Long numeric button 3, left click where you want to place |
| Quick Generate Vector4 none | Long numeric button 4, left click where you want to place |
| Quick Generate If none | Long Alphabet i, left click where you want to place |
| Quick-generation bool node | Long Alphabet keyb, left click to place |
| Quick Generate sampler2D node | Long-press child mother keyt, left-click where you want to place |
