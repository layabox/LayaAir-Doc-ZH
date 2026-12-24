---
title: "Dynamic navigation surface NavMeshModifileSurface"
description: "NavMeshModifileSurface (Devoline Navigation Surface) is a component used to dynamically modify navigation mesh in the LayaAir 3D navigation system. Unlike static navigation surfaces (NavMeshSurface), dynamic navigation mesh will be updated to follow the movement of their node, allowing the game scene to become more dynamic and interactive."
slug: "ide/component/navmesh/navmeshmodifilesurface"
---

> Version >= LayaAir 3.2

<span id="一概述"></span>

## 1. Overview

`NavMeshModifileSurface` (Devoline Navigation Surface) is a component used to dynamically modify navigation mesh in the LayaAir 3D navigation system. Unlike static navigation surfaces (NavMeshSurface), dynamic navigation mesh will be updated to follow the movement of their node, allowing the game scene to become more dynamic and interactive.

The component inherits from `BaseNav3DModifle` and is a subcategory of the dynamic node base class. In LayaAir-IDE, the component is shown as `动态导航表面`.

> For an overview of the 3D search, please refer to [3D pathfinding](/ide/component/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

| Attributes | illustrate |
| --- | --- |
| Proxy Type `agentType` | Specifies the proxy type applicable to the dynamic navigation surface to match the proxy type of the static navigation surface to which it belongs |
| Area Tag `areaFlag` | Mark the type of area on which the dynamic navigation surface is located and influences the agent ' s cost to the region in search of a path |
| Data `datas` | baked Navigation mesh data (TextResource type). Automatically fill after baked |



<span id="三使用说明"></span>

## III. OBJECTIVES OF USE

<span id="31-基本用法"></span>

### 3.1 Basic usage

When it is necessary to move certain areas of navigation mesh while the game is running, you can add dynamic navigation surfaces to the node of the area. Typical scenarios are moving floors, lift-and-drop platforms, etc.

Steps to use:

1. Add`动态导航表面` target to the target in the scene.
2. The node needs to be placed under the node with `Static Navigation Surface` (NavMeshSurface) component.
3. The baking is performed with the parent-level static navigation surface before the project runs.
4. When baked, the node navigation mesh will be updated dynamically as node moves.

<span id="32-代码动态添加"></span>

### 3.2 Code dynamic additions

If you want to add navigation mesh to the running dynamic by code, you need to bake it in advance and store it in prefab. You need to add dynamically by loading prefab at running.

<span id="33-注意事项"></span>

### 3.3 Attention

- Node on dynamic navigation surfaces needs to be placed on static navigation surfaces**Son node**Down.
- Node itself position, rotation, scale**No, I'm not.**Impact data changes, but**Son node**Positions, rotations, scale influence data changes.
- If you delete or add a reder node, you need to reboil the data.
- The data on the dynamic navigation surface can be dynamically added to the navMeshSurface class node below to form a dynamic change in the landscape path.

