---
title: "2D surface mesh NavMesh2DSurface"
description: "NavMesh2DSurface (2D surface mesh) is the core of the LayaAir 2D navigation system used to generate navigation mesh. It defines the navigation mesh, indicating that the role can move within 2D."
slug: "ide/component/2d/navmesh/navmesh2dsurface"
---

<span id="一概述"></span>

## 1. Overview

`NavMesh2DSurface` (2D surface mesh) is the core of the LayaAir 2D navigation system used to generate navigation mesh. It defines the navigation mesh, indicating that the role can move within 2D.

The component inherits from `BaseNavMeshSurface` and is the subject of a 2D navigation system to find a path. In LayaAir-IDE, the component is shown as `2D导航网格表面`.

> For an overview of the 2D search, please refer to [2D Pathfinding](/ide/component/2d/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

<span id="21-代理类型-agenttype"></span>

### 2.1 Type of agent agentType

Specifies the proxy type that you want to find on the surface of the navigation. default value is `Humanoid` (human role).

Developer can open the configuration interface by selecting `open Agent Settings` to add a custom proxy type. The parameters in the Agent configuration page are used to adjust the terrain to which this type of Agent applies:

- `agentName`: Name of the Agent type.
- `agentRadius`: At least distance between Agent and the barrier during navigation.
- `cellSize`: The size of the cell is assumed to be the size of the cell. A smaller value generates more detailed data, but increases memory use and calculates costs.
- `tileSize`: Navigation mesh is a tile size. Navigation mesh can be divided into tiles to generate and load navigation data more efficiently.



<span id="22-区域标记-areaflag"></span>

### 2.2 Area marking areaFlag

The type of area that you want to mark the current navigation surface. By setting different area tags and sub-values (costs), you can control proxy preferences and subservient behaviour with respect to different areas during navigation.



<span id="23-异步生成-asyn"></span>

### 2.3 Asyn

Indicates whether to enable an astride generation navigation mesh. The process of generating navigation mesh after enablement is performed as an astride in the backstage, with only one tile per frame, and does not block the main thread.



<span id="24-分区类型-partitiontype"></span>

### 2.4 Subsector type partitionType

Partition method used to specify navigation mesh:

- `Monotone` (single split): Generate fast, occupy less memory and fit for simple scenarios.
- `Watershed` (basin partition): more precise natural, applicable to complex scenarios, but slower.
- `Layers` (hierarchical division): applies to scenarios where different circuit rules need to be applied to different regions.



<span id="25-数据-datas"></span>

### 2.5 DATA

Click on the `Bake` button to pop out the baked panel and select the son node to bake from the Hierarchy panel to be baked in the baked panel. Parameters in the baked panel:

- `Active`: Whether the node is involved in the generation of navigation mesh.
- `Bake From`: Breading data source, supporting Graphics (figured data), Physics (physical collator data), MeshRender (mesh data) and None four ways.

The result generated (.bin file) will be saved under thesets directory and automatically added to the datas database.

> **Note**: The scene node needs to be baked again after a change of location, rotation, etc. data cannot exist in prefab if you drag into the prefab.



<span id="26-最大简化误差-maxsimplificationerror"></span>

### 2.6 Maximum simplification error maxSimplificationError

Defines the maximum error margin allowed when simplifying the polygon border and controls the degree of simplification of the Navigation mesh. The higher the value, the greater the simplification, the better but the lower the accuracy; the smaller the value, the more accurate the Navigation mesh is, but the more performance is consumed.



<span id="27-凸多边形区域-areas"></span>

### 2.7 condensed polygonal regions areas

This is used to modify navigation mesh condition within a given area, which does not require reboiling. Each area can set its position (Position), scale (Scale), rotation (Rotation), area tags (AreaFlag) and shape data (Datas).



<span id="28-障碍物-obstacles"></span>

### 2.8 Obstacles

This is used to indicate the barrier areas in the search process, supporting the three types of box, cycl, mesh. When set up, you can change navigation mesh without having to rebread.



<span id="29-导航网格链接-navmeshlink"></span>

### 2.9 link to navigation mesh navMeshLink

To connect two different navigation mesh surfaces, you can mark the area (AreaFlag], start point (Start), end point (End), width (Width) and whether to either way (Bididirectional).



<span id="三常用api"></span>

## iii. Common use of API

| API | Return Type | Description |
| --- | --- | --- |
| `obstacles` | `NavMesh2DObstacles[]` | List of barriers to fetching or setting changes to the surface of the navigation mesh |
| `areas` | `NavMesh2DModifierArea[]` | List of modified areas to fetch or set the surface of the navigation mesh |
| `navMeshLink` | `NavMesh2DLink[]` | Fetch or set a list of links on the surface of navigation mesh |

