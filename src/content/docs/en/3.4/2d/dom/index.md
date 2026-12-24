---
title: "LayaAir and native Dom"
description: "In development projects, developers will inevitably encounter DOM element support, but it is not supported or the support is incomplete in LayaAir. So in this section we will take a look at some techniques encountered in development."
slug: "2d/dom"
---

In development projects, developers will inevitably encounter DOM element support, but it is not supported or the support is incomplete in LayaAir. So in this section we will take a look at some techniques encountered in development.



<span id="layaair之svg"></span>

### SVG of LayaAir

What svg? Probably most develppers have heard of the term, or know it's a vector image description format for w3c. Some definitions and history of svg are not presented here, and interested develppers can be consulted.[Here.](https://developer.mozilla.org/zh-CN/docs/Web/SVG) But there are few places where it really works in the project. But the strength of svg is not to be ignored. There are simple graphics that can be described in several lines, without the need to load the network. A rich artistic word, like a strange graphic, like a text viewing effect, can be difficult to achieve if it is done by a program, like the following:

![1](/zh/3.4/2d/dom-1.png) 

What to do if there is this kind of text in your project? Maybe what we think of is art producing pictures. Is there an easier way? Here we choose to use svg for processing. We know that using div+css styles in dom elements to display this effect is the simplest and fastest way. So let's use css styles to show this effect. Let's see how a simple script can achieve this effect.

```javascript
var data = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">' +
           '<foreignObject width="100%" height="100%">' +
           '<div xmlns="http://www.w3.org/1999/xhtml" style="font-size:40px">' +
             '<em>I</em> like ' + 
             '<span style="color:white; text-shadow: 0px 1px 0px #999, 0px 2px 0px #888, 0px 3px 0px #777, 0px 4px 0px #666, 0px 5px 0px #555, 0px 6px 0px #444, 0px 7px 0px #333, 0px 8px 7px #001135;">' +
             'cheese</span>' +
           '</div>' +
           '</foreignObject>' +
           '</svg>';
var DOMURL = window.URL || window.webkitURL || window;
var img = new Image();
var svg = new Blob([data], {type: 'image/svg+xml'});
var url = DOMURL.createObjectURL(svg);
img.src = url;
img.style.position ="absolute";
img.style.zIndex = 99999
document.body.appendChild(img);
```

How to run the above code? Open Google Chrome, open a blank web page, F12, paste the above code into the console, and then press Enter, you can see the effect of the screenshot above. Or create a new html, paste the code in it, and open it with a browser. Isn't it very simple? Then we can modify the displayed text arbitrarily. Developers can modify it and try it out to see the effect. Let’s briefly introduce this code. Among them, data is the data format of svg. For this, please refer to the definition and description of svg.

```
<span style="color:white; text-shadow: 0px 1px 0px #999, 0px 2px 0px #888, 0px 3px 0px #777, 0px 4px 0px #666, 0px 5px 0px #555, 0px 6px 0px #444, 0px 7px 0px #333, 0px 8px 7px #001135;">
//This is the point. The effect of the text is that we set text-shadow with the cs style effect of text through the css style that is supported by svg. If the developer wants to change the style of the text, you can change the style.
```

The above is in JavaScript, using the native dom element img for display, so what should we do if we want to use it in the game? This is actually very simple. Now that we have used img to display it on the page, the next thing we have to do is how to apply and display this img in the project. Let's create a new project. The code looks like this:

```typescript
var data: string = "data:image/svg+xml," + '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">' +
    '<foreignObject width="100%" height="100%">' +
    '<div xmlns="http://www.w3.org/1999/xhtml" style="font-size:40px">' +
    '<em>I</em> like ' +
    '<span style="color:white; text-shadow: 0px 1px 0px #999, 0px 2px 0px #888, 0px 3px 0px #777, 0px 4px 0px #666, 0px 5px 0px #555, 0px 6px 0px #444, 0px 7px 0px #333, 0px 8px 7px #001135;">' +
    'cheese</span>' +
    '</div>' +
    '</foreignObject>' +
    '</svg>';
var sp: Laya.Sprite = new Laya.Sprite();
sp.loadImage(data);
Laya.stage.addChild(sp);
```

Pass the data as the URL to the loadImage method, and the engine will help us load, decode and display it. The parameters in the loadImage method not only receive the URL of the address, but also receive the base64 and svg formats. Compile and run the above code and we see the effect in the picture below.

![2](/zh/3.0/2d/dom-2.png) 

Summary: The above code gives us a good inspiration. In the project, our special artistic words can be simpler and more convenient using this method. Developers can find some more gorgeous effects on their own, such as 3D perspective effects, mixed graphics and text, shadows, reflections, etc. This method not only reduces the bandwidth of the network, but more importantly, makes it easier for us to modify it from time to time. Once a style is set, it can be applied when exporting in the project. Would it be more efficient and faster if the above method was used instead of bitmap fonts?



<span id="layaair之dom元素image"></span>

### Dom element Image of LayaAir

In HTML5, the image tag is powerful. We don’t want to introduce too much about its features here. Here we introduce simple common forms.

<span id="二维码"></span>

#### QR code

A more common feature is to show the current two-dimensional address in the project. The user-length button is recognizable. Here we generate two-dimensional codes, and we use the third party ' s js library to generate two-dimensional codes. The repository code can be downloaded from GitHub, and this is the [Address](https://github.com/davidshimjs/qrcodejs).

New item to add downloaded qrcode.js to index.html. qrcode api refers to [Address](https://github.com/davidshimjs/qrcodejs). The specific logical code is as follows:

```typescript
var div:any = Laya.Browser.document.createElement("div");
this.qrcode = new Laya.Browser.window.QRCode(div,{
    width:100,
    height:100
});
var url:string = "http://layabox.com/";
this.qrcode.makeCode(url);
Laya.stage.once("click",this,this.clickHandler);
this.qrcodeSp = new Laya.Sprite();
Laya.stage.addChild(this.qrcodeSp);
```

Compile runs the code above and clicks on the stage to see that the two-dimensional code has been displayed on the stage, that it can be cleaned with a cell phone, and that the cell phone has jumped to the official network. **N.B. The two-dimensional code generated at this time does not react at all to the micro-mail or to the browser because qrcode produces a canvas label instead of animage tag.** So if you want to long press the popup recognition option, only the Image tag. This developer can expand itself.



<span id="layaair之dom元素video"></span>

### Dom element video of LayaAir

<span id="视频直播"></span>

#### Live video

In the html5 era, video play is basically played with video tags, and if there is no experience, the best choice is to play with mature play plugins. The current popular feature is [video.js](https://github.com/videojs/video.js), [hls.js](https://github.com/video-dev/hls.js), [plyr.js](https://github.com/Selz/plyr). Both in terms of compatibility, experience and performance are excellent. These plugins are officially given demo, for example. https://plyr.io/，http://video-dev.github.io/hls.js/demo/，http://codepen.io/sampotts/pen/JKEMqB。

We'll take it from here.[Plyr + hls.js](http://codepen.io/sampotts/pen/JKEMqB) Let's take an example of what we should do in LayaAir.

Add the following code to the index.html file:

![3](/zh/3.0/2d/dom-3.png) 

`<link rel="stylesheet" href="https://cdn.plyr.io/1.8.2/plyr.css">` The style file of the player,

<video preload="none" id="player" autoplay controls crossorigin> </video> Add a video label. Named id as "player ", which we will use in the process.

<script src="https://cdn.plyr.io/1.8.2/plyr.js"></script>
<script src="https://cdn.jsdelivr.net/hls.js/latest/hls.js"></script>

This is the class library used by the player. Developers remember to download it to their own projects or servers in the production environment.

The following is the logic of the main class:

```typescript
class LayaUISample {
    constructor() {
        //Initialize Engine
        Laya.init(0,0);
        var Hls:any = Laya.Browser.window.Hls;//Get a reference to Hls.
        var plyr:any = Laya.Browser.window.plyr;//Get a quote for plyr
        //Fetching video objects is a label named "player " on the page
        var video:any = Laya.Browser.document.querySelector('#player');
        if(Hls.isSupported()){
            var hls:any = new Hls();
            //Loading m3u8 source
            hls.loadSource('http://content.jwplatform.com/manifests/vM7nH0Kl.m3u8');
            hls.attachMedia(video);
            hls.on(Hls.Events.MANIFEST_PARSED,function():void{
                    video.play();
            });
        }
        plyr.setup(video);
    }
}
new LayaUISample;
```

Compile and run the code and find that the webpage can already play videos. Developers may notice that when we initialize the engine here, it looks like this:

`Laya.init(0,0);//初始化引擎`; set size zero, because here we don't interact with the stage. So here we set zero, and we can't even start. If the developer project contains a logic of interaction with the stage, we can set size appropriate to our own.

During the playback process, developers can open Google's console with F12, switch to the Network tab and see that our video is a ts file.

![4](/zh/3.4/2d/dom-4.png) 

As playback continues, more files appear. This is playback based on the [HLS](https://developer.apple.com/streaming/) protocol. It divides the video file or stream into small segments (ts) and creates an index file (m3u8). For details such as video decoding and video frame data, see the following resources:

https://developer.apple.com/streaming/。

https://developer.mozilla.org/zh_CN/docs/Web/API/MediaSource。

https://github.com/nickdesaulniers/netfix

https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement

In the above example, we use hls+plyr to play. For other methods, developers please refer to this tutorial for expansion.

<span id="摄像头"></span>

#### Camera

Video on html5 has limited support and needs**Protocol for https**Google and the new version of the micro-confidence support are good. If your compatibility isn't so high, you can try to add a camera.

Let's first look at the example given on mdn.

https://mdn.github.io/webaudio-examples/stream-source-buffer/

The developer uses a mobile phone or WeChat to open this address to test the support of your mobile phone.

![5](/zh/3.0/2d/dom-5.png) 

This is a test connection, and the protocol is https. Developers should pay attention to this when calling the camera. Your remote address must be https.

For more information, please refer here: https://github.com/mdn/webaudio-examples The link here is the sound and video examples given by mdn.

LayaAir also has corresponding packages for cameras. Let’s take a look at how to use them.

```typescript
class Main {
    private video:Laya.VideoNode;
    constructor() {
        //Initialize Engine
        Laya.init(Laya.Browser.width,Laya.Browser.height);
        if(Laya.Media.supported() === false){
            alert("当前浏览器不支持");
        }
        else{
            this.showMessage();
            var options:any = {
                audio:true,
                video:{
                    facingMode: { exact: "environment" },    // 后置摄像头，默认值就是，不设至也可以。
                    width: Laya.stage.width,
                    height:Laya.stage.height
                }
            };
            Laya.Media.getMedia(options,Laya.Handler.create(this,this.onSuccess),Laya.Handler.create(this,this.onError));
        }
    }
    private showMessage():void{
        var tex:Laya.Text = new Laya.Text();
        Laya.stage.addChild(tex);
        tex.text = "单击舞台播放和暂停";
        tex.color = "#ffffff";
        tex.fontSize = 100;
        tex.valign = "middle";
        tex.align = "center";
        tex.size(Laya.stage.width,Laya.stage.height);
    }
    private onSuccess(url:string):void{
        this.video = new Laya.VideoNode();
        this.video.size(Laya.stage.width,Laya.stage.height);
        this.video.load(url);
        Laya.stage.addChild(this.video);
        Laya.stage.on("click",this,this.onStageClick);
    }
    private onerror(error:Error):void{
        alert(error.message);
    }
    private onStageClick():void{
        //Toggle playback and pause
        if(!this.video.paused){
            this.video.pause();
        }
        else{
            this.video.play();
        }
    }
}
new Main;
```

Compile and run the above example and find that it cannot be opened. This is normal. To run this example, you need to build an https server yourself. Then use your mobile phone to open the index.html corresponding to this address. It is also very simple to build a simple https server. Here we can use Laya's command line tool.

- Download Address https://nodejs.org/en/ and install it.

- Open the cmd command line after installation is complete, enter npm install-g layacd pending installation.

- Finds the index.html we just came to the compile. Press the shift+right to open the ccd window here and enter the lacccmd open, and then activates a static server at http and htpps, the address of the output according to the command, and then we goog and browser or send a message to the address, like here we have https://10.10.20.34:8001/index.html。

  

<span id="layaair之dom元素file"></span>

<span id="layaairs-dom-element-iframe"></span>


### LayaAir's dom element File

We may use the need to upload pictures in project development. This we need to use the html5 file label.**We're going to use the interfaces that we're going to provide with the micro-mails, and we're going to be talking about the next course. Other browserser may also have compatibility problems.**Here's the simple example we're writing.

```typescript
class Main {
    private video:Laya.VideoNode;
    constructor() {
        //Initialize Engine
        Laya.init(100,100);
        var file:any = Laya.Browser.document.createElement("input");
        file.type = "file";
        file.style.position = "absolute";
        file.style.zIndex = 999;
        Laya.Browser.document.body.appendChild(file);//Add to stage
        var fileReader:any = new  Laya.Browser.window.FileReader();
        file.onchange = function(e:any):void
        {
            if(file.files.length){
                fileReader.readAsDataURL(file.files[0]);
            }
        };
        fileReader.onload = function(evt):void
        {  
            if(Laya.Browser.window.FileReader.DONE == fileReader.readyState)
            {
                var sp:Laya.Sprite = new Laya.Sprite();
                sp.loadImage(fileReader.result);
                Laya.stage.addChild(sp);
            }
        }
    }
}
new Main;
```

Compile the above code and click the button. Select a picture file or camera to take a photo, and find that the picture has been displayed on the stage. Then a simple program to call the photo album or camera is completed. But we found this "button" to be very ugly. So how to change the button style? This needs to be handled with the help of css style. The traditional approach is to set the transparency value of this button to 0, and then place a button that overlaps it instead. By changing his style through this illusion, he is actually the one who clicked. It’s just that users can’t feel it. So let's modify it and see how to change the style.

```typescript
//Creates a hidden file and aligns it to the button. To the same position, here we default at 0 points
var file:any = Laya.Browser.document.createElement("input");
//Set File Styles
file.style="filter:alpha(opacity=0);opacity:0;width: 150px;height:60px;";
file.type ="file";//Sets the type of file.
file.accept="image/png";//Sets the file format to png;
file.style.position ="absolute";
file.style.zIndex = 999;
```

Take a look at the complete code below:

```typescript
class Main {
    private video:Laya.VideoNode;
    constructor() {
        //Initialize Engine
        Laya.init(100,100);
        var skins:any = ["res/a.png"];
        Laya.loader.load(skins,Laya.Handler.create(this,this.onUIAssetsLoaded));
    }
    private onUIAssetsLoaded():void{
        var btn:Laya.Button = new Laya.Button("res/a.png");
        Laya.stage.addChild(btn);
        //Creates a hidden file and aligns it to the button. To the same position, here we default at 0 points
        var file:any = Laya.Browser.document.createElement("input");
        //Set File Styles
        file.style="filter:alpha(opacity=0);opacity:0;width: 150px;height:60px;";
        file.type ="file";//Sets the type of file.
        file.accept="image/png";//Sets the file format to png;
        file.style.position ="absolute";
        file.style.zIndex = 999;
        Laya.Browser.document.body.appendChild(file);//Add to the page;
        var fileReader:any = new  Laya.Browser.window.FileReader();
        file.onchange = function(e:any):void
        {
            if(file.files.length>0)
            {
                fileReader.readAsDataURL(file.files[0]);
            }
        };
        fileReader.onload = function(evt):void
        {  
            if(Laya.Browser.window.FileReader.DONE == fileReader.readyState)
            {
                var sp:Laya.Sprite = new Laya.Sprite();
                sp.loadImage(fileReader.result);
                Laya.stage.addChild(sp);
            }
        };
    }
}
new Main;
```

Compile and run the code, and you can see that the ugly dom button is gone. When we click our customized button, we can also select pictures and display them on the stage.

In the above example, we overlapped it at the origin, set the transparency to 0, and disguised it as invisible. Developers can try to put it in other locations for testing. This tutorial does not cover the specific implementation. For other file APIs, please refer to the relevant instructions of mdn and w3c. In addition to displaying on the stage, there may also be uploading operations to the server. In this case, FormData can be used. This developer can try it.



<span id="layaair之dom元素script标签"></span>

### LayaAir's dom element script tag

Sometimes our projects have a lot of large js files. Loading them all at once is not only a waste of traffic, but also causes page lags, resulting in an extremely poor user experience. Although compression and obfuscation can be used to reduce the size, the amount of code will be very large for a slightly larger project. Or the local js file is unnecessary when the first screen is loaded. At this time, we need to load it at the appropriate time, so splitting the files and modules is very necessary. Splitting the file involves out-of-the-box loading. Then the script tag will come in handy at this time.

This function can be achieved by loading the remote script through the script's src. It can also be achieved by setting the innerHTML of the script. Of course, there is also the third type of eval. Below we explain the usage in each of these situations.

<span id="通过设置src来实现"></span>

#### Achieved by setting src

Script creation can be added to the page manually or dynamically created through code. Here we take code creation as an example to illustrate. Let’s get into the code first.

The code logic is as follows:

```typescript
class Main {
    private video:Laya.VideoNode;
    constructor() {
        //Initialize Engine
        Laya.init(500,500);
        var script:any = Laya.Browser.document.createElement("script");
        script.src = "demo1.js";
        script.onload = function():void{
            //Loads the completed function and starts calling the functionality of the module.
            //New object in js
            var client:any = new Laya.Browser.window.Demo1();
            client.start();
        }
        script.onerror = function():void{
            //Loading error
        }
        Laya.Browser.document.body.appendChild(script);
    }
}
new Main;
```

Then create a new js file, the simple code is as follows:

```typescript
var Demo1 = (function () {
    function Client() {
    }
    Client.prototype.start = function () {
        // body...
        console.log("调用方法");
    };
    return Client;
})();
console.log("我被加载进来了");
```

Below we briefly explain these two pieces of code.

`var script:any = Laya.Browser.document.createElement("script");` Create a Script label.

`script.src = "demo1.js";` Set the path to load the js.

`script.onload = ......` and `script.onerror =....` are the echo functions for loading completed and loading failed, respectively.

`Laya.Browser.document.body.appendChild(script);` Adds the created Script label to the page.

`var client:any = new Laya.Browser.window.Demo1();` That's the category that the instantiatate js declared.

`client.start();` Call the function of the instance.

Compile and run the above code. Open Google's console and you can see the output:

**"I've been loaded in."**

**"Method of calling"**

<span id="通过script的innerhtml设置"></span>

#### Setting via innerHTML of script

Setting innerHTML is actually assigning the text format of js to innerHTML. We can use the format of the loaded file to convert the remotely loaded file into text content and assign it to the tag. Take a look at an example below.

```typescript
class Main {
    private video:Laya.VideoNode;
    constructor() {
        //Initialize Engine
        Laya.init(500,500);
        var httpreq:Laya.HttpRequest = new Laya.HttpRequest();
        httpreq.on(Laya.Event.COMPLETE,this,this.completeHandler);
        httpreq.on(Laya.Event.ERROR,this,this.errorHandler);
        httpreq.send("demo1.js");
    }
    private completeHandler(e:any):void{
        var script:any = Laya.Browser.document.createElement("script");
        Laya.Browser.document.body.appendChild(script);
        script.innerHTML = e;
        var client:any = new Laya.Browser.window.Demo1();
        client.start();
    }
    private errorHandler(e:any):void{
    }
}
new Main;
```

Compile and run the above code, and you can see that the effect is the same as loading with src. This example uses HttpRequest to load a file and then assigns the loaded content to script.innerHTML. The tag parses and executes js by itself. Of course, this example uses HttpRequest to load, and developers can also use the Laya.loader.load method to load.

<span id="eval方法进行加载"></span>

#### eval method to load

```typescript
private completeHandler(e:any):void
{
  	Laya.Browser.window.eval(e);
  	var client:any = new Laya.Browser.window.Demo1();
  	client.start();
}
```

```
  
我们把前面的加载完成函数改上面的 `Laya.Browser.window.eval(e);` 然后编译，打开控制台，发现效果是一样的。这个和script标签已经没有什么关系了。
  
总结:上面的三种常用的方法都可以实现动态加载js文件。三种方法有什么不同呢？
  
- script标签src的方式加载的是js文件，这个js文件可以和当前页面不同源，也就是说可以跨域加载。
  
- script.innerHTML的方法接收的是一段js文件的文本格式，用的是XMLHttpRequest方式进行加载，所以文件不能跨域，或者说允许加载才可以，优点就是这个js文件可以自定义格式，比如进行加密，穿插别的格式，然后用二进制的格式进行加载，在程序中在解码成真正的js。
  
- eval的方法和script.innerHTML的方式基本差不多。加载的内容也是很随意。不过不推荐eval这种方式，eval是快被废弃的方法，无论在性能还是安全性方面都是不推荐使用的。具体的原因请看mdn的解释
  
  [https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/eval。](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/eval)
  
  ** We can actually load it in a way that reduces the pressure on the page and the Carton phenomenon. ** The worker curriculum can be read and spread. **
  
  
  
### LayaAir DOM audio element
  
说起html5的声音，开发者可能第一个想到的是audio标签，但是audio标签对于开发项目极其鸡肋，今天我们讲到的是另一个接口，HTML5提供给JavaScript编程用的Audio API则让我们有能力在代码中直接操作原始的音频流数据，对其进行任意加工再造。音频的api，w3c给我提供了足够的[接口](https://www.w3.org/TR/webaudio/)，在[mdn](https://developer.mozilla.org/zh-CN/docs/Web/API/AudioContext)上面介绍的也比较详细。在支持比较完善的浏览器上，声音的api能做出的视觉效果极其丰富。由于声音的api极其丰富，我们这里就抛砖引玉，简单介绍下用法，至于音频的合成，混音，音效，音频数据进行频谱分析，音频加上滤镜比如提高音色等开发者可以查阅mdn或者相关资料。
  
我们先看下mdn上的一个例子。在这个例子中, 创建一个2秒的缓冲器,并用白噪音填充它, 然后通过[`AudioBufferSourceNode`](https://developer.mozilla.org/zh-CN/docs/Web/API/AudioBufferSourceNode)来播放它. 注释里说明了它的功能。
  
  ```javascript
  var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  // Stereo
  var channels = 2;
  // Create an empty two-second stereo buffer at the
  // sample rate of the AudioContext
  var frameCount = audioCtx.sampleRate * 2.0;
  var myArrayBuffer = audioCtx.createBuffer(2, frameCount, audioCtx.sampleRate);
  window.onclick = function() {
      // Fill the buffer with white noise;
      //just random values between -1.0 and 1.0
      for (var channel = 0; channel < channels; channel++) {
          // This gives us the actual ArrayBuffer that contains the data
          var nowBuffering = myArrayBuffer.getChannelData(channel);
          for (var i = 0; i < frameCount; i++) {
              // Math.random() is in [0; 1.0]
              // audio needs to be in [-1.0; 1.0]
              nowBuffering[i] = Math.random() * 2 - 1;
          }
      }
      // Get an AudioBufferSourceNode.
      // This is the AudioNode to use when we want to play an AudioBuffer
      var source = audioCtx.createBufferSource();
      // set the buffer in the AudioBufferSourceNode
      source.buffer = myArrayBuffer;
      // connect the AudioBufferSourceNode to the
      // destination so we can hear the sound
      source.connect(audioCtx.destination);
      // start the source playing
      source.start();
  }
```

运行上面的js代码，单击页面就会听到声音播放出来了。那么用LayaAir怎么写呢？

  ```typescript
  var audioCtx: any = new (Laya.Browser.window.AudioContext || Laya.Browser.window.webkitAudioContext)();
  //Stereo
  var channels: number = 2;
  // Create an empty two-second stereo buffer at the
  // sample rate of the AudioContext
  var frameCount: number = audioCtx.sampleRate * 2.0;
  var myArrayBuffer: any = audioCtx.createBuffer(2, frameCount, audioCtx.sampleRate);
  Laya.stage.on(Laya.Event.CLICK, this, function (): void {
      // Fill the buffer with white noise;
      //just random values between -1.0 and 1.0
      for (var channel: number = 0; channel < channels; channel++) {
          // This gives us the actual ArrayBuffer that contains the data
          var nowBuffering: Object = myArrayBuffer.getChannelData(channel);
          for (var i: number = 0; i < frameCount; i++) {
              // Math.random() is in [0; 1.0]
              // audio needs to be in [-1.0; 1.0]
              nowBuffering[i] = Math.random() * 2 - 1;
          }
      }
      // Get an AudioBufferSourceNode.
      // This is the AudioNode to use when we want to play an AudioBuffer
      var source: any = audioCtx.createBufferSource();
      // set the buffer in the AudioBufferSourceNode
      source.buffer = myArrayBuffer;
      // connect the AudioBufferSourceNode to the
      // destination so we can hear the sound
      source.connect(audioCtx.destination);
      // start the source playing
      source.start();
  });
  ```

编译运行上面的例子，单击舞台，就会听到声音播放出来。这个例子很简单，就是在内存中构建出一个声音。那么外部加载的怎么办呢？

下面这个例子我们就外部加载一个声音文件。顺便把声音的频谱我们画出来。

  ```typescript
  class Main {
      private AudioContext:any;
      private audioContext:any;
      private analyser:any;
      private audioBufferSourceNode:any;
      constructor() {
          //Initialize Engine
          Laya.init(500, 500);
          AudioContext = Laya.Browser.window.AudioContext || Laya.Browser.window.webkitAudioContext;
          this.audioContext = new AudioContext();
          this.analyser = this.audioContext.createAnalyser();
          this.analyser.fftSize = 256;
          Laya.stage.once(Laya.Event.CLICK,this,this.clickHandler);
      }
      private clickHandler(e:any):void
      {
          var http:Laya.HttpRequest = new Laya.HttpRequest();
          http.on(Laya.Event.COMPLETE,this,this.completeHandler);
          http.send("res/3.mp3","","get",Laya.Loader.BUFFER);
      }
      private completeHandler(e:any):void
      {
          this.audioContext.decodeAudioData(e,this.decodeAudioData.bind(this));
      }
      private decodeAudioData(buffer:any):void
      {
          this.audioBufferSourceNode = this.audioContext.createBufferSource();
          this.audioBufferSourceNode.connect(this.analyser);
          this.analyser.connect(this.audioContext.destination);
          this.audioBufferSourceNode.buffer = buffer;
          this.audioBufferSourceNode.start(0);
          Laya.timer.loop(1,this,this.drawHandler);
      }
      private drawHandler():void
      {
          Laya.stage.graphics.clear();
          var dataArray:Uint8Array = new Uint8Array(this.analyser.frequencyBinCount);
          this.analyser.getByteFrequencyData(dataArray);
          var step:number = Math.round(dataArray.length / 60);
          for (var i:number = 0; i < 40; i++) {
              var energy:number = (dataArray[step * i] / 256.0) * 50;
              for (var j:number = 0; j < energy; j++) {
                  Laya.stage.graphics.drawLine(20 * i + 2, 200 + 4 * j,20 * (i + 1) - 2, 200 + 4 * j,"#ff0000",1);
                  Laya.stage.graphics.drawLine(20 * i + 2, 200 - 4 * j,20 * (i + 1) - 2, 200 - 4 * j,"#ffff00",1);
              }
              Laya.stage.graphics.drawLine(20 * i + 2, 200,20 * (i + 1) - 2, 200,"#ff0000",1);
          }
      }
  }
  new Main;
  ```

编译运行上面的项目，点击舞台可以看到，声音的频谱就显示出来了。如下图所示：

![6](/zh/3.4/2d/dom-6.webp) 

总结:可以看到 web的声音功能越来越强大，假如不考虑某些低端机的兼容性，完全可以做一个web的播放器。这里只是做出了一个频谱的效果，开发者可以试试混音，给声音加滤镜等等功能。相关的api可以查阅下mdn。



## Dom element of LayaAir #iframe

在插入三方的一些网站的时候我们一般会用到iframe，甚至三方的渠道基本都是用iframe嵌入一个应用。我们项目中也会遇到用iframe的情况。下面的例子就是演示在项目中应用iframe。

代码如下所示：

  ```typescript
  var iframe:any = Laya.Browser.document.createElement("iframe");
  iframe.style.position="absolute";//Set layout positioning. This cannot be missing.
  iframe.style.zIndex = 100;//Set level
  iframe.style.left ="100px";
  iframe.style.top ="100px";
  iframe.src = "http://ask.layaair.com/";
  Laya.Browser.document.body.appendChild(iframe);
  ```

Remember to set both positioning and stacking order. Otherwise, the iframe may appear beneath the game layer and become invisible.