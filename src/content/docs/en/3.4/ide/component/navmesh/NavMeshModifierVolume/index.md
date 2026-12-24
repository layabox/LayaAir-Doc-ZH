---
title: "Dynamic area size NavMeshModifierVolume"
description: "NavMeshModifierVolume (dynamic area size) is a component used in the LayaAir 3D navigation system to modify navigation mesh volume within a three-dimensional area. It allows a box 3-dimensional area to be defined in the scene to influence agent search behaviour within the area by setting different area markers (areaFlag)."
slug: "ide/component/navmesh/navmeshmodifiervolume"
---

> Version >= LayaAir 3.2

<span id="一概述"></span>

## 1. Overview

`NavMeshModifierVolume` (dynamic area size) is a component used in the LayaAir 3D navigation system to modify navigation mesh volume within a three-dimensional area. It allows a box 3-dimensional area to be defined in the scene to influence agent search behaviour within the area by setting different area markers (areaFlag).

The component inherits from `Component`. In LayaAir-IDE, the component is shown as `动态区域体积`.

> For an overview of the 3D search, please refer to [3D pathfinding](/ide/component/navmesh/).



<span id="二属性说明"></span>

## II. Property Note

| Attributes | Type | illustrate |
| --- | --- | --- |
| Proxy Type `agentType` | `string` | Sets the proxy type for this volume area |
| Area Tag `areaFlag` | `string` | Set area type tags for this volume area, e.g. walk, unwalk, water, etc. |
| Center `center` | `Vector3` | Set the central position of the volume area |
| Size `size` | `Vector3` | Set the size of the volume area (wided, high, long) |



<span id="三使用说明"></span>

## III. OBJECTIVES OF USE

<span id="31-基本用法"></span>

### 3.1 Basic usage

Dynamic regions are usually used to cover an area on existing navigation mesh and to set a different intergenerational value for the region (cost).

- Sets the area tag to `unwalk`, which is bypassed by the agent when searching for a path.
- By setting the area marker to a higher cost type, agents tend to avoid the area but still pass when necessary.
- By setting the area marker at a lower cost type, the agent would prefer to pass through the area.

<span id="32-注意事项"></span>

### 3.2 Attention

- The dynamic area size does not require baking, and it is effective immediately after setting.
- By adjusting `center` and `size` flexibility to control the location and size of volume areas.
- The position of the component will change with the world of node.

