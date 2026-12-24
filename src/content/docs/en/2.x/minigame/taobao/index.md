---
title: "Creates the first creative interactive project for the search of treasures"
description: "LayaAir 2.x tutorial on Creates the first creative interactive project for the search of treasures."
slug: "minigame/taobao"
---

## I. READY FOR THE DEVELOPMENT ENVIRONMENT

### #1 Download and install the LayaairIDE IDE

LayaAirIDE is an integrated development environment for the LayaAir engine, which brings together the LayaAir engine and example projects, visualizing editing such as UI, animation etc., and developing tools such as project code writing and management.

Yes.**LayaAirIDE_2.8.0 Beta4** Later version developers can be released **Ideas of the Poetry Initiative**。

Address download: [Address](https://ldc2.layabox.com/layadownload/?language=zh&type=layaairide-LayaAir) 

### 2. Download and install the creative interactive developers tool

Developer tools are used mainly for preview and debugging of small game products, real machine testing, uploading, etc.

**Develop tool download addresses**: [[Address] [Additional]https://miniapp.open.taobao.com/docV3.htm?spm=a21224.home.0.0.4acb18fcvRH16D&docId=117317&docType=1)



## II. The LayaAirIDE is used to create and publish the creative interactive projects

### 1 Examples of the creative interactive projects of the LayaAirIDE

The 1.0 engine needs to be manually used to start its own innovative interactive matrix, which will be used to create an interactive and interactive tool for the collection of information on the site.

Add appropriate code before engine initialization:

```typescript
as3: TBMiniAdapter.init();   js或ts：Laya['TBMiniAdapter'].init();
```

More than 2.0 engines no longer need to be adapted, but it is sufficient to select the creative interactive items at the time of release of the compiled items, such as the drawings by clicking on the little red squares release button, and the creative interactive items at the release of the platform fields.

![img](/zh/2.x/minigame/taobao-b1-3863836c.png)<br>

Configures the content that you want to publish.

Project structure:

![](/zh/2.x/minigame/taobao-b2-1cb2020c.png)<br>



- App. css: The global style file applied does not generally require change.[View Details](https://miniapp.open.taobao.com/docV3.htm?docId=117171&docType=1&tag=dev)

- App.js: Register application to get information about the application ' s start-up, display, hiding etc.[View Details](https://miniapp.open.taobao.com/docV3.htm?docId=117174&docType=1&tag=dev)

- App.json: Applied profile.[View Details](https://miniapp.open.taobao.com/docV3.htm?docId=117457&docType=1&tag=dev)

- Mini.project.json: Configure file formats used by the project and need to be configured here if special file formats are used

- Project description document

- node_Modules/layaengine: The Layair engine used for the export project.

- Pages/index folder:

  > After export, the developer's resources interact with Project JS, the site of the Treasures Initiative. `pages/index/` Under Contents:

  - game.axml: page structure of the entrance
  - Same.json: Interface-related json
  - game.js: Entry class
  - toos folders: some tool classes, do not modify
  - Other and developers `bin` Consistency under directory



## III. Open project using Developer ' s tool

### 1. Create Project

Opens the Applet Developer Tool, and selects the " Bootys" > "Commercial applications" in the pop-up panel. Click on the "Open Project" option at the top right corner of the page

![img](/zh/2.x/minigame/taobao-b3-f0cb5ab1.png) 

 Select the path of the creative interactive items just released from the pop page and the following diagrams after the good catalogue:

  ![img](/zh/2.x/minigame/taobao-b4-1275bcb5.png)

### 2. Compilation of small programme developers ' tools

After completing the creation of a small game item, and " Associater Application " can preview the effects and debugging in the tool.

![13](/zh/2.x/minigame/taobao-b5-fa64c701.png) <br>

**TIPS:**

> The ultimate operational effect is the real machine.

Click **Real-time debugging/programming** , the two-dimensional code from the App scan can be used to preview the effects of the real machine:

![](/zh/2.x/minigame/taobao-b7-b704305f.jpg)<br>

For more information on the development of the tool, please visit:[Official Address](https://miniapp.open.taobao.com/docV3.htm?spm=a21224.home.0.0.4acb18fcvRH16D&docId=117317&docType=1)

## iv. Attention

1. The current creative interactions of the pavilion do not support codes above ES6; therefore, it is necessary to tick Es6-to-ES5 (or the developers make their own conversions).

2. The default root directory for local resources loaded is the directory for export, i.e. `pages/index` Catalogues. Developers can use `Laya.TBMiniAdapter.baseDir` Changes.

```typescript
//Modify the directory of local resources to be a root directory of creative interactive items
Laya.TBMiniAdapter.baseDir = "";
```

3. The creative interactions will be removed from subsequent versions of the relevant functionality (i.e. XMLHTTPRequest) and the developers will be requested to use cloud functions instead of themselves.

4. No global field of action `window` , needs to be used `$global.window`。

5. Creative Interactions for Poetry `Laya.stage.alignV`（@default : **top** and `Laya.stage.alignH`（@default : **left**) All support only the default values.

6. The experimental version of the TS project will not be supported for the time being.

7. The screen mode is not supported.

## V. Global variables

There's no global scope for the Surve Creative Interactive Project. `window`, the developer is required to change the code when quoting.
For example, two js, a.js and b.js

```javascript
//a.js Contents:
var a = function(){
    console.log("a")
}

//b.js:
var b = function(){
    console.log("b")
}
```

And then we quote js, and we call two ways, which are normal content to be exported on H5.

```javascript
require("a.js")
require("b.js")

a(); //a
b(); //b
```

But this is not supported in the creative interactive items of the Poetry, which need to be loaded with two methods to the global variable. `$global.window` Amend to read as follows:

```javascript
//a.js Contents:
var a = function(){
    console.log("a")
}
$global.window.a = a;

//b.js:
var b = function(){
    console.log("b")
}
$global.window.b = b;
```

Then we quote js, call 2 methods, and we quote through global variables.

```javascript
require("a.js")
require("b.js")

$global.window.a(); //a
$global.window.b(); //b
```

**Project AS3 is special!**

The code for js compiled by AS3 will be completed under Windows. `package` Info and use this `package` Path.

![](/zh/2.x/minigame/taobao-b8-7d995aa8.png)<br>

For example... `view/TestView.as` Accessable via window.view.TestView.

If at this point, a sub-contract for the project is used, e.g.:

```
module:"a"
path:"../../libs/subpackageA/src"
module:"b"
path:"../../libs/subpackageB/src"
```

The following references are compiled and generated when the codes in the two sub-contracts are quoted in the external package:

```javascript
//Compile Generation
var TestA=Laya.TestA,TestB=Laya.TestB,TestGame=game.TestGame;
```

If it happens in direct operation `game is not defined` Wrong report, at which point the developers need to add their own definition of game:

```javascript
//For example, at the beginning of the js, note the citation order of js, where the game of $global.window.game is a package.game-generated object.
var game = $global.window.game
```

**Note**: LayaAirIDE captures the folders under src, but if cache fails, or if it is not a code under src, the developers are required to define it themselves.
