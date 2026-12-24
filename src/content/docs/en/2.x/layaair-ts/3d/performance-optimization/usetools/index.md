---
title: "LayaAir 3D performance analysis tool"
description: "LayaAir 2.x tutorial on LayaAir 3D performance analysis tool."
slug: "layaair-ts/3d/performance-optimization/usetools"
---

> Engine \ IDE Version : 2.12       Update Date: 2021-04-19

In version 2.12 of LayaAir, the LayaAir engine has updated the performance analysis tool, which is integrated in LayaAirIDE and provides a simple performance viewing programme.

## 1. Overview of performance analysis tools

Game performance is very important in game development. It requires performance analysis tools, a performance analysis tool for Laya that can provide developers with time to take on some of the official key functions and a time to customize the time to take on one of the functions that is being developed to analyse the key Carton points at which the game is going to run, and ultimately to optimize performance, a tool that is integrated within IDE and can be easily analysed for PC, Andre, iOS, and small game platforms.

Particular attention is paid here to the fact that performance analysis tools need to be used in either the LayaAir version 2.12 or higher versions.

## #2, how to open and connect performance analysis tools

## #2.1 How to use performance analysis tools

### #2.1 Introduction of performance analysis library

Developer needs to press F9 for project settings interface in IDE

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-1-7e9c0b94.png) 

Next found in the library setup

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-2-66a1a58e.png) 

By pressing the F8 re-lined code, the performance analysis tool library will be introduced.

### #2.12 Open performance analysis tool page

Click the top left IDE icon to find the toolbar in the dropdown menu and find a performance analysis tool in the sub-list

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-3-ab10d22d.png) 

The performance analysis panel will appear after clicking.

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-4-5039d5cd.png) 

### #2.13 Code connection tool

In the code, we need to use the code to turn off or close the performance analysis tool.

```typescript
//Setup Performance Analysis Tool
Laya.PerformancePlugin.setPerformanceDataTool((Laya as any).PerformanceDataTool.instance);
//Start performance analysis.
Laya.PerformancePlugin.enable = true;
// When the project address is an outer network or embedded in another application (e.g. a micro-mail game), the local area network of the machine where the performance analyser is located is set.
// (Laya as any). PerformanceDataTool.setDataExportHost('LANip, e.g. 10.10.20.25');
//Turn on performance data transfer (no use without opening the performance analyser)
Laya.PerformancePlugin.enableDataExport = true;
```



### 2.14 Analysis of data in tools

Enable start-up recording in open performance analysis tools to get real-time performance data

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-5-d7799890.png)



## #2.2 Introduction to the performance analysis tool panel

Performance analysis tools can be divided into four small blocks, data selection areas, functional areas, curve analysis areas, frame analysis areas

### #2.2.1 Data selection

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-6-1c7b9800.png)

In this area, you can choose the performance curve you want to see. The list shows the code function categories in the performance analysis group you are looking at, as well as the colours in the curve analysis area. The following two figures show the performance curves in the Laya3D physics and in the Laya3D render.

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-7-c828a45d.png)![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-8-64d6d153.png)

You can also control the display and hiding of this feature block in the chart by clicking on the color in the list on the left, so that you can see the curve of this data separately.

### #2.2.2 Functional area

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-9-a00c3566.png)

#### Start recording/stop recording

When the data start to transmit, we can click to start recording, to get the tool to receive the data transfer and to analyze it in real time, and then click on this button to stop the data reception, and then analyse the data that has been accepted in detail.

#### Save/open

Save function saves the received data as a file, then uses the open function to import the data when needed

#### Device Selection

When you run this project simultaneously, you can analyze it in the device selection area, e.g., you can also select the device in the little game platform, the browser platform opens the item that opens the performance analysis transfer function, and you can select the device you need to analyse in the device selection area list.

### #2.2.3 Curve Analysis Area

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-10-586a15a0.png)

#### Curve display area

In this area, the performance analyser shows a performance curve for the method listed in the data analysis area, can see roughly changes in performance over time, and the time of performance. The tool also provides 30 frames, 60 frames of time line to facilitate the developers ' general performance impression of the functional blocks they are looking at. The higher the curve, the poorer the performance.

#### Frame Data Selection

Frame data selection areas can select a range, how many frames are selected, and the curve display areas can change accordingly

#### Single frame analysis area

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-11-af4badd5.png) 

#### Frame Data Selection

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-12-c9fafdf9.png)

You can select in the data analysis an interest in a frame or an area block to view the data

#### Frame time display area/cake map analysis area

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-13-11746a8d.png) 

Data analysis area allows a specific analysis of the actual occupancy time per functional block and the percentage of it

More visualization of the area of the pie charts shows the proportion of occupancy per functional block



## 3. Introduction to the simple analytical tool panel

Sometimes, for convenience, developers may simply want to understand the performance of a function, and for this reason, we have also prepared simple performance analysis for developers, which does not require IDE, nor does it need to bind analysis tools, and which can be shown directly on the rehearsing panel with a few lines of code.

```
        //Setup Performance Analysis Tool
        Laya.PerformancePlugin.setPerformanceDataTool((Laya as any).PerformanceDataTool.instance);
        //Start performance analysis.
        Laya.PerformancePlugin.enable = true;
        //Analyse PerformancePlugin.PERFORMANCE_LAYA_3D performance block
        PerformancePlugin.showFunSampleFun(PerformancePlugin.PERFORMANCE_LAYA_3D)
```

This will show performance analysis panels on the panel, as shown in the figure below.

![img](/zh/2.x/layaair-ts/3d-performance-optimization-usetools-14-81d343fb.png) 

Here, the white curve above is the time that each frame actually consumes, and the color curve below is the time spent on the performance block that is called for in the ShowFunSampleFun function, the green line is 60 frames of time, the red line is 30 frames of time, and we can tell by simple analysis which function is causing performance pressure.

## 4. Custom performance analysis

In order to make it easier for developers to test the modules they want to test, we provide the developers with a powerful custom function.

First, we have to bind our performance development tools.

```typescript
//Setup Performance Analysis Tool
Laya.PerformancePlugin.setPerformanceDataTool((Laya as any).PerformanceDataTool.instance);
//Start performance analysis.
Laya.PerformancePlugin.enable = true;
```

## 4.1 Use tools to get call times for a function

We want to know the exact call time for the UpdateAllScripte function, and we can do it the way we do it.

```typescript
update(){
    //Start Record Call
    Laya.PerformancePlugin.begainSample("updateAllScript");
    UpdateAllScripte()
    //Call for calculation of end of session
    let time = Laya.PerformancePlugin.endSample("updateAllScript");
    //This time here is the amount of time that this call takes.
    console.log(time);
}
```

We just need a simple call to beginSample endSample to record the call time for the function, and if you call several times in each frame, you repeat the call time, which you can also count in the performance analysis tool.

It can also be analysed using a simple performance analysis tool using a showFunSampleFun ("updateAllScript").

## 4.2 Custom analysis of data using performance analysis tools

The developers want to use an analysis tool to directly analyse the proportion of a function that each module uses, and our tools also provide functionality to make it easy for developers to achieve, looking directly at the code below.

```typescript
//In this example we want to see the performance analysis of UpdateAllScripte, Render, ReSiteState.
update(){
    //Start Record Call
    Laya.PerformancePlugin.begainSample("Update");
    
    Laya.PerformancePlugin. begainSample("Update/updateAllScript");
    UpdateAllScripte();
    Laya.PerformancePlugin.endSample("Update/updateAllScript");
    
    Laya.PerformancePlugin. begainSample("Update/Render");
    Render();
    Laya.PerformancePlugin.endSample("Update/Render");    
    
    Laya.PerformancePlugin. begainSample("Update/Render");
    ReSiteState();
    Laya.PerformancePlugin.endSample("Update/Render");    
    
    Laya.PerformancePlugin. endSample("Update");
    //This time here is the amount of time that this call takes.
    console.log(time);
}
```

Yes, we will automatically group and record values according to the path and show in the performance analysis tool that it is easy for developers to organize their own performance analysis blocks.
