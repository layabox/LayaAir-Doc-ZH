---
title: "A description of the use of the drawMeshInstance Rendering Command"
description: "LayaAir 2.x tutorial on A description of the use of the drawMeshInstance Rendering Command."
slug: "layaair-ts/3d/advance/drawmeshinstance"
---

> LayaAir Engine Version > = 2.11 update: 2021-2-1



The Layair 2.11 Beta version begins with a heavy-pound feature. That is, the extension to CommandBuffer of the droughMeshInstance and the extension of the DrawMeshInstancedCMD type of command. This is a description of the use of the new functionality, combined with the examples of the official network.

> **Tip**：
>
> 1. The codes covered in this paper are all omitted in large numbers, and only describe the core codes used by the functionality.
>
> 2. The API of the code is used in an engine-based way, unlike the language of the open download version of Laya.xx,
>
> 3 The way API is used for different language engines and the full example code can be viewed in the Layabox examples field.



When you add the rendering instruction to draw MeshInstance, the developers can use it to render custom instance properties for instance rendering.**It's a big increase in the rendering.**

For example, in the example of Comand Buffer,_DrawCustomInstance is an excellent example of custom instance, where the color of the ball is defined and 900 pieces are drawn with a single rendering.**Different colors.**The ball effect reflects the ability to render optimization.

![img](/zh/2.x/layaair-ts/3d-advance-drawmeshinstance-1-a1b659e1.png) 

(Figure 1)

### #1 How to add the drawMeshInstance Rendering Command

As the drawMeshInstallation command is integrated in CommandBuffer, when the developers have made a case-by-case creation of CommandBuffer, the DrawMeshInstallation() method of CommandBuffer is called to add the DrawMeshInstallation command to the Rendering command stream.

The flow is shown in figure 2:

![Figure 2](/zh/2.x/layaair-ts/3d-advance-drawmeshinstance-2-5f5a2b51.png) 

(Figure 2)

### #2, customized material attribute MaterialInstancePropertyBlock and Shader

DrawMeshInstance streams need to set the corresponding world matrix Matrix arrays and materials, the MaterialInstancePropertyBlock class, which describes the custom properties of Instance, and the number of drawNums.

#### #2.1 World Matrix Matrix arrays and materials

When the same Mesh is heavily rewrited, a world matrix array is needed to describe the location of each Mesh, and the engine will update the corresponding world matrix buffer to ensure that every example is correctly worked on.

In the custom material, it is stated that anatributeMap needs to be written deada_WorldMat：VertexMesh.Mesh_WORLDMATRIX_ROW0, so that you can receive the matrix of parameters in the shadow. As shown in figure 3.

![img](/zh/2.x/layaair-ts/3d-advance-drawmeshinstance-3-e08dbf6e.png) 

(Figure 3)

Once the above steps have been completed, they can be used in the top shadow VS, using the code shown in figure 4.

![4](/zh/2.x/layaair-ts/3d-advance-drawmeshinstance-4-9ac99dea.png) 

(Figure 4)

#### #2.2 How to customise different properties of Mesh in material

Let's look back at the code created in the previous article for the Material Insurance Production Block:

```typescript
//Create a material instance property block
this.materialBlock= new MaterialInstancePropertyBlock();
```

In the previous version, when drawing MeshInstance, the MaterialInstancePropertyBlock class was used to describe the instance custom properties, such as assigning a different color to each Mesh. It could also be metal scale, rough, and any material description properties.

For reasons limited to attributeLocation, the LayaAir engine left only four custom attribute slots for developers.

- InstanceLocation.CUSTOME0
- InstanceLocation.CUSTOME1
- InstanceLocation.CUSTOME2
- InstanceLocation.CUSTOME3

Developers can set up updated custom attribute data for the corresponding type as in the following table:

| Method name            | Type    |
| ----------------- | ------- |
| setVectorArray()  | Vector4 |
| setVectorArray()  | Vector3 |
| setVector2Array() | Vector2 |
| setNumberArray()  | number  |

When we want to rewrite every Mesh, we need to pass a different color, and each color is a Vector4 attribute.

So we're going to go to a Vector 4 array, or a Vector4 converted Float32Array, to set up the CUSTOME0 slot name in the shader as a._InstanceColor's instance properties,

Example code is:

```typescript
//Change the color of 900 balls.
this.materialBlock.setVectorArray("a_InstanceColor",this.currentColor,InstanceLocation.CUSTOME0);
```

It should be noted that each slot and attribute name corresponds to one and the attribute name and slot to the top slot in the declaration.

For example, in figure 5, at the top of the Shader Attribute statement.

![img](/zh/2.x/layaair-ts/3d-advance-drawmeshinstance-5-11f9e9a3.png)  

(Figure 5)

Then we look at the application in Shader, as shown in figure 6.

![img](/zh/2.x/layaair-ts/3d-advance-drawmeshinstance-6-f66c84fd.png) 

(Figure 6)

So the custom properties are applied to our shadow.

#### 2.3 How high-performance modifications render a number of drawNums, location, custom Instance properties

Through the example of drawmesshInstance, we see that the color and location of 900 balls can be modified with high performance, and this is another method of this function.

First, if we want to update the change, we need to call the DrawMeshInstanceCMD class.`setWorldMatrix(worldMatrixArray:Matrix4x4[]))`method, and then enter the latest array of arrays.

If you want to update the number of renderers, we need to call DrawMeshInstanceCMD.`setDrawNums(drawNums:number)`method. But the number of dowNums cannot exceed the maximum number of drawInstances (DrawMeshInstanceCMD.maxInstanceCount).

The standard value for maxInstanceCount is 1024 and the developers can change it dynamically. The example of GrasslandsDemo in the example of the web is changed to 1,000,000, and the result of the example of Grassland is shown in figure 7.

![img](/zh/2.x/layaair-ts/3d-advance-drawmeshinstance-7-0511c0fb.png)  

(Figure 7)

In addition to changing the number and location of the rendering, if we want to dynamically modify the custom Instance properties, we need to call the method setVectorArray, setVector3Array, setVector2Array, setNumberArray to set up the updated type Vector4, Vector3, Vector2, number of custom attributes, but the name and attributeLocation must match the custom properties previously set.
