---
title: "How to use an external code editor"
description: "LayaAir 2.x tutorial on How to use an external code editor."
slug: "layaair-ts/ide/code-mode/codetools"
---

> Date ：2019-11-15
>

2.4.0 The built-in VSCode was removed from LayaAirIDE and no longer built. However, it was found that some developers did not understand VSCode, and were more confused about how to connect to it. Therefore, for the user's experience, we came up with a guide.

## 1. Why would LayaAirIDE strip VSCode

All LayaAirIDE before 2.4.0 are built-in VSCode code editors, and the reason we have built it into LayaAirIDE is based on the idea of an integrated development environment, which combines to make the workflow switch smoother and not loosely managed. This model is well received by many developers.

Then, because LayaAirIDE was modified and packaged into an exe tool based on the bottom of the open source coding tool VSCode, there were also problems that were beyond control because of VSCode's own limitations. For example:

#### AS3 encoding pain:

The LayaAir engine supports AS3 language codes, which is unique to our engines, yet VSode itself does not support AS3 language development, although we have found an AS3 code plugin based on VScode and contacted external plugin authors to customize some of the fee-paying features. However, the final development experience is still very far from Flash Builder and FlashDevelop, and there are even some strange questions.

#### #F5 debugging related:

Based on IDE's own F5 debugging needs source map (Source Map), the pre-LayaAirIDE2.2 version was built-in Source Map, which will lead to an increasing number of Source Maps as the project increases. However, there are also a large number of developers who use chrome only to debugger and wish to reduce the size of the project. So LayaAirIDE2.2 defaulted to remove Source Map from the inside and gave a technical documentation in the official document on how to open SourceMap. The motivation for this is to allow the option of debuging or not to open the IDE to the developers, and to find a random BUC "comming panel at debugging with the running window" that is a VScode problem that we cannot solve. In short, for a variety of reasons, the LayaAirIDE2.2 version begins to remove the default Source Map internal opening, provides the opening of the document and allows the developers to freely decide whether to open it. However, some developers continue to spit and hope that we will come back by default.

#### #VScodeBUG related to upgrades:

As a result of some modifications to the VSCode version of the LayaAirIDE integration and the relatively high coupling of many of the interface functions in the IDE, the costs and energy of upgrading the VSCode version were greater, the built-in VSCode version was slowly upgraded, for example, by some warning errors in the TS experimental version, which caused the VScode Boug to be unfriendly because the speed of the upgrade did not keep pace with the official version of VSCode.

#### The benefits of stripping VSCode

 From the developer's point of view, using an official version of VScode, it can be upgraded instantaneously or freely selected, as well as install plugins. Many experienced developers are using an independent version of VScode.

The VSCode coded tool is not developed by the engine for the engine side and is more difficult to maintain when problems arise, which reduces maintenance pressure and focuses more on engines and visualizing UI and scene editor.



## #2. How LayaAirIDE configures VSCode connections

### #2.1 Download VSCode

At the start of the LayaAirIDE 2.4 project, if it is a TS or JS language, use the official VSCode encoded tool. If not, please download the following address from the former VSCode official website: [https://code.visualstudio.com/Download](https://code.visualstudio.com/Download) 

![Figure](/zh/2.x/layaair-ts/ide-code-mode-codetools-1-582d7d71.png) 

### #2.2 Configure IDE association

Normally, the installation of VScode, Windows version of LayaAirIDE can automatically be linked. However, there are cases where it cannot be automatically linked. MAC version, which is currently not automatically linked because of the packaging mechanism.

So, when something doesn't automatically connect, click on the editing mode button in LayaAirIDE and pop it out.`Tool Path Configuration`page.

![Figure](/zh/2.x/layaair-ts/ide-code-mode-vscode-2-0e2937df.png) 

Note that there is currently a BUG in version 2.4.0beta that may not be able to select an executable from VSCode. The developers can open the installation directory of VSCode without closing this interface, find the executable file from VSCode, drag into the column where the code editor installs the path, and then click on the saving, i.e. completes the configuration of the VSCode tool.

Then click on the editorial mode button on the left side of LayaAirIDE to reboot the VSCode tool. There is a difference between the windows version and the MAC version because of the LayaAirIDE problem. When the project is opened in LayaAirIDE, the windows dot edit mode automatically opens the project. The MAC version merely lifts VSCode and does not open the current project in LayaAirIDE. This is because the current LayaAirIDE bottom packing program is limited and in the future we have plans to change the bottom packing program to optimize the workflow of the tool.

### 2.3 Modify IDE association

If there are developers who accidentally select the wrong directory, then click on the editing mode button on the left side of LayaAirIDE. If you want to change it, you can open it in the design mode. `Menu` -> `File` -> `Tool Path Configuration`, you can drag the correct executable file back to the corresponding configuration field. The operational guidance is shown in the figure below.

![Figure](/zh/2.x/layaair-ts/ide-code-mode-vscode-3-96c945ec.png) 



## #3 How to manage projects and debugging

For creating projects, managing projects, and publishing projects (distributions on different platforms), there is still a need to do so in LayaAirIDE, which is not different from the previous version. Only the encoded tool is decoupled.

### 3.1 LayaAirIDE compiled, run, debug

For project compilation, operation, debugging, we suggest that each time we encode it in the VScode tool, we transfer it to the LayaAirIDE tool, using the old process of LayaAirIDE for compilation, operation and debugging.

![Figure](/zh/2.x/layaair-ts/ide-code-mode-codetools-5-b9dfdb12.png) 

### 3.2 Compile, run, debug in VSCode

Of course, VSCode can also be compiled, run, debuggered. But some configurations are needed. If you feel trouble, you can use the lataairIDE. If you want to use the break-checking features in VSCode, you can continue to look.

#### #3.2.1 Installation of Debugger for Chloe

The newly installed VScode is not directly debugable, and for Project H5 a search is required to install the Debugger for Chrome plugin and install it. The figure below shows.

![Figure](/zh/2.x/layaair-ts/ide-code-mode-codetools-6-98f9546a.png) 

Once installed, VSCode breakpoint debugging can be done via F5.

#### 3.2.2 On compilation projects

For the compilation project, we suggest that the fast-track F8 be completed in LayaAirIDE.

If you have to compile it in VScode, you must use LayaAirIDE before you launch the project. If you are an experienced senior, you can use Layaair2-cmd command line for distribution, or you can make a flow of packaging.

> Note: In the LayaAir 2.4.0 version, lalaiair2-cmd does not support the Ts experimental version for the time being, and is expected to do so when LayaAir 2.5.0 is released.

Except for the attention to compile, how to use VScode, this article will not be open, because we recommend LayaAirIDE, not LayaAirIDE, the developers, can study VScode on their own.
