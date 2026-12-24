---
title: "LayaNative Filesystem"
description: "This document description LayaNative Path rules, platform mapping and common usage of the Leananive://virtual file protocol in the filesystem FileSystemManager Interface."
slug: "released/native/filesystem"
---

This document description LayaNative File System `layanative://` Path rules, platform mapping and common usage of virtual file protocols FileSystemManager Interface.
> Version >= LayaAir 3.4.1
<span id="协议概览"></span>

## Overview of agreements

| Agreement | Use | Suggested scene |
| --- | --- | --- |
| `layanative://assets/` | Read General Resources for Package Public | Read files across platforms |
| `layanative://usr/` | Read files in user data directory | Read user files written during the run-time |

The path will be checked uniformly:

| Rules | illustrate |
| --- | --- |
| Path must be non-empty. | `layanative://usr/` No filename will fail. |
| Ban`..` | Do not skip protocol matching directory by relative path |
| Query parameters are ignored | After `?` and `#` do not participate in local path resolution |
| Normalize path separator | `\` will convert to `/` |

<span id="assets-协议"></span>

## Assets Protocol

`layanative://assets/` General resources used to read the installation package.

```js
var fs = conch.getFileSystemManager();
fs.readFile({
    filePath: "layanative://assets/cache/readme.txt",
    success: function (res) {
        console.log(res.data);
    },
    fail: function () {
        console.log("read assets failed");
    }
});
```

Platform maps (as opposed to LayaNative It's... `publish` Project platform under directory:

| Platform | `layanative://assets/layabox.png` |
| --- | --- |
| Android | `android_studio/app/src/main/assets/layabox.png` |
| iOS | `ios/resource/layabox.png` |
| HarmonyOS NEXT | `ohos/entry/src/main/resources/rawfile/layabox.png` |
| Windows | `windows/resource/layabox.png` |
| Linux | `linux/resource/layabox.png` |


<span id="usr-协议"></span>

## Usr Protocol

`layanative://usr/` Reads the files in the user data directory.

```js
var url = conch.env.USER_DATA_PATH + "/profile.json";
var fs = conch.getFileSystemManager();
fs.readFile({
    filePath: url,
    success: function (res) {
        console.log(res.data);
    },
    fail: function () {
        console.log("read usr failed");
    }
});
```

`conch.env.USER_DATA_PATH` Return to the root of the agreement:

```js
console.log(conch.env.USER_DATA_PATH); // layanative://usr
```

It's not a physical path. It needs to be written into a file. JS Side should be used `conch.getFileSystemManager()`, and pass on to `layanative://usr/...` Protocol path.

<span id="接口"></span>

## Interface

### JS: conch.env.USER_DATA_PATH

Returns the user data protocol root.

```js
var userFileUrl = conch.env.USER_DATA_PATH + "/save/data.json";
```

Returns fixed to:

```text
layanative://usr
```

<span id="分平台-getuserdatapath-接口"></span>

### Sub-platform getUserDataPath Interface

| Platform | Original interface | Return value | Typical uses |
| --- | --- | --- | --- |
| Android | `ConchJNI.getUserDataPath()` | Physical User Data Directory | Java Side Write User File |
| iOS | `[conchRuntime getUserDataPath]` | Physical User Data Directory | Subjective-C /Objective-C++ side to write to user files |
| HarmonyOS NEXT | `laya.ConchNAPI_getUserDataPath()` | Physical User Data Directory | ArkTS / side of JS get native user directory |
| Windows / Linux / C ABI | `getUserDataPath()` | Physical User Data Directory | Host application or C/C++ extension to get user directory |

### Android Java: ConchJNI.getUserDataPath()

Returns the physical user data directory on Android.

```java
String path = ConchJNI.getUserDataPath();
```

This path can be used for Java profile files. After writing, JS can be read through `layanative://usr/...`.

### iOS Objective-C: [conchRuntime getUserDataPath]

Returns the physical user data directory on iOS.

```objc
NSString *path = [[conchRuntime GetIOSConchRuntime] getUserDataPath];
```

This path can be used to profile files for the enterprise-C / enterprise-C++. After writing, JS can be read through `layanative://usr/...`.

### HarmonyOS NEXT ArkTS: laya.ConchNAPI_getUserDataPath()

returns the directory of physical user data on HarmonyOS NEXT.

```ts
const path: string = laya.ConchNAPI_getUserDataPath();
```

This path can be used for sideline files in ArkTS / JS. After writing, JS can be read through `layanative://usr/...`.

### C ABI: getUserDataPath()

Returns the physical user data directory, provides for host application or C/C++ extension side call.

```cpp
const char* path = getUserDataPath();
```

<span id="写入后读取示例"></span>

## Read example after writing

Android Java writes:

```java
String dir = ConchJNI.getUserDataPath();
File file = new File(dir, "profile.json");
// Writing file
```

JS Read:

```js
var fs = conch.getFileSystemManager();
fs.readFile({
    filePath: conch.env.USER_DATA_PATH + "/profile.json",
    success: function (res) {
        console.log(res.data);
    },
    fail: function () {
        console.log("read profile failed");
    }
});
```

<span id="常见错误"></span>

## Common Errors

| Problem | Reason | Processing |
| --- | --- | --- |
| JS Write user files using physical paths | JS No more exposure. `conch.getUserDataPath()` | Use `conch.getFileSystemManager()` Write `layanative://usr/...` |
| `layanative://usr/../xxx` Reading failed | Security check ban `..` | Use relative path under user directory |
| `layanative://usr/file.txt` Reading failed | File does not exist or is not written to user data directory | Confirmed JS has been written to the same `layanative://usr/...` path through FileSystemManager or the original side has been written to the user data directory |

<span id="filesystemmanager-js-接口"></span>

## FileSystemManager JS Interface

LayaNative Externally `conch.getFileSystemManager()` WeChat Mini Game `FileSystemManager` Interface alignment:

```js
var fs = conch.getFileSystemManager();
```

<span id="路径规则"></span>

### Path Rule

| Path | illustrate |
| --- | --- |
| `layanative://usr/...` | User data directory, read-writeable, equal to protocol path `conch.env.USER_DATA_PATH` |
| `layanative://tmp/...` | Local temporary file range, readable, which does not allow direct writing via plain-writing interfaces; usually generated by downloading and other interfaces, then used as temporary source file `saveFile` |
| `layanative://assets/...` | Package Resource Directory, Read-only |

JS Level file system interfaces give priority to the above agreed path. JS Physical user data catalogues are no longer exposed; where physical catalogues are required, they should be used on the side of the corresponding platform `ConchJNI.getUserDataPath()`, `[conchRuntime getUserDataPath]`, `laya.ConchNAPI_getUserDataPath()` or C ABI `getUserDataPath()`.

An asynchronous interface will be delivered to the file I/O thread pool for execution and returned to JS thread when completed; the synchronous interface will directly block the JS thread and priority will be given to the asymmetric interface when reading and writing large files.

<span id="本地文件类型"></span>

### Local File Type

LayaNative Local file synonyms are aligned to the WeChat Mini Game filesystem:

| Type | Path | Read. | Write. | illustrate |
| --- | --- | --- | --- | --- |
| Local Temporary File | `layanative://tmp/...` | Yes. | None | Generated from specific interfaces such as downloads, used for temporary transition before preservation, with life cycle not guaranteed long-term effectiveness |
| Local user files | `layanative://usr/...` | Yes. | Yes. | Free to read and write and fit for business configuration, archiving, user-generated content |

The data to be saved over the long term shall be written on `layanative://usr/...`. `saveFile` The target path for preservation must be clearly passed on.

<span id="通用回调参数"></span>

### Generic echo parameters

The following generic echo fields are supported by an asynchronous interface `options`:

| Parameters | Type | Required | illustrate |
| --- | --- | --- | --- |
| `success` | `Function` | No | Call back successfully, parameter returns object to interface |
| `fail` | `Function` | No | Call failed echo, parameter contains `errMsg`, `errCode` |
| `complete` | `Function` | No | Call to end echo. Success and failure trigger. |

The synchronised interface fails to eject the anomaly, which contains the corresponding`errMsg` and `errCode`.

<span id="接口参数和返回值"></span>

### Interface Parameters and Return Values

<span id="读写文件"></span>

#### Reading and writing files

| Interface | Input Parameters | Return value |
| --- | --- | --- |
| `readFile(options)` | `filePath: string`; `encoding?: string`, default `arraybuffer`; `position?: number`; `length?: number`; generic return | no direct returns; in `success(res)` `res.data` is the file content |
| `readFileSync(filePath, encoding?, position?, length?)` | `filePath: string`; `encoding?: string`, default `arraybuffer`; `position?: number`; `length?: number` | file contents; returns when specifying text codes `string`, otherwise returns `ArrayBuffer` |
| `readFileSync(options)` | `filePath: string`；`encoding?: string`；`position?: number`；`length?: number` | Object, including `data` |
| `writeFile(options)` | `filePath: string`; `data: string \| ArrayBuffer \| TypedArray`; `encoding?: string`, default `utf8`; generic echo | No direct returns;`success(res)` returns to common result objects |
| `writeFileSync(filePath, data, encoding?)` | `filePath: string`; `data: string \| ArrayBuffer \| TypedArray`; `encoding?: string`, default `utf8` | No return value |
| `appendFile(options)` | `filePath: string`; `data: string \| ArrayBuffer \| TypedArray`; `encoding?: string`, default `utf8`; generic echo | No direct returns;`success(res)` returns to common result objects |
| `appendFileSync(filePath, data, encoding?)` | `filePath: string`; `data: string \| ArrayBuffer \| TypedArray`; `encoding?: string`, default `utf8` | No return value |

<span id="目录和文件管理"></span>

#### Contents and document management

| Interface | Input Parameters | Return value |
| --- | --- | --- |
| `access(options)` | `path: string`; generic echoes | No direct return; path entered when active `success` |
| `accessSync(path)` | `path: string` | No return value; dropping anomalies when the path does not exist |
| `mkdir(options)` | `dirPath: string`; `recursive?: boolean`, default `false`; generic echo | No direct returns;`success(res)` returns to common result objects |
| `mkdirSync(dirPath, recursive?)` | `dirPath: string`; `recursive?: boolean`, default `false` | No return value |
| `readdir(options)` | `dirPath: string`; generic echoes | No direct returns; in `success(res)` `res.files` is the file name array |
| `readdirSync(dirPath)` | `dirPath: string` | `string[]`, file names array under directory |
| `rmdir(options)` | `dirPath: string`; `recursive?: boolean`, default `false`; generic echo | No direct returns;`success(res)` returns to common result objects |
| `rmdirSync(dirPath, recursive?)` | `dirPath: string`; `recursive?: boolean`, default `false` | No return value |
| `unlink(options)` | `filePath: string`; generic echoes | No direct returns;`success(res)` returns to common result objects |
| `unlinkSync(filePath)` | `filePath: string` | No return value |
| `rename(options)` | `oldPath: string`; `newPath: string`; generic return | No direct returns;`success(res)` returns to common result objects |
| `renameSync(oldPath, newPath)` | `oldPath: string`；`newPath: string` | No return value |
| `copyFile(options)` | `srcPath: string`; `destPath: string`; generic return | No direct returns;`success(res)` returns to common result objects |
| `copyFileSync(srcPath, destPath)` | `srcPath: string`；`destPath: string` | No return value |
| `stat(options)` | `path: string`; `recursive?: boolean`, default `false`; generic echo | No direct return;`success(res)` returns file status. Return sub-item status when relativating directory |
| `statSync(path, recursive?)` | `path: string`; `recursive?: boolean`, default `false` | File Status Object. Returns sub-item status when you return to the directory |
| `truncate(options)` | `filePath: string`; `length?: number`, default `0`; generic echo | No direct returns;`success(res)` returns to common result objects |
| `truncateSync(options)` | `filePath: string`; `length?: number`, default `0` | No return value |

`stat` / `statSync` file status objects include `size`, `mode`, `lastAccessedTime`, `lastModifiedTime` and provide `isFile()`, `isDirectory()` methods.

<span id="保存文件"></span>

#### Save File

| Interface | Input Parameters | Return value |
| --- | --- | --- |
| `saveFile(options)` | `tempFilePath: string`; `filePath: string`; generic return | No direct return; in `success(res)` `res.savedFilePath` is the path after saving. `filePath` should be saved to `layanative://usr/...` |
| `saveFileSync(tempFilePath, filePath)` | `tempFilePath: string`；`filePath: string` | `string`, the saved path. `filePath` should be saved to `layanative://usr/...` |

<span id="压缩包和摘要"></span>

#### Compressor packages and summary

| Interface | Input Parameters | Return value |
| --- | --- | --- |
| `unzip(options)` | `zipFilePath: string`; `targetPath: string`; generic return | No direct return;`success(res)` returns to common result objects. `targetPath` should be used `layanative://usr/...` |
| `readZipEntry(options)` | `filePath: string`; `entries: "all" \| Array<{ path: string, encoding?: string, position?: number, length?: number }>`; `encoding?: string`, used when reading all entries; generic echoes | No direct returns; in `success(res)` `res.entries` is a map of the content of the zip entry |
| `getFileInfo(options)` | `filePath: string`; `digestAlgorithm?: "md5" \| "sha1"`; generic return | No direct returns;`success(res)` contains `size` and `digest` |

Supported text codes include `utf8`, `ascii`, `binary`, `latin1`, `ucs2`, `utf16le`, `base64`, `hex`. Uncirculated `encoding` returns `ArrayBuffer` when reading binary.

<span id="读写文件-1"></span>

### Reading and writing files

`writeFile` / `writeFileSync` for one-time writing to complete files:

```js
fs.writeFile({
    filePath: "layanative://usr/config.json",
    data: JSON.stringify({ volume: 0.8 }),
    encoding: "utf8",
    success: function () {
        console.log("write ok");
    },
    fail: function (res) {
        console.log(res.errMsg, res.errCode);
    }
});

fs.writeFileSync("layanative://usr/config.txt", "hello", "utf8");
```

`appendFile` / `appendFileSync` for additional content:

```js
fs.appendFileSync("layanative://usr/log.txt", "line\n", "utf8");
```

`readFile` / `readFileSync` for one-time reading of complete documents:

```js
fs.readFile({
    filePath: "layanative://usr/config.json",
    encoding: "utf8",
    success: function (res) {
        console.log(res.data);
    }
});

var data = fs.readFileSync("layanative://usr/config.txt", "utf8");
```

<span id="目录和文件管理-1"></span>

### Contents and document management

`access` / `accessSync` Determines whether the path exists:

```js
fs.accessSync("layanative://usr/config.txt");
```

`mkdir` / `mkdirSync` Create directory, `recursive` Created for `true` Recursive:

```js
fs.mkdirSync("layanative://usr/save/slot1", true);
```

`readdir` / `readdirSync` Reading directory:

```js
var files = fs.readdirSync("layanative://usr/save");
```

`rmdir` / `rmdirSync` Remove the directory,`recursive` Yes. `true` _Other Organiser

```js
fs.rmdirSync("layanative://usr/save/slot1", true);
```

`unlink` / `unlinkSync` Delete file:

```js
fs.unlinkSync("layanative://usr/old.txt");
```

`rename` / `renameSync` Move or rename files, directories:

```js
fs.renameSync("layanative://usr/a.txt", "layanative://usr/b.txt");
```

`copyFile` / `copyFileSync` Copy file:

```js
fs.copyFileSync("layanative://usr/b.txt", "layanative://usr/c.txt");
```

`stat` / `statSync` Get file or directory information:

```js
var stat = fs.statSync("layanative://usr/c.txt");
console.log(stat.size, stat.isFile(), stat.isDirectory());
```

`truncate` / `truncateSync` Cut files by path:

```js
fs.truncateSync({
    filePath: "layanative://usr/c.txt",
    length: 10
});
```

<span id="保存文件-1"></span>

### Save File

`saveFile` / `saveFileSync` Save temporary files as local user files and return the saved path. `filePath` Must be passed in, suitable for business long-term saving:

```js
var userSavedPath = fs.saveFileSync(
    "layanative://tmp/download.bin",
    "layanative://usr/download.bin"
);
```

<span id="压缩包接口"></span>

### Compress package interface

`unzip` Unplug Zip file to destination directory:

```js
fs.unzip({
    zipFilePath: "layanative://usr/archive.zip",
    targetPath: "layanative://usr/unzip",
    success: function () {
        console.log("unzip ok");
    }
});
```

`readZipEntry` Read specified entries in zp, or read all entries:

```js
fs.readZipEntry({
    filePath: "layanative://usr/archive.zip",
    entries: [
        { path: "config.json", encoding: "utf8" }
    ],
    success: function (res) {
        console.log(res.entries);
    }
});

fs.readZipEntry({
    filePath: "layanative://usr/archive.zip",
    entries: "all",
    success: function (res) {
        console.log(res.entries);
    }
});
```

<span id="文件摘要"></span>

### Summary of documents

`getFileInfo` Get file size and summary information:

```js
fs.getFileInfo({
    filePath: "layanative://usr/c.txt",
    digestAlgorithm: "md5",
    success: function (res) {
        console.log(res.size, res.digest);
    }
});
```
