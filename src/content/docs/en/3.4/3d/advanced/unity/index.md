---
title: "Unity resource export plug-in"
description: "The Unity resource export plugin introduction page: describes how the plugin is located and downloaded, provides a series of document guides (installation, capability overview, export flow and topic details pages) and describes the loading and display of the export product in LayaAir-IDE."
slug: "3d/advanced/unity"
---

<span id="一关于插件"></span>

## 1. About plug-ins

The main reason for the Unity plugin programme is mainly to support the development of resources purchased by developer in the Unity Resource City, which can be moved unconsciously to LayaAir IDE for related development work, where the Unitity Resource City has a certain amount of fine and high-quality artist resources and where the Unity Resource Exporter can move these fine artist resources to the IDE of the LayaAir Engine for development, which is undoubtedly an invisible aid for some small and beautiful projects, and which would allow quality developer with Unity experience to enter HTML5 and mini game industries at lower learning costs.

Download address of plugin: https://github.com/layabox/LayaAir3.0UnityPlugin



> Download the latest version of the plugin from the developer. See steps for installation and import.[Install and Export Window Introduction](/unity-plugin/install/)。

:::tip[Plugin migrates to artist assets]
Export plugins solve the migration of geometric / geometric / animated resource data such as animated; MonoBehaviour Script only exports sequenced values, without converting logic codes. Interactive and play logic needs to be done LayaAir In-house engineering TypeScript Rerealization.
:::

<span id="二文档导读"></span>

## II. Guidance for documents

This section is an introduction page to the series of plugins, and the full text is read in the following order:

| Document | Contents |
| --- | --- |
| [Install and Export Window](/unity-plugin/install/) | Environmental requirements, two modes of installation, installation of notice (colour space, etc.), menu and export window control instructions, typical export process |
| [Export Capabilities at a Glance](/unity-plugin/) | Module-by-Module Checking Capabilities Summary: Scene / node / Component, Mesh, MATERIAL, Particle, Animation, 2D Sprite, Texture, Custom Script, and Clear Unsupported Component |
| [Whole Export Process](/unity-plugin/overview/) | Main link panorama from the click export to the file faller: complete distribution, coordinate system conversion, product file type |
| [Mesh Export](/unity-plugin/mesh/) | Top structure, coordinates flipped, son mesh, musculoskeletal grouping, etc. `.lm` Export Details |
| [Export to Metal and Shader](/unity-plugin/material-shader/) | Shader name map to `.lmat`, HDR decomposition, sky box exception and manual registration of custom Shader map |
| [Custom Shader Export](/unity-plugin/custom-shader/) | HLSL → GLSL Unregistered Shader automatically converts the water flow line and capability boundary |
| [particle system export](/unity-plugin/particle/) | LayaAir 3 party styles (GPU / CPU / VFX) overviews, GPU/CPU double path export of Shuriken particles, VFX Graph export support |
| [Animated Export](/unity-plugin/animation/) | Property Curve `.lani`, Animator State Machine, 2D Color Animated Streaming |
| [2D prite Export](/unity-plugin/sprite-2d/) | SpriteRenderer → UI3D Export structure for +atlas |
| [List of issues and questions](/unity-plugin/known-issues/) | Suspected problem documentation and bypassing methods based on source-based verification and physical detection |

<span id="快速上手"></span>

### Quick!

1. **Install Plugins**: Import the Unity project after downloading press [Install Steps](/unity-plugin/install/).
2. **Confirmation of scope of support**: Confirmation of the exportability of functions used in the scene against [Export Capabilities at a Glance](/unity-plugin/) is not supported by functions that are not included in the list.
3. **Configure and Export**: Export after export window selection / preset mode, setting up save path, process details [Whole Export Process](/unity-plugin/overview/).
4. **Import LayaAir- IDE**: The contents of the `assets` catalogue of the product into the LayaAir project are loaded and shown in sub-sections III and IV below.

> The LayaAir engine plugin will also be continuously updated, and the new engine version will be upgraded to allow attention to be paid to the version of the update log and to changes in the series of documents.

<span id="三导出文件类型的说明"></span>

## Description of the type of export document

| **Suffixes for files** | **Description of the export file type**                                       |
| :------------- | :----------------------------------------------------------- |
| **.ls**        | Scene file, select the type of file to be generated when exporting the `场景Scene3D` category. The complete scenario information is exported, containing the various data, lightmap, model, location, etc. that are required for the scenario. So, when you need to export the settings associated with the scene, you have to export them using the Scene3D category, and a file with the suffixing `.ls` is visible. |
| **.lh**        | preset file, select the type of file to be generated when exporting category `预设Sprite3D`. Compared to scenario files that have a suffix of `.ls`, there is a lack of information about environmental light, environmental reflections, scene mist effects, etc. that are relevant to scene rehearsing. |
| **.lm**        | Model data files, usually in FBX format, are converted.                      |
| **.lmat**      | The database file is the model information set in unity. When loading `.ls` or `.lh` files, the.lmat file is automatically loaded to produce the model. You can load it using the Material class. |
| **.lani**      | Animated data files, if animated by the model, the animation configuration files that will be generated after export, containing animated frame data. Loading can be loaded using the AnimationClip class. |
| **.jpg**       | The JPEG formatted texture photo file.                                     |
| **.png**       | The PNG formatted texture photo file.                                      |
| **.hdr**       | Photo files in HDR format required for the panorama skybox                              |

> For complete product types (including 2D atlas, `.cubemap`, running hours, script, etc.) see [Whole Export Process](/unity-plugin/overview/#-产物文件类型).

<span id="四导出后的加载显示"></span>

## IV. Loading after export

If the exported Unity resources are to be displayed through the LayaAir engine without considering other logic, the resources need to be loaded first.

<span id="41-场景的加载显示"></span>

<span id="41-basic-properties-of-the-inspector-panel"></span>


### 4.1 Loading of scenes

When we want to export the entire scene, you can select the scene and set the path for the export. As shown in figure 4-1, the export path is proposed to be set to a folder on the LayaAir IDE project directory `assets`, and the directory under theassets directory, which is left to the developer.

![5-1](/zh/3.0/3d/advanced-unity-5-1.png)

(Figure 4-1)

After export, just open the `.ls` file in the IDE, so that the scene can be loaded.

When the scene is opened, the resulting scene does not have environmental light and requires a baker switch under Scene3D hierarchy. Clicking on `Bake`, as shown in figure 4-2, predicting environmental light and light data for the current scenario.
In this way, the effect after baking is the effect we want.

![5-2](/zh/3.0/3d/advanced-unity-5-2.png)

(Figures 4-2)

<span id="42-预设的加载显示"></span>

<span id="42-camera-properties"></span>

<span id="52-loading-display"></span>


### 4.2 loading display of preset

As shown in figure 4-3, preset is exported mainly to use some node resources when it is not necessary to export the entire scenario in its entirety. Or some node resources require a separate export reuse or code dynamic use.

![4-3](/zh/3.0/3d/advanced-unity-5-3.png)

(Figures 4-3)
