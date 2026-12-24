---
title: "Use 3D sprite (Sprite3D)"
description: "Sprite3D is the basic node object of 3D, just like Sprite is the basic node object of 2D. It is the parent class of all 3D nodes in LayaAir3D. It contains many basic functional attributes of 3D sprites. In addition, it is also the container of all 3D components and scripts. ."
slug: "3d/sprite3d"
---

<span id="一概述"></span>

## 1. Overview

Sprite3D is the basic node object of 3D, just like Sprite is the basic node object of 2D. It is the parent class of all 3D nodes in LayaAir3D. It contains many basic functional attributes of 3D sprites. In addition, it is also the container of all 3D components and scripts. .

In the LayaAir 3.0 editor, we can create a Sprite3D by right-clicking the mouse, as shown in animation 1-1

![1-1](/zh/3.0/3d/sprite3d-1-1.gif)

(Animation 1-1)

The created Sprite3D will have an empty node under Scene3D in the editor scene, as shown in Figure 1-2

![1-2](/zh/3.0/3d/sprite3d-1-2.png)

(Figures 1-2) 

Basically, the most important purpose of creating a Sprite3D empty node is to serve as a root node. There will be many root nodes with different functions in a project for our management. In addition, you can also use Sprite3D to add components. Below we will introduce the use of Sprite3D in detail.



<span id="二属性和功能"></span>

## 2. Properties and functions

![2-1](/zh/3.0/3d/sprite3d-2-1.png)

(Figure 2-1)

In Figure 2-1, you can see what attributes Sprite3D, as the most basic 3D node, has. Other richer 3D nodes have these attributes.



<span id="21-节点的名字"></span>

### 2.1 Node name

![2-2](/zh/3.0/3d/sprite3d-2-2.png)

(Figures 2-2)

In Figure 2-2, any node has a name. You can easily find out whether there is a child node with a certain name under a node by using the name. The following method is usually called to get the child node: getChildByName("xxx")

```typescript
    /**
     * By the name of a subnode, get a subnode object.
     * @paramnamesonnodename.
     * @returnnode object.
     */
    getChildByName<T extends Node = ChildType<this>>(name: string, classType?: new (...args: any[]) => T): T {
        return this.getChild(name, classType);
    }
```

When we find the child node, we can also do some basic operations on the node, such as deleting its own method removeSelf()

```typescript
    /**
     * Remove yourself from the parent container and do not throw out abnormalities if removed.
     * @return the current node (Node) object.
     */
    removeSelf(): Node {
        this._parent && this._parent.removeChild(this);
        return this;
    }
```

What are the basics for a Sprite 3D?[Node node base](/basics/common/node/)。



<span id="22-是否激活"></span>

### 2.2 Whether to activate

![2-3](/zh/3.0/3d/sprite3d-2-3.png)

(Figures 2-3)

In Figure 2-3, any node can be activated in the scene by checking whether it is activated. When a node is not activated, all the following child nodes will also be inactivated along with the root node. Of course we can also control it through code

```typescript
    /**
     * Get yourself active.
     *   @return itself is active.
     */
    get active(): boolean
    
    /**
     * Sets whether to activate.
     * @paramvalue is active.
     */
    set active(value: boolean)
```



<span id="23-是否为静态"></span>

### 2.3 Whether it is static

![2-4](/zh/3.0/3d/sprite3d-2-4.png)

(Figures 2-4)

As shown in Figure 2-4, whether it is static. In the game scene, each Sprite3D has two states: static or dynamic. When an object is marked as static, it ensures that the object is a static and non-moving object in the game scene, and then during the running process of the game Let the game have a smoother running experience. Generally speaking, it is better to mark objects that are completely stationary in the scene as static. This static means that no movement, scaling, rotation, etc. occurs during the running of the game. Generally, the nodes used for baking are marked as static.

Marking static is often done to improve efficiency. For example, collision detection of static objects is faster. At the same time, multiple static objects using the same material only use one drawcall when drawing, thus saving CPU. In terms of lighting calculation, static objects are also faster.

In addition, when Static is checked, the editor will ask whether to change the static flags of all sub-objects at the same time, as shown in Figure 2-5

![2-5](/zh/3.0/3d/sprite3d-2-5.png)

(Figures 2-5)

Of course, you can also use code to control

```typescript
    /**
     * Is it static?
     */
    get isStatic(): boolean 

    /**
     * Whether to set static.
     */
    set isStatic(value: boolean) 
```



<span id="24-蒙版层"></span>

### 2.4 Mask layer

![2-6](/zh/3.0/3d/sprite3d-2-6.png)

(Figures 2-6)

Figure 2-6 is the layer where the sprite is located `Layer`. The Rendering camera allows visual mask layer control, controls the rendering or not of the sprite, and can refer to the camera document, which contains examples of different mask layers that are set with different objects. The camera selects different shades, as shown in figure 2-7.

![2-7](/zh/3.0/3d/camera-7-5.gif)

(Animation 2-7)

As shown in Figure 2-8, by clicking Layer, you can select Default, Layer1, etc. that have been customized by the editor, or you can edit the Layer layer again.

![2-8](/zh/3.0/3d/sprite3d-2-8.png)

(Figures 2-8)

It can also be set through code

```typescript
    /**
     * The masked layer.
     */
    get layer(): number 

    set layer(value: number)
    
    //Add display layer (add a mask for the camera)
	this.camera.addLayer(5);
```



<span id="25-变换"></span>

### 2.5 Transformation

Change component determines the location, rotation and scale of each sprite in the scene. At the same time, as Node node, you have a relationship with the child node, making the change operation more flexible, with one `Transform3D` for each sprite. 

![2-9](/zh/3.0/3d/sprite3d-2-9.png)

(Figures 2-9)

We can also manually adjust the transformation of the sprite in the editor

<img src="/zh/3.0/3d/sprite3d-2-10.png" alt="2-10" style="zoom:80%;" />

(Figure 2-10)

<img src="/zh/3.0/3d/sprite3d-2-11.png" alt="2-11" style="zoom:80%;" />

(Figure 2-11)

Figure 2-10 is used to adjust the rotation of the sprite, and Figure 2-11 is used to adjust the scaling of the sprite.

<img src="/zh/3.0/3d/sprite3d-2-12.png" alt="2-12" style="zoom:80%;" />

(Figure 2-12)

Figure 2-12 can be used to adjust the position, rotation and scaling of the sprite at the same time.

Transform through code

```typescript
//Move
this.position1.setValue(-1.5, 0, 0.0);
this.sprite3d.translate(this.position1);
//Rotate
this.rotate1.setValue(0, 60, 0);
this.sprite3d.rotate(this.rotate1, false, false);
//scale
var scale = this.sprite3d.localScale;
scale.setValue(0.1, 0.1, 0.1);
this.sprite3d.localScale = scale;
```



<span id="三子父级关系"></span>

## 3. Child-parent relationship

Sprite3D inherits from Node node and is the parent class of all 3D objects in LayaAir3D. With some examples, we can understand the child-parent relationship. 

![3-1](/zh/3.0/3d/sprite3d-3-1.gif)

(Animation 3-1)

By clicking the button, the parent node moves and you can see that the child nodes also move accordingly.

```typescript
this.layaMonkeyParent.transform.translate(new Laya.Vector3(-0.2, 0, 0);
```

 ![3-2](/zh/3.0/3d/sprite3d-3-2.gif)

 (Animation 3-2)

By clicking the button to move the child node, you can see that the parent node has not moved.

```typescript
this.layaMonkeySon.transform.translate(new Laya.Vector3(-0.2, 0, 0);
```



<span id="四克隆"></span>

## 4. Clone

For cloning, several interfaces are provided in Laya Air3D. The more common method is the method `clone`

```typescript
    /**
     * Cloning.
     * @return clone copy.
     */
    clone(): Node {
        var dstSprite3D: Node = Sprite3D._createSprite3DInstance(this);
        Sprite3D._parseSprite3DInstance(this, dstSprite3D, this, dstSprite3D);
        return dstSprite3D;
    }
```

![4-1](/zh/3.0/3d/sprite3d-4-1.gif)

(Animation 4-1)

Clone a monkey through code

```typescript
//Cloning a monkey.
let sp = this.layaMonkeyParent.clone() as Laya.Sprite3D;
//Set the coordinates of the clone monkey
sp.transform.position = new Laya.Vector3(1,0,0);
//Add to scene
this.scene.addChild(sp);
```

And second, here's a detailed description of the specific cloning interface in Sprite3D.`instantiate`

```typescript
    /**
     * Creates a clone example of sprite.
     * @param original sprite.
     * @param parent father none.
     * @paramworldPositionStays whether to keep the world changing.
     * @parampositionWorldPositionStays is effective when the world position is false.
     * @paramrotationWorldPositionStais is effective when the world rotates.
     * @return cloning example.
     */
    static instantiate(original: Sprite3D, parent: Node = null, worldPositionStays: boolean = true, position: Vector3 = null, rotation: Quaternion = null): Sprite3D {
        var destSprite3D: Sprite3D = (<Sprite3D>original.clone());
        (parent) && (parent.addChild(destSprite3D));
        var transform: Transform3D = destSprite3D.transform;
        if (worldPositionStays) {
            var worldMatrix: Matrix4x4 = transform.worldMatrix;
            original.transform.worldMatrix.cloneTo(worldMatrix);
            transform.worldMatrix = worldMatrix;
        } else {
            (position) && (transform.position = position);
            (rotation) && (transform.rotation = rotation);
        }
        return destSprite3D;
    }
```

- original: Original sprite.

- Father: Father node.

- worldPositionStays: Whether to keep the world changing.

- Position: World PositionStays becomes effective when the worldPositionStais is false.

- Rotation: The world rotation takes effect when the worldPositionStais are false.

This method can carry parent node information, world position information and world rotation information when cloning.

![4-2](/zh/3.0/3d/sprite3d-4-2.gif)

(Animation 4-2)

Instantiate a monkey through code

```typescript
//Instantiate cloning method for sprite3d
let layaMonkey_clone1 = Laya.Sprite3D.instantiate(this.layaMonkeyParent, this.scene, false, new Laya.Vector3(-2, 0, 0), new Laya.Quaternion(0, -90, 0));
this.scene.addChild(layaMonkey_clone1);
```



<span id="五添加组件"></span>

## 5. Add components

In LayaAir, add `Component` component to any 3D object as shown in figure 5-1 

![5-1](/zh/3.0/3d/sprite3d-5-1.gif)

(Animation 5-1)

`Component` Component is the base class attached to all 3D objects.

Adds component by code, requiring object to use `addComponent` method

```typescript
//Add Rigidbody3D component
let rigidBody = this.layaMonkeyParent.addComponent(Laya.Rigidbody3D) as Laya.Rigidbody3D;
//Create a box shape collator
var boxShape = new Laya.BoxColliderShape(1, 1, 1);
//Set the collision shape of the box
rigidBody.colliderShape = boxShape; 
//Gravity to Down-10
rigidBody.gravity = new Laya.Vector3(0,-10,0);
```

![5-2](/zh/3.0/3d/sprite3d-5-2.webp)

(Animation 5-2)

If moving figure 5-2, add `Rigidbody3D` component and set the effect of gravity (the physically related "Engine Modeles" need to be ticked in "Project Setings".



<span id="六添加脚本"></span>

## 6. Add script

In the development of the 3D world, the script class will be used in many places. Add a script to Sprite3D. As shown in animation 6-1. 

<img src="/zh/3.0/3d/sprite3d-6-1.webp" alt="6-1" style="zoom:80%;" />

(Animation 6-1) 

We can add a script to the Main Camera to control the camera through the mouse and keyboard. This script is very practical in the actual development process. In Figure 6-2, this script is added to the display camera.

<img src="/zh/3.0/3d/sprite3d-6-2.png" alt="6-2" style="zoom: 70%;" />

(figures 6-2) 

The code of the script is:

```typescript
const { regClass, property } = Laya;

@regClass()
export class CameraMoveScript extends Laya.Script3D {

	/** @private */
	protected _tempVector3: Laya.Vector3 = new Laya.Vector3();
	protected lastMouseX: number = 0;
	protected lastMouseY: number = 0;
	protected yawPitchRoll: Laya.Vector3 = new Laya.Vector3();
	protected resultRotation: Laya.Quaternion = new Laya.Quaternion();
	protected tempRotationZ: Laya.Quaternion = new Laya.Quaternion();
	protected tempRotationX: Laya.Quaternion = new Laya.Quaternion();
	protected tempRotationY: Laya.Quaternion = new Laya.Quaternion();
	protected isMouseDown: boolean = false;
	protected rotaionSpeed: number = 0.00006;
	protected camera: Laya.BaseCamera = new Laya.Camera;
	protected scene: Laya.Scene3D = new Laya.Scene3D;

	speed: number = 0.01;

	constructor() {
		super();
	}

	/**
	 * @private
	 */
	protected _updateRotation(): void {
		if (Math.abs(this.yawPitchRoll.y) < 1.50) {
			Laya.Quaternion.createFromYawPitchRoll(this.yawPitchRoll.x, this.yawPitchRoll.y, this.yawPitchRoll.z, this.tempRotationZ);
			this.tempRotationZ.cloneTo(this.camera.transform.localRotation);
			this.camera.transform.localRotation = this.camera.transform.localRotation;
		}
	}

	/**
	 * Listen to Mouse Events
	 */
	onAwake(): void {
		Laya.stage.on(Laya.Event.MOUSE_DOWN, this, this.mouseDown);
		Laya.stage.on(Laya.Event.MOUSE_UP, this, this.mouseUp);
		this.camera = (<Laya.Camera>this.owner);
	}

	/**
	 * Listen to Keyboard Events
	 */
	onUpdate(): void {
		var elapsedTime: number = Laya.timer.delta;
		if (!isNaN(this.lastMouseX) && !isNaN(this.lastMouseY) && this.isMouseDown) {
			Laya.InputManager.hasKeyDown(87) && this.moveForward(-this.speed * elapsedTime);//W
			Laya.InputManager.hasKeyDown(83) && this.moveForward(this.speed * elapsedTime);//S
			Laya.InputManager.hasKeyDown(65) && this.moveRight(-this.speed * elapsedTime);//A
			Laya.InputManager.hasKeyDown(68) && this.moveRight(this.speed * elapsedTime);//D
			Laya.InputManager.hasKeyDown(81) && this.moveVertical(this.speed * elapsedTime);//Q
			Laya.InputManager.hasKeyDown(69) && this.moveVertical(-this.speed * elapsedTime);//E

			var offsetX: number = Laya.stage.mouseX - this.lastMouseX;
			var offsetY: number = Laya.stage.mouseY - this.lastMouseY;

			var yprElem: Laya.Vector3 = this.yawPitchRoll;
			yprElem.x -= offsetX * this.rotaionSpeed * elapsedTime;
			yprElem.y -= offsetY * this.rotaionSpeed * elapsedTime;
			this._updateRotation();
		}
		this.lastMouseX = Laya.stage.mouseX;
		this.lastMouseY = Laya.stage.mouseY;
	}

	/**
	 * Release listening.
	 */
	onDestroy(): void {
		Laya.stage.off(Laya.Event.MOUSE_DOWN, this, this.mouseDown);
		Laya.stage.off(Laya.Event.MOUSE_UP, this, this.mouseUp);
	}

	protected mouseDown(e: Laya.Event): void {
		this.camera.transform.localRotation.getYawPitchRoll(this.yawPitchRoll);
		this.lastMouseX = Laya.stage.mouseX;
		this.lastMouseY = Laya.stage.mouseY;
		this.isMouseDown = true;
	}

	protected mouseUp(e: Laya.Event): void {
		this.isMouseDown = false;
	}

	protected mouseOut(e: Laya.Event): void {
		this.isMouseDown = false;
	}

	/**
	 * Move forward.
	 * @paramdistance moves distance.
	 */
	moveForward(distance: number): void {
		this._tempVector3.x = this._tempVector3.y = 0;
		this._tempVector3.z = distance;
		this.camera.transform.translate(this._tempVector3);
	}

	/**
	 * Move right.
	 * @paramdistance moves distance.
	 */
	moveRight(distance: number): void {
		this._tempVector3.y = this._tempVector3.z = 0;
		this._tempVector3.x = distance;
		this.camera.transform.translate(this._tempVector3);
	}

	/**
	 * Move up.
	 * @paramdistance moves distance.
	 */
	moveVertical(distance: number): void {
		this._tempVector3.x = this._tempVector3.z = 0;
		this._tempVector3.y = distance;
		this.camera.transform.translate(this._tempVector3, false);
	}

}

```

The runtime effect is shown in Figure 6-3. 

<img src="/zh/3.0/3d/sprite3d-6-3.webp" alt="6-3" style="zoom:80%;" />

(Animation 6-3) 



<span id="七各种渲染精灵简介"></span>

## 7. Introduction to various rendering sprites

> The rendering here is done by the component

<span id="71-mesh精灵"></span>

<span id="71-meshsprite3d-sprite"></span>


### 7.1 Mesh sprite

Mesh sprite is the most commonly used engine **Static**, based on pre-created or customized mesh data rendering models based on the artist software. For example, the various architectural models in the 7-1 scenario, mountain rocks are generally Mesh sprite.

<img src="/zh/3.0/3d/sprite3d-7-1.png" alt="7-1" style="zoom:80%;" />

(Figure 7-1)

Usually we create simple Mesh grid 3D objects in practice, as shown in Figure 7-2 

<img src="/zh/3.0/3d/sprite3d-7-2.png" alt="7-2" style="zoom:80%;" />

(Figures 7-2)



<span id="72-skinnedmesh精灵"></span>

<span id="72-skinnedmeshsprite3d-sprite"></span>


### 7.2 SkinnedMesh sprite

SkinnedMesh sprite is an engine of **Monk Animation**, which produces a movement change based on the pre-produced mesh and animate data from the artist software. It is often used for the role of a masked animation, monsters, etc., compared to Mesh sprite, which has the ability to produce a mesh.

<img src="/zh/3.0/3d/sprite3d-7-3.png" alt="7-3" style="zoom:80%;" />

(Figures 7-3)



<span id="73-particle-精灵"></span>

<span id="73-particle3d-sprite"></span>


### 7.3 Particle  sprite

`Particle` is 3D **Particle** in the engine (refume component class `ShurikenParticleRenderer`), which produces amazing particle effects based on particle parameters edited by an artist. It is generally used for various role skills special effects, fire, smoke, etc.  

<img src="/zh/3.0/3d/sprite3d-7-4.webp" alt="7-4" style="zoom:80%;" />

(Animation 7-4)

 

<span id="74-pixelline-精灵"></span>

### 7.4 PixelLine sprite

 `PixelLine` It's in the engine. **Pixel Lines, sprite**, you can generate any pixel line of colour based on the plotting data of the script. This is usually used for guide effect or for debugging data for items in the scene. 

<img src="/zh/3.0/3d/sprite3d-7-5.png" alt="7-5" style="zoom:80%;" />

(Figures 7-5)



<span id="75-trail-精灵"></span>

### 7.5 Trail sprite

`Trail` is an engine **Drag tails** that produces dynamic drag tail effects depending on the sprite track. 

<img src="/zh/3.0/3d/sprite3d-7-6.webp" alt="7-6" style="zoom:80%;" />

(Animation 7-6)



 
