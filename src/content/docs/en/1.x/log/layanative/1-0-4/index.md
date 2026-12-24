---
title: "1.0.4 Updates"
description: "LayaAir 1.x documentation for 1.0.4 Updates."
slug: "log/layanative/1-0-4"
draft: true
---

##### The bugs of the program were repaired due to document irregularities.
##### When the start of the proceedings was repaired, the multi-twice led to the brash bug.
##### 3. Memory leaks from playing ogg sound have been repaired.
##### The function name of ConchMarket was modified to avoid the iOS audit mechanism.

|Old Function Name | New Function Name |
|---|---|    
| recharge | cz |
| setChargeInfo| setCZInfo |

##### 5. Support the launch of projects in the json way.

For example, start the project using the following json files:


```
{
    "scripts": ["temp1.js", "temp2.js"],
    "screenOrientation": "landscape"
}
```

Meaning of parameters:

|Parameters|Meaning|
|--|--|
|scripts|js file to load on project startup|
|screenOrientation|Setup for horizontal screens|

Among them, the values used by screenOrganization are as follows:

|Value|Screen Orientation|
|--|--|
|landscape|Screen|
|portrait|Screen|
|sensor_♪ Landscape or SensorLandscape ♪|Screen (both sides)|
|sensor_"portrait or Sensor Portrait."|Screen (both sides)|

Note: The initial DCC update is problematic. If you download a problematic version, you can build the project interface at the IDE native, click on the "... " button to the templace directory, delete the downloaded files, and then re-download them.
