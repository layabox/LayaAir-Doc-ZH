---
title: "Look for major object occupancy in the LayaPlayer environment"
description: "LayaAir 1.x documentation for Look for major object occupancy in the LayaPlayer environment."
slug: "layanative/memory-survey"
draft: true
---

In order to facilitate the developmenter ' s debugging of memory occupancy, the following version of LayaPlayer-0.9.6 uses regular script objects in memory, including information on: image, XMLTtpRequest, Sprite2D, graphics, context2D, particleTemplatate2D, XmlNode, etc.  

### One, how to open it

You can call the following functions in config.js:

```javascript
conch.config.enableMemorySurvey(true);
```

The position of config.js:  
``Android: Assets/scripts/config.js under the Engineering Directory  ``  
``IOS: Resources/Scripts/config.js under Project Directory``

**Caution: It needs to be turned off at the time of official release, as it will consume performance.**

### 2. How to use

The current occupancy can be printed as follows:

```javascript
conch.config.printAllMemorySurvey("");//参数为log写入的位置，如果写的是""，默认会写入cache目录下
```

After calling this function, you will generate memory Statis.txt under the appCache directory, and you will also print logs under the log window, printing logs as follows:

![](/zh/1.x/layanative/memory-survey-0-58607cc6.jpg)

The logs in the case show that two of the number of sprite 2Ds and one of the number of grphics are available.  
The last line is some memory pool information.  
Reserve texture manager size=128.00MB, // texture preset size  
Reserve atlas size=80.00 MB, / internal size  
Sound size= 0.06 MB, / wav occupied size  
Image no release yet=0 / / number of uncleaned image (not memory occupancy)  

Please refer to specific visible texture management and image relations[Memory Management](https://ldc.layabox.com/doc/?nav=ch-as-5-2-1)

**TIPS: Shows that the size and countSize in the log are estimated values and are inaccurate, mainly looking at the number of objects.**

### 3. Use in practice

The project is actually applied to make a button on the corner of the project to perform the printAllMemorySurvey function.  
For example, click on the login page to record the relevant information.  
Click on the main city and record the information.    
Click on the copy and record the information.  
Once back in the main city, click again to record the information.  

This allows for a comparison of whether any remaining nodes have not been removed after the entry and exit.
