---
title: "LayaSteam Plugin Examples (Windows)"
description: "LayaNative 3.4.1 Provide access to Windows, Android, iOS Interplatform mechanism for Linux and HarmonyOS; this text is in Windows version LayaSteam For example, describe the Steamworks wrapping, plugins public and Overlay and ranking validation processes."
slug: "released/windows/steam"
---

<span id="一示例范围与插件平台"></span>

## I. THE SCOPE OF EXPLORATIONS AND THE PRESENTATION FOR A BUSINESS

From LayaAir 3.4.1 Start, LayaNative Provision [Cross-platform extension plugin mechanism](/released/native/extension/). Plugins through unified Extension API Registration JSVM Interface, the platform works to generate and load the original library in the corresponding form.

| Target platform | Common plugin form |
| --- | --- |
| Windows | `.dll` Dynamic library |
| Android | Press ABI Compile `.so` Dynamic Library |
| iOS | Static library or source code for Xcode project |
| Linux | `.so` Dynamic library |
| HarmonyOS | Press ABI Compile `.so` Dynamic Library |

:::note[Scope of the case]
LayaNative Extension is not specific to Windows. Only Windows versions are delivered and authenticated. `LayaSteam`, and therefore use Steamworks SDK Win64 library, Windows DLL and the desktop Steam client. Other platforms need to be replaced with the steamworks database, configuration, and wrapping.
:::

This example keeps only Steam initialization, user information, Overlay, Rich Preence and the high rankings:

- `steam_native.dll`: Achieved LayaNative Extension and exported `laya_extension_init`.
- `laya_steam.layaext.json`: Declares the extension name, version API and Windows library path.
- `steam_api64.dll`: 64 places for the Steamworks SDK can be reissued to run the library.
- `globalThis.laya_steam`: TypeScript for extended objects.
- `SteamAPI_RunCallbacks()`: Every frame drives an asymmetric echoes like Overlay, high-lines, etc.

:::caution[Privacy and public configuration]
In this paper AppID account number and SteamID Both placeholders and non-sensitized content. API Key, public accounts, mailboxes and authentication information should not be written to items, logs or screenshots; local tests `steam_appid.txt` Do not submit or upload to Depot.
:::

<span id="二准备环境"></span>

## II. RESERVES FOR THE RELEVANT ENVIRONMENT

1. Read [LayaNative Extension plugin development](/released/native/extension/), understand the rules of the manifest, portal macro, platform library format and threads.
2. Yes. [Steamworks](https://partner.steamgames.com/) Create application and get your own AppID。
3. Downloads from Steamworks backstage [Steamworks SDK](https://partner.steamgames.com/doc/sdk). Complete SDK is subject to Steamworks permissions and does not submit to an example item.
4. Install C++ desktop development for Visual Studio and prepare for new Extension API It's... LayaNative 3.4.1 Windows SDK With the client.
5. Starts the desktop at the time of the test and logs in the account number with the application permission.

Example for this text only `Release|x64`; this is an example of the scope of realization, not LayaNative Platform limit for Extension.

<span id="三项目结构与发布约定"></span>

## III. PROJECT STRUCTURE AND PUBLISH AGREEMENT

TypeScript, C++ Source and Windows public templates are in the LayaPro project:

```text
LayaSteamProject/
├─ build-templates/windows/release/
│  ├─ config.ini
│  ├─ laya_steam.layaext.json
│  ├─ steam_native.dll
│  └─ steam_api64.dll
├─ native/LayaSteam/
│  ├─ LayaSteam.vcxproj
│  ├─ SteamBinding.cpp
│  ├─ SteamBridge.cpp
│  └─ SteamBridge.h
├─ src/plugins/layasteam/LayaSteam.ts
├─ src/Main.ts
└─ settings/BuildSettings.json
```

LayaPro When public Windows will take `build-templates/windows` Merge to public target, so `release/` Menifest and DLL Last with exe directory. New Extension API I don't need it. DLL Import as Laya asset, no longer used `assets/plugins`、DLL `.meta`、`release/extensions/` or `$DLL_PATHS`。

`config.ini` Must open extension loading:

```ini
[common]
GraphicsAPI=WebGL
LoadExtension=true

[Render]
VSync=true
```

Manifest using extension `.layaext.json`:

```json
{
  "extension": {
    "name": "laya_steam",
    "version": "1.0.0",
    "api_version": 1,
    "description": "LayaSteam Windows extension sample"
  },
  "libraries": {
    "windows.x86_64": "steam_native.dll"
  },
  "dependencies": []
}
```

Scanner while running, load the current platform library and hang the extended object to `globalThis[extension.name]` So this is the case. TypeScript Object Name `globalThis.laya_steam`。

<span id="四编写-windows-native-插件"></span>

## IV. Preparation of Windows Natalie Plugins

<span id="41-初始化-steam-并驱动回调"></span>

### 4.1 Initialization and drivebacks

```cpp
#include <steam/steam_api.h>

bool SteamBridge::restart(uint32_t appId) {
    return SteamAPI_RestartAppIfNecessary(appId);
}

bool SteamBridge::init() {
    SteamErrMsg message{};
    if (SteamAPI_InitEx(&message) != k_ESteamAPIInitResult_OK)
        return false;

    if (!SteamUser() || !SteamFriends() || !SteamUtils() || !SteamUserStats()) {
        SteamAPI_Shutdown();
        return false;
    }
    initialized_ = true;
    return true;
}

void SteamBridge::update() {
    if (initialized_) SteamAPI_RunCallbacks();
}

void SteamBridge::shutdown() {
    if (initialized_) SteamAPI_Shutdown();
    initialized_ = false;
}
```

Overlay, don't make a state that can only be called once. Every time you click, call Steam. API：

```cpp
bool SteamBridge::openOverlay(const std::string& dialog) {
    if (!initialized_ || !SteamUtils()->IsOverlayEnabled()) return false;
    SteamFriends()->ActivateGameOverlay(dialog.c_str());
    return true;
}
```

The ranking interface is an antagonistic.`FindOrCreateLeaderboard`, `UploadLeaderboardScore` and `DownloadLeaderboardEntries` return, receive the result through `CCallResult`; TypeScript calls per frame `update()` triggers the return.

<span id="42-注册-extension-入口"></span>

### 4.2 Registering Extension

Plugin Contains `<extension/LayaExtension.h>` Yes. `LAYA_EXT_EVENT_INIT` in which the function is registered to `iface->get_exports()`：

```cpp
#include <extension/LayaExtension.h>
#include <jsvm/JSVM.h>

struct Export {
    const char* name;
    jsvm_callback callback;
};

constexpr Export exports[] = {
    {"restartAppIfNecessary", restart},
    {"init", init},
    {"shutdown", shutdown},
    {"update", update},
    {"getStatus", status},
    {"isOverlayEnabled", overlayEnabled},
    {"getSteamId", steamId},
    {"getPersonaName", personaName},
    {"activateGameOverlay", openOverlay},
    {"setRichPresence", setPresence},
    {"findOrCreateLeaderboard", findLeaderboard},
    {"uploadLeaderboardScore", uploadScore},
    {"downloadLeaderboardEntries", downloadScores},
    {"getLeaderboardState", leaderboard},
};

int onEvent(LayaExtEventType event,
            const LayaExtensionInterface* iface, void*) {
    if (event == LAYA_EXT_EVENT_DEINIT) {
        SteamBridge::instance().shutdown();
        return 0;
    }
    if (event != LAYA_EXT_EVENT_INIT || !iface) return 0;

    jsvm_env env = iface->get_env();
    jsvm_value target = iface->get_exports();
    if (!env || !target) return -1;

    for (const auto& item : exports) {
        jsvm_value function;
        if (jsvm_create_function(env, item.name, JSVM_AUTO_LENGTH,
                item.callback, nullptr, &function) != jsvm_ok)
            return -1;
        if (jsvm_set_named_property(env, target, item.name, function) != jsvm_ok)
            return -1;
    }
    return 0;
}

int extensionInit(const LayaExtensionInterface*, LayaExtensionInitInfo* info) {
    if (!info) return -1;
    info->api_version = LAYA_EXTENSION_API_VERSION;
    info->name = "laya_steam";
    info->version = "1.0.0";
    info->on_event = onEvent;
    info->user_data = nullptr;
    return 0;
}

LAYA_EXTENSION_ENTRY(extensionInit)
LAYA_EXTENSION_ENTRY_NAMED(laya_steam, extensionInit)
```

Windows DLL Should at least export `laya_extension_init`. A famous macro will also export `laya_extension_init_laya_steam`. Do not export old compatible entrances `LayaExtInit`。

<span id="43-编译-windows-dll"></span>

### 4.3  compile  Windows DLL

The minimum engineering requirements are:

- Include directory:LayaNative SDK It's... `include`、Steamworks SDK It's... `public`。
- Library directory:LayaNative SDK It's... `lib`、Steamworks SDK It's... `redistributable_bin/win64`。
- Link libraries: `conch.lib`, `steam_api64.lib`.
- C++ Operating library: `/MT` with platform `x64`.

```powershell
$env:LAYANATIVE_SDK_ROOT = "D:\path\to\LayaNativeSDK\Runtime\x64\release"
$env:STEAMWORKS_SDK_ROOT = "D:\path\to\steamworks_sdk\sdk"

msbuild .\native\LayaSteam\LayaSteam.vcxproj `
  /p:Configuration=Release /p:Platform=x64
```

Example project directly exports the product of the compile to `build-templates/windows/release/`, and copy Steamworks to reissue the library. Do not submit `build/`、`.vs/`、`.obj`、`.lib`、`.exp`、`.pdb` or complete SDK。

<span id="五在-typescript-中调用"></span>

## V. CALLING IN TypeScript

<span id="51-唯一插件入口"></span>

### 5.1 Unique plug-in entrances

Business code does not directly concern path DLL read only global objects declared by manifest:

```typescript
export interface SteamNative {
    restartAppIfNecessary(appId: number): boolean;
    init(): boolean;
    shutdown(): void;
    update(): void;
    getStatus(): { initialized: boolean; appId: number; lastError: string };
    isOverlayEnabled(): boolean;
    getSteamId(): string;
    getPersonaName(): string;
    activateGameOverlay(dialog: string): boolean;
    setRichPresence(key: string, value: string): boolean;
    findOrCreateLeaderboard(name: string): boolean;
    uploadLeaderboardScore(score: number, keepBest?: boolean): boolean;
    downloadLeaderboardEntries(first: number, last: number): boolean;
    getLeaderboardState(): LeaderboardState;
}

export class LayaSteam {
    static load(): SteamNative {
        if (!Laya.LayaEnv.isConch)
            throw new Error("LayaSteam only runs in a LayaNative Windows build");

        const plugin = (globalThis as any).laya_steam as SteamNative | undefined;
        if (!plugin) throw new Error("laya_steam extension is not loaded");
        return plugin;
    }
}
```

The Web preview does not have a Native environment, you should display the hint information, and do not call plugins in the browser.

<span id="52-初始化与排行榜流程"></span>

### 5.2 Initialization and ranking process

Reservation of publicly available examples from repository `APP_ID = 0`...publish to replace with your own? AppID;only greater than `0` Call only when you want to. `restartAppIfNecessary()`：

```typescript
private static readonly APP_ID = 0;
private steam!: SteamNative;
private phase = "idle";

onStart(): void {
    if (!Laya.LayaEnv.isConch) return;

    this.steam = LayaSteam.load();
    if (Main.APP_ID > 0 && this.steam.restartAppIfNecessary(Main.APP_ID)) {
        (window as any).conch.exit();
        return;
    }
    if (!this.steam.init())
        throw new Error(this.steam.getStatus().lastError);

    this.steam.setRichPresence("status", "Playing LayaSteamProject");
    this.steam.findOrCreateLeaderboard("LayaNative_Sample_Score");
    this.phase = "finding";
    Laya.timer.frameLoop(1, this, this.onFrame);
}

private onFrame(): void {
    this.steam.update();
    const board = this.steam.getLeaderboardState();

    if (this.phase === "finding" && board.ready && !board.findPending) {
        this.steam.uploadLeaderboardScore(1000, true);
        this.phase = "uploading";
    } else if (this.phase === "uploading" && !board.uploadPending) {
        this.steam.downloadLeaderboardEntries(1, 10);
        this.phase = "downloading";
    } else if (this.phase === "downloading" && !board.downloadPending) {
        this.phase = "done";
    }
}

onDestroy(): void {
    Laya.timer.clearAll(this);
    this.steam?.shutdown();
}
```

<span id="53-重复打开-overlay"></span>

### 5.3 Repeat Open Overlay

Every click is called `activateGameOverlay("friends")`, no permanent one-time tags are set, and no event is removed after the first click:

```typescript
button.on(Laya.Event.MOUSE_DOWN, this, () => {
    if (!this.steam.activateGameOverlay("friends"))
        console.warn(this.steam.getStatus().lastError);
});
```

UI and logs should be actively sensitized to user information:

```typescript
function mask(value: string, head = 1, tail = 1): string {
    if (value.length <= head + tail) return "***";
    return `${value.slice(0, head)}***${value.slice(-tail)}`;
}
```

<span id="六使用-layapro-发布"></span>

## VI. USE LayaPro publish

Opens the item in LayaPro, public platform select Windows. This case is fixed WebGL. When public is completed, key files should be listed with exe:

```text
release/
├─ LayaSteamProject.exe
├─ config.ini
├─ laya_steam.layaext.json
├─ steam_native.dll
├─ steam_api64.dll
└─ ...
```

Confirms that `config.ini` still exists `LoadExtension=true`. Also confirms that the Windows client used is from LayaNative 3.4.1 or higher and contains a new ExtensionManager; compatible client only supporting old `LayaExtInit`/`Laya.importNative` cannot load this case.

When local direct startup, create the same directory as exe only contains AppID It's... `steam_appid.txt`. This file is only used for local development. Do not submit or upload to Steam Depot. When authenticating Overlay, point the start-up item to the public exe in Steamworks and start it through the desktop Steam client.

<span id="七验证结果"></span>

## VII. VALUATION RESULTS

After the example is started, the green squares continue to rotate and the status panel displays Steam initialization, Overlay and high-line status; the user information in the graph is dissensitized:

![LayaSteam Example Run Results](/zh/3.4/released/windows-steam-layasteam-running.png)

Click `OPEN STEAM FRIENDS` to open Steam Overlay. Click the same button again after " Back to Game", and Overlay can still reopen:

![Steam Overlay has been LayaSteam Open](/zh/3.4/released/windows-steam-layasteam-overlay.png)

Complete certification includes at least:

1. DLL Export `laya_extension_init`, public directory exists in manifest and `LoadExtension=true`.
2. `init()` Successful, UI and logs do not disclose full account names, SteamID or private test configurations.
3. `Overlay: ready` Good friend Overlay can open, return, open again.
4. To complete the search, upload, download and add points after clicking on the upload button.
5. Execute on exit scenario `shutdown()` The program didn't crash.

<span id="八常见问题"></span>

## VIII. CURRENT ISSUES

| Phenomenon | Check |
| --- | --- |
| `laya_steam extension is not loaded` | Check whether `LoadExtension=true`, manyest and DLL are in the exe directory and confirm client support for 3.4.1 new Extension API. |
| DLL No loads. | Use `dumpbin /exports steam_native.dll` to confirm existence `laya_extension_init` and check if `steam_api64.dll` is the same directory. |
| `SteamAPI_InitEx failed` | Confirm desktop Steam is running, account has application permission, AppID is correct, and check `steam_api64.dll`. |
| AppID Inconsistent | The parameters of `restartAppIfNecessary()`, `steam_appid.txt` and the Steam start-up application must be consistent. |
| `Overlay: waiting` | Starts with the Steam client, and both the user and the game's Steam Overlay settings are already active. Overlay may be delayed for seconds. |
| It's open for the first time. It's not open until it's back. | Call every time you click `ActivateGameOverlay`, do not use a one-time state and execute each frame `SteamAPI_RunCallbacks()`. |
| Standing list always | Check whether every frame is called `update()` and confirm `CCallResult` life cycle coverage of the request. |
| Windows Runtime Rendering Context Error | Checks if the public configuration matches the client version; this example is used `windows.renderMode: "webgl"`. |
