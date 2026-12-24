---
title: "HTTP Communication"
slug: "basics/common/network/http"
---

> Author: Charley

The Laya Air3 engine provides a powerful HTTP communication module, which provides network requests through the `HttpRequest` class, and supports commonly used HTTP methods, including `GET`, `POST`. The module provides easy remote data interaction for games developer, enabling games to communicate with external servers, such as data uploading, downloading, and accessing resources.

This document will provide details on the basic operation of the HTTP requests in the LayaAir engine, the usual methods, incident handling and how to expand the `HttpRequest` category to meet special needs.

<span id="一-http基础概念"></span>

## 1. Basic Concepts of HTTP

**HTTP（HyperText Transfer Protocol）**, the hypertext transfer protocol, is an agreement used to communicate between clients and servers. It defines the form of the request and response and is the basic protocol for Web applications. Through HTTP, the client (e.g. browser or mobile application) can send a request to the server, obtain resources (e.g. documents, pictures, data, etc.), or submit data to the server.

HTTP consists of both requests and responses.

Of these, **Request** are usually made up of request lines, request head lines, blank lines and request bodies (optional), and **Response** consist of status lines, response head lines, empty lines and response bodies.

<span id="11http-请求的组成"></span>

### 1.1. Components of an HTTP Request

- Request line includes the method of request (e.g., GET、POST、PUT、DELETE Wait, request. URL (Uniform Resource Locator) and HTTP protocol version. For example, "GET /index.html HTTP/1.1, here's "GET is the request method, which means access to resources, index.html is the resource path requested, HTTP/1.1" is the protocol version.

  > This document presents only the more common GET and POST requests.

- The requested header contains additional information on the request, such as the type of content acceptable to the client (Accept), language (Accept-Language), user agent (User-Agent, used to identify client-end software such as the type and version of browser). For example, "Accept: text/html, application/xhtml+xml, application/xml; q = 0.9, image/webp, image/apng, */*; q = 0.8" indicates that the client can accept multiple content types and have different priority levels for different types (expressed through q values).

<span id="12-http响应的组成"></span>

### 1.2. Components of an HTTP Response

- Status Line Including HTTP protocol version, status code, and status message. The status code is a three-digit number to indicate the outcome of the request. For example, "200" OK The request was successful and the server successfully returned the requested resources; "404 Not Found" indicated that the requested resources did not exist; and "500 International Server Error" indicated that there was an internal error within the server.
- The response head contains a variety of information on the response, such as content type (Content-Type), content length (Content-Length), server software (Server). For example, "Content-Type: text/html; charset = UTF-8" indicates that the response is in HTML format and the character code is UTF-8.
- The response is the actual content returned by the server, such as the web page code HTML, image data, etc.



<span id="二使用引擎的请求方法"></span>

## 2. Using the Engine's Request Methods

XMLHttpRequest (XHR) is a JavaScript object that provides a mechanism for sending HTTP (or HTTPS) requests asynchronously in the browser and handling server responses. For example, it can be used to fetch remote resources, submit form data, or send JSON data.

In the LayaAir engine, the `HttpRequest` category is the core category used to send HTTP requests. It covers the original `XMLHttpRequest` and provides a more simplified interface and event mechanism that allows developer to exchange data more easily with remote servers.

Through this object, a developer can communicate with the server using the request functions (e.g. `GET`, `POST` etc.) provided by the browser.

<span id="21-发送http请求"></span>

### 2.1 Sending HTTP Requests

LayaAir engine supports common HTTP requests such as GET and POST. Below are examples of each.

<span id="211-发送请求的api"></span>

#### 2.1.1 API for Sending Requests

In the HttpRequest class of the Layair engine, the request for GET and POST can be sent using the send method, as described below:

```typescript
/**
 * Send HTTP Request.
 * The address requested by @param url. Most Brownser have implemented a homogenous security policy and require this URL to have the same host name and port as the text containing the Script.
 * @paramdata (default=null) sent data.
 * @parammethod (default = "get") for the request HTTP Method. Values include "get", "post", "head".
 * @param responseType (default = "text") The type of response for the Web server can be set to "text", "json", "xml", "arraybuffer".
 * @paramheads (default=null) HTTP requested head information. Parameters like key-value arrays: key is the name of the head and should not include blanks, colons or line breaks; value is the value of the head and should not include line breaks. ["Content-Type", "application/json"].
 */
send(url: string, data?: any, method?: "get" | "post" | "head", responseType?: "text" | "json" | "xml" | "arraybuffer", headers?: string[]): void;
```

<span id="212--get请求示例"></span>

#### 2.1.2 GET Request Example

A GET request mainly passes parameters in the URL. Parameters appear after a "?", and multiple parameters are separated by "&", like "https://example.com/search?q=keyword&page=1". This makes the data visible in the URL and is subject to URL length restrictions.

Since the data is transmitted in the URL, it is relatively less secure. It is mainly used to retrieve resources from the server without altering the server’s state, such as querying data.

Example code for a GET request:

```typescript
//Create an HttpRequest object
const xhr = new Laya.HttpRequest();
//Sending HTTP's GET request, the data will be attached to the URL and will apply to situations where there is no need to send a large amount of data.
xhr.send('https://httpbin.org/get', null, 'get', 'text');
```

<span id="213--post请求示例"></span>

#### 2.1.3 POST Request Example

POST request data is placed in the request body, and data in the request body is not visible in the URL. This is more secure for transmitting sensitive information (like passwords), and the size limitations for the request body are typically more relaxed than the URL length limit of GET requests.

Compared to GET requests, POST improves security to some extent. It is mainly used to submit data to the server, which typically results in changes to the server’s state, such as creating new resources or updating existing ones.

Example code for a POST request:

```typescript
//Create an HttpRequest object
const xhr = new Laya.HttpRequest();
//Sends a POST request for HTTP containing data in the request and applicable to the transmission of large amounts of data or sensitive information.
xhr.send('https://httpbin.org/post', 'name=test&age=20', 'post', 'text');
```



<span id="22获取http响应"></span>

### 2.2 Retrieving HTTP Responses

After sending an HTTP request, we can listen to the response using event listeners and handle different responses accordingly.

<span id="21-支持的事件类型"></span>

#### 2.1 Supported Event Types

The `HttpRequest` succession in LayaAir was inherited from `EventDispatcher` and therefore supported a variety of incident types used for the logic of response to HTTP requests, most commonly:

- **`Event.PROGRESS`**: for tracking HTTP The requested upload and download progress, for example, when the document is downloaded, indicates completion at 1.
- **`Event.COMPLETE`**: Triggered upon completion of request, indicating full acceptance of response data.
- **`Event.ERROR`**: Triggered when an error is requested, often used in anomalies such as network failures.

<span id="22-实战http响应"></span>

#### 2.2 Real-world HTTP Response

After sending an HTTP request, we handle the response by listening for asynchronous event callbacks. The complete example code is as follows:

```typescript
import Event = Laya.Event;
import HttpRequest = Laya.HttpRequest;
const { regClass } = Laya;
@regClass()
export class Network_GET extends Laya.Script {
	private hr: HttpRequest;
	private logger: Laya.TextArea;
	private text: Laya.Label = new Laya.Label();

	onAwake(): void {
		this.initUI();
		this.connect();
	}
	/**
	 * Initialize UI
	 */
	private initUI(): void {
		this.showLogger();
		this.text.text = "请查看源码和调试信息，了解如何使用";
		this.text.color = "#FFFFFF";
		this.text.font = "Impact";
		this.text.fontSize = 25;
		this.text.width = 800;
		this.text.anchorX = 0.5;
		this.text.align = "center";
		this.text.y = 20;
		this.text.centerX = 0;
		this.owner.addChild(this.text);
	}

	/**
	 * Launch HTTP connection request
	 */
	private connect(): void {
		//Create an HttpRequest object
		this.hr = new HttpRequest();
		//Trigger on request for change in progress
		this.hr.on(Event.PROGRESS, this, this.onHttpRequestProgress);
        //The request was triggered by the fact that the response data had been fully received.
		this.hr.once(Event.COMPLETE, this, this.onHttpRequestComplete);
        //The request triggers an error, often used in unusual situations such as network failure.
		this.hr.once(Event.ERROR, this, this.onHttpRequestError);
		//In the example, the URL is a temporary test address that does not guarantee long-term validity and is replaced by an actual URL address.
		this.hr.send('https://ldc-1251285021.cos.ap-shanghai.myqcloud.com/engine/3.2/libs/laya.box2D.js', null, 'get', 'text');
	}

	/**
	 * Show HTTP response log
	 */
	private showLogger(): void {
		this.logger = new Laya.TextArea();
		this.logger.scrollType = 2;
		this.logger.vScrollBarSkin = "resources/res/ui/vscroll.png";
		this.logger.fontSize = 18;
		this.logger.color = "#FFFFFF";
		this.logger.align = 'center';
		this.logger.valign = 'middle';
		this.logger.left = this.logger.right = this.logger.bottom = 10;
		this.logger.top = 60;
		this.logger.text = "等待响应...\n";
		this.owner.addChild(this.logger);
	}

	/**
	 * Resume triggered on request of error
	 * @param e Event Object
	 */
	private onHttpRequestError(e: any = null): void {
		console.error("请求失败:", e);
		this.logger.text = "请求失败，请重试。\n";
	}

	/**
	 * Requesting a return triggered by a change in progress
	 * @param e Event Object
	 */
	private onHttpRequestProgress(e: any = null): void {
		//Percentage progress
		const progress = e * 100;
		console.log("请求进度:", progress.toFixed(2) + "%");
		// Update Log Display
		this.logger.text = `当前下载进度: ${progress.toFixed(2)}%\n`;
		// Clear progress sequence listening after loading
		if (progress == 100) {
			this.logger.text = `当前下载进度: 100%\n`;
			Laya.timer.clear(this, this.onHttpRequestProgress);
			console.log("加载进度完成，清除进度事件帧听");
		}
	}
	/**
	 * Respond triggered on request completion
	 * @param e Event Object
	 */
	private onHttpRequestComplete(e: any = null): void {
		this.logger.text += "收到数据：" + this.hr.data;
		console.log("收到数据：" + this.hr.data);
	}
}
```

From the example code above, we can see that if the request responds successfully, we can receive progress updates and the completion response, as shown in Figure 1-1:

![](/zh/3.2/basics/common-network-http-1-1.png) 

(Figures 1-1) 

If there are issues such as an invalid address, an error event will be triggered, as shown in Figure 1-2:

![](/zh/3.2/basics/common-network-http-1-2.png) 

(Figures 1-2) 

> POST requests are exactly the same as responses that are different from references at the time of the Send. There is no repetition of the example, and if not understood, the API example template project can be created using Layaair3-IDE, which provides example codes for GET and POST, respectively.

<span id="23--使用原生的xmlhttprequest"></span>

### 2.3 Using Native XMLHttpRequest

Because we sealed it.`HttpRequest`, mainly for the common needs of the interactive game application, does not include the full functionality of the XMLHttpRequest object. You can also use it directly if there is a need that goes beyond the engine built-in function.`HttpRequest` Classes `http` Property directly uses the native XMLTtpRequest object ability.

The sample code is as follows:

```typescript
const { regClass } = Laya;
@regClass()
export class Network_GET extends Laya.Script {
	onAwake(): void {
		this.useXhr();
	}
    
    /** Test using native XMLHttpRequest objects*/
	useXhr(): void {
		// Reference XMLHttpRequest Object
		var xhr = new Laya.HttpRequest().http;

		// Set the requested URL method
		xhr.open('GET', 'https://ldc-1251285021.cos.ap-shanghai.myqcloud.com/layaair-3.2/win/LayaAirIDE-win-x64-3.2.1.exe', true);

		// Sets the type of response to be blob (may be file type)
		xhr.responseType = 'blob';

		// Listen to download events
		xhr.addEventListener('progress', function (event: any) {
			if (event.lengthComputable) {
				// Calculate the percentage of downloads
				var percent = (event.loaded / event.total) * 100;
				console.log('下载进度: ' + percent.toFixed(2) + '%');
			}
		});

		// Set the processing function after the request has been completed
		xhr.onload = function () {
			if (xhr.status === 200) {
				console.log("文件下载完成！");
			} else {
				console.error("请求失败: " + xhr.status);
			}
		};

		// Sets the processing function for failed requests
		xhr.onerror = function () {
			console.error("请求错误！");
		};

		// Send Request
		xhr.send();
	}
}
```

It's clear from the code above that we're based entirely on `XMLHttpRequest` The code logic prepared by the original API.

If developer wishes to learn more about the original capacity `XMLHttpRequest`, it can be found at the following sites:

[https://developer.mozilla.org/zh-CN/docs/Web/API/XMLHttpRequest](https://developer.mozilla.org/zh-CN/docs/Web/API/XMLHttpRequest)