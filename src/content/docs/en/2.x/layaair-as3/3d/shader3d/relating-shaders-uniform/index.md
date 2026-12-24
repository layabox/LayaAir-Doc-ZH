---
title: "Uniform associated with shader"
description: "LayaAir 2.x tutorial on Uniform associated with shader."
slug: "layaair-as3/3d/shader3d/relating-shaders-uniform"
draft: true
---

##### *version :2.7.0bate   Update:2020-6-9*

Here's the example of the official network.[Deco Address](http://layaair2.ldc2.layabox.com/demo2/?language=ch&category=3d&group=Shader&name=Shader_MultiplePassOutline)）---**Draw Shader (More Pass)** In the case of the Shaer, a case was made.

Let's first look at the colorer code:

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

## 1. Define custom attributes

**Material** It's the foundation of all the materials._ShaderData is a colorer data class that records the values of various properties associated with the colorer, including uniform values, rendering state values and macro definitions.

After the initialisation of Shader**SubShader Introduction**If there's a PERIOD in the Shader,_The uniform value submitted by the METERIAL (material-by-material) needs to be used by the developers_Shader properties are bound by Shader properties. When you bind Shader properties, the property engine that changes the material is automatically associated with the relevant Shader properties.

`Note: In recent versions, the material matrix has been changed from BaseMaterial to Material`

Then we analyze the colorer code in front and the uniformMap in initial Shader:

> uniformMap at initialisation

```typescript
var uniformMap = {
    'u_MvpMatrix': Laya.Shader3D.PERIOD_SPRITE,
    'u_WorldMat': Laya.Shader3D.PERIOD_SPRITE,
    'u_OutlineWidth': Laya.Shader3D.PERIOD_MATERIAL,
    'u_OutlineLightness': Laya.Shader3D.PERIOD_MATERIAL,
    'u_OutlineColor': Laya.Shader3D.PERIOD_MATERIAL,
    'u_AlbedoTexture': Laya.Shader3D.PERIOD_MATERIAL
}
```

We used six in the colorer:

`u_MvpMatrix` : MVP Matrix

`u_WorldMat`: World Matrix 

These two values are uniform, which are processed and transferred by engines. If there is no need, you do not have to bind the two properties in your own custom shader.

`u_OutlineColor` : Side color

`u_OutlineLightness` : Highlights 

`u_AlbedoTexture` : Comfort reflection patch

`u_OutlineWidth` : Width of the frame

The four parameters are the material-based unit that we set, which requires the developers to pass it themselves. _ShaderValues submitted uniform.

After analyzing uniform in the shadow, we can start materialing. _ShaderValues is connected to unit.

> Use **Shader3D** Medium `propertyNameToID` The method of association. The material. _ShaderValues with shadow unit.

```javascript
//Bind a wide reflective patch.
public static var ALBEDOTEXTURE = Laya.Shader3D.propertyNameToID("u_AlbedoTexture");
//Bind the color of the profile
public static var OUTLINECOLOR = Laya.Shader3D.propertyNameToID("u_OutlineColor");
//Width of the binding profile
public static var OUTLINEWIDTH = Laya.Shader3D.propertyNameToID("u_OutlineWidth");
//Bind brightness
public static var OUTLINELIGHTNESS = Laya.Shader3D.propertyNameToID("u_OutlineLightness");
```

When the connection is completed, the corresponding properties can be modified by the acquired ID.

Here's our custom material. _ShaderValues used the envelope.

> Envelope _ShacherValues to modify material properties

```typescript
/**
 * Get a knoll reflection sticker.
 * @returnLittlereflection tab.
 */
public function get albedoTexture(){
    return this._shaderValues.getTexture(MultiplePassOutlineMaterial.ALBEDOTEXTURE);
}

/**
 * Sets a wide reflective patch.
 * @paramvalue PulsePlus
 */
public function set albedoTexture(value) {
    if (value)
        this._defineDatas.add(MultiplePassOutlineMaterial.SHADERDEFINE_ALBEDOTEXTURE);
    else
        this._defineDatas.remove(MultiplePassOutlineMaterial.SHADERDEFINE_ALBEDOTEXTURE);
    this._shaderValues.setTexture(MultiplePassOutlineMaterial.ALBEDOTEXTURE, value);
}
/**
 * Get Line Colours
 * @return line color
 */
public function get outlineColor() {
    return this._shaderValues.getVector(MultiplePassOutlineMaterial.OUTLINECOLOR);
}

public function set outlineColor(value) {
    this._shaderValues.setVector(MultiplePassOutlineMaterial.OUTLINECOLOR, value);
}
/**
 * Get the contour width.
 * @return contour width, range 0 to 0.05.
 */
public function get outlineWidth(){
    return this._shaderValues.getNumber(MultiplePassOutlineMaterial.OUTLINEWIDTH);
}

/**
 * Sets the contour width.
 * @param value contour width from 0 to 0.05.
 */
public function set outlineWidth(value){
    value = Math.max(0.0, Math.min(0.05, value));
    this._shaderValues.setNumber(MultiplePassOutlineMaterial.OUTLINEWIDTH, value);
}

/**
 * Gets the contour brightness.
 * @return contour brightness, range 0 to 1.
 */
public function get outlineLightness() {
    return this._shaderValues.getNumber(MultiplePassOutlineMaterial.OUTLINELIGHTNESS);
}

/**
 * Sets the contour brightness.
 * @param value profile brightness, range 0 to 1.
 */
public function set outlineLightness(value){
    value = Math.max(0.0, Math.min(1.0, value));
    this._shaderValues.setNumber(MultiplePassOutlineMaterial.OUTLINELIGHTNESS, value);
}
```

## #2. Use sealed properties

We can use it when the material properties are sealed.

> Use custom material

```typescript
//Load Grid
Laya.Mesh.load("res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/LayaMonkey-LayaMonkey.lm", Laya.Handler.create(this, function(mesh) {
    //Set Monkeys
    var layaMonkey = scene.addChild(new Laya.MeshSprite3D(mesh));
    layaMonkey.transform.localScale = new Laya.Vector3(0.3, 0.3, 0.3);
    layaMonkey.transform.rotation = new Laya.Quaternion(0.7071068, 0, 0, -0.7071067);
    //Create Materials
    var customMaterial = new Laya.MultiplePassOutlineMaterial();
    //Comfort reflective Tab
  Laya.Texture2D.load("res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/diffuse.png", Laya.Handler.create(this, function(texture) {
        //Sets tabs of multiple edged material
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





### #
