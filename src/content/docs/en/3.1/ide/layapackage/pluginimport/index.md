---
title: "Plug-in import instructions"
slug: "ide/layapackage/pluginimport"
---

> LayaAir version 3.1 has a new resource store. Users’ minimum version of LayaAir IDE must be updated to **3.1** to use the resources in the resource store.

## 1. Purchase plug-ins

### 1.1 Entrance

Users can enter the resource store from the following entrances:

1, 3.1 and above versions of IDE

<img src="/zh/3.0/ide/layapackage-pluginimport-1-1.png" alt="1-1" style="zoom: 80%;" />

(Picture 1-1)

2. Enter the URL directly into the browser (https://store.layaair.com/)

<img src="/zh/3.0/ide/layapackage-pluginimport-1-2.png" alt="1-2" style="zoom:80%;" />

(Figure 1-2)

3. Top navigation of [official website](/en/)

![1-3](/zh/3.0/ide/layapackage-pluginimport-1-3.png)

(Figure 1-3)



### 1.2 Plug-in classification

The resource store plug-ins are divided into the following categories:

1. Project source code category: used for complete project packages.

<img src="/zh/3.0/ide/layapackage-pluginimport-1-4.png" alt="1-4" style="zoom:50%;" />

(Figure 1-4)

2. Resource category: pure resources such as art or sound effects, no code.

<img src="/zh/3.0/ide/layapackage-pluginimport-1-5.png" alt="1-5" style="zoom:50%;" />

(Figure 1-5)

3. IDE-based plug-in system: Call the plug-in API to expand the development capabilities of the IDE.

<img src="/zh/3.0/ide/layapackage-pluginimport-1-6.png" alt="1-6" style="zoom:50%;" />

(Figure 1-6)

4. Tool category: Connect external tools and import them into the IDE for use, which is helpful for the integrated development of the IDE.

<img src="/zh/3.0/ide/layapackage-pluginimport-1-7.png" alt="1-7" style="zoom:50%;" />

(Figure 1-7)

5. Other project-related library resources or project codes: such as third-party physics engine libraries, Shader codes, etc.

![1-8](/zh/3.0/ide/layapackage-pluginimport-1-8.png)

(Figure 1-8)

> Note: The first type of project source code plug-in has a **import method that is different from the others**, which will be explained in detail in the second section.



### 1.3 Purchase

Users first need to register an account on the resource store homepage. There are two login methods: mobile phone number and WeChat.

<img src="/zh/3.0/ide/layapackage-pluginimport-1-9.png" alt="1-9" style="zoom: 67%;" />

(Figure 1-9)

After registering, you can make a purchase. **It should be noted that paid resources in the resource store will not be refunded at the time of purchase unless they are seriously inconsistent with the description**. Therefore, it is recommended that you communicate with the plug-in author for confirmation before purchasing paid resources.

When purchasing resources, first click `Add to My Resources`,

<img src="/zh/3.0/ide/layapackage-pluginimport-1-10.png" alt="1-10" style="zoom:67%;" />

(Figure 1-10)

After purchasing, click `View my resources`,

<img src="/zh/3.0/ide/layapackage-pluginimport-1-11.png" alt="1-11" style="zoom: 50%;" />

(Figure 1-11)

You can jump to the purchased resources page, and all the purchased resources are here.

<img src="/zh/3.0/ide/layapackage-pluginimport-1-12.png" alt="1-12" style="zoom:50%;" />

(Figure 1-12)



## 2. Import and use

### 2.1 Resource store import

#### 2.1.1 Source code plug-in import

If you are importing a project source code plug-in like "Plane War Game Source Code",

<img src="/zh/3.0/ide/layapackage-pluginimport-1-4.png" alt="2-1" style="zoom: 40%;" />

(Figure 2-1)

Click to open in LayaAirIDE and click to open in the pop-up box.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-2.webp" alt="2-2" style="zoom: 50%;" />

(Animation 2-2)

If version 3.1 and above of LayaAirIDE is installed locally, clicking on it will open the IDE. In the purchased source code menu on the sidebar, there is the source code of the Aircraft Battle game that has been purchased.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-3.png" alt="2-3" style="zoom: 50%;" />

(Figure 2-3)

After selecting, click Download Template.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-4.png" alt="2-4" style="zoom: 50%;" />

(Figure 2-4)

After the download is complete, click Create Project to create an engineering project for this game.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-5.png" alt="2-5" style="zoom:50%;" />

(Figure 2-5)



#### 2.1.2 Common plug-in import

If it is other types of ordinary plug-ins, such as "level of detail reduction plug-in",

<img src="/zh/3.0/ide/layapackage-pluginimport-2-6.png" alt="2-6" style="zoom:40%;" />

(Figure 2-6)

It is a common plug-in. After clicking to open it in LayaAir IDE, you must first create a project in the IDE.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-7.webp" alt="2-7" style="zoom: 50%;" />

(Animation 2-7)

Then you will be prompted to import resources.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-8.png" alt="2-8" style="zoom: 80%;" />

(Figure 2-8)

If there is already an open LayaAir project before clicking on the resource store, you can directly import the resources, and the plug-in panel will be opened directly after importing.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-9.webp" alt="2-9" style="zoom:50%;" />

(Animation 2-9)



#### 2.1.3 Update plug-in

Another point to note is that if the merchant updates the resources in the resource store, the user needs to manually update the resources on the purchased resources page.

Taking the "LayaAIGC plug-in" as an example, you first need to check the update log, and then before clicking update, **developers are recommended to back up the old plug-in package themselves**, and finally click the update button and re-import the plug-in into the IDE to complete the update.

<img src="/zh/3.0/ide/layapackage-pluginimport-2-10.webp" alt="2-10" style="zoom: 67%;" />

(Animation 2-10)



### 2.2 Local import plug-in

If the user wants to import a resource package that he has saved before, he can click Import Resource Package under the Tools menu bar in the IDE. Note that the suffix of the resource package file name is `.layapkg`.

![2-11](/zh/3.0/ide/layapackage-pluginimport-2-11.png)

(Figure 2-11)

If the user stores the resource package remotely, he can choose to import the resource package from the network and fill in the remote address.



## 3. Video tutorial

Users can also watch the official video tutorial to complete the plug-in import: [LayaAir3.1 Resource Store Tutorial Collection](https://www.bilibili.com/video/BV1oQ4y1E7j3/?share_source=copy_web&vd_source=f3dd357b10b2bb3c4e1be310439eb5cd).










