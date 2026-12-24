---
title: "Mesh of component system"
description: "Mesh refers to the mesh data of the model. The 3D model is made up of polygons, and a complex polygon is actually made up of multiple triangles. So the surface of a 3D model is composed of multiple triangular faces connected to each other. In three-dimensional space, the collection of data that constitute the vertices of these triangles and the index data of the triangles is a Mesh."
slug: "ide/component/mesh"
---

<span id="一概述"></span>

## 1. Overview

Mesh refers to the mesh data of the model. The 3D model is made up of polygons, and a complex polygon is actually made up of multiple triangles. So the surface of a 3D model is composed of multiple triangular faces connected to each other. In three-dimensional space, the collection of data that constitute the vertices of these triangles and the index data of the triangles is a Mesh.

![1-1](/zh/3.0/ide/component-mesh-1.png)

(Figures 1-1)

<span id="二mesh数据"></span>

## II. Mesh data

A mesh data contains a lot of data information, the peaks common in Shader, the lines, etc., are all obtained from the Mesh data.

A standard mesh data consists of the following parts:

- Vertex: Gathering of positions in 3D space
- Topology: Mesh Basic Fragment Type
- Index: Index data, describing the integer sum of the vertex combinations

**Vertex: vertex data**

Each vertex can have the following attribute contents:

- position vertex

The vertex position indicates the specific position of the vertex in the model space. This value is used in the engine to determine the surface of the Mesh. All meshes require this vertex attribute and is a must.

- Noormal line

The vertex line indicates the direction indicated directly " outward " from the surface of the top position.

- ♪ Tiangent ♪

The vertex line indicates the direction of the "u" axis following the top position.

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

<span id="三mesh-api"></span>

## III. Mesh API

The Mesh class provides a wealth of methods to access and modify mesh data:

| Methodology | illustrate |
| --- | --- |
| `getPositions(positions: Vector3[])` | Get vertex location data |
| `setPositions(positions: Vector3[])` | Set vertex position data |
| `getNormals(normals: Vector3[])` | Get French Data |
| `setNormals(normals: Vector3[])` | Setup Line Data |
| `getTangents(tangents: Vector4[])` | Get Cut Data |
| `setTangents(tangents: Vector4[])` | Set Cut Data |
| `getColors(colors: Color[])` | Fetch Colour Data |
| `setColors(colors: Color[])` | Set color data |
| `getUVs(uvs: Vector2[], channel)` | Get texture coordinates data |
| `setUVs(uvs: Vector2[], channel)` | Set texture Coordinates Data |
| `getIndices()` | Get index data |
| `setIndices(indices)` | Set Index Data |
| `getSubMesh(index: number)` | Get the son, mesh |
| `calculateBounds()` | Generate wrap boxes from top data |
| `markAsUnreadbale()` | Mark as non-readable to reduce memory |
| `clone()` | Cloning mesh |

Commonly used product:

| Attributes | illustrate |
| --- | --- |
| `vertexCount` | vertex count |
| `indexCount` | Number of indexes |
| `subMeshCount` | Mesh Count |
| `indexFormat` | Index Format |
| `bounds` | Surround Box |

<span id="四相关组件"></span>

## IV. RELEVANT COMPONENT

In LayaAir, to render mesh to the scene, two co-operations are required for MeshFilter and MeshRenderer:

- [MeshRenderer（ mesh  renderer ）](/ide/component/mesh/meshrenderer/): Render mesh, set material, shadow, lightmap, etc.
- [MeshFilter (mesh filter)](/ide/component/mesh/meshfilter/): Responsible for the reference to hold mesh data

> For basic model creation, please refer to [3D basic display object](/3d/displayobject/)
