---
title: "Program Blueprint 3D component"
description: "The program blueprint 3D component is a script component created by visualizing Blueprint Editor, which has the same functionality as a custom component (Laya.Script) created by TypeScript code, but does not need to prepare a code, but is logical by connecting it."
slug: "ide/component/blueprintscript"
---

> Version > = 3.2 beta3

<span id="一概述"></span>

## 1. Overview

The program blueprint 3D component is a script component created by visualizing Blueprint Editor, which has the same functionality as a custom component (`Laya.Script`) created by TypeScript code, but does not need to prepare a code, but is logical by connecting it.

The blueprints have a full life-cycle approach as well.`onAwake`、`onEnable`、`onUpdate`、`onDestroy`), mouse event methods, keyboard event methods and physical event methods, are fully consistent with the behaviour of the code script component.

> For the life cycle and built-in approach of the component script, please refer to [Internalization method for component criptt](/ide/customcomponent/system/).



<span id="二创建蓝图脚本组件"></span>

## Create blueprints

<span id="21-创建蓝图文件"></span>

### 2.1 Create blueprint documents

First, you need to tick the blueprint module in Project Setings to enable the blueprint function.

Then, under the project resource directory, a blueprint is created by clicking on "+" or right-click, choosing to inherit the `Script` category. The blueprint is created to create a blueprint file in the resource directory (`.bp`).

> For more information on the creation and use of the editor of the blueprint, please refer to [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/).

<span id="22-添加到3d节点"></span>

### 2.2 Add to 3D none

The blueprints to inherit the class of component (`Script`) will automatically be filled into the IDE list of componts. The blueprints are added to 3D node in two ways:

- **Add to the component list**: Select 3D node, click the `Add Component` button on the Infoctor and find the corresponding blueprint in the component list and add.

- **Drag Add**: Add the blueprint file directly from the resource directory to the Infoctor.

After adding success, you can see the blueprint script component in Inspect, the same way that the normal script displays.



<span id="三蓝图组件属性"></span>

## III. Blueprint

The blueprints for the sketcht component displayed in Inspector depend on the **External Visible Variables** defined in the blueprint.

When creating variables in Blueprint Editor, you can control whether the variables are visible to the outside through the eye icon. The visible variables are shown in Inspect, and the developer can directly assign values to these variables in IDE, similar to the property that was exposed by the `@property` decorator in the code Script.

> For the creation and use of variables in the blueprint, please refer to the "Creating Variable" section in [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/).



<span id="四蓝图与代码脚本的对比"></span>

## Comparison of blueprints and codes

| Contrast | Blueprint | CodeScriptcomponent |
| --- | --- | --- |
| Create With | Blueprint Editor Visualize Create | TypeScript code writing |
| Life-cycle approach | Trigger by Event node | Rewrite Method Directly in Code |
| Variable Exposure | Eye icon controls visibility | `@property` Decorator |
| Logical realization | Node Connect | Write Code |
| Debug Method | Blueprint debug point | Debug code breakpoint |
| Applied scene | Fast prototype, simple logic, non-programmer | Complex logic, high performance requirements |

Blueprint Script and Code Script can be used in combination. Through blueprint decorators (`@bpClass`, `@bpFunction`, `@bpProperty`, etc.), custom code coponts can be exposed to Blueprint Editor, and the blueprints and codes are interoperable.

> For details on the use of blueprint decorators, please refer to the part of the Blueprint decorator in [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/).
