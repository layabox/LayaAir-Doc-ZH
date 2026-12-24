---
title: "2D Navigation Agent (Nav2DAgent)"
description: "Nav2DAgent (2D navigation agent) is the component used in the LayaAir 2D navigation system to control the movement and search of path-seeking objects on navigation mesh. It is the main component that interacts with the 2D navigation system and handles mobile, avoidance and path planning."
slug: "ide/component/2d/navmesh/nav2dagent"
---

<span id="一概述"></span>

## 1. Overview

`Nav2DAgent` (2D navigation agent) is a component used in the LayaAir 2D navigation system to control the movement and search of objects on navigation mesh. It is the main component that interacts with the 2D navigation system and handles the movement, the escape and the path planning.

This component inherits from `BaseNavAgent`. A navigation object may be a character, NPC, or vehicle. A 2D navigation agent uses only a circular collision shape to simplify calculations and ensure smooth movement.

In LayaAir-IDE Inspector, the component is displayed as `2D导航代理`.

> For an overview of the 2D search, please refer to [2D Pathfinding](/ide/component/2d/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

<span id="21-代理类型-agenttype"></span>

### 2.1 Type of agent agentType

Sets the type of the navigation agent to be associated with the 2D navigation mesh surface (NavMesh2DSurface) The configured proxy type matches.`Humanoid`。



<span id="22-形状与移动参数"></span>

### 2.2 Shapes and moving parameters

| Attributes | illustrate |
| --- | --- |
| Radius `radius` | Sets an agent's collision radius. The agent's occupied area is determined on the navigation mesh and affects the barrier's collision detection |
| Speed `speed` | Sets the maximum speed of the agent to move. A larger speed allows the agent to reach the target point faster. |
| Maximum acceleration `maxAcceleration` | Sets the maximum acceleration of the agent. The acceleration of the agent when moving, stopping moving or changing direction is determined. |
| Angular Speed `angularSpeed` | Set the angular speed of the agent and influence the speed of the agent's turn |



<span id="23-规避参数"></span>

### 2.3 Avoidance parameters

| Attributes | illustrate |
| --- | --- |
| Avoid Quality Level `quality` | Defines the agent's avoidance quality. A higher quality generates a more accurate and optimized path, but increases the calculation of costs. |
| Avoiding priority `priority` | Sets the proxy priority for circumvention. The smaller the value, the higher the priority |



<span id="24-导航区域类型-areamask"></span>

### 2.4 Type of navigation area areaMask

The type of navigation area that an agent can adopt may limit the agent to moving only within a given type of area.



<span id="三常用api"></span>

## iii. Common use of API

<span id="31-设置目标点"></span>

### 3.1 Set target points

Specifies the target position of the agent by setting the `destination` proxy. Unlike the 3D navigation agent, the 2D navigation agent uses the `Vector2`:

```typescript
let agent = node.getComponent(Laya.Nav2DAgent);
agent.destination = new Laya.Vector2(500, 300);
```



<span id="32-状态查询"></span>

### 3.2 Status check

| API | Return Type | Description |
| --- | --- | --- |
| `isOnNavMesh` | `boolean` | Is the agent tied to navigation mesh? |
| `isOnOffMeshLink` | `boolean` | Whether the proxy is moving on the link to the navigation mesh |
| `isStop()` | `boolean` | Has the agent stopped moving? |
| `destination` | `Vector2` | Get Agent's current destination |



<span id="33-路径查询"></span>

### 3.3 Path search

| API | Return Type | Description |
| --- | --- | --- |
| `getCurrentPath()` | `Array<NavigationPathData>` | Fetching Agent's current path data |
| `findDistanceToWall()` | `{dist, pos, normal}` | Find out the distance, location and line of the nearest wall |



<span id="34-代码示例"></span>

### 3.4 Examples of codes

```typescript
import Nav2DAgent = Laya.Nav2DAgent;

// Fetch Agent
let agent = node.getComponent(Nav2DAgent);

// Set target position, the agent will automatically search for the path.
agent.destination = new Laya.Vector2(evt.stageX, evt.stageY);

// Get the current path for drawing
let paths = agent.getCurrentPath();
if (paths.length >= 2) {
    let points: any = [];
    paths.forEach((point) => {
        points.push(point.pos.x, point.pos.z);
    });
    sprite.graphics.drawLines(0, 0, points, "#00000030", 5);
}
```

