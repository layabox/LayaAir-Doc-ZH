---
title: "LayaNative Extension plugin development"
description: "LayaNative Development, configuration and debugging of a cross-platform extension plugin"
---

Starting with LayaAir 3.4.1, cross-platform extension plugin development is supported, replacing the former Windows-only extension mechanism.
LayaNative Extended plugins to encrypt native capacity JavaScript You can call the interfaces. Plugins can be used directly. JSVM API Register functions, classes and properties, also through LayaNative Provided `LayaExtensionInterface` Accesss the operating environment, logs and cross-line echo capabilities.

The extension plugin is suitable for the following scenarios:

- Access platform SDK, e.g., login, payment, advertising, sharing, statistics, etc.
- Access items customize C/C++ capabilities, such as encryption, compression, algorithmic databases, equipment capability encapsulation, etc.
- Finish the time-consuming task on the raw thread and send the results back to the JS thread.
- The original module that will need to be reused for the encapsulation, avoiding directly addressing platform differences in the business script.

The plugins for different platforms vary. Windows, Android, Linux, HarmonyOS platforms are dynamic repositories, iOS platforms are system-limited and usually accessed either in static libraries or directly built into projects.

<span id="一通用开发流程"></span>

## I. Universal development process

<span id="11-开启扩展加载"></span>

### 1.1 Opening extension load

Extension plugins are not automatically loaded by default. Before developing or debugging extension plugins, the configuration file for the corresponding platform in the public project needs to be opened:

```text
Windows: windows/resource/config.ini
Android: android_studio/app/src/main/assets/config.ini
iOS:     ios/resource/config.ini
Linux:   linux/resource/config.ini
鸿蒙:    ohos/entry/src/main/resources/rawfile/config.ini
```

Yes. `[common]` Found in Configuration `LoadExtension`, replace default shutdown with startup:

```ini
LoadExtension=true #comment true|false
```

If the configuration remains `LoadExtension=false #comment true|false`, the `.layaext.json` description file will not be loaded at the time of operation, nor will the plugin library corresponding to the platform be loaded. On the side of JS, the global object from the plugin cannot be accessed.

<span id="12-插件入口"></span>

### 1.2 Plugin portal

The plugin example entry file locations in the platform public project are as follows:

```text
Windows: windows/extension/main.cpp
Android: android_studio/extension/src/main/cpp/main.cpp
iOS:     ios/extension/main.cpp
Linux:   linux/extension/main.cpp
鸿蒙:    ohos/entry/src/main/cpp/extension/main.cpp
```

Plugins need to contain `extension/LayaExtension.h` and export the extension portal. When you run, you load the plugin, you call the portal function, and the plugin fills in the name, version and life cycle echoes in the portal function.

```cpp
#include <extension/LayaExtension.h>

static int on_event(LayaExtEventType event,
                    const LayaExtensionInterface* iface,
                    void* user_data) {
    if (event == LAYA_EXT_EVENT_INIT) {
        jsvm_env env = iface->get_env();
        jsvm_value exports = iface->get_exports();
        // Register on exportJS callable function or class
    }
    return 0;
}

static int ext_init(const LayaExtensionInterface* engine,
                    LayaExtensionInitInfo* info) {
    info->api_version = LAYA_EXTENSION_API_VERSION;
    info->name = "my_extension";
    info->version = "1.0.0";
    info->on_event = on_event;
    info->user_data = nullptr;
    return 0;
}

LAYA_EXTENSION_ENTRY(ext_init)
LAYA_EXTENSION_ENTRY_NAMED(my_extension, ext_init)
```

`LAYA_EXTENSION_ENTRY` Export Universal Entry `laya_extension_init`。`LAYA_EXTENSION_ENTRY_NAMED` Export entry with plugin name, mainly for iOS A static link scenario is also recommended to be retained to facilitate the use of the same plugin code across the platform.

<span id="13-注册-js-函数"></span>

### 1.3 Registration JS

Retrieve `jsvm_env` and `exports` in `LAYA_EXT_EVENT_INIT`, and then register the original function on the `exports` object.

```cpp
static jsvm_value nativeAdd(jsvm_env env, jsvm_callback_info info) {
    size_t argc = 2;
    jsvm_value argv[2];
    jsvm_get_cb_info(env, info, &argc, argv, nullptr, nullptr);

    int32_t a = 0;
    int32_t b = 0;
    if (argc >= 2) {
        jsvm_get_value_int32(env, argv[0], &a);
        jsvm_get_value_int32(env, argv[1], &b);
    }

    jsvm_value result;
    jsvm_create_int32(env, a + b, &result);
    return result;
}

static void registerFunc(jsvm_env env,
                         jsvm_value exports,
                         const char* name,
                         jsvm_callback cb) {
    jsvm_value fn;
    jsvm_create_function(env, name, JSVM_AUTO_LENGTH, cb, nullptr, &fn);
    jsvm_set_named_property(env, exports, name, fn);
}

static int on_event(LayaExtEventType event,
                    const LayaExtensionInterface* iface,
                    void* user_data) {
    if (event == LAYA_EXT_EVENT_INIT) {
        jsvm_env env = iface->get_env();
        jsvm_value exports = iface->get_exports();
        registerFunc(env, exports, "nativeAdd", nativeAdd);
    }
    return 0;
}
```

<span id="14-插件描述文件"></span>

### 1.4 Plugin Description File

Plugins need to be accompanied by a description file `.layaext.json`, which can be found on the basis of the description file.

```json
{
    "extension": {
        "name": "my_extension",
        "version": "1.0.0",
        "api_version": 1,
        "description": "LayaNative extension sample"
    },
    "libraries": {
        "windows.x86_64": "my_extension.dll",
        "android.arm64-v8a": "libmy_extension.so",
        "linux.x86_64": "my_extension.so",
        "ohos.arm64-v8a": "libmy_extension.so"
    },
    "dependencies": []
}
```

`extension.name` You must fill in the plugin entry. `info->name` Consistency. iOS Static link, run by plugin name `laya_extension_init_<插件名>` The entrance, so the plugin name also needs to be reconciled. `LAYA_EXTENSION_ENTRY_NAMED` is the same name.

<span id="15-自动编译与复制"></span>

### 1.5 Autocompile with Copy

The platform public project has been compiled into an example plugin project. When you use the public project builder normally, you will automatically copy the plugin library and the `.layaext.json` description file to the loading position agreed upon when the platform operates, without the need for a manual copy product.

> N.B. The current extension plugin only supports the building of a built-up with the exported Native project.

Developer usually just needs to modify the corresponding platform `extension` Plugin source and description file under directory, and then recreate the build public project. Only add plugins, change the plugin library name, change ABI If you want to update the project configuration and the project structure, you need to update the project configuration and the project structure in a synchronized fashion. `.layaext.json` Medium `libraries` field.

<span id="16-在-layaair-ide-中使用"></span>

### 1.6 Used in LayaAir- IDE

Extended plugins belong to LayaNative running capacity, which is to be run through the Native preview or public project corresponding to the platform. The Web preview in IDE does not load the original plugin.

Yes. IDE In item criptt, you can describe the file by plugin `extension.name` Declarations the global object, and then directs the function from the plugin. For example, the plugin is called `my_extension`：

```ts
declare const my_extension: {
    nativeAdd(a: number, b: number): number;
    nativeStr(value: string): string;
};

console.log(my_extension.nativeAdd(10, 11));
console.log(my_extension.nativeStr("LayaNative"));
```

Before public or previewing a Native project, confirm that the corresponding platform `config.ini` is open `LoadExtension` and that the plugin source, plugin description and library file names are consistent with the configuration in the public project.

<span id="二windows-插件开发"></span>

## ii. Windows Plugin Development

Windows plugins are usually available as `.dll`. Extension systems are used `LayaExtension.h`, `LayaExtensionInterface` and `.layaext.json` to share most of the plugin codes with Android, iOS, HarmonyOS, Linux.

<span id="21-工程位置"></span>

### 2.1 Project location

You can refer to the list of examples in the public project:

```text
windows/extension/
  extension.vcxproj
  main.cpp
  my_extension.layaext.json
```

<span id="22-编译-dll"></span>

### 2.2  compile  DLL

Open`LayaBox.slnx` or public project using Visual Studio, select `x64` to build. The Windows public project already uses `extension/extension.vcxproj` as a builder, which automatically generates `my_extension.dll` and reproduces DLL and description files to the position that can be loaded when running.

Example of a description document:

```json
{
    "extension": {
        "name": "my_extension",
        "version": "1.0.0",
        "api_version": 1,
        "description": "LayaNative Windows extension sample"
    },
    "libraries": {
        "windows.x86_64": "my_extension.dll"
    },
    "dependencies": []
}
```

<span id="三android-插件开发"></span>

## III. Android plugin development

The Android plugin is normally a compile of `.so` and is packed with Android Studio.

<span id="31-工程位置"></span>

### 3.1 Project location

You can refer to the list of examples in the public project:

```text
android_studio/extension/
  build.gradle
  src/main/AndroidManifest.xml
  src/main/cpp/CMakeLists.txt
  src/main/cpp/main.cpp
```

Plugins CMake Engineering Council `my_extension` Dynamic library, with links corresponding ABI It's... `libconch.so`。

Guaranteed plugins are required for actual projects ABI Application ABI Consistency, for example `arm64-v8a`. If more than one use ABI♪ Every single one ♪ ABI Both output and output `libmy_extension.so`。

<span id="32-描述文件与打包"></span>

### 3.2 Description and packing

The Android profile can be placed in the application attachments, for example:

```text
android_studio/app/src/main/assets/my_extension.layaext.json
```

Profile configuration of Android library:

```json
{
    "extension": {
        "name": "my_extension",
        "version": "1.0.0",
        "api_version": 1,
        "description": "LayaNative Android extension sample"
    },
    "libraries": {
        "android.arm64-v8a": "libmy_extension.so",
        "android.armeabi-v7a": "libmy_extension.so",
        "android.x86": "libmy_extension.so",
        "android.x86_64": "libmy_extension.so"
    },
    "dependencies": []
}
```

When the Compile Android project is performed, the`app` project will automatically rely on and compile `:extension` module, generating `libmy_extension.so` corresponding to ABI and packing with APK or AAB.

<span id="四ios-插件开发"></span>

## IV. Plugin development iOS

iOS There are limits to loading dynamic libraries when running, and plugins are usually incorporated into the Xcode project in static libraries or source codes. Plugin codes are still recommended for generic entrances of `LayaExtension.h`, but name entrances must be retained.

<span id="41-工程位置"></span>

### 4.1 Project location

You can refer to the list of examples in the public project:

```text
ios/extension/
  main.cpp
  my_extension.layaext.json
```

Plugin source and other C/C++/Objective-C++ files are added to the Xcode project or build script. The public project buildiOS will automatically participate in the interface and eventually integrate the plugin entry into the application; developer does not need to manually copy the plugin product into the application package.

<span id="42-入口要求"></span>

### 4.2 Entry requirements

iOS Static link scene requires a name portal:

```cpp
LAYA_EXTENSION_ENTRY(ext_init)
LAYA_EXTENSION_ENTRY_NAMED(my_extension, ext_init)
```

`my_extension` Must and describe it in the file `extension.name` Unanimously. Build needs to prevent entrance symbols from being cropped by a link.`LAYA_EXTENSION_ENTRY_NAMED` Contained `used` Mark, the actual works also confirm that the static library is linked to the final application.

<span id="43-描述文件"></span>

### 4.3 Description of documents

iOS The description file is located in:

```text
ios/extension/my_extension.layaext.json
```

Profile Configuration iOS Static library:

```json
{
    "extension": {
        "name": "my_extension",
        "version": "1.0.0",
        "api_version": 1,
        "description": "LayaNative iOS extension sample"
    },
    "libraries": {
        "ios.arm64": "libmy_extension.a"
    },
    "dependencies": []
}
```

<span id="44-接入系统-sdk"></span>

### 4.4 Access to the system SDK

If plugins need to be called for Objective-C or Swift SDK, it is suggested that cross-platform C++ logic be placed in `main.cpp` and platform realization in `.mm` documents. For example:

```objc
// MySdkBridge.mm
NSString* MySdkGetDeviceName() {
    return [[UIDevice currentDevice] name];
}
```

Converts the result back to JS string in plugin C++.

<span id="五鸿蒙插件开发"></span>

## V. HarmonyOS plugin development

HarmonyOS plugins are normally compiles of `.so` and are integrated into the DevEco Studio project. C++ plugins are built together through NAPI projects and LayaNative run together.

<span id="51-工程位置"></span>

### 5.1 Project location

You can refer to the list of examples in the public project:

```text
ohos/entry/src/main/cpp/extension/
  CMakeLists.txt
  main.cpp
ohos/entry/src/main/resources/rawfile/
  my_extension.layaext.json
```

Synchronising folder `resources/rawfile`, and configure the corresponding HarmonyOS ABI Plugin for building HarmonyOS public project CMake Target will automatically `libmy_extension.so`, and then it's exported to the project. `third_party/conch/lib/${OHOS_ARCH}` Directory, packaged with application:

```json
{
    "extension": {
        "name": "my_extension",
        "version": "1.0.0",
        "api_version": 1,
        "description": "LayaNative OHOS extension sample"
    },
    "libraries": {
        "ohos.arm64-v8a": "libmy_extension.so",
        "ohos.x86_64": "libmy_extension.so"
    },
    "dependencies": []
}

```

<span id="六linux-插件开发"></span>

## VI. Linux Plugin Development

Linux plugin is usually a compile of `.so` and is run with public when Linux runs.

<span id="61-工程位置"></span>

### 6.1 Project location

You can refer to the list of examples in the public project:

```text
linux/extension/
  CMakeLists.txt
  main.cpp
linux/resource/
  my_extension.layaext.json
```

When building Linux public works, plugin CMake targets are automatically generated `my_extension.so` and copied to the running directory through installation/package processes; the description file is placed in the `resource` directory. Examples of documents are:

```json
{
    "extension": {
        "name": "my_extension",
        "version": "1.0.0",
        "api_version": 1,
        "description": "LayaNative Linux extension sample"
    },
    "libraries": {
        "linux.x86_64": "my_extension.so"
    },
    "dependencies": []
}
```

<span id="七调试与注意事项"></span>

## VII. Debugging and attention

- The names in the plugin name, description file `extension.name`, iOS naming entry should be consistent.
- The library file name from the plugin is the same value as `libraries` in `.layaext.json`.
- Android, HarmonyOS need to confirm the ABI match; Windows, Linux need to confirm 64 bits running at the same time as the plugin.
- JSVM Object only JS Lines are used safely. Other threads need to pass `LayaExtensionInterface::post_to_js` Send Back JS Thread.
- The original object created in the plugin needs to be released using `jsvm_wrap` or other life-cycle management to avoid memory leakage.
- When accessing a third party SDK, priority is given to the difference in the interior of the plugin to maintain a uniform interface on the side of JS.
- If only simple Platform capabilities are required, priority may be given to `conch.postSyncMessage`, `conch.postAsyncMessage` and `HandleMessageUtils` for each platform; if a large number of functions, classes or C/C++ capabilities are required to be registered, an extension plugin may be used.
