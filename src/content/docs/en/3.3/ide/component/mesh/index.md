---
title: "Mesh of component system"
slug: "ide/component/mesh"
---

<span id="一概述"></span>

## 1. Overview

Mesh refers to the mesh data of the model. The 3D model is made up of polygons, and a complex polygon is actually made up of multiple triangles. So the surface of a 3D model is composed of multiple triangular faces connected to each other. In three-dimensional space, the collection of data that constitute the vertices of these triangles and the index data of the triangles is a Mesh.

![1-1](/zh/3.0/ide/component-mesh-1.png)

(Figures 1-1)

Mesh data:

A mesh data contains a lot of data information. Common vertices, normals and other data in Shader are obtained from Mesh data.

A standard grid data consists of the following attributes:

- Vertex: Gathering of positions in 3D space
- Topology: Mesh Basic Fragment Type
- Index: Index data, describing the integer sum of the vertex combinations

**Vertex: vertex data**

Each vertex can have the following attribute contents:

- position vertex

The vertex position indicates the specific position of the vertex in the model space. This value is used in the engine to determine the surface of the Mesh. All meshes require this vertex attribute and is a must.

- Noormal line

Vertex normals represent the direction pointing directly "out" from the surface at the vertex location.

- ♪ Tiangent ♪

A vertex tangent represents the direction along which the "u" (horizontal texture) axis of the surface at the vertex location points.

- color

Vertex color represents the base color of the vertex (if any).

- Uv coordinates

A mesh can contain up to eight sets of texture coordinates. Texture coordinates are often called UVs, and these collections are called channels.

- Bones (optional)

In a skinned mesh, the blend index represents which bones affect the vertices, and the bone weight describes how much those bones affect the vertices.

**Topology: A piece of titanium**

The topology of the mesh defines the structure of the index buffer, which in turn describes how vertex positions are combined into faces. Each topology type uses a different number of elements in the index array to define a single face

LayaAir supports the following mesh topologies:

- Triangle
- Quad
- Lines
- Points

**Index Data: Index data**

The index array contains integers that reference elements in the vertex position array. These integers are called indices

For example, for a grid containing an indexed array of the following values:

0,1,2,3,4,5

If the mesh has a triangle topology, then the first three elements (0,1,2) identify one triangle and the last three elements (3,4,5) identify another triangle. There is no limit to the number of faces a vertex can contribute. This means that the same vertex can appear multiple times in the index array.



<span id="二meshrenderer组件"></span>

<span id="ii-meshrenderer-compont"></span>

## ii. MeshRenderer component

Mesh Renderer component used to render mesh. This component used in conjunction with Mesh Filter component on the same object; Mesh Renderer component rendering mesh quoted by Mesh Filter component

In the engine code, the MeshRenderer class inherits from the BaseRender component class.

<span id="31-meshfilter-inspector-quote"></span>


### 2.1 Mesh Renderer Inspector

![2-1](/zh/3.2/ide/component-mesh-2-1.png)

(Figure 2-1)

RecevieShadow: Specifies whether the Render shows the projection shadow

CastShadow: Specifies whether and how the renderer will project a shadow when a proper lighting hit Render.

ScaleInLightmap: LightMap scope size

LightmapIndex: LightMap Index No.

Materials: Render List

<span id="22-meshrenderer的material"></span>

### 2.2 Material of MeshRenderer

**The difference between Material and Share Material**

> Material

When we reference and modify this property, LayaAir will return the first instantiated material under the Render and assign it to the current MeshRederer component.

Well, what is it?**First after instantia**And?

Each MeshRenderer component has a Materials property. This array determines how many material components can be placed under the object. The default is 1.

When there is a lot of mathematicals on the same object, we can manually change the top-and-down position of the material. The first after the instantiate here refers to the first material component from up to down, not MeshRenderer. mathematicals [0], which means that each reference will produce a new material into memory. But the reference does not change the original property settings of our project.

> Share Material

When we change Renderer.sharedMaterial, all objects using this material ball will be changed, and the changed settings will be saved in the project

Assume that cube01 and cube02 share a material redMat. When we want to modify the properties of the material on cube01 through sharedMaterial, the corresponding properties on cube02 will also be modified.

>  Summary

When using MeshRenderer.material, each call will generate a new material into memory.

When using Renderer.sharedMaterial, a new material will not be generated, but the original material will be modified directly, and the modified settings will be saved to the project. It is generally not recommended to use this to modify. When a certain material ball is only used by one game object, you can use this to modify it. It is also best to save the original attribute settings before modifying, and restore the original settings immediately after use to prevent the next time. The previous setting information will remain on the loaded gameobject.

If it is a game object like the protagonist that needs to modify many material properties or shader properties, you can use material for the first time, which can dynamically generate a material instance, and then use shared material to dynamically modify the newly generated material. , and no new material will be created



<span id="三meshfilter组件"></span>

## iii. MeshFilter component

The Mesh Filter component contains a reference to the mesh. This component works with a Mesh Renderer component on the same GameObject; the Mesh Renderer component renders the mesh referenced by the Mesh Filter component.

![3-1](/zh/3.2/ide/component-mesh-3-1.png)

(Figure 3-1)

**Mesh property**

Reference to a mesh resource To change the mesh resource referenced by the MeshFilter component, select the arrow identifier next to the mesh name to invoke the picklist to select the desired Mesh mesh.

**Note**: The other component settings on this object will not change when the mesh quoted by Mesh Filter component is changed. For example, MeshRenderer Component will not update its settings, which may lead to the engine using unanticipated property rendering mesh. If this happens, adjust other component settings as necessary.



> For basic model creation, please refer to [3D basic display object](/3d/displayobject/)

