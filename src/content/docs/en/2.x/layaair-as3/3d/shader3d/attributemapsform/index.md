---
title: "AttributeMap table"
description: "LayaAir 2.x tutorial on AttributeMap table."
slug: "layaair-as3/3d/shader3d/attributemapsform"
draft: true
---

##### *version :2.7.0beta   Update:2020-6-9*

The table lists all current top-point data that have engine input and the corresponding top-point channel.

The top data in Laya Air3D is elf-by-smurder, where only the usual model elf-related vertex data are presented. (i.e., not including tugtails and particle elves)

| Description            | Channel                                 |
| ------------- | ---------------------------------- |
| Position of the vertex under the projection space   | VertexMesh.MESH_POSITION0          |
| The vertex is a French vector under the view coordinate system | VertexMesh.MESH_NORMAL0            |
| Tangent           | VertexMesh.MESH_TANGENT0           |
| First uv coordinates       | VertexMesh.MESH_TEXTURECOORDINATE0 |
| Second uv coordinates       | VertexMesh.MESH_TEXTURECOORDINATE1 |
| Bone weight.          | VertexMesh.MESH_BLENDWEIGHT0       |
| Bones index          | VertexMesh.MESH_BLENDINDICES0      |
| MVP Matrix         | VertexMesh.MESH_MVPMATRIX_ROW0     |
| World Matrix          | VertexMesh.MESH_WORLDMATRIX_ROW0   |
| Top Color           | VertexMesh.MESH_COLOR0             |
