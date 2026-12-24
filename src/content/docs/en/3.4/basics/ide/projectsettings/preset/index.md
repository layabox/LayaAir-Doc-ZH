---
title: "preset"
description: "Preset values are used to define the default behaviour and editing environment of the project in IDE. It does not directly affect the final build-up product, but rather determines the default profile of the new resource, the working environment at the time of editing, and the way the scenario and object are organized. A rational configuration of the preset values reduces the cost of duplicate settings and aligns them with the editorial experience of team collaboration."
slug: "basics/ide/projectsettings/preset"
---

> Author: Charley

Preset values are used to define the default behaviour and editing environment of the project in IDE. It does not directly affect the final build product, but determines the **Default for new resources, working environment for editing and the way the scenes and objects are organized**. A rational configuration of preset values reduces the cost of double setting and maintains a consistent editorial experience in team collaboration.

These preset values are primarily:

- Default type when creating new resources
- Edit environment for prefab and scene
- Layer system for 2D/ 3D objects

<span id="1-纹理类型texturetype"></span>

## 1. Type of texture textureType

`textureType` For setting**Default processing type for new texture resources**It's decided. IDE Which preset rules are used to interpret and manage the import or creation of a texture resource.

In the absence of an explicit modification of individual resources, the value would be effective as a default value, so it would be better suited to match the overall type of resources of the project rather than to address differences in individual resources.

For most projects, the default type is sufficient; however, in projects with a high concentration of resource types, the setting up of suitable default value in advance can significantly reduce subsequent manual adjustment work.

**Use of recommendations**

- Items with a 2D priority that can be set to "Sprite texture" so that the new texture is naturally consistent with 2D usage habits
- A 3D lightmap project that can be set to lightmap (Lightmap) to reduce the duplication of resources associated with lighting
- Projects with a higher mix of resource types are proposed to be maintained **default value**, differentiated through individual resources project

It should be noted that the configuration **Impact only on new resources** will not be modified in batches.



<span id="2-预制体编辑环境prefabeditenv"></span>

## 2. prefab editorial environment prefabEditEnv

`prefabEditEnv` is used to specify **The scene environment used in prefab edit mode**. When you open prefab for editing,IDE does not directly use the scene when the game is running, but instead loads the environment scene specified by the configuration as the " edit background ".

IDE A default prefab editing environment is built to include basic cameras and lighting settings that can meet most prefab editing needs. However, in a 3D project or a scenario with high visual performance requirements, the use of custom editing environments can significantly enhance the accuracy of previews.

**Applied scene**

- 3D prefab: providing lighting and cameras that are closer to the operational effects through a custom environment
- Special effects or maternal preview: Validate performance in a given environment
- Team collaboration: harmonize prefab editing environments to avoid inconsistencies in the results observed by different members



<span id="3-自动烘焙autobake"></span>

## 3. Automatic baking (autoBake)

`autoBake` To control whether to edit 3D scenarios after the lighting parameter changes**Automatically trigger light breaking**. This option has a direct impact on real-time feedback efficiency and performance consumption at the editing stage.

When the scene structure is simpler or in the lighting debugging phase, the start of automatic baking can quickly see the lighting change;

For example, the Sky Box Material (Material replaced by skybox to other material) was replaced in Scene3D, when IBL Tex of Reflection Probe did not need to click manually on the `Bake` button, and when the scene was saved, IDE would automatically recoil.

> Only if the Source of Reflection Probe is Skybox will bake automatically. Custom cannot bake automatically.

However, in complex scenarios, frequent automatic baking can significantly reduce editorial flow.

**Use tradeout**

- LIGHTING LEVEL OF REPLACEMENTS: STARTED, EFFECTIVE EFFECTIVE EFFECTS
- When the scene is large or limited in performance: close and change to manual control of bakery timing

Note: This configuration affects editorial behavior only and does not change the lighting results at the time of operation.



<span id="4-3d-渲染层名称定义layers"></span>

## 4. 3D rendering layer name definition (layers)

`layers` The layer name used to define 3D scenes is an important basis for grouping 3D objects. The layer not only affects the way you edit, but also is often used to divide cameras and render controls.

The system contains by default a layer called `Default`, which is located in Index 0 and cannot be modified or deleted.

**Typical uses**

- Distinguishing objects by function (role/ environment/ special effects/ props)
- Manage rendering range with camera layer mask

The size and naming of layers should be planned as clearly as possible at the early stages of the project to reduce the cost of later adjustments.

> More information about the hierarchy Layer can be viewed in the document [Use 3D Sprite](/3d/sprite3d/).
>



<span id="5-2d-渲染层名称定义2dlayers"></span>

## 5. 2D Rendering layer name definition (2DLayers)

`2DLayers` The name of the layer used to define a 2D scenario is similar to the name of the 3D `layers`, but is more commonly used in the rendering order and interactive management.

Indexed to 0 with 3D level `Default` Layers are system-reserved and cannot be modified. At the same time, the total number of layers 2D is capped at a maximum of 32.

**Usage**

In 2D node rendering related components (e. g. 2D mesh rederer, 2D tail renderer, 2D renderer, 2D light, etc.), the recoupled layer can be set and used often for the hierarchy of the light and the shadow specified effect.