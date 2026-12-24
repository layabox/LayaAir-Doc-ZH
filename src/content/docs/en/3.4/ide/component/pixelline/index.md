---
title: "Pixel lines"
description: "Pixel Line (Pixel Line) can also be called pixel line 3D sprite. It is a way to draw 3D sprite by rendering a set of colored lines, as shown in Figure 1-1"
slug: "ide/component/pixelline"
---

<span id="一概述"></span>

## 1. Overview

Pixel Line (Pixel Line) can also be called pixel line 3D sprite. It is a way to draw 3D sprite by rendering a set of colored lines, as shown in Figure 1-1

<img src="/zh/3.0/ide/component-pixelline-1-1.png" alt="image-20221226152358932" style="zoom:50%;" /> 

(Figures 1-1)

As shown in Figure 1-1, these are the six grid modes of 3D basic display objects provided by IDE. It is a drawing method that uses lines to display the grid.



<span id="二ide中创建与使用"></span>

## 2. Creation and use in IDE

<span id="21-创建像素线3d精灵"></span>

### 2.1 Create pixel line 3D sprite

In the Hierarchy window of a 3D scene, under any node or in a blank position, you can create a pixel line 3D sprite by right-clicking the mouse, as shown in animation 2-1.

<img src="/zh/3.0/ide/component-pixelline-2-1.gif" style="zoom: 43%;" /> 

(Animation 2-1)

The pixel line 3D sprite created at this time does not have any effect. In fact, an empty 3D sprite node is created and the Pixel Line Renderer component is added. Let’s learn about pixel line rendering. Device component information



<span id="22-属性设置"></span>

### 2.2 Property settings

As shown in Figure 2-2, the pixel line renderer has the following properties

<img src="/zh/3.0/ide/component-pixelline-2-2.png" alt="image-20221226153832052" style="zoom:50%;" /> 

(Figures 2-2)

Since `Pixel Line Renderer` component is inherited from `Base Renderer` component, the pixel line renderer itself has some foundation, as shown in figure 2-3.

<img src="/zh/3.0/ide/component-pixelline-2-3.png" alt="image-20221226154023186" style="zoom:50%;" /> 

(Figures 2-3)

Receive shadow `Receive Shadow`, generate shadow settings `Cast Shadow` and lightmap scale and deflection base



<span id="23-像素线材质"></span>

### 2.3 Pixel line material

First we build a new Material under Asset, and by default the Shader of the Material is `BlinnPhong`, and then we drag this Material into the pixel line, as figure 2-4 shows.

<img src="/zh/3.0/ide/component-pixelline-2-4.gif" style="zoom: 50%;" /> 

(Animation 2-4)

Step 2 to modify the shadow of `BlinnPhong` is `Laya.Unlit` shader and tick `Vertex Color` 

<img src="/zh/3.0/ide/component-pixelline-2-5.webp" style="zoom:50%;" /> 

(Animation 2-5)

With the material in place, all that remains is to add pixel line data.



<span id="24-像素线数据"></span>

### 2.4 Pixel line data

There are two points in pixel line data, the maximum number of pixel lines and pixel line data, as shown in Figure 2-6

<img src="/zh/3.0/ide/component-pixelline-2-6.png" alt="image-20221226105829772" style="zoom:55%;" />   

(Figures 2-6)

Max Line Count: Maximum number of lines

Pixel Lines Datas: Pixel line data

> Note: The amount of pixel line data cannot exceed the maximum number of lines

By default, a pixel line data has been added. The white line from the (0, 0, 0) point to the (0, 0, 0) point is just a point, and we cannot see the effect.

We can modify the End Position and color, as shown in Figure 2-7

<img src="/zh/3.0/ide/component-pixelline-2-7.png" alt="image-20221226160058800" style="zoom:55%;" /> 

(Figures 2-7)

After modification, we can see a most basic pixel line, as shown in Figure 2-8

<img src="/zh/3.0/ide/component-pixelline-2-8.png" alt="image-20221226161136136" style="zoom:50%;" /> 

(Figures 2-8) 



At this point, the pixel line renderer has been introduced. Usually it is impossible for us to add each pixel line to draw a grid through the IDE. Often we will do it through code. Here we introduce how to use the code.



<span id="三代码中创建与使用"></span>

## 3. Creation and use in code

`PixelLineSprite3D` It's the 3D pixel line type provided by the LayaAir engine. Let's look at the most important method of this class.



<span id="31-构造方法"></span>

### 3.1 Construction method

As can be seen from the code below, when initializing a construction method for `PixelLineSprite3D`, the code has already added `PixelLineRenderer` component and set `UnlitMaterial` matricial and ticking the use `VertexColor`, as in 2.3 above, the manual addition of matricial is automatically done in the code.

```typescript
    /**
     * Creates an example for <code> PixelLineSprite3D </code>.
     * @param maxCount Maximum number of lines.
     * @paramnamename.
     */
    constructor(maxCount: number = 2, name: string = null) {
        super(name);

        this._render = this.addComponent(PixelLineRenderer);
        this._geometryFilter = (this._render as PixelLineRenderer)._pixelLineFilter;
        (this._render as PixelLineRenderer).maxLineCount = maxCount;
        let material = this._render.material = new UnlitMaterial();
        material.enableVertexColor = true;
    }
```



### 3.2 AddLine()

`PixelLineSprite3D` Direct call for `PixelLineRenderer` component `addLine()` seems to set point position and color directly.

```typescript
    /*
     * Add a line.
     * @param startPosition Initial point position
     * @param endPosition Endpoint position
     * @param startColor Initial point colour
     * @param endColor Endpoint colour
     */
    addLine(startPosition: Vector3, endPosition: Vector3, startColor: Color, endColor: Color): void {
        (this._render as PixelLineRenderer).addLine(startPosition, endPosition, startColor, endColor);
    }
```



### 3.3 Tool.linearModel()

Usually we can use `addLine()` methods to translate complex mesh data into pixel line data, and we can write a Tool tool class to facilitate conversion:

```typescript
//Tool Class
export class Tool {
    private static transVertex0: Laya.Vector3 = new Laya.Vector3();
    private static transVertex1: Laya.Vector3 = new Laya.Vector3();
    private static transVertex2: Laya.Vector3 = new Laya.Vector3();
    private static corners: Laya.Vector3[] = [];
    static linearModel(sprite3D: Laya.Sprite3D, lineSprite3D: Laya.PixelLineSprite3D, color: Laya.Color): void {
        if (sprite3D.getComponent(Laya.MeshFilter)) {
            var mesh: Laya.Mesh = sprite3D.getComponent(Laya.MeshFilter).sharedMesh;
            var positions: Array<Laya.Vector3> = [];
            mesh.getPositions(positions);
            var indices = mesh.getSubMesh(0).getIndices();

            for (var i: number = 0; i < indices.length; i += 3) {
                var vertex0: Laya.Vector3 = positions[indices[i]];
                var vertex1: Laya.Vector3 = positions[indices[i + 1]];
                var vertex2: Laya.Vector3 = positions[indices[i + 2]];
                Laya.Vector3.transformCoordinate(vertex0, sprite3D.transform.worldMatrix, this.transVertex0);
                Laya.Vector3.transformCoordinate(vertex1, sprite3D.transform.worldMatrix, this.transVertex1);
                Laya.Vector3.transformCoordinate(vertex2, sprite3D.transform.worldMatrix, this.transVertex2);
                lineSprite3D.addLine(this.transVertex0, this.transVertex1, color, color);
                lineSprite3D.addLine(this.transVertex1, this.transVertex2, color, color);
                lineSprite3D.addLine(this.transVertex2, this.transVertex0, color, color);
            }
        }

        for (var i: number = 0, n: number = sprite3D.numChildren; i < n; i++)
            Tool.linearModel((<Laya.Sprite3D>sprite3D.getChildAt(i)), lineSprite3D, color);
    }

    constructor() {
    }

}
```



<span id="34-代码使用"></span>

### 3.4 Code usage

By using the tool class Tool.linearModel with the following code, the grid data of a PixelLineSprite3D object can be set to pixel line data:

```typescript
onAwake(): void {
    /* Create a sphere*/
    let sphere = new Laya.Sprite3D;
    let sphereMesh = sphere.addComponent(Laya.MeshFilter);
    sphereMesh.sharedMesh = Laya.PrimitiveMesh.createSphere(0.25, 20, 20);
    let sphereRender = sphere.addComponent(Laya.MeshRenderer);
    // Add pixel line renderings to the sphere
    let sphereLineSprite3D: Laya.PixelLineSprite3D = new Laya.PixelLineSprite3D(3500);
    this.scene.addChild(sphereLineSprite3D);
    //Set up pixel line rendering sprite line mode
    Tool.linearModel(sphere, sphereLineSprite3D, Laya.Color.GREEN);
}
```



At this point, the pixel line code part has been introduced. Often we can also convert an external model into pixel line data for use, which can enrich the display effect in actual projects.

As shown in animation 3-1, the pixel line effect of the external model is displayed.

<img src="/zh/3.0/ide/component-pixelline-3-1.gif" style="zoom:50%;" /> 

(Animation 3-1) 

 





