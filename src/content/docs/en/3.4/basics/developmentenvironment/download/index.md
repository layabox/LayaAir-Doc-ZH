---
title: "Set up a development environment"
description: "Download installation LayaAir IDE and prepare for base tool environments Node.js, TypeScript, browser and VS Code"
lastUpdated: 2026-07-31
slug: "basics/developmentenvironment/download"
---

Before getting familiar with the development environment, developers are asked to prepare the relevant tool environment~



<span id="一下载并安装-layaair-ide"></span>

<span id="1-download-and-install-layaair-ide"></span>


## i. Download and install LayaAir IDE

IDE Inner integrated engines, download directly IDE , do not need to download the engine library alone.

Download address: https://layaair.com/download/index.html

After opening the download page (please switch the web to Chinese interface), select the required version in the left side version list (generally select the latest official version) and then click on the **Download Now** button on the page to download the installation package, as shown in figure 1-1 (places indicated in the red box).

![Figure 1-1](/zh/3.4/basics/developmentenvironment-download-1-1.png)

(Figure 1-1)

When the download is completed, the installation will be completed by the system alert.



<span id="二搭建-ts-开发环境"></span>

<span id="2-build-ts-development-environment"></span>


## II. Establishment TS Development Environment

LayaAir 3.x uses TypeScript for development and therefore needs to be prepared for Node.js and TypeScript comple environment.

<span id="21-下载并安装-nodejs"></span>

### 2.1 Download and install Node.js

<span id="211-检查是否已安装-nodejs-环境"></span>

<span id="211-check-whether-the-nodejs-environment-has-been-installed"></span>


#### 2.1.1 Check for installation Node.js Environment

Use TypeScript development needs Node.js environment. If it is not certain that the machine is installed, the command line tool (Windows can use `cmd` or PowerShell) can be opened and entered:

```
npm -h
```

Presses the command statement, version number and installation path for npm to indicate that it has been installed, as shown in figure 2-1 (similar information is sufficient). If you do not affect the use, you can skip the download and install Node.js steps.

It can also be examined in a more concise way:

```
node -v
npm -v
```

The environment is also available if normal output version numbers are available.

![Figure 2-1](/zh/3.4/basics/developmentenvironment-download-2-1.png)

(Figure 2-1)

<span id="212-nodejs-官网下载并安装"></span>

<span id="212-download-and-install-nodejs-official-website"></span>


#### 2.1.2 Node.js Official web download and installation

If not already installed, please go to Node.js Official Web download, **Recommended selection LTS (long-term support) version**.

https://nodejs.org/zh-cn/download

On the official web page, you can switch the installation by pulling the item and confirm the version as **LTS**. For most Windows downloaders, it is recommended to use directly the installation package entry below the page: after confirming that the system is **Windows** and the structure is **x64**, click **Windows Installer (.msi)**, as shown in figure 2-2 (the location indicated in the red box).

![Figure 2-2](/zh/3.4/basics/developmentenvironment-download-2-2.png)

(figure 2-2)

Figure 2-2 is a reference only. Version numbers will be updated with the network. Please select a version with the **LTS** tag at all times; non-x64 computers can be switched in the frame before downloading it.

After the download is completed, run the installation package and follow the wizard to complete the installation step by step. When the installation is complete, click **Finish** to exit, as shown in diagram 2-3.

![Figure 2-3](/zh/3.0/basics/developmentenvironment-download-1-3.png)

(figures 2-3)

Once the installation is complete, it is recommended that a new command line window be reopened and that the installation be implemented in the manner of 2.1.1 `npm -h` (or `node -v` / `npm -v`) to confirm its success.

<span id="22-安装-tsc"></span>

<span id="22-install-tsc"></span>


### 2.2 Installation TSC

Node.js Npm installation is available when the environment is ready TypeScript Compile (tsc).

<span id="221-命令行安装-typescript"></span>

#### 2.2.1 Command line installation TypeScript

Enter the following commands in the command line and return to the vehicle, as shown in figure 2-4.

```
npm install -g typescript
```

![Figure 2-4](/zh/3.4/basics/developmentenvironment-download-2-4.png)

(Figures 2-4)

Once installed successfully, a hint similar to `added 1 package in Xs` is usually seen.

If a diagram 2-5 of this JSON parsing/ cache-related error occurs while installed, most of it is caused by an anomaly in the npm cache (no direct skipping this subsection).

![Figure 2-5](/zh/3.4/basics/developmentenvironment-download-2-5.png)

(figures 2-5)

The cache can be cleared before the installation order can be re-executed:

```
npm cache clean --force
```

:::tip[Tips]

In a domestic network environment, npm official sources are sometimes slow or unstable. `npm cache clean --force` Cleaning the cache and replacing it with a domestic mirror, for example:

```
npm install -g typescript --registry=https://registry.npmmirror.com
```

You can also switch the Npm default source to a mirror before installing:

```
npm config set registry https://registry.npmmirror.com
npm install -g typescript
```

:::

The effect of using the mirror to install successfully is shown in figure 2-6 (a reminder of the same kind `added … package` appears).

![Figure 2-6](/zh/3.4/basics/developmentenvironment-download-2-6.png)

(Figures 2-6)

Once installed, this machine will be ready for use TypeScript Compiler(tsc) will TypeScript Compile is JavaScript, For LayaAir IDE Use with the project build process.

<span id="222-检查-typescript-编译环境版本"></span>

<span id="222-check-typescript-compilation-environment-version"></span>


#### 2.2.2 Inspection TypeScript copy environment version

Enter the following command in the command line to view the current TypeScript version of the compile, as shown in figure 2-7.

```
tsc -v
```

![Figure 2-7](/zh/3.4/basics/developmentenvironment-download-2-7.png)

(Figures 2-7)

If you can normally display the version number, specify TypeScript Compiler(tsc) successfully installed.



<span id="三安装浏览器"></span>

## 3. Install browser

Recommended for Chromium kernelbrowser as LayaAir , such as Windows' own Edge, or Google Chrome.

Chrome web download address:

https://www.google.cn/intl/zh-CN/chrome/



<span id="四下载安装-vs-code"></span>

<span id="4-download-and-install-vscode"></span>


## iv. Download installation VS Code

VS Code is an extensive encoder, and so is it. LayaAir Engine recommended encoding tool.

VS Code Web download address:

https://code.visualstudio.com/Download
