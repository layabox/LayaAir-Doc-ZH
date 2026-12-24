---
title: "Navigation area link NavMeshLink"
description: "NavMeshLink (navigation area link) is a component used to connect two different navigation mesh surfaces in the LayaAir 3D navigation system. When there are several discrete viable walking areas in the scene (e. g. different platforms, floors, etc.), the link is created by specifying starting points and end points, allowing agents to search between them."
slug: "ide/component/navmesh/navmeshlink"
---

> Version >= LayaAir 3.2

<span id="一概述"></span>

## 1. Overview

`NavMeshLink` (navigation area link) is a component used to connect two different navigation mesh surfaces in the LayaAir 3D navigation system. When there are several discrete viable walking areas in the scene (e. g. different platforms, floors, etc.), the link is created by specifying starting points and end points, allowing agents to search between them.

The component inherits from `BaseNav3DModifle`. In LayaAir-IDE, the component is shown as `导航区域链接`.

> For an overview of the 3D search, please refer to [3D pathfinding](/ide/component/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

| Attributes | illustrate |
| --- | --- |
| Proxy Type `agentType` | Sets the proxy type that you can use this link. Only the proxy type that matches can be traced through this link |
| Area Tag `areaFlag` | Set the regional type tag for the link to influence the cost calculation of the agent when passing the link |
| Start Point `start` | The starting position of the link (Vector3). Specifies the starting coordinates of the link from which the link will start. |
| End of term `end` | The end position of the link (Vector3). Specifies the end coordinates of the link, which will end at this location. |
| Width `width` | Width of the link determines the size of the link through a range |
| Whether to double-direction `bidirectional` | Whether the link is a two-way link. If not ticked, the link can only be one-way, and the agent can only run from the starting point to the end. |



<span id="三使用说明"></span>

## III. OBJECTIVES OF USE

<span id="31-添加链接"></span>

### 3.1 Add Link

Add`导航区域链接` coordinates to the node that needs to connect two different navigation surfaces, setting the coordinates of the starting and end points to each of the two navigation mesh surfaces or very close to the navigation mesh surface.

<span id="32-注意事项"></span>

### 3.2 Attention

- Navigational area links **It's not about baking.**, which can be adjusted after baking.
- The starting point and the end point need not be fully aligned with the mesh that NavMesh bakes, but only within the effective limits of NavMesh or very close to the NavMesh surface.
- As long as the connected endpoint has intersections with or is very close to NavMesh, it is sufficient to create an effective connection.
- In practical use, the location of the link may need to be fine-tuned to obtain the best path-seeking effect.
- Through `agentType` practice, different links can be set for different types of agents to achieve differentiated search behaviour (e.g. only human characters can climb ladders and tanks cannot pass).

