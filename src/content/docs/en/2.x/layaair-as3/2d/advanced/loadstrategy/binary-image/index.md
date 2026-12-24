---
title: "Binary picture"
description: "LayaAir 2.x tutorial on Binary picture."
slug: "layaair-as3/2d/advanced/loadstrategy/binary-image"
draft: true
---

In the era of paging, in order to prevent resources from being stolen, the usual way is to encrypt resources such as pictures. The so-called encryption is to disrupt the resource's original memory bytes, or to interpolate something. But in the age of HTML 5, it was found that most of the images were loaded directly. Why is it different from the way in the age of page-surfing? Can't HTML 5 load and decode binary pictures? Of course not. The reason why we don't encrypt this layer of operation is that the source code of our project is completely exposed in the browser, there is no secret at all. Even if encrypted, you can get your source code by writing a script to execute. But in order to meet the needs of developers, let's briefly talk about how HTML 5 operates on binary images.

### Have to say XMLHttpRequest

When it comes to loading files, what I have to say is`XMLHttpRequest`Here's a brief introduction. Please move on to the detailed tutorial.`HttpRequest`Chapter. XMLHttpRequest is an interface of browser, which enables Javascript to communicate with HTTP (S). This is the core of Ajax that we often talk about. The standard of XMLHttpRequest is divided into Level 1 and Level 2. Here we are talking about the HTML 5 range, so Level 1 is not very meaningful to us. Let's put it down to Html 4, Html 5. Our main concern is Level 2. In order to make it easier for developers to understand our team's two criteria for comparison:

**The main drawbacks of Level 1 are:**

- Due to the limitation of the Same-Origin policy, cross-domain requests cannot be sent.

- Can not send binary files (such as pictures, videos, audio, etc.), can only send plain text data;

-In the process of sending and obtaining data, it is impossible to obtain progress information in real time, only to judge whether it is completed or not.


   **What level 2 improves over level 1:**

- Trans-domain requests can be sent with the permission of the server.

- Support for sending and receiving binary data;

-Add formdata object to support sending form data;

- When sending and acquiring data, progress information can be obtained.

- The request timeout can be set.

One of our most important concerns from the above comparison is support.**Send and receive binary**。 This is a major breakthrough, which makes it possible for us to load binary images remotely.

### How to load

As for how to load, here we start from the original and then transit to the Layaair engine, so that developers can understand what it means. Loading in the form of binary stream, here we use the way of XMLHttpRequest binary stream to load. The operation of XMLHttpRequest will not be stated here, but will be explained in a separate chapter. Let's try loading in binary mode first. Here we first use js script to operate. The code is as follows:


```javascript

var xhr = new XMLHttpRequest();
xhr.open("get", "res/atlas/comp.png", true);
xhr.responseType = "arraybuffer";
xhr.onload = function () {
	if (this.status == 200) {
		var blob = new Blob([this.response], { type: "image/png" });
		var img = document.createElement("img");
		img.onload = function (e) {
			window.URL.revokeObjectURL(img.src); // Clear release;
		};
		img.src = window.URL.createObjectURL(blob);
		document.body.appendChild(img);
	}
}
xhr.send();
```


The above method uses the method provided by the browser itself to convert binary into pictures. There are many ways to convert binary into pictures, such as loading binary, decoding it into base64, assigning binary data to img, or drawing pictures with canvas, then assigning to data URL to SRC of img, and so on. There are many ways to do this. Convert pictures in the simplest and most effective way.

After the image is loaded, an XMLHttpRequest object XHR is instantiated.`responseType`Property set to`arraybuffer`Instantiate a Blob object`blob`To create an img tag,`window.URL.createObjectURL(blob)`Create a URL pointing to the parameter object and add the created img object to the body of the Web page for display. Embedding this code in the index. HTML file, you can see that the web page has displayed our pictures properly.

### How to use it in Laya?

The above simple example is written in JS script, so how to use it in the project and how to use the IMG of DOM element in the project. Next we will use the AS project to explain.

Create a new Laya AS project with the following code:


```java

package {
    import laya.display.Sprite;
    import laya.events.Event;
    import laya.net.HttpRequest;
    import laya.utils.Browser;

	public class LayaSample {
		
		public function LayaSample() {
			//Initialize Engine
			Laya.init(1136, 640);
			var sp:Sprite = new Sprite();
            var xhr:HttpRequest = new HttpRequest();
            xhr.once(Event.COMPLETE,this,completeHandler);
            xhr.once(Event.ERROR,this,errorHandler);
            xhr.send("res/monkey2.png","","get","arraybuffer");
		}
        private function completeHandler(data:Object):void
        {
            //The data that was loaded and returned are anaraybuffer;
          	//... hereto process our encrypted picture data, assuming that our picture encrypted data is written in four bytes before the picture.
            //...the declassification logic begins to process data.
            var byte:Byte = new Byte(data);//Byte array received arraybuffer
            byte.writeArrayBuffer(data,4);//Read data from the fourth byte
            var blob:Object = new Browser.window.Blob([byte.buffer], { type: "image/png" });
            var url:String = Browser.window.URL.createObjectURL(blob);//Creates a URL object;
            ////Let's start with the first way of showing pictures to the stage.
            var sp:Sprite = new Sprite();
            sp.loadImage(url);
            Laya.stage.addChild(sp);//Add to stage
        }
        private function errorHandler(e:Object):void
        {
            
        }
	}
}
```


Second, we can draw a texture to display:


```java

  private function completeHandler(data:Object):void
  {
      //The data that was loaded and returned are anaraybuffer;
      //... hereto process our encrypted picture data, assuming that our picture encrypted data is written in four bytes before the picture.
      //...the declassification logic begins to process data.
      var byte:Byte = new Byte(data);//Byte array received arraybuffer
      byte.writeArrayBuffer(data,4);//Read data from the fourth byte
      var blob:Object = new Browser.window.Blob([byte.buffer], { type: "image/png" });
      var url:String = Browser.window.URL.createObjectURL(blob);//Creates a URL object;
      //Load url with laader
      Laya.loader.load(url, Handler.create(this,showImg,[url]),null,Loader.IMAGE);
  }
 private function showImg(url:String):void
 {
     var t:Texture = Laya.loader.getRes(url);
     var ape:Sprite = new Sprite();
     ape.graphics.drawTexture(t,0,0);
     Laya.stage.addChild(ape);
     ape.pos(200, 0);
 }
```


The third way is to create a texture directly.


```java

private function completeHandler(data:Object):void
{
    //The data that was loaded and returned are anaraybuffer;
    //... hereto process our encrypted picture data, assuming that our picture encrypted data is written in four bytes before the picture.
    //...the declassification logic begins to process data.
    var byte:Byte = new Byte(data);//Byte array received arraybuffer
    byte.writeArrayBuffer(data,4);//Read data from the fourth byte
    var blob:Object = new Browser.window.Blob([byte.buffer], { type: "image/png" });
    var url:String = Browser.window.URL.createObjectURL(blob);//Creates a URL object;
  
    var htmlImg:HTMLImage = HTMLImage.create(url);//Create HTMLmage here, use HTMLmage.create;
    htmlImg.onload = function():void
    {
      var t:Texture =new Texture(htmlImg);
      var ape:Sprite = new Sprite();
      ape.graphics.drawTexture(t,0,0);
      Laya.stage.addChild(ape);
      ape.pos(200, 0);
    }
}
```


The above method is the binary processing method, in fact, there are many other methods, such as remote image resources processing into Base64 + data, front-end loading, direct decryption to remove the doped data. Next we use one of these methods to load the display onto the stage.


```java

package {
    import laya.display.Sprite;
    import laya.events.Event;
    import laya.net.HttpRequest;

	public class LayaSample {
		
		public function LayaSample() {
			//Initialize Engine
			Laya.init(1136, 640);
            var sp:Sprite = new Sprite();
            var xhr:HttpRequest = new HttpRequest();
            xhr.once(Event.COMPLETE,this,completeHandler);
            xhr.once(Event.ERROR,this,errorHandler);
            xhr.send("res/data.data","","get","text");
		}
        private function completeHandler(data:String):void
        {
            //.....load completes the photo data from the base64 string;
            //.... to extract the base64 string;
            //... assuming that the data available are data;
            var sp:Sprite = new Sprite();
            sp.loadImage(data);
            Laya.stage.addChild(sp);//Add to stage
        }
        private function errorHandler(e:Object):void
        {
            
        }
	}
}
```


All the examples above are used by us.`HttpRequest`To load, developers can also use`Laya.loader.load`Method loading, about`Laya.loader.load`For detailed use, please move to the relevant tutorial documentation. It is not stated here.

For the example above, we use`HttpRequest`With single-threaded loading, there are actually multi-threaded in HTML 5. In order to prevent the page from being unresponsive and improve the user experience, we can use worker to load. The related tutorials will be explained in the section of worker.
