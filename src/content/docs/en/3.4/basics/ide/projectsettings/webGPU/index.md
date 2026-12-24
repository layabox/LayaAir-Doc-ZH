---
title: "WebGPU Enable Configuration"
description: "WebGPU It's a new generation of Web graphics and computational standards designed to provide higher performance and lower cost for Web applications. GPU Access capability. Compared to traditional WebGL，WebGPU A little closer to modern raw graphics on the interface design API (e.g. Vulkan, Metal, DirectX (12) There is a clear advantage in rendering efficiency, resource management and concurrent computing capacity."
slug: "basics/ide/projectsettings/webgpu"
---

> Author: Charley

<span id="1启用说明"></span>

## 1. Enable instructions

`WebGPU ` A new generation of Web graphics and computational standards designed to provide Web applications **Higher performance, lower cost.** It's... `GPU` Access capability. Compared to traditional `WebGL`，`WebGPU` A little closer to modern raw graphics on the interface design `API` (if `Vulkan`、Metal、`DirectX` (12) There is a clear advantage in rendering efficiency, resource management and concurrent computing capacity.

Supported. `WebGPU ` , enable `WebGPU` After this, a significant upgrade of Web is applied to **3D Rendering, Complex Reprocessing and GPU Calculating Task** . As shown in Figure 1-1, the browser is enabled `WebGPU`  This is followed by the normal use of relevant rendering capabilities.

![](/zh/3.3/basics/ide-projectsettings-webgpu-1-1.png) 

(Figures 1-1)



<span id="2调试-webgpu-渲染效果"></span>

## 2. Debug WebGPU Rendering Effect

Note that **IDE The preview environment in the editor is not currently supported `WebGPU` **. If you want to verify the renderer of `WebGPU`, you must preview and test the project after the project public using external browser that supports `WebGPU`.

In the case of Chrome Brownser, the developer is enabled by experimental function switches `WebGPU`.

1. Enter `chrome://flags` and access it in the browser address bar;
2. Enter the search box at the top of the page `WebGPU`;
3. Set the option to **Enabled**;
4. Starts with the browser at the tip to make the configuration effective.

The operation interface is shown in figure 2-1.

![](/zh/3.3/basics/ide-projectsettings-webgpu-2-1.png)

(Figure 2-1)

It's not just a question of how to make a difference.**`WebGPU` Run only in Security Context**..that means it's going on. `WebGPU` Pages must pass when debug and run `HTTPS` Visit.

In actual development, developer often uses local `HTTPS` services for debugging. However, local `HTTPS` services often do not use trusted authoritative certificates, so a security warning page for **Your connection is not private.** may appear when local debugging visits are made in browser, as shown in figure 2-2.

![](/zh/3.3/basics/ide-projectsettings-webgpu-2-2.png)

(Figures 2-2) 

When the hint is encountered, you can click on the **Advanced** option on the page and expand the details, and select the **Continuing visits** corresponding link, as shown in figure 2-3, to enter the page for the `WebGPU` effects debugging.

![](/zh/3.3/basics/ide-projectsettings-webgpu-2-3.png) 

(Figures 2-3) 

It is important to stress that the warning relates only to the chain of trust of the certificate and does not affect the normal use of the function `WebGPU`. This is a common and acceptable operation during the local development and debugging phase.

In the formal deployment environment, it is recommended that trusted `HTTPS` certificates be configured to avoid security warnings and enhance user experience.