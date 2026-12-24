---
title: "Material, Light, Color and Mapping of LayaAir3D"
description: "LayaAir 2.x tutorial on Material, Light, Color and Mapping of LayaAir3D."
slug: "layaair-ts/3d/beginners/textures"
draft: true
---

### Material Light and Color and Mapping Properties

Standard material attributes are similar to light color attributes of lighting, which are reflected in diffuse reflection, highlight, environmental color and other attributes, but the material includes more comprehensive, more convenient to adjust the artistic effects of objects, mainly including reflectivity, diffuse reflection color and diffuse reflection mapping, highlight and highlight mapping, environmental color and reflection mapping, normal concave and convex mapping. Next, we will introduce these attributes in detail.



### reflectivity

Albedo mainly reflects the brightness and color of the material. The higher the value, the brighter the material.

The value of reflectance is a four-dimensional vector. Look at the following code. The four elements in the vector represent red, green, blue and transparent alpha.

Transparent alpha effect is percentage, 0 is transparent, 1 is transparent. If it needs to be set to translucent or translucent display, only adjusting the reflectance is not enough, but also setting the material's rendering mode as a mixed type to achieve the goal (Figure 1).

Modify the code in the Quick Open 3D Tour course to get the effect of Figure 1 as follows:


```typescript

//Create Standard Materials
var material:Laya.PBRSpecularMaterial = new Laya.PBRSpecularMaterial();
//Create a two-dimensional recognizance barbature diagram
Laya.Texture2D.load("res/layabox.png",Laya.Handler.create(this,function(t:Laya.Texture2D):void{
   	material.albedoTexture = t;
}));
//Transparency can only be achieved if the Rendering mode is set to be a transparent mix type
//Set the material blue dye and 30% translucency
material.albedoColor=new Laya.Vector4(1,1,2,0.3);
//Rendering mode (values, etc., 5-13 mixed type, can also be set to see changes in effect)
material.renderMode = Laya.PBRStandardMaterial.RENDERMODE_TRANSPARENT;
//A material for the box model.
box.meshRenderer.material = material;
```


![1](/zh/2.x/layaair-ts/3d-beginners-textures-1-537fb079.png)(Fig. 1) Reflectivity staining and transparency</br>



### Diffuse Reflective Color and Diffuse Reflective Mapping

The albedo color refers to the single color of the material itself, which can be called the inherent color of the object in the art industry. The albedo texture refers to the inherent texture image of material, such as wood texture image, brick wall texture image.

The most frequently used in the game is diffuse mapping. The most workload in the game art mapping is diffuse mapping, which can basically reflect the basic texture of objects.

Diffuse reflection color and mapping can also be mixed in LayaAir3D engine. They have a fusion effect. Diffuse reflection color can dye the light surface of the model (the backlight surface will not change), which is similar to the diffuse light source color of the light, producing a more holistic hue (Figure 2).

Modify the code in "Quick Open 3D Tour" course as follows to create a blue diffuse reflection color with a bluer light surface. See (fig. 2) effect:


```typescript

//Add directional light (light colours are combined with material colours, so the light color is black and white and grey and cannot be over-exposed)
var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
directionLight.color = new Laya.Vector3(1, 1, 1);
directionLight.transform.worldMatrix.setForward(new Laya.Vector3(10, -10, 0));  
//Set Environment Light color
scene.ambientColor = new Laya.Vector3(0.5, 0.5, 0.5);
//Create Standard Materials
var material:Laya.BlinnPhongMaterial = new Laya.BlinnPhongMaterial();
//Create a two-dimensional recognizance barbature diagram
Laya.Texture2D.load("res/layabox.png",Laya.Handler.create(this,function(t:Laya.Texture2D):void{
	material.albedoTexture = t;
	//Sets the color of the material transfluent reflection
	material.albedoColor = new Laya.Vector4(0.5,0.5,2,1);
 	//A material for the box model.
	box.meshRenderer.material = material;
}));
```


![2](/zh/2.x/layaair-ts/3d-beginners-textures-2-6c5f7b1b.png)(Fig. 2) Combination of reflective colours with pixmap</br>







### Highlight color and highlight mapping

Specular color is the same as the light highlight, which is produced at the corner of the model object or at the point facing the light source.

The highlights on the model are affected by both the light and material highlights. If the highlights without light or light are black, the highlights on the model will not appear even if the highlights and highlights are mapped on the material.

Specular Texture is a 2D texture image. The pixel color in the image represents the highlight color and brightness of the corresponding model. The brighter the pixel color is, the brighter the model at the pixel is.

Of course, high-light color and high-light mapping can be used at the same time, the effect may be better, developers can repeatedly test, adjust the desired effect.

Modify the code in "Quick Open 3D Tour" course, load a truck in the scene, observe the use of highlight, highlight mapping, and compare it with the default use of only light highlight. The code is as follows:


```typescript

//Get Models
var meshSprite3D:Laya.MeshSprite3D=role3D.getChildAt(0).getChildAt(0) as Laya.MeshSprite3D;
//Retrieving shared material from models
var sharedMaterial:Laya.BlinnPhongMaterial = meshSprite3D.meshRenderer.sharedMaterial
//Modify the high light color of the material to make it red at the height of the light
sharedMaterial.specularColor = new Laya.Vector4(1,0,0,1);
//Loading of high-light patches (similar to amplitude reflectors, or separate high-light patches)
Laya.Texture2D.load("res/layabox.png",Laya.Handler.create(this,function(t:Laya.Texture2D):void{
     sharedMaterial.specularTexture = t;
}));
```


Compiling the above code, (Figure 3) using material highlight color and highlight mapping, the effect is better. (Fig. 4) The default white highlight of the lamp is used, and the effect is general.

![3](/zh/2.x/layaair-ts/3d-beginners-textures-3-deafa0b8.png)(Fig. 3) </br>

![4](/zh/2.x/layaair-ts/3d-beginners-textures-4-583536a5.png)(Fig. 4) </br>



### Environmental Color and Mapping

Ambient color, like lighting environment color, is a color fusion dyeing of material to make the material tend to a certain color tone, at the same time, it can also brighten the material to simulate the luminous effect of the light box.

Modify the code in the Quick Open 3D Tour course as follows (Fig. 6):


```typescript

//Add 3D scene
var scene:Laya.Scene3D = Laya.stage.addChild(new Laya.Scene3D()) as Laya.Scene3D;
//Sets the color of the environment, highlights the model
scene.ambientColor = new Laya.Vector3(0.5,0.5,0.5);
```


![5](/zh/2.x/layaair-ts/3d-beginners-textures-5-9b5f53cc.png)(Fig. 5) Material without ambient color under fixed light</br>

![6](/zh/2.x/layaair-ts/3d-beginners-textures-6-a1740ec8.png)(Fig. 6) Material brightening with ambient color under fixed lighting</br>



### Reflection Mapping

Custom Reflection. We usually use a set of box texture mapping TextureCube, which wraps the whole model and simulates the effect of the surrounding environment reflected on the model.

Reflective mapping display effect is also related to albedoColor, renderMode rendering mode.

Rendering mode must be changed to double-sided opacity to display the Reflective Map (StandardMaterial. RENDERMODE_OPAQUE).

The higher the albedoColor value, the smaller the reflection mapping effect and the stronger the diffuse reflection mapping effect. It can be adjusted according to the actual model material effect, such as water surface, mirror surface and metal surface, which can adjust different reflectivity to meet the demand.

Modify the code in the "Quick Open 3D Tour" course as follows. To better observe the reflection effect, use a spherical model. After operation, the effect can be obtained (Figure 7):


```typescript

//Add Direction Light
var directionLight:Laya.DirectionLight = this.scene.addChild(new Laya.DirectionLight()) as Laya.DirectionLight;
directionLight.color = new Laya.Vector3(1, 1, 1);
directionLight.transform.worldMatrix.setForward(new Laya.Vector3(0, -100, 0));
//Set Environment Light color
scene.ambientColor = new Laya.Vector3(0.5, 0.5, 0.5);
//Add Custom Model
var sphere:Laya.MeshSprite3D = this.scene.addChild(new Laya.MeshSprite3D(new Laya.SphereMesh(1))) as Laya.MeshSprite3D;
sphere.transform.translate(new Laya.Vector3(0,1,-3));
//Sphere rotation
Laya.timer.loop(10,this,function():void{
		sphere.transform.rotate(new Vector3(0,1,0),true,false)
	});
//Create Materials
var material:Laya.PBRSpecularMaterial = new Laya.PBRSpecularMaterial();
//Create a two-dimensional recognizance barbature diagram
Laya.Texture2D.load("res/layabox.png",Laya.Handler.create(this,function(text:Laya.Texture2D):void{
				material.albedoTexture = text;
			})); 	
//Get reflective pixmap (as in 360 panorama packages)
Laya.TextureCube.load("h5/LayaScene_test/Assets/1v1Scene/NewCubemap.ltc",Laya.Handler.create(this,function(cube:Laya.TextureCube):void{
		//Set reflective tabs
		scene.customReflection = cube;
		//Set the reflectivity of the reflective patch
		scene.reflectionIntensity = 1;
	}));
//Set rendering mode to opacity (otherwise, no reflective patches can be displayed)
material.renderMode =Laya.PBRSpecularMaterial.RENDERMODE_OPAQUE
//Reduction of reflectivity of material and increased reflection of reflective patches
material.albedoColor=new Laya.Vector4(0.1,0.1,0.1,0);

//To model material
sphere.meshRenderer.material = material;
```


![7](/zh/2.x/layaair-ts/3d-beginners-textures-7-bacd82b2.png)(Figure 7) Reflective mapping</br>



### normal map

Normal Texture plays a very important role in 3D. The precision of model performance is mainly affected by normal texture. It can simulate the details of high-precision and high-area models, and greatly improve the quality of game pictures. Of course, if normal mapping is used, the performance requirements of hardware will be improved accordingly.

Normal mapping is provided for art designers. They make it by two methods. One is the normal mapping of High-Model baking low-model using in 3D production software. The other is the normal mapping of diffuse reflection mapping transformed into normal mapping through some tools. The workload is small, but the effect is slightly worse than that of baking method. The normal mapping effect is shown in Figure 8. It is converted from diffuse reflection mapping.

![8](/zh/2.x/layaair-ts/3d-beginners-textures-8-1356bd85.png)(Figure 8)</br>


If you need to use normal mapping in the development process, you should pay attention to the following issues:

1. Normal mapping has certain requirements for model data, if there is no tangent information on the model, it will not produce the effect of normal concave and convex. For example, the various Mesh mesh types BoxMesh, Sphere Mesh, Cylinder Mesh included in LayaAir 3D engine do not have tangent information, even if normal mapping is used, they will not show concave and convex in the view.

2. If you need to use normal mapping, and the model is exported through the unit plug-in of LayaAir, you should be careful not to check the "ignore tangent" option when setting up Mesh Setting grid, such as (Figure 9).

![9](/zh/2.x/layaair-ts/3d-beginners-textures-9-bfaf06c1.png)(Fig. 9) </br>

3. If normal mapping is needed, lighting must be used in game scenes, otherwise the model will not produce concave and convex effect.

We create a Cube model from Unity3D (the model created in Unity has tangent information), assign diffuse reflection map and normal map, then export data with LayaAir plug-in and use it. Normal map will also be automatically loaded into the model. Modify the code in "Quick Open 3D Tour" course as follows. After compiling and running, see the concave and convex effect (Figure 10).


```typescript

Laya.Scene3D.load("h5/LayaScene_test_Light/test_Light.ls",Laya.Handler.create(this,function(s:Laya.Scene3D):void{
	var scene:Laya.Scene3D = Laya.stage.addChild(s)as Laya.Scene3D;
	//Also code to load a line tab
	//Get meshSprite3D from the model
	//var meshSprite3D:Laya.MeshSprite3D=s.getChildByName("Cube") as Laya.MeshSprite3D;
	//Examples of material from which to get models
   // var material:Laya.PBRSpecularMaterial=meshSprite3D.meshRenderer.material as Laya.PBRSpecularMaterial;
    //Add a line to the material
//Laya.Texture2D.load("layaScene_box/Assets/texture/layabox_normal.png",Laya.Handler.create(this,function(text:Laya.Texture2D):void{
   // material.normalTexture= text;
// }));
}));
```


![10](/zh/2.x/layaair-ts/3d-beginners-textures-10-5b26cf0a.png)(Fig. 10) Normal mapping</br>



### Exported Material File. lmat Modification

Through the understanding of the material properties of light and color and mapping, we understand how to modify the material properties and mapping of objects through code, flexible to control the desired effect.

However, at present, the effect of art is basically achieved through the unit editor, and then export data for use. At present, layaair 3D engine is being improved, and because of the characteristics of H5 game engine, all material types and attributes in unity cannot be fully included, so the effect in unity will be different from that in actual games.

In future versions, we will use plug-ins to create a dedicated LayaAir standard material in Unity for developers to use, so that the effect of the art produced in Unity is exactly the same as that of the game, which is convenient for developers to use.

So during the waiting period, how can we modify and achieve some artistic effects? In Unity, every material will generate. lmat file when it is exported. We can modify the material. lmat file to adjust the art effect.

For example, we use the following code to load a scene, and then use the lighting settings to achieve the night effect (Figure 11).


```typescript

Laya.Scene3D.load("h5/LayaScene_test_Light/test_Light.ls",Laya.Handler.create(this,function(s:Laya.Scene3D):void{
    //Add Scene
	var scene:Laya.Scene3D = Laya.stage.addChild(s) as Laya.Scene3D;
	//Set Environment Light Dark Blue
	scene.ambientColor = new Laya.Vector3(0.2,0.2,1);

    //Get the scene light.
	var light:Laya.DirectionLight = scene.getChildByName("Directional light") as Laya.DirectionLight;
	//Set the lights to be dark
	light.color = new Laya.Vector3(0.5,0.5,0.5);
}));
```


![11](/zh/2.x/layaair-ts/3d-beginners-textures-11-ea97b903.png)(FIG. 11) </br>

According to the figure above, if we need to change the "Love" model into the brightness of the light box, it is relatively difficult to modify the corresponding material file by code. lmat, open the material file to observe, we can find that the material file is stored in a variety of light color attributes and maps (Figure 12). We modify the environmental light color of the cover material to "1.5, 1.2, 1.2". You can see the effect by refreshing the web page file, and the model brightens up to achieve the effect of the light box (Figure 13).

![12](/zh/2.x/layaair-ts/3d-beginners-textures-12-3a8389d5.png)(Fig. 12) </br>

![13](/zh/2.x/layaair-ts/3d-beginners-textures-13-54dce2b8.png)(FIG. 13) </br>

Through the above methods, we can adjust the various material attributes in the scene to achieve the desired effect of art. Of course, we are looking forward to the LayaAir exclusive material in Unity, editing directly in Unity and the final effect of the game.
