---
title: "LayaAir Native Application Build Foundation"
slug: "released/native/build"
---

Starting with LayaAir 3.2, LayaAir Native supports automatic packaging for different operating-system platforms.

For the senior developer, if the traditional Development Environment is used more often to install the package, the builder is retained as the original package project.

<span id="一构建发布"></span>

## i. Build public

There are a lot of basic generic configurations for raw package public and built, and we have to focus on the generic profile of Natalie in this section.

First of all...`File` menu, open '`Build and Publish`"options, as shown in figure 1-1,

![](/zh/3.3/released/native-build-1-1.png)  

(Figures 1-1)

<span id="11-基础的通用配置"></span>

### 1.1 Basic generic configuration

| Name   | illustrate                                                         |
| ------ | ------------------------------------------------------------ |
| Apply ID | A package name is applied, which is normally not visible. The anti-domain name naming rule is generally used (which facilitates the identification and avoidance of conflicts with APPs already in the system). <br /> For example: com.layabox.runtime.demo The package name must be in the format of xxx.yyy.zzz, with at least two levels, xx.yyy. Otherwise packing will fail. |
|        |                                                              |
|        |                                                              |
|        |                                                              |
|        |                                                              |
|        |                                                              |
|        |                                                              |
|        |                                                              |
|        |                                                              |
|        |                                                              |



- Apply ID

The package name of the application, which is normally not visible. Generally, the reverse domain naming rule is adopted (conducive to distinguishing and avoiding conflicts with existing APPs in the system).

For example: com.layabox.runtime.demo

The package name must be in the format of xxx.yyy.zzz and have at least two levels, that is, xxx.yyy. Otherwise, the packaging will fail.  

- Build Version Number

The version of the Natalie Project.

- Packing of resources

Whether to package the resources exported for the current platform (the resource directory) into the native project. The packaged resources will be placed in a specific directory for subsequent generation of Apps for different platforms.

If you want to provide a standalone version, you must select to package resources, that is, check "Package Resources" and leave the "Resource Server URL" empty. Packaging the resources directly into the App package can avoid network download and speed up the resource loading speed.

> The disadvantage of packing resources is that they increase the size of the package.
>
> If you want to tick the " Packing Resources " online game, you have to play dcc on the server end, otherwise you lose the advantage of packing.

- Confusion of resources

If checked, when packaging resources, they will be randomly obfuscated. The main purpose is to avoid certain sensitive functions being scanned by the platform when listed.

- Resource Server URL

Just fill in the server address. Note to add index.js after the address.

For example: http://192.168.31.109:8000/index.js

- hot update （DCC）

After enabling DCC, resources can be packaged or not.

> Reference [DCC Documentation](/released/native/layadcc-tool/).

- Screen Orientation

> Reference [Horizontal and vertical screen settings](/released/native/screen-orientation/).

- Apply Icon

You can set the icon of the APP.

- Key Library

It is divided into debug version and release version, used to generate digital signatures for the application. The signature proves the author identity of the application and ensures that the application content has not been tampered with.

- Target architecture CPU

ARMv7: The 32-bit version of the ARM processor. Covers most old devices and some mid-to-low-end devices.

ARM64: Also known as AArch64 or ARMv8, it is the 64-bit version of the ARM processor. Covers most modern mid-to-high-end devices.

x86: 32-bit processor architecture based on Intel. Mainly used in some older Intel processor Android devices and is relatively less used in Android devices.

x86-64: Also known as x64 or AMD64, it is the 64-bit version of the Intel processor. Used in newer Intel processor Android devices and is less used in Android devices.

- Application Format

You can choose APK or AAB format.

- Min Sdk Version

Defines the application of the lowest version of Android that you can run, and the device below this version will not be able to install the application.

- Target Sdk Version

Declares the target of the design operation, and the Android version, which affects the behaviour of the higher version.

- Render Mode

There are two rendering modes: OpenGL and WebGL. Generally, OpenGL is selected by default.

- Export Android Studio Project

After ticking, the build public project will not automatically be packaged into apk or ipa packages, but rather a public package.

- Texture Options

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.



<span id="22-下载模块"></span>

### 2.2 Download module

When the parameters are set, if the first buildandandroid/iOS downloads the module, as shown in figure 2-2,

![2-2](/zh/3.2/released/native-build_tool-2-2.png)

(Figures 2-2)

The target platform selects iOS or Android, which is not directly included in LayaAirIDE because of the large library files required for the builder tool, and downloads the corresponding support module when the tool is first used.

> The documents are large and require patience when downloading.



<span id="三直接打包为apk"></span>

## 3. Direct Packaging as apk

> In the case of iOS, the ipa package is generated directly.

As shown in figure 3-1, if `导出Android Studio项目` is not ticked, the exported item will directly generate the apk package.

![3-1](/zh/3.2/released/native-build_tool-3-1.png)

(Figure 3-1)

Figure 3-1 is exported in a single-plane application, and the exported catalogue is simply installed directly on the mobile phone, as shown in figure 3-2. However, such a single-planet application cannot be updated in resource dynamics and the APP must be updated when resources change.

![3-2](/zh/3.2/released/native-build_tool-3-2.png)

(Figures 3-2)

In the case of a network package, you need to fill in `资源服务器URL`, which can be completed without a check`打包资源`. Public is then required to place the list of resources in the server, the address being the url that is filled in at the time of the publish so that the public application can load the resource from the server.

If you fill in `资源服务器URL` and check `打包资源`, then ultimately the public is a resource-bearing network package. The apk contains the resources, but it can update the resources through the DCC instead of a single application.



<span id="四发布为原生包"></span>

## IV. Public package

Building Android and iOS projects need to be based on Development Environment such as: Build iOS projects need to be ready for Mac and XCode, Android needs to be ready for Android studio.

If not, study the basics.

When you build a building public, if `导出Android Studio项目` is ticked, the final build a good App project can be used to open the corresponding development tool for secondary development and packing.

<span id="41-构建好的项目工程的使用"></span>

### 4.1 Use of the Built Project Engineering

- The Android project can be imported and developed using Android Studio software.
- iOS projects can be imported and developed using xcode software. When you open the XCode(ios) project, you need to select a real ios device to build.

**References:**

- [The use and configuration of Android Stuart](https://github.com/layabox/layaair-doc/tree/master/Chinese/LayaNative/AndroidStudio_ConfigurationAndApplication)

- [IOS Packup Public App Details](https://github.com/layabox/layaair-doc/tree/master/Chinese/LayaNative/packagingReleases_IOS)



<span id="42-手动切换单机版和网络版"></span>

### 4.2 Manually Switching between Standalone and Network Versions

After the build is completed, you can switch between the standalone and network versions by directly modifying the code in the project.

**Android Project**  

Open MainActivity.java in build item, search `mPlugin.game_plugin_set_option("localize","false");`  

The single version needs to be set as "true", like `mPlugin.game_plugin_set_option("localize","true");`  

If set to web version, change to: `mPlugin.game_plugin_set_option("localize","false");`

and set the correct address: `mPlugin.game_plugin_set_option("gameUrl", "http://你的地址/index.js");`

**Project iOS**

When the iOS project build is completed, the last function of the program file/scripts/index.js script under the project directory will be the implementation load Url, where the home address will be loaded, the address here will be changed to switch the single and web versions, and the address of the single version will be fixed at `http://stand.alone.version/index.js`.

For example, it began with an online version of:  

 `loadUrl(conch.presetUrl||"http://10.10.20.19:7788/index.js");`   

If you want to change it to a single machine, change here:  

 `loadUrl(conch.presetUrl||"http://stand.alone.version/runtime.json");`  

The opposite is also true.  

> Once the URL has been changed, the original package is disabled. At this point, you need to manually delete the contents under the cache directory and re-use the layadcc to generate the package. See [LayaDCCTools](/released/native/layadcc-tool/)。

<span id="43-资源"></span>

### 4.3 Resources

After building the project through the IDE,

- If a single machine version (package resources) is selected, all H5 resources (including: screent, pictures, html, sound, etc.) are packaged under this directory:

`android的目录`：release\android\android_project\app\src\main\assets\cache

`iOS的目录`：release\ios\ios_project\resource\cache



- In the case of online versions that do not package resources, the resource uses the resource directory (release\resource) from the public directory.



<span id="五其他注意问题"></span>

## 5. Other Attention Issues

After the Android Studio build is completed, the version number of the Android SDK needs to be modified according to your own environment. The file that needs to be modified is app/build.gradle.