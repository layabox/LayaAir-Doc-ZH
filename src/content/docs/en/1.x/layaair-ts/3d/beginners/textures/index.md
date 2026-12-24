---
title: "LayaAir3D material light color and texture"
description: "LayaAir 1.x documentation for LayaAir3D material light color and texture."
slug: "layaair-ts/3d/beginners/textures"
---

### Material color and texture attributes

The standard of material properties and light color properties have similar, reflected in the diffuse, high light, color and other environmental attributes, but the material including more full, more convenient adjustment object art effects, including reflectance, diffuse color and diffuse, specular and specular color, environment and environment texture, color and reflection reflection mapping, normal map. Here we give a detailed description of these properties.



#### Albedo

Albedo(reflectivity) is the main reflection is the brightness and color of the material, the higher the value, the brighter the material.

The value of the reflectivity is a four-dimensional vector. Look at the following code. The four elements in the vector represent red, green, blue, transparent alpha, respectively.

Transparent alpha effect is defined in percentage, 0 is fully transparent, 1 is opaque, if you need to set to translucent or fully transparent display, only adjust reflectivity is not enough, also need to set the material rendering mode for mixed type to achieve the purpose (Figure 1).

Modify the code in the “Quickstart guide for 3D project” article as follows in Figure 1 effect:

```typescript
//Create Standard Materials
var material:Laya.StandardMaterial = new Laya.StandardMaterial();
//Create a two-dimensional recognizance barbature diagram
material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
//Transparency can only be achieved if the Rendering mode is set to be a transparent mix type
//Set the material blue dye and 30% translucency
material.albedo=new Laya.Vector4(1,1,2,0.3);
//Rendering mode (values, etc., 5-13 mixed type, can also be set to see changes in effect)
material.renderMode = Laya.StandardMaterial.RENDERMODE_DEPTHREAD_TRANSPARENTDOUBLEFACE;;
//A material for the box model.
box.meshRender.material = material;
```
![Picture 1](/zh/2.x/layaair-ts/3d-beginners-textures-1-537fb079.png)<br>（Picture 1）Reflectance staining and transparency



#### Diffuse color reflection and diffuse map

Diffuse reflectance (diffuseColor) refers to the single color of the material, the art industry can be called the object of the solid color. The diffuse reflectance map (diffuseTexture) refers to the 2D inherent texture of the material, such as wood materials need to use wood texture images, brick wall materials need to use brick wall texture pictures.

The most popular thing in the game is diffuse mapping, and the most powerful one in game art mapping is diffuse reflection, which basically reflects the basic texture of objects.

Diffuse color and texture can also mix in the LayaAir 3D engine, they will have the fusion effect, diffuse color will face light on the model of staining (backlight surface not change), a diffuse light source color similar to light, produce more overall tone (Figure 2).

Modify the code in the “Quickstart guide for 3D project” code in the course is as follows, create a blue diffuse color, by the blue side of the light, see (Figure 2) effect:

```typescript
//Add directional light (light colours are combined with material colours, so the light color is black and white and grey and cannot be over-exposed)
var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
directionLight.ambientColor = new Laya.Vector3(0.5, 0.5, 0.5);
directionLight.specularColor = new Laya.Vector3(0, 0, 0);
directionLight.diffuseColor = new Laya.Vector3(1, 1, 1);
directionLight.direction = new Laya.Vector3(0.5, -1, 0);    
//Create Standard Materials
var material:Laya.StandardMaterial = new Laya.StandardMaterial();
//Creates a broad reflection color
material.diffuseColor=new Laya.Vector3(.5,.5,2);
//Create a two-dimensional recognizance barbature diagram
material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
//A material for the box model.
box.meshRender.material = material;
```
![Picture 2](/zh/2.x/layaair-ts/3d-beginners-textures-2-6c5f7b1b.png)<br>（Picture 2）Diffuse color and texture mixed blend



#### High light color and specular map

High light color (specularColor) is the same as light with high light color, which refers to the high light color at the corner of the model object or the light source.

The high color of the model is influenced by both light and material. If there is no high light color of light or light, then even if the material is set with high light color and high light texture, the model of Gao Guang will not appear.

The specularTexture is a 2D texture image in which the pixel color represents the highlight color and brightness at the corresponding model. The brighter the pixel color, the brighter the model's highlights at the pixel.

Of course, highlight and highlight maps can be used together, the effect may be better, developers can repeatedly test to adjust the desired effect.

Modify the “Quickstart guide for 3D project” course code, loading a truck in the scene, you can observe the use of high-light color, high-light map, and the default light highlight just use the light to make a comparison, the code is as follows

```typescript
//Create parallel light - - - - - -
var light:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
//Modify the light direction
light.direction = new Laya.Vector3(0.3, -1, 0);
//Set high light to white
light.specularColor = new Laya.Vector3(1,1,1);
//Loading of exported truck models
this.role3D = Laya.Sprite3D.load("LayaScene_truck/truck.lh");
//Model and material load complete event listening
this.role3D.on(Laya.Event.HIERARCHY_LOADED,this,this.onLoadComplete);
this.scene.addChild(this.role3D);
/** 模型与材质加载完成后回调***/        
private onLoadComplete():void
{
  //Get Models
  var meshSprite3D:Laya.MeshSprite3D = this.role3D.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
  //Retrieving shared material from models
  var sharedMaterial:Laya.StandardMaterial = meshSprite3D.meshRender.sharedMaterial as Laya.StandardMaterial;
  //Modify the high light color of the material to make it red at the height of the light
  sharedMaterial.specularColor = new Laya.Vector4(1,0,0,1);
  //Loading of high-light patches (similar to amplitude reflectors, or separate high-light patches)
  sharedMaterial.specularTexture = sharedMaterial.diffuseTexture;
  //sharedMaterial.specularTexture = Laya.Texture2D.load("LayaScene_truck/Assets/texture/t0200.png");
}
```

Compile the above code, (Figure 3) using high color material and high light map, the effect is better. (Figure 4) only using the default white high light color of light, the effect is general.

![Picture 3](/zh/2.x/layaair-ts/3d-beginners-textures-3-deafa0b8.png)<br>（Picture 3）

![Picture 4](/zh/2.x/layaair-ts/3d-beginners-textures-4-583536a5.png)<br>（Picture 4）



#### Environment color and environment map

The environment color (ambient) is the same as the light environment color, which is the color fusion dyeing of materials, so that the material tends to a certain color tone, but also to improve the material, simulate the luminous effect of the lamp box.

The environment map (ambientTexture) is also a 2D texture image. In the LayaAir engine, the environment map is temporarily cancelled, and the subsequent version will increase the self luminous map for replacement. Now, use the environment color to process the model temporarily.

Modify the “Quickstart guide for 3D project”  the code in the course as follows (Figure 6):

```typescript
//Add directional light (light colours are combined with material colours, so the light color is black and white and grey and cannot be over-exposed)
var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
directionLight.ambientColor = new Laya.Vector3(0.5, 0.5, 0.5);
directionLight.specularColor = new Laya.Vector3(0, 0, 0);
directionLight.diffuseColor = new Laya.Vector3(1, 1, 1);
directionLight.direction = new Laya.Vector3(0.5, -1, 0);    
//Create Standard Materials
var material:Laya.StandardMaterial = new Laya.StandardMaterial();
//Create a two-dimensional recognizance barbature diagram
material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
//Sets the color of the environment, highlights the model
material.ambientColor =new Laya.Vector3(2,2,2);
//A material for the box model.
box.meshRender.material = material;
```

![Picture 5](/zh/2.x/layaair-ts/3d-beginners-textures-5-9b5f53cc.png)<br>（Picture 5）Under fixed lighting, the material does not use the ambient color

![Picture 6](/zh/2.x/layaair-ts/3d-beginners-textures-6-a1740ec8.png)<br>（Picture 6）Under the fixed lighting, the material uses the environment color to brighten



#### Reflection color and reflection map

Reflective color (reflectColor) is similar to ambient color, and it can be used for color fusion and coloring of the whole material.

Reflective mapping (reflectTexture), we usually use a set of box texture mapping TextureCube, it will model the overall package, simulate the surrounding environment reflected in the model effect.

The reflection map is also associated with reflectance albedo and rendering mode renderMode.

The rendering mode must be changed to double opaque to display the reflection map (StandardMaterial.RENDERMODE_OPAQUEDOUBLEFACE).

The higher the reflectance albedo value, the smaller the reflection map effect, the stronger the diffuse reflection effect, and can be adjusted according to the actual model material effect, such as water surface, mirror surface, metal surface can adjust the different reflectivity to meet the demand.

 Modify the “Quickstart guide for 3D project” The code in the course is as follows. In order to better observe the reflection effect, the spherical model is used. After operation, the effect can be obtained (Figure 7):

```typescript
//Add Direction Light
var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
directionLight.ambientColor = new Laya.Vector3(0.5, 0.5, 0.5);
directionLight.specularColor = new Laya.Vector3(0.5, 0.5, 0.5);//为球体增加高光
directionLight.diffuseColor = new Laya.Vector3(1, 1, 1);
directionLight.direction = new Laya.Vector3(0.5, -1, 0);    
//Add Custom Model
var sphere:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.SphereMesh())) as Laya.MeshSprite3D;
sphere.transform.rotate(new Laya.Vector3(0,45,0),false,false);
//Create Standard Materials
var material:Laya.StandardMaterial = new Laya.StandardMaterial();
//Create a two-dimensional recognizance barbature diagram
material.diffuseTexture = Laya.Texture2D.load("res/layabox.png");
//Lower reflectivity and enhance reflective image reflection
material.albedo = new Laya.Vector4(0.2,0.2,0.2,0);
//Set Rendering Mode to Duplex (no reflective patches can be displayed)
material.renderMode = Laya.StandardMaterial.RENDERMODE_OPAQUEDOUBLEFACE;
//Creates a reflection peg to give value with a Cube-wide pixmap (like 360 panorama packages)
material.reflectTexture = Laya.TextureCube.load("skyBox/skyCube.ltc");
//To give the model material to the ball
sphere.meshRender.material = material;
```

![Picture 7](/zh/2.x/layaair-ts/3d-beginners-textures-7-bacd82b2.png)<br>（Picture 7）Reflection Mapping



#### normal map

Normal bump mapping (normalTexture) plays a very important role in 3D. The fine degree of model performance is mainly affected by normal map. It can simulate the details of high precision, high surface model, and greatly enhance the quality of the game picture. Of course, if you use the normal map, the hardware performance requirements will be improved.

Provide the normal map for the art designer, making them by two methods, one is the huge workload in the fabrication of 3D model high modulus software baking a normal map, low mold use; one is the use of diffuse through some tools into a normal map, the workload is small, but the effect slightly worse than baking method. The normal mapping effect, as shown in Figure 8, is converted from diffuse reflectance maps.

![Photo 8](/zh/2.x/layaair-ts/3d-beginners-textures-8-1356bd85.png)<br>（Picture 8） 



If you need to use normal mapping, you need to pay attention to the following issues in the development process:

1．Normal mapping has certain requirements for model data. If there is no tangent information on the model, the effect of normal concave convex can not be produced. For example, the LayaAir 3D engine comes with various Mesh mesh types, such as BoxMesh, SphereMesh, CylinderMesh, etc., and there is no tangent information. Even if the normal mapping is used, the concave and convex will not appear in the view.

2．If you need to use the normal map and the model is exported through the unity plug-in of LayaAir, you need to be careful not to tick the "ignore tangent" option in the Mesh Setting grid setting, such as (Figure 8).

![Photo 9](/zh/2.x/layaair-ts/3d-beginners-textures-9-bfaf06c1.png)<br>（Picture 9）

3．If you need to use normal mapping, the game scene must use lights, otherwise the model does not produce bump effect.



We create a Cube model from unity3D (the model created in unity with tangent information), and with diffuse mapping and normal mapping, export the data with the LayaAir export plug-in, and use the normal map to automatically load onto the model. Modify the "quick open 3D journey" course code is as follows, compile and run see (Figure 10) bump effect.

```typescript
//Add Direction Light
var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
directionLight.ambientColor = new Laya.Vector3(0.5, 0.5, 0.5);
directionLight.specularColor = new Laya.Vector3(0.5, 0.5, 0.5);//为球体增加高光
directionLight.diffuseColor = new Laya.Vector3(1, 1, 1);
directionLight.direction = new Laya.Vector3(0.5, -1, 0);    
//Create a model from unity exported
this.box = Laya.Sprite3D.load("layaScene_box/box.lh");
//Model and material load complete event listening
box.on(Laya.Event.HIERARCHY_LOADED,this,this.onLoadComplete);
//Also code to load a line tab
//Loading into scene
this.scene.addChild(box);
/** 模型与材质加载完成后回调***/        
private onLoadComplete():void
{
  //Also code to load a line tab
  //Get meshSprite3D from the model
  var meshSprite3D:Laya.MeshSprite3D = this.box.getChildAt(0) as Laya.MeshSprite3D;
  //Examples of material from which to get models
  var material:Laya.StandardMaterial = meshSprite3D.meshRender.material as Laya.StandardMaterial;
  //Add a line to the material
  material.normalTexture = Laya.Texture2D.load("layaScene_box/Assets/texture/layabox_normal.png");
}
```

![Photo 10](/zh/2.x/layaair-ts/3d-beginners-textures-10-5b26cf0a.png)<br>（Picture 10）normal map



### Export material file .lmat modification

Through the understanding of the material color light and mapping properties, we learned how to modify the material properties and mapping of the object through the code, flexible control to achieve the desired effect.

But at present the effect of art is basically through the unity editor to achieve, and then export data to use. Because the current LayaAir 3D engine is being perfected, and because of the characteristics of H5 game engine, can not fully include all types of materials and attributes in unity, so the effect in unity is different from the actual game effect.

In the future version, we will use plug-in to create special LayaAir standard materials for developers in unity, so that the art effects in unity can be exactly the same as that of the game, which is convenient for developers to use.

So how do we modify and achieve some artistic effects during the waiting period? In unity, each material in export will generate.Lmat format file, we can modify the material.Lmat file to adjust the effect of art.

For example, we load a scene through the next code, and then the night effect is first set by lighting (Figure 11).

```typescript
//Add 3D scene
var scene:Laya.Scene = Laya.Scene.load("LayaScene_01/loveScene.ls");
Laya.stage.addChild(scene);
//Create a camera (Wide Ratio, Close Cut, Remote Cut)
var camera:Laya.Camera = new Laya.Camera( 0, 0.1, 1000);
//Load to scene
scene.addChild(camera);
//Move the camera position.
camera.transform.position=new Laya.Vector3(-8, 4, 20);
//Rotate camera angle.
camera.transform.rotate(new Laya.Vector3( -8, -25, 0), true, false);
//Set camera range (angle)
camera.fieldOfView=35;
//Add camera mobile control script
camera.addComponent(CameraMoveScript);
//Create parallel light - - - - - -
var light:Laya.DirectionLight = scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
//Modify the light direction
light.direction = new Laya.Vector3(0.3, -1, 0);
//Set as No High Light
light.specularColor=new Laya.Vector3(0,0,0);
//Set Environment Light Dark Blue
light.ambientColor=new Laya.Vector3(0.2,0.2,1);
//Sets the diffuse reflection light to be dark
light.diffuseColor=new Laya.Vector3(0.5,0.5,0.5);
```

![Picture 11](/zh/2.x/layaair-ts/3d-beginners-textures-11-ea97b903.png)<br>（Picture 11）

According to the diagram, if you need to “Love” shape model turns into the brightness of the lamp box, The code changes relatively trouble, relatively simple way is to modify the corresponding material file.Lmat, file open material observation, can be found in the file storage material is a variety of color and texture attributes (Figure 12), we modify the ambient light color cover material for "1.5,1.2,1.2", refresh the page file, you can see the effect, the model lights up to achieve the effect of the light box (Figure 13).

![Picture 12](/zh/2.x/layaair-ts/3d-beginners-textures-12-3a8389d5.png)<br>（Picture 12）

![Picture 13](/zh/2.x/layaair-ts/3d-beginners-textures-13-54dce2b8.png)<br>（Picture 13）

Through the above method can adjust the scene of a variety of material properties, so as to achieve the desired effect of art. Of course, we're looking forward to the following LayaAir exclusive material in unity, editing directly in unity and consistent with the final results in the game.
