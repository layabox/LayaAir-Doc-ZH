---
title: "Open Data Fields"
description: "Open domain is a closed, independent JavaScript field. In designing mini game, to make the game more funable, developer needs to achieve social play methods, such as high-line, inviting other players to fight in the game. These functions require privacy data for some players, but the C.O.S. does not provide them directly for security reasons."
slug: "ide/uieditor/uicomponent/opendatacontextview"
---

<span id="一开放数据域简介"></span>

## I. Overview of the open data field

Open domain is a closed, independent JavaScript field. In designing mini game, to make the game more funable, developer needs to achieve social play methods, such as high-line, inviting other players to fight in the game. These functions require privacy data for some players, but the C.O.S. does not provide them directly for security reasons.

![1-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-1-1.png)

Figure 1-1 Examples of high rankings

In this context, the CVD has designed the function of an open data domain, a closed, stand-alone JavaScript field. In this domain, the develpper can access and process some of the player's privacy data. The open data domain and the main field of play logic are isolated and can only communicate one-way from the main domain to the open data domain.



For a developer, knowledge of the following aspects is needed to use open data domains:

1. Create open data fields (add open data field view node to the scene and create open data field project files in items after build public)

2. Communications in the main and open data fields (message and player data from the main domain and receive them in the open data domain)

3. Open data field rendering (using the Canvas engine to render the data obtained onto the main and open data field shared share of shared Canvas)



<span id="二创建开放数据域"></span>

<span id="2-creating-an-open-data-context"></span>


## II. Creating an open data field

We can create it in the middle right of Hierarchy panel, or we can create an open data field in the small widget panel:

![2-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-2-1.png)



You can also create an open-data-context node using a script. Add a custom component script to the Scene2D node as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {
    //declare owner : Laya.Sprite3D;

    constructor() {
        super();
    }

    /**
     * Execute when the component is activated, all node and component are created and this method is executed only once
     */
    onAwake(): void {
        let opendata = new Laya.OpenDataContextView();
        Laya.stage.addChild(opendata);
        opendata.pos(100,100);
        opendata.size(500,500);
    }
}
```



With the successful creation of the open domain view node, we have just completed the engine-level workflow to be completed, and we have to complete the WeChat Mini Game level, the first step of which is to create an open domain project file.

Go to build public interface and click to generate open-area project templates on the WeChat Mini Game build page and then build:

![2-2](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-2-2.png)

Opens a good buld project folder where you can see an openDataContext folder, which is an open data field project file:

![2-3](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-2-3.png)

The engine-created open-area engineering file contains a directly operational example that can be opened by the developer in the WeChat Mini Game developer tool. The effect of the development of the data field can be seen, and we will be able to modify it on the basis of this example in the subsequent development process:

![2-4](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-2-4.png)

With regard to the option of generating open-area engineering templates, three points need to be noted:

1. Whether or not to tick this option does not affect the use of open data domain functions, a developer can create and develop an openDataContext folder itself.

2. If the openDataContext folder already exists in the output directory, the engine will not repeat this folder and the code will not be overwritten.

3. When this option is not ticked, the engine will remove the openDataContext folder from the output directory while building public.



<span id="三主域和开放数据域的通信"></span>

<span id="3-communication-between-main-domain-and-open-data-context"></span>


## III. COMMUNICATIONS IN THE MAJOR AND OPEN DATA AREAS

One of the main functions of the open domain is to create a high-level list, which is why we need to get player score, player header, nickname, etc. in the open domain. There are times when we also need to control open-areas in the home domain, all of which are mutually interactive. Here we can describe several modes of communication.



<span id="1postmessage和onmessage"></span>

<span id="1-postmessage-and-onmessage"></span>


### 1.postMessage and onMessage

The two methods are used for sending messages from the main domain to the open domain and for listening to messages from the open domain.

Add a custom code to the Scene2D node, set in the code set in the script as follows:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {
    
    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {
        //Get Open Data Fields
        //@ts-ignore
        const openDataContext = wx.getOpenDataContext();

        // Send messages to subdomains, developer can customise the content sent by key:value
        openDataContext.postMessage({
            text: "从主域发送的信息",
        });
    }

}
```



Open the last section of the open domain project file in the code editor, find the index.js file, and we can see in the init method of the file that the template has implemented the onMessage method and that the developer can do the logic in the onMessage itself.

![3-1-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-3-1-1.png)

The echo function of the onMessage method here prints the values obtained by this method, and we can run the item in the micro-mail developer tool and see the printed information.

![3-1-2](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-3-1-2.png)

> Note: Here we can see two printed messages because the engine also calls the postMesage method when it is running.



These two methods are generally used to send messages from the main domain to the open domain that require a timely response, such as open domain refreshing content after the main domain clicks on the button.



<span id="2setusercloudstorage和getfriendcloudstorage"></span>

### 2. SetUserCloudStorage and GetFriendCloudStorage

These two methods are used to write data for user-hosting data and to extract the host data of all current users who play with their friends. In general, the timing and need to use the game scores are often different, so we need to upload the data to the server and get the data from the server when needed. Here we will see how these two methods can be used.

First is the method for writing data setUserCloudStorage. Add the following code to a custom command screent on Scene2D node:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {

    //Execute when the component is activated, all node and component are created and this method is executed only once
    onAwake(): void {

        //Create a KVData array
        let KVDataList = [];

        //Add data to KVData array, setUserCloudStorage method supports the transfer of multiple sets of data at once
        for (let i = 0; i < 5; i++) {
            //Each data is an object that contains key and value two products.
            let KVData = {
                key: "test" + i,
                value: "" + i * 1000,
            }
            KVDataList.push(KVData);
        }

        /**
         * KVDataList: KV Data List
         * Access: Interface calls a successful echo function
         * Fail: Interface call failed echo function
         * Complete: Interface calls end-of-the-end echo function (call successful, fail will be executed)
         */
        //@ts-ignore
        wx.setUserCloudStorage({
            KVDataList: KVDataList,
            success: () => {
                console.log("数据保存成功")
            },
            fail: () => {
                console.log("数据保存失败")
            },
            complete: () => {
                console.log("执行调用结束回调")
            }
        });
    }

}
```



Then the getFriendCloudStorage method, which came to the index.js document on open data fields, implemented the getFriendCloudStorage method in the onMessage method, with the following modifications:

```typescript
function init() {
    wx.onMessage((data) => {
        console.log("onMessage", data);
        if (data.type === "updateViewPort") {
            Layout.updateViewPort(data.box);
            draw(POWERRANK);
        } else if (data.type === 'close') {
            Layout.clear();
        }

        /**
         * keyList: To get a key list, this key is the key set in KVData
         * Access: Interface calls a successful echo function
         * Fail: Interface call failed echo function
         * Complete: Interface calls end-of-the-end echo function (call successful, fail will be executed)
         */
        wx.getFriendCloudStorage({
            keyList: ["test1", "test4"],
            success: (res) => {
                console.log("获取数据成功：", res);
            },
            fail: () => {
                console.log("获取数据失败");
            },
            complete: () => {
                console.log("执行调用结束回调");
            }
        })
    });
}
```



So far, we have completed the code set-up, but at this point we do not have regular access to the data, as access to user privacy data in micromails requires user authorization.

Go to the backstage of the micro-mail program, open the account setting page, click on the service content statement - User privacy protection guide:

![3-2-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-3-2-1.png)

Click to add the type of information, tick the item of the micro-letter friendship and confirm

![3-2-2](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-3-2-2.png)

It then continues to fill out other elements, and upon completion click to determine and generate the protocol.

This is followed by the opening of a private authorization window in the service content statement, which will allow access to the user ' s personal information.

![3-2-3](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-3-2-3.png)

When we come to the micro-mail developer tool, we can see that we have succeeded in getting information from our friends who have played this game, and we have successfully achieved the goal of main and open data area communications.

![3-2-4](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-3-2-4.png)



<span id="四开放数据域渲染"></span>

## IV. OPEN DATA RARING

When we get the data that we need, we're going to have to get them out, for example, to make a high-level list by fraction. Open data fields are shown on a canvas, so developer can call directly on the various methods on the canvas, but it's not always easy, so we recommend developer to choose a lightly quantified canvas engine to complete the production.

There are a lot of light-quantified camvas engines that are common on the market, and there are no more recommendations here. We will only explain the use of the [minigame-canvas-engine](https://wechat-miniprogram.github.io/minigame-canvas-engine/) engine, later Layout.



**The goal of the Layout engine is to develop simple Canvas applications using Web development.**



In general, a Web is composed of three parts of HTML, CSS and JS codes, and the Layout engine uses a similar approach in rendering:`template` Property controls the content and structure of open data fields,`style` Property controls the style and layout of open data fields,`JS` Code controls the interactive logic of open data fields.

Here's a code that developer can replace with an index.js file and see effects in the micro-mail developer tool:

```javascript
const Layout = require("./engine.js").default;
let sharedCanvas = wx.getSharedCanvas();
let sharedContext = sharedCanvas.getContext("2d");

// Use the content in XML format to describe the interface of open data fields, typically use template functions to build
let template = `
  <view id="container">
    <text id="testText" class="redText" value="hello canvas"></text>
  </view>
`;

// Defines the style and layout of open data fields in key-to-key format
let style = {
    container: {
        width: 400,
        height: 200,
        backgroundColor: "#ffffff",
        justifyContent: "center",
        alignItems: "center",
    },
    testText: {
        color: "#ffffff",
        width: "100%",
        height: "100%",
        lineHeight: 200,
        fontSize: 40,
        textAlign: "center",
    },
    // The final color of the text is #ff0 000
    redText: {
        color: "#ff0000",
    },
};

// JS part, various logics for controlling open data fields
function init() {
    wx.onMessage((data) => {
        Layout.clear();
        Layout.init(template, style);
        Layout.layout(sharedContext);
    });
}

init();

```

The operational effects are shown in the following graphs:

![4-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-4-1.png)

Here's how the Layout engine works.

<span id="1layout引擎"></span>

### 1. Layout engine

The following four methods need to be implemented when the developer wants to render a picture through the Layout engine:

`Layout.updateViewPort`: Update the drawn Canvas window information.

`Layout.clear`: Clean up the canvas and at the same time clean the refractory trees that were calculated before.

`Layout.init`: Initial Rendering Engines, using given `template` and `style`, calculate layout, generate node tree.

`Layout.layout`: Draw node tree on Canvas, and at the same time execute the logic of event binding, and pass into the context (context) of Canvas as parameters.

In general, a developer needs only to determine the timing of the implementation of the last three methods, and the LayaAir engine will implement the method itself `Layout.updateViewPort` without the developer calling manually.

As we said earlier, Layout is going to develop a canvas application in Web form.`Layout.init` Two parameters passed on when the method is initialized `template` and `style` This is the first time that the government has been able to use the Internet as a tool to help the population to improve their health.

`template` is a string in an XML format, supported by labels and proporys as shown in the following graph

Label:

![4-1-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-4-1-1.png)

property ：

![4-1-2](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-4-1-2.png)

`style` determines the layout of the label and stores the data in the form of key pairs. The develpper can look at specific styles in [Layout Document](https://wechat-miniprogram.github.io/minigame-canvas-engine/components/overview.html), which we do not elaborate on.

> Note: This document is a teaching document for the Layout engine, and it should be known to the developer.



Now the problem is how to generate the `template` string, which we cannot manually write for developer `template` and which we usually use as a template engine to generate.



<span id="2模板引擎"></span>

<span id="1-template-engine"></span>


### 2. Template engine

The template engine is a tool or library that combines data with preset templates and ultimately generates documents (usually text formats such as HTML, XML, etc.). Its central function is to separate the data and performance layers so that the developmenter can manage the dynamic content presentation logic more efficiently.

A separate presentation of the concept would be somewhat difficult to understand, and we look at a concrete example.

Open this web page [codepen](https://codepen.io/pen?template=VwEeLKw), a Layout engine debugging tool, while the web page we have opened is an example where the template engine [doT.js](https://olado.github.io/doT/index.html) is already in place.

On the top left corner of the web page, we can see the " source code " of this example, a string similar to the XML format, which, unlike the XML format, is labeled with `value` value not a specific value, but a parameter that is passed in a particular format.

<img src="/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-4-2-1.png" alt="4-2-1" style="zoom: 50%;" />

Click the dot button in the Layout toolbox, and the template engine turns the "source" into a template function:

![4-2-2](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-4-2-2.png)

The template function is as follows:

```javascript
function tplFunc(it) {
  var out = ' <view id="container"> <text id="testText" class="redText" value="' + (it.title) + '"></text> </view>';
  return out;
}
```

We can enter a parameter value for this function and perform this function and get a string in XML format:

```javascript
const it = {
  title: 'hello canvas'
}

let template = tplFunc(it);
console.log(template);

//Output Result As
//` <view id="container">
//    <text id="testText" class="redText" value="hello canvas"></text>
//  </view>
//`
```

You can see what we've got here is the string used in the presentation code above.



Apart from internationalization, dot.js engines also support the syntax of qualification, circulation, etc. Here we do not speak about the specific use of dot.js engines, and interested developer can be [Self-learning](https://olado.github.io/doT/index.html).

> NOTE: Wherever you can generate the required XMl string, whatever template engine is used, a decisioner can be selected according to your preferences.



When you understand the use of the template engine, the effect of the open data field can be designed according to your needs, and the open data field needs to have some knowledge of the Web front end development, which if it has never been exposed, can be developed after reading the following two lessons:

[CSS Academy](https://www.runoob.com/css/css-tutorial.html): Understanding how webends organize page styles;

[Flex Layout Tutor](https://www.ruanyifeng.com/blog/2015/07/flex-grammar.html): This is very important, Layout layout only supports the Flex layout, and the General Studies programme is able to understand how to make the page layout.

In addition to this, the use of existing examples for magic reform is a good option, and two examples are recommended: [Scores](https://codepen.io/yuanzm/pen/QWZybox) and [Invite your friends.](https://codepen.io/yuanzm/pen/QWZNQNG).



<span id="五流程演示"></span>

## V. Process presentations

This section will show an example that can really run, process and display player data.

<span id="1创建项目"></span>

<span id="1-create-project"></span>


### 1. create a project

Create a new 2D empty item with three node added to the scene:

<img src="/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-5-1-1.png" alt="5-1-1" style="zoom: 50%;" />

These three node uses are:

`TextInput`: Enter text node, which is used by the user to enter the content itself, to simulate data generated by the player during the game, such as the score of the game.

`Button`: Buttons to control whether open data fields are displayed.

`OpenDataContext`: Open Data Field node.



<span id="2添加脚本"></span>

<span id="2-add-scripts"></span>


### 2. Add Script

Add the contents and uses of the script, script, on these two nodes `TextInput` and `Button` as follows:

`TextInput` Script used to upload input into cloud ends when node loses focus (i.e. after content input is finished), thereby simulated the player 's effect on the data at the end of the game, such as the game score:

```typescript
const { regClass, property } = Laya;

@regClass()
export class TextInput extends Laya.Script {
    declare owner: Laya.TextInput;

    //Turn on the listener, and when input text nonee loses focus, rewind and send data
    onAwake(): void {
        this.owner.on(Laya.Event.BLUR, this, this.sendData)
    }

    //Upload player data to cloud
    sendData() {
        //Organizational data
        let KVDataList = [];
        let text = Number(this.owner.text);
        if(!isNaN(text) && text >= 0 && text <= 9999) {
            this.owner.text = text.toString()
        } else {
            this.owner.text = "1000";
        }
        //Developer, you have to use this key to get data.
        let KVData = {
            key: "playerData",
            value: this.owner.text
        }
        KVDataList.push(KVData);

        //@ts-ignore
        wx.setUserCloudStorage({
            KVDataList: KVDataList,
            success: () => {
                console.log("数据保存成功")
            },
            fail: () => {
                console.log("数据保存失败")
            },
            complete: () => {
                console.log("执行调用结束回调")
            }
        });
    }

}
```



`Button` Script controls whether open data fields are displayed, and when open data fields begin to be displayed, send messages to open data fields to refresh the content displayed in open data fields:

```typescript
const { regClass, property } = Laya;

@regClass()
export class Script extends Laya.Script {
    declare owner: Laya.Button;

    //Get open data fields by decorator
    @property(Laya.OpenDataContextView)
    public openDataView: Laya.OpenDataContextView;

    openDataContext: any;

    onAwake(): void {
        //Get Open Data Fields
        //@ts-ignore
        this.openDataContext = wx.getOpenDataContext();
    }

    onMouseClick(evt: Laya.Event): void {
        this.openDataView.visible = !this.openDataView.visible;

        if (this.openDataView.visible) {
            // Send messages to subdomains and refresh open domain content
            this.openDataContext.postMessage({
                type: 'reFresh',
            });
        }
    }

}
```

When you add the script, the project can be developed as WeChat Mini Game, based on the content of section II of this document.



<span id="3创建模板函数和样式"></span>

<span id="3-template-function--style"></span>


### 3. Create Template Functions and Styles

Open[RankList](https://codepen.io/yuanzm/pen/QWZybox), this is an example of a list ranking that we use here to demonstrate the effects of open data fields:

![5-3-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-5-3-1.png)



Developer can edit open domain effects on its own, or change them on the basis of this example, for example, if we do not want to display first place at the bottom of the list, we can delete the code for the corresponding location:

![5-3-2](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-5-3-2.png)



After adjusting the effect, click dot to export the template function:

![5-3-3](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-5-3-3.png)



Open the open domain folder, find the tplfn.js file, replace the original function with the function just exported:

<img src="/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-5-3-4.png" alt="5-3-4" style="zoom:80%;" />



The example of style is reproduced as follows:

<img src="/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-5-3-5.png" alt="5-3-5" style="zoom:80%;" />



> Note: Here we follow the resulting open data field engineering template, which is developed with developer defining the location of template functions and styles by itself, provided that they are properly called.



<span id="4编写js代码"></span>

### 4. Development of js code

Open data fields are using the index.js file as an entry point, and the developer is going to do the initialization and other operations in this document. Here we have the code we need to use, and the developer can read the use of each part of the code in conjunction with the notes to the code:

```javascript
//Quote Modules
const style = require("./render/style.js");
const tplFn = require("./render/tplfn.js");
const Layout = require("./engine.js").default;

//Get Open Data Area canvass
let sharedCanvas = wx.getSharedCanvas();
let sharedContext = sharedCanvas.getContext("2d");

//Refresh Data
function reFresh() {
    wx.getFriendCloudStorage({
        //The key list of the data to be collected, the developer can upload multiple data and get the specified data from the key list
        keyList: ["playerData"],
        success: res => {
            console.log("获取好友数据:", res);
            draw(res);
        },
        fail: err => {
            console.log(err);
        }
    })
}

//Processing and drawing of acquired data
function draw(res) {
    if (res == undefined) {
        return;
    }

    //Organize data, where the data format is appropriate to the logic in the template function
    let resNumber = res.data.length;
    let it = {
        data: []
    };
    for (let i = 0; i < resNumber; i++) {
        //Set a default value if the player does not have this data
        if (res.data[i].KVDataList.length == 0) {
            let item = {
                nickname: res.data[i].nickname,
                rankScore: "1000",
                avatarUrl: res.data[i].avatarUrl
            };
            it.data.push(item);
        } else {
            let item = {
                nickname: res.data[i].nickname,
                rankScore: res.data[i].KVDataList[0].value,
                avatarUrl: res.data[i].avatarUrl
            };
            it.data.push(item);
        }
    }

    //Call template function to generate strings in XML format
    let template = tplFn(it);

    //Execute Rendering
    Layout.clear();
    Layout.init(template, style);
    Layout.layout(sharedContext);

}

function init() {
    //Enable listening and perform different functions depending on the type of information
    wx.onMessage((data) => {
        if (data.type === "updateViewPort") {
            Layout.updateViewPort(data.box);
        } else if (data.type === 'reFresh') {
            reFresh();
        }
    });
}

init();
```



<span id="5运行并查看效果"></span>

### 5. Run and view effects

The use of this account to log in the micromail tool and to open the item that we have set up will be seen to see the effect of the open data domain when the account requires the successful registration of applet development and management privileges and the permission to access the user ' s personal information (cf. section III, subsection II):

![5-5-1](/zh/3.3/ide/uieditor-uicomponent-opendatacontextview-5-5-1.png)













