---
title: "Binary image"
description: "LayaAir 1.x documentation for Binary image."
slug: "layaair-js/2d/advanced/loadstrategy/binary-image"
draft: true
---

In the era of page tour, in order to prevent the theft of resources, the usual way is to encrypt the pictures and other resources. The so-called encryption is to disrupt the original storage bytes of resources, or interspersed with something. But in the HTML5 era, found basically are loaded directly pictures, why and page tour era practice is not the same? Is HTML5 unable to load decoded binary images? Of course not. The reason why we do not encrypt this layer operation, mainly our project source code is completely exposed to the browser side, there is no secret at all, even if encrypted, write a script execution, you can get your source code. But in order to meet the needs of developers in this regard, we simply say, HTML5 is how to binary image manipulation.

### XMLHttpRequest as evidence

	Speaking of loading documents, have to mention about `XMLHttpRequest`, Here we briefly introduce the detailed tutorial please move to `HttpRequest` chapter. XMLHttpRequest is an interface to the browser that allows Javascript to do HTTP (S) communications. This is the core of Ajax that we often mention. The standard XMLHttpRequest is divided into Level1 and Level2. Here we are talking about the html5 range, so Level1 is of little significance for us, here we attribute him to Html4, Html5 our main concern is Level2. In order to facilitate developers to understand our team compared these two standards:

	**Level1 main drawback :**

- Due to the same origin policy, you can not send cross-domain requests.

- Can not send binary files (such as pictures, videos, audio, etc.), can only send plain text data;

- In the process of sending and obtaining data, it is impossible to obtain the progress information in real time, but only to judge whether it is completed or not.

   **Level2 Relative to Level1 improvement:**

- Can send cross-domain requests, in the case of the server allows;

- Support sending and receiving binary data;

- Add formData object, support sending form data;

- Send and get data, you can get progress information;

- You can set the requested timeout period;

One of the most important concerns from the above comparisons is to support **sending and receiving binaries**. This is a major breakthrough, and this allows us to remotely load binary images as possible.

### How to load

	About how to load, here we start with native, and then transition to the Layaair engine, so that developers can understand the meaning of it. Loading in binary streams, where we use XMLHttpRequest binary stream to load. With regard to the operation of XMLHttpRequest, we are not presenting it here, and we will explain it in separate chapters. Let's try it in binary mode. Here we start with the JS script. Code is as follows:

```JavaScript
var xhr = new XMLHttpRequest();
xhr.open("get", "res/atlas/comp.png", true);
xhr.responseType = "arraybuffer";
xhr.onload = function () {
    if (this.status == 200) {
        var blob = new Blob([this.response], { type: "image/png" });
        var img = document.createElement("img");
        img.onload = function (e) {
            window.URL.revokeObjectURL(img.src); // 清除释放;
        };
        img.src = window.URL.createObjectURL(blob);
        document.body.appendChild(img);
    }
}
xhr.send();
```


	This method is to use the method to provide their own browser converted into binary images, pictures, in fact there are many methods such as binary conversion, binary loading, decoding into Base64, and then assigned to you in img or binary data with canvas draw pictures, and then assigning toDataURL to your img Src. And many methods, here we use the most simple and effective way to convert images.

	After the image is loaded, instantiate a XMLHttpRequest object XHR, the `responseType` property is set to `arraybuffer`, instantiate a Blob object `blob`, to create an img tag, `window.URL.createObjectURL(blob)` create a URL to this parameter object. Add the created img object to the body of the web page for display. Embed this code into the index.html file and run it to see that the page has shown our picture properly.

### How to use it in Laya?

	The simple example above is written with the JS script, so how to use it in the project and how to use the IMG of the DOM element in the project. We'll illustrate with the AS project below.

	Create a new Laya JS project with the following code:

```javascript
//Initialize Engine
Laya.init(1136,640);
var sp = new Laya.Sprite();
var xhr = new Laya.HttpRequest();
xhr.once(Laya.Event.COMPLETE,this,completeHandler);
xhr.once(Laya.Event.ERROR,this,errorHandler);
xhr.send("res/monkey2.png","","get","arraybuffer");
function completeHandler(data){
  	//The data that was loaded and returned are anaraybuffer;
    //... hereto process our encrypted picture data, assuming that our picture encrypted data is written in four bytes before the picture.
    //...the declassification logic begins to process data.
  	var byte = new Laya.Byte(data);//Byte数组接收arraybuffer
    byte.writeArrayBuffer(data,4);//从第四个字节开始读取数据
    var blob = new Laya.Browser.window.Blob([data], { type: "image/png" });
    var url = Laya.Browser.window.URL.createObjectURL(blob);//创建一个url对象；
    ////Let's start with the first way of showing pictures to the stage.
    var sp = new Laya.Sprite();
    sp.loadImage(url);
    Laya.stage.addChild(sp);//添加到舞台
}
function errorHandler(url){

}
```

second step, we can draw a texture to display:

```JavaScript
function completeHandler(data){
  	//The data that was loaded and returned are anaraybuffer;
    //... hereto process our encrypted picture data, assuming that our picture encrypted data is written in four bytes before the picture.
    //...the declassification logic begins to process data.
    var byte = new Laya.Byte(data);//Byte数组接收arraybuffer
    byte.writeArrayBuffer(data,4);//从第四个字节开始读取数据
    var blob = new Laya.Browser.window.Blob([data], { type: "image/png" });
    var url = Laya.Browser.window.URL.createObjectURL(blob);//创建一个url对象；
    ////Let's start with the first way of showing pictures to the stage.
    var sp = new Laya.Sprite();
    sp.loadImage(url);
    Laya.stage.addChild(sp);//添加到舞台 //用loader来加载url
    Laya.loader.load(url,Laya.Handler.create(this,showImg,[url]),null,Laya.Loader.IMAGE);
}
function errorHandler(url){
    var t = new Laya.loader.getRes(url);
    var ape = new Laya.Sprite();
    ape.graphics.drawTexture(t,0,0);
    Laya.stage.addChild(ape);
    ape.pos(200,0);
}
```

third step, we create a texture directly

```javascript
function completeHandler(data){
    //Loading returned Data is anaraybuffer
    //... hereto process our encrypted picture data, assuming that our picture encrypted data is written in four bytes before the picture.
    //... deciphering logic starts processing data.
    var byte = new Laya.Byte(data);//Byte数组接收arraybuffer
    byte.writeArrayBuffer(data,4);//从第四个字节开始读取数据
    var blob = new Laya.Browser.window.Blob([byte.buffer],{type:"image/png"});
    var url = Laya.Browser.window.URL.createObjectURL(blob);//创建一个url对象
    var htmlImg = Laya.HTMLImage.create(url);//这里创建HTMLImage，这里要用HTMLImage.create
    htmlImg.onload = function(){
        var t = new Laya.Texture(htmlImg);
        var ape = new Laya.Sprite();
        ape.graphics.drawTexture(t,0,0);
        Laya.stage.addChild(ape);
        ape.pos(200,0);
    }
}
```

This is the binary process, but there are many other ways, such as remote photo resources that are processed into base64+ data, front-end loading completed, and directly decrypting the mixed data. And one of the methods that we're going to do is to load it to the stage.

```javascript
//Initialize Engine
Laya.init(1336, 640);
var sp = new Laya.Sprite();
var xhr = new Laya.HttpRequest();
xhr.once(Laya.Event.COMPLETE,this,completeHandler);
xhr.once(Laya.Event.ERROR,this,errorHandler);
xhr.send("res/data.data","","get","text");

function completeHandler(data){
    //...load complete, and extract picture data from the base64 string;
    //... to extract base64 strings;
    //... assuming the data available are data;
    var sp = new Laya.Sprite();
    sp.loadImage(data);
    Laya.stage.addChild(sp);//添加到舞台
}
function errorHandler(e){

}
```

The above example we are using the `HttpRequest` to load, developers can also use the `Laya.loader.load`method to load a page, please move to the relevant `Laya.loader.load` detailed tutorial document. This is not a statement.

	The above example we are using `HttpRequest` and single thread loading in HTML5, there are multiple threads, in order to prevent jerky displayed page without response, improve the user experience, we can enable the worker to load, the tutorials we will explain in section worker.
