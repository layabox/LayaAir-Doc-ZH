---
title: "Code Usage of Component Properties"
slug: "ide/customcomponent/componentproperties"
---

The additions and identifications of components have been described in the preceding [Component Decorator Description](/ide/customcomponent/decorators/). This sub-section further helps you understand the basis of the development of component-based by using examples from several commonly used types of product.

<span id="一节点类型方式"></span>

## 1. Node Type Method

LayaAir is divided into 2D node and 3D node types. When set to 2D node Laya.Sprite, 3D node cannot be used as its attribute value. When set to a 3D node Laya.Sprite3D, a 2D node cannot be used as its attribute value.

<span id="11-2d节点的使用"></span>

### 1.1 Usage of 2D Nodes

First, as shown in Animation 1-1, drag the already added 2D node Sprite in the scene into the property exposed by @property, and in this way, the node is obtained.

![1-1](/zh/3.0/basics/common-component-4-1.webp)

(Animation 1-1)

Then you can use code in the script to change the properties of the node, for example, add texture to Sprite, etc. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type : Laya.Sprite})
    public spr: Laya.Sprite;
    
    onAwake(): void {
        this.spr.size(512, 313); //Set Sprite Size
        this.spr.loadImage("atlas/comp/image.png"); //Add texture
    }

}
```

The effect is shown in Figure 1-2:

![1-2](/zh/3.0/basics/common-component-4-2.png)

(Figures 1-2)



<span id="12-3d节点的基础使用"></span>

### 1.2 Basic Usage of 3D Nodes

First, as shown in Animation 1-3, drag the already added 3D node Cube in the scene into the property exposed by @property, and in this way, the node is obtained.

![1-3](/zh/3.0/basics/common-component-4-3.gif)

(Animation 1-3)

Then you can use code in the script to change the properties of the node. For example, you can make the Cube rotate around itself. The sample code is as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property({ type : Laya.Sprite3D})
    public cube: Laya.Sprite3D;

    private rotation: Laya.Vector3 = new Laya.Vector3(0, 0.01, 0);

    onStart() {
        Laya.timer.frameLoop(1, this, ()=> {
            this.cube.transform.rotate(this.rotation, false);
        });
    }
}
```

The effect is shown in Animation 1-4:

![1-4](/zh/3.0/basics/common-component-4-4.gif)

(Animation 1-4)



<span id="13-3d节点的进阶使用"></span>

### 1.3 Advanced Usage of 3D Nodes

```typescript
    @property( { type :Laya.Sprite3D } ) //节点类型
    public p3d: Laya.Sprite3D;

    onAwake(): void {

        this.p3d.transform.localPosition = new Laya.Vector3(0,5,5);
        let p3dRenderer = this.p3d.getComponent(Laya.ShurikenParticleRenderer);
        p3dRenderer.particleSystem.simulationSpeed = 10;
    }
```

By exposing@property({type:Laya.Sprite3D} node type progress, you can get partacle node objects. Transport changes directly, while branch access is obtained through the getCompont(Laya.ShurikenParticleRenderer). particleSystem.



<span id="二组件类型的使用"></span>

## 2. Usage of Component Type

```typescript
    @property( { type : Laya.ShurikenParticleRenderer } ) //组件类型
    public p3dRenderer: Laya.ShurikenParticleRenderer;

    onAwake(): void {

        (this.p3dRenderer.owner as Laya.Sprite3D).transform.localPosition = new Laya.Vector3(0,5,5);
        this.p3dRenderer.particleSystem.simulationSpeed = 10;
    }
```

By exposure@property({type): Laya.ShurikenParticleRenderer } Compont type production to drag into particle node to get a share of the particle ParticleRenderer component. Transform can use this.p3dRenderer.owner as Laya.Sprite3D This is the first time that you can get a copy of the text. p3dRenderer.particleSystem.

> It is not possible to use Laya. ShuryKenParticle3D directly as a type of production because IDE cannot be identified, only node and component types can be identified.
>
> Even if the type of type is set to Laya. Sprite3D, IDE, although marked, cannot be converted to a Laya. ShuryKenPartique3D object.



<span id="三prefab类型属性"></span>

## 3. Prefab Type Properties

When using Laya.Prefab as a property, for example:

```typescript
@property( { type : Laya.Prefab } ) //加载 Prefab 的对象
private prefabFromResource: Laya.Prefab;    
```

At this time, it is necessary to drag the prefab resource from the assets directory as shown in Animation 3-1. At runtime, the loaded instantiated prefab will be directly obtained.

![3-1](/zh/3.0/basics/common-component-4-5.gif)

(Animation 3-1)







