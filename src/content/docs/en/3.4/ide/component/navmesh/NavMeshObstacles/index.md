---
title: "Navigational barriers NavMeshObstacles"
description: "NavMeshObstacles (navigation barrier) is a component used by the LayaAir 3D navigation system to indicate obstacles in search of a path. By placing the barrier object in the scene, setting the type and shape of the barrier, it can influence the generation and search calculation of navigation mesh."
slug: "ide/component/navmesh/navmeshobstacles"
---

> Version >= LayaAir 3.2

<span id="一概述"></span>

## 1. Overview

`NavMeshObstacles` (navigation barrier) is a component used by the LayaAir 3D navigation system to indicate obstacles in search of a path. By placing the barrier object in the scene, setting the type and shape of the barrier, it can influence the generation and search calculation of navigation mesh.

The component inherits from `BaseNav3DModifle`, a subcategory of the dynamic node base class. The navigational data of the barrier can be dynamically added to the navMeshSurface class node below, forming dynamic changes in the landscape path. In LayaAir-IDE Inspector, the component is shown as `Navigation Obstacle`.

> For an overview of the 3D search, please refer to [3D pathfinding](/ide/component/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

<span id="21-通用属性"></span>

### 2.1 General

| Attributes | illustrate |
| --- | --- |
| Proxy Type `agentType` | Specifies the proxy type to which the barrier applies, matching the proxy type on the static navigation surface to which it belongs |
| Area Tag `areaFlag` | Type of area to mark the barrier, impacting agent ' s travel costs to the area |
| Type `meshType` | The shape type of the barrier, supporting the three types `BOX` (boxes), `CYLINDER` (cylinder) and `CUSTOMER` (self-defined) |
| Central Point `center` | Central Offset of Barrier (Vector3) |
| Data `datas` | baked Navigation mesh data (TextResource type). Automatically fill after baked |

<span id="22-box类型属性"></span>

### 2.2 BOXtype

When`meshType` is set to `BOX`, the following property can be set:

| Attributes | illustrate |
| --- | --- |
| Size `size` | The width, height and length of the box (Vector3) allows these values to adjust the size of the box to match the size of the barrier. |

<span id="23-cylinder类型属性"></span>

### 2.3 CYLINDER Type

When`meshType` is set to `CYLINDER`, the following property can be set:

| Attributes | illustrate |
| --- | --- |
| Height `height` | The height of the cylinder |
| Radius `radius` | Bottom radius of the cylinder |



<span id="三使用说明"></span>

## III. OBJECTIVES OF USE

<span id="31-基本用法"></span>

### 3.1 Basic usage

Add`Navigation Obstacle` component to the node that is required as a barrier, select the appropriate shape type (BOX or CYLINDER) and adjust the centre point and size parameters to match the size of the actual model.

Steps to use:

1. Adds `Navigation Obstacle` component to the barrier node.
2. Option `meshType` is `BOX` or `CYLINDER`.
3. Adjustments to parameters `center` and `size`/ `height`/ `radius`.
4. Place the barrier node under the son node who owns `Static Navigation Surface` component.
5. baked with static navigation surfaces.

<span id="32-注意事项"></span>

### 3.2 Attention

- The barrier node needs to be placed under the son node on the static navigation surface.
- The boundary range of the barrier (`min`/`max`) does not require manual configuration and is automatically generated upon completion of the baking.
- Barriers are dynamic and changes in location affect real-time updates of navigation mesh.
- If you want to add barriers through code dynamics, you need to bake them in advance and store them in prefab.

