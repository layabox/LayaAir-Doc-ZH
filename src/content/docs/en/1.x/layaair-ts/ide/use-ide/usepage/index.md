---
title: "Show IDE-created pages with code"
description: "LayaAir 1.x documentation for Show IDE-created pages with code."
slug: "layaair-ts/ide/use-ide/usepage"
draft: true
---

> Before reading this article, please read the document UI Page, Particle, Animation, and Added Panels to the Script, which is based on the design model.

This article is for new people who have just been exposed to the LayaAir engine and IDE. If IDE is used to create the UI page and to edit the IDE, how can the UI page be displayed by developing a code?



## The foundation of UI use that has to be understood

#### 1. Know which directory the UI class is exported

First of all, we need to know, export the UI page.`F12或ctrl+F12`After that, if we don't change the default value, the UI class code is`src/ui`Under the directory. If you want to change, you can press the F9 shortcut to press the project set panel, as shown in figure 1.

![Figure 1](/zh/2.x/layaair-ts/ide-use-ide-usepage-1-8cd459e9.png) 

(Figure 1)

#### 2. The UI directory naming rules that TypeScript must understand

For the reasons of TypeScript itself, the TS project has two important rules to pay particular attention to when creating a directory name for UI:

1. Prohibits the name of a new directory as`ui`, otherwise it will lead to a code showing the wrong time.

2. It is prohibited to have a rename under the same vertical directory. For example, the parent directory has the same name as the subdirectorate (aa/aa) or the parent directory has the same name as the Sun directory (aa/bb/aa), regardless of how many hierarchies separate from each other, the same directory name for any hierarchical relationship is prohibited and leads to a misreporting.

#### #3, code files generated after export

After using IDE to export, the default will generate a UI file of a ts under the src/ui directory (`layaUI.max.all.ts`. It contains all created UI page information, as shown in figure 2-1.

![Figure 2-1](/zh/2.x/layaair-ts/ide-use-ide-usepage-2-1-7da1e6ea.png) 

(Figure 2-1)

![Figure 2-2](/zh/2.x/layaair-ts/ide-use-ide-usepage-2-2-e52528ac.png) 

(Figures 2-2)

In contrast to the red line part of figure 2-1 and the catalogue structure of figure 2-2, we can easily see the relationship. ui is the root structure, and shop is the first level below ui. Demo is the file name of the UI file, in which the UI filename is combined with the UI key word, which is used when the code is written, instead of the UI filename originally created in the IDE. For example, the reference to the UI class is given in the following code:

```typescript
import demoUI = ui.shop.demoUI;
```

#### #4 Understanding UI class js introduced in index.html

By default, IDE will automatically introduce the compiled UI class in index.html. As shown in figure 3. We'll just know here, unless something goes wrong.

![Figure 3](/zh/2.x/layaair-ts/ide-use-ide-usepage-3-d33380cc.png)  

(Figure 3)



## Write code to show page created by IDE

Suppose we show the edited pages in test.ui in figure 2-2

#### 1. First quote the exported UI class

```typescript
//UI class to include the test page
import testUI = ui.testUI;
```

#### #2 Create a privately owned loading method to load UI atlas resources

In this method, the example of the introduced testUI object is given to the test and then added to the stage.

```typescript
private onLoaded():void{
        //Example UI Interface
        var test:testUI = new testUI();
        //Add the UI interface after the example to the stage
         Laya.stage.addChild(test);
    }
```

#### #3. Load the atlas resources used on the page and show UI on the stage by echoing.

```typescript
//Load Atlas in the page and show the page
Laya.loader.load("res/atlas/comp.atlas", Laya.Handler.create(this, this.onLoaded));
```

#### 4, full code

LayaSample.ts

```typescript
//UI class to include the test page
import testUI = ui.testUI;
class GameMain{
    constructor()
    {
        Laya.init(600,400);
      	//Load Atlas in the page and show the page
        Laya.loader.load("res/atlas/comp.atlas", Laya.Handler.create(this, this.onLoaded));
    }

    private onLoaded():void{
        //Example UI Interface
        var test:testUI = new testUI();
        //Add the UI interface after the example to the stage
         Laya.stage.addChild(test);
    }
}
new GameMain();
```



> This document is very basic and very simple. If it is not shown successfully, then it must be strictly consistent with the steps of the document, even with a common name, to make sure that there are no problems before trying with flexibility.
