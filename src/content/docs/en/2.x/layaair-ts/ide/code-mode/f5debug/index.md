---
title: "How to Open F5 Debugging in IDE Version after 2.1"
description: "LayaAir 2.x tutorial on How to Open F5 Debugging in IDE Version after 2.1."
slug: "layaair-ts/ide/code-mode/f5debug"
---

The code editing tool that is embedded in LayaAirIDE is VScode.

F5 debugging is a debugging tool brought by VScode.

However, because of changes in the way version 2.2 is compiled, support for the F5 debug will result in a larger bin directory. The F5 debug has been closed and is recommended to run with F6 to activate the chrome debugging. (MAC system developers need to be aware that do not open the chrome process before using F6, otherwise it will affect the F6 switch to the chrome process)

Chrome is the preferred debug model that has been recommended and recommends that the developers adopt Chrome to debug the project.

If the developers have specific needs, please open the F5 debugging support for LayaAirIDE in the following manner.

## I. How the Module Model TS project (experimental version) starts the F5 debugging

### 1. Modifications `.laya/compile.js`

Found it.`sourceMap: false` Modify to  `sourcemap: true`

There's two of them.`sourcemap`, all the places are modified to`true` 。

### 2. Modifications `.laya/launch.json`

Found it.`"sourceMaps": false,` Modify to `"sourceMaps": true,`

There are two more here, one at laa Air and the other at chrome.

Because we suggest using chrome to debug, it's fine to change chrome to debug. If you need to debug with lataair, you can change it all, or just look at lalaiair to debug, which depends on your needs.

### 3. Modifications `src/tsconfig.json`

Add "sourceMap" under compilerOptions:

The modified tsconfig.json is as follows:

```json
{
  "compilerOptions": {
    "module": "es6",
    "target": "es6",
    "baseUrl": "../libs",
    "outDir": "../build/src",
    "sourceMap": true
  },
  "references": [
    {"path":"../libs"},
  ],
  "exclude": [
    "../node_modules"
  ]
}
```



## II. Bundle Model TS project, how to start F5 debugging

### 1. Modifications `.laya/compile.js`

Found it.`sourceMap: false` Modify to  `sourcemap: true`

There's two of them.`sourcemap`, all the places are modified to`true` 。

### 2. Modifications `src/tsconfig.json`

Will`"sourceMap": false` Modify to `"sourceMap": true`

The modified tsconfig.json is as follows:

```json
{
  "compilerOptions": {
    "module": "es6",
    "target": "es6",
    "noEmitHelpers": true,
    "sourceMap": true
  },
  "exclude": [
    "node_modules"
  ]
}
```



## III. JS Project, how to start F5 debugging

Found it.`sourceMap: false` Modify to  `sourcemap: true`

There's two of them.`sourcemap`, all the places are modified to`true` 。

> It could be changed to only the second, and it was suggested that both should be changed.
