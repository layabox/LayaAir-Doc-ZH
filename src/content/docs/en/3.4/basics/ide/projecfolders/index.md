---
title: "Project engineering directory description"
description: "The project created by LayaAir IDE consists of five visible directories and several root directory files. The effect is shown in Figure 1."
slug: "basics/ide/projecfolders"
---

> Author：Charley

<span id="一目录构成概述"></span>

## 1. Overview of directory structure

The project created by LayaAir IDE consists of five visible directories and several root directory files. The effect is shown in Figure 1.

<img src="/zh/3.0/basics/ide-projecfolders-1.png" style="zoom:150%;" /> 

(Figure 1)

<span id="11-工程文件"></span>

### 1.1 Project files

`.laya` The suffix is a LayaAir engine project file that identifies whether or not it is a LayaAir engine project, version information, and items with different names.

<span id="12-ts编译配置文件"></span>

### 1.2 ts compilation configuration file

Because LayaAir 3.0 projects use TypeScript for development, a `tsconfig.json` file is created by default.

`tsconfig.json` is used to configure the TS compile option and is located in the root directory of the project.

If you want to know the details of this configuration, please go directly to the TS language documentation:

https://www.tslang.cn/docs/handbook/tsconfig-json.html

https://www.tslang.cn/docs/handbook/compiler-options.html



<span id="二日常开发的目录"></span>

## 2. Directory of daily development

In the project directory structure of LayaAir 3.0, there are only two directories that developers really need to care about, the project resource directory assets and the project source code directory src. For other directories, everyone knows their functions.

<span id="21-项目资源目录assets"></span>

### 2.1 Project resource directory assets

The assets directory is a relatively important project directory. All our scenes and resources are in the assets directory. The IDE's management of project resources comes from this directory.

The effect is shown in Figure 2-1:

<img src="/zh/3.0/basics/ide-projecfolders-2-1.png" style="zoom:80%;" /> 

(Figure 2-1)

This catalog is closely linked to the final release,

For example, resources introduced in assets in the scene will be automatically copied to the publishing directory.

The resources referenced in the code must be placed in the resources directory before they will be copied to the release directory.

<span id="22-项目源码目录src"></span>

### 2.2 Project source code directory src

The source code directory in src is as shown in Figure 2-2.

<img src="/zh/3.0/basics/ide-projecfolders-2-2.png" style="zoom:67%;" /> 

(Figures 2-2) 

:::tip

The source directory is easier to understand.

Users of LayaAir 1.0 and 2.0 should note that Main.ts is no longer the entry point. It is simply an example script created by default.

The portal is a start-up set in IDE, which starts with a tied runtime class or script, and follows the start-up scene as an entry to the project.
:::



<span id="三其它目录"></span>

## 3. Other directories

For other directories, developers only need to know their functions. In daily development, developers basically do not need to deal with them.

<span id="31-vscode配置目录vscode"></span>

### 3.1 vscode configuration directory.vscode

Since the recommended coding environment for the LayaAir project is vscode, when creating the project, settings.json is created in .vscode, as shown in Figure 3-1:

<img src="/zh/3.0/basics/ide-projecfolders-3-1.png" style="zoom:150%;" />  

(Figure 3-1)

Settings.json currently only configures some files that need to be hidden and displayed to make the project look more "neat".

`.DS_Store` It's some system files generated under the MacOS system, so it's not necessary to see them.

`.meta` is the IDE file used to identify and manage files, and the developmenter does not need attention.

`library、temp、local、settings` The directories, which IDE only uses for system configurations, do not want to change the table, and they are hidden.



<span id="32-本地运行目录bin"></span>

### 3.2 Local running directory bin

Developers usually don't need to take care of the bin directory. During the development process, the assets directory can be used as the root directory for resource use.

The bin directory contains only the entrance to the index.html homepage of the test run and the IDE's built-in code entrance. As shown in Figure 3-2:

  <img src="/zh/3.0/basics/ide-projecfolders-3-2.png" style="zoom: 150%;" />

(Figures 3-2)

:::tip

The developer tries not to modify the entrance here and to store resources under the bin catalogue, which is very different from Laya Air1.0 and 2.0.
:::



<span id="33-项目库目录engine"></span>

<span id="33-project-library-directory-engine"></span>


### 3.3 Project library cataloguengine

The engine directory stores the declaration file of the engine library, as shown in Figure 3-3, and usually does not need to be moved.

<img src="/zh/3.0/basics/ide-projecfolders-3-3.png" style="zoom: 150%;" /> 

(Figures 3-3)

If the developer refers to a third-party class library, the declaration file can also be placed here.