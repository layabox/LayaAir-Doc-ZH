---
title: "A guide to the distribution of resources."
description: "LayaAir 2.x tutorial on A guide to the distribution of resources.."
slug: "minigame/taobao/subpack/fenbao"
---

> ***author：LZY update：2021-3***



## I. Determining whether subcontracting is required

Before we intend to subcontract, there is a need to analyse whether there is a real need for subcontracting in our projects, and here you can judge whether subcontracting is necessary in the light of the following recommendations.



## Use advice

1. This function is recommended for small, larger program items, or for JS execution time.
2. The master package retains only the most commonly used core pages (first page, tabbar page and other public resources), places pages that are not frequently used in the small program in multiple sub-contracts, loads only the main package on start-up, downloads subcontracts as required, and does not download the entire package once to increase the start of the first page.
3. For interactive sub-procedures of types containing a large number of resource files, the resource files can also be subcontracted, and then the sub-contracting resources can be added to the user experience by calling the my.load SubPacage interface.
4. This function is recommended if the small program is developed in collaboration with different teams.
5. The maximum limit for a small program is 2M, which can be optimized by removing some unnecessary dependent packages, or by loading some pictures from the server remotely to reduce the size of the package. The above means have been tried and still exceed the size limit, and can be subcontracted using a small program.
6. It is hoped that you will read the parcels of the treasures carefully before you start the subcontracting, which is linked to the following:[We'll load the swab.](https://open.taobao.com/docV3.htm?spm=a219a.7386797.0.0.7f6c669aQkYiVg&source=search&docId=119146&docType=1#ss2)



## ii. Method of sub-contracting

## 1 IDE preparation

### #1.1 Subcontracting of pages

In subcontracting, we need to be aware that we need to create the same sub-root folder name as the sub-folder in advance of the project bin folder. When there are multiple subfolders, we need to write sub-sub-contracting names and configuration file names under the self-subcontract, to be connected with the middle with the " / " number, and each sub-subcontract name is separated by a comma in English.

Example:

![](/zh/2.x/minigame/taobao-subpack-image-5-a8a4f78c.png)  

------

![](/zh/2.x/minigame/taobao-subpack-image-6-13ff5f9d.png)

 

------

![](/zh/2.x/minigame/taobao-subpack-image-7-e2c2b464.png) 





### #1.2 Resource subcontracting

We need to be careful before subcontracting resources. In the subcontracting options on the release panel, we need to create our own new folders in advance of the project bin folder with the same name as the subcontract root folder.

For example, in the release panel we use the name "Packages" in the root folder, and then in the bin folder we should create a new "Packages" resource file with the same name.

Example:

<img src="/zh/2.x/minigame/taobao-subpack-image-1-90f30802.png" style="zoom: 50%;" /> ![](/zh/2.x/minigame/taobao-subpack-image-2-e939bd5d.png) 



> **`Subfolders are not required to be filled in when resources are subcontracted, so even if they are filled in, the application is ignored when it is running`**
>
> **`Subcontracting of resources and sub-contracting of pages are only possible one option in the work`**



## #2 Configure Subcontracting Method

### #2.1 Subcontract page

The sub-contracting of the page is suitable for a small program with a larger number of pages, and the packaging layer is responsible for loading the sub-contract at a reasonable time, without the developers being required to load it on their own initiative.

A list of sub-programmes for a pavilion page is given below:

```
├── app.acss 
├── app.js 
├── app.json 
├── packageA 
│     └── pages 
│             ├── page1 
│             └── page2 
├── packageB 
│     └── pages 
│             ├── page3 
│             └── page4 
└── pages  
      ├── common  
      └── index
```

We're already in LayaIDE. `app.json` File `subPackages` The field indicates the sub-contracting structure of the sub-process:

```
{  
    "pages": [  
      "pages/index",
      "pages/common"  
    ],  
    "subPackages": [  
      {  
        "root": "packageA",
        "pages": [  
           "pages/page1",  
           "pages/page2"  
        ] 
      }, 
      {  
        "root": "packageB", 
        "pages": [ 
           "pages/page3",
           "pages/page4"
        ]  
      } 
   ] 
}
```

`subPackages` The field is configured as follows:

![](/zh/2.x/minigame/taobao-subpack-image-4-dcd5006f.png)



Developers need to load sub-contracts and resources themselves. 

```
onConfigLoaded(): void {
		Laya.stage.on(Laya.Event.CLICK, this, this.toPage2)
	}
	
	toPage2(): void {
		my.redirectTo({
			url: "/subpackage1/page2/index",
			success: function () {
				console.log("success")
			},
			fail: function (err) {
				console.log("2222", err)
			}

		})
	}
```

Note: When loading resources, add '/ 'before subfolder name.



### #2.2 Resource subcontracting

The resource subcontracting process is suitable for a larger number of pages, and the packaging layer is responsible for loading the subcontract at a reasonable time, without the developers being required to load it.

A list of sub-programs for the subcontracting of resources for treasures is given below:

```
├── app.acss 
├── app.js 
├── app.json 
├── packageA 
│     ├── xxx1.png 
│     └── xxx2.png 
├── packageB 
│     ├── yyy1.png 
│     └── yyy2.png 
└── pages  
      ├── common  
      └── index
```



We're already in LayaIDE. `app.json` File `subPackages` The field indicates the sub-contracting structure of the sub-process:

```
{  
    "pages": [ 
       "pages/index",  
       "pages/common"  
    ],  
    "subPackages": [ 
      { 
        "root": "packageA" // All you need to do is fill in root and call the name in the load sub-poppy.
      }, 
      {  
         "root": "packageB" 
      }  
    ], 
    "subPackageBuildType": "shared" //Yes.
}
```

> **Make sure you just fill in root in the subcontract interface and match the name in the load subapi.**

Yes. `mini.project.json` The document states the following:

```
"enableEnhancedBuild": true, // Yes.
"include":["packageA/**, "packageB/**" *// must
```

Developers need to load sub-contracts and resources themselves. 

```
my.loadSubPackage({  
    name: 'packageA',  
    success: (res) => {
        this.setData({
            subpackageReady:true
        })
        console.log("download success")
    },
    fail: function (res) {
        console.log(res)
        console.log("download fail")
    }
}) 
```



## iv. Subcontract construction

When the sub-configuration is completed, the developers need to use the PfD platform - > Project Configuration > Check "Initiating Applet Cloud Build"

> Note: small program cloud building must be ticked or subcontracting is not effective.

<img src="/zh/2.x/minigame/taobao-subpack-image-3-7d51285c.png" style="zoom: 67%;" />





## V. Subcontract size limit

- All sub-contracts of the entire program do not exceed the size of the sub-contract. **20MB**。
- Individual subcontracts or masters cannot be larger than **2MB**。
