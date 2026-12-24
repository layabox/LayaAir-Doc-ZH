---
title: "Project release detailed explanation"
description: "LayaAir 1.x documentation for Project release detailed explanation."
slug: "layaair-as3/ide/code-mode/release"
draft: true
---

![1](/zh/1.x/layaair-as3/ide-code-mode-release-1-e1af216f.png)  

(Figure 1)

The project menu distribution function is a very core function, usually a JS merge, a JS compression and confusion, photo compression, version management, and fit-out of different platforms for the game. When a project is developed, or is phased out, it is usually used for project release when it is ready for submission to a production environment for testing.

In the project menu, the interface for the project publishing function is opened as shown in figure 1, and is presented on a case-by-case basis below:

### 1. Launch platform

The release platform has three options: web/Native platform, micro game platform, QQ play the platform.

![2](/zh/1.x/layaair-as3/ide-code-mode-release-2-3f2fdf1e.png) 

(Figure 2)  

`web/Native` is published as HTML5 and run in the browser environment or in the APP environment of LayaNative.

`微信小游戏` is a game platform that is published as a micro-message version of a game that runs on a micro-message program.

`QQ玩一玩`is a game version that is published as a game for a game, running on a QQ game platform on a mobile phone.

### 2. Source directory

Source Directory refers to the published version of the file**Source Directory**AS3 Language project is located in`项目根目录\bin\h5`This catalogue doesn't make any mistake.

### 3. Publish the directory

Post directory is the one you want to publish.**Destination Directory**, either the object of the project or a directory that has nothing to do with the project. For example, it points to the directory of items created by the micro-trust game.

**Special Note**：

> 1. If the fit-out program is not initialized within the project and is published directly in the past, errors will be reported in the MicroCaution Developer tool when it is released.
>
> The default of a micro-wet game and QQ play does not support xml. If the Xml is used in a game item, the Xml solver library (domparserine.js) must be quoted in a play or small game item, otherwise the past will be published, and direct operation will be reported.
>
> 3 More micro-message games and QQ-playing lessons such as posting notes and workflows, which provide a more detailed view of the relevant documents.

### 4. Discreet files

Use semicolons to remove some directories or files from the source directory.`;`Separating.
N.B. This function is only used to exclude compressed directories.

### #5 Whether to merge all js files in index.html

When ticked, an analysis of js in index.html will be made and all JSs in index.html will be merged into one JS.

While this option is optional, the release of a micro-message game is a mandatory option based on the special mechanism of a micro-message game.

### #6: whether to compress PNG, JPG,

Checks the compression option before it is compressed by a suffix. When you compress PNG or JPG resources, the quality can be controlled by parameters, the default value at the time of release, and the developers can adjust their own attempts if they feel that the effect is not being achieved.

### 7, whether JSON is compressed

Whether to compress the JSON option is not just a JSON suffix, but by default lists some of the commonly used file formats (json, atlas, ls, lh, lmat, lav) that may need to be compressed. If you have a suffix that does not require compression, you can simply remove the suffix.

### 8: Is there a confusion over the compression of JS

When this mode is ticked, JS is compressed and confused.

### 9, whether to enable version management

Check this option to enable version management.

When version management is enabled, the file name with the hash will be generated and a version.json file name map file will be generated, which can be controlled in the project using the ResourcesVersion class, and automatically loaded with the hash file name at the time of loading.

The advantage of this is to avoid some of the more severe buffers and difficult to clean up the operating environment.

More detailed version of the management introduction, please see relevant articles [version management functionality introduction]
