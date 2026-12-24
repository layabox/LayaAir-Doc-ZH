---
title: "LayaAir3D mouse interaction"
description: "LayaAir 1.x documentation for LayaAir3D mouse interaction."
slug: "layaair-ts/3d/beginners/mouse"
---

### Mouse interaction overview

In the LayaAir2D engine, 2D display objects have mouse events for us to use, writing logic is simple and convenient. In the LayaAir 3D engine does not achieve this function, 3D space is more complex, display objects in space depth, distance, stacking, cutting, father son relationship, and the space is constantly changing. Therefore, the 3D engine uses a collision device, layer and physical ray detection, collision information in the way of mouse judgment, let us first to understand their concepts and functions.



#### Collider

Collider is a physical component that can be added to a 3D display object and is mainly used for collision detection of objects in 3D space. According to the shape of the 3D display object, it is also divided into different types.

The LayaAir3D engine now supports three types of colliders : **SphereCollider**，**BoxCollider**，**MeshCollider**. From **Collision Detection Accuracy** and **Consumption Performance** Low to High SphereCollider-BoxCollider-MeshCollider; Choose the appropriate collider that your game development needs.

Here's how to add a collider component to a 3D display object:

Tips：The collider must be added to the MeshSprite3D type display object and cannot be added to the Sprite3D object, otherwise it will fail.

```typescript
/**
* Add a crasher component to the 3D elves.
* BoxCollider: Box Collider
* SphereCollider: Ball Collider
* MeshCollider: Grid Collider
*/
//Add a Mesh Collider component and get it
var meshCollider:Laya.MeshCollider=meshSprite3d1.addComponent(MeshCollider);
//Set mesh collator grid properties (other than undetectable)
meshCollider.mesh=meshSprite3d1.meshFilter.sharedMesh;

//Add spherical collider components and get them
var sphereCollider:Laya.SphereCollider = meshSprite3d2.addComponent(SphereCollider);
//Set the center of the spherical collator
sphereCollider.center = meshSprite3d2.meshFilter.sharedMesh.boundingSphere.center.clone();
//Set the radius of the spherical collator
sphereCollider.radius = meshSprite3d2.meshFilter.sharedMesh.boundingSphere.radius;

//Add box collator
var boxCollider:Laya.BoxCollider =meshSprite3d3.addComponent(BoxCollider);
boxCollider.setFromBoundBox(meshSprite3d3.meshFilter.sharedMesh.boundingBox);		
```

Starts with Release 1.7.0 of the Export Plugin in Engine 1.7.12, and the Collider that is added to the 3D model in Unity can be exported and the engine automatically loaded. However, the Export of MeshCollider is not supported for the time being and will be refined in a subsequent version. 

With the addition of BoxCollider and SpheCollider to the model in Unity, the size of the collision box or ball can also be set according to the needs, which can be smaller or larger than the actual model, and subject to change of position and ease of logical processing by developers.

Tips: In the Unity editor, a 3D object can support multiple impactors, but the LayaAir export plugin (version 1.7.0) currently supports only the first impactor, which is noted by the developers. If you want to add multiple colliders to the model, you can break into multiple grid models at the time of modelling and add collisions to the subnet model for detection. In the subsequent version 1.7.13, we will support multiple impactors of 3D objects without a sub-grid.



#### Layer

There are 32 layers in the default scenario, and you can choose to throw the 3D sprite in any layer. On the camera, the camera can be trimmed according to the hierarchy; **used in collision detection to control which layer to collide, and what layer does not collide**。

Here's how to specify the 3D sprite layer:

```typescript
//Specify the 3D elf layer.
meshSprite3d1.layer = Layer.getLayerByNumber(10);
meshSprite3d2.layer = Layer.getLayerByNumber(13);
```



#### Ray

Ray is a data type, not a display object. It has the attributes of origin and direction.

In the game, because the view space is constantly changing, in order to simulate the position of the mouse in the 3D space, the LayaAir3D engine provides the camera Camera method of creating rays, which produces a ray perpendicular to the screen.

The camera creates a ray method as follows:

```typescript
//Light Initialization (must be initialized)
var ray:Laya.Ray = new Laya.Ray(Laya.Vector3.ZERO,Laya.Vector3.ZERO);
//Get Mouse in Screen Space
var point:Laya.Vector2 = new Laya.Vector2();
point.elements[0] = Laya.stage.mouseX;
point.elements[1] = Laya.stage.mouseY;
//Detailed design of the method of generating rays, which are captured by 2D coordinates and a vertical ray with the screen
camera.viewportPointToRay(point, ray);
```



#### Physical ray detection

When we were in the scene 3D display object created colliders, they set up (the default layer in the zeroth layer), and creates a ray, we can detect whether the intersection of physical ray, developers can own logic judgment according to requirements, such as the rat, and to create a standard pickup.

The physical ray detection we use the Physics physical, it provides us with two methods, the first method for collision detection to obtain the information of collision (rayCast), and obtain the collision detection (rayCastAll) for all collision information, they are static method, the developer can choose to use according to the demand, such as API (Figure 1)

 ![Figure 1](/zh/2.x/layaair-ts/3d-beginners-mouse-1-0f9d7b0c.png)<br>（Picture 1）



#### Collision information RayCastHit

The collision information of ray detection must be initialized before detection. If the ray intersects the 3D display object, the information of intersection object, intersection space position and intersected triangle vertex can be obtained from the RayCastHit attribute of collision information.

Sprite3D is the intersection of the 3D display object, if there is no intersection object is null.

Position is the spatial location of the point where the ray intersects the model.

The trianglePositions property is the array of vertices on the intersecting triangle. Of course, there must be a premise that the type of the collider must be MeshCollider, otherwise the vertex position attribute is 0.



### Example of mouse pick up

According to the above concepts and methods, we will make an example of mouse picking, according to the following steps:

1. Create several 3D objects in the scene, take three cars as an example, build the scene through unity and export it.

2. Setting up an instance of the Scene, and the scenario script control class SceneScript, and adding the script with addScript () when loading the scene.

3. Overwrite the script's `_start()` method, set the layer, create rays, collision information, and add a collider to the 3D item in the scene.

4. Rewrite scene rendering post-processing `_postRenderUpdate()` method (also can use frame cycle method), in the method to update the created ray, you can draw a vector reference line according to the ray origin to observe, and determine whether the ray and 3D objects intersect.

Tips: you can also use the script update method `_update()`, but the drawing reference line will not see the reference line of the mouse click position after the model. So we use the rendering method `_postRenderUpdate()`. It means that after rendering the scene, we will draw the vector reference line.

5. Adding a mouse click event, if you click the mouse and intersect with the 3D object, then we let the 3D object disappear and prompt access to information.

All the code is as follows:

```typescript
// Program entrance
class LayaAir3D {
    /**提示信息文本框**/
    public static  txt:Laya.Text;
    constructor() 
    {
        //Initialize Engine
        Laya3D.init(1000, 500,true);
        
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
        
        //Load 3D resources
        Laya.loader.create(["LayaScene_collider3D/collider3D.ls",
                            "LayaScene_truck/truck.lh",
                            "LayaScene_box/box.lh"],Laya.Handler.create(this,this.onComplete));
        
        //Create an information tip box
       LayaAir3D.txt=new Laya.Text();
        LayaAir3D.txt.text="还未获得汽车！！";
//		txt.text= "Not loaded!";
        LayaAir3D.txt.color="#ff0000";
        LayaAir3D.txt.bold=true;
        LayaAir3D.txt.fontSize=30;
        LayaAir3D.txt.pos(100,50);
        Laya.stage.addChild(LayaAir3D.txt);
    }

    private onComplete():void
    {
		//Add 3D scene
		var scene:Laya.Scene = Laya.loader.getRes("LayaScene_collider3D/collider3D.ls");
		Laya.stage.addChild(scene);
        //Add a control script for the scene
        scene.addScript(SceneScript);
    }
}
new LayaAir3D();
```

The script class SceneScript code is as follows:

**Tips: from the 1.7.10 version, update method and rendering of the scene itself (lateRender) postprocessing method was canceled, but the scene increases the script component control function, so it can pass through the script component in the final rendering method of executing _postRenderUpdate () to achieve the mouse drawing reference line.**


```typescript
class SceneScript extends Laya.Script 
{
    	private  scene:Laya.Scene;
		/**3D摄像机**/ 
		private  camera:Laya.Camera;
		/**用于鼠标检测的射线**/
		private  ray:Laya.Ray;
		/**画矢量线的3D显示对象**/
		private  phasorSprite3D:Laya.PhasorSpriter3D;
		/**碰撞信息**/
		private  rayCastHit:Laya.RaycastHit;	
		
		
		/**鼠标点击创建的3D对象**/
		public box:Laya.Sprite3D;
		/***获得的物品***/
		private  nameArray:Array<any>=[];

        constructor()
        {
            super()
        }

		/**
		 * Method to be implemented when overlaying 3D objects to load components
		 * @paramowner load 3D objects of this component
		 */	
		public _load(owner:any):void
		{
			//Retrieve the objects of the script
			this.scene=owner;
		}
        /**
		 * Implementation on first update after 3D objects overlaying the load component have been exaggerated
		 */	
		public _start(state:Laya.RenderState):void
		{
			//Create a camera (Wide Ratio, Close Cut, Remote Cut)
			this.camera= new Laya.Camera( 0, 0.1, 1000);
			this.camera.transform.position = new Laya.Vector3(1,7,10);
			this.camera.transform.rotate(new Laya.Vector3(-30,0,0),false,false);
			//Load to scene
			this.scene.addChild(this.camera);
			
			//Create a ray
			this.ray = new Laya.Ray(new Laya.Vector3(),new Laya.Vector3());
			//Create a vector 3D elf
			this.phasorSprite3D = new Laya.PhasorSpriter3D();
			//Create Collision Information
			this.rayCastHit =new Laya.RaycastHit();
			
			
			//Add component for 3D objects in the scene
			for(var i=this.scene.numChildren-1;i>-1;i--)
			{
				var meshSprite3D:Laya.MeshSprite3D=this.scene.getChildAt(i) as Laya.MeshSprite3D;
				//Add grid collator components
				var boxCollider:Laya.BoxCollider=meshSprite3D.addComponent(Laya.BoxCollider);
              	//Set box size for box collator (other than no size, cannot be detected by ray)
                boxCollider.setFromBoundBox(meshSprite3D.meshFilter.sharedMesh.boundingBox);
			}
			//Mouse click event echo
			Laya.stage.on(Laya.Event.MOUSE_DOWN,this,this.onMouseDown);
		}

        		/**
		 * Final stage of rendering execution
		 * @param state renders the parameters.
		 */		
		public _postRenderUpdate(state:Laya.RenderState):void
		{
			//Draw reference
			//Modified generation of ray data based on 2D mouse screens
//			camera.viewportPointToRay(new Laya.Vector2(Laya.stage.mouseX,Laya.stage.mouseY),ray);
			
			this.camera.viewportPointToRay(new Laya.Vector2(Laya.MouseManager.instance.mouseX,                                                    			Laya.MouseManager.instance.mouseY),this.ray);
			
			//Ray detection, latest object impactor information, maximum detection distance of 300 m, default detection level 0
			Laya.Physics.rayCast(this.ray,this.rayCastHit,300);			
			
			//Camera position.
			var position:Laya.Vector3=new Laya.Vector3(this.camera.position.x,
                                                       0, this.camera.position.z);
			//Start drawing vector 3D elves, type of linear
			this.phasorSprite3D.begin(Laya.WebGLContext.LINES, this.camera);
			//Draw reference lines based on the origin of the ray (for ease of observation, but vector lines are not the true path of the ray)
			this.phasorSprite3D.line(this.ray.origin, new Laya.Vector4(1,0,0,1), 
                                     position , new Laya.Vector4(1,0,0,1));
			
			//Draw a three-faced line if it's connected to the object
			if(this.rayCastHit.sprite3D)
			{ 
				//Get the top of the triangle from the collision information
				var trianglePositions:Array<any>= this.rayCastHit.trianglePositions;
				//Vector Draws Triangular Edges
				this.phasorSprite3D.line(trianglePositions[0], new Laya.Vector4(1,0,0,1),
                    trianglePositions[1], new Laya.Vector4(1,0,0,1));
				this.phasorSprite3D.line(trianglePositions[1], new Laya.Vector4(1,0,0,1),
                    trianglePositions[2], new Laya.Vector4(1,0,0,1));
				this.phasorSprite3D.line(trianglePositions[2], new Laya.Vector4(1,0,0,1),
                    trianglePositions[0], new Laya.Vector4(1,0,0,1));
			}
			
			//End Drawing
			this.phasorSprite3D.end();
		}
        /**
		 * Mouse Click Pick
		 */
		private onMouseDown():void
		{
			//Delete the model if the crash information is not empty
			if(this.rayCastHit.sprite3D)
			{
				//Remove model from scene
				this.scene.removeChild(this.rayCastHit.sprite3D);
				//Place model names in arrays
				this.nameArray.push(this.rayCastHit.sprite3D.name);
				//File hint information
				LayaAir3D.txt.text="你获得了汽车"+this.rayCastHit.sprite3D.name+
                    				"!，现有的汽车为："+this.nameArray;
				//Destruction of objects (if not destroyed, detectable)
				this.rayCastHit.sprite3D.destroy();
			}	
		}
}
```



Compile the code, you can get the following effect (Figure 2), click the mouse to get the car, and remove the car model from the scene.

 ![Figure 2](/zh/2.x/layaair-ts/3d-beginners-mouse-2-710ca275.gif)<br>（Picture 2）



### Create object by mouse

In the game, we also often use the mouse to control the placement of game items, such as the formation of games, placed in the ground building, role, props and so on.

The mouse placed objects and picking objects roughly the same method, also need to use Collider, ray, ray detection, collision information and other 3D elements and methods.

When creating objects, click the model ray and intersect it, we can get the click position through the collision information rayCastHit.position, and then place the created objects here. And when we create things, we use cloning, and developers pay attention to it.

In the example we used in picking up the box Collider in BoxCollider, create a sample we use a mesh Collider MeshCollider, it can obtain more accurate intersection triangles vertex model, method for rayCastHit.trianglePositions, according to the vertex position we can draw it for observation!

The reference code is as follows:

```typescript
// Program entrance
class LayaAir3D 
{
    /**提示信息文本框**/
    public static  txt:Laya.Text;
    constructor() 
    {
        //Initialize Engine
        Laya3D.init(1000, 500,true);
        
        //Fitting Mode
        Laya.stage.scaleMode = Laya.Stage.SCALE_FULL;
        Laya.stage.screenMode = Laya.Stage.SCREEN_NONE;
        
        //Load 3D resources
        Laya.loader.create(["LayaScene_collider3D/collider3D.ls",
                            "LayaScene_truck/truck.lh",
                            "LayaScene_box/box.lh"],Laya.Handler.create(this,this.onComplete));
        
        //Create an information tip box
       LayaAir3D.txt=new Laya.Text();
        // LayaAir3D.txt.text= "Not yet get the car!";
		LayaAir3D.txt.text="还未装载货物！";
        LayaAir3D.txt.color="#ff0000";
        LayaAir3D.txt.bold=true;
        LayaAir3D.txt.fontSize=30;
        LayaAir3D.txt.pos(100,50);
        Laya.stage.addChild(LayaAir3D.txt);
    }

    private onComplete():void
    {
        //Create 3D scenes
        var scene:Laya.Scene=new Laya.Scene();
        //Initialization of scenes (camera, collision-related objects, adding collator, etc.)
        Laya.stage.addChild(scene);
        //Add a control script for the scene
        scene.addScript(SceneScript);
        
        //Create a van model
        var truck3D:Laya.Sprite3D=Laya.loader.getRes("LayaScene_truck/truck.lh");
        scene.addChild(truck3D);
        //Acquisition of the body of the van (no loading of the head)
        var meshSprite3D:Laya.MeshSprite3D=truck3D.getChildAt(0).getChildByName("body") as Laya.MeshSprite3D;
        //Add grid collator components
        var meshCollider:Laya.MeshCollider=meshSprite3D.addComponent(Laya.MeshCollider);
        //Mesh Collider Mesh Grid (otherwise, no size, no radiation detection)
        boxCollider.mesh=meshSprite3D.meshFilter.sharedMesh;
    }
}
new LayaAir3D();
```

The scene script control class code is modified as follows:

```typescript
class SceneScript extends Laya.Script 
{
    	private  scene:Laya.Scene;
		/**3D摄像机**/ 
		private  camera:Laya.Camera;
		/**用于鼠标检测的射线**/
		private  ray:Laya.Ray;
		/**画矢量线的3D显示对象**/
		private  phasorSprite3D:Laya.PhasorSpriter3D;
		/**碰撞信息**/
		private  rayCastHit:Laya.RaycastHit;	
		
		
		/**鼠标点击创建的3D对象**/
		public box:Laya.Sprite3D;
		/***获得的物品***/
		private  nameArray:Array<any>=[];

        constructor()
        {
            super()
        }

		/**
		 * Method to be implemented when overlaying 3D objects to load components
		 * @paramowner load 3D objects of this component
		 */	
		public _load(owner:any):void
		{
			//Retrieve the objects of the script
			this.scene=owner;
		}
        /**
		 * Implementation on first update after 3D objects overlaying the load component have been exaggerated
		 */	
		public _start(state:Laya.RenderState):void
		{
			//Create a camera (Wide Ratio, Close Cut, Remote Cut)
			this.camera= new Laya.Camera( 0, 0.1, 1000);
			this.camera.transform.position = new Laya.Vector3(1,7,10);
			this.camera.transform.rotate(new Laya.Vector3(-30,0,0),false,false);
			//Load to scene
			this.scene.addChild(this.camera);
			//Add camera mobile control script
			// this.camera.addComponent(Laya.CameraMoveScript);
			
			//Create a ray
			this.ray = new Laya.Ray(new Laya.Vector3(),new Laya.Vector3());
			//Create a vector 3D elf
			this.phasorSprite3D = new Laya.PhasorSpriter3D();
			//Create Collision Information
			this.rayCastHit =new Laya.RaycastHit();

			//Mouse click on items to be created for cloning (cargo cargo)
			this.box=Laya.loader.getRes("LayaScene_box/box.lh");
			
			//Mouse click event echo
			Laya.stage.on(Laya.Event.MOUSE_DOWN,this,this.onMouseDown);
		}

        /**
		 * Final stage of rendering execution
		 * @param state renders the parameters.
		 */		
		public _postRenderUpdate(state:Laya.RenderState):void
		{
			//Draw reference
			//Modified generation of ray data based on 2D mouse screens
//			camera.viewportPointToRay(new Laya.Vector2(Laya.stage.mouseX,Laya.stage.mouseY),ray);
			
			this.camera.viewportPointToRay(new Laya.Vector2(Laya.MouseManager.instance.mouseX,
                                                        Laya.MouseManager.instance.mouseY),this.ray);
			
			//Ray detection, latest object impactor information, maximum detection distance of 300 m, default detection level 0
			Laya.Physics.rayCast(this.ray,this.rayCastHit,300);			
			
			//Camera position.
			var position:Laya.Vector3=new Laya.Vector3(this.camera.position.x,
                                                       0, this.camera.position.z);
			//Start drawing vector 3D elves, type of linear
			this.phasorSprite3D.begin(Laya.WebGLContext.LINES, this.camera);
			//Draw reference lines based on the origin of the ray (for ease of observation, but vector lines are not the true path of the ray)
			this.phasorSprite3D.line(this.ray.origin, new Laya.Vector4(1,0,0,1), 
                                     position , new Laya.Vector4(1,0,0,1));
			
			//Draw a three-faced line if it's connected to the object
			if(this.rayCastHit.sprite3D)
			{ 
				//Get the top of the triangle from the collision information
				var trianglePositions:Array<any>= this.rayCastHit.trianglePositions;
				//Vector Draws Triangular Edges
				this.phasorSprite3D.line(trianglePositions[0], new Laya.Vector4(1,0,0,1),
                    trianglePositions[1], new Laya.Vector4(1,0,0,1));
				this.phasorSprite3D.line(trianglePositions[1], new Laya.Vector4(1,0,0,1),
                    trianglePositions[2], new Laya.Vector4(1,0,0,1));
				this.phasorSprite3D.line(trianglePositions[2], new Laya.Vector4(1,0,0,1),
                    trianglePositions[0], new Laya.Vector4(1,0,0,1));
			}			
			//End Drawing
			this.phasorSprite3D.end();
		}

		/**
		 * Mouse Placement
		 */
		private onMouseDown():void
		{
			//Creates an object if there is a cross-section of 3D objects when clicking
			if(this.rayCastHit.sprite3D)
			{
				//Cloning a cargo model
				var cloneBox:Laya.MeshSprite3D=Laya.Sprite3D.instantiate(box).getChildAt(0) as Laya.MeshSprite3D;

			    //Add grid collator components
          		var meshCollider:Laya.MeshCollider=meshSprite3D.addComponent(Laya.MeshCollider);
          		//Mesh Collider Mesh Grid (otherwise, no size, no radiation detection)
         	 	meshCollider.mesh=meshSprite3D.meshFilter.sharedMesh;
				
				this.scene.addChild(cloneBox);
				//Modify position to impact point
				cloneBox.transform.position=this.rayCastHit.position;
				
				//Update Hint Information
				this.nameArray.push(cloneBox.name);
				LayaAir3D.txt.text="您在货车上装载了 "+this.nameArray.length+" 件货物!";
			}
		}
}
```

The code is compiled and run, and we can see that objects can be created by clicking on the mouse (Figure 3), and when the ray intersects the model, it shows the triangle at the intersection of the model.

![Figure 3](/zh/2.x/layaair-ts/3d-beginners-mouse-3-b6e6defb.gif)<br>（Picture 3）
