---
title: "Program Blueprint"
description: "The blueprint is a visualized script system provided by the LayaAir engine, and the developer can create a script code by means of a link, without the need to create a TypeScript code. The blueprint supports the creation of different types of blueprints from the Script, Sprite3D, UI derivatives, etc., and the way the blueprints are used varies according to the type of inheritance:"
slug: "ide/assets/blueprint/blueprintscript"
---

> Version > = 3.2 beta3

<span id="一概述"></span>

## 1. Overview

The program blueprint is a visual script system provided by the LayaAir engine, and the program template can create the script code by connecting. The program blueprint supports the creation of the inheritance.`Script`、`Sprite3D` The different types of blueprints, such as those derived from the UI, vary according to the type of succession and are used in different ways:

- **Blueprint for succession `Script`**: Adds as component to node, consistent with the use of code script component.
- **Blueprint for succession `Sprite3D`**: To drag directly into 3D scenes as 3D node.
- **A blueprint to inherit the UI derivatives**: To drag directly into 2D scenes as UI node.

> For a detailed description of the use of the program Blueprint Editor, please refer to [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/).



<span id="二创建程序蓝图资源"></span>

## II. Creating a blueprint resource for the process

<span id="21-启用蓝图模块"></span>

### 2.1 Launch of blueprint module

The blueprint module needs to be ticked in the `Project Settings` panel of LayaAir-IDE before it is used.

<span id="22-创建蓝图文件"></span>

### 2.2 Create Blueprint File

Under the project resource (Asset) directory, create a blueprint by clicking on "+" or right-click, and then select the type that the blueprint is to inherit. When created, a blueprint file is generated in the resource directory (`.bp`).

The Double-Click blueprint file opens Blueprint Edit for visualizing logic.



<span id="三蓝图资源属性"></span>

## III. Blueprint Resources

After the blueprint file is selected in the resource directory, basic information about the blueprint can be viewed in the Inspecor panel:

- **Type of succession**: Key categories inherited from the blueprint (e.g. `Script`, `Sprite3D`, etc.).
- **External Visible Variables**: Defined in the blueprint and marked as externally visible variables that can be directly assigned in IDE Inspector.



<span id="四蓝图资源的使用方式"></span>

## IV. How the blueprint resources are used

The blueprint documents for different inheritance types are used in different ways:

| Type of succession | Usage |
| --- | --- |
| `Script`（ component ） | Automatically fill to the IDE list of components, add to any node through the `Add Component` button, or directly drag to Inspector |
| `Sprite3D`（3D node ） | Hierarchy directory to drag directly into 3D scenes or 3D scenes |
| UI derivatives (2D node) | Hierarchy directory that drags directly into 2D or directly into 2D |

> For further information on the management of blueprint resources, please refer to [Blueprint Resources](/ide/assets/blueprint/).



<span id="五蓝图与代码的互操作"></span>

## V. Interoperability of blueprints and codes

The program blueprint supports interoperability with the TypeScript code. By using the blueprint decorator in the code, you can expose the custom classes, functions, functions, compliance to Blueprint Editor:

- `@bpClass`: Exposure to the blueprint.
- `@bpProperty` / `@bpAccessor`: expose the blueprint to the program.
- `@bpFunction`: Exposure of functions to blueprints.

> For details on the blueprint decorator, please refer to the part "Roudor" in [The Blueprint of Procedures](/ide/shaderblueprint/blueprint/).
