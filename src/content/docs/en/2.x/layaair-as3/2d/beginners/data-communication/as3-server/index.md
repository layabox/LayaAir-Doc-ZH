---
title: "Actionscript 3.0 Server"
description: "LayaAir 2.x tutorial on Actionscript 3.0 Server."
slug: "layaair-as3/2d/beginners/data-communication/as3-server"
draft: true
---

In the traditional sense, AS3.0 can only be a mobile client, but with the new life that laia gives it and the prevalence of nodejs, the development of the js server is becoming more rapid and efficient. But the system is getting bigger, the Es5-to-process writing is becoming increasingly difficult to maintain, and it is particularly important that the development of the nodejs is developed in the language of the target.



### Environment built

　　The development of nodejs is certainly not without the installation of nodejs.[https://nodejs.org/en/](https://nodejs.org/en/) Downloads the steady version of nodejs. Then basically the whole line is installed. Complete installation, open cmd input.`node -v` Details about nodejs are not described here.

　　New project, here we choose the traditional flashbuilder to create an Actionscript. The name of the project is GameSever. The start-up class here should be changed to the following format.

````java
package
{
    public class GameSever
    {
        public function GameSever()
        {
            
        }
    }
}
````


　　Developers can find that the start-up class is uninherited here, that the server does not need the flash list to run, and that the inheritance is to be lost here.

　　The download of the network module, and the websocket module on the node server requires a third-party module, where we can choose the ws module (module developers can replace them with what they know). Open cd, cd into the project. *bin-debug/h5* directory, enter`npm install ws –-save`Get back in the car.

 ![img](/zh/2.x/layaair-as3/2d-beginners-data-communication-as3-server-chatsever-clip-image002-925e289f.jpg)

　　The following is an indication of the successful installation of the ws module.[https://github.com/websockets/ws](https://github.com/websockets/ws)。

　　Nodejs original functions are sealed. Nodejs has some global functions and objects, and we write these types of statements for friendly tips. Some of the usual functions and modules of nodejs are basically: [Global Objects](https://nodejs.org/dist/latest-v6.x/docs/api/globals.html#globals_global_objects), [Events](https://nodejs.org/dist/latest-v6.x/docs/api/events.html#events_events)，[Buffer](https://nodejs.org/dist/latest-v6.x/docs/api/buffer.html#buffer_buffer)，[File System](https://nodejs.org/dist/latest-v6.x/docs/api/fs.html#fs_file_system)，[Path](https://nodejs.org/dist/latest-v6.x/docs/api/path.html#path_path)，[OS](https://nodejs.org/dist/latest-v6.x/docs/api/os.html#os_os)，[process](https://nodejs.org/dist/latest-v6.x/docs/api/process.html#process_process)，[HTTPS](https://nodejs.org/dist/latest-v6.x/docs/api/https.html#https_https)，[HTTP](https://nodejs.org/dist/latest-v6.x/docs/api/http.html#http_http)，[Child Process](https://nodejs.org/dist/latest-v6.x/docs/api/child_process.html#child_process_child_process)，[Cluster](https://nodejs.org/dist/latest-v6.x/docs/api/cluster.html#cluster_cluster)And the modules. The api introduction to the modules is not our focus. The developers can move to the nodejs network to see the corresponding information. We only have a few necessary modules here, just to state that they will not be compiled when laa is compiled. Nodejs ' modularization management, and one of the functions that is ultimately required is require, so we create a new require.as under src.

	The codes are as follows:

```java
package
{
    /*[IF-FLASH-BEGIN]*/
    public class require
    {
        public function require(path:String)
        {
        }
    }
    /*[IF-FLASH-END]*/
}
```



> /\*[IF-FLASH-BEGIN] and [IF-FLASH-END]\*/
>
> This is the identification label for the lata compiler. This indicates that this code block will not be compiled.



　　Encapsulate an event class of Event. used to send the event.


```java
package
{
    /*[IF-FLASH-BEGIN]*/
    public class Event
    {
        
        public function Event()
        {
        }
        public function on(type:String,caller):void
        {
            
        }
        public function emit(eventName:String,...arg):void
        {
            
        }
    }
    /*[IF-FLASH-END]*/
    
    //[IF-JS]Event = require('events');
}
```



　　Simple chat rooms, nodejs and two modules are enough. The rest is the logic of each class.

　　The logical code is now officially refined.



1. Setup of Servers

　　This example is simpler, so we'll set up a room, a server. New a roomServer class to create a room server, which is built with the ws module (api can refer to the api document at ws) and the logical code is as follows:

```java
package
{
	public class RoomServer
	{
		private static var _server:Object;
		public static const WebSocket:Object = require('ws');//Importing ws module
		public function RoomServer(port:int,connectionHandler:Function)
		{
			_server = new WebSocket.Server({ port: port });
			trace("启动服务器,端口号:"+port);
			trace("服务器IP地址为:"+IP);
			_server.on('connection',connectionHandler);
		}
		/**
		 * Get an ip address for this machine
		 * @return 
		 * 
		 */		
		private function get IP():String
		{
			var os:Object = require("os")
			var ifaces:Object = os.networkInterfaces();
			var ip:String= '';
			for (var dev:String in ifaces)
			{
				ifaces[dev].forEach(function(details):void
				{
					if (ip === '' && details.family === 'IPv4' && !details["internal"])
					{
						ip = details.address;
						return;
					}
				});
			}
			return ip||"127.0.0.1";
		}
	}
}
```



　　Constructive function accepts two parameters: an external port number and a client connection echo function. There is also a way to encrypt the local ip address.



2. Creates a new category of Client that represents each client's connection.

```java
   package
   {
   	public class Client
   	{
   		private var ws:Object;
   		private var dispatcher:Event;
   		public var name:String="";
   		private var  msgData:Object ={"name":"","data":""};//Define a simple message body client name, client message body;
   		public function Client(ws:Object)
   		{
   			this.name = "辣粉儿_"+(Math.random()*1000>>0).toString();//Create a name randomly.
   			this.ws = ws;
   			this.ws.on("message",this.messageHandler.bind(this));
   			this.ws.on("close",closeHandler.bind(this));
   		}
   		/**
   		 * Initializes the sender of messages to a room.
   		 * @param dis
   		 * 
   		 */		
   		public function init(dis:Event):void
   		{
   			dispatcher = dis;
   		}
   		/**
   		 * Receive client messages
   		 * @param msg
   		 */		
   		public function messageHandler(msg:Object):void
   		{
   			msgData.name = this.name;
   			msgData.data = msg;
   			dispatcher&&dispatcher.emit("message",JSON.stringify(msgData));
   		}
   		/**
   		 * Send to Client
   		 * @param msg
   		 */		
   		public function send(msg:Object):void
   		{
   			this.ws.send(msg);
   		}
   		/**
   		 * Client Disconnected
   		 * @param e
   		 */		
   		public function closeHandler(e:Object):void
   		{
   			dispatcher&&dispatcher.emit(EventName.LEAVEROOM,this);
   		}
   	}
   }
```

   

3. Creates a new room class to manage users in the room.

```java
   package
   {
   	public class Room
   	{
   		/**
   		 *Connections for all clients
   		 */		
   		public var clients:Array = new Array();
   		/**
   		 *Messages sent to listen messages
   		 */		
   		public var dispather:Event = new Event();
   		public var msgData:Object ={"name":"","data":""};//Define a simple message body client name, client message body;
   		public function Room()
   		{
   			dispather.on(EventName.MESSAGE,broadcast.bind(this));
   			dispather.on(EventName.LEAVEROOM,removeUser.bind(this));
   		}
   		/**
   		 * Add a new client
   		 */		
   		public function addPlayer(client:Client):void
   		{
   			this.clients.push(client);
   			client.init(this.dispather);
   			msgData.name ="系统:";
   			msgData.data = "欢迎"+client.name;
   			this.broadcast(JSON.stringify(msgData));
   		}
   		/**
   		 *Remove the user of the room
   		 */		
   		private function removeUser(client:Client):void
   		{
   			var index:int = this.clients.indexOf(client);
   			if(index!=-1)
   			{
   				this.clients.splice(index,1);
   				trace("系统消息:"+client.name+"离开房间");
   				msgData.name ="系统:";
   				msgData.data = client.name+"离开房间";
   				this.broadcast(JSON.stringify(msgData));
   			}
   		}
   		/**
   		 *Radio message
   		 */		
   		public function broadcast(msg:String):void
   		{
   			var len:int = this.clients.length;
   			var client:Client;
   			for(var i:int = 0;i<len;i++)
   			{
   			     client =this.clients[i];
   				 client.send(msg);
   			}
   		}
   		
   	}
   }
```

   

4. The constants of some events are placed in a single Event Name class:

```java
package
{
	public class EventName
	{
		public static const ADDROOM:String ="addroom";
		public static const NEWUSER:String ="newuser";
		public static const MESSAGE:String ="message";
		public static const LEAVEROOM:String ="leaveroom";
		public function EventName()
		{
		}
	}
}
```


5. Finally, let's refine the start-up category.

```java
package
{
	public class GameSever
	{
		/**
		 *New Room
		 */		
		public var room:Room = new Room();
		public function GameSever()
		{
			///Create room server with port number 8989, set client connection echo function
			var server:RoomServer = new RoomServer(8989,connectionHandler.bind(this));
			
		}
		private function connectionHandler(ws:Object):void
		{
			//New client connects the server, creates the clitor class, and adds to the room
			var client:Client = new Client(ws);
			this.room.addPlayer(client);
		}
	}
}
```

　　Declaration created a room class, created a server with port number 8989, created in the callback function where the client is connected`client`, the connection is added to the room. The basic structure of the server is completed and we use it.**node**Start this server. Open it.**cmd**Enter*bin-debug/h5*Under the catalogue.**node**We've compiled it.*GameSever.max.js*Documents, if any:

 ![img](/zh/2.x/layaair-as3/2d-beginners-data-communication-as3-server-chatsever-clip-image013-c61d08bc.jpg)

	 The hint that appears above indicates that our server has been successfully created and started.

## Client for Actionscript 3.0

　　The client uses the demo in the graphics of the laa Air to remodel. The place is small. The specific steps are as follows.



### Add websocket functionality

　　Found it.*ChatUI.as*This class, adds the functions of the network socket. The contents of the messages are analysed for display.

```java
package view.chat
{
	import laya.events.Event;
	import laya.net.Socket;
	import laya.utils.Ease;
	import laya.utils.Handler;
	import laya.utils.Pool;
	import laya.utils.Tween;
	
	import ui.chatList.ChatViewUI;
	
	
	/**
	 *  Chat UI
	 * @date December 2016 08
	 */	
	public class ChatUI extends ChatViewUI
	{
		/*♪ Chat content storage container ♪*/
		private var _chatInfoArr:Array;
		/*♪ Chat content entry UI storage container ♪*/
		private var _chatLineArr:Array;
		/**Telephone content cap setting (up to 50 by default)**/
		private var _chatLimitInt:int = 50;
		/**Total height of chat content entry**/
		private var _chatMsgTotalHeight:Number;
		/*♪ Emoticon container ♪*/
		private var _chatFaceResUI:ChatFaceResUI;
		private var socket:Socket;
		public function ChatUI()
		{
			super();
			init();
			socket = new Socket();
			socket.connectByUrl("ws://10.10.20.34:8989");
			socket.on("onopen",this,openHandler);
			socket.on("message",this,messageHandler);
		}
		private function openHandler(e:Object):void
		{
			trace("房间服务器已经连接");
		}
		/**
		 *Get network messages for processing.
		 */		
		private function messageHandler(msg:String):void
		{
			trace(msg);
			var deleteChatLineUI:ChatLineUI;
			var chatStr:String = onGetChatInfo(msg);
			var chatLineUI:ChatLineUI = Pool.getItemByClass("chatLineUI",ChatLineUI);
			var obj:Object = JSON.parse(msg);
			chatLineUI.init(obj);
			chatPanel.addChild(chatLineUI);
			if(_chatInfoArr.length > 15)
			{
				_chatInfoArr.shift();
				deleteChatLineUI = _chatLineArr.shift();
				deleteChatLineUI.dispose();
				chatPanel.removeChild(chatPanel);
				Pool.recover("chatLineUI",deleteChatLineUI);
				onReChatLinePos();//Re-schedule chat entries
			}
			chatLineUI.y = _chatMsgTotalHeight;
			_chatInfoArr.push(chatLineUI.height);
			_chatLineArr.push(chatLineUI);
			
			chatInfo.text = "";
			_chatMsgTotalHeight += chatLineUI.height;
			chatPanel.vScrollBar.max = chatPanel.contentHeight;
			chatPanel.vScrollBar.value=chatPanel.vScrollBar.max;
		}
		
        ......
	}
}
```

　　You can see that we moved the sending logic of the previous demo click button to the receiving message. The messages received are processed and displayed in the chat window.



### Change click event

　　Previously, the single-boarding version was to display the contents of the input box directly to the chat window, but the web version required service-end broadcasting, and the sender button was sent to the server, which broadcast to other users.

```java
private function onSendMsgClick(evt:Event):void
{
    this.socket.send(chatInfo.text);
}
```

　　As you can see, the logic of the click has become sent to the server.



### Remodel ChatLineUI

　　`ChatLineUI`It's this kind of thing.`init`We'll pass on one.`Object`, the name of the stored message and the message body.

```java
public function init(msg:Object):void
{
    this.pos(0,0);
    if(_textfiled == null)
    {
        _textfiled = new HTMLDivElement();
        addChild(_textfiled);
    }
    _textfiled.width = 945;
    _textfiled.style.color = "#c0c0c0";
    _textfiled.style.fontSize = 26;
    _textfiled.style.valign = "middle";
    var hostStr:String = "<span style='color:#ffcc00;'>"+msg.name+"</span>:";
    var pindaoStr:String = "<span style='color:#ff9900;'>【世界】</span>"+ "<img src='chat/face1.png' width='45px' height='45px' ></img>" + hostStr;
    _textfiled.innerHTML = pindaoStr  +  msg.data;
    
    _textfiled.height = _textfiled.contextHeight + 4;
}
```

　　Our client has also been modified to this end.

 ![img](/zh/2.x/layaair-as3/2d-beginners-data-communication-as3-server-chatsever-clip-image019-22a8fd9e.jpg)

　　Entering the room server will give us a welcome message: name randomly named`Hot powder`。

　　Then we're opening a client and entering the information display interface as follows:

 ![img](/zh/2.x/layaair-as3/2d-beginners-data-communication-as3-server-chatsever-clip-image021-398d7ce0.jpg)

 ![img](/zh/2.x/layaair-as3/2d-beginners-data-communication-as3-server-chatsever-clip-image023-518d6743.jpg)

　　You can see that the message between the two forms has been synchronized.

　　So we're basically done talking.



## Server debug

　　The server is often debugged during the development process.**nodejs**There are many methods of debugging the server, and a lot of plugins are available online, and we present one of the simplest and best methods of debugging.**vscode**Debug.

　　Download the latest version of vscode and open our server items*bin-debug/h5*Contents.

 ![img](/zh/2.x/layaair-as3/2d-beginners-data-communication-as3-server-chatsever-clip-image024-6406134c.png)

　　Enter the debug interface directly on F5, as follows.

 ![img](/zh/2.x/layaair-as3/2d-beginners-data-communication-as3-server-chatsever-clip-image026-e0c1fa32.jpg)

 

## Summary

　　So we saw the Laya compiler give it to us.**ActionScript3**Powerful life, real full platform, full end development. Our example is simply a demo, and we need developers to optimize and adapt, and we need to do this only to help us get rid of it.
