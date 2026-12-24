---
title: "Supermance compliance plugin"
description: "The performance compliance plugin is used to detect the performances of the LayaAir project while it is running. Developer requires first to install the plugin in the IDE, then to log in to the backend platform, and finally to access the plugin in the LayaAir project, in accordance with steps in the document."
slug: "ide/layapackage/enterprise/performanceanalysis"
---

The performance compliance plugin is used to detect the performances of the LayaAir project while it is running. Developer requires first to install the plugin in the IDE, then to log in to the backend platform, and finally to access the plugin in the LayaAir project, in accordance with steps in the document.

At the time of use, all the performance reports are sent to the server for resolution and end up displaying Stanistics on the backend platform.

Using this plugin, the developer can easily access information such as CPU, memory, resources, rendering, UI at the time of operation and make recommendations for optimization on the back-end platform.

<span id="一安装与接入"></span>

## I. Installation and access

<span id="11-安装插件"></span>

### 1.1 Installation Plugins

As shown in Figure 1-1, the package manager at LayaAir-IDE is equipped with a performance plugin.

![1-1](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-1-1.png)

(Figures 1-1)

<span id="12-登录后端平台"></span>

### 1.2 Login backend platform

Click on the backend platform at [Here.](https://layame-1251285021.cos.ap-shanghai.myqcloud.com/maker_union/master-asset/performance/index.html#/home).00] and enter the backend interface, as shown in figure 1-2.

![1-2](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-1-2.png)

(Figures 1-2)

<span id="13-项目中接入插件"></span>

### 1.3 Access Plugins in Projects

In the project entrance, call the interface and initialize the plugin.

> The project entry here refers to the place where the project is to be implemented first after the engine has been initialized. Reference document [Project Entry Notes](/basics/ide/entry/).
>
> The developer can set up a special script tool for initialization and configuration of the perfect profile tool.

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    @property(Number)
    public projectId: number = 23;

    private perfMain: LayaPerf = new LayaPerf();

    onEnable(): void {
        this.perfMain.init(this.projectId);
    }
}
```

`projectId` Use the project id assigned to the project from the backend, as shown in Figure 1-3, where the value of the id is visible at the back end interface.

![1-3](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-1-3.png)

(Figures 1-3)



<span id="二工具的使用"></span>

## II. USE OF INSTRUMENTS

<span id="21-录制"></span>

### 2.1 Recording

The performance program plugin is used for running items, and when running, the game has a recording button on the top left corner. Click on a round recording button, as shown in figure 2-1, with a hint window as shown in figure 2-2 and start recording performance by clicking on " OK ".

![2-1](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-2-1.png)

(Figure 2-1)

![2-2](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-2-2.png)

(Figures 2-2)

When recording starts, click on the "auto-test" button, the system will automatically turn on/off key indicators (light, shadow, camera, physics, particles, etc.) and auto-test them. And when recording, the recording button will turn into a square as shown in figure 2-3, and if you want to stop recording, click on the square button will stop recording.

![2-3](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-2-3.png)

(Figures 2-3)

<span id="22-上传"></span>

### 2.2 Upload

Stops recording and the dialogue box for uploading the results is ejected, as shown in figure 2-4.

![2-4](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-2-4.png)

(Figures 2-4)

Click on the Upload button to upload the recorded files into the server.

> Notice:
>
> For each upload, the number of times used is consumed, and the remaining number of times used can be viewed in [Backend Platform](https://layame-1251285021.cos.ap-shanghai.myqcloud.com/maker_union/master-asset/performance/index.html#/home).
>
> When the recording is completed, if the click is "cancelled", the results will not be uploaded and the number of times used will not be consumed.

<span id="23-查看报告"></span>

### 2.3 Access to reports

Upload, refresh the backend interface, and the corresponding recording report can be seen on the project page.

> If the mouse is unable to click on the report, it is indicated that the report is being analysed and the page is being updated at a later stage, and the corresponding report will be displayed normally.

![2-5](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-2-5.png)

(Figures 2-5)



<span id="三功能说明"></span>

## Functional description

<span id="31-性能总览"></span>

### 3.1 Performance overview

The performance summary gives an overall analysis of the recording process. You can see the mean or peak of the parameters during the test process. As figure 3-1 shows, you can see the suggestions for optimisation by clicking on the "? " icon.

![3-1a](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-1a.png)

![3-1b](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-1b.png)

(Figure 3-1)



<span id="32-区间概况"></span>

### 3.2 Overview of the Zones

Usually used to mark performance costs for a certain period of time. For example, different levels or user-defined periods. When the statistics are completed, the performance costs of this analysis can be seen on the back-end "inter-zone profile" page, as shown in figure 3-2.

![3-2](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-2.png)

(Figures 3-2)

The achievement of inter-district statistics requires two APIs:

`section_begin(tag: string): void;`: The regional statistics begin and are displayed to the inter-district profile on the back-office page. The parameter Tag is the statistical identifier.
`section_end(tag: string): void;`: End of regional statistics, entry of tag parameters like section_begin, representing end of inter-district statistics.

The following codes may be used:

```typescript
    //Execute when component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        this.perfMain.init(this.projectId).then(res =>{

            Laya.timer.once(8000, this, () => {
                this.perfMain.section_begin("MainSection1");
            });
            Laya.timer.once(9000, this, () => {
                this.perfMain.section_end("MainSection1");
            });
            
        });
    }
```

The recorded data are available by clicking on "Looking for details", as shown in figure 3-2 above.



### 3.3 CPU

The performance of the CPU was analysed at the time of the project operation.

![3-3](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-3.png)

(Figures 3-3)



<span id="34-内存"></span>

### 3.4 Memory

The RAM peaks were analysed and the total number of memory hours at all times was analysed.

![3-4](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-4.png)

(Figures 3-4)



<span id="35-重点模块"></span>

### 3.5 Focus modules

This module analyses the main modules of the game, including: Rendering Module, Physics Module, Animation Module, Loading Module, Particle System, Shader, ui Module.

![3-5](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-5.png)

(Figures 3-5)

`渲染模块`: The main analyses are the total average time spent on rendering, the average time spent on non-transparent rendering, the average time spent on semi-transparent rendering, and the average time spent on post-processing rendering.

`物理模块`: The peaks of StanicRigid Body, DynamicRigidBodi, can be viewed.

`动画模块`: Includes the average of animated updates time, and the average of bone updates time.

`加载模块`: The peaks of web-based resource requests are shown.

`粒子系统`: Analysis of the number of shurikenParticle, shurikenParticle.

`shader`: Has a Shader peak time, a Shader peak number analysis.

`ui模块`: UI-recording time mean (ms) and UI DrawCall.

> Click on the corresponding icon '? ' to view the suggestions for optimization, and the data statistics for the modules are presented in the form of a line chart.



<span id="36-资源"></span>

### 3.6 Resources

Resource statistics contain texture resources and geometric data.

![3-6](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-6.png)

(Figures 3-6)

`纹理资源`: Major statistics are given on the texture memory, the number of persons, and the RederTexture.

`几何数据`: Includes data from top cache and index cache.



<span id="37-图形"></span>

### 3.7 Graphics

This module is mainly based on various DrawCall statistics.

![3-7](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-7.png)

(Figures 3-7)



<span id="38-自动化测试"></span>

### 3.8 Automation testing

In Section 2.1, when recording is started, click on the automated version post.

![3-8](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-8.png)

(Figures 3-8)



<span id="39-自定义数据"></span>

### 3.9 Custom Data

This module is usually used for statistical analysis of user-defined data. The data is divided into "time-spacing data" and "numeric data". Each frame is counted.

`时间间隔数据`: This is generally used to measure the time of execution of a function (CPU time). For example, the time taken per dye.

`数值数据`: Generally used to measure each frame, the value of a given data. For example, the number of triangles per dye.

When used, you need to register the label before you can count the data:

<span id="391-注册标签"></span>

#### 3.9.1 Registered labels

First of all, the labels to be used for registration. For efficient data compression, the registration labels are provided separately:

`regTimeTag(tag: string[]): void;`: Label of data on the interval between registrations.

`regValueTag(tag: string[]): void;`: Label of registered numerical data.

Two API parameters tags can register multiple labels.

The following examples are used:

```typescript
    onEnable(): void {
        this.perfMain.init(this.projectId).then(res =>{
            this.perfMain.regTimeTag(["time1","time2"]);
            this.perfMain.regValueTag(["value1","value2"]);
        }); 
    }
```



<span id="392-数据统计"></span>

#### 3.9.2 Data statistics

Once the label is registered, the data can be counted.

**(1) Time-spacing data statistics**

`perf_begin(tag: string): void;`: Custom time-consuming performance statistics started with adding before code block that needs to be counted.

`perf_end(tag: string): void;`: Custom time-consuming performance statistics are completed and added at the end of code block for statistics.

The parameters of two API tags are time labels when the labels regTimeTag are registered in 3.9.1.

The following examples are used:

```typescript
    onUpdate(): void {
        this.perfMain.perf_begin("time2");
        const targetDuration = 2; // Target duration (ms)
        const startTime = performance.now(); // Use high performance time tags

        // A simple counting loop that uses CPU time
        // The initial value and the size of the increment may need to be adjusted to match the execution time of about 2ms
        let count = 0;
        while (performance.now() - startTime < targetDuration) {
            count++;
        }
        this.perfMain.perf_end("time2");
    }
```

After recording, the back end statistics are shown in the figure below.

![3-9-1](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-9-1.png)

(Figures 3-9-1)



**(2) Mode of numerical data statistics**

`perf_value(tag: string,value: any): void;`: The parameter tag is the data label when the labels regValueTag are registered in 3.9.1. The parameter value is the value of the data to be counted.

The following examples are used:

```typescript
    onUpdate(): void {
        const targetDuration = 2; // Target duration (ms)
        const startTime = performance.now(); // Use high performance time tags
        // A simple counting loop that uses CPU time
        // The initial value and the size of the increment may need to be adjusted to match the execution time of about 2ms
        let count = 0;
        while (performance.now() - startTime < targetDuration) {
            count++;
        }

        this.perfMain.perf_value("value1", count);
    }
```

After recording, the back end statistics are shown in the figure below.

![3-9-2](/zh/3.2/ide/layapackage-enterprise-performanceanalysis-3-9-2.png)

(Figures 3-9-2)



















