---
title: "How to use and participate in maintaining the Gaya Air engine Github Open Source Project"
description: "LayaAir 2.x tutorial on How to use and participate in maintaining the Gaya Air engine Github Open Source Project."
slug: "faq/usegithub"
---

> *Author : charley         Date : 2019-12-6*

The core value of the engine project is, on the one hand, open source code, which can be used free of charge and avoid duplication of wheels. On the other hand, it can attract developers with the ability to maintain source code to participate in the maintenance and to speed up progress and maturity.

The LayaAir engine starts with 2.2.0 release, and the Layabox team starts to maintain it in real time in Github. Since then, developers do not have to wait for the monthly Zip package version of the network.

Since the introduction of the micro-engine plugin, there has been a growing demand for common maintenance of the public version engine. The developers' personal modification of the engine, which is to the detriment of the adapter ' s upgrading of the new version engine, also results in the loss of use of the micro-letter engine plugin, and a waste of open-source ecological resources.

The launch of this document, through an introduction to the engine source structure and use, the Open Source Maintenance Process, is intended to help developers to make better use of the engine source code maintained in real time on Github, to help developers with the capability to maintain the engine source but not familiar with the Github maintenance process, to successfully join the maintenance of the LayaAir engine version, for example, to discover the BUC and repair the BUC. This is a good thing for all engine users.

 The Layabox official team will provide free engine technology answering services to those who contribute more to maintaining the LayaAir engine in Github. 

[TOC]



## i. GitHub functions associated with the LayaAir Open Source project

The Layabox project, the LayaAir engine is open-source, and the LayaAirIDE and LayaNative are closed-source. The open source address of the LayaAir engine is:

[https://github.com/layabox/LayaAir](https://github.com/layabox/LayaAir) 

### #1.1 Focus on and participate in the LayaAir Open Source project

Open the LayaAir address of Github directly in the browser, and we can see the Watch, Star, Fork at the top.

#### Watch

Light it up.`Watch`After that, you can choose the model of concern. `Watching`After that, as shown in the figure below, you will be concerned about all the developments in this LayaAir Open Source project, such as being launched as Issue (community issues), being submitted as Pull request for a merger, etc., and receiving notification at the personal notification centre and mail (requirement).`Watching`All changes in the LayaAir engine will be notified.

![Figure](/zh/2.x/faq/usegithub-1-5f49045d.png) 

If the developers don't want to know too much about daily updates, just focus on the release of the Releases, etc., they can choose.`Releases only`, so that only if a new version of the releases, participation or mention (by @) appears. 

#### Star

Starmark Star, similar to the pebbles, the more projects Star describes as breaking through the circle. And after Star, it's easier to find.

![Figure](/zh/2.x/faq/usegithub-1-2-697f7be8.png) 

We hope the developers will have a lot of star tags to support, and we have only started maintaining the Github source since the latest version of LayaAir 2.3, so there is not much to celebrate, and here is a compliment.

#### Fork

Fork is a derivative fork version, and for developers who do not have official project submission rights, the developers can start with a fork version in Github.

![Figure](/zh/2.x/faq/usegithub-6-4421030e.png)

It was then submitted to its own Fork version, and then the Pull Request gave it to the official and once the official project manager had passed it, it could be merged into the official version. 

So the more many fork, the larger the base of potential open source project maintainers. Here it is hoped that more developers will be involved in the maintenance of the LayaAir open source project.

### #1.2 Engine download and open source protocol

#### releases

Under the code label, the releases text in the figure below is preceded by the number of releases, and click on the releases to access the LayaAir engine downloads the page. If you do not participate in the engine modification maintenance, it is the same for downloads from the official network. For developers who have followed the LayaAir engine using Watch, each release of the releases notice will be sent.

![Figure](/zh/2.x/faq/usegithub-1-6-7bc4a6fb.png) 

> Hints:
>
> The first version of the history will also need to be downloaded from the Layabox website.
>
> The engine beta version, LayaAirIDE, and LayaNative can only be downloaded via the Layabox official network.
>
> Thus, the main user group in Github is also the developer of the source-code maintenance capability, and this document is also the developer interested in participating in the LayaAir engine maintenance.

#### View license

Click on View License to see the protocol for the use of the LayaAir engine. This highlights the fact that the LayaAir engine does not use an open source agreement that is commonly used internationally, using an engine private agreement. Here, it is briefly mentioned that all products that contain the LayaAir engine must be added to the product page at any location where it is visible. Otherwise, the LayaAir engine has the official right to demand that the product ceases to be used, and that the product that does not comply with the engine use protocol be removed from all operating platforms.

### 1.3 Problem communities (Issues)

In addition to the community of the official website, the Issues function has been launched in GitHub, which can be used for feedback from the LayaAir engine, BUC, as well as for an engine version of the exchange of ideas and proposals.





## II. Understanding the LayaAir branch and Clone

### 2.1 Branch structure of LayaAir engine

The LayaAir engine includes a large number of branches in Github, and the structure of its branches needs to be understood before the LayaAir engine can be used.

Open in the LayaAir Open Source project on Github`branches`Page or`Branch`option box, you can view and search for branch versions, as shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-3-1-4f9ba156.png)     

#### #2.1 Main branch

The default main branch is`master`This is a major branch of the engine, which is still in its state of development, and the version is from the main branch.

#### #2.1.2 Version Branches

Another important branch of the series is the branch with the version number, like XX in the figure above._2.2.0，XX_2.3.0 et al.

What needs to be highlighted here is that the version of the title will be changed, starting with the dates of the LayaAir 2.5.`release_version number`The name of this version of the branch should read`Layaair_version number`, because the latest version is required to be produced when the Beta version is officially released, and the version is not stable, direct release may be misleading to developers. Second, the subsequent version number will only keep one decimal point, such as LayaAir._2.5，LayaAir_2.6........ because if LayaAir is used_2.5.0, which may be misinterpreted by developers as " LayaAir " in Github_2.5.0 branch corresponds to LayaAir 2.5.0 published by the Network, and actually we will maintain the version branch on an ongoing basis, and each large version of the branch, if it is found to have a BUG, will maintain it, which will guarantee that the developers will be more stable without upgrading the version. For example, the LayaAir 2.5.3 has been created, and the LayaAir source version branch on the Github will remain only LayaAir_2.5。

#### 2.1.3 Other branches

Only the main branches and version branches need the attention of the developers, and the other branches of the name, which, if not specifically specified, are usually test branches used within the LayaAir engine team and are not used by the developers.



### #2.2 Fork A LayaAir branch

As a developer who wanted to participate in the maintenance of the LayaAir Open Source project, a LayaAir engine branch in Fork was necessary.

After Fork, your Github account will add a warehouse (repositories) for LayaAir. We can see that the icon on the left side of the warehouse project name is a fork icon with a description in English from the Fork source. `forked from layabox/LayaAir` (Translation: Fork version from the LayaAir project under account number Lahabox) as shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-6-2-18496bed.png) 



### 2.3 Cloning or download

After Fork, it is necessary to clone the LayaAir project in its own warehouse, not the official project to clone the LayaAir engine. Because of the Pull (pull) official warehouse, developers can only use it without modifying the submitted authority.

The present article does not describe the open-source project for the use of TortoiseGit to clone the LayaAir engine, the basic use of the Github account and of the Git tool, and how to clone and pull the LayaAir engine, which is a more basic Git operation, which is available to all if there is doubt.

> Local Git Tool Reference [TortoiseGit](https://tortoisegit.org/download/)
>
> Recommended website for Git documents: [https://git-scm.com/book/zh/v2](https://git-scm.com/book/zh/v2) 



## III. Overview of the LayaAir source structure

### #3.1 Gaya Air Source function for Github

Four versions of the engine were downloaded from the Layabox network, namely AS, TS, JS, TsNew, and the programming languages for the IDE creation projects were ActionScript3, TypeScript, JavaScript, and TypeScript experimental versions.

Only the TypeScript experimental version is a source version, and the engines of the three versions of AS, TS, and JS are actually the JS libraries generated by the engine code compilation. The readability of the JSB engine code is less favourable than the source code.

If we want to change the engine's bug or add a new feature, our proposal is to change the version of the LayaAir source version of Github, and then to generate the engine JS library to replace it. Instead of changing it directly in the JS library.

It was also hoped that more developers would participate in the LayaAir engine open source project through the Github platform, and that they would jointly maintain it as a contributor to the LayaAir engine.

### #3.2 Local development environment reminder

Although many developers have installed the TS global development environment, this chapter suggests that developers repeat the local installation order for npm under the VSode shell line. `npm install`, to guarantee the proper functioning of the engine compilation.

>  The Gulp environment also needs to be installed, and the LayaAir developers basically will be installed and will not be able to access the Layabox official documents, which is not the case here.
>
> VSCode-related documents:[VSCode Resource for Efficient Development of Workstream Configuration](/layaair-ts/ide/code-mode/vscode/)》

### 3.3 Description of the LayaAir Source Project Structure

Opens a directory of the LayaAir engine down by clone using VSode. Once the local development environment is installed, the root directory is structured as shown in the graph below.

![Figure](/zh/2.x/faq/usegithub-8-773f652d.png) 

#### 3.3.1 `bin`Contents

`bin`The directory is a running directory compiled from the source code, used for fast switching and debugging of engine examples, and includes two compilations of js library debugging.`tsc`and`rollUp`. Checks whether the engine has a bug that affects running by looking at and debugging the test example DEMO here.

Common directory of resources`res`We don't have to go into detail here with 3D Physics js. Let's focus on this.`tsc`and`rollup`mode entry file.

#### #tsc debug-related

The tsc debugging mode is the default sterilized mode of the LayaAir Open Source project, which is automatically compiled using tsc mode when VSCode uses F5 debugging, and the release of js is`bin/tsc`Under the catalogue.`indexTSC.html`is the example entry document for the Tsc mode.

![Figure](/zh/2.x/faq/usegithub-8-1-5fc8eac9.png) 

#### rollUp debug-related

The rollUp compiles a full js library relative to the single file compiled in Tsc.

If you want to compile using the rollup, you need to install the rollup global environment and command that `npm i rollup -g`。

Get ready to rollup environment and enter under the shell line of VScode.`src/samples`Contents, implementation `rollup -c`, you can compile and generate the rollup js engine and example library.

Note that it is normal to use the first roundup for a compilation of four minutes or even ten minutes, which can be made faster because of differences in computer performance, so it's stuck for a while, and don't just stop. After the first compilation of the cache, it's fast.

![Figure](/zh/2.x/faq/usegithub-8-2-6afc8b0e.png) 

When the compilation was completed, we saw the structure associated with the example of the rollup under the bin catalogue, as shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-8-3-9d590b45.png) 

`bundle.js`It's the js library that integrates the engine with the example.`indexRollUp.html`is the example entry file for the rollup debug mode.

#### Run access documents

The developers choose either the tsc or the rollup mode.

When compiled, it is recommended that a local web service be started using Anywhere. `Anywhere port number`, the port number is defined by itself, as long as it does not conflict, as shown in the figure below.

 ![Figure](/zh/2.x/faq/usegithub-8-5-70a27aac.png) 

> If there is no Anywhere in the local loading, you can install it. Command: `npm i anywhere -g` 

When the web service is running. The web site in the command line is accessed in the chrome browser, the html entry file that opens the tsc compilation mode or the rollup compilation mode corresponds to the html entry file.

#### 3.3.2  `src`Contents

The src directory includes engine source code, engine test example code, plugin source code, etc.. The directory structure is shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-8-4-7a00919c.png) 

#### buildtools

In-house rollup plugin tool used by engine team testing, current,**Developers don't have to pay attention.**

#### casetest

The engine team's work on autotesting of the engine is still under development and may change its name in the future.**Developers don't have to pay attention.**

#### extensions

Engine Plugin Source Directory, currently only`debugtool`Plugins.

#### generateDoc

The project source code used to generate the engine API document. Drag under this directory `run.bat` The API document is generated by directly executing it to the command line. Doc is a good API document.

![Figure](/zh/2.x/faq/usegithub-8-6-8c40bcc5.png) 

#### layaAir

LayaAir Engine Source Directory. For engine BUG modifications, the functionality is increased and all are done here. Eventually, the js library is generated through the compiler tool.

#### publishTool

Stores the AS compiler tool, as well as the d.ts file directory that generates the AS engine shell file and uses code tips.

Command Line Enter`publish.bat`Peer directory, run under this directory`publish.bat` you can publish the generation.

![Figure](/zh/2.x/faq/usegithub-8-7-a1711246.png) 

#### samples

The source code catalogue for the engine test case, and the test DEMO under the bin directory is compiled from the project source code here.

#### File under Root Directory

##### gulpfile.js files

Publish the gulp task file for js.

##### LICENSE file

Declaration for the Layabox engine software

##### Package.json File

The package.json configuration of npm, which contains descriptions of the LayaAir source code project, describes the project's git warehouse address, community address, shell command entrance, engine author, minimum version of the project dependent on the environment, etc.

Highlights the three script commands currently built up by package.json, which are the input execution and engine code compilations in the publicTool and generateDoc directories.

We knew before we went into the directory to execute it.`XX.bat`, via the shell command entrance configured by package.json, which can also be executed in the root directory`npm run script name`, to call the relevant script.

For example,`npm run build` I'm going to do a lot of work.bat.`npm run buildDoc`# Run.bat will execute the document #`npm run compile`The engine code is compiled. The graph below shows.

![Figure](/zh/2.x/faq/usegithub-8-8-19ef3173.png) 



## IV. Compilation of the LayaAir engine source code

In the previous subsection, we have already briefly referred to the compilation of the relevant orders. This section focuses on the way the engine is translated into the js library.

On a daily basis, developers can use F5 for engine compilation. Because we debug configuration files for F5. `launch.json`) is set to node mode by default and set`LayaAirBuild`Mission gulp. The figure below shows.

![Figure](/zh/2.x/faq/usegithub-9-0-ab5cb830.png)   

That's with the shell order we mentioned earlier.`npm run compile`It's actually the same.`package.json`Configure file, see`compile`The pointy Gulp mission is also true. `LayaAirBuild`. As shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-9-1d703590.png)  

In order to get a better idea of the Lya AirBuild mission, we're just opening the root directory.`gulpfile.js`。

And then it can be seen that the Laya AirBuild mission was carried out again.`tsc`and`LayaAirShaderCopy`These two gulp missions are shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-9-1-8926882f.png) 

By View`gulpfile.js`Medium`tsc`and`LayaAirShaderCopy`Mission. As we can see, the name is`tsc`The gulp mission is via local calls.`tsc.cmd`to compile engines and examples.`LayaAirShaderCopy`The gulp mission is used to copy the Shacher-related files.

Unless it's the first compilation, it has to be done.`LayaAirBuild`This Gulp mission, that is.`tsc`and`LayaAirShaderCopy`Tasks are performed. In subsequent daily compilations, only example and engine gulp compilations are performed if the Shacher remains unchanged.`tsc`. If it's a roll group compilation mode, it's in`src/samples`Directory, execute shell command `rollup -c`, you can also compile examples and engines.

If the example doesn't change, we can just compile engines and use shortcuts in vscode. `Ctrl` + `Shift` + `B` Open Task Panel, Select`tsc:Build - src/layaAir/tsconfig.json`  The compilation will be sufficient.

![Figure](/zh/2.x/faq/usegithub-9-2-7d430803.png) 



## V. Synchronizing the LayaAir engine official project and submission

### 5.1 Synchronize the LayaAir engine official project 

This section will be introduced if the LayaAir engine source code is updated and synchronized.

#### 5.1.1 Create a layair remote branch

We first create an official remote branch of the Lea Air by using the Git Bash command line in the local Git command line, which reads as follows:

```powershell
 git remote add layaAir https://github.com/layabox/LayaAir.git
```

Create remote branch, we can use the command to view the remote branch.`git remote -v` ) See the successful remote branch added. The effect is shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-10-1-fbbac534.png) 

#### 5.1.2 Get the latest version of the official branch of the Lea Air

If the LayaAir remote branch is added successfully, it can be used `git fetch layaAir` The order was to get the official branch of the Lea Air to the local area.

![Figure](/zh/2.x/faq/usegithub-10-2-4d7f2bba.png) 

#### 5.1.3 Consolidation of branches

When the local branch of the local branch of the Lea Air already exists, it passes. `git merge layaAir/master` command, merge into a local branch version. The following graph shows.

![Figure](/zh/2.x/faq/usegithub-10-3-5b84e3c4.png) 

#### 5.1.4 Submit to its own Git warehouse

When integrated into a local version, the version on your own github is still unsynchronized and would need to be resubmitted to its own Github warehouse if it is to be synchronized.

This is done with the daily Push command. The effect is shown in the graph below.

![Figure](/zh/2.x/faq/usegithub-10-5-3c9a2a35.png) 

### 5.2 Submitted to LayaAir official project

When local engine projects are developed and tested without BUG, the changes can be submitted to the LayaAir official.

Make sure local changes are put to your own warehouse before submitting, and then open your own homepage of the Github warehouse (fork the LayaAir one), click`New pull request` button. The figure below shows.

![Figure](/zh/2.x/faq/usegithub-11-777ad7cb.png) 

Click to the submission page of the LayaAir official warehouse.

![Figure](/zh/2.x/faq/usegithub-11-2-dfc476b9.png)

If it's a green text tip`Able to merge`, the description is a state that can be merged. If the red text is hinted`Can’t automatically merge.` That is a sign of a conflict that must be resolved before being submitted.

In a state that can be merged, direct points`Create pull request`button, enter the reason for submission. After clicking, the following graph shows.

![Figure](/zh/2.x/faq/usegithub-11-3-01d3fb75.png)  

> Careful and careful completion of the recommendations would help the engine team to review more efficiently.

Fill out this submission, again.`Create pull request`button, you can jump to the submitted full document content page, as shown in the figure below.

![Figure](/zh/2.x/faq/usegithub-11-5-00085139.png) 

Looking at this page, it is indicated that the request for this source code has been completed pending clearance by the engine team members.

After submission of the successful content, everyone can get it at LayaAir's official warehouse.`pull requests`page.

So, developers should learn the full process of LayaAir open source maintenance and, if there is doubt, join the Q-group of Layabox contributors.`Cluster number 948868172`If you want to join the group, you can answer questions about how to use Git, and about how to modify and contribute to the Lya Air source code in Github.



## In the end

The engine network sometimes hears developers feedback on the new engine unstable after the beta version is released. It is hoped that these developers will understand what the Beta version means, and the name indicates that the Beta version is a test version. The Beta version was launched to allow developers capable of participating in the maintenance of the source code, as well as those who purchased the technology services of the enterprise to taste, give priority to new engine functions and features, and to participate in the depth tests. After all, the complexity of the scenarios that the engine test case may cover is not enough.

At least after more than a month of problem collection, the rest of the release version was restored to the known BUG stabilization version, except for the Beta version, so it was recommended that developers without the source-code maintenance capability use the release version to develop the product.

Writing this document naturally means wanting more people to participate in the construction of the LayaAir open-source ecology, if you have the capacity to maintain the source code, want to be actively involved in the Beta version, discovering the BUC together with the restoration of the BUG, and then submitting it to the github for the benefit of more people. The maturity and stability of the engine code is a common asset.

A virtuous open-source engine ecology, apart from its contribution to the source code, naturally supports the business model. As a team of the main maintainers of the Layair open-source project, and a model of business cooperation that provides engine technology services, developers without source-based maintenance capabilities can also take the lead in experiencing the new characteristics of the engine, giving priority to the BUG that exists in the immediate processing engine.

The developers involved in the maintenance of the source code and the buyers of engine technology services are the contributors to the open-source ecology of the engine, which, with your support, will continue to grow. Thank you.





## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
