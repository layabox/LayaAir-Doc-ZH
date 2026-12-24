---
title: "surface of navigation mesh NavMeshSurface"
description: "NavMeshSurface (static navigation surface) is the core of the LayaAir 3D navigation system used to generate navigation mesh component. It converts the surface (ground, platform, slope, etc.) where the role in the environment can walk to polygon mesh to provide the basic data for path search algorithms."
slug: "ide/component/navmesh/navmesh3dsurface"
---

> Version >= LayaAir 3.2

<span id="一概述"></span>

## 1. Overview

`NavMeshSurface` (static navigation surface) is the core of the LayaAir 3D navigation system used to generate navigation mesh component. It converts the surface (ground, platform, slope, etc.) where the role in the environment can walk to polygon mesh to provide the basic data for path search algorithms.

The component inherits from `BaseNavMeshSurface` and is the subject of a 3D navigational system to find a path. Data in the Navigation mesh are static on a global scale and will not be updated as the scene evolves node. If you need to move navigation mesh, use the `NavMeshModifileSurface` (dynamic navigation surface) component.

In LayaAir-IDE Inspector, the component is displayed as `Static Navigation Surface`.

> For an overview of the 3D search, please refer to [3D pathfinding](/ide/component/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

<span id="21-代理类型-agenttype"></span>

### 2.1 Type of agent agentType

Specifies the type of agent that you want to find on the surface of the navigation. The different types of agent will have different characteristics and limitations, such as size, mode of movement, type of area that you can use to find a path.

The default value is `Humanoid` (human character). The develpper can open the configuration interface by selecting `open Agent Settings`, adding a custom proxy type.

The parameters in the Agent configuration page are used to adjust the terrain to which this type of Agent applies, not the Agent itself:

- `agentName`: Name of the Agent type, which will match the name of the proxy type option.
- `agentRadius`: The minimum distance between Agent and the barrier during the navigation process. A larger radius will keep Agent from the barrier a greater distance.
- `agentHeight`: Agent can pass through the space altitude. Agent can only navigate in an area at an altitude greater than or equal to its altitude.
- `agentMaxSlope`: Agent can navigate the maximum slope angle. A slope beyond this angle will be considered an unpassable area.
- `agentMaxClimb`: Agent can climb the maximum vertical altitude.
- `cellSize`: The size of the cell is assumed to be the size of the cell. A smaller value generates more detailed data, but increases memory use and calculates costs.
- `cellHeight`: The height of each cell in the navigation mesh. A smaller value is more precise in vertical direction.
- `tileSize`: tiles size of navigation mesh. Navigation mesh can be divided into tiles to generate and load navigation data more efficiently in large scenes.



<span id="22-区域标记-areaflag"></span>

### 2.2 Area marking areaFlag

The type of area that is used to mark the current navigation surface, such as walkable areas (walk), water (water), non-stop areas (unwalk), etc., affects Agent's preferences and flight behaviour with respect to different areas while searching for a path.

The developer can open the configuration interface by clicking `open Area Settings`, adding a custom area tag type.

- `name`: The name of the area type is the same as the name of the regional label option.
- `cost`: Specifies the relative cost of going through the surface of this type of surface during navigation. Higher values indicate that it is more expensive to pass through the surface, and Agent gives preference to the lower cost path when searching for a road.



<span id="23-异步烘焙-asyn"></span>

### 2.3 Aerial baking

Indicates whether to enable an asymmetric mesh. When ticked, the asymmetric mesh will be generated from the backstage and will not block the main thread. Enables an asymmetric generation will ensure that only one tile is generated per frame while the game is running, increasing the fluidity of the scene loading and editing.



<span id="24-分区类型-partitiontype"></span>

### 2.4 Subsector type partitionType

There are three options for the partition approach to specify navigation mesh:

- `Monotone` (single split): Generate fast, occupy less memory and fit for simple scenarios.
- `Watershed` (Base partition): Better adapted to complex scenarios, more accurate, but slower and more RAM consumption.
- `Layer` (hierarchical division): Distribution of navigation mesh by hierarchical structure, applicable to scenarios where different rules of search need to be applied to different regions.



<span id="25-数据-datas"></span>

### 2.5 DATA

Click on the `Bake NavMesh` button to bake all render node and subnode models except dynamic node. The resulting results (.bin files) are saved in the folder created under the setts directory (named after the scene of the model) and automatically added to the datas model.

> **Note**: If you change the location, rotation, etc. of the scenario, you need to bake the data again. The baked data does not follow the dynamics of the scenario. The data cannot exist in prefab, and if you drag into the prefab, the data must be reboiled.



<span id="26-最大简化误差-maxsimplificationerror"></span>

### 2.6 Maximum simplification error maxSimplificationError

Defines the maximum error margin allowed when simplifying the polygon border and controls the degree of simplification of the Navigation mesh. The higher the value, the greater the simplification, the better but the lower the accuracy; the smaller the value, the more accurate the Navigation mesh is, but the more performance is consumed.



<span id="三常用api"></span>

## iii. Common use of API

| API | Description |
| --- | --- |
| `navMesh` | Retrieve the current component navigation mesh object |
| `cleanAllTile()` | Clear all navigational tiles |
| `rebuildTile(pos)` | Recreate the navigational tiles at the specified location |
| `min` / `max` | Obtain boundary range for navigation mesh |
| `BaseNavigationManager.findNavMeshSurface(surfaces, sprite, agentFlags)` | `BaseNavigationManager` Static method to find all NavMeshSurface components matching the specified proxy markup in node hierarchy |

