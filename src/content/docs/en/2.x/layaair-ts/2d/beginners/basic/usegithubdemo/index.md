---
title: "LayaAir example project source code compilation and operation guide"
description: "LayaAir 2.x tutorial on LayaAir example project source code compilation and operation guide."
slug: "layaair-ts/2d/beginners/basic/usegithubdemo"
---

> update : 2020-11-11

As some developers do not know how to use and compile the source example on Github, this document will guide developers to use the DMO on Github. This will help starters of engines, and it will help to quickly understand the API and engine examples.



## I. Cloning the LayaAir source project to the local

Set up the Git environment first, and you won't be able to do it on your own, and it won't start here. Then the clone (cloned) LayaAir source warehouse goes to the locals.

```
git clone https://github.com/layabox/LayaAir.git
```



## II. Installation of the LayaAiri Source Environment Dependent Package through npm

Because we need to install some LayaAir engine source code development dependent environments with npm.

The basic Node environment npm needs to be installed in advance.

[Build a development environment (TS code compiler)](/layaair-ts/2d/beginners/basic/typescript-developmentenvironment/)

When we enter the LayaAi source directory after clone, the dependency package needs to be installed by command line environment, as shown in the following graph:

![1](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-1-a29bf69b.png)  

Then under the command line, execute.`npm install`The order is as follows:

![2](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-2-4ca574d7.png) 

Because the engine root directory contains package.json files,`npm install`Automation of the installment of the dependency package specified in package.json.

As shown in the figure above, there is a warning during the installation process, which is a third-party dependency on the package used to install the package, which can be left unattended.



## III. EXPERIENCE OVERVIEW OF ELECTRONIC USE

The source directory of the engine can be opened by VScode, where the example directory is located. `Source root directory/src/samples/` Under the table of contents, see figure below.

![3](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-3-c494667e.png) 

In the above figure,`index.ts`is the entry document for the example,`2d`and`3d`The catalogue corresponds to two D and three D examples of engines, respectively.

> Since the engine code is in TS language, the example is also based on the TS source code. If you want to see the AS3 and JS examples, you can go to the developers' centre of the network and see the online example.

Example resource file is located`Source root directory/bin/res/`and as shown in the figure below:

![5](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-5-45f0cf5a.png) 



## IV. Example of how to run a view of the LayaAir engine

In order to verify that there is no problem with our compilation and the project environment, let us first run the default example to the compiler.

Because the engine source directory is already configured for the gulp task, it can pass directly in VSode  `Ctrl + Shift + B`  Run gulp tasks (`gulp:LayaAirBuild`) Start compilation. The following graphs are shown:

![12](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-12-cc6e588e.png) 

Of course, we can go through it in VSCode.`F5`Or...`Ctrl + F5`, autostarts the gulp task and compiles the code.

The effects are shown in the following graphs:

![9](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-9-318bf105.png) 

Either way, when the compilation is finished,

We're ordering line from the VSCode terminal. Pass. `cd bin`Enter the bin directory and then pass`anywhere`Command to start a web server.

The following figures are used:

![6](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-6-e590728c.png) 

When the web service is activated, the browser will be ejected and the root directory of the web service will be opened, with the following effects:

![7](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-7-b9da879e.png) 

`indexTSC.html`is the entry page, and direct clicks open the default example.

The effects are shown in the following graphs:

![8](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-8-815fd614.png) 

If there's nothing wrong with compiling it, open it.`indexTSC.html`page, you can see the same example effect as the figure above.

Click on the two effects list to allow us to switch to another example. Click the lower arrow button on the right side of the drop-down list to quickly switch to the next example effect.

## V. CHANGE OF EXCEPTIONS OF 3D and 2D OF THE OFFICE

The default example, where we look at the sample effect by switching, reveals that all 3D examples on the official web have all the effects. Why is there no 2D?

There is, actually, a code change to be changed to 2D for example, so we can look at it.

Since the code entry is index.ts, there's only two lines to open.

```typescript
import { Main } from "./Main";
new Main(); 
```

By code, we can see that the default has been introduced under the sample directory.`main.ts`and exemplify the Main category.

This category, in fact, includes all 2D and 3D online examples of Layabox officers.

All we need to do is apply parameters of the construction method to the 2D example when the Main class is exemplified.

The modified code for index.ts is as follows:

```typescript
import { Main } from "./Main";
new Main(false); 
```

Once recompiled, the effect is as follows:

![10](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-10-c2f01856.png) 

## VI. Switch to the specified example or to its own

If we want to debug a given example, or we write an example ourselves.

That's right at the entrance.*index.ts*An example of the corresponding category would be sufficient.

For example, for example, an example of a reflector probe, we go straight to it.`new ReflectionProbeDemo();`I don't know.

The encoded effect is shown in the following graph:
![11](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-11-9c028838.png) 

It is then compiled and run again, with the following effects:


![16](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-16-e5205402.png)
    

## VII. Solutions if there is a citation path error

In preparing a custom example, if there is an automatic reference to path error in VSode, the following figure shows:

![13](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-13-5aa1bee9.png) 

The TypeScript version needs to be checked, as shown in the figure below:
![15](/zh/2.x/layaair-ts/2d-beginners-basic-usegithubdemo-15-a14cd860.png) 

The TypeScript version is recommended for version 3.7.X, which allows the correct path to be automatically quoted.






## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
