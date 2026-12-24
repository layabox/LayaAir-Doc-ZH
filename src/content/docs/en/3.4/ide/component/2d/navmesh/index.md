---
title: "2D Pathfinding"
description: "In modern game development, the automatic pathfinding feature has become one of the indispensable basic functions. Whether it's the automatic movement of characters, the patrol of NPCs, or the following of pets, a pathfinding system is required. Click on a position in the scene, and the character (Agent) will automatically find a path to reach the destination. There may be many obstacles during the pathfinding process, and the character will automatically bypass the obstacles to reach the end point."
slug: "ide/component/2d/navmesh"
---

<span id="一概述"></span>

## 1. Overview

In modern game development, the automatic pathfinding feature has become one of the indispensable basic functions. Whether it's the automatic movement of characters, the patrol of NPCs, or the following of pets, a pathfinding system is required. Click on a position in the scene, and the character (Agent) will automatically find a path to reach the destination. There may be many obstacles during the pathfinding process, and the character will automatically bypass the obstacles to reach the end point.

LayaAir provides a 2D search solution for developer. There are a number of ways to achieve it. One of the more traditional ways is to use the "A* search" algorithm, which is used for many page and end trips.[Here.](/basics/ide/importjslibrary/) The methods provided are sufficient.

This article introduces the built-in 2D pathfinding system NavMesh2D in LayaAir. Before using it, first, you need to check the "Navigation and Pathfinding" module in the "Project Settings" panel, as shown in Figure 1-1,

![1-1](/zh/3.3/ide/component-2d-navmesh-1-1.png)

(Figures 1-1)

The 2D pathfinding system is implemented through two components: 2D navigation mesh surface (NavMesh2DSurface) and 2D navigation agent (Nav2DAgent). The 2D navigation mesh surface defines the navigation mesh, representing the area where the character can move. The 2D navigation agent defines the pathfinding agent, which is used to represent the main object of pathfinding (characters, NPCs, vehicles, etc.).



<span id="二2d导航网格表面"></span>

## 2. 2D Navigation Mesh Surface

As shown in Figure 2-1, there is a 2D scene with a terrain background. There are mountains, lakes, paths, etc. in the scene,

<img src="/zh/3.3/ide/component-2d-navmesh-2-1.png" alt="2-1" style="zoom:60%;" />

(Figure 2-1)

<span id="21-组件属性"></span>

### 2.1 Component properties

Add a sprite to this topography background to create navigation mesh. Add`2D导航网格表面` component] to Sprite, as shown in Figure 2-2.

![2-2](/zh/3.3/ide/component-2d-navmesh-2-2.png)

(Figures 2-2)

The added component is shown in Figure 2-3,

![2-3](/zh/3.3/ide/component-2d-navmesh-2-3.png)

(Figures 2-3)

The properties are introduced respectively:

<span id="211-代理类型agenttype"></span>

<span id="211-agent-type-agenttype"></span>


#### 2.1.1 Type of agent `agentType`

Used to specify the type of agent for pathfinding on this navigation surface. In the pathfinding system, an agent is an abstract concept used to represent the main object of pathfinding, such as characters, NPCs, and vehicles in the game. Different types of agents have different characteristics and limitations during pathfinding, such as size, movement mode, and types of accessible areas. The role of agent type is to enable developers to flexibly set and adjust local pathfinding parameters according to different types of pathfinding objects in the game to meet the needs of the game.

The default value is Humanoid (humanoid character), indicating the navigation settings suitable for humanoid characters and is suitable for most humanoid character navigation in games.

As shown in figure 2-4, the developer can open the configuration interface by selecting the `open Agent Settings` option and adding a custom proxy type.

![2-4](/zh/3.3/ide/component-2d-navmesh-2-4.png)

(Figures 2-4)

The configuration page of Agents is shown in Figure 2-5,

![2-5](/zh/3.3/ide/component-2d-navmesh-2-5.png)

(Figures 2-5)

Note that this page is not to adjust the agent itself but to adjust the terrain applicable to this agent. The meanings of its parameters are introduced below,

`agentName`: Name of the Agent type that applies on the surface of the Navigation mesh. The name will be given here in the same name as the proxy type option, as shown in Figure 2-6.

![2-6](/zh/3.3/ide/component-2d-navmesh-2-6.png)

(Figures 2-6)

`agentRadius`: This value determines the minimum distance between Agent and the barrier during navigation. A larger radius will keep Agent from the barrier a greater distance.

`cellSize`: The size of the cell size of the Navigation mesh. A smaller cell size generates more detailed navigation mesh, but increases the memory usage and calculates the cost.

`tileSize`: tiles size of navigation mesh. Navigation mesh can be divided into tiles to generate and load navigation data more efficiently in large scenes.



<span id="212-区域标记areaflag"></span>

<span id="212-area-flag-areaflag"></span>


#### 2.1.2 Area marking `areaFlag`

Used to mark the area type of the current static navigation surface, such as walkable areas, water, obstacle areas, etc. Area flags can affect the agent's preferences and avoidance behavior for different areas during pathfinding.

As shown in figure 2-7, a developer can open the configuration interface by clicking on the `open Area Settings` option, adding a custom area tag type.

![2-7](/zh/3.3/ide/component-2d-navmesh-2-7.png)

(Figures 2-7)

The configuration interface of Areas is shown in Figure 2-8,

![2-8](/zh/3.3/ide/component-2d-navmesh-2-8.png)

(Figures 2-8)

`name`: The name of the area type is given here and the name will correspond to the name of the regional tags option, as shown in figures 2-9.

![2-9](/zh/3.3/ide/component-2d-navmesh-2-9.png)

(Figures 2-9)

`cost`: The relative cost or difficulty of designating an agent to pass through the surface of the type during navigation is usually a positive number, with higher values indicating that it is more or more difficult to pass through the surface. For example, a surface Cost can be set at 5, while a normal surface Cost can be set at 1, indicating that it is more difficult to cross the surface than a normal surface.

In general, by setting different areaFlags, you can control how the agent interacts with different types of surfaces during navigation. The agent will prefer paths with lower Cost during pathfinding and avoid surfaces with higher Cost. Developers can set appropriate areaFlags and Cost values for different surface types according to their own needs to affect the agent's navigation behavior.



<span id="213-异步生成asyn"></span>

<span id="213-asynchronous-generation-asyn"></span>


#### 2.1.3 Astral generation `asyn`

Indicates whether to enable the asynchronous generation of navigation. When asynchronous baking is checked, the generation process of the navigation mesh will be performed asynchronously in the background without blocking the execution of the main thread. Enabling asynchronous generation can ensure that only one tile is generated per frame during game runtime, improving the fluency of scene loading and editing.



<span id="214-分区类型partitiontype"></span>

<span id="214-partition-type-partitiontype"></span>


#### 2.1.4 Subsector type `partitionType`

Used to specify the partitioning method of the navigation mesh. As shown in Figure 2-10, there are three options: Monotone (monotone partitioning), Watershed (watershed partitioning), and Layer (hierarchical partitioning).

![2-10](/zh/3.3/ide/component-2d-navmesh-2-10.png)

（2-10）

`Monotone`: Using a single polygon partition algorithm, the creation of the navigation mesh area is simple and the edge is smooth and suitable for a simple scenario. The mootone splits the navigation mesh to generate faster and take less of the RAM. However, the mootone split may not produce enough precision for complex scenarios.

`Watershed`: The Watershed partition of navigation mesh is slower to generate and takes more memory than the Montone partition, but the Watershed partition is better suited to complex scenarios, producing more precise and natural areas of navigation mesh, applying to scenarios where the quality of navigation mesh is more demanding.

`Layers`: Applicable to scenario where different circuit rules need to be applied to different regions.



<span id="215-数据datas"></span>

#### 2.1.5 Data `datas`

Click on the `Bake` button to pop out the baked panel and select the baked son node from Hierarchy panel (surface node added 2D navigation mesh surface component) and drag into the baked panel to select node for bake as required, as shown in figure 2-11.

![2-11](/zh/3.3/ide/component-2d-navmesh-2-11.png)

(Figure 2-11)

`Active`: Indicates whether the node is involved in the generation of navigation mesh. When ticking, the node data is used to generate navigation mesh. When not ticked, the node is completely ignored.

`Bake From`：

- Graphics generates navigation mesh from Sprite's graphic data. As shown in figure 2-12,

![2-12](/zh/3.3/ide/component-2d-navmesh-2-12.png)

(Figure 2-12)

- Physics generates navigation mesh from physical collator data. As shown in figure 2-13,

![2-13](/zh/3.3/ide/component-2d-navmesh-2-13.jpg)

(Figure 2-13)

- MeshRender generates data from mesh data. As shown in figure 2-14,

![2-14](/zh/3.3/ide/component-2d-navmesh-2-14.jpg)

(Figures 2-14)

- None does not use any available data.

When set, click on the `Bake` button at the upper right corner to generate the navigation mesh file, and click `Clear` if you need to reselect node.

The final baking result (.bin file) will be saved in a new folder created in the assets directory (named after the scene where the node is located). Moreover, the baked file will be automatically added to the datas property.

As a rule, baking scenario mesh is performed after the editing of the scene is completed to ensure that the scenario mesh is consistent with the state of the latest scene. Changes such as moving the scene and the sub node position, or rotating it, require reboiling node data (in prefab, if drag into prefab is required to reboil the data). Because baked navigation mesh does not follow the dynamics of the scene. Developer can first click the `clear` button to remove the original datas data and then recry.



<span id="216-最大简化误差maxsimplificationerror"></span>

#### 2.1.6 Maximum simplification error `maxSimplificationError`

Defines the maximum error value allowed when simplifying the polygon border, mainly used to control the degree of simplification of the navigation mesh. This value affects the generation quality of the navigation mesh. A larger value results in a higher degree of simplification, generating a rougher navigation mesh with better performance. A smaller value results in a lower degree of simplification, generating a more accurate navigation mesh but with greater performance consumption.

A larger value reduces the complexity of the navigation mesh and improves the pathfinding performance. Therefore, for simple scenes, a larger value can be used. But the value should not be set too large, otherwise, it may lead to inaccurate pathfinding.

A smaller value retains more details and improves the accuracy of pathfinding. Therefore, for scenes that require precise pathfinding, it is recommended to use a smaller value. But do not set it too small, which may cause unnecessary performance overhead.



<span id="217-凸多边形区域areas"></span>

<span id="217-convex-polygon-area-volumes"></span>


#### 2.1.7 Conic polygonal region `areas`

Represents a component used in the navigation system to modify the properties of the navigation mesh within a certain area. It allows defining an area in the scene and adjusting its size, shape, position, etc. There is no need to re-bake after setting, and the parameters are shown in Figure 2-15.

![2-15](/zh/3.3/ide/component-2d-navmesh-2-15.png)

(Figures 2-15)

`Position`: Positioning of dynamic areas.

`Scale`: Set up scale for dynamic areas.

`Rotation`: Set the dynamic area rotation.

`AreaFlag`: Regional marker of dynamic areas.

`Datas`: Set the top position and number of the dynamic area shapes.

`Edit Shape`: After clicking, you can edit the shape of a dynamic area by the mouse drag in the scene.

Developers can set the modified area to a different area flag (areaFlag), that is, set a different cost value (cost) for this area. This cost value will affect the cost calculation when passing through this area during pathfinding. A higher cost value will make the character tend to avoid this area, while a lower cost value will encourage the character to pass through this area.

For example, as shown in Figure 2-16, when the agent moves from point A to point B, there is a dynamic area in the middle, and its area flag is unwalk, indicating that it is not walkable (the orange part indicates the walk area). Then the agent will bypass this area during pathfinding.

![2-16](/zh/3.3/ide/component-2d-navmesh-2-16.png)

(Figures 2-16)



<span id="218-障碍物obstacles"></span>

#### 2.1.8 Obstacles `obstacles`

Used to represent the areas regarded as obstacles during pathfinding. By placing obstacle areas in the scene and setting the size and shape of the obstacles, it affects the generation of the navigation mesh and the calculation of pathfinding. The parameters are shown in Figure 2-17.

![2-17](/zh/3.3/ide/component-2d-navmesh-2-17.png)

(Figures 2-17)

`Position`: Position of barrier.

`Scale`: Scale for creating barriers.

`Rotation`: Rotation of barriers.

`AreaFlag`: Area marking of barriers.

`MeshType`: Type of barrier set: box, cycle, mesh.

`Edit Shape`: After clicking, you can move the barrier through the mouse drag in the scene.

As shown in Figure 2-18, the box-type obstacle can change the navigation mesh without re-baking (the orange part is the previously baked navigation mesh).

![2-18](/zh/3.3/ide/component-2d-navmesh-2-18.png)

(Figures 2-18)



<span id="219-导航网格链接navmeshlink"></span>

#### 2.1.9 Navigation mesh link `navMeshLink`

A component used to connect two different navigation mesh surfaces. It allows creating links between navigation meshes. By specifying the start and end points during movement, the character can move on these links and thus perform pathfinding between different navigation areas. The parameters are shown in Figure 2-19,

![2-19](/zh/3.3/ide/component-2d-navmesh-2-19.png)

(Figures 2-19)

`AreaFlag`: Sets the regional tags for the navigation area link.

`Start`: The starting position of the link, specifying the location and direction of the starting point of the link, from which the link will start.

`End`: The end of the link, specifying the location and direction of the endpoint of the link, which will end.

`Width`: The width of the link determines the size of the link that can be reached by the area.

`Bidirectional`: Whether or not to be a two-way link. If not ticked, the link can only be one-way, and the agent can only run from the starting point to the end point, not from the end point to the beginning.

As shown in Figure 2-20, when the agent needs to find a path from the area on the left to the area on the right, the navigation area link component is required.

![2-20](/zh/3.3/ide/component-2d-navmesh-2-20.png)

(Figures 2-20)



<span id="22-生成导航区域"></span>

### 2.2 Generate Navigation Area

To implement pathfinding navigation in the scene of Figure 2-1, you first need to generate a pathfinding area based on the terrain. Taking baking the graphics area as an example, you first need to outline the terrain using the graphics property of the sprite, as shown in Figure 2-21. Use the sprite to outline the mountain path (this is only for demonstration and does not strictly control the boundary).

![2-21](/zh/3.3/ide/component-2d-navmesh-2-21.png)

(Figure 2-21)

The graphics of node sprite(7) is the same size as the background, and the 2D navigation mesh surface component is added to the node surface. The area flag is set to walk. The baking settings are shown in Figure 2-22,

![2-22](/zh/3.3/ide/component-2d-navmesh-2-22.png)

(Figure 2-22)

The final baking effect is shown in Figure 2-23, which is all the passable areas.

<img src="/zh/3.3/ide/component-2d-navmesh-2-23.png" alt="2-23" style="zoom:67%;" />

(Figures 2-23)



<span id="三2d导航代理"></span>

## 3. 2D Navigation Agent

The navigation agent is a component used in the navigation system to control the movement and pathfinding of pathfinding objects such as characters or objects on the navigation mesh. It is the main component for the interaction between the pathfinding object and the navigation system and is responsible for handling the movement, obstacle avoidance, and path planning of the pathfinding object. This component is the key to achieving autonomous pathfinding and movement of the pathfinding object in a complex environment.

The navigation agent is only circular, which simplifies calculations and greatly simplifies complex shapes. Moreover, the circle has no sharp corners, making the agent move more smoothly in the environment and less likely to get stuck or cross small obstacles.

<span id="31-组件属性"></span>

### 3.1 Component properties

Create a node in the scene and add the 2D navigation agent component to it, as shown in Figure 3-1,

![3-1](/zh/3.3/ide/component-2d-navmesh-3-1.png)

(Figure 3-1)

After selecting `代理类型`, developer can regulate some of the navigation agent's property:

| Chinese property   | English property name       | Property Interpretation                                                     |
| ------------ | ---------------- | ------------------------------------------------------------ |
| Radius         | Radius           | Sets an agent's collision radius. Determines the agent's occupied area on the navigation mesh and affects the barrier's collision detection. |
| Speed         | Speed            | Sets the maximum speed at which the agent moves. A larger speed allows the agent to reach the target point faster. |
| Maximum acceleration   | Max Acceleration | Sets the maximum acceleration of an agent. This determines the acceleration of an agent when he or she starts moving, stops moving or changes his or her direction. |
| Avoid Quality Level | Quality          | Defines the agent 's recuse quality. This affects the agent 's accuracy and efficiency in calculating the path on the navigation mesh, and the higher quality generates a more accurate and optimal path, but may increase the calculation of the expense. |
| Avoiding Priority | Priority         | Sets the agent priority for avoidance. A higher priority gives the agent a higher priority in search of a road and a safe haven. The lower the value, the higher the priority. |
| Type of Navigation Area | Area Mask        | Sets the type of navigation area that the agent can use. You can limit the agent to moving only within a particular type of area. |



<span id="32-角色寻路"></span>

### 3.2 Character Pathfinding

First, you can create a Sprite node (Hit) in the scene and draw a graphic to display the position clicked by the mouse. Use another Sprite node (allow) and draw a graphic to represent the character for pathfinding, as shown in Figure 3-2,

![3-2](/zh/3.3/ide/component-2d-navmesh-3-2.png)

(Figures 3-2)

Create a custom component script on the surface node in Figure 2-21:

```typescript
import Sprite = Laya.Sprite;
import Component = Laya.Component;
import Nav2DAgent = Laya.Nav2DAgent;

const { regClass, property } = Laya;

@regClass()
export class TestSprite extends Laya.Script {

    // Location to use to display mouse clicks
    @property({ type: Laya.Sprite })
    public hit: Sprite;

    private _temp: Sprite;
    private _allAgent: Nav2DAgent[] = [];

    private findCompents(lists: any[], sprite: Sprite, componentType: typeof Component) {
        let comp = sprite.getComponent(componentType);
        if (comp != null) {
            lists.push(comp);
        }
        for (var i = 0; i < sprite.numChildren; i++) {
            let child = sprite.getChildAt(i) as Sprite;
            this.findCompents(lists, child, componentType);
        }
    }

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        let sprite = this.owner as Laya.Sprite;
        //sprite.cache = true;
        this._temp = new Laya.Sprite();
        this.owner.scene.addChild(this._temp);
        this.findCompents(this._allAgent, sprite.scene, Nav2DAgent);
    }


    onMouseClick(evt: Laya.Event): void {
        let pos = new Laya.Vector2(evt.stageX, evt.stageY);
        console.log("click", pos);
        this._temp.graphics.clear();
        this._allAgent.forEach((agent) => {
            agent.destination = pos;
            let paths = agent.getCurrentPath();
            if (paths.length >= 2) {
                let points: any = []
                paths.forEach((point) => {
                    points.push(point.pos.x, point.pos.z);
                });
                this._temp.graphics.drawLines(0, 0, points, "#00000030", 5);
            }


        })
        this.hit.pos(pos.x, pos.y);
    }
}
```

In this way, the position clicked by the mouse is the destination, and the character will automatically avoid obstacles and reach the destination. The effect is shown in the animation 3-3,

<img src="/zh/3.3/ide/component-2d-navmesh-3-3.gif" alt="3-3" style="zoom: 50%;" />

(Animation 3-2)































