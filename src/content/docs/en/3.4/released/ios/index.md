---
title: "iOS Build and Release"
description: "1. Installing the Build and Publishing Environment"
slug: "released/ios"
---

1. Installing the Build and Publishing Environment

Before building public iOS, we need to add iOS 's public environment module, as shown in Figure 1-1, click `File` Under Menu Bar `Add Modules` options,

<img src="/zh/3.3/released/ios-1-1.png" style="zoom:67%;" />  

(Figures 1-1)

If we don't add the release environment first, when clicking to build iOS, a prompt to install the module will also pop up, as shown in Figure 1-2.

<img src="/zh/3.3/released/ios-1-2.png" style="zoom:67%;" /> 

(Figures 1-2)

If a prompt pops up, click OK to automatically jump to the installation interface. Click Install, and the environment required for Android building will be automatically downloaded and installed.

Since the library files required by the building tool are relatively large, they are not directly included in LayaAirIDE. When using this tool for the first time, the corresponding support module will be downloaded first.

> The documents are large and require patience when downloading.

<span id="二构建发布"></span>

<span id="2-build-and-release"></span>


## 2. Build and Publish

Yes.`File` menu, open '`Build and Publish`, Select `iOS` Platform labels, as shown in figure 2-1,

<img src="/zh/3.3/released/ios-2-1.png" alt="2-1" style="zoom:80%;" />  

(Figure 2-1)

First, let's understand the functions of each common configuration.

<span id="21-应用id"></span>

### 2.1 Application ID

The package name of the application, which is normally not visible. Generally, the reverse domain naming rule is adopted (conducive to distinguishing and avoiding conflicts with existing APPs in the system).

For example: com.layabox.runtime.demo

The package name must be in the format of xxx.yyy.zzz and have at least two levels, that is, xxx.yyy. Otherwise, the packaging will fail.  

<span id="22-构建版本号"></span>

### 2.2 Build Version Number

The version of the Native project, defined by the developer for identification purposes.

<span id="23-打包资源"></span>

<span id="23-packaging-resources"></span>


### 2.3 Package Resources

Whether to package the resources exported for the current platform (the resource directory) into the native project. The packaged resources will be placed in a specific directory for subsequent generation of Apps for different platforms.

If you want to provide a standalone version, you must select to package resources, that is, check "Package Resources" and leave the "Resource Server URL" empty. Packaging the resources directly into the App package can avoid network download and speed up the resource loading speed.

> The disadvantage of packing resources is that they increase the size of the package.
>
> If you want to tick the " Packing Resources " online game, you have to play dcc on the server end, otherwise you lose the advantage of packing.

<span id="24-混淆资源"></span>

### 2.4 Obfuscate Resources

If checked, when packaging resources, they will be randomly obfuscated. The main purpose is to avoid certain sensitive functions being scanned by the platform when listed.

<span id="25-资源服务器url"></span>

### 2.5 Resource Server URL

Just fill in the server address. Note to add index.js after the address.

For example: http://192.168.31.109:8000/index.js

<span id="26-热更新dcc"></span>

### 2.6 Hot Update (DCC)

After enabling DCC, resources can be packaged or not.

> Reference [DCC Documentation](/released/native/layadcc-tool/).

<span id="27-屏幕方向"></span>

### 2.7 Screen Orientation

> Reference [Horizontal and vertical screen settings](/released/native/screen-orientation/).

<span id="28-图标"></span>

<span id="28-icon"></span>


### 2.8 Icons

Apply icons are visual signs of applications that users see on devices. To adapt to different devices and displays, you need to prepare multiple resolution icon files.

By specifying these icon files in Project Setings, you can ensure that they can be displayed with the best icons on all types of iOS devices.

<span id="29-签名"></span>

### 2.9 Signature

Signature is an important security measure to verify the origin and integrity of the application.

- Team ID: This is the only identifier for the Apple developer account to identify the developer. All applications must be signed with a valid developer ID before being uploaded to App Store. This ID is usually a 10-digit string consisting of letters and numbers.

- Automatic signature: Xcode can automatically process the signature process and, by enabling the automatic signature function, Xcode will automatically generate the corresponding certificate and configuration file to help simplify the public process.

<span id="210-分发类型"></span>

<span id="210-distribution-type"></span>


### 2.10 Type of distribution

The different distribution types help to better manage applications at all stages of development, testing and public production. When selecting the appropriate distribution types, the develpper should be weighed against the development stage of the application and the target user.

**App Store：**

- This distribution type is used to apply public to Apple App Store.

- Application requires an apple-review process that must be in line with App Store ' s guidelines and policies.

- In this mode, the application build needs to be signed and a public profile generated.

**Debugging：**

- This type of distribution is used for debugging during development.

- Debug build contains the data required for the symbolic information and debugging tool, which is usually not optimized to allow for easier identification and correction of problems.

- This model is not suitable for distribution to end-users, as it contains more development details.

**Enterprise：**

- Corporate distribution applies to intra-enterprise distribution applications, especially for the development of in-house tools or business applications, without the need to pass through App Store.

- An Apple firm developer account is needed to support this type of distribution.

- Applications can be installed through the enterprise ' s internal channels, such as using the MDM (mobile equipment management) system.

**Release Testing：**

- This type of distribution is generally used for tests before public.

- During the public testing phase, buildild will be optimized and contain less debugging information to move closer to the final production environment.

- This option may be used for pre-publicish versions to allow testers to test the preparation of public applications to ensure quality and performance.

<span id="211-渲染模式"></span>

### 2.11 Rendering Mode

There are two rendering modes: OpenGL and WebGL. Generally, OpenGL is selected by default.

<span id="212-导出项目"></span>

### 2.12 Export Project

After ticking, the build public project will not automatically be packaged to ipa packages, but rather to the original package XCode Project.

<span id="213-纹理选项"></span>

### 2.13 Texture Options

`压缩纹理`: The general option is to tick " Allows the use of compressed texture formats ", and if not, ignores all picture settings for compressed formats.

`Texture Source File`: You can not check " Always include the texture source file ", but even if the picture is in a compressed format, you can wrap the source file (png/jpg). The aim is to find a system that does not support the compressed format, the fallback to the source file.

<span id="三构建xcode工程"></span>

<span id="3-build-xcode-project"></span>


## III. Build XCode Project

The build iOS project needs to be ready for Mac and XCode, requiring a minimum version of 10.0.

<span id="31-构建好的项目工程的使用"></span>

<span id="31-use-of-the-built-project-engineering"></span>


### 3.1 Build good project use

When you build public, if you tick `Export Project`, you export a good XCode project that can be used to open the corresponding development tool for secondary development and packing.

The iOS project can be imported and developed using the xcode software. Opens the XCode(ios) project and requires the selection of a real ios device to build it.

The XCode project has a high threshold. If the beginner does not have the relevant knowledge, go to learn about the basic development of XCode.

It's a simple piece here.**References:**

[IOS Packup Public App Detailed Process](https://github.com/layabox/layaair-doc/tree/master/Chinese/LayaNative/packagingReleases_IOS)

<span id="32-手动切换单机版和网络版"></span>

<span id="32-manual-switching-between-standalone-and-network-versions"></span>


### 3.2 Manual switch single and web versions

After the build is completed, you can switch between the standalone and network versions by directly modifying the code in the project.

The last of the resources/scripts/index.js script variables in the project directory has a `appUrl` variable, the value of `loadApp(conch.presetUrl || appUrl)` at the end of the script loads this address as the home page, and changes the value of `appUrl` will allow the single and network version to be changed and the single version fixed at `http://stand.alone.version/index.js`.

For example, it began with an online version of:  

 `var appUrl = "http://10.10.20.19:7788/index.js";`   

If you want to change it to a single machine, change here:  

 `var appUrl = "http://stand.alone.version/index.js";`  

The opposite is also true.  

> Once the URL has been changed, the original package is disabled. At this point, you need to manually delete the contents under the cache directory and re-use the layadcc to generate the package. See [LayaDCCTools](/released/native/layadcc-tool/)。

<span id="33-资源"></span>

### 3.3 Resources

After building the project through the IDE,

- If the single machine version (package resources) is selected, all H5 resources (including: screent, pictures, html, sound, etc.) are packaged under this directory:

release\ios\ios_project\resource\cache

- In the case of online versions that do not package resources, the resource uses the resource directory (release\resource) from the public directory.
