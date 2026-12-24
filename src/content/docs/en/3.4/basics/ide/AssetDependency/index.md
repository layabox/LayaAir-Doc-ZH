---
title: "set depency panel"
description: "Yes, sir. LayaAir3-IDE Added to version 3.3.4 is the built-in plugin tool to help developer quickly analyse the citation relationship between resources. Whether it is to check lost resources, clean up projects, replace materials, or undertake bulk resource management, this tool significantly improves project maintenance efficiency."
slug: "basics/ide/assetdependency"
---

> Author： Charley

Yes, sir. `LayaAir3-IDE` Added to version 3.3.4 is the built-in plugin tool to help developer quickly analyse the citation relationship between resources. Whether it is to check lost resources, clean up projects, replace materials, or undertake bulk resource management, this tool significantly improves project maintenance efficiency.

<span id="1面板打开方式"></span>

## 1. Panel opening mode

The set dependency panel is defaulted on Inspector right side. If it is closed, it can be reopened through the top menu bar's → asset dependency ', as shown in figure 1-1.

![](/zh/3.3/basics/ide-assetdependency-1-1.png) 

(Figures 1-1)

You can also choose the right button for any resource in Assets panel **"Find reference"** and jump directly to the set dependency panel, as shown in Figure 1-2.

![](/zh/3.3/basics/ide-assetdependency-1-2.png) 

(Figures 1-2)

<span id="2查找引用"></span>

## 2. Searching for references

<span id="21-查找资源被引用的情况"></span>

### 2.1 Search for references to resources

In the project, the resource reference relationship is usually very complex, and a texture map, animation or material may be hidden in multiple scenes and prefabs. Without knowing who uses the resource, it is impossible to modify, replace or delete it safely.

The " Search for Reference " function quickly generates a clear list of references that allows you to determine precisely whether a resource is still in use, whether it will be wrongly deleted, and whether it needs to be replaced uniformly. This function is particularly critical for the maintenance of large-scale projects.

When actually used, the resource can be selected on the resource panel and the right key " Search for reference ", or drag the resource into the reference input box, and the system immediately lists all scenarios, prefabs, animations, etc. that refer to the resource, as shown in figure 2-1.

![](/zh/3.3/basics/ide-assetdependency-2-1.png) 

(Figure 2-1) 

<span id="22-查找丢失的资源引用"></span>

### 2.2 Search for lost reference to resources

The "search reference" can be used not only to analyse existing resources but also to help locate resources that have been lost.

For example, when a resource is removed, the resource resource risk may be left only `UUID`. Just copying `UUID` on the middle right of the resource **Input Box** and pasting it to the " Find Reference " input box will identify all references to the lost resource, as shown in Figure 2-2.

![](/zh/3.3/basics/ide-assetdependency-2-2.png) 

(Figures 2-2)

<span id="23-批量替换资源"></span>

### 2.3 Batch replacement resources

Whether replacing lost resources or upgrading resources, the replacement function in the Search Quote can be performed quickly.

All we need is to select or drag into the resource input box " Replace with ", and then click on the resource input box 's right side replacement button, as shown in figure 2-3, to replace all references in the batch result list.

![](/zh/3.3/basics/ide-assetdependency-2-3.png) 

(Figures 2-3)

If you do not want some references to be replaced, select the corresponding entries in the list and the right-click option **Removed from List** to be excluded from the replacement, making the replacement process safer and more flexible, as shown in figure 2-4.

![](/zh/3.3/basics/ide-assetdependency-2-4.png) 

(Figures 2-4)

<span id="3查找依赖"></span>

## 3. Finding Dependence

<span id="31-查找依赖"></span>

### 3.1 Finding Dependence

Another important function of theasset dependency **"Find Dependence"** is to analyse the resource dependency chain from the opposite direction, helping the developmenter quickly understand the resource composition.

For example, a prefab relies on which texture Map, model, script, etc.. as shown in figure 3-1.

![](/zh/3.3/basics/ide-assetdependency-3-1.png) 

(Figure 3-1)

The panel will list all dependent items in the form of a checklist that will help to assess resources and the number of texture Maps, Scripts, etc., and to check for abnormal deficiencies or repeated dependency.

<span id="32-场景中查找引用"></span>

### 3.2 Searching for references in the scene

Sometimes, by looking for dependence, we find the full resource on which the scene depends, but, because node is renamed, the resource does not match the name of node. It is not easy to quickly find all node that corresponds to a resource when there is a large number of nodes in a complex structure.

You can then select the Right-Screen Reference for resource entries in the result-dependent list. You can list all node references to the resource in the current opening Hierarchy panel. Figure 3-2 shows.

![](/zh/3.3/basics/ide-assetdependency-3-2.png) 

(Figures 3-2)

<span id="4插件接口调用方式"></span>

## 4. Plugin interface call

Except... `IDE` , the method of operation,`LayaAir3-IDE` The plugin system also provides the corresponding information `API`, including query dependency (`queryDependency`), reference to query(s) `queryReference`) and replace the reference (`replaceReference`. The interfaces are in the core category. `IEditorEnv.AssetDependencyTool` , facilitate the use of developer in your own plugin.

The sample code is as follows:

```typescript
let result = await IEditorEnv.AssetDependencyTool.queryReference([
    "45897bb8-a4bd-4607-a70e-ba1a7546882f"
]);
```