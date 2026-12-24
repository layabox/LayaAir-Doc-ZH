---
title: "Web publish"
description: "The Web public function is a very core function, usually referred to as a public version of HTML5, operating in the browser environment,webView, and the APP environment of LayNative. When a project is developed, or is phased in, and is prepared for submission to a production environment for testing, it is usually used for project public functions. Because of the structural changes in LayaAir 3.1.x IDE compared to 3.0.x in IDE..."
slug: "released/web"
---

<span id="一概述"></span>

## 1. Overview

The Web public function is a very core function, usually referred to as a public version of HTML5 operating in the browser environment,webView, and the LayNative APP environment. When a project is developed, or is phased in, and is prepared for submission to a production environment for testing, it is usually used for project public functions. Because of the structural changes in LayaAir 3.1.x IDE compared to 3.0x, the develpper needs more attention to the changes in the panel over IDE Web Public.

> Before Web public, the [General](/released/generalsetting/) settings are required.



<span id="二发布为web游戏"></span>

<span id="2-publish-as-a-web-game"></span>


## II. Public for Web game

<span id="21-选择目标平台"></span>

<span id="21-select-target-platform"></span>


### 2.1 Select the Target Platform

In the build public panel, the sidebar selects the target platform as Web. As shown in Figure 2-1,

![2-1](/zh/3.0/released/web-2-1.png)

(Figure 2-1)

Click "Web " in the " build Web " option to make the public project " Web.

`文件扩展名`: After ticking, use secure file extensions.

`热更新（DCC）`: reference [DCC Documentation](/released/native/layadcc-tool/).

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.

> Rules for texture formatting:
>
> 1. Web platforms and **Remote packages for various mini game platforms**, which will be accompanied by public PC/Android/iOS formats;
>
> 2. The micro-credit platform will be in both public Android/iOS formats;
>
> 3. Other mini game platforms are in public Android format only.
>
> 4. The special rules follow the two options described in the figure above.

After public, click on View Tasks to see jobs that are already public. As figure 2-2 shows,

<img src="/zh/3.0/released/web-2-2.png" alt="2-2" style="zoom:80%;" />

(Figures 2-2)

`Open Folder`: Opens the file directory of the item public in the resource file manager.

`View Log`: View project public log.

`再次构建`: Rebuild the build web project.

`Run`: Runs the Web project after public locally.

`View QR Code`: Generates a two-dimensional code to connect a mobile phone to the same local area network and scan the public Web project.

`删除记录`: Delete the public record but not the public item.



<span id="22-发布后的目录"></span>

<span id="22-directory-after-release"></span>


### 2.2 Post-public directory

The directory structure after publishing is shown in Figure 2-3,

![2-3](/zh/3.0/released/web-2-3.png)

(Figures 2-3)

**js directory and libs directory**：

Project code and engine libraries.

**Resources Directory with Scene.ls**：

Resource file directory and scenario file.

**fileconfig.json**：

The document includes some configuration information for the Web projects.



<span id="三本地运行发布后的web项目"></span>

## iii. Locally run Web projects after public

1. The Web project after running public, can run post-publicsh Web projects by clicking directly on the running buttons in figure 2-2 after public.

2. If the public record is inadvertently deleted, the file directory of the item is opened. Under the public directory, a local server runs the Web project using Node.js ' Anywhere. As shown in figure 2-4, open the command line d in the Web folder, enter `anywhere `, and then click on the keyboard to return a local server.

<img src="/zh/3.0/released/web-2-4.webp" alt="2-4" style="zoom:80%;" />

(Animation 2-4)













