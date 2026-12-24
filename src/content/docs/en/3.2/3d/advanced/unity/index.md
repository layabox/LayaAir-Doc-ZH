---
title: "Unity resource export plug-in"
slug: "3d/advanced/unity"
---

<span id="一关于插件"></span>

## 1. About plug-ins
The main reason for adopting the Unity plug-in solution is to support developers to seamlessly migrate the resources purchased in the Unity Resource Mall to LayaAir IDE for related development work. The Unity Resource Mall has a certain amount of exquisite and high-quality art. Resources, using the Untiy resource export plug-in can migrate these exquisite art resources to the IDE of the LayaAir engine for development. It is undoubtedly an invisible help for some small and beautiful projects, and can also allow high-quality developers with Unity experience You can enter the HTML5 and mini-game industries at a lower learning cost.

Download address of plugin: https://github.com/layabox/LayaAir3.0UnityPlugin/releases

![1-1](/zh/3.2/3d/advanced-unity-1-1.png)

(Figures 1-1)

> Downloads the latest version of the plugin from the developer.



<span id="二导入layaair的unity插件"></span>

## 2. Import LayaAir’s Unity plug-in

There is a function in Unity to import custom packages. Through this function, you can import the exclusive function package provided by the LayaAir engine into Unity to export the scenes and resources edited in Unity, and then use them for 3D development of the LayaAir engine. The process of importing this customized LayaAir function package into Unity can be regarded as installing a Unity plug-in that exports LayaAir engine resources. This section will introduce this process in detail.

<span id="21-创建一个空项目"></span>

<span id="21-installing-the-plug-in-for-the-first-time-in-the-project"></span>


### 2.1 Creation of an empty project

Unless the upgrade is done on the Unity project, which has already installed the Layaair3D plugin, we recommend that a new empty project be created.

Because the installation of a plugin could be conflicted by opening directly an existing Unitity project, the installation of the plugin could not be successful.

If you want to use the scene resources and edit the scenes that already exist for the Unitity project, it is recommended that the old project resource catalogue (the Assets directory in Unitity) be copied to the new project after the installation of a plugin for the LayaAir engine in an Unity empty project.

> Tips: Other files in the old project are not useful for export plugins, just copy the Assets directory.



<span id="22-两种插件导入方式项目中首次安装"></span>

<span id="22-plug-ins-have-been-updated"></span>


### 2.2 Two plugins are imported (for the first time in the project)

<span id="221-菜单式导入"></span>

#### 2.2.1 Menu Import

Assets on the resource menu of Unity (e.g., figure 2-1) or on the resource panel (e.g., figure 2-2), right key `import Package-> custom Package`.

<img src="/zh/3.0/3d/advanced-unity-2-1.png" alt="2-1" style="zoom:80%;" />

(Figure 2-1) Import from menu

<img src="/zh/3.0/3d/advanced-unity-2-2.png" alt="2-2" style="zoom:80%;" />

Import from Resource Panel (Figure 2-2)

The two import modes above, after one of the points is opened, select the unity plugins for the previously downloaded LayaAir engine (xx.unitypackage), as shown in figure 2-3.

<img src="/zh/3.0/3d/advanced-unity-2-3.png" alt="2-3" style="zoom: 50%;" />

(Figures 2-3)

After clicking on `Open`, as shown in figure 2-4, the plugin will contain a list of contents that can be removed if there is an unwanted function, such as a direct preview of the feature in Unity, but all the relevant defaults are imported (the default is all).

So, click directly on the `Import` button and start all imports, then.

<img src="/zh/3.0/3d/advanced-unity-2-4.png" alt="2-4" style="zoom:80%;" />

(Figures 2-4)

When the import is finished, you can see an additional `LayaAir3D` entry in the menu bar, as shown in figures 2-5. This indicates that the import has been successful.

![2-5](/zh/3.0/3d/advanced-unity-2-5.png)

(Figures 2-5)



<span id="222-拖拽式导入"></span>

#### 2.2.2 Drag import

The drag is installed in such a way that the downloaded plugin (xx.unitypackage) draws directly to the Assets panel, as shown in figures 2-6. The other follow-up actions are the same as the menu.

<img src="/zh/3.0/3d/advanced-unity-2-6.png" alt="2-6" style="zoom:70%;" />

(Figures 2-6)



<span id="23-插件导入安装的提醒"></span>

### 2.3 Reminder for plug-in import and installation

For developers who are not familiar with Unity, please be reminded that the LayaAir engine Unity resource export plug-in is not universal for all projects imported at one time. After each new project is created, the above process of importing the LayaAir plug-in package must be repeated.

Also note:

**1. Reminder on colour space:**

LayaAir is a linear color space. For developers whose Unity color space is set to Gamma, the export effect may be inconsistent with LayaAir. Developers need to confirm whether Unity is set to Linear color space.

The following steps can be used to view the Unity colour space settings: `Editor -> Project Setting -> Player -> Other Setting -> Color Space`, as shown in figure 2-7.

<img src="/zh/3.0/3d/advanced-unity-2-7.png" alt="2-7" style="zoom:80%;" />

(Figures 2-7)

**2. Reminder for nomal map**

Unity's normal map has been compressed. When exporting, the LayaAir IDE preview may be inconsistent with Unity. Users who customize Shader need to pay attention to the normal transformation.



<span id="三资源导出插件的功能"></span>

## 3. Functions of resource export plug-in

<span id="31-场景导出"></span>

### 3.1 Scene export

![3-1](/zh/3.0/3d/advanced-unity-3-1.png)

(Figure 3-1) Scene export panel

<span id="311-节点设置"></span>

#### 3.1.1 Node settings

**Ignore unactivated none**: If this option is ticked, inactive node such as Camera in Figure 3-2 will not be exported.

![3-2](/zh/3.0/3d/advanced-unity-3-2.png)

(Figures 3-2)



<span id="312-模型设置"></span>

#### 3.1.2 Model settings

**Ignore vertex UV**: If this option is ticked, the exported Mesh data do not contain UV information.

**Ignore vertex colour**: If this option is ticked, the exported Mesh data do not contain top colour information.

**Ignore vertex lines**: If this option is ticked, the exported Mesh data do not contain vertex information.

**Ignore vertex cut**: If this option is ticked, the exported Mesh data do not have a vertex.

**Auto Generate UV1**: If this option is ticked, the exported Mesh Data UV Set is set to UV1.



<span id="313-其他设置"></span>

#### 3.1.3 Other settings

**Custom Export Root Directory**: If this option is ticked, the resource path (text box to fill absolute path) from the plugin can be set, as shown in Figure 3-3.

![3-3](/zh/3.0/3d/advanced-unity-3-3.png)

(Figures 3-3)



<span id="32-预设导出"></span>

### 3.2 Preset export

![3-4](/zh/3.0/3d/advanced-unity-3-4.png)

(Figure 3-4) Preset export panel

<span id="321-节点设置"></span>

#### 3.2.1 Node settings

**Ignore unactivated none**: If this option is ticked, inactive node such as Camera in Figure 3-5 will not be exported.

![3-5](/zh/3.0/3d/advanced-unity-3-5.png)

(Figures 3-5)

**Batch Export Level Node**: If this option is ticked, the type of node, similar to that in figure 3-6, is eventually exported as LayaMonkey root node.

![3-6](/zh/3.0/3d/advanced-unity-3-6.png)

(Figures 3-6)



<span id="322-模型设置"></span>

#### 3.2.2 Model settings

**Ignore vertex UV**: If this option is ticked, the exported Mesh data do not contain UV information.

**Ignore vertex colour**: If this option is ticked, the exported Mesh data do not contain top colour information.

**Ignore vertex lines**: If this option is ticked, the exported Mesh data do not contain vertex information.

**Ignore vertex cut**: If this option is ticked, the exported Mesh data do not have a vertex.

**Auto Generate UV1**: If this option is ticked, the exported Mesh Data UV Set is set to UV1.



<span id="323-其他设置"></span>

#### 3.2.3 Other settings

**Custom Export Root Directory**: If this option is ticked, the resource path (text box to fill absolute path) from the plugin can be set, as shown in Figure 3-7.

![3-7](/zh/3.0/3d/advanced-unity-3-3.png)

(Figures 3-7)



<span id="33-帮助-help"></span>

### 3.3 Help

Help menu items include the lower menus of `学习文档Study`, `问答社区Answsers` external menu items to facilitate quick access to the corresponding official page by developing partners. There are also `插件版本About LayaAir`, as shown in Figure 3-8.

![3-8](/zh/3.0/3d/advanced-unity-3-8.png)

(Figures 3-8)

<span id="四场景对象导出支持列表"></span>

## 4. Scene object export support list

In addition to the export settings on the LayaAir engine plug-in's own panel, we also need to pay attention and must understand which of Unity's function panels can be exported and which are not supported.

Because the Unity plug-in of the LayaAir engine does not support export of all Unity functions. After all, the design and structure of our LayaAir engine is different from Unity's engine. Although the 3D scene is edited and exported based on the Unity editor, we need to use it according to the support rules of the LayaAir engine plug-in.

In this section, we will comprehensively introduce the functions in Unity supported by the LayaAir engine and plug-ins. If it is not mentioned in the support list in this section, it is not currently supported. Therefore, if you are a developer who is new to Unity, you do not need to learn all of them when learning how to use Unity tools. You can just search and learn the support content involved in this section as keywords.

> The LayaAir engine plugin will also be continuously updated, and when the new engine version is upgraded, attention will be paid to the version update log and the changes in the document.

<span id="41-inspector面板的基础属性"></span>

### 4.1 Basic properties of the Inspector panel

In Unity's Inspector panel, you can view and edit almost everything in the Unity editor. Next, let's first take a look at the basic common properties of the Inspector panel.

![4-1](/zh/3.0/3d/advanced-unity-4-1.png)

(Figure 4-1)

In the basic properties in Figure 4-1, LayaAir export support is as follows:

| Unity's Inspector Foundation    | A description of whether LayaAir supports the export                                |
| :-------------------------- | :------------------------------------------------------- |
| GameObject Name (node name) | Supported                                                     |
| Static              | Only ticks are supported or not.                                     |
| Layer (layer)                 | Supports chain numbers only, and the developer can set a Layer in the LayaAir engine |
| Position            | Support (including: X, Y, Z)                                    |
| Rotation            | Support (including: X, Y, Z)                                    |
| Scale（ scale ）               | Support (including: X, Y, Z)                                    |

> In contrast to the graphs and tables above, we see that `Tag` is not supported. `Static` and `Layer` are partially supported.

Here is a special mention. After static is checked, all is selected, that is, Everything, as shown in Figure 4-2. But in fact, the LayaAir engine only supports Lightmap Static and Batching Static, so if developers don’t select Everything, can they only check these two? Of course it doesn't work. We actually only recognize the status of Static checked or unchecked. If you select it here separately, the export will have no effect.

![4-2](/zh/3.0/3d/advanced-unity-4-2.png)

(Figures 4-2)



<span id="42-相机的属性"></span>

### 4.2 Camera properties

![4-3](/zh/3.0/3d/advanced-unity-4-3.png)

(Figures 4-3)

In the Unity camera properties in Figure 4-3, LayaAir export support is as follows:

| Unity camera                     | A description of whether LayaAir supports the export                                    |
| :---------------------------------- | :----------------------------------------------------------- |
| Clear Flags (cleansing)             | Support (including Skybox Sky Box (Background background), Solid Collor pure color (Background background), Deepth only depth, Don't Clear) |
| Project              | Support (includes: Field of View view, Orthographic active (size view size)) |
| Clipping Planes (clipping plane)         | Support (including: Near closer, Far away)                              |
| Viewport Rect       | Support (including: X, Y, W, H)                                     |
| Alllow HDR (allows to render high dynamic colour images) | Supported                                                         |

> Culling Mask is not valid in Unity, but it is supported in the laaair engine, which corresponds to everything in Unity, and can also set-up layer IDs through the engine 's full Mask.

<span id="43-光照相关的属性"></span>

### 4.3 Lighting-related attributes

<span id="431-灯光的属性light"></span>

#### 4.3.1 Light attribute Light

![4-4](/zh/3.0/3d/advanced-unity-4-4.png)

(Figures 4-4)

In the Unity light properties in Figure 4-4, LayaAir export support is as follows:

| Unity lights         | A description of whether LayaAir supports the export                                    |
| :---------------------- | :----------------------------------------------------------- |
| Type (light type)        | Partially supported (including Spot concentration (Range exposure range, Spot Angle spot light angle), Directactional Dictional light, Pointlight (Range exposure range)) |
| Color (light colour)       | Supported                                                         |
| Mode (light mode)        | Support (including Realtime real-time light, Baker bake lightmap, Mixed mix light time) |
| Intensity   | Supported                                                         |
| Shadow Type (shadow type) | Support (including: Soft Shadows, Hard Shadows)                     |



<span id="432-反射探针的属性-reflection-probe"></span>

#### 4.3.2 Properties of reflection probe Reflection Probe

![4-5](/zh/3.0/3d/advanced-unity-4-5.png)

(Figures 4-5)

When the Reflection Probe component is added to Unity, in the properties in Figure 4-5, LayaAir export support is as follows:

| Unity reflection profile related configuration                    | A description of whether LayaAir supports the export                                    |
| :--------------------------------------------- | :----------------------------------------------------------- |
| Type                                   | Partial support (including: Bakerd baking mode, Custom custom mode)            |
| Runtime settings                | Partially supported (including: weight parameters for Importance, Intensity brightness, Box project box deflection reflection, Box Size reflection probe size, Box Offfeset reflection probe offset) |
| Cubemap capture settings (cube capture settings) | Supported                                                         |

<span id="44-模型相关的属性"></span>

### 4.4 Model-related attributes

Regarding the attributes of the model, ordinary models and skeletal models are supported respectively.

<span id="441-普通模型"></span>

#### 4.4.1 Ordinary model

Ordinary models require the Mesh Filter component and the Mesh Render component, which are introduced separately below.

**Mesh Filter**

![4-6](/zh/3.0/3d/advanced-unity-4-6.png)

(Figures 4-6)

In the Unity grid filter properties in Figure 4-6, LayaAir export support is as follows:

| Unity's Mesh Rendering | A description of whether LayaAir supports the export |
| :---------------------- | :------------------------ |
| Mesh（ mesh ）            | Supported                      |

**mesh  renderer Mesh Renderer**

![4-7](/zh/3.0/3d/advanced-unity-4-7.png)

(Figures 4-7)

![4-8](/zh/3.0/3d/advanced-unity-4-8.png)

(Figures 4-8)

In the properties of Unity's Mesh Render component in Figure 4-7, LayaAir export support is as follows:

| Unity 's Mesh Rendering              | A description of whether LayaAir supports the export                                    |
| :------------------------------- | :----------------------------------------------------------- |
| Materials（ material ）                | Support (including Size size, Element element)                    |
| Lightmap Static (static lightmap) | Partially supported (including: Lightmaps texture cap (Baked Lightmap baking lightmap (Lightmap Index, Tiling X, Tiling Y, Offset X, Offset Y)) |


<span id="442-骨骼模型"></span>

#### 4.4.2 Skeleton model

The bone model Mesh and Mesh Renderer are no longer separated and merged into the component `Skinned Mesh Renderer`, as shown in the following graph:

![4-9](/zh/3.0/3d/advanced-unity-4-9.png)

(Figures 4-9)

In the properties of Unity's Skinned Mesh Renderer component in Figure 4-9, LayaAir export support is as follows:

| Unity's Mesh Rendering | A description of whether LayaAir supports the export                                  |
| :---------------------- | :--------------------------------------------------------- |
| Mesh（ mesh ）            | Supported                                                       |
| Root Bone | Supported                                                       |
| Bounds (seller box)        | Support (including: Centre Centre (X, Y, Z), Extent Scope (X, Y, Z)) |
| Materials（ material ）       | Support (including Size size, Element element)                  |

<span id="443-材质"></span>

#### 4.4.3 Material

Regarding the material of the model, here we introduce the commonly supported material types.

|              **Classification**              |                   **material**                   |
| :--------------------------------: | :------------------------------------------: |
|           Build in            |                Standard  material                 |
|                                    | Ulit Color/Texture/Cut Out/ Transparent  material |
|              URP Pipeline              |                 URP Lit material                  |
|                                    |                 URP Ulit material                 |
|               Sky Box               |           Procedural program skybox            |
|                                    |                   6 Sideed                   |
|                                    |               Panolamic Panormic Panoramic Panorama               |
| Old Shader (compatible only, not recommended) |                 Diffuse Fast                 |
|                                    |                   Diffuse                    |
|                                    |                Diffuse Detail                |
|                                    |                Bumped Diffuse                |
|                                    |               Bumped Specular                |

> In addition to the above-mentioned provision, the other majors in Unity cannot be used in the LayaAir engine.


<span id="45-纹理的属性"></span>

### 4.5 Texture properties

On the `Assets` panel, a 2D photo resource can be found to set the texture for the program.

![4-10](/zh/3.0/3d/advanced-unity-4-10.png)

(Figures 4-10)

In the Unity texture properties in Figure 4-10, LayaAir export support is as follows:

| Unity quality                 | A description of whether LayaAir supports the export                                    |
| :------------------------------ | :----------------------------------------------------------- |
| Generate Mip Maps (generated Mipmap) | Partially supported (only for the status of the check)                             |
| Wrap Mode           | Partial support (including Repeat repeat, Clamp enforcement)                  |
| Filter Mode (filter mode)         | Support (including: Point point filter, Bilinear double-linear filter, Trilinear three-linear filter) |
| Aniso Level (hierarchical classes)     | Supported                                                         |

<span id="46-动画的属性"></span>

### 4.6 Animation properties

In animation, LayaAir supports `Animator` Component and associated `Animator Controller` Part of the panel export and use.

<span id="461-aniamtor组件"></span>

#### 4.6.1 Aniamtor component

![4-11](/zh/3.0/3d/advanced-unity-4-11.png)

(Figures 4-11)

In the Unity animation properties in Figure 4-11, LayaAir export support is as follows:

| Animation of Unity           | A description of whether LayaAir supports the export                                    |
| :------------------------ | :----------------------------------------------------------- |
| Controller（ Animator Controller ）  | Supported                                                         |
| Crushing Mode | Partially supported (including: Always Always Played by Always Full Completed) |

#### 4.6.2 Animator Controller State

Open Animator Controller 's panel in Aniamt component compliance `State` (State) The panels shown in figures 4-12 can be seen.

![4-12](/zh/3.0/3d/advanced-unity-4-12.png)

(Figures 4-12)

In the State property of the Unity animation controller in Figure 4-12, LayaAir export support is as follows:

| With a city of Animator Controller State property. | A description of whether LayaAir supports the export |
| :------------------------- | :------------------------ |
| Motion (Selected Animation)         | Supported                      |
| Speed (immotional play speed)      | Supported                      |



<span id="47-预制体"></span>

### 4.7 Prefab

As shown in Figure 4-13, prefabs in Unity support exporting, but the properties (lights, materials, etc.) contained in the exported prefab must be properties supported by the plug-in, that is, the properties listed in this section.

![4-13](/zh/3.0/3d/advanced-unity-4-13.png)

(Figures 4-13)



<span id="48-着色器shader"></span>

### 4.8  shader Shader

<span id="481-unity内置的shader"></span>

#### 4.8.1 City-based Shader

The plugin only supports the export of part of the unity built-in shadower, which is supported by the following:

- Skybox："Skybox/6 Sided"、"Skybox/Procedural"、"Skybox/Panoramic"、"SkyBox/Cubemap"

- Particles："Particles/Standard Surface"、"Particles/Standard Unlit"
- Unlit："Unlit/Texture"、"Unlit/Transparent Cutout"、"Unlit/Transparent"、"Unlit/Color"
- "Standard"

- Legacy："Legacy Shaders/Diffuse Fast"、"Legacy Shaders/Diffuse"、"Legacy Shaders/Diffuse Detail"、"Legacy Shaders/Bumped Diffuse"、"Legacy Shaders/Bumped Specular"



<span id="482-自定义的unityshader"></span>

#### 4.8.2 Custom unityshader

Note here that the Shacher exported by the plugin does not convert the unit.shader file into a valid.shader file for LayaAir, but only the parameter configuration of the Shacher on the matrix. Therefore, for custom Shacher in unit, it is necessary to write the unityshader manually into a lashashader before the configuration can be exported.

> Lahashader format references [Custom Shader](/3d/advanced/customshader/).

  > [!Tip]
  >
  > The term "Properties" in Unity corresponds to the term "uniformMap" in LayaAir; the term "SubShader" in Unity corresponds to the term "shaderPass" in LayaAir.

Export a custom unityshader to find a `MetarialPropData.json` file in the plugin, adding a custom Shacher configuration.

Open this file and see that there are already a lot of shader configurations in it, which are the built-in ones mentioned in the previous section. If you want to add a custom export configuration, you need to follow the following format:

```json
"GAPH Custom Shader/Shader_IntegradedEffect": {
        "targeName": "Shader_IntegradedEffect",
        "textures": [
            {
                "uName": "_MainTex",
                "layaName": "u_AlbedoTexture",
                "defind": "ALBEDOTEXTURE"
            },
            ......
        ],
        "tillOffset": [
            {
                "uName": "_MainTex_ST",
                "layaName": "u_TilingOffset"
            },
            ......
        ],
        "colors": [
            {
                "uName": "_TintColor",
                "layaName": "u_TintColor",
                "hdrName": "u_TintColorIntensity"
            },
            ......
        ],
        "floats": [
            {
                "uName": "_MaskOffsetFactor",
                "layaName": "u_MaskOffsetFactor"
            },
            ......
        ],
        "defineds": [
            {
                "uName": "_SecondColor",
                "layaName": "IS_USE_SECOND_COLOR",
                "from": 0,
                "deflat": 1.0
            },
            ......
        ]
    }
```

Of which,

- "GAPH Custom Shader/Shader_IntegradedEffect" is the path that defines unityshader, as shown in figures 4-14.

![4-14](/zh/3.2/3d/advanced-unity-4-14.png)

(Figures 4-14)

- "targeName": corresponds to the name defined in lashader, as shown in figures 4-15.

![4-15](/zh/3.2/3d/advanced-unity-4-15.png)

(Figures 4-15)

- "textures": requires export of texture Map configurations.

```json
{
    "uName": unity 属性名,
    "layaName": layaair 属性名,
    "defind": defind
}
```

- "tillOffset": parameters of the mathematical texture map.

```json
{
    "uName": unity 属性名,
    "layaName": layaair 属性名,
}
```

- "colors": Colors.

```json
{
    "uName": unity 属性名,
    "layaName": layaair 属性名,
    "hdrName": unity 中是hdr颜色则laya会生成这个参数，否则不需要。
}
```

- Floats: Floats.

```json
{
    "uName": unity 属性名,
    "layaName": layaair 属性名,
}
```

- defineds

```json
{
    "uName": unity 属性名,
    "layaName": layaair 属性名,
    "from": 0:浮点数，1：keyWorld，2：材质是否有属性，3：是否有贴图,
    "deflat": 对应属性检查
}
```

- ... (developer can export more custom configurations)



<span id="49-粒子"></span>

### 4.9 Particle

To quickly export unity particle resources to the LayaAir-IDE scene, plugins support unity particle system export. However, the exported particles are not supported in the particle system that is built in LayaAir.

Therefore, LayaAir has launched the CPU particle system, which supports the export of parameters of unity particles on this version of the particle system.

Note: "CPU particle system" belongs to [Functions of business members](/ide/layapackage/enterprise/).



<span id="五模型的导出文件与加载显示"></span>

## 5. Model export file and loading display

After understanding the functions and usage rules of the plug-in, we can edit and export it in Unity, but what do the exported file names represent and how are they loaded and used. This section begins with an introduction.

<span id="51-导出文件类型的说明"></span>

### 5.1 Description of export file types

| **Suffixes for files** | **Description of the export file type**                                       |
| :------------- | :----------------------------------------------------------- |
| **.ls**        | Scene file, select the type of file to be generated when exporting the `场景Scene3D` category. The complete scenario information is exported, containing the various data, lightmap, model, location, etc. that are required for the scenario. So, when you need to export the settings associated with the scene, you have to export them using the Scene3D category, and a file with the suffixing `.ls` is visible. |
| **.lh**        | preset file, select the type of file to be generated when exporting category `预设Sprite3D`. Compared to scenario files that have a suffix of `.ls`, there is a lack of information about environmental light, environmental reflections, scene mist effects, etc. that are relevant to scene rehearsing. |
| **.lm**        | Model data files, usually in FBX format, are converted.                      |
| **.lmat**      | The database file is a model set in unity. The file `.ls` or `.lh` is automatically loaded with the.lmat file to produce the model. You can load it using the BaseMaterial class. |
| **.lani**      | Animated data files, if animated by the model, the animation configuration files that will be generated after export, containing animated frame data. Loading can be loaded using the AnimationClip class. |
| **.jpg**       | The JPEG formatted texture photo file.                                     |
| **.png**       | The PNG formatted texture photo file.                                      |
| **.hdr**       | Photo files in HDR format required for the panorama skybox                              |

<span id="52-加载显示"></span>

### 5.2 Loading display
If the exported Unity resources are to be displayed through the LayaAir engine without considering other logic, the resources need to be loaded first.

<span id="521-场景的加载显示"></span>

#### 5.2.1 Scene loading display
When we want to export the entire scene, you can select the scene and set the path for the export. As shown in figure 5-1, the export path is proposed to be set under the LayaAir IDE project directory.`assets` folders, and what directory is under the folders, are left to the developer to decide.

![5-1](/zh/3.0/3d/advanced-unity-5-1.png)

(Figure 5-1)

After export, just open the `.ls` file in the IDE, so that the scene can be loaded.

When the scene is opened, the resulting scene does not have environmental light and requires a baker switch under Scene3D hierarchy. Clicking on `Bake`, as shown in figure 5-2, predicting environmental light and light data for the current scene.
In this way, the effect after baking is the effect we want.

![5-2](/zh/3.0/3d/advanced-unity-5-2.png)

(Chart 5-2)

<span id="522-预设的加载显示"></span>

#### 5.2.2 Default loading display
As shown in Figure 5-3, the preset export is mainly used when the entire scene does not need to be fully exported and only certain node resources are needed. Or some node resources need to be exported independently for reuse or dynamic use of code.

![5-3](/zh/3.0/3d/advanced-unity-5-3.png)

(Figures 5-3)



