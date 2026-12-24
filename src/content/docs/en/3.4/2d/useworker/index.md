---
title: "Multi-threaded worker"
description: "Traditionally, browser is a one-line process, which forces all the scripts in the application to run together in a single UI thread. While you can create a false image of multiple tasks running simultaneously by using the document object model (DOM events and settimeout and APIs, one computing-intensive task is needed to make the user feel straight. The worker function is introduced in html5."
slug: "2d/useworker"
---

> Worker in this document is limited to HTML5 operation support in the browser mode, while the LayaNative Packing APP program is not supported

Browsers are single-threaded in the traditional sense that they force all scripts in an application to run together in a single UI thread. Although you can create the illusion that multiple tasks are running simultaneously by using Document Object Model (DOM) events and APIs such as setTimeout, it only takes one computationally intensive task to drastically degrade the user experience. The worker function was introduced in html5. By using Web Worker, we can run JavaScript in the background of the browser without occupying the browser's own thread. Web Workers can improve the overall performance of the application and improve the user experience. Threads can perform tasks without interfering with the user interface.



<span id="原生worker"></span>

### Native worker

Web workers are divided into two types, dedicated thread dedicated web worker, and shared thread shared web worker. The Dedicated web worker ends when the current page is closed; this means that the Dedicated web worker can only be accessed by the page that created it. The corresponding Shared web worker can be accessed by multiple pages. However, web workers have some limitations, and not all interfaces and methods can be used.

- WebWorker cannot access DOM none;

- WebWorker cannot access global variables or global functions;

- WebWorker cannot call aert() or conform functions;

- WebWorker is unable to access a global view of window, document, or so;

  The [Function supported by workder](https://developer.mozilla.org/En/DOM/Worker/Functions_available_to_workers) page provides a global list of functions supported by the worker. Developer can see the corresponding method itself.

<span id="方法概述"></span>

#### Method Overview

<span id="构造函数worker"></span>

##### Constructor Worker()

The construction function creates a web worker that executes the script that is located on the specified URL. Script must follow [Homogenetic policy](https://developer.mozilla.org/en/Same_origin_policy_for_JavaScript).

##### postMessage()：

Sends messages within the working field. The method receives a separate parameter, the data to be transmitted to the working area. The data can be any value or JavaScript objects that have been processed by the [Structured Copy](http://www.whatwg.org/specs/web-apps/current-work/multipage/common-dom-interfaces.html#transferable) algorithm, in other words, contain circular references.

<span id="参数"></span>

###### #Parameters

- aMessage

  Transfers to the object of the worker; it will be included in the data field of the event object that is passed to the onmission processing function. You can transmit any value or JavaScript objects that have been processed by the [Structured Copy](http://www.whatwg.org/specs/web-apps/current-work/multipage/common-dom-interfaces.html#transferable) algorithm, i. e. can contain circular references.

- transferList

  An optional array of objects to transfer ownership of. If ownership of an object is transferred, it will no longer be available within the original context, but will only be available within the worker to which it was transferred.

##### terminate()

Terminate the worker immediately. This method does not leave any opportunity for the worker to complete the operation; it simply stops immediately

<span id="属性"></span>

### Attributes

| Property    | Type                                                         | Description                                                  |
| :---------- | :----------------------------------------------------------- | :----------------------------------------------------------- |
| `onmessage` | [`EventListener`](https://developer.mozilla.org/zh-CN/docs/Web/API/EventListener) | An event listening function performs it whenever you have `message属性的MessageEvent` bubbles from the worker. The event `data` record contains messages. |
| `onerror`   | [`EventListener`](https://developer.mozilla.org/zh-CN/docs/Web/API/EventListener) | An event listening function, every time the type `error` It's...`ErrorEvent 从 worker 中冒泡出来时就会执行该函数。` |

Next we use native js to see how to use it.

Create a new js file and put it in index.html. code show as below:

```javascript
var myWorker = new Worker("js/my_task.js");
myWorker.onmessage = function (oEvent) {
	console.log("Called back by the worker!\n");
};
myWorker.postMessage("start"); // start the worker.
```

Create a new my_task.js file and place it in the js folder. The code is as follows:

```javascript
self.addEventListener('message', function (e) {
    var xmlreq = new XMLHttpRequest();
    xmlreq.responseType = "text";
    xmlreq.onload = function (e) {
        var data = e.currentTarget.response;
        self.postMessage(data);
    }
    xmlreq.open("get","../atlas/comp.json");
    xmlreq.send()
}, false);
```

This example loads the file in the worker and passes it to the main process after loading. You can see the data output in the browser console by running this example.

`var myWorker = new Worker("my_task.js")` Instantite a Walker, pass in a js file, pass through `myWorker.postMessage("start")` Notify the worker thread to start.

`self.addEventListener('message',xxx)` Interception of main thread alerts.

`self.postMessage(data);` Send data to main thread.

Note: Web worker does not support the file protocol, so it cannot be run when opened directly. Developers can cooperate with the IDE's built-in server and run it through the URL to see the effect. Open the console and you can see that the data has been printed.

<span id="laya中应用"></span>

### Application in Laya

Workers are encapsulated internally in LayaAir 3.0 to solve the problem of stuck loading decoded images. Developers can turn on the switch or customize workers to solve the problem of CPU consumption in the project. We will introduce them separately below.

Create a new project. For convenience of display, we create a new ui project. The simple calling interface is as follows:

```typescript
class LayaUISample {
    constructor() {
        //Initialize Engine
        Laya.init(600,400);
        //Sets the worlder.js path provided by Laya
        Laya.WorkerLoader.workerPath = "libs/worker.js";
        //Turn on the worker thread.
        Laya.WorkerLoader.enable = true;
        //Resource requirements for loading engines
        Laya.loader.load("../atlas/comp.atlas",Laya.Handler.create(this,this.onLoaded));
    }
    private onLoaded():void{
        //Example UI Interface
        var testView:ui.test.TestPageUI = new ui.test.TestPageUI();
        Laya.stage.addChild(testView);
    }
}
new LayaUISample;
```

`WorkerLoader.workerPath = "libs/worker.js";`

Set the path of worker.js. This worker.js is officially provided by Laya. We copy it to the path we set ourselves. This js is in Laya's engine library. What I set here is under libs.

`WorkerLoader.enable = true;`

Turning on the worker mode to load decoded images greatly relieves the pressure of decoding on the main thread.

The above method is the official decoding method of 2.0. In LayaAir3.0, we can also customize workers to optimize the CPU-consuming areas of the project.

The following uses a simple example to demonstrate usage. We can transplant the js script at the beginning of the tutorial.

```typescript
var worker:any = new Laya.Browser.window.Worker("js/my_task.js");
worker.onmessage = function(oEvent):void{
    console.log("Called back by the worker!\n");
};
worker.postMessage("start"); // start the worker.
```

The code in my_task.js still loads a file. code show as below:

```typescript
self.addEventListener('message', function (e) {
    var xmlreq = new XMLHttpRequest();
    xmlreq.responseType = "text";
    xmlreq.onload = function (e) {
        var data = e.currentTarget.response;
        self.postMessage(data);
    }
    xmlreq.open("get","../atlas/comp.atlas");
    xmlreq.send()
}, false);
```

Compile and run the code, and you can see that the console outputs the data we loaded comp.atlas.

Summary: Web workers are generally used to parse and load large files, such as large json files. Time-consuming calculations, or some resources that do not need to be loaded immediately can be completed in the background thread, so that users basically cannot feel the main thread. lag. Enhance project fluidity. Improve user experience.

- For details `Web Workers`, see [W3C xhr standard](https://www.w3.org/TR/workers/);
- Detailed api and introduction reference [Here.](https://developer.mozilla.org/en-US/docs/Web/API/Worker/)
- The [Function supported by workder](https://developer.mozilla.org/En/DOM/Worker/Functions_available_to_workers) page provides a global list of functions supported by the worker.