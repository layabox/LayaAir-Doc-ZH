---
title: "Program blueprint 2D component"
description: "The program blueprint 2D component is a script component created by visualizing Blueprint Editor, which can be added to 2D node. It has the same function as a custom component (Laya.Script) created by TypeScript code, but logic is achieved by node connection, without code writing."
slug: "ide/component/2d/blueprintscript"
---

> Version > = 3.2 beta3

<span id="一概述"></span>

## 1. Overview

The program blueprint 2D component is a script component created by visualizing Blueprint Editor, which can be added to 2D node. It has the same function as a custom component (`Laya.Script`) created by TypeScript code, but logic is achieved by node connection, without code writing.

The blueprints have a full life-cycle approach as well.`onAwake`、`onEnable`、`onUpdate`、`onDestroy`), mouse event methods, keyboard event methods and physical event methods, are fully consistent with the behaviour of the code script component.

> For the life cycle and built-in approach of the component script, please refer to [Internalization method for component criptt](/ide/customcomponent/system/).



<span id="二创建蓝图脚本组件"></span>

## Create blueprints

<span id="21-创建蓝图文件"></span>

### 2.1 Create blueprint documents

First, you need to tick the blueprint module in Project Setings to enable the blueprint function.

Then, under the project resource directory, create a blueprint for script component by clicking on "+" or right-click to create a blueprint, choosing to inherit the `Script` class.

> For more information on the creation and use of the editor of the blueprint, please refer to [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/).

<span id="22-添加到2d节点"></span>

### 2.2 Add to 2D node

The blueprints to inherit the class of component (`Script`) will automatically be filled into the IDE list of components. The blueprints are added to 2D node in two ways:

- **Add to the component list**: Select 2D node, click the `Add Component` button on the Infoctor and find the corresponding blueprint in the component list and add it.

- **Drag Add**: Add the blueprint file directly from the resource directory to the Infoctor.

After adding success, you can see the blueprint script component in Inspect, the same way that the normal script displays.

> Note: blueprint component `Script`) can be added to either 2D node or 3D node, because `Script` Component has no restrictions on the node type.`Button`、`Image` The blueprint is only used as a 2D node directly, not as a component added.



<span id="三蓝图组件属性"></span>

## III. Blueprint

The blueprints for the sketcht component displayed in Inspector depend on the **External Visible Variables** defined in the blueprint.

When creating variables in Blueprint Editor, you can control whether the variables are visible to the outside through the eye icon. The visible variables are shown in Inspect, and the developer can directly assign values to these variables in IDE, similar to the property that was exposed by the `@property` decorator in the code Script.

> For the creation and use of variables in the blueprint, please refer to the "Creating Variable" section in [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/).



<span id="四2d场景中的蓝图使用场景"></span>

## IV. THE SHOWING OF THE SHOW OF THE SHOW OF 2D

In 2D scenes, blueprints are often used for the following scenarios:

- **UI Interactive Logic**: Interactive behaviour of UI by clicking on blueprint processing buttons, list rolling etc.
- **2D Animation Control**: Controls the movement, rotation, scale and other animation effects of the sprite through blueprints.
- **Game Logic**: A blueprint to achieve simple rules of the game, collectision response, etc.
- **Event communications**: Incidental communication between different nodes is achieved through the blueprint event distributor.

> Blueprint Script and Code Script can be used in combination. By Blueprint Decorator (Stander) `@bpClass`、`@bpFunction`、`@bpProperty`) you can get a custom code code exposed to Blueprint Editor and get the blueprints and code to work together.[The Blueprint of Procedures](/ide/shaderblueprint/blueprint/) The part of the Blueprint Decorator.
