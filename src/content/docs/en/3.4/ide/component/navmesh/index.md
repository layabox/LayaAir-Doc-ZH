---
title: "3D pathfinding"
description: "In game development, a 3D search is a key function, especially in games that require simulation of roles or automatic navigation and movement of objects within a 3D space. 3D search enables players in a game to find the best path from one point to another intelligently in a complex 3D environment, while avoiding barriers and other potential barriers."
slug: "ide/component/navmesh"
---

> Version >= LayaAir 3.2

<span id="一简介"></span>

## 1. Introduction

In game development, a 3D search is a key function, especially in games that require simulation of roles or automatic navigation and movement of objects within a 3D space. 3D search enables players in a game to find the best path from one point to another intelligently in a complex 3D environment, while avoiding barriers and other potential barriers.

Starting with LayaAir 3.2, a new navigation mesh (navMesh) is used to find a 3D scenario. In many games, NPC navigates through a path search algorithm running in a navigable area of the game world. For example, navigation mesh is a two-dimensional triangle mesh, which provides a simple description of the boundaries of the navigable area and provides access information to the path searcher.

Achieving navigation mesh in LayaAir-IDE needs to be done by adding the corresponding navMesh component. Before using it, developer needs to check the corresponding modules in Project Settings panel, as shown in Figure 1-1.

![1-1](/zh/3.2/ide/component-navmesh-1-1.png)

(Figures 1-1)

Use these components below to achieve a simple 3D search.



<span id="二寻路导航"></span>

## II. LINE LINEING

To achieve a path-seeking process, you need to add navigation mesh, proxy etc. in which navigation mesh indicates the area in which the role can move, the proxy is used to indicate the main object of the road-seeking (role, NPC, vehicle, etc.) and the navigation area link, among other things, allows for some special functions.

<span id="21-静态导航表面nav-mesh-surface"></span>

<span id="21-nav-mesh-surface"></span>


### 2.1 Static Navigation Surface (Nav Mesh Surface)

As shown in figure 2-1, there is a simple topographical landscape consisting of Gates, made up of a Plane and some cube, where road-seeking navigation is achieved, starting with the root node node added to the topography.`Static Navigation Surface` component 。

![2-1](/zh/3.2/ide/component-navmesh-2-1.png)

(Figure 2-1)

The added static navigation surface component is the subject of a path-seeking process that converts the surface (ground, platform, slope, etc.) where the role in the environment can walk to a polygon mesh, where the data is global static.

The static navigation surface added to the LayaAir-IDE is described in figure 2-2.

![2-2](/zh/3.2/ide/component-navmesh-2-2.png)

(Figures 2-2)

Its profile is described below.

<span id="211-代理类型agenttype"></span>

<span id="211-agenttype"></span>


#### 2.1.1 Type of agent agentType

The proxy type that is used to specify a path search on the surface of the static navigation. In a search system, the proxy is an abstract concept that is used to indicate the main object of the search, such as the role in the game, NPC, the vehicle, etc.. The different types of agent may have different characteristics and limitations when searching for a path, such as size, mode of movement, type of area that can be used, etc. The proxy type is used to enable the developer to set and adjust local search parameters flexibly to meet the needs of the game according to the different types of search object in the game.

The default value is Humanoid (humanoid character), indicating the navigation settings suitable for humanoid characters and is suitable for most humanoid character navigation in games.

As shown in figure 2-3, the developer can open the configuration interface by selecting the `open Agent Settings` option and adding a custom proxy type.

![2-3](/en/3.2/ide/component-navmesh-2-3.png)

(Figures 2-3)

The configuration page for Agents is shown in figure 2-4.

![2-4](/zh/3.2/ide/component-navmesh-2-4.png)

(Figures 2-4)

Note that this page is not to adjust the agent itself but to adjust the terrain applicable to this agent. The meanings of its parameters are introduced below,

##### `agentName`：

Name of the Agent type that applies on the surface of the Navigation mesh. The name here will match the name of the proxy type option, as shown in Figure 2-5.

![2-5](/zh/3.2/ide/component-navmesh-2-5.png)

(Figures 2-5)

##### `agentRadius`：

This value determines the minimum distance between Agent and the barrier during the navigation process. A larger radius will keep Agent from the barrier a greater distance. This parameter is adjusted for parameter R in figure 2-6.

![2-6](/zh/3.2/ide/component-navmesh-2-6.png)

(Figures 2-6)

##### `agentHeight`：

This value determines the height of the space that Agent can pass. Agent can only navigate in an area of height greater than or equal to its altitude. This parameter is adjusted by the parameter H in figure 2-7.

![2-7](/en/3.2/ide/component-navmesh-2-7.png)

(Figures 2-7)

##### `agentMaxSlope`：

The slope above which Agent can navigate is considered an unpassable area.

![2-8](/zh/3.2/ide/component-navmesh-2-8.png)

(Figures 2-8)

##### `agentMaxClimb`：

Agent can climb the maximum height. This value determines the maximum height of the vertical wall that Agent can climb.

##### `cellSize`：

The size of the cell for navigation mesh. A smaller cell size generates more detailed navigation mesh, but increases the memory usage and calculates costs.

##### `cellHeight`：

The height of each cell in navigation mesh. A smaller cell height generates a more accurate navigation mesh, allowing characters to navigate more accurately in a vertical direction, such as crossing a step or slope, but increasing memory usage.

![2-9](/zh/3.2/ide/component-navmesh-2-9.png)

(Figures 2-9)

##### `tileSize`：

Navigation mesh size. Navigation mesh can be divided into tiles to generate and load navigation data more efficiently in large scenarios.



<span id="212-区域标记areaflag"></span>

<span id="212-areaflag"></span>


#### 2.1.2 Area markings areaFlag

Used to mark the area type of the current static navigation surface, such as walkable areas, water, obstacle areas, etc. Area flags can affect the agent's preferences and avoidance behavior for different areas during pathfinding.

As shown in figure 2-10, a developer can open the configuration interface by clicking on the `open Area Settings` option, adding a custom area tag type.

![2-10](/en/3.2/ide/component-navmesh-2-10.png)

(Figure 2-10)

The profile of Areas Interface is shown in figure 2-11.

![2-11](/en/3.2/ide/component-navmesh-2-11.png)

(Figure 2-11)

The significance of the parameters is described below.

##### `name`：

name of the area type, the name to be entered here will correspond to the name of the regional tags option, as shown in figure 2-12.

![2-12](/en/3.2/ide/component-navmesh-2-12.png)

(Figure 2-12)

A developer can also add a custom name, and by name value a developer can specify in the code the actions that an agent does when passing through the Area.

##### `cost`：

Specifies the relative cost or difficulty of agent crossing the surface of the type while navigation is performed. Usually a positive number, the higher value means that it is more or more difficult to pass through the surface. For example, the cost of the surface can be set at 5 for the surface, while the cost of the ordinary floor is set at 1 for the surface, which means that the gain is more difficult to cross the surface than the normal surface.

In general, by setting different areaFlags, you can control how the agent interacts with different types of surfaces during navigation. The agent will prefer paths with lower Cost during pathfinding and avoid surfaces with higher Cost. Developers can set appropriate areaFlags and Cost values for different surface types according to their own needs to affect the agent's navigation behavior.



<span id="213-异步烘焙asyn"></span>

<span id="213-asyn"></span>


#### 2.1.3 Aerial baking (asyn)

indicates whether to enable an asymmetric mesh. When you tick a asynchronous baking, the process of creating a asymmetric mesh will be performed at the backstage and will not block the execution of the main line. Enables an asymmetric generation will ensure that only one tile is generated per frame while the game is running, increasing the fluidity of the scene loading and editing.



<span id="214-分区类型partitiontype"></span>

<span id="214-partitiontype"></span>


#### 2.1.4 Subsector type partitionType

The partitioning method used to specify navigation mesh, as shown in figure 2-13, has three options: Monotone (single division), Watershed (watershed partition) and Layer (hierarchical partition).

![2-13](/en/3.2/ide/component-navmesh-2-13.png)

(Figure 2-13)

##### `Monotone`：

The Montone partition algorithm divides the NavMesh surface into a condensed polygon. It creates a simple, borderline smooth regional shape that is suitable for a simple scenario or for a low demand for a NavMesh shape. The Monotone split NavMesh generates faster and takes less than enough memory. However, for a complex scenario, the Monotone partition may produce less precise NavMesh.

##### `Watershed`：

The Watershed partition algorithm divides the NavMesh surface into different areas according to the height field. It divides the Nav Mesh surface into multiple "basins" by simulating the flow of water from high to low. Watershed divides better to accommodate complex scenarios, producing more accurate and natural Nav Mesh areas. Compared to Montershed partitions, the Nav Mesh partitions are slower to generate and more RAMs, so that Watershed partitions apply to scenarios that require higher quality requirements for Nav Mesh.

##### `Layer`：

The Layer partition algorithm divides the NavMesh surface according to the specified hierarchical structure. By setting the Layer layer, different objects can be assigned to different layers, thereby generating a layer of NavMesh. NavMesh is independent between layers, and agent can search and move only within the same layer. Layer partitions apply to scenarios that require different circuit rules for different areas, such as separation between indoors and outdoors. When using Layer partitions, care needs to be taken to properly set the Layer compliance of the object to ensure that NavMsh is properly generated.

In general, the selection of the appropriate type of partition depends on the specific needs and complexity of the project. For simple scenarios or situations where the quality requirements for NavMesh are low, Montone can be used. For complex scenarios or situations requiring greater precision about Nav Mesh, Watershed can be used. If different search rules are to be applied to different regions, Layer can be used.



#### 2.1.5 datas

Click on the `Bake NavMesh` button to bake all render node and subnode models except for dynamic node. That is, manually triggering the generation of navigation mesh (breading) will start to generate navigation mesh immediately after clicking on the `Bake NavMesh` button. The resulting result (.bin file) will be saved in the new folder (named in the image) under the setts directory. Eventually, as shown in figures 2-14, the file will automatically be added to the datas version.

![2-14](/zh/3.2/ide/component-navmesh-2-14.png)

(Figures 2-14)

As a rule, baking navigation mesh is performed after editing the scene to ensure that navigation mesh is consistent with the state of the latest scene. Changes such as moving the scene node and sub node, or rotating, require reboiling node data (in prefab, if drag into prefab is required to reboil the data). Since baked nav MeshSurface does not follow the dynamics of the scene. Developer can first click on the `clear` button to clarify the original datas data and then recry.



<span id="22-动态节点的基类basenav3dmodifle"></span>

<span id="22-navmodiflebase"></span>


### 2.2 Dynamic node base class BaseNav3DModifle

Sometimes the scene needs some dynamics, like moving floors, temporarily added barriers. These need to change mesh as node changes.`Dynamic Navigation Surface` and `Navigation Obstacle` Two components can achieve this function. They all inherit from the dynamic node base type BaseNav3DMODIFle, and their data can be dynamically added to the nav MeshSurface class below node, forming dynamic changes in the landscape path.

<span id="221-动态导航表面nav-mesh-modifier-surface"></span>

<span id="221-nav-mesh-modifier-surface"></span>


#### 2.2.1 Dynamic navigation surface (Nav Mesh Modefier Surface)

The dynamic navigation surface component is used to dynamically modify navigation mesh to make the game scene more dynamic and interactive. For example, when it is necessary to move certain areas of navigation mesh while the game is running, a dynamic navigation surface may be added to this area. This area will overwrite or modify existing navigation mesh, the user can customize the shape of the area, the type of walking area, etc.

Add a Plane2 plane to the scene Geometry and add a dynamic navigation surface to it, as shown in figure 3-1.

![3-1](/zh/3.2/ide/component-navmesh-3-1.png)

(Figure 3-1)

When you need attention, Plane2 needs to be placed under Geometry's son node, baked with Geometry before the project runs. In this way, Plane2 will generate navigation mesh, as shown in figure 3-2.

![3-2](/zh/3.2/ide/component-navmesh-3-2.png)

(Figures 3-2)

Although Geometry baked with Plane2 navigation mesh, Geometry's navigation mesh is static, Plane2's navigation mesh is dynamic. That is, Geometry's navigation mesh will not move with its model, Plane2's navigation mesh will follow its model.

If a development needs to be added by code, it needs to be baked in advance and stored in prefab so that the code dynamic can be added when the project is running.

Furthermore, node 's own location, rotation, scale will not affect data changes, but all of the sub 's position, rotation, scale will affect data changes if you delete and add reder node requires reboiling data.



<span id="222-导航障碍物nav--mesh-obstacles"></span>

<span id="222-nav--mesh-obstacles"></span>


#### 2.2.2 Nav Mesh Obstacles

Navigator barrier component is used to indicate that it is a barrier during the search process. By placing the object of the barrier in the scene, and by setting the type and shape of the barrier, it affects the generation of navigation mesh and search calculation.

As shown in Figure 3-3, barriers in the shape of boxes and cylinders are currently achieved.

![3-3](/en/3.2/ide/component-navmesh-3-3.png)

(Figures 3-3)

##### BOX

As shown in figure 3-4, the barrier in the shape of the box can set the two parameters of a central point and size.

![3-4](/zh/3.2/ide/component-navmesh-3-4.png)

(Figures 3-4)

`中心点`: Central location of the box.

`Size`: The width, height, and length of the box. These values allow the size of the box to be adjusted to match the size of the barrier.

##### CYLINDER

As shown in Figure 3-5, barriers in the cylindrical shape can set the three parameters of a central point, height, radius.

![3-5](/zh/3.2/ide/component-navmesh-3-5.png)

(Figures 3-5)

`中心点`: Central position of the cylinder.

`Height`: The height of the cylinder actually affects the vertical height of the cylinder.

`Radius`: Bottom radius of the cylinder.



<span id="23-导航代理寻路nav-agent"></span>

<span id="23-nav-agent"></span>


### 2.3 Nav Agent Path

Navigation agent search is the component that the navigation system uses to control search objects such as character or object (navigation agent) moving and searching on navigation mesh. It is the main component that interacts with the navigation system, which handles the movement, avoidance and path planning of search objects. This component is the key to enabling search objects to search and move themselves in complex environments. It works with other navigational components (e. g. static navigation surfaces, navigation barriers, etc.) to provide a complete set of navigation solutions.

Navigation agents have only cylindrical shapes, so that they can be easily calculated and the complex shapes can be considerably simplified. Moreover, the cylinders have no sharp edges, making them smoother when moving in the environment and less likely to be stuck or to cross too small a barrier. In short, using cylindricals as the collision shape of Nav Agent is the result of balancing navigation performance, adaptability and resource consumption.

As shown in figure 4-1, the selected proxy type allows the developer to reconcile some of the navigation agent 's properties.

![4-1](/zh/3.2/ide/component-navmesh-4-1.png)

(Figure 4-1)

`Radius`: Sets the proxy 's collision radius. The proxy 's occupied area on the navigation mesh is determined and affects the barrier 's collision detection.

`Height`: Sets the agent 's collision altitude. It determines the agent's altitude on the navigation mesh and affects the barrier's calision detection.

`高度偏移`: Sets the vertical deviation of the agent on the navigation mesh. Allows the proxy collider to be suspended at a certain height of the navigation mesh.

`速度`: Set up the maximum speed at which the agent moves. A larger speed allows the agent to reach the target point more quickly.

`加速度`: Set up the maximum acceleration of the agent. This determines the acceleration of the agent when he or she starts moving, stops moving or changes his or her direction.

`规避品质级别`: Defines the agent's recuse quality. It affects the agent's accuracy and efficiency in calculating the path on the navigation mesh, and the higher quality generates a more accurate and optimized path, but it may increase the calculation of the expense.

`规避优先级别`: Set the agent ' s priority for avoidance. A higher priority gives the agent a higher priority in search of a road and a safe haven. The higher the value is the smaller the priority.

`Area Mask`: Set the type of navigation area that an agent can use.



<span id="24-导航区域链接nav-mesh-link"></span>

<span id="24-nav-mesh-link"></span>


### 2.4 Navigation Area Link (Nav Mesh Link)

Navigational area links are components that are used in the navigation system to connect two different navigation mesh surfaces. It allows the creation of links between navigation mesh, allowing the role to move on these links by specifying the starting and end points of the movement, and thus to search between different navigational areas. This is useful in the game scene, especially when there are several discrete and viable walking areas, such as platforms, floors, etc.

As shown in figure 5-1, when an agent needs to find a path from the lower plane to the upper plane, it needs to use the navigation area link.

![5-1](/zh/3.2/ide/component-navmesh-5-1.png)

(Figure 5-1)

`起始点`: The starting position of the link, specifying the location and direction of the starting point of the link, from which the link will start.

`终点`: The end of the link, specifying the location and direction of the endpoint of the link, which will end.

`宽度`: The width of the link determines the size of the link that can be reached by the area.

`是否双向`: Whether or not to be a two-way link. If not ticked, the link can only be one-way, and the agent can only run from the starting point to the end point, not from the end point to the beginning.

Navigational area links are not affected by baking, and can be adjusted after baking. The starting and end of the navigation area links do not need to fully match the mesh that NavMesh bakes. They need only be within the limits of Nav Mesh's effectiveness, or very close to the Nav Mesh surface. As long as the endpoint of the navigation area links is intersectioned with or very close to Nav Mesh, it is sufficient to create an effective connection, and the endpoint is not entirely on Nav Mesh's surface.



<span id="25-动态区域体积nav-mesh-modifier-volume"></span>

<span id="25-nav-mesh-modifier-volume"></span>


### 2.5 Dynamic Area Volume (Nav Mesh Modefier Volume)

Dynamic area volume is a navigational system used to modify volume mesh compliance within a volume range. It allows a three-dimensional area to be defined in the scene, which is usually represented by a box-shaped collator and can be resized and located.

The value of the generation can affect the cost of going through the region when searching for a path. Higher intergenerational values tend to keep the role away from the region, while lower intergenerational values encourage the role to pass through it.

For example, as shown in figure 6-1, the agent moves from point A to point B, with a dynamic area size in the middle, marked as unwalk, indicating that it is not allowed to go. The agent then bypasses the area when he or she is searching for a path.

![6-1](/zh/3.2/ide/component-navmesh-6-1.png)

(Figure 6-1)



<span id="三多代理场景寻路"></span>

## III. Multi-agent search

In section II, the same type of agent is asked to search for the same type of navmesh. If in the same setting, there are different agents, tanks, etc., this requires adding multiple navigation surfaces to node navMesh. This means that multiple proxy settings are searchable with multiple navigational surfaces to be added. Different agents correspond to different navigation surfaces.

When multiple agents are added, the parameters set are the same as those described in the previous section II. The following is a simple example of the multi-agent type added.

As shown in figure 7-1, two static navigation surfaces were added to the Geometry scene to be set as proxy types for people and tanks.

![7-1](/zh/3.2/ide/component-navmesh-7-1.png)

(Figure 7-1)

Then, a tank-type agent was added to the scene, as shown in figure 7-2.

![7-2](/zh/3.2/ide/component-navmesh-7-2.png)

(Figures 7-2)

Two static navigation surfaces were baked separately, as shown in figure 7-3.

![7-3](/zh/3.2/ide/component-navmesh-7-3.jpg)

(Figures 7-3)

When baked, because of the addition of a navigational area link to a person-type agent,

![7-4](/zh/3.2/ide/component-navmesh-7-4.png)

(Figures 7-4)

Thus, the ultimate effect is shown in figure 7-5, where both people and tanks can search on Plane, but tanks cannot reach Gates, which can be reached through a link to the navigation area.

<img src="/zh/3.2/ide/component-navmesh-7-5.webp" alt="7-5" style="zoom:50%;" />

(Animation 7-5)





















