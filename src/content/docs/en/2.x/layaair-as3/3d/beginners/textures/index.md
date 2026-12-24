---
title: "Material, Light, Color and Mapping of LayaAir3D"
description: "LayaAir 2.x tutorial on Material, Light, Color and Mapping of LayaAir3D."
slug: "layaair-as3/3d/beginners/textures"
draft: true
---

### Material Light and Color and Mapping Properties

Standard material attributes are similar to light color attributes of lighting, which are reflected in diffuse reflection, highlight and environmental color attributes, but the material includes more complete and more convenient to adjust the artistic effects of objects, mainly including reflectivity, diffuse reflection color and diffuse reflection mapping, highlight and highlight mapping, environmental color and reflection mapping, normal concave and convex mapping. Let's go through these properties in detail.



#### reflectivity

Albedo Color mainly reflects the brightness and color of the material. The higher the value, the brighter the material.

The value of reflectance is a four-dimensional vector. Look at the following code. The four elements in the vector represent red, green, blue and transparent alpha.

Transparent albedo color effect is percentages, 0 is transparent, 1 is opaque. If it needs to be set to translucent or transparent display, only adjusting the reflectance is not enough, but also setting the material's rendering mode as mixed type to achieve the goal (Figure 1).

Modify the code in the Quick Open 3D Tour course to get the effect of Figure 1 as follows:


```java

	//Create Standard Materials
	var material:BlinnPhongMaterial = new BlinnPhongMaterial();
	//Create a two-dimensional recognizance barbature diagram
    Texture2D.load("h5/res/layabox.png",Handler.create(this,function(text:Texture2D):void{
  		material.albedoTexture = text;
    }));
	//Transparency can only be achieved if the Rendering mode is set to be a transparent mix type
	//Set the material blue dye and 30% translucency
	material.albedoColor=new Vector4(1,1,1,0.3);
	//Rendering mode (values, etc., 5-13 mixed type, can also be set to see changes in effect)
	material.renderMode =BlinnPhongMaterial.RENDERMODE_TRANSPARENT;
	//A material for the box model.
	box.meshRenderer.material = material;
```


![Picture 1](/zh/2.x/layaair-ts/3d-beginners-textures-1-537fb079.png)<br>(Fig. 1) Reflectivity dye and transparency  







#### Diffuse Reflective Color and Diffuse Reflective Mapping

The albedo color refers to the single color of the material itself, which can be called the inherent color of the object in the art industry. The albedo texture refers to the inherent texture images of materials, such as wood texture images, brick wall texture images.

The most frequently used in the game is diffuse mapping. The most workload in the game art mapping is diffuse mapping, which can basically reflect the basic texture of objects.

Diffuse reflection color and mapping can also be mixed in LayaAir 3D engine. They have a fusion effect. Diffuse reflection color can dye the illumination surface of the model (the backlight surface will not change). It is similar to the diffuse light source color of the lamp, and produces a more holistic hue (Figure 2).

Modify the code in "Quick Open 3D Tour" course as follows, create a blue diffuse reflection color, bluer by the light surface, see (Figure 2) effect:


```java

	//Add directional light (light colours are combined with material colours, so the light color is black and white and grey and cannot be over-exposed)
	var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
	directionLight.color = new Vector3(0.6, 0.6, 0.6);
	directionLight.transform.worldMatrix.setForward(new Vector3(10, -10, 0));
	scene.ambientColor = new Vector3(0.5,0.5,0.5);

	//Create Standard Materials
	var material:BlinnPhongMaterial = new BlinnPhongMaterial();
 	//Create a two-dimensional recognizance barbature diagram
Texture2D.load("h5/res/layabox.png",Handler.create(this,function(text:Texture2D):void{
	material.albedoTexture = text;
	//Sets the color of the material transfluent reflection
	material.albedoColor = new Vector4(0.5,0.5,2,1);
}));
	//A material for the box model.
	box.meshRenderer.material = material;
```


![Picture 2](/zh/2.x/layaair-ts/3d-beginners-textures-2-6c5f7b1b.png)<br> (Figure 2) Diffuse reflection color and texture mixing



#### Highlight color and highlight mapping

Specular color is the same as that of light. It refers to the high-light color produced at the corner of the model object or at the light source.

The highlights on the model are affected by both the light and material highlights. If the highlights without light or light are black, the highlights on the model will not appear even if the highlights and highlights are mapped on the material.

Specular Texture is a 2D texture image. The pixel color in the image represents the highlight color and brightness of the corresponding model. The brighter the pixel color is, the brighter the model at the pixel is.

Of course, high-light color and high-light mapping can be used at the same time, the effect may be better, developers can repeatedly test, adjust the desired effect.

Modify the code in "Quick Open 3D Tour" course, load a truck in the scene, observe the use of highlight, highlight mapping, and compare it with the default use of only light highlight, the code is as follows


```java


  //Get Models
  var meshSprite3D:MeshSprite3D=role3D.getChildAt(0).getChildAt(0) as MeshSprite3D;
  //Retrieving shared material from models
  var sharedMaterial:BlinnPhongMaterial = meshSprite3D.meshRenderer.sharedMaterial
  //Modify the high light color of the material to make it red at the height of the light
  sharedMaterial.specularColor = new Vector4(1,0,0,1);
  //Loading of high-light patches (similar to amplitude reflectors, or separate high-light patches)
  Texture2D.load("h5/res/layabox.png",Handler.create(this,function(text:Texture2D):void{
      sharedMaterial.specularTexture = text;
  }));
```

Compiling the above code, (Figure 3) using material highlight color and highlight mapping, the effect is better. (Fig. 4) The default white highlight of the light is used only, and the effect is general.

![Picture 3](/zh/2.x/layaair-ts/3d-beginners-textures-3-deafa0b8.png)<br>(Figure 3)



![Picture 4](/zh/2.x/layaair-ts/3d-beginners-textures-4-583536a5.png)<br> (Figure 4)



#### Environmental color

Ambient Color (ambient color) is a color fusion dyeing of the material in the scene, which makes the material tend to a certain color tone. At the same time, it can brighten the material, simulate the sky tone and light intensity.

Modify the code in the Quick Open 3D Tour course as follows (Fig. 6):


```java

//Add 3D scene
var scene:Scene3D = Laya.stage.addChild(new Scene3D()) as Scene3D;
//Sets the color of the environment, highlights the model
scene.ambientColor = new Vector3(0.5,0.5,0.5);
```


![Picture 5](/zh/2.x/layaair-ts/3d-beginners-textures-5-9b5f53cc.png)<br> (Fig. 5) Scene without ambient color under fixed light

![Picture 6](/zh/2.x/layaair-ts/3d-beginners-textures-6-a1740ec8.png)<br> (Fig. 6) Under fixed lighting, the scene is brightened with ambient color.



#### Reflection Mapping

Custom Reflection. We usually use a set of box texture mapping TextureCube, which wraps the whole model and simulates the effect of the surrounding environment reflected on the model.

Reflective mapping display effect is also related to albedoColor, renderMode rendering mode.

Rendering mode must be changed to double-sided opacity to display the Reflective Map (RENDERMODE_OPAQUE).

The higher the albedoColor value, the smaller the reflection mapping effect and the stronger the diffuse reflection mapping effect. It can be adjusted according to the actual model material effect, such as water surface, mirror surface and metal surface, which can adjust different reflectivity to meet the demand.

Modify the code in the "Quick Open 3D Tour" course as follows. To better observe the reflection effect, use a spherical model. After operation, the effect can be obtained (Figure 7):


```java

//Add Direction Light
var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
directionLight.color = new Vector3(0.6, 0.6, 0.6);
directionLight.transform.worldMatrix.setForward(new Vector3(0, -100, 0));
//Set Environment Light Colours for the scene
scene.ambientColor = new Vector3(0.5,0.5,0.5);
//Create a ball
var sphere:MeshSprite3D = scene.addChild(new MeshSprite3D(new SphereMesh(1)))as MeshSprite3D;
	sphere.transform.translate(new Vector3(0,1,-3))
	Laya.timer.loop(10,this,function():void{
		sphere.transform.rotate(new Vector3(0,1,0),true,false)
	});
//Create Materials
var material:PBRSpecularMaterial = new PBRSpecularMaterial();
//Create a two-dimensional recognizance barbature diagram
Texture2D.load("h5/res/layabox.png",Handler.create(this,function(text:Texture2D):void{
				material.albedoTexture = text;
			})); 	
//Get reflective pixmap (as in 360 panorama packages)
TextureCube.load("h5/LayaScene_test/Assets/1v1Scene/NewCubemap.ltc",Handler.create(this,function(cube:TextureCube):void{
		//Set reflective tabs
		scene.customReflection = cube;
		//Set the reflectivity of the reflective patch
		scene.reflectionIntensity = 1;
	}));
//Set rendering mode to opacity (otherwise, no reflective patches can be displayed)
material.renderMode =PBRSpecularMaterial.RENDERMODE_OPAQUE
//Reduction of reflectivity of material and increased reflection of reflective patches
material.albedoColor=new Vector4(0.1,0.1,0.1,0);

//To model material
sphere.meshRenderer.material = material;
```


![Picture 7](/zh/2.x/layaair-ts/3d-beginners-textures-7-bacd82b2.png)<br> (Figure 7) Reflective mapping



#### normal map

Normal Texture plays a very important role in 3D. The precision of model performance is mainly affected by normal texture. It can simulate the details of high-precision and high-area models, and greatly improve the quality of game pictures. Of course, if normal mapping is used, the performance requirements of hardware will be improved accordingly.

Normal mapping is provided for art designers. They make it by two methods. One is the normal mapping of High-Model baking low-model using in 3D production software. The other is the normal mapping of diffuse reflection mapping transformed into normal mapping through some tools. The workload is small, but the effect is slightly worse than that of baking method. The normal mapping effect is shown in Figure 8. It is converted from diffuse reflection mapping.

![Photo 8](/zh/2.x/layaair-ts/3d-beginners-textures-8-1356bd85.png)<br>(figure 8) 




If you need to use normal mapping in the development process, you should pay attention to the following issues:

1. Normal mapping has certain requirements for model data, if there is no tangent information on the model, it will not produce the effect of normal concave and convex. For example, the various Mesh mesh types BoxMesh, Sphere Mesh, Cylinder Mesh included in LayaAir 3D engine do not have tangent information, even if normal mapping is used, they will not show concave and convex in the view.

2. If you need to use normal mapping, and the model is exported through the unit plug-in of LayaAir, you should be careful not to check the "ignore tangent" option when setting up Mesh Setting grid, such as (Figure 9).

![Photo 9](/zh/2.x/layaair-ts/3d-beginners-textures-9-bfaf06c1.png)<br> (Figure 9)

3. If normal mapping is needed, lighting must be used in game scenes, otherwise the model will not produce concave and convex effect.



We create a Cube model from Unity3D (the model created in Unity has tangent information), assign diffuse reflection map and normal map, then export data with LayaAir plug-in and use it. Normal map will also be automatically loaded into the model. Modify the code in "Quick Open 3D Tour" course as follows. After compiling and running, see the concave and convex effect (Figure 10).


```java

//Create scenes from unity
Scene3D.load("h5/LayaScene_test_Light/test_Light.ls",Handler.create(this,function(s:Scene3D):void{
	var scene:Scene3D = Laya.stage.addChild(s)as Scene3D;
	//Also code to load a line tab
	//Get meshSprite3D from the model
	//var meshSprite3D:MeshSprite3D=s.getChildByName("Cube") as MeshSprite3D;
	//Examples of material from which to get models
    //var material:PBRSpecularMaterial=meshSprite3D.meshRenderer.material as PBRSpecularMaterial;
    //Add a line to the material
 //Texture2D.load("layaScene_box/Assets/texture/layabox_normal.png",Handler.create(this,function(text:Texture2D):void{
    //material.normalTexture= text;
// }));
}));
			
```


![Photo 10](/zh/2.x/layaair-ts/3d-beginners-textures-10-5b26cf0a.png)<br> (Fig. 10) Normal mapping



### Exported Material File. lmat Modification

Through the understanding of the material properties of light and color and mapping, we understand how to modify the material properties and mapping of objects through code, flexible to control the desired effect.

However, at present, the effect of art is basically achieved through the unit editor, and then export data for use. Because LayaAir 3D engine is being perfected at present, and because of the characteristics of H5 game engine, it can not completely include all material types and attributes in unit, so the effect in unit will be different from that in actual game.

In future versions, we will use plug-ins to create a dedicated LayaAir standard material in Unity for developers to use, so that the effect of the art produced in Unity is exactly the same as that of the game, which is convenient for developers to use.

So during the waiting period, how can we modify and achieve some artistic effects? In Unity, every material will generate. lmat file when it is exported. We can modify the material. lmat file to adjust the art effect.

For example, we use the following code to load a scene, and then use the lighting settings to achieve the night effect (Figure 11).


```java

Scene3D.load("h5/LayaScene_test_Light/test_Light.ls",Handler.create(this,function(s:Scene3D):void{
	var scene:Scene3D = Laya.stage.addChild(s)as Scene3D;
	//Set Environment Light Dark Blue
	scene.ambientColor = new Vector3(0.2,0.2,1);

    //Get the scene light.
	var light:DirectionLight = scene.getChildByName("Directional light") as DirectionLight;
	//Set the lights to be dark
	light.color = new Vector3(0.5,0.5,0.5);
}));

```

![Picture 11](/zh/2.x/layaair-ts/3d-beginners-textures-11-ea97b903.png)<br> (Figure 11)

According to the figure above, if you need to change the "Love" model into the brightness of the light box, it is relatively difficult to modify the corresponding material file by code. lmat, open the material file to observe, you can find that the material file is stored in a variety of light color attributes and maps (Figure 12). We modify the environmental light color of the cover material to "1.5, 1.2, 1.2", brush. The effect can be seen in the new web page file, and the model brightens up to achieve the effect of the light box (Figure 13).

![Picture 12](/zh/2.x/layaair-ts/3d-beginners-textures-12-3a8389d5.png)<br> (Figure 12)

![Picture 13](/zh/2.x/layaair-ts/3d-beginners-textures-13-54dce2b8.png)<br> (Figure 13)

Through the above methods, we can adjust the various material attributes in the scene to achieve the desired effect of art. Of course, we are looking forward to the LayaAir exclusive material in Unity, editing directly in Unity and the final effect of the game.
