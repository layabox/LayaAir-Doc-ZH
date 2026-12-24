---
title: "Custom physics engine library"
description: "The LayaAir engine has a third party physics engine, e.g. 2D Box2D and 3D Bullet and PhysX."
slug: "3d/advanced/customphysicsengine"
---

> Author: Charley

The LayaAir engine has a third party physics engine, e.g. 2D Box2D and 3D Bullet and PhysX.

At the same time, we have offered a custom version of the physics engine library, which will guide you to the physics engine access process if the developer needs access to other physics engine to be used in the LayaAir engine.

<span id="1理解内置的物理引擎"></span>

<span id="1-understanding-the-built-in-physics-engines"></span>


## 1. Understanding built-in physics engine

<span id="11-内置物理引擎对应了哪些类"></span>

<span id="11-classes-corresponding-to-built-in-physics-engines"></span>


### 1.1 what classes of built-in physics engine correspond to

The Layaair3 engine, which has Box2D physics engine in 2D, supports the JS engine library and Wasm library, corresponding to the category under the engine source Physics catalogue, as shown in figure 1-1:

![](/zh/3.3/3d/advanced-customphysicsengine-1-1.png) 

(Figures 1-1)

On 3D, we have built Bullet with PhysX physics engine, corresponding to the category below the engine source Physics 3D catalogue, as shown in figure 1-2.

![](/zh/3.3/3d/advanced-customphysicsengine-1-2.png) 

 (Figures 1-2)

<span id="12-把引擎编译为物理库"></span>

<span id="12-compiling-the-engine-into-a-physics-library"></span>


### 1.2 Put the engine into the physics library

The built-in physics engine is not directly used to bring third party physics engine.

Instead, the interface between the third party physics engine and the LayaAir engine is to be docked one by one, which is to internalize the third party physics engine into the LayaAir engine. In this way, the developer can eventually switch directly to various physics engine using the physical interface of the LayaAir engine. In the IDE, visualizing editing is done by physical component.

The end-use of physics engine, on the other hand, is based on the physical docking class of third party physics engine and the LayaAir engine, which integrates the complete physical library after packing.

Customizes the physics engine library and the engines' built-in physics engine library, which are the same processes. The difference is only that the built-in engine is the engine's official developer, which is embedded in the open engine, and the custom engine is the project developer, which connects itself to the third party physics engine library by understanding the interface and interface with the reference engine.

Next, we will analyse the code script in the engine source to see which types of files need to be integrated into a separate physics engine library.

First, we open the `build` mission in gulp script and, by sub-mission name alone, we can clearly see the sub-tasks that are used to copy the third-party engine library `copyJsLibs` and the various physics engine libraries, as shown in figure 1-3.

![](/zh/3.1/3d/advanced-customphysicsengine-2-1.png) 

(Figures 1-3)

If you look at the code of the task, you'll see it more clearly.`copyJsLibs` Through Tasks `gulp.src()` Specifies the rules of the document to be processed and then adopts the eligible documents in accordance with this rule `gulp.dest()` Copy to the specified directory. In the task code for the physics engine library, it is also visible that each LayaAir physics engine library is a new library that combines the physics engine with the third party physics engine JS library on the LayaAir engine.

![](/zh/3.1/3d/advanced-customphysicsengine-2-2.png) 

(Figures 1-4)

Of course, a complete physics engine achieves physical functions such as physics, in addition to the physics engine library against third parties. These are used as the physics engine base, and 2D and 3D have physics engine base, respectively `laya.physics2D.js` and `laya.physics3D.js`, as shown in figures 1-5.

![](/zh/3.1/3d/advanced-customphysicsengine-2-3.png) 

(Figures 1-5)

By analysing the process of compile in the engine library, we understand that the built-in physics engine is divided into three parts, the physical foundation of the LayaAir engine and the physical realization of the physics component, the adaptation library of the LayaAir engine with the physics engine (reciprocal code), and the third party physics engine library.

Ultimately, the physical base of the LayaAir engine and the physical base of the physics component formed the physical base of the LayaAir engine, which was merged with the third party ' s physical base into a complete physics engine library.

<span id="2自定义物理引擎库的流程"></span>

<span id="2-process-for-a-custom-physics-engine-library"></span>


## 2. Process for custom physics engine libraries

After understanding the structure of LayaAir's built-in physics engine, this subsection, let's see what the developer needs to do in the process of customizing physics engine libraries.

> Custom physics engine, which requires reading and writing capability with engine code, and if custom interface cannot be completed, commercial customization can be done by contacting the micro-mail Layaair_Engine

<span id="21-选择并获取第三方的物理引擎库"></span>

<span id="21-selecting-and-obtaining-a-third-party-physics-engine-library"></span>


### 2.1 Select and acquire third-party physics engine libraries

Although Box2D, Bullet, and PhysX are well-established engines of excellence at the international level. But there are also specific needs for some developers. Some projects, for example, do not require high-precision physics engine, require only basic physical properties, but require a lighter engine bank.

For example, 2D physical light engines **matter.js** and 3D physical light engines **cannon.js** etc.

The source code for these physics engine or a good engine library can be obtained by developer on its own from the open source site.

Whether it is through the code code code combo to become an engine bank or to get a ready-made JS engine library, the preparation of one of the three parts of the physics engine library described in the previous section, the third party physics engine library, has been completed.

<span id="22-适配第三方的物理引擎"></span>

<span id="22-adapting-a-third-party-physics-engine"></span>


### 2.2 Third-party physics engine

The other two parts, the LayaAir engine physical base, do not need to rewrite the developer, simply default to use the engine good library.

Developer only needs to dock with the physics engine. To help you understand more easily how to connect with third parties physics engine, we have independently opened a physics engine equilibrium **LayaAir3Physics-Cannon** to make the developer more concisely understood the whole process.

Specific actions are as follows:

First, through Gitlon, we have the project source code for the cannon.js library, which we're properly equipped with, at: https://github.com/layabox/LayaAir3Physics-Cannon.git

When the source code project is cloned locally, we configure the project 's copile environment according to [Open Source Use Document (README.zh- CN.md)](https://github.com/layabox/LayaAir3Physics-Cannon/blob/master/README.zh-CN.md).

In this project source, it is less complicated under the `src` catalogue, which contains only the appropriate code for physics engine. As shown in Figure 2-1:

![](/zh/3.1/3d/advanced-customphysicsengine-3-1.png) 

(Figure 2-1)

When we've read and understood the appliance code under `src`, we can use this source code as a reference for other physics engine libraries.

In the fit-out process, one point needs to be highlighted. If the developer needs to insert its own initialization process into the setting process, for example, some physics engine uses Wasm to download resources during the initialization phase, then it needs to be used.`Laya.addBeforeInitCallback()` to register methods, the code is shown, for example, in figure 2-2.

![](/zh/3.1/3d/advanced-customphysicsengine-3-2.png)   

(Figures 2-2)

<span id="23-合并为完整的物理引擎库"></span>

<span id="23-merging-into-a-complete-physics-engine-library"></span>


### 2.3 Merge into full physics engine library

After completing the matching work, the developer can use the physics engine appropriate source code by reference to gulp script in Cannon 's matching source code, and then merge it with the third party ' s physics engine library into a separate physics engine library.

In the cannon matching source code, we can look at what needs to be done by looking at the buld process in gulp script.

Here, we continue to take the Cannon Source Project as an example, highlighting what work needs to be done.

First, the developer puts the acquired third-party physics engine library under the libs directory.

In this example `cannon.js` is the original library document of the third party physics engine, and as shown in Figure 2-3, the developer can change gulp to his own third party physics engine library.

![](/zh/3.1/3d/advanced-customphysicsengine-3-3.png) 

(Figures 2-3)

Second, when the fit-out is completed, the appropriate library name is modified in Gulp Script, which replaces laya.cannon with its own physics engine library name, and then executes the script. Script automatically completes the consolidation and output of the compile and engine library.

<span id="3使用自定义物理引擎库"></span>

<span id="3-using-a-custom-physics-engine-library"></span>


## 3. Use custom physics engine libraries

<span id="31-本地导入物理引擎库安装包"></span>

<span id="31-importing-the-local-physics-engine-library-installation-package"></span>


### 3.1 Local import physics engine library installation package

<span id="311-配置安装包"></span>

<span id="311-configuring-the-installation-package"></span>


#### 3.1.1 Configure installation packages

The contents of the installation packages are structured as follows:

```
.
├── package.json
├── laya.cannon.js
└── editorResources
    └── cannon.png
```

- laya.cannon.js is the name of the engine library file used for the example, based on a list of available data.
- Cannon.png is the icon for the package, and it is important to note that this icon must be placed under the editorresources to be found in the package. This is similar to the role of the directory under the asets resource directory `resources`.
- package.json is the key configuration file for the installation package, which depends on it if it can be identified as an installation package.

The following are examples of the configuration files for which the packages are installed:

```json
{
  "name": "com.layabox.cannon",
  "displayName": "Cannon.js",
  "version": "1.0.2",
  "description": "Cannon.js物理引擎库。\n\n安装后，可以在 “项目设置” => “引擎模块” => “3D” => “物理系统” 中选择使用Cannon.js",
  "icon": "editorResources/cannon.png",
  "author": "layabox",
  "contributes": {
    "engine": [
      {
        "name": "laya.physics3D",
        "addons": [
          {
            "name": "Cannon.js",
            "files": [
              "laya.cannon.js"
            ]
          }
        ]
      }
    ]
  }
}
```

<span id="312-导入本地安装包"></span>

<span id="312-importing-a-local-installation-package"></span>


#### 3.1.2 Importing local installation packages

Click on IDE `Developer` Under Menu `Package Manager` option, click the top left corner on the pop board `+` , select the directory for the package, as shown in figure 3-1.

![](/zh/3.3/3d/advanced-customphysicsengine-3-1.png) 

(Figure 3-1)

> Attention, this cannon.js here is a directory name, not a file name.

When the install package has been imported successfully, the corresponding package information appears in the install package list package.json. This is shown in figure 3-2. This indicates that the installment has been successfully installed.

![](/zh/3.3/3d/advanced-customphysicsengine-3-2.png) 

(Figures 3-2)

<span id="313-使用自定义物理引擎"></span>

<span id="313-using-the-custom-physics-engine"></span>


#### 3.1.3 Use of custom physics engine

After the installation, we'll go back.`Project Settings` It's... `Engine Libraries` You can see that.`3D` -> `Physics System`  A new configuration for Cannon.js has been added below, as shown in figure 3-3.

  ![](/zh/3.3/3d/advanced-customphysicsengine-3-3.png)  

(Figures 3-3)

When you see the settings in the graph, which indicates that the contributes configuration in package.json is working, switch to Cannon.js and refresh the IDE.

```json
  "contributes": {
    "engine": [
      {
        "name": "laya.physics3D",
        "addons": [
          {
            "name": "Cannon.js",
            "files": [
              "laya.cannon.js"
            ]
          }
        ]
      }
    ]
  }
```

Finally, describe the main parameters of the contributes.

- engine indicates that this is Engineering Modeles configuration
- engine.name  Which configuration is that under Engineering Modeules, the value?`laya.physics3D` is the configuration for 3D physics engine.
- engine.addons indicates that new options are added to the built-in configuration of the engine lata.physics3D.
- engine.addons.name indicates what the name of the option is.
- engine.addons.files indicates which engine bank this new option corresponds to (if not with the path needed to install the box directory, e.g. libs/laya.cannon.js)

<span id="32--使用资源商店的引擎库安装包"></span>

<span id="32-using-an-engine-library-from-the-asset-store"></span>


### 3.2 Install packages using Asset Store 's engine library

If there is a third party physics engine library in Asset Street, such as Cannon.js, we can also go straight to Asset Store, log in and add to my resources,

Cannon.js Plugin address: [https://store.layaair.com/info.php?id=10180](https://store.layaair.com/info.php?id=10180)

Added, you can find it directly in the IDE package manager list and then click on the installation, as shown in figure 3-4.

![](/zh/3.3/3d/advanced-customphysicsengine-3-4.png) 

(Figures 3-4)

I don't know what to say.

The basic process for custom engines has been described.