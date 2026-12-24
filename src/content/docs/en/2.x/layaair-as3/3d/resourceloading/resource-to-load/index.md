---
title: "Resource loading"
description: "LayaAir 2.x tutorial on Resource loading."
slug: "layaair-as3/3d/resourceloading/resource-to-load"
draft: true
---

##### *version :2.0.1beta   Update:2019-3-19*

After talking about various types of resources, let's actually load these resources. This example address（[Deco Address](https://layaair.ldc.layabox.com/demo2/?language=ch&category=3d&group=Resource&name=LoadResourceDemo));

### Single resource loading

#### 1. Scenario loading

Scene3D. load method is used when loading a single scene.


```typescript

//3d scenes loaded
Scene3D.load("res/TerrainScene/XunLongShi.ls",Handler.create(null,function(scene:Scene3D):void {
    //Loaded to Scene3d
    Laya.stage.addChild(scene);
    //Get the camera.
    var camera:Camera = scene.getChildByName("Main Camera") as Camera;
    //Clear the camera tags.
	camera.clearFlag = BaseCamera.CLEARFLAG_SKY;
    
    //Add Light
    var directionLight:DirectionLight = scene.addChild(new DirectionLight()) as DirectionLight;
    directionLight.color = new Vector3(1, 1, 1);
    directionLight.transform.rotate(new Vector3( -3.14 / 3, 0, 0));
}));
```


View the effect after loading (Figure 1).

![](/zh/2.x/layaair-ts/3d-resourceloading-resource-to-load-1-1fa1a0e0.png)<br> (picture 1)

#### 2. Material loading

We use the BaseMaterial. load method when loading a single material. In this example, we loaded a sky box to add to the example camera above.


```typescript

//Material Load
BaseMaterial.load("res/threeDimen/skyBox/skyBox2/skyBox2.lmat", Handler.create(null, function(mat:BaseMaterial):void {
    //camera.skyboxMaterial = mat;
    //A Sky Renderer to get the camera
    var skyRenderer:SkyRenderer = camera.skyRenderer;
    //Creates the mesh of the sky box
    skyRenderer.mesh = SkyBox.instance;
    //Set the sky box material
    skyRenderer.material = mat;
}));
```


Take a look at the effect (Figure 2).

![](/zh/2.x/layaair-ts/3d-material-material-loading-1-2cda8f35.png)<br> (Figure 2)

#### 3. Texture loading

Load a single texture using the texture2d.load method. Here we create a cube and set the loaded texture to its texture. This operation is actually the same as that of a simple 3D example.


```typescript

//Load Textures
Texture2D.load("res/threeDimen/texture/earth.png", Handler.create(null, function(tex:Texture2D):void {
    //Use texture
    var earth1:MeshSprite3D = scene.addChild(new MeshSprite3D(PrimitiveMesh.createSphere(5, 32, 32))) as MeshSprite3D;
    earth1.transform.translate(new Vector3(10, 20, -8));

    var earthMat:BlinnPhongMaterial = new BlinnPhongMaterial();
    earthMat.albedoTexture = tex;
    earthMat.albedoIntensity = 1;
    earth1.meshRenderer.material = earthMat;
}));
```


The effect is as follows (Figure 3):

![](/zh/2.x/layaair-ts/3d-resourceloading-resource-to-load-3-0ea19b8c.png) < br > (fig. 3)

#### 4. Grid loading

Mesh.load method for single grid loading.


```typescript

//Load Mesh
Mesh.load("res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/LayaMonkey-LayaMonkey.lm", Handler.create(null, function(mesh:Mesh):void {
    var layaMonkey:MeshSprite3D = sprite3D.addChild(new MeshSprite3D(mesh)) as MeshSprite3D;
    layaMonkey.transform.localScale = new Vector3(4, 4, 4);
    layaMonkey.transform.rotation = new Quaternion(0.7071068, 0, 0, -0.7071067);
    layaMonkey.transform.translate(new Vector3(0, 0, 7));
}));
```


The effect after loading (Figure 4):

![](/zh/2.x/layaair-ts/3d-resourceloading-resource-to-load-4-3da8204d.png)<br> (Figure 4)

#### 5. Preset loading

For a single default load, we use the Sprite3D. load method.


```typescript

//Load the elves.
Sprite3D.load("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh", Handler.create(null, function(sp:Sprite3D):void {
    var layaMonkey2:Sprite3D = scene.addChild(sp) as Sprite3D;
    layaMonkey2.transform.localScale = new Vector3(4, 4, 4);
    layaMonkey2.transform.translate(new Vector3(-10, 13, 0));
}));
```


Effect after loading (Fig. 5):

![](/zh/2.x/layaair-ts/3d-resourceloading-resource-to-load-5-8a21ffb6.png)<br> (Fig. 5)

#### 6. Animation loading

Single animation loading, the role used in this example is exported with animation information, after the export we delete`.lh`The information related to animation in the file is only used for demonstration. This can be used to replace skeletal animation in later use.


```typescript

//Loading fat elves.
Sprite3D.load("res/threeDimen/skinModel/BoneLinkScene/PangZiNoAni.lh", Handler.create(null, function(sp:Sprite3D):void {
    pangzi = scene.addChild(sp) as Sprite3D;
    pangzi.transform.localScale = new Vector3(4, 4, 4);
    pangzi.transform.translate(new Vector3(-20, 13, 0));
    //Get Animated Component
    pangziAnimator = pangzi.getChildAt(0).getComponent(Animator) as Animator;
    //AnimationClip's load is to be placed after Avatar's load is complete.
    AnimationClip.load("res/threeDimen/skinModel/BoneLinkScene/Assets/Model3D/PangZi-Take 001.lani", Handler.create(null, function(aniClip:AnimationClip):void {
        //Create Action Status
        var state1:AnimatorState = new AnimatorState();
        //Action Name
        state1.name = "hello";
        //Action Play Start Time
        state1.clipStart = 0 / 581;
        //Action Playend Time
        state1.clipEnd = 581 / 581;
        //Set Action
        state1.clip = aniClip;
        //Set Action Cycle
        state1.clip.islooping = true;
        //Add an action state to the animation component
        pangziAnimator.addState(state1);
        //Play Action
        pangziAnimator.play("hello");
    }));
}));
```


![](/zh/2.x/layaair-ts/3d-resourceloading-resource-to-load-6-89feba59.gif) < br > (fig. 6)

### Bulk preload resources

Scene. load () is an example of asynchronous loading of resources. Sometimes 3D resources are large and need to be preloaded to improve the first screen experience. At this point, we can preload with a loader.

2-D Game Resources We Use**Laya. loader. load ()**Method preloading, and 3D resources must use Laya. loader. create (). After loading, we can use the**LAYA. Loader. Getres()**This method captures the resources that have been loaded. Please refer to the related[API Description](/docs/en/2.x/api/LoaderManager.html)。


```typescript

......
//Batch preloading method
public function PreloadingRes() {
    //Preload All Resources
    var resource:Array = ["res/threeDimen/scene/TerrainScene/XunLongShi.ls",
                          "res/threeDimen/skyBox/skyBox2/skyBox2.lmat",
                          "res/threeDimen/texture/earth.png",                      "res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/LayaMonkey-LayaMonkey.lm",
                          "res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh", 
                          "res/threeDimen/skinModel/BoneLinkScene/PangZiNoAni.lh",
                          "res/threeDimen/skinModel/BoneLinkScene/Assets/Model3D/PangZi-Take 001.lani",];
    Laya.loader.create(resource, Handler.create(this, onPreLoadFinish));
}

public function onPreLoadFinish() {
    //Initialize 3D scenes
    _scene = Laya.stage.addChild(Loader.getRes("res/threeDimen/scene/TerrainScene/XunLongShi.ls")) as Scene3D;

    //Get the camera
    var camera:Camera = _scene.getChildByName("Main Camera") as Camera;
    //Set camera clearly marked and use sky
    camera.clearFlag = BaseCamera.CLEARFLAG_SKY;
    //Adjust camera position
    camera.transform.translate(new Vector3(0, 45, -60));
    camera.transform.rotate(new Vector3(0, 180, 0), false, false);
    //Camera Perspective Control Component (Script)
    camera.addComponent(CameraMoveScript);

    //Add Light
    var directionLight:DirectionLight = _scene.addChild(new DirectionLight()) as DirectionLight;
    //Light color
    directionLight.color = new Vector3(1, 1, 1);
    directionLight.transform.rotate(new Vector3(-3.14 / 3, 0, 0));

    //Use material
    var skyboxMaterial:BaseMaterial = Loader.getRes("res/threeDimen/skyBox/skyBox2/skyBox2.lmat") as BaseMaterial;
    var skyRenderer:SkyRenderer = camera.skyRenderer;
    skyRenderer.mesh = SkyBox.instance;
    skyRenderer.material = skyboxMaterial;

    //Activate subpoints in the scene
    (_scene.getChildByName('Scenes').getChildByName('HeightMap') as MeshSprite3D).active = false;
    (_scene.getChildByName('Scenes').getChildByName('Area') as MeshSprite3D).active = false;

    //Use texture
    var earth1:MeshSprite3D = _scene.addChild(new MeshSprite3D(PrimitiveMesh.createSphere(5, 32, 32))) as MeshSprite3D;
    earth1.transform.translate(new Vector3(10, 20, -8));

    var earthMat:BlinnPhongMaterial = new BlinnPhongMaterial();
    earthMat.albedoTexture = Loader.getRes("res/threeDimen/texture/earth.png") as Texture2D;
    earthMat.albedoIntensity = 1;
    earth1.meshRenderer.material = earthMat;

    //Get Mesh Resource
    var mesh:Mesh = Loader.getRes("res/threeDimen/skinModel/LayaMonkey/Assets/LayaMonkey/LayaMonkey-LayaMonkey.lm") as Mesh;
    //Set up the Mesh resource for elves
    var layaMonkey:MeshSprite3D = _scene.addChild(new MeshSprite3D(mesh)) as MeshSprite3D;
    layaMonkey.transform.localScale = new Vector3(4, 4, 4);
    layaMonkey.transform.rotation = new Quaternion(0.7071068, 0, 0, -0.7071067);
    layaMonkey.transform.translate(new Vector3(0, 3, 7));

    //Use the elves.
    var sp:Sprite3D = Loader.getRes("res/threeDimen/skinModel/LayaMonkey/LayaMonkey.lh") as Sprite3D;
    var layaMonkey2:Sprite3D = _scene.addChild(sp) as Sprite3D;
    layaMonkey2.transform.localScale = new Vector3(4, 4, 4);
    layaMonkey2.transform.translate(new Vector3(-10, 13, 0));

    //Use the elves.
    pangzi = Loader.getRes("res/threeDimen/skinModel/BoneLinkScene/PangZiNoAni.lh") as Sprite3D;
    pangzi = _scene.addChild(pangzi) as Sprite3D;
    pangzi.transform.localScale = new Vector3(4, 4, 4);
    pangzi.transform.translate(new Vector3(-20, 13, 0));
    //Get Animated Component
    pangziAnimator = pangzi.getChildAt(0).getComponent(Animator) as Animator; 

    var pangAni:AnimationClip = Loader.getRes("res/threeDimen/skinModel/BoneLinkScene/Assets/Model3D/PangZi-Take 001.lani") as AnimationClip;
    //Create Action Status
    var state1:AnimatorState = new AnimatorState();
    //Action Name
    state1.name = "hello";
    //Action Play Start Time
    state1.clipStart = 0 / 581;
    //Action Playend Time
    state1.clipEnd = 581 / 581;
    //Set Action
    state1.clip = pangAni;
    //Set Action Cycle
    state1.clip.islooping = true;
    //Add an action state to the animation component
    pangziAnimator.addState(state1);
    //Play Action
    pangziAnimator.play("hello");
}
......
```


Display effect:

![](/zh/2.x/layaair-ts/3d-resourceloading-resource-to-load-7-24bf4e26.png)<br> (fig. 7)

**Tips:**In the project, we usually use the loader, which can manage the resources well.
