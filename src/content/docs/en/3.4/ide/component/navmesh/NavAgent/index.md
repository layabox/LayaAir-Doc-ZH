---
title: "3D Navigation Agent NavAgent"
description: "NavAgent (3D navigation agent) is a component used in the LayaAir 3D navigation system to control the movement and search of objects on navigation mesh. It is the main component that interacts with the navigation system and handles movement, avoidance and path planning."
slug: "ide/component/navmesh/navagent"
---

> Version >= LayaAir 3.2

<span id="一概述"></span>

## 1. Overview

`NavAgent` (3D navigation agent) is a component used in the LayaAir 3D navigation system to control the movement and search of objects on navigation mesh. It is the main component that interacts with the navigation system and handles movement, avoidance and path planning.

The component inherits from `BaseNavAgent`. The object can be a game character, NPC, a vehicle, etc. NavAgent only has a cylindrical collision shape, which simplifys calculation and ensures smoothness of movement.

In LayaAir-IDE Inspector, the component is displayed as `3D导航代理`.

> For an overview of the 3D search, please refer to [3D pathfinding](/ide/component/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

<span id="21-代理类型-agenttype"></span>

### 2.1 Type of agent agentType

Sets the type of navigation agent that needs to be on the surface of the Navigation mesh (NavMeshSurface) The configured proxy type matches.`Humanoid`。



<span id="22-形状参数"></span>

### 2.2 Shape parameters

| Attributes | illustrate |
| --- | --- |
| Radius `radius` | Sets an agent's collision radius. The agent's occupied area is determined on the navigation mesh and affects the barrier's collision detection |
| Height `height` | Sets the impact height of the agent. The height of the agent on the navigation mesh is determined. |
| Height offset `baseOffset` | Sets the vertical deviation of the agent on the navigation mesh. Allows to suspend the agent 's collider over a certain height of the navigation mesh |



<span id="23-移动参数"></span>

### 2.3 Moving parameters

| Attributes | illustrate |
| --- | --- |
| Speed `speed` | Sets the maximum speed of the agent to move. A larger speed allows the agent to reach the target point faster. |
| Speed of acceleration `maxAcceleration` | Sets the maximum acceleration of the agent. The acceleration of the agent when moving, stopping moving or changing direction is determined. |
| Angular Speed `angularSpeed` | Set the angular speed of the agent and influence the speed of the agent's turn |



<span id="24-规避参数"></span>

### 2.4 Avoidance parameters

| Attributes | illustrate |
| --- | --- |
| Avoid Quality Level `quality` | Defines the agent's avoidance quality. A higher quality generates a more accurate and optimized path, but increases the calculation of costs. |
| Avoiding priority `priority` | Sets the proxy priority. The lower the value, the higher the priority, the higher the agent gets when he or she avoids. |



<span id="25-导航区域类型-areamask"></span>

### 2.5 Type of navigation area areaMask

Sets the type of navigation area that the agent can use. You can limit the agent to moving only within a particular type of area.



<span id="三常用api"></span>

## iii. Common use of API

<span id="31-设置目标点"></span>

### 3.1 Set target points

By Settings `destination` Property specifies the proxy's target position, the agent calculates the path automatically and moves:

```typescript
let agent = node.getComponent(Laya.NavAgent);
agent.destination = new Laya.Vector3(10, 0, 10);
```



<span id="32-状态查询"></span>

### 3.2 Status check

| API | Return Type | Description |
| --- | --- | --- |
| `isOnNavMesh` | `boolean` | Is the agent tied to navigation mesh? |
| `isOnOffMeshLink` | `boolean` | Whether the agent is moving on the OffMeshLink |
| `isStop()` | `boolean` | Has the agent stopped moving? |
| `destination` | `Vector3` | Get Agent's current destination |



<span id="33-路径查询"></span>

### 3.3 Path search

| API | Return Type | Description |
| --- | --- | --- |
| `getCurrentPath()` | `Array<NavigationPathData>` | Fetching Agent's current path data |
| `findDistanceToWall()` | `{dist, pos, normal}` | Find out the distance, location and line of the nearest wall |

