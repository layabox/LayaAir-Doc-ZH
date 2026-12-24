---
title: "Preview Service"
description: "LayaAir IDE Internal HTTP / HTTPS Preview server for local preview and debugging of the project."
slug: "basics/ide/projectsettings/previewserver"
---

> Author: Charley

LayaAir IDE Internal HTTP / HTTPS Preview server for local preview and debugging of the project.

Through the preview service, developer can control access to the preview service, security strategies and multi-language testing behaviour with precision to fit different scenarios such as personal development, teamwork and multi-project parallels.

<span id="1-主机地址liveserverhost"></span>

## 1. Host address liveServerHost

`liveServerHost` Specifies the host address of the preview server.

**When the value is empty, IDE automatically takes the local IP address of the current device as a service address**, this is the most common and economical configuration.

In actual development, whether or not to specify the parameter is usually determined by the range of access to the preview service. If only debug in the currentbrowser, set it to `localhost` This avoids being accessed by other devices within the local area network and is more secure. When you need to access preview pages on a mobile phone, tablet or other computer, you should set them up as the current device in the local area network IP Address.

In a multi-net card environment (e.g., by connecting both wired and wireless networks), the explicit designation `liveServerHost` also avoids the automatic selection of non-accessible network interfaces by IDE, which leads to the problem of "services that are started but cannot be accessed".

**Type and default value**

- Type: String

- Default value: `""` (auto-local use IP)

  

<span id="2-http-端口liveserverport"></span>

## 2. HTTP Port (liveServerPort）

`liveServerPort` The port of access is used to specify the preview service HTTP. IDE listens to the port when the preview service is started and provides project resources to Brownser through the port.

The default port is `18090`, which in most cases does not need to be modified. However, when other programs already occupy the port, or when multiple LayaAir projects are required to be run simultaneously for comparative testing, different port numbers need to be configured for different items to avoid conflict.

When the port is modified, the preview address will be accessed in the following form:

```
http://[host]:[liveServerPort]
```

If the preview service has failed to start and the port is being occupied, it can normally be resolved by replacing the port or closing the port.

**Type and default value**

- Type: Numbers
- default value ：`18090`
- Value range: `80 – 65535`



<span id="3-https-端口liveserversecureport"></span>

## 3. HTTPS Port (liveServerSecurePort）

`liveServerSecurePort` A visiting port for the configuration of the HTTPS preview service. When the project involves a browser capability that must be used in the HTTPS environment (e.g. WebGPU, WebXR, etc.), it can be tested through the port.

Similar to the port HTTP, the configuration primarily affects access and does not alter the logical behaviour of the project itself. IDE Using a self-signed certificate, security warnings are normal when accessing the preview address of HTTPS in the browser and are used only for the development and testing phase.

HTTPS Preview address format is:

```
https://[host]:[liveServerSecurePort]
```

**Type and default value**

- Type: Numbers
- default value ：`18091`
- Value range: `80 – 65535`



<span id="4-保护源代码映射protectsourcemap"></span>

## 4. Protecting source map (protectSourcemap)

`protectSourcemap` To control access protection for Source Map files. Source Map describes the mapping relationship between the code after the code and the source code, which can significantly improve problem location efficiency during the debugging phase, but may also expose the source structure.

During the development phase, this option can be closed to view the source code directly through the browser developer tool and to debug the breakpoint; while in a test or external preview environment, it is usually recommended to maintain the default start state to prevent the `.map` file from being accessed directly.

Whether or not to open the option is essentially a trade-off between "debugging convenience" and "source security".

**Type and default value**

- Type: Boolean value
- default value ：`true`



<span id="5-测试语言testlanguage"></span>

## 5. Language tested testLanguage

`testLanguage` This configuration allows you to quickly switch the language of the preview without changing the code or resource allocation.

This parameter is particularly useful in verifying the display of multilingual text, the layout fit and the integrity of language resources. For example, the length of different language versions varies considerably and may have an impact on layouts UI. Problems can be detected early by switching to test languages.

The value is usually filled in standard language codes such as `zh-CN`, `en-US` etc.; if not set, the default language of the project is used.

**Type and default value**

- Type: String
- Disrupt value: None