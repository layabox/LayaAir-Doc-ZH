---
title: "Technical guide to the upper bytes to beat the little game"
description: "LayaAir 2.x tutorial on Technical guide to the upper bytes to beat the little game."
slug: "minigame/bytedance"
---

>  Date：2021-01-13

Little games have come to this day and there is no need to explain in the game business what little games are.

As one of the mainstream platforms of the small game camps, the byte-beating game has a core flow entrance of today ' s headlines, tremors, and top-of-the-day headlines, which has helped a large number of game developers to gain very significant benefits.

This section deals with the processes associated with the upper shelf and hopes to provide guidance and shelter to developers who have not yet joined the byte-beating little game platform.

[TOC]

## #1 Using the LayaAir engine to develop

The basis for the down- and downloading of IDEs and engine development is not described here.

If you are new to LayaAir, start with the [2.x tutorials](/docs/en/2.x/).

This section begins directly with the project in LayaAirIDE.

## 2 byte byte to spin small game items with LayaAirIDE

Starting with version 2.7.1 of the LayaAir engine and IDE, the engine and IDE have completed the match to the byte beat little game.

This allows developers to complete the project with the LayaAir engine and to publish the suitable byte punctuation of the little game items via the LayaAirIDE key.

Use a steady version of LayaAir engine greater than 2.7.0, and IDE version.

After the development, click on the release button in LayaAirIDE, in the popup project window,`Publish Platform`Selection`Byte beat little game`as shown in figure 1-1.

![Figure](/zh/2.x/minigame/bytedance-1-1-bcbbc35a.png) 

(Figures 1-1)

Other common publishing features are not presented here, and ununderstood developers can click on the help button on the right side of the release platform to view the use of the document.

When configured for general distribution, be careful to select a small game screen direction, by default`Screen`Options settings, if the game is a screen game, change to`Screen`option. Last click`Publish`button, as shown in figure 1-2. You can enter the final release progress process, as long as it is complete.

![Figure 2](/zh/2.x/minigame/bytedance-1-2-b5b77015.png) 

(Figures 1-2)

To complete the above steps, we can see that, through LayaAirIDE, we basically publish a project project project with a suitable byte to beat a little game.

The project eventually needs to be imported into the byte-beat developers ' tool to debugger and mount the little game environment.

> # Old project attention #
>
> When the LayaAir engine is a version below 2.7.1, the byte beat little game needs to be upgraded to fit. Some developers think it is enough to upgrade the IDE version only. In fact, the IDE upgrade does not automatically change the engine library version, and it is important to remember that the manual engine pool is changed.

## 3. Development of byte game pre-prepared

### #3.1 Access documents, create accounts, download tools

In the case of first contact bytes, it is recommended to read the byte beat applet document, familiarize with the access process of small games, complete the developers ' platform account registration and download the developers ' tool.

Byte beat little game access guide:

[https://microapp.bytedance.com/docs/zh-CN/mini-game/introduction/plugin-reference/registration/](https://microapp.bytedance.com/docs/zh-CN/mini-game/introduction/plugin-reference/registration/)

Bytes beat developers tool:

[https://microapp.bytedance.com/docs/zh-CN/mini-app/develop/developer-instrument/developer-instrument-update-and-download](https://microapp.bytedance.com/docs/zh-CN/mini-app/develop/developer-instrument/developer-instrument-update-and-download)

### #3.2 Apply for minor game creation privileges

If the developers simply create a developers platform account, they download the byte-jumping little game developers tool. Even if a small game item is recorded and created in the developers tool, it is not possible to debug and upload a small game item. Every small local game item corresponds strictly to the platform ' s development rights.

#### First game created

For developers who create small games for the first time, the byte game platform uses an audit system to avoid creating a garbage account.

So, you have to click.`Create a small game`, in the popup application creation window, point more`Applications`, as shown in figure 2-1, to apply for the byte-jumping minor game privileges.

![img](/zh/2.x/minigame/bytedance-2-1-aa878f5b.png) 

(Figure 2-1)

In the interface for the first application, we need to fill in the little game information to be created, as well as the developers' corporate information and the little game experience link, and then click on the application, as shown in Figure 2-2. Wait for the byte beat to pass.

![2-2](/zh/2.x/minigame/bytedance-2-2-96b46fa8.png) 

(Figures 2-2)

> In the case of individual developers, the name of the company may be filled in the name of the developer.

#### Not for the first time

It is not the first time that a small game is created if it is actually created with its own account and applied for clearance through a small game.

As a collaborator's account, no matter how many bytes of debugging permissions for the development of small games are available, they are still considered to be the first to create a small game when creating a new little game item.

For developers who have passed a little game audit, create a small game again, the process becomes much simpler, and just fill out the small game name and contact information, as shown in figure 2-3.

![img](/zh/2.x/minigame/bytedance-2-3-685b8ba8.png) 

(Figures 2-3)

### #3.3 Add collaborators

If a little game creation audit is passed, multiple members of the team are required to debug and develop the project, which can be beat by the byte of the Applet Developer platform`Teamwork`And in the columns,`Collaborators`Area Click`Add`To allocate the competencies of the collaborators, as shown in figure 3, the collaborators could also be involved in the debugging and uploading of the project.

![3](/zh/2.x/minigame/bytedance-3-a49fc04c.png) 

(Figure 3)

## 4. Import to byte beat developers tool

Since we have a complete byte-jumping little game project released through LayaAirIDE, there is no need to create a small game item by byte-jump developers ' tool.

Complete the preparatory work mentioned above by opening byte the Developer tool and login, and click directly in the default little game field below right`Import`buttons, as shown in figure 4-1, just import the byte beating little game items published by LayaAirIDE.

![img](/zh/2.x/minigame/bytedance-4-1-55427f9c.png) 

(Figure 4-1)

> Bytes beating small game items after distribution by default in `Project Development Directory\release\bytedancegame`

The tool interface for importing bytes to beat small game projects is shown in figure 4-2.

![img](/zh/2.x/minigame/bytedance-4-2-061fc505.png) 

(Figures 4-2)

> The byte version of the Developer Tool in Figure 4-2 is 3.0.4 and the other versions of the interface will be subject to their respective versions if they differ.

Developers typically perform PC debugging, real machine debugging, little game engineering configuration, uploading small games, etc. in this tool.

## 5. Preview and debugging

The preview and debugging are by default possible in the Developer ' s tool, which is essentially the same as in the Chrame environment. For example, if you use some real-time environments, such as texture compression resources, or if you want to use real machines for previewing and debugging.

Click in Developer Tool`Preview`, the bytes that are compiled will generate two-dimensional codes for the little game, as shown in figure 5-1. The use of headline APP (versions 7.2.9 and above) is a real machine preview.

![img](/zh/2.x/minigame/bytedance-5-1-50c688a8.png) 

(Figure 5-1)

If the 2-D code of the small game is not generated and pops at the bottom of the developers tool`"You do not have permission to preview the current applet..."`. The developers do not complete the permission process above, either by completing the request for creation of a small game or by adding the permissions of the collaborators to the creators of the small game.

![img](/zh/2.x/minigame/bytedance-5-2-84bb6206.png) 

(Chart 5-2)

Debug on real machine by clicking on top right corner`...`Pop the bottom panel and click again.`Open debug`. As shown in figure 5-3.

![img](/zh/2.x/minigame/bytedance-5-3-745f0e19.png)  

(Figures 5-3)

## 6. API with access bytes to beat small games

In addition to the engine-fit game API, the upper rack byte beats the little game platform and usually requires access to advertising, payment, login, screen and sharing, and so on.

Especially the video screen function, which is one of the bytes of the little game, has a better user-flux effect. We use API as an example to describe the access process, and other APIs, the developers can explore it.

> It is recommended that the screen points be located where there is no repetition and that the same or similar video sharing be less effective.

First, we find the API associated with the recording screen in the byte beat applet document, as shown in figure 6-1.

![img](/zh/2.x/minigame/bytedance-6-1-a334dae5.png) 

(Figure 6-1) 

The links are:

https://microapp.bytedance.com/docs/zh-CN/mini-game/develop/api/media/screen-recording/tt-get-game-recorder-manager/

In using API, because there is no local local script library for byte game API. So, to be correct when developing, we need to create a name file for the byte beat API under the Libs directory of the Layair project, for example.`tt.d.ts`as shown in figure 6-2.

![img](/zh/2.x/minigame/bytedance-6-2-83ea438d.png) 

(figures 6-2)

Preparation`tt.d.ts`The way a reputational file is prepared, if not, by reference to the LayaAir network:

[Preparation of d.ts statement paper](/layaair-ts/ide/code-mode/d-ts/)

Prepared`tt.d.ts`After the fame file, we can use the byte API in the project.

> It is important to note that, since bytes beat small games API can only operate in bytes beat small games environments, API needs to be used with environmental judgement and cannot run directly in browser environments.

The following TS example code is used for video API:

```typescript
/**
 * This example omits a number of codes and shows only the basic process from api to interface use
 */
import Browser = Laya.Browser;
export default class GameRecorderMgr {
    /**Screech examples**/
    private _recorder: any;
    static _instance: GameRecorderMgr;
    /**Video address**/
    private _videoPath: String = "";

	constructor() {
        GameRecorderMgr.instance = this;

      //Determines whether the screen object has been initialized
        if (!this._recorder) {
            //Determining whether or not to be a byte game environment
            if (Browser.onTTMiniGame) {
                //Initialize screen objects
                this._recorder = tt.getGameRecorderManager();
            }
        }
    }   

    static get instance(): GameRecorderMgr {
        if (!GameRecorderMgr._instance)
            GameRecorderMgr._instance = new GameRecorderMgr();
        return GameRecorderMgr._instance;
    }
    
    /**
     * Start Recording
     * The developers can call this method at any point they want to record the screen.
     * @param data{ duration:60} 
     * The 60 is an automatic 60-second stop.
     * API defaults to set a maximum of 300 seconds. If not, the defaults are 10 seconds.
     */
   start(data: any = { duration: 60 }): void {
        //Determining whether or not to be a byte game environment
        if (Browser.onTTMiniGame && this._recorder) {
            //Start recording screen, set the length of time
            this._recorder.start({
                duration: data.duration
            });

            //Listen to screen start event
            this._recorder.onStart((res)=>{
                console.log("录屏开始 res:" + JSON.stringify(res));
            });

            //Listen to Screen Errors
            this._recorder.onError((errMsg)=>{
                console.log("录屏错误 errMsg:" + errMsg);
            });
        }
	}
    

    /**
     * Stop the recording.
     * Developers are willing to adjust the method when they do not want to record it. For example, role deaths or closure
     */
   stop(): void {
        if (Browser.onTTMiniGame && this._recorder) {
            //Listen to the screen to close the event and get the resulting video address when it stops.
            this._recorder.onStop((res) => {
                console.log("录屏结束 res.videoPath:" + res.videoPath);
                //Set Video Address Path
                this._videoPath = res.videoPath;
            });            
            
            //Actively stop recording
            this._recorder.stop();
        }
    }
    
    /**
     * Share Video
     * Actively share videos, such as when the role dies or when the break-in ends
     * We have to stop recording and get the video address before we can get to that method.
     */
    shareVideo(): void {
        if (Browser.onTTMiniGame && this._videoPath) {
            tt.shareVideo({
                videoPath: this._videoPath,
                title: "测试分享的标题",
                success() {
                    console.log("分享成功");
                },
                fail(e) {
                    console.log("分享失败");
                },
            });
        }
    }
}
```

So the API process for access to byte games is completed, so the developers can go back and forth to the other APIs.

## Seven, bring it up

When you complete the API access to the byte game, you also complete the real machine debugging. You can then submit the frame byte by beating the Developer tool.

Submits the step by clicking on the upload button in the tool, filling the popup window page with the line version number, updating the log, and clicking on the confirmation, as shown in figure 7-1.

![img](/zh/2.x/minigame/bytedance-7-1-3b046953.png) 

(Figure 7-1)

The interface compatibility test is then confirmed and uploaded. 

After uploading successfully, you want to go to the bytes of the web page to beat the small developers platform and choose to enter a relative small game.

> Website:https://microapp.bytedance.com/applist

After entering the backstage of the corresponding little game,`Version Management`bar, you will see the submitted test version, click`Submitted for review`As shown in figure 7-2, you can enter the audit process.

![img](/zh/2.x/minigame/bytedance-7-2-5eab3221.png)  

(Figures 7-2)





## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
