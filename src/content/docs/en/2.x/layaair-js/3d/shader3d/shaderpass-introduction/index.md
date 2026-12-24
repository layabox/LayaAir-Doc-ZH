---
title: "Introduction to ShaderPass"
description: "LayaAir 2.x tutorial on Introduction to ShaderPass."
slug: "layaair-js/3d/shader3d/shaderpass-introduction"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-9*

SubShader defines a series of **Pass (channel)** . Each Pass defines a complete rendering process. Note that the number of Passes is too high to reduce the rendering performance.

**More important attributes in Shaderpass:**

Gets a renderer state. It can be modified when you get it.

```typescript
renderState(): RenderState
```

## 1. More simple examples of ShaderPass

Below is an example from the official multipass profile.[Example: demo](http://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Shader&name=Shader_MultiplePassOutline)）。

#### The first Pass used a colorer:

Top colorer `outline.vs` The codes are as follows:

```c++
attribute vec4 a_Position; 
attribute vec3 a_Normal;

uniform mat4 u_MvpMatrix; 
uniform float u_OutlineWidth;

void main()
{
    vec4 position = vec4(a_Position.xyz + a_Normal * u_OutlineWidth, 1.0);
    gl_Position = u_MvpMatrix * position;
}
```

Fractal Colourer `outline.fs` The codes are as follows:

```c++
#ifdef FSHIGHPRECISION
precision highp float; 
#else 
    precision mediump float; 
#endif 

uniform float u_OutlineLightness; 
uniform vec4 u_OutlineColor;

void main() 
{ 
    vec3 finalColor = u_OutlineColor.rgb * u_OutlineLightness; 
    gl_FragColor = vec4(finalColor,0.0); 
}
```

#### The colorer used by the second Pass:

Top colorer `outline02.vs` The codes are as follows:

```c++
#include "Lighting.glsl";

attribute vec4 a_Position; 
attribute vec2 a_Texcoord0; 

uniform mat4 u_MvpMatrix; 
uniform mat4 u_WorldMat; 


attribute vec3 a_Normal; 
varying vec3 v_Normal; 
varying vec2 v_Texcoord0; 

void main() 
{ 
    gl_Position = u_MvpMatrix * a_Position; 
        
    mat3 worldMat=mat3(u_WorldMat); 
    v_Normal=worldMat*a_Normal; 
    v_Texcoord0 = a_Texcoord0; 
    gl_Position=remapGLPositionZ(gl_Position); 
}
```

Fractal Colourer `outline02.fs` The codes are as follows:

```c++
#ifdef FSHIGHPRECISION 
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v_Texcoord0;
varying vec3 v_Normal;

uniform sampler2D u_AlbedoTexture;

void main()
{
    vec4 albedoTextureColor = vec4(1.0);
    
    albedoTextureColor = texture2D(u_AlbedoTexture, v_Texcoord0);
    gl_FragColor=albedoTextureColor;
}
```

#### Initialize custom Shader

> Import Colourer Code

```javascript
let OutlineVS = `
  attribute vec4 a_Position;
  attribute vec3 a_Normal;

  uniform mat4 u_MvpMatrix; 
  uniform float u_OutlineWidth;


  void main() 
  {
  vec4 position = vec4(a_Position.xyz + a_Normal * u_OutlineWidth, 1.0);
  gl_Position = u_MvpMatrix * position;
  }`;

let OutlineFS = `
  #ifdef FSHIGHPRECISION
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform vec4 u_OutlineColor; 
  uniform float u_OutlineLightness;

  void main()
  {
  vec3 finalColor = u_OutlineColor.rgb * u_OutlineLightness;
  gl_FragColor = vec4(finalColor,0.0); 
}`;
 let Outline02VS = `
  #include "Lighting.glsl"

  attribute vec4 a_Position; 
  attribute vec2 a_Texcoord0;

  uniform mat4 u_MvpMatrix;
  uniform mat4 u_WorldMat;

  attribute vec3 a_Normal; 
  varying vec3 v_Normal; 
  varying vec2 v_Texcoord0; 

  void main() 
  {
  gl_Position = u_MvpMatrix * a_Position;
  mat3 worldMat=mat3(u_WorldMat); 
  v_Normal=worldMat*a_Normal; 
  v_Texcoord0 = a_Texcoord0;
  gl_Position=remapGLPositionZ(gl_Position); 
  }`;
let Outline02FS = `
  #ifdef FSHIGHPRECISION
  precision highp float;
  #else
  precision mediump float;
  #endif
  varying vec2 v_Texcoord0;
  varying vec3 v_Normal;

  uniform sampler2D u_AlbedoTexture;


  void main()
  {
  vec4 albedoTextureColor = vec4(1.0);

  albedoTextureColor = texture2D(u_AlbedoTexture, v_Texcoord0);
  gl_FragColor=albedoTextureColor;
}`; 
```

> Initialize Shader

```typescript
static initShader() {
    //All the antributeMap properties
    var attributeMap = {
        'a_Position': Laya.VertexMesh.MESH_POSITION0, 
        'a_Normal': Laya.VertexMesh.MESH_NORMAL0, 
        'a_Texcoord0': Laya.VertexMesh.MESH_TEXTURECOORDINATE0
  	};
    //All uniform attributes
    var uniformMap = {
        'u_MvpMatrix': Laya.Shader3D.PERIOD_SPRITE, 
        'u_WorldMat': Laya.Shader3D.PERIOD_SPRITE,
        'u_OutlineWidth': Laya.Shader3D.PERIOD_MATERIAL, 
        'u_OutlineLightness': Laya.Shader3D.PERIOD_MATERIAL,
        'u_OutlineColor': Laya.Shader3D.PERIOD_MATERIAL,
        'u_AlbedoTexture': Laya.Shader3D.PERIOD_MATERIAL
	};
	//Registered multiple Pass to Shader
    var customShader = Laya.Shader3D.add("MultiplePassOutlineShader");
    //Create a subshader
    var subShader = new Laya.SubShader(attributeMap, uniformMap);
    customShader.addSubShader(subShader);
    
    //Add a Pass
    var pass1 = subShader.addShaderPass(OutlineVS, OutlineFS);
    //Set Rendering Status, Discreet Positive
    pass1.renderState.cull = Laya.RenderState.CULL_FRONT;

    //Add a second Pass
    subShader.addShaderPass(Outline02VS, Outline02FS);
}
```

#### Use custom shader

In the first step, we've already formed a material that uses multiple Passes to paint Shader. Then we just need to use material as we used it. But remember, initial material before use.

```typescript
//Initialize Shader
MultiplePassOutlineMaterial.initShader();
//Load Grid
Laya.Mesh.load("res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/LayaMonkey-LayaMonkey.lm", Laya.Handler.create(this, function(mesh) {
    var layaMonkey = scene.addChild(new Laya.MeshSprite3D(mesh));
    layaMonkey.transform.localScale = new Laya.Vector3(0.3, 0.3, 0.3);
    layaMonkey.transform.rotation = new Laya.Quaternion(0.7071068, 0, 0, -0.7071067);
    //Create Materials
    var customMaterial = new MultiplePassOutlineMaterial();
    //Comfort reflective Tab
    Laya.Texture2D.load("res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/diffuse.png", Laya.Handler.create(this, function(texture) {
        customMaterial.albedoTexture = texture;
    }));
    //Set Material
    layaMonkey.meshRenderer.sharedMaterial = customMaterial;
    //Turn it on.
    Laya.timer.frameLoop(1, this, function() {
        layaMonkey.transform.rotate(this.rotation, false);
    });
}));
```

![](/zh/2.x/layaair-ts/3d-shader3d-shaderpass-introduction-1-9245793b.gif)<br>

## 2. stateMap

Yes. `subShader` When adding a channel, there is a third optional parameter, in addition to the top colorer and the snippet colourer:**stateMap** Rendering the table, which changes the Shader rendering state.

**Note:**

**1.** When there is no stateMap, the material is submitted on a Shader basis. That is to say, changing the rendering state of a material, which is the default state (which is the default state) for all materials that use this Shaer.

**2.** After setting the statemap, the material is submitted as a material-by-material example. That is, it changes the rendering state of a material and changes only the rendering state of itself.

![](/zh/2.x/layaair-ts/3d-shader3d-shaderpass-introduction-2-f020c000.png)<br>

We can see the Blinnphong material added. `stateMap` The code.

> BLINNPONG Initialization of materials

```typescript
var stateMap = {
			's_Cull': Laya.Shader3D.RENDER_STATE_CULL,
			's_Blend': Laya.Shader3D.RENDER_STATE_BLEND,
			's_BlendSrc': Laya.Shader3D.RENDER_STATE_BLEND_SRC,
			's_BlendDst': Laya.Shader3D.RENDER_STATE_BLEND_DST,
			's_DepthTest': Laya.Shader3D.RENDER_STATE_DEPTH_TEST,
			's_DepthWrite': Laya.Shader3D.RENDER_STATE_DEPTH_WRITE
		}

var shader = Laya.Shader3D.add("BLINNPHONG", null, null, true);
var subShader = new Laya.SubShader(attributeMap, uniformMap);
shader.addSubShader(subShader);
subShader.addShaderPass(MeshBlinnPhongVS, MeshBlinnPhongPS, stateMap);
```

> BLINNPONG material association Rendering Channels, here only with an example to be deleted

```typescript
//Links to Discreet Channels
static CULL = Laya.Shader3D.propertyNameToID("s_Cull");
/**
 * Sets the cutout method.
 * @paramvalue Dismantling Method
 */
set cull(value) {
    this._shaderValues.setInt(BlinnPhongMaterial.CULL, value);
}

/**
 * Get rid of it.
 * @returnct the way.
 */
get cull() {
    return this._shaderValues.getInt(BlinnPhongMaterial.CULL);
}
```

When there is no stateMap, changes can only be made by matching the RederState of ShaderPass.

> Use of Pass's renderStat to modify the rendering state in multipass-side shadow

```typescript
var pass1 = subShader.addShaderPass(OutlineVS, OutlineFS);
//Modify Rendering State
pass1.renderState.cull = Laya.RenderState.CULL_FRONT;
```

In stateMap, the key represents a different state of rendering. The key value is the corresponding renderer channel.

| Properties Name       | Channel                                       |
| --------- | ---------------------------------------- |
| Cut        | Shader3D.RENDER_STATE_CULL               |
| Depth Test      | Shader3D.RENDER_STATE_DEPTH_TEST         |
| Deep Writing      | Shader3D.RENDER_STATE_DEPTH_WRITE        |
| Mixed        | Shader3D.RENDER_STATE_BLEND              |
| Mixed Source       | Shader3D.RENDER_STATE_BLEND_SRC          |
| Mixed target      | Shader3D.RENDER_STATE_BLEND_DST          |
| Mixed Source RGB    | Shader3D.RENDER_STATE_BLEND_SRC_RGB      |
| Mixed Target RGB   | Shader3D.RENDER_STATE_BLEND_DST_RGB      |
| Mixed source ALPHA  | Shader3D.RENDER_STATE_BLEND_SRC_ALPHA    |
| Mixed target ALPHA | Shader3D.RENDER_STATE_BLEND_DST_ALPHA    |
| Mixed Constant Colours    | Shader3D.RENDER_STATE_BLEND_CONST_COLOR  |
| Mixed equations      | Shader3D.RENDER_STATE_BLEND_EQUATION     |
| RGB Mixed equation   | Shader3D.RENDER_STATE_BLEND_EQUATION_RGB |
| ALPHA Mixed Equation | Shader3D.RENDER_STATE_BLEND_EQUATION_ALPHA |

Options for Rendering State`RenderState`_Other Organiser[Address](/docs/en/2.x/api/RenderState.html)）。

![](/zh/2.x/layaair-ts/3d-shader3d-shaderpass-introduction-3-4590afb9.png)<br>

box is part of the render state, which can be modified by these values.

Non-box selection is the render-state list.

**Note**: if stateMap is set, by `_shaderValues`  Overwrites the rendering state set in the RenderStat.
