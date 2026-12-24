---
title: "script compilation"
description: "Script communication configuration is used to control the code behaviour of the TypeScript compile and the public version of the code."
slug: "basics/ide/projectsettings/scriptcompiler"
---

> Author: Charley

Script configuration configuration is used for control **TypeScript compile behavior** and **Code treatment for public versions**.

The whole is divided into two parts:

- **Script communication options**: Activation of access, dependence, macro definition, etc. of the stage of compile
- **Release Options**: Effective only when public build is used to crop, clean and compress code

<span id="1脚本编译选项"></span>

## 1. Script communication options

<span id="11--宏定义defines"></span>

### 1.1 Macro Definition (defines)

The most common use is to distinguish debugging from formal code.

In the code, the direct use of these macro variables can be judged by conditions, such as:

```typescript
if (DEBUG) {
    // Debug Logic
}
```

**Configuration description**

- **Role**: Defines the phase variable that distinguishes debugging from public environments
- **Type**: array
- **Structure**: Each element contains the following fields:
  - `name` (name): variable name, default `"DEBUG"`
  - `debugValue` (debug value): value under debug mode, default `"true"`
  - `releaseValue` (publicsh value): value under public mode, default `"false"`

<span id="12-外部包external"></span>

### 1.2 External packages

External external module or SDK, these modules are available when compile and public **It's not gonna be packed into the final product.**, but remain as an external quote.

This configuration is usually used for:

- Introduction of a library already provided by the operating environment
- Modular injection using CDN or host environment

**Configuration description**

- **Role**: specify external modules not involved in packing
- **Type**: String arrays
- **Usage**: add the name of the module directly to the array

<span id="13-包别名alias"></span>

### 1.3 Package aliases (alias)

Alias is used to set aliases for the module path to simplify the port path, enhance the readability of the code and avoid deep relative paths.

This configuration is usually used in conjunction with the `paths` configuration in `tsconfig.json`.

**Configuration description**

- **Role**: Setting aliases for module path
- **Type**: array
- **Structure**: Each element contains
  - `oldName` (old name): Original path
  - `newName` (new name): Path after replacement

<span id="14-字符串编码charset"></span>

### 1.4 String Encoding (charset)

charset is used to specify character encoding formats for Script files. In most items, it is recommended to use `utf8` to support a variety of international characters.

**Configuration description**

- **Role**: Specifies the file encoding format for the script
- **Type**: String
- **Optional**：`"ascii"` / `"utf8"`
- **default value**：`"utf8"`

<span id="15-编译入口文件entries"></span>

### 1.5 access entry files

The inrries are used to specify **List of access files for the compile phase**.

These files will be treated as the copile starting point by the compile tool, and the corresponding export statements will be generated when the copile is used to ensure that they are correctly referenced and quoted.

Antries apply to **Multi-entry or modularization of the community scene**.

**Configuration description**

- **Role**: Specified access file
- **Type**: String arrays
- **Contents**: File path TypeScript

**Use of recommendations**

- Only add files that need to be a separate module entry
- Avoid adding unnecessary entry files to avoid adding compile time and output volume
- In the modularization project, one access file for each major module can be configured

<span id="16-项目启动脚本mainscript"></span>

### 1.6 Project Startup Script (mainScript)

mainScript For designation **Main start when the project is running**.

It can replace the default start-up scenario and allow the developer to control the initialization logic and the start-up time before the scene is loaded.

Unlike the inrries, mainScript will be replaced by engines **Special handling** and will be directly involved in the start-up process LayaAir.

**Configuration description**

- **Role**: Designation of project master to start
- **Type**: String
- **Contents**: Point to one TypeScript Documentation (e.g., `Entry.ts`）

**Use of recommendations**

- Always set `mainScript` to `Entry.ts`

- Ensure that the standard start structure is contained in the document

  ```typescript
  // This script must be an amorous main function and cannot change a name
  export async function main() {
      console.log("Hello LayaAir!");
  
      //Example: Load scene and open scene
      Laya.Scene.open('Scene.ls');
  }
  ```

- Avoid developing test codes in the main function and keep startup logic simple

- Follow the start-up process specifications of the LayaAir engine to ensure that the project is running steadily

> What needs to be highlighted is that the execution of the script is started only**Post-publish**or preview mode**Start scene.**♪ Instead of**Current scene**It will not enter into force until it has become effective.

<span id="17-entries-与-mainscript-的区别说明"></span>

### 1.7 Explanation of the difference between anentries and mainScript

Although both the entries and mainScript are related to the "portals", their role is distinctly different from that of the hirarchy and the use of the scene.

**Configure Format**

- entries: String arrays that specify multiple compile entrances
- mainScript: Single string, only one startup

**Impact phase**

- entries: used to **Compile Phase**, determine which documents to use as the interface entry
- mainScript: Works in **Operational phase**, deciding which project to start with

**compile process**

- Access: tool will generate export statements for each entry to ensure participation
- mainScript: Compile tool will handle the file in a special way and integrate with engine startup process

**It's about the engine.**

- entries: Compile tool configuration only, not directly related to engine
- mainScript: Direct participation in start-up mechanisms for engines LayaAir

**Implementation mechanisms**

- entries: are not self-executed and need to be triggered by modular references
- mainScript: Autoload and execute the `main` function by engine at project startup

<span id="2发布版本选项"></span>

## 2. Public Version Options

The public version option only takes effect when **publish  build** controls code cropping, debugging information clean-up and compression behaviour.

<span id="21-保留未使用的组件脚本keepunusedcomponentscripts"></span>

### 2.1 Retention of unused component compt(keepUnusedComponentScripts)

The default value is `false`.

When this option is enabled, even some of the component screens are quoted in the public version.

Fits to scenarios that need to be loaded via code dynamics.

<span id="22-删除-debugger-语句dropdebugger"></span>

### 2.2 Delete debuger statementdropDebugger

The default value is `false`.

When enabled, all `debugger` statements in the public version will be removed.

<span id="23-删除-console-语句dropconsole"></span>

### 2.3 Delete console statementdropConsole

The default value is `false`.

When enabled, the output statements such as `console.log`, `console.warn` in the public version will be deleted, helping to reduce unrelated output and optimize size.

<span id="24-压缩minify"></span>

### 2.4 Compression (minify)

Code compression behaviour to control the public version.

<span id="241-保留类和函数名称keepnames"></span>

#### 2.4.1 Retention class and function name keepNames

The default value is `false`.

When enabled, the compressed code will retain class and function names to facilitate debugging of stack information, but will add slightly to its size.

<span id="242-保留未使用的代码keepunused"></span>

#### 2.4.2 Maintenance of unused codes (keepUnused)

The default value is `false`.

When enabled, even if certain functions or variables are not used in the code, they are kept in the compressed code.