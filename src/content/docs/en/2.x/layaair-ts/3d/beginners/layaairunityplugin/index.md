---
title: "3D scene editor-unity plugin instructions"
description: "LayaAir 2.x tutorial on 3D scene editor-unity plugin instructions."
slug: "layaair-ts/3d/beginners/layaairunityplugin"
---

> *version: 2.9.0beta    update: 2020-11-02       author: charley*

[TOC]

## I and 3D landscape editor development plans

Some developers have asked if the LayaAir engine will have its own 3D scene editor, first of all, certainly. The 3D editor is a fundamental component of the Layaair3.x engine planning (3.x is under development).

One of the main reasons for the Unity plugin program is that it allows quality developers with Unity experience to access HTML5 and small games at lower learning costs. Second, the 1.x and 2.x engines are still in a functional phase, where there is a gap between engine function and Unitity, so this phase is dominated by the improvement of the 3D engine function, allowing many 3D developers in the small game industry to use more 3D rendering capabilities to make 3D products more freer, richer and more glamorous. So we focus more effort on engine function development.

As engine functions become more abundant and even a large number of Unity-specific engine functions are currently available, a 3D editor is also being developed and will be launched with the LayaAir 3.x engine.

In this book, we will learn from the use of Unity plugin tools and what functions the LayaAir engine supports in Unity. Given the wealth of Unitity learning materials, even where Unity developers do not use it, they can search for answers through the key words in this book.

> If you have not used Unity developers, you do not need to systematically learn all Unitity tool functions and engines. Only the list of supporting documents in this document is needed to understand the functionality supported by the LayaAir engine.

## II. 3D landscape editor environment configuration for LayaAir

At present, the LayaAir engine project and the UI editor are based on self-researched tools, LayaAirIDE. The 3D scene is based on the third-party tool Unitity and our own LayaAir engine Unitity plugin. So this section first guides people to install these foundational tools and development environments.

### #2.1 Download Unity Editor Tool

The Unitity plugin for the LayaAir engine will not support the export of all Unity functions, after all, not the same engine, which will be described in detail.

Therefore, our plugin tool does not need to support all Unity versions, and developers choose to install different Unity versions according to the engine version.

#### #2.1ity 5.6.x

Prior to the LayaAir 2.3 version (excluding 2.3), support was given to the editing of 3D scenarios using the Unitity 5.6.x version.

Domestic download address:https://unity.cn/releases?signup=true

International download address:https://unity3d.com/get-unity/download/archive

> We need to land and find the corresponding historical version.

#### #2.1.2 Unity 2018.4.7

Support for the editing of 3D scenarios using 2018.4.7 has been provided starting with (including 2.3) version of LayaAir 2.3.

Some developers ask if other versions, such as Unity 2019 or 2018, are appropriate.

In the case of minor versions, such as 2018.4.x other series versions, there is no problem in theory, but it is suggested to use 2018.4.7. Because version 2018.4.7 is a version that has been tested on each of our plugin distributions. However, using other versions, such as 2019, it is possible that art will use some of the features that are not supported by 2018, resulting in errors or the unity editing effect of the LayaAir engine after export.

Domestic download address:https://unity.cn/releases?signup=true

International download address:https://unity3d.com/get-unity/download/archive

> We need to land and find the corresponding historical version.

### #2.2 Download the uniity plugin for LayaAir

#### #2.2.1 Download address

LayaAir engine unit plugin download address:

[https://ldc2.layabox.com/layadownload/?type=layaairide](https://ldc2.layabox.com/layadownload/?type=layaairide)

#### 2.2.2 Versions to match

**When downloading the LayaAir engine unity plugin, you must match the engine version number.**，

For example, the engine uses 2.6.1, and the plugin also needs to download the corresponding page from the LayaAirIDE 2.6.1 download.`Unity3D Plugin`version, as shown in the figure below. Otherwise, it may be that the engine does not match the functional support of the plugin, resulting in a misrun.

![Figure](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-2-339cde19.png) 

**Here's a big reminder.**，

Plugins correspond to engine versions, not IDE versions.

Some developers thought they had upgraded the LayaAirIDE version, which corresponds to the engine version, which is not the case.

Switch engine version, click the top left IDE icon in LayaAirIDE and open the menu`Item - > Library Management - > Download (and select engine library version) - > Apply`Switch engine library.

### 2.3. Import Unity Plugin for LayaAir

Unity has a function to import custom packages through which exclusive functionality packages provided by the LayaAir engine can be imported in Unity to export the scenes and resources compiled in Unity and then to develop the 3D of the LayaAir engine. The process of importing this custom LayaAir package in Unity can be seen as a unit that is derived from a LayaAir engine resource. This subsection will describe this process in detail.

#### 2.3.1 Create an empty project

Unless upgraded on the Unity project where a Layaair3D plugin has been installed,

We suggest that a new empty project be created.

Because it directly opens an existing Unitity project, there may be a conflict that may result in the unsuccessful installation of the plugin.

If you want to use the scene resources and edit the scenes that already exist for the Unitity project, it is proposed to install a plugin for the LayaAir engine in the Unitity empty project and then copy the old project resource directory (the Assets directory in Unitity) into the new project.

> Tips: Other files in the old project are not useful for export plugins, just copy the Assets directory.

#### 2.3.2 Two plugins are imported (first installment in project)

#### Menu Import

Assets on the Resource Menu or on the Resource Panel, right-click`import Package-> custom Package`, as shown in the figure below.

![Figure](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-3-2-1-cbaa60ab.png) 

(upchart to import from menu)

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-3-2-2-bf95219c.png) 

(upchart is imported from resource panel)

The two import modes above are opened with one option, and the previously downloaded LayaAir engine unity plugin (xx.unitypackage) is opened, as shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-3-2-3-67769e4e.png) 

Click`Open`Then the plugins will contain a list of contents that can be displayed if there is a feature that we do not want, such as a direct preview of the feature in Unity, or if the relevant default checkout is removed, but we recommend that all be imported (the default is).

So we just click.`Import`button, start all imports, then.

 ![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-3-2-4-5b6c42ca.png) 

When the import is finished, we can see one more in the menu bar.`LayaAir3D`, as shown in the figure below. At this point, the import has been successful.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-3-2-5-0b0891ed.png) 

#### Drag Import

The drag-to-pull installation is done by dragging the downloaded plugin (xx.unitypackage) directly to the Assets panel, as shown in the figure below. Other follow-up actions are the same as the menu installation.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-3-3-1-aaec9a9b.png)

#### Plugin import installed alarms

For unity developers who are not familiar with it, it is important to recall that the LayaAir engine Unity plugin is not a single import for all items, which is not really a tool plugin for Unity, but a custom-defined functionality package for the project, although we can understand it as a tool plugin, but understand the essence of the plugin. So, after each new project project is created, the process of importing the LayaAir plugin package is repeated above.

#### 2.3.3 Upgrade version installation

When a new version of the LayaAir engine and Unity plugin appears, we intend to upgrade the imported plugin, not only to upgrade the engine, but also to download it.**Reciprocal engine version**, the LayaAir engine Unity plugin.

And then, under Assets, `LayaAir3D` and `StreamingAssets` folder is deleted, as shown in the figure below. Then you can install the new version of Unity plugin that you download as you first install it.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-2-3-3-2-24c6ca81.png)  

However, the above-mentioned installation, if the developer has some associated configuration information, could result in the loss of these configuration information.

So version 2.9.0 starts with the plugin's installation package, which is dedicated to upgrading.`LayaAir3D` and `StreamingAssets` folders, copy both folders in the installation packages under the Assets directory of the Unity project, replace`LayaAir3D` and `StreamingAssets` These two folders.

> Reminds you not to drag both directories directly under the Unity panel Assets, otherwise it would result in renaming additions (which would result in misstatement), rather than upgrading the coverage.

## III. Unitity plugin functionality module for first met LayaAir

When the Unitity plugin in LayaAir is imported successfully (installation), the main component modules that can be found in Unitity are three, and we first have a preliminary understanding of the templates.

### 3.1, Layaair3D menu

When you successfully import the plugin package, you will see the list item of the LayaAir3D menu in the menu bar, as shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-1-1-75b0ffbe.png) 

#### 3.1.1 Account

The plugin tool functions are either common and generic functions that are free of charge or are not intended to affect the developers' use, or it is possible to find a third-party alternative on its own, but it is easier or more effective to integrate the plugins into value-added (VIP) functions.

When you want to use the VIP (value added) functionality, you need to log into the account from the Account of the Layaair3D menu entry, purchase or use the VIP feature.

> More detailed information on the specific functionality of the VIP will be provided at the end of the session, highlighting the account number.

Click on Acaccount of Layaair3D menu entry to eject the login interface as shown in the graph below. If there is a developer of the community (ask.layabox.com) developer account, you can log in directly, or you can click on the text link of this interface.`Registration`, jump to the registered page.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-1-2-dac4ee5c.png) 

When the developer logs in, the interface shows, as shown in the figure below, that the account number of the VIP is purchased, the date of its expiration will be shown under the account name. Otherwise, the maturity time will not be shown, and the crown icon will be grey.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-1-3-86e70d40.png) 

`Top Up`buttons to purchase the time authorized by the VIP, or to extend the time for renewal.

> First charge, if account permissions are not promptly updated for network reasons, you can click`Refresh`Or...`Log Out`Re-log to fix it.

`Invoice`button to the page on which the invoice is requested.

See [Introduction to VIP-specific functions of LayaAir engine](/layabox-intro/vip/) for the full list of membership features.

`Bind Device`It is automatically identified by plugins and does not need to be tied manually, but if the device is tied to the upper limit of the account, the device needs to be changed by clicking`Unbind`. At this point, the current device cannot be entered again successfully.

> To be reminded, the plugin allows different devices to be switched to use through the untied function, but if the switch is made frequently on different devices, it may result in the account being blacklisted and any equipment no longer available.

#### #3.1.2 Export Tool

Click on the menu `LayaAir3D` -->  `Export Tool`, the export tool panel, as shown in the following graph. This panel can drag us to our usual position. This is the core panel where the developers export the Unity medium scenario and resources. This will be followed by a detailed description, which will not be discussed here.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-1-5-5f70dea8.png) 

#### 3.1.3 Shortcut function shortcut

`LayaAir3D` Menu Item`Shortcuts`It is a quick fix, and there are currently two quick fixes, as shown in the figure below:

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-1-6-1900d765.png)  

#### `Switch to LayaAir3D BlinnPhongMateria Shader` 

You can convert Unity's material one key into the BlinnPhong material of the Layair engine.

#### `Switch to LayaAir3D PBRStandardMaterial Shader` 

You can convert Unity material one key into a material for the LayaAir engine PBRRStandard.

#### A key key key to turn material material:

1. Unity materials cannot be used in the LayaAir engine, so developers must use the materials provided in the LayaAir engine. How to switch materials from LayaAir, as will be described later in this paper, provides a simple conversion function for two commonly used materials. Before the resource is exported, the material above can be quickly converted to a LayaAir engine if it meets project requirements.

2. Unity ' s own Sky Box material cannot be converted directly through a single key conversion function. It requires itself to create a material by manually replacing Unity ' s Sky material with LayaAir ' s.

#### 3.1.4 Help help

In the Help menu item, the lower menu is:`Demo`、`Study`、`Answsers`These external chains menu items allow developers to quickly access the corresponding official pages.`Tutorial`、`About LayaAir`, as shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-1-7-0db66c9d.png) 

The lower menu of the help menu item, not to go into detail here, but basically to open it, of course.`Tutorial`This is a description of which Unity functions are being supported by the current plugin, and if not understood, it is not relevant, and there will be a related description in this paper.

#### #3.1.5 Setting

Sets the entry, with only one configuration function at present, the language (Language) of the plugin, which is by default Chinese, as shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-1-8-72f8f125.png) 

The English interface developers are used to it and can be configured here to become English.

### #3.2. Resource Panel Assets

After the plugin is successfully imported, the developers can see two new directories on the Unity Assets panel.`LayaAir3D`and`StreamingAssets` . As shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-2-1-9fa7df3f.png) 

Neither of these catalogue developers needs to move, and this is a brief overview, and the developers know it.

#### #3.2.1 LayaAir3D Contents

#### `LayaShader` 

The LayaShader catalogue is a material such as Shader under the LayaAir engine.

#### `LayaSupoortList`

A list of functions supported by plugins is shown under the LayaSuportlist directory, but it is suggested that I look at this one, and it is even more detailed.

#### `LayaTool`

The LayTool directory is the functional realization directory of the plugin operation panel

#### 3.2.2 StreamingAssets Directory

Under the StreetAssets directory, there is only one LayaDemo directory, which is not an example directory, but an environment directory such as Anywher (local Server) for the effects preview. If you need to preview the performance of the LayaAir engine directly in Unity, the directory can also be deleted, but it is recommended to be retained.

**Attention, rookie.**:

For new recruits who have just come into contact with the LayaAir engine, it is important to stress that the preview feature must be installed on a global scale (recommended Node 10.x version). As we see from the StreamingAssets directory structure in the previous graph, the normal catalogue structure requires node._Modules, without the Node environment installed, the directory structure does not match the structure of the above diagram, and the preview function cannot be used properly.

Of course, if the Node environment is not installed, the Run direct preview is not available, and the plugin tool also alerts the downloading of the Node environment, which requires Unity to be re-activated, and if Unity is not yet in effect, it is recommended that the computer be restarted.

### 3.3. Export Tool Operation Panel

We've been through the top menu.`Export Tool`, you can eject an export tool panel, as shown in the figure below.

> This followed the Chinese interface, and the following diagram was replaced with the English interface.

![Figure](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-1-e1764934.png)   

This panel is the core of the plugin's export operation module, the daily plugin's export resource or scenario operation, the use of the VIP function, etc., all done here. In this subsection, we first have a general idea of the main function, and in the subsequent chapter we will describe it in detail.

#### #3.3.1 Site preview Run, QRcode

When a good scene is edited in Unity, it is possible to view the operation directly in Unity without export, based on a quick preview of the LayaAir engine.

The preview function has two functions, one of which is a PC view of the running effects.`Run`, the other one is on the phone to see how it works.`QRCode`. As shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-2-1-ee64e5e4.png) 

> At least one Camera is required in the scene to adjust the angle and, subject to the specifications for the use of the LayaAir engine plugin, the previewing effects based on the LayaAir engine will be consistent with the Unity results and, if not, the use of functions not supported by the engine will be checked.

#### #3.3.2 Export Export

If you meet the specifications for the use of the LayaAir engine plugin, you can directly export the edited scene or model in Unity using the Export (Export) button.

It should be recalled that the tool will only go through the resources used in the nodes of the landscape and export them.

#### Set Export Path

Before first using the export feature, you need to be at the bottom of the plugin, at the bottom of the plugin.`Save Path`This bar, click on Brownse (browse) to select the root directory position that you want to export. Then click Export (export).

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-3-a6106bc6.png) 

The operation is the same, both for the export scene and for the preset. 

#### Export success and export information

When you click`Export`After that, watch out for the Console panel. When the export process is complete, it can be seen in the Console panel.`LayaAir3D UnityPlugin: Exporting Success`This text, at this point, explains`Export`Achieved, as shown in the figure below.

![IMG](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-3-2-8b46e905.png) 

**It's not the end point. It's not the end point.**And keep an eye on whether there was any in the Console panel at the time of export.**Wrong report.**Or...**Warning**, if yes, you need to solve the problem of reporting errors and warning alerts before re-exporting them. Otherwise, the running effect may be different from that in Unity.

#### Customize the name of the export directory

One below the plugin function`Other Setting`And if we go from top to bottom, we should go to the end. Because of the close connection to the export settings, we'll start by introducing them.

`Other Setting`Lee, there's only one option at the moment.`Customize Export Root Directory Name`, as shown in the chart below, our root catalogue`Save Path`What's set up here?`E:/Game/3D`, when the custom directory is called test, the resource path that is ultimately exported is actually`E:/Game/3D/test`。

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-3-3-2fc6c7c4.png) 

If not checked`Customize Export Root Directory Name`, the default resource directory name is plugin by`"LayaScene_+Scene scene name"`This rule is automatically generated. For example, our scene is called AAA, and the resource that eventually is exported is actually the whole path.`E:/Game/3D/LayaScene_AAA`。

#### 3.3.3 Difference between scenario export and preset export

Scene3D and Sprite3D are configurations for scenarios and presets for configurations.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-4-a2da09c8.png) 

#### Scene `Scene3D` 

Adoption`Scene3D`option to export the entire scene, whether the model, material, sticker, animation, or photo-pointing in the scene is exported. The file extension is used primarily for the production and direct use of the entire scenario.`.ls`. In the LayaAir engine, you need to load it with the Scene class or its inheritance class.

#### Preset`Sprite3D `

The Sprite3D option refers to presets in Unity, where the Chinese language version displays presets. Since this export requires loading in the Sprite3D category of the Layair engine, the English language version has been using Sprite3D to indicate presets in Unity.

 Export of the Sprite 3D option, no light-marked export, often used for character or game active items, compared to the scene, is by file extension`.lh`, which requires loading in the Spite 3D category or its successor category.

#### 3.3.4 Export profile description

Export configurations are divided into several configuration modules according to function, which are the basic functions that need to be configured at export and the configuration of the VIP function.

#### #3.3.4.1 Node Settings

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-5-baa70877.png)  

##### Ignore inactive nodes `Ignore Not Active Game Objects` 

When you export, as in the above picture, you're ticked.`Ignore Not Active Game Objects` , the unactivated node in Unity will no longer be exported, and the figure below is the active node object in Unity that is not ticked.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-6-c19a7e51.png) 

##### Bulk export level 1 node `Batch Make The First Level Game Objects`

`Batch Make The First Level Game Objects`This option is only available in the preset (Sprite3D) configuration.

If you don't check this feature, you'll create one of all the nodes.`.lh`and the suffix,

Check this function to generate multiples by first-level nodes`.lh`Suffix.

#### #3.3.4.2 Model Settings

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-7-0e091515.png)  

Mesh Setting (model settings) refers to the export settings for model grid data, which are relatively easy to understand when translated:

| English                   | Chinese                                         |
| ------------------------- | -------------------------------------------- |
| `Ignore Vertices UV`      | Ignore vertex UV (negative model UV tab)               |
| `Ignore Vertices Color`   | Ignore vertex color (neglect top color information of the model)       |
| `Ignore Vertices Normal`  | Ignore the vertex line (negative of the model's information on the line)           |
| `Ignore Vertices Tangent` | Ignore vertex information (negative of model cutting information)       |
| `Compress`                | Model compression (VIP function, reduced 3D model file size by about 60%) |

Check any of the above options to save the size of the model resources by ticking the missing top data. The VIP ' s exclusive model compression function reduces the 3D model file size by about 60%.

All of these features have served to reduce model grid files (`XX.lm`) Size function, in the current web speed environment, to reduce the load size of the game, to speed up the player's entry to the game, or is most developers' commonly used function.

#### 3.3.4.3 Terrain Setting

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-8-0aefdf1d.png) 

Topography Settings are geo-export settings in Unity, tick`Convert Terrain To Mesh`After that, if the scene contains a feature, it is converted to a grid.

#### #3.3.4.4 Animation setting

`Animation setting`There are currently two functions, animated compression.`Compress`And a pre-boiling bone animation.`Previously Skeletal Animation` 。

#### `Compress`Animated compression

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-9-024c50c1.png) 

When tick animated compression`Compress`. The plugin is used to speed up the player ' s entry to the game.`This functionality is a VIP value added function and requires a purchase authorization to be used`

#### `Pre Baked Bone Animation` Bones animated by baked bones

When using normal bone animation patterns, bone animation is limited by equipment performance, such as blacking out every 24 bones in an iOS environment that does not support JIT.

So, the plugins are available.`Pre Baked Bone Animation`function, as shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-9-2-50046a09.png)  

Precaution animated is to reduce the performance pressure of the GPU by baking pre-calculated animated files to stickers and instance dynamic batches, comparing regular bone animation patterns, and precavating skeletal animation patterns from CPU to GPU performances, especially with regard to CPU calculations. As a result of the reduction in the number of rewrite batches, such as bone animations, no longer needs to be dealt with by disciplining them.

Despite the obvious advantages of the pre-boiling bone animation model, developers need to understand a few of the problems of the program and decide whether to check it out. First, the program does not support animation integration for the time being; there is currently no support for many Animator to control the animation of more than one Mesh; and lastly, the GPU will be significantly more occupied than the original skeletal animation model.`Baker FPS baking`The larger the value, the larger the corresponding GPU visible occupancy. However, the larger the value, the more complete the animated data are saved, and the developers can choose between their own projects.

> It is important to note that small game platforms that do not support floating-point textures are not allowed to use pre-boiling bone animation.

Also, in the above figure,`Keep Skeletal Add Point`If ticked, the plugins streamline the bones. To keep the necessary animated data, the hang-point position needs to be determined before export, and a non-empty node is added to the corresponding hang-bone to take place. 

The same thing as the normal skeletal animated model is used for pre-baking skeletal animation.

#### 3.3.4.5 Release platform

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-10-d1abeea9.png)  

`Assets platform`It's the release configuration of fingerprinting resources.

In the default case,`Conventional`It has to be checked. It's not allowed to be cancelled here. It's not supposed to be a transparent route.`.png`Texture Resource Converts To`.jpg`Texture resources. This avoids wasteful document dimensions. JPG quality is easier to understand, with 100 being the highest quality, 75 being the default value, and the developers can adjust to project needs. The larger the value, the larger the volume of the document to be loaded, the less the quality loss.

`Android`and`iOS`is the texture compression format file for the output system platform, where ETC1 is used in Android, and PVR is used in iOS. When you use it, different system platforms are judged to load the corresponding texture compression resource files separately. If you tick these two options, the default is`Conventional`option is not ticked. iOS quality means a compressed level, and the larger the value, the larger the volume of the file to be loaded, the less the quality loss.

> Texture compression, check`Android`The output is...`.ktx`Suffix file, tick`iOS`The output is...`.pvr`suffix.

For some of the newcomers, we're here to spread the effect of texture compression.

The type of texture image file that is common in the game is usually PNG and JPG, and this type of texture image needs to be decoded by CPU and then transferred to GPU for use. The pixel width of the graphic resource is a direct factor affecting the size of GPU memory occupancy. Instead, the texture compressed format file is used to be read and displayed directly by GPU without decoding. So, on the one hand, it saves a lot of memory and on the other it reduces the CPU computing pressure from the decoding of the picture.

After testing, the texture compression function here would probably reduce the visible stock by about 75 per cent, but it might increase the volume of the document, so it would be a way of reducing the visible occupancy at the expense of the resource file load and the CPU's damaging energy consumption for resource decoding. Developers could choose to use it according to project needs.`This functionality is a VIP value added function and requires a purchase authorization to be used`

#### #3.3.5 Other settings

#### Bulk export scenes

Starting with LayaAir 2.9.0, the plugins were added`Batch Export Scene`The member rights function allows for a better and more user-friendly experience of one-off scenarios after the purchase of membership rights.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-unity-scene-e4d33136.png)  

It should be recalled that the bulk is exported from the scene under the Unity Level View (Hierarchy), and if it is to be exported, it needs to be added below Hierarchy.

#### 3.3.6 Multi-configuration saving and replacement

The export configurations described above are stored by default`config 1`, the plugin actually provides a total of five configuration list entries, as shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-3-3-11-4c610384.png) 

By switching the list entry, the developers can select different export ticking configurations, with separate configurations in the list. This function is more practical when the project resource has multiple export configuration needs.

Configure the right side of the entry`Revert Config`, and then click to reset the export ticking profile under the current configuration list and restore it to the default initial configuration.

## IV. LayaAir engine plugin export support list

In addition to the export settings on the LayaAir engine plugin itself, we also need to be aware and understand which of the Unity functional panels are exportable and which are not supported.

Because the Unity plugin for the LayaAir engine does not support all of Unity's functions. After all, our LayaAir engine is not designed in the same way as the Unity engine, although 3D scenes are edited and exported on the basis of the Unity editor, we need to follow the LayaAir engine plugin's support rules.

In this subsection, let us give a comprehensive description of which Unity functions are supported by the LayaAir engine and plugins. If not mentioned in the list of support in this subsection, it is not currently supported. So, if the developers who have just come into contact with Unity are not required to learn all about the use of the Unitity tool, it is sufficient to use the support elements in this subsection as keywords.

> The LayaAir engine plugin will also be continuously updated and, when the new engine version is upgraded, attention will be paid to the version update log and the changes in the document.

### 4.1 Basic properties of the Inspector panel

In Unite, you can view and edit almost all of the contents of the Unity editor, and we will first look at the underlying generic properties of the Inspector panel.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-1-1-30c3b700.png) 

In the underlying properties of the above figure, LayaAir exported the following support:

| Unity's Inspector Foundation Properties    | A description of whether LayaAir supports the export                                |
| --------------------------- | -------------------------------------------------------- |
| GameObjectName (node name) | Supported                                                     |
| Static              | Only ticks are supported or not.                                     |
| Layer (layer)                 | Only serial numbers of layers are supported, and developers can set Layer in the LayaAir engine |
| Position            | Support (including: X, Y, Z)                                    |
| Rotation            | Support (including: X, Y, Z)                                    |
| Scale (scaling)               | Support (including: X, Y, Z)                                    |

> Compared to the above diagrams and tables, we see`Tag`Not supported.`Static`and`Layer`is partially supported. No further reminders will be given, and attention will be paid to the supporting state in the table.
>

In particular, the static Static checkout is a complete choice, as is shown by Everything. But in fact, the LayaAir engine supports only Lightmap Static and Matching Static, and the developers choose nothing but Ether. Of course not, we think that this is not the state that Static ticks or not, and if it is chosen alone, exporting is not working.

![img](/zh/3.0/3d/advanced-unity-4-2.png) 



### 4.2 Camera Properties

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-1-3-01ffb67c.png) 

In the Unity camera properties in the above graph, LayaAir exported the support as follows:

| Camera Properties for Unity                     | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Clear Flags (cleansing)             | Support (including Skybox Sky Box (Background background), Solid Collor pure color (Background background), Deepth only depth, Don't Clear) |
| Project              | Support (includes: Field of View view, Orthographic active (size view size)) |
| Clipping Planes         | Support (including: Near closer, Far away)                              |
| Viewport Rect       | Support (including: X, Y, W, H)                                     |
| Alllow HDR (allow to render high dynamic color images) | Supported                                                         |

> Culling Mask is not set in Unity, but the laa Air engine is supported with the default value equivalent to everything in Unity, and can also set the layer ID through the engine ' s pulling Mask.

### 4.3 Photo-related properties

#### 4.3.1 Light attribute Light

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-1-5-12530c56.png) 

In the Unity light properties shown in the above figure, LayaAir exported the support as follows:

| Light properties of Unity       | A description of whether LayaAir supports the export                                    |
| --------------------- | ------------------------------------------------------------ |
| Type (light type)      | Partial support (including Spot concentration (Range exposure range, Spot Angle spotlight conical angle), Dictional parallel light, Point light (Range exposure range)) |
| Color (light colour)     | Supported                                                         |
| Mode (light mode)      | Partial support (including Realtime light, Baker baked light tag)        |
| Intensity | Supported                                                         |

> Tips: The shadow of the light does not support the export of API from Unity, but there is a light shadow in the LayaAir engine, which is used to access the official documents corresponding to the LayaAir engine and API.

#### #4.3.2 Reflection Probe properties

![img](/zh/2.x/layaair-ts/3d-light-reflection-5-338e22d6.png)   

When the Reflexion Probe component was added to Unity, LayaAir exported support as follows:

| Reflecting probe-related configuration properties for Unity                    | A description of whether LayaAir supports the export                                    |
| ---------------------------------------------- | ------------------------------------------------------------ |
| Type                                   | Partial support (including: Bakerd baking mode, Custom custom mode)            |
| Runtime settings                | Partially supported (including: weight parameters for Importance, Intensity brightness, Box projection box deflection reflection, Box Size reflective probe size, Box Offset reflective probe deflection) |
| Cubemap capture settings (cube-collage capture settings) | Supported                                                         |

### 4.4 Model-related properties

For the attributes of the model, general models and skeleton models are supported respectively.

#### 4.4.1 General model

The general model requires the Mesh Filter component, the Mesh Render component, which is described below.

#### Grid filter Mesh Filter 

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-1-6-fc4c8582.png) 

In the Unity grid filter properties in the figure above, LayaAir exported the following support:

| Unity's Mask Grid Rendering Properties | A description of whether LayaAir supports the export |
| ----------------------- | ------------------------- |
| Mesh            | Supported                      |

#### Mesh Renderer 

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-1-7-15fbbef0.png) 

In the components properties of the Mesh Render component of Unity in the figure above, LayaAir exported the support as follows:

| Grid Rendering Properties for Unity              | A description of whether LayaAir supports the export                                    |
| -------------------------------- | ------------------------------------------------------------ |
| Materials                | Support (including Size size, Element material mass elements)                    |
| Lightmap Static | Partially supported (including: Lightmaps (Baked Lightmap Boiling Lightmap (Lightmap Index, Tiling X, Tiling Y, Offsset X, Offset Y)) |

> For rookies, it's important to note that this is the spot.`Lightmap Static`, need to check the underlying properties`Static`At the same time, the Amblent Mode (environmental light mode) in the environment light configuration is set to Baker, and Generate Lighting gets a baked light picture.

#### 4.4.2 Bones model

Mesh and Mesh Renderer of the bone model are no longer separated and merged into components.`Skinned Mesh Renderer`The following figure shows the figure:

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-1-8-3b0a6a5a.png) 

In the Skinned Mesh Renderer component properties of Unity in the above figure, LayaAir exported the following support:

| Unity's Mask Grid Rendering Properties | A description of whether LayaAir supports the export                                  |
| ----------------------- | ---------------------------------------------------------- |
| Mesh            | Supported                                                       |
| Root Bone. | Supported                                                       |
| Bounds (seller box)        | Support (including: Centre Centre (X, Y, Z), Extent Scope (X, Y, Z)) |
| Materials       | Support (including Size size, Element material mass elements)                  |

#### 4.4.3 Materials

For the material of the model, as mentioned in the preceding subsections, it is necessary to use the material supplied by the LayaAir engine and to provide a quick function of two keys to switch the Unity material to LayaAir material. Here we will describe how to switch the LayaAir material manually in the Unity interface.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-4-1-15e9e30d.png) 

♪ When in ♪`Assets`After the material ball in the panel is selected for the mat suffix, in the Inspestor panel,`Shader`tab, if it is not a material of LayaAir3D or if it is to change the material, you need to click the option bar, find the corresponding material in LayAir3D and click on the switch. For example, the arrows above indicate that the mesh (model grid) material, BlinnPhon, is changed to`Unlit`Material.

>  All materials in Unity, except the material provided in Layaair3D Shader, could not be used in the LayaAir engine.
>
>  And the material classification is matched, for example, by the particle material, which is shurikenparticle, classified by particles, and the misdirected mesh material Shader, which is not misdirected when exported.

### 4.5 Properties of textures

Yes.`Assets`On the panel, a 2D image resource is found to set the properties of the texture.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-5-1-3dbfc98a.png) 

In the Unity texture properties in the figure above, LayaAir exported the support as follows:

| Texture properties of Unity                 | A description of whether LayaAir supports the export                                    |
| ------------------------------- | ------------------------------------------------------------ |
| Generate Mip Maps (generated Mipmap) | Partially supported (only for the status of the check)                             |
| Wrap Mode           | Partial support (including Repeat repeat, Clamp enforcement)                  |
| Filter Mode (filter mode)         | Support (including: Point point filter, Bilinear double-linear filter, Trilinear three-linear filter) |
| Aniso Level (hierarchical classes)     | Supported                                                         |

### 4.6 Properties of Animation

In animation, LayaAir supports`Animator`Component and associated`Animator Controller`Some of the panel properties are exported and used.

#### Aniamtor component

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-6-1-1172aeba.png) 

In the Unity animated properties in the above figure, LayaAir exported the support as follows:

| Animated properties of Unity           | A description of whether LayaAir supports the export                                    |
| ------------------------- | ------------------------------------------------------------ |
| Controller (animated controller)  | Supported                                                         |
| Crushing Mode | Partially supported (including: Always Always Played by Always Full Completed) |

#### Animator Controller State

Open the panel of the animation controller by double-click Controller in the Aniamtor component properties, check`State`(State) The following panel can be seen.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-6-2-530c0c8c.png) 

In the Unitity Animated Control State properties in the above figure, LayaAir exported the following support:

| Animated State Properties for Unity | A description of whether LayaAir supports the export |
| -------------------------- | ------------------------- |
| Motion (Selected Animation)         | Supported                      |
| Speed (immotional play speed)      | Supported                      |

### 4.7 Draw-tail properties

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-7-1-bfc159d9.png) 

In the Unity tailing properties in the above figure, LayaAir exported the support as follows:

| Drag-end properties for Unity                     | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Materials                   | Support (including Size size, Element material mass elements)                    |
| Time (duration of drag-end effect)            | Supported                                                         |
| Min Vertex Distance (minimum vertex distance) | Supported                                                         |
| Width (trawtail width)                   | Supported                                                         |
| Color (draw tail gradient color)               | Partial support (including: Mode Mode (Blend Gradient Color, Fixed Color), Color color Value, Alpha Transparency, Location color Location) |
| Alignment                   | Support (including View-to-camera, Transform-Z-to-Six)     |
| Textture Mode            | Partial support (including: Stretch stretching)                                |

### 4.8 Properties of the topography

With regard to topography, we are enriching and will improve in the near future. Only part of the Terrain component properties (support to surface, not vegetation) are currently supported, and exports are converted to static Mesh.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-8-1-c689b43d.png)

The current topography supports only the Mesh Resolution properties of the Terrain component in the above graph, specifically in LayaAir, as follows:

| Terrain Component Mesh Resolution Properties for Unity | A description of whether LayaAir supports the export |
| ------------------------------------- | ------------------------- |
| Terrain Width (tectonic breadth)               | Supported                      |
| Terrain Length (long terrain)              | Supported                      |
| Terrain Height (high terrain)              | Supported                      |
| Detail Resolution       | Supported                      |

#### Topography material requiring emphasis

After the topography material does not support the current self-carried material Shader of the LayaAir engine, the developers need to add material to the topography grid through the LayaAir interface custom material Shader.

### 4.9 Physically relevant properties

In the 3D physical field, support is currently being provided for the rigid Rigidbody component, the Box Collider component, the Sphere Colllider component, the Capsule Collider component, the Mesh Collider component, the fixed joint Fixed Jot component, and the Configurable Unit component, which can be configured for joints.

#### 4.9.1 Rigidbody

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-9-1-efb6f4fa.png) 

In the Unity rigidity properties in the figure above, LayaAir exported the support as follows:

| Unity rigidity properties              | A description of whether LayaAir supports the export                                    |
| ---------------------------- | ------------------------------------------------------------ |
| Mass (mass quality)                 | Supported                                                         |
| Use Gravity (using gravity)      | Supported                                                         |
| Is Kinematic | Supported                                                         |
| Constraints (restraint)          | Support (including Freeze Position freeze (X, Y, Z), Freeze Rotation freeze (X, Y, Z)) |

#### 4.9.2 Box Collision Component Box Collider

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-9-2-8795c699.png) 

In the Unity Box Collision Body Properties in the above graph, LayaAir exported the following support:

| Unity's Box Collision Properties  | A description of whether LayaAir supports the export |
| ---------------------- | ------------------------- |
| Is Trigger (trigger) | Supported                      |
| Center (centre)   | Support (including: X, Y, Z)     |
| Size (Size)           | Support (including: X, Y, Z)     |

#### 4.9.3 Sphere Collider

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-9-3-8f2596a4.png) 

In the Unity spherical collision properties shown in the above figure, LayaAir exported the following support:

| Unity's spherical collage properties  | A description of whether LayaAir supports the export |
| ---------------------- | ------------------------- |
| Is Trigger (trigger) | Supported                      |
| Center (centre)   | Support (including: X, Y, Z)     |
| Radius (radio)         | Supported                      |

#### 4.9.4 Capsule Collide Component

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-9-4-c81cc692.png) 

In the Unity capsule collision properties in the above figure, LayaAir exported the support as follows:

| Unity's capsule collision properties   | A description of whether LayaAir supports the export            |
| ----------------------- | ------------------------------------ |
| Is Trigger (trigger)  | Supported                                 |
| Center (centre)    | Support (including: X, Y, Z)                |
| Radius (radio)          | Supported                                 |
| Height          | Supported                                 |
| Direction (high direction) | Support (including: X-Axis, Y-Axis, Z-Axis) |

#### 4.9.5 Mesh Collider

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-9-5-7a29cef7.png) 

In the Unity grid collision body properties in the above graph, LayaAir exported the following support:

| Unity's Grid Collision Properties  | A description of whether LayaAir supports the export |
| ---------------------- | ------------------------- |
| Is Trigger (trigger) | Supported                      |
| Mesh           | Supported                      |

#### 4.9.6 Fixed joint component Fixed Joint

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-9-6-b69b830f.png) 

In the Unity fixed joint properties in the above graph, LayaAir exported the following support:

| Fixed joint properties of Unity          | A description of whether LayaAir supports the export |
| ---------------------------- | ------------------------- |
| Connected Body | Supported                      |
| Break Force        | Supported                      |
| Break Torque     | Supported                      |

#### 4.9.7 Configureable joint component Configurable Joint

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-9-7-9b3b7e5e.png)  

In the Unity Configuration joint properties in the above graph, LayaAir exported the support as follows:

| Configureable joint properties for Unity                           | A description of whether LayaAir supports the export                       |
| ----------------------------------------------- | ----------------------------------------------- |
| Connected Body                    | Supported                                            |
| Ancher (lock)                                  | Support (including: X, Y, Z)                           |
| Axis (main axis)                                    | Support (including: X, Y, Z)                           |
| Conneced Anchor (link anchor)                    | Support (including: X, Y, Z)                           |
| Second Axis (subaxis)                          | Support (including: X, Y, Z)                           |
| X Motion (Movement along X axis)                       | Support (including Locked Lock, Limited, Free) |
| Y Motion (Movement along Y axis)                       | Support (including Locked Lock, Limited, Free) |
| Z Motion (Movement along Z axis)                       | Support (including Locked Lock, Limited, Free) |
| Angular X Motion (angular movement around an X axis)         | Support (including Locked Lock, Limited, Free) |
| Angular Y Motion (angular movement around the Y axis)         | Support (including Locked Lock, Limited, Free) |
| Angular Z Motion (angle motion around Z axis)         | Support (including Locked Lock, Limited, Free) |
| Linear Limited Spring             | Support (including Spring Spring, Damper)            |
| Linear Limited (linear limit)                        | Partially supported (including: Limit limit, Bounciness rebound)   |
| Angular X Limited Spring       | Support (including Spring Spring, Damper)            |
| Low Angular X Limited            | Partially supported (including: Limit limit, Bounciness rebound)   |
| Hight Angular X Limited (ceremonial limit for X-axis rotation)          | Partially supported (including: Limit limit, Bounciness rebound)   |
| Angular YZ Limited Spring (Spring Y axis and Z rotation limit) | Support (including Spring Spring, Damper)            |
| Angular Y Limited                | Partially supported (including: Limit limit, Bounciness rebound)   |
| Angular Z Limited (Standing limit for Z axis)                | Partially supported (including: Limit limit, Bounciness rebound)   |
| Break Force                           | Supported                                            |
| Break Torque                        | Supported                                            |

### 4.10 Properties of particle systems

The particle system has more properties, and in this section we are divided into the main module, the Mission module, the Shape module, the Velocity over Life module, the Color over Life module, the Size over Life module, the Texture Sheet Animation module and the Render module.

#### 4.10.1 Primary module for particle systems

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-1-80cf887a.png) 

In the Unity particle system master module properties in the above graph, LayaAir exported the following support:

| Unity's particle system master module properties           | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Duration (particle duration)            | Supported                                                         |
| Loping (Recycled)             | Supported                                                         |
| Start Delay.         | Support (including: Constant fixed values, Random between Two Constants randomly between constants) |
| Start Lifetime          | Partial support (including Constant fixed values, Random between Two Constants randomly between constants) |
| Start Speed (initial speed)             | Partial support (including Constant fixed values, Random between Two Constants randomly between constants) |
| 3D Start Size (3D initial size)         | Partial support (including: X, Y, Z, Constant fixed values, Random between Two Constants randomly between constants) |
| Start Size (initial size)              | Partial support (including Constant fixed values, Random between Two Constants randomly between constants) |
| 3D Start Rotation (3D initial rotation direction) | Partial support (including: X, Y, Z, Constant fixed values, Random between Two Constants randomly between constants) |
| Start Rotation      | Partial support (including: Constant fixed value)                            |
| Flip Rotation     | Support [Special note: Unlike Unity here, LayaAir refers to the probability of random flips, random seeds are 0 and 0 do not flip, 1 flip] |
| Start Color             | Partially supported (including: Color fixed color, Random between Two Colors randomly between colours) |
| Gravity Modifier (Gravity Correction)        | Partial support (including: Constant fixed value)                            |
| Simulation Space        | Partial support (including Local Local, World World)                       |
| Scaling Model (scaling mode)           | Partial support (including Hierarchy affected by the scaling of node hierarchy relationships, Local only affected by its own scaling) |
| Play On Awake         | Supported                                                         |
| Max Particls (maximum number of particles)        | Supported                                                         |
| Auto Random Seed    | Supported                                                         |

#### 4.10.2 Launch Mission 

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-2-cc49f5a1.png) 

In the Unity particle launch properties shown in the figure above, LayaAir exported the support as follows:

| Unity's particle launch properties                | A description of whether LayaAir supports the export                                    |
| ---------------------------------- | ------------------------------------------------------------ |
| Rate Over Time (launch rate [si/si]) | Partial support (including Constant fixed values, Random between Two Constants randomly between constants) |
| Bursts (particle bursting)                 | Partially supported (Time Time, Count Quantities (Constant fixed value, Random between Two Constants randomly between constants)) |

#### 4.10.3 Launch shape Shape

About`Shape shapes`There is currently support for Sphere, Hemisphere, Cone, Box, Circle, which, because of the different options, leads to different properties, and we cut the notes separately.

#### Sphere, Hemiphere

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-3-1-54a56900.png) 

In the sphere and hemispheric properties in the shape of the Unity particle as shown above, LayaAir exported the following support:

| Sphere and hemispheric properties in the shape of Unity particles       | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Shape (particle launch shape)               | Partial support (including Sphere sphere, Hemiphere hemispheric, Cone cone, Box box, Circle circle) |
| Radius (radio of launch)                | Supported                                                         |
| Radius Thickness (radio thickness)        | Support [Note: LayaAir only] `0` / `1` ♪ Two ♪               |
| Randomize Direction (Rrandomist or not) | Supported                                                         |

#### ♪ Cone

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-3-2-6e26aa30.png) 

In the sphere and hemispheric properties in the shape of the Unity particle as shown above, LayaAir exported the following support:

| Sphere and hemispheric properties in the shape of Unity particles       | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Shape (particle launch shape)               | Partial support (including Sphere sphere, Hemiphere hemispheric, Cone cone, Box box, Circle circle) |
| Angle.             | Supported                                                         |
| Radius (radio of launch)                | Supported                                                         |
| Radius Thickness (radio thickness)        | Support [Note: LayaAir only] `0` / `1` ♪ Two ♪               |
| Length (length)                      | Supported                                                         |
| Emit Form: (launched from:)              | Support (including: Base from a random point at the bottom, Volume from a random point above the inner circle of the cone) |
| Randomize Direction (Rrandomist or not) | Supported                                                         |

#### Box box box box

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-3-3-5418aa76.png) 

In the box properties in the shape of the Unity particle as shown above, LayaAir exported the support as follows:

| Box properties in the shape of Unity particles             | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Shape (particle launch shape)               | Partial support (including Sphere sphere, Hemiphere hemispheric, Cone cone, Box box, Circle circle) |
| Emit Form: (launched from:)              | Partial support (including: random launch within Volume)                       |
| Scale.       | Support (X, Y, Z)                                              |
| Randomize Direction (Rrandomist or not) | Supported                                                         |

#### Circle

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-3-4-17189fd9.png) 

In the circular properties of the shape of the Unity particle as shown above, LayaAir exported the support as follows:

| Circle properties in the shape of Unity particles             | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Shape (particle launch shape)               | Partial support (including Sphere sphere, Hemiphere hemispheric, Cone cone, Box box, Circle circle) |
| Radius (radio of launch)                | Supported                                                         |
| Radius Thickness (radio thickness)        | Support [Note: LayaAir only] `0` / `1` ♪ Two ♪               |
| Arc (ring radians)                     | Support [Note: LayaAir only] `0` / `360` ♪ Two ♪             |
| Randomize Direction (Rrandomist or not) | Supported                                                         |

#### 4.10.4 Speed over life cycle

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-4-5e305d7b.png) 

In the velocity properties of the Unity particle within its life cycle, as shown in the figure above, LayaAir exported the following support:

| Speed properties within the life cycle of Unity particles | A description of whether LayaAir supports the export                                    |
| ----------------------------- | ------------------------------------------------------------ |
| Linear (linear speed)        | Support (Constant fixed values, Curve curves, Random between Two Constants randomly and Random between Two Curves randomly) |
| Space             | Support (Local Local, World World)                                 |

#### 4.10.5 Color over Life

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-5-92654049.png)  

In the color properties within the Unity life cycle in the figure above, LayaAir exported the following support:

| color properties within the life cycle of Unity | A description of whether LayaAir supports the export                                    |      |
| --------------------------- | ------------------------------------------------------------ | ---- |
| Color (life cycle color)      | Support (including Gradient Gradient Gradient Color, Randomform Two Gradients randomly between two gradients) |      |

#### 4.10.6 Size over life cycle

![](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-5-2-8a267ccc.png) 

In the size properties of Unity within the life cycle in the figure above, LayaAir exported the support as follows:

| Size properties within the life cycle of Unity | A description of whether LayaAir supports the export                                    |
| --------------------------- | ------------------------------------------------------------ |
| Separate Axes (separate axis)     | Support (including: Constant fixed value, Curve curve, Random between Two Constants randomly between two constants, Random between Two Curves randomly between two curves) |
| Size (Size)                | Supported (including Curve curves, Random between Two Constants randomly between two constants, Random between Two Curves randomly between two curves) [Note: Default is Size, Size after Separate Axes is ticked to XYZ] |

#### 4.10.7 Rotation over Life

![](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-5-3-24c2faa6.png)  

In the rotation properties in the Unity life cycle in the figure above, LayaAir exported the support as follows:

| Speed properties within the life cycle of Unity particles | A description of whether LayaAir supports the export                                    |
| ----------------------------- | ------------------------------------------------------------ |
| Separate Axes (separate axis)       | Support (including: Constant fixed value, Curve curve, Random between Two Constants randomly between two constants, Random between Two Curves randomly between two curves) |
| Angular Velocity    | Support (including: Constant fixed value, Curve curve, Random between Two Constants randomly between two constants, Random between Two Curves randomly between two curves) |

#### 4.10.8 Texture Sheet Animation

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-6-17d29da5.png) 

In the Unity particle texture animated properties in the above graph, LayaAir exported the support as follows:

| Unity's particle texture animated properties                | A description of whether LayaAir supports the export                                    |
| -------------------------------------- | ------------------------------------------------------------ |
| Tiles                     | Support (including: X, Y)                                           |
| Animation (type of animation)                  | Support (including: Hole Sheet whole floor, Single Row single line)                |
| Random Row (random row)                   | Supported [Note: One-line type is selected for this option]                           |
| Frame over Time              | Support (including Constant constant, Curve curve, Random between Two Constant randomly between two constants, Random between two Curves randomly) |
| Start Frame                  | Support (including Constant constant, Random betweem Two Constants randomly between constants) |
| Cycles (cycles)                     | Supported                                                         |
| Affected UV Channels (affected UV channel) | Partially supported (including: Everything) [Note: Everything here represents only a default state, not an UV0-3 option tick] |

#### 4.10.9 Particle Renderer 

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-7-0e052793.png) 

In the Unity particle renderingr properties in the above graph, the support is exported by LayaAir as follows:

| Unity's Particle Renderer Properties     | A description of whether LayaAir supports the export                                    |
| ------------------------- | ------------------------------------------------------------ |
| Render Mode (Render Mode)   | Partially supported (including Billboard billboards, Stretched Billboard stretch billboards (Speed Scale speed scaling, Length Scale length scaling), Horizontal Billboard horizontal billboards, Vertical Billboard vertical billboards, Mesh grid) |
| Material (particles)      | Supported                                                         |
| Sorting Fodge (sorting correction) | Supported                                                         |

#### 4.10.10 The LayaAir particle panel is special note

The developers of the business and service members ' rights to purchase plugins can choose to use the LayaAir panel, which shows only the configuration parameters supported in the LayaAir engine. It is possible to avoid the unnecessary communication costs of not operating correctly because of art or art in the particle-teaming effect, because they are not familiar with the export rules of the LayaAir plugin.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-10-10-0c149a5c.png) 

> Tips: The LayaAir exclusive panel, which currently gives priority to supporting particle systems, will support more exclusive panels in the future and enhance the ease of use of the plugins.

### 4.11 Features of the scenario rendering configuration

In the 3D scenario rendering configuration, support is currently mainly environment-related (e.g., environmental light, environmental reflection, etc.) and landscape effects.

#### 4.11.1 Environment-related configuration

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-11-1-0acc57f5.png) 

In the Unity environment-related configuration properties in the figure above, LayaAir exported the support as follows:

| Environmentally relevant configuration properties of Unity             | A description of whether LayaAir supports the export                                    |
| ----------------------------------- | ------------------------------------------------------------ |
| Skybox Mateial (sky box)       | Supported                                                         |
| Sun Source (sun light source)          | Supported                                                         |
| Environment Lighting    | Partially supported (including: Source environmental light source (Skybox Sky Box, Color monocolour), Ambient Color environmental light value, Ambient Mode environmental light (Realtime real time light, Bakered to light) |
| Environment Reactions | Partial support (including: source of environmental reflection in Source (Skybox Sky Box (Resolution Environmental Reflector Tab resolution), Custom custom (cubemap Cube texture), Intensity Multiplier environmental reflection intensity enhancement) |

The custom Cube texture needs to be highlighted, and when we create the new Cubemap, only the set-up and entry into force of Face Size and Realable attributes are supported, except for six.

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-11-1-2-b2f32496.png) 

#### 4.11.2 Scene Fog effect

![img](/zh/2.x/layaair-ts/3d-beginners-layaairunityplugin-4-11-2-0fceb38f.png) 

In the Unity scene mist properties in the figure above, LayaAir exported the following support:

| Environmentally relevant configuration properties of Unity | A description of whether LayaAir supports the export        |
| ----------------------- | -------------------------------- |
| Color (mortality color)       | Supported                             |
| Mode (mog decay mode)    | Partial support (including Linear linear model) |
| Start (start)           | Supported                             |
| End             | Supported                             |


> In particular:
> If the function not in the export list above is used, it may give rise to a report of error or the effect is not valid, and changes can be made against the above functional list by looking at the information that is exported.
>
> The above list represents only the functional properties that can be used to edit settings and export in Unity, and does not represent the full functionality of the engine, and the capabilities of more engines can be used through the viewing of the web documents and engines API.

#### 4.11.3 Reflection Probe properties

![img](/zh/2.x/layaair-ts/3d-light-reflection-5-338e22d6.png)   

When the Reflexion Probe component was added to Unity, LayaAir exported support as follows:

| Reflecting probe-related configuration properties for Unity     | A description of whether LayaAir supports the export                                    |
| ------------------------------- | ------------------------------------------------------------ |
| Type                    | Partial support (including: Bakerd baking mode, Custom custom mode)            |
| Runtime settings | Partially supported (including: weight parameters for Importance, Intensity brightness, Box projection box deflection reflection, Box Size reflective probe size, Box Offset reflective probe deflection) |
| Cubemap capture settings（）    |                                                              |



## V. Export files and load displays of models

When we get to the functionality of the plugin and the rules of use, we can edit and export it in Unity, but the name of the exported file represents what and how it is loaded. This subsection begins to introduce you.

### 5.1 Description of export file type

| Suffixes for files | Description of the export file type                                           |
| ---------- | ------------------------------------------------------------ |
| .ls        | **Scene File**, select Export`Scene3D`category. The complete scenario information is exported, containing the various data, photos, models, locations, etc. that are required for the scene. So, when you need to export the settings associated with the scene, you have to use the Scene 3D category, and you can see it.`.ls`Suffix. |
| .lh        | **Preset File**, select Export`Sprite3D`category.`.ls`The background scenario files lack information about the environment light, environmental reflections, scene mist effects, etc. that are relevant to the scenario. |
| .lm        | **Model Data File**, usually in the FBX format.                  |
| .lmat      | **Material Data File**is the material information set for the model in unity. Load`.ls`or`.lh`The file will automatically load the.lmat file to produce the material. You can use it. **BaseMaterial** Class to load. |
| .lani      | **Animated data files**, if the model is animated, the animation configuration file that will be generated after export contains animated frame data. Loading can be used **AnimationClip** Class to load. |
| .ltc       | **Sky Box Files**, six pictures were recorded in the document, corresponding to the six sides of the sky box. |
| .ltcb.ls   | **Special effects file**, recording the reflections of the scene. Exported before plugin 2.8.`.ltcb`Suffix, to fit the little game platform, version 2.8 has been changed.`.ltcb.ls`Suffix. |
| .lanit.ls  | **Pre-Bake Bone Files**The pre-baking information of the bone animated.             |
| .jpg       | Texture picture file in JPEG format.                                     |
| .png       | Texture picture file in PNG format.                                      |
| .ktx       | Texture compressed photo files (used under the Android platform) using ETC1 format.    |
| .pvr       | Texture compressed photo files in PVR format (used under iOS platform).         |

### #5.2 Loading

Unity resources exported, without any other logic being taken into account, would need to be loaded before being displayed through the LayaAir engine.

We will now introduce the usual export loadings.

#### 5.2.1 Site Loading and Use (.ls)

Loading scenes. Loading.`.ls`We need to pass through the backseat scenario file.`Scene3D.load()`The method is to load the scene files, and then the models, environments, etc. are automatically loaded into the entire exported scene. No load-by-loading is required.

The following examples were added to the scene:

```typescript
//3d scenes loaded
Laya.Scene3D.load("xx/xx.ls",Laya.Handler.create(null,function(scene){
    //After loading complete, add the full scenes returned from the loadback to the stage
    Laya.stage.addChild(scene);
    //Get the camera.
    var camera = scene.getChildByName("Main Camera");
    /**
    *:: The omission of other codes to be viewed in the Layabox officials ' example or in the relevant documents
    */
}));
```

#### 5.2.2 Preset loading and use (.lh)

There are models or animations that don't want to be displayed from the beginning, when they are usually exported by default and added to the stage according to the logic of the game. For individual preset loadings, that is,`.lh`Load preset files with suffix, we need to use`Sprite3D.load()`Method.

The pre-loaded sample code is as follows:

```typescript
//Load 3D preset (3D elves)
Laya.Sprite3D.load("xx/xx.lh",Laya.Handler.create(null, function(sp){
    //After loading complete, add preset sps returned from the loadback to the sub-node of the Scene scene
    var layaMonkey = scene.addChild(sp);
    /**
    *:: The omission of other codes to be viewed in the Layabox officials ' example or in the relevant documents
    */
}));
```

#### 5.2.3 Bulk preloading

Loading`.ls`The scene will automatically be loaded with other relevant resources, or we can load resources like presets as they are needed. But if these resources are not enough, if they are larger, if they are larger, then they will have to load or open the resources.

The developers usually preload larger resources before entering the game, allow the developers to have a single sense of the game through a progress bar, and then experience the game itself quickly during the game and avoid interrupting the experience of the game itself due to loading problems.

Usually used when loading 2D resources`Laya.loader.load()`Method preloaded, and preloaded 3D resources must be used`Laya.loader.create()`method. Once loaded, you can use it directly.`Laya.loader.getRes()`This method captures the resources that are loaded and completed.

Examples of batch preloaded codes are as follows:

```typescript
var resource:Array<any> = [
    "xx.ls",
    "xx/xx.lh", 
    "xx/xx.lmat",
    "xx/xx.png",
    "xx/xx.lm",
    "xx/xx.ltc",
    "xx/xx.lani",
];
//Bulk preload
Laya.loader.create(resource, Laya.Handler.create(this, this.onLoaded));

onLoaded(): void {
//Loading the processing logic after completion...
}
```

Example code using preloaded resources is as follows:

```typescript
//Retrieve preloaded 3D scene resource objects
var _Scene3D: Laya.Scene3D = Laya.Loader.getRes("xx.ls");
//Add scene to stage.
Laya.stage.addChild(_Scene3D);

/**
 *:: The omission of other codes to be viewed in the Layabox officials ' example or in the relevant documents
 */

//Get preloaded 3D preset resource objects
var sp: Laya.Sprite3D = Laya.Loader.getRes("xx/xx.lh");
//Add preset object to the subpoint of the_Scene3D scene
var layaMonkey2 = _Scene3D.addChild(sp);
layaMonkey2.transform.localScale = new Laya.Vector3(4, 4, 4);
layaMonkey2.transform.translate(new Laya.Vector3(-20, 13, 0));

//Get Animated Component
var xxAni = layaMonkey2.getChildAt(0).getComponent(Laya.Animator); 
//Fetch Animated Resource Objects
var xxClip = Laya.Loader.getRes("xx/xx.lani");	
//Create Action Status
var state1 = new Laya.AnimatorState();
//Action Name
state1.name = "hello";
//Action Play Start Time
state1.clipStart = 0 / 581;
//Action Playend Time
state1.clipEnd = 581 / 581;
//Set Action
state1.clip = xxClip;
//Set Action Cycle
state1.clip.islooping = true;
//Add an action state to the animation component
xxAni.getControllerLayer(0).addState(state1);
//Play Action
xxAni.play("hello");

/**
 *:: The omission of other codes to be viewed in the Layabox officials ' example or in the relevant documents
 */
```

#### 5.2.4 Loading of 3D resources not commonly used

Usually, preloading, scenario loading, preloading, and routine loading are required. Of course, developers may also need dynamically load replacement grids, materials, textures, etc. and, finally, briefly describe these unused 3D resources.

#### Grid Mesh loaded

 Loading of individual grids `Mesh.load()` method, with the following example code:

```typescript
//Load Mesh
Laya.Mesh.load("xx/xx.lm", Laya.Handler.create(null,function(mesh) {
    var layaMonkey = scene.addChild(new Laya.MeshSprite3D(mesh));
/**
 *:: The omission of other codes to be viewed in the Layabox officials ' example or in the relevant documents
 */
}));
```

#### Materials Material loaded

 Individual Material Loading Use`BaseMaterial.load()`method, with the following example code:

```typescript
//Loading material, omitting a number of codes, just for example
Laya.BaseMaterial.load("xx/xx.lmat", Laya.Handler.create(null,function(mat) {
	 //A Sky Renderer to get the camera
    var skyRenderer:Laya.SkyRenderer = camera.skyRenderer;
    //Creates the mesh of the sky box
    skyRenderer.mesh = Laya.SkyBox.instance;
    //Set the sky box material
    skyRenderer.material = mat;
}));
```

#### Texture loaded

 Single Texture Loading Use`Texture2D.load()`method, with the following example code:

```typescript
//Load textures, omits a few codes, only for example
Laya.Texture2D.load("xx/xx.png", Laya.Handler.create(null, function(Texture) {
    //Use texture
    var earth1 = scene.addChild(new Laya.MeshSprite3D(PrimitiveMesh.createSphere(5, 32, 32)));
    earth1.transform.translate(new Laya.Vector3(10, 20, -8));
    var earthMat = new Laya.BlinnPhongMaterial();
    earthMat.albedoTexture = Texture;
    earthMat.albedoIntensity = 1;
    earth1.meshRenderer.material = earthMat;
}));
```



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
