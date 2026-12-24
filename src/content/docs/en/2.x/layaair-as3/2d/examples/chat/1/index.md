---
title: "WebSocket Server in Mixed-Arrangement Chat Room"
description: "LayaAir 2.x tutorial on WebSocket Server in Mixed-Arrangement Chat Room."
slug: "layaair-as3/2d/examples/chat/1"
draft: true
---

At the beginning of the design, the Laya Air engine, although primarily used for game-oriented client development, was developed with the prevalence of Nodejs, and the final document compiled by Laya Air is the js language. The development of servers in AS, TS languages supported by Layaair is also a good option, allowing our client programs to be developed both before and after!

In this example, we have developed a graphic mixroom in AS3.0, which includes a back-to-back development lesson. This lesson begins with AS3.0 to develop the Nodejs WebSocket chat server and with laa Air to compile and generate the nodejs running server code.



## Download and install nodejs

　　The development of nodejs is certainly not without the installation of nodejs.[https://nodejs.org/en/](https://nodejs.org/en/) Downloads the steady version of nodejs. Then basically the whole line is installed. Complete installation, open cmd input.`node -v` If the corresponding version information is shown, the installation has been successful (figure 1). The details on Nodejs are not described here. See API documents on the Nodejs Chinese network.http://nodejs.cn/api/。

  ![img](/zh/2.x/layaair-as3/2d-examples-chat-2-1-974fc610.png)<br/>(Figure 1)



## Download nodejs server WS module

When developing an instant chat server, the node server's Websocket module requires a third-party module, where we can choose the ws module (the developers can replace them with their familiar third-party module).

Open cmd, enter the directory where you want to store ws, enter`npm install ws `Back to the car. We can see the following hint (figure 2). This is a sign of our success in downloading to the tools directory under Disk E, where we download the catalogues that are created under the name: node_modules, which contains files such as ws.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-2-6c1a248d.png)<br/>(Figure 2)



## New Server Item

Creates a new Actionscript project in Flash Builder called GameServer and changes the start-up type GameServer.as to remove the code that inherited Sprite, and the server end runs in node, so there is no need to inherit the display class.
````java
package
{
	/**
	 *Chat Room Server
	 */	
	public class GameServer
	{
		public function GameServer()
		{
			
		}
	}
}
````
Runs using Layaair to see the creation of the h5 directory and the corresponding js file under bin_debug. Copy the node_modules that we generated when we installed ws to the h5 directory for server application.



## AS3 call nodejs original module method

In nodejs, there are more modules, such as ws, events, os (ref. NodejsaPI), which will be used in this course, and the import of js is mandatory when required.

```
// Import WebSocket module:
const WebSocket = require('ws');
// Quote Server class:
const WebSocketServer = WebSocket.Server;
// Example:
const wss = new WebSocketServer({ port: 3000});
```

In the above code, the webSocket module is imported by require () method and then used exemplifyly. How then does the AS3.0 language that is compiled in Layair be used?

We've been observing the following code, and we've been using the AS3 language method supported by Laya Air.`__JS__()`, which can be imported using the native js method, import and generate classes (or objects) and then be used exemplifyably.

```
		/***Import Server** from NodeJs original WebSocket module */
		const WebSocketServer:Object = __JS__("require('ws').Server");
		
		//Create server with port number 8999
		const server:Object = new WebSocketServer({ port: 8999 });
```
```
		//Import the NOdejs primary os system operating module
		var os:Object =__JS__("require('os')")
		
		//Gets a list of network interfaces.
		var ifaces:Object = os.networkInterfaces();
```

In this lesson, we've used all of the original js methods we need.`__JS__()`。



## Setup of Chat Servers

### Server needs analysis

When the nodejs server was prepared and we learned how AS3 used the js birth method, we started with the formal setting up of the chat server. A simple analysis of the needs was made (figure 3).

1.The main group, GameServer, establishes a socket server to identify the IP address and listen to client connections.

2.Room type Room, which manages the connection with the client, including client addition, departure, broadcasting, client list updates, etc.

3.Client class Client, which connects to each client, generates a long-link mirror for incoming and outgoing messages.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-3-e1e4bc8e.png)<br/>(Figure 3)

### Main GameServer

The main class is simpler, and the ws module is imported to build the server, and the OS module is imported to detect hardware network IP information for the server, etc.

Attention is drawn to the inclusion of the js original bind (this) method in the listening process, where we are required to join the js original method of binding fields because we do not use the Layaair engine, otherwise the global object in the method will not be found.

The main class logical code is as follows:

```
package
{
	public class GameServer
	{
		/**New chat room ***/
		private var room:Room = new Room();
		
		/***Import third-party WebSocket server module** */
		private const WebSocketServer:Object = __JS__("require('ws').Server");
		
		/***WebSocket server** */
		private var server:Object;
		
		public function GameServer()
		{
			///Create server with port number 8999
			server = new WebSocketServer({ port: 8999 });
			trace("启动服务器,端口号:"+8999);
			trace("服务器IP地址为:"+IP);
			//Server listens to client connection events (with js native fields tied bind (this)
			server.on('connection',connectionHandler.bind(this));
		}
		
		/**
		 * Client connection successful
		 * @param webSocket will assign a client webSocket mirror when connected
		 */		
		private function connectionHandler(webSocket:Object):void
		{
			trace("有玩家上线了！！！")
			//New client connection server to create cliet class
			var client:Client = new Client(webSocket);
			//Add to Room
			room.addUser(client);
		}
		
		/**
		 * Get an ip address for this machine
		 */		
		private function get IP():String
		{
			//Import the NOdejs primary os system operating module
			var os:Object =__JS__("require('os')")
			//Gets a list of network interfaces.
			var ifaces:Object = os.networkInterfaces();
			//IP address
			var ip:String= '';
			//Through the network interface, get your current ip address
			for (var dev:String in ifaces)
			{
				//There are multiple interfaces, including physical addresses, IP addresses, etc.
				var info:Object=ifaces[dev]
//				trace(info)
				for(var i:String in info)
				{
					if (ip === '' && info[i].family === 'IPv4' && !info[i]["internal"])
					{
						ip = info[i].address;
						return ip;
					}
				}
			}
			return ip;
		}
	}
}
```





### Room Management Room

The main role of this category is client management, and many of these rooms are created in the usual chat rooms, such as “groups” that are equivalent to rooms, and multiple groups of rooms, and in this course we have only one room, on which students can expand.

In addition to the normal needs of the rooms, such as new rooms, leaving the rooms and receiving messages, the following logic should be borne in mind:

1.The client nickname list has been used mainly to detect renames on the client and to update the user list.

2.The nodejs event launcher module EventEmitter was imported into the room class to monitor events and data transmission, which is more efficient at the server level than the event in the Layaair engine and is therefore recommended to use the original.

3.Before the logical code is prepared, messages need to be formatted and aligned, and separate messages are recommended for management.
Less information was given during the course, which was divided into login messages, chat messages (including system messages) and user list messages, so no messages were created.

Room class codes are as follows:

```
package
{
	/**
	 *Client room management
	 * @author CHENZHENG
	 * 
	 */	
	public class Room
	{
		/***Connections to all clients*/
		public var clients:Array = [];
		/***List of nicknames for all clients* */
		public var clientNames:Array=[];
			
		/***Original Nodejs Event Send Module***/
		public var EventEmitter:Object =__JS__("require('events').EventEmitter");
		
		/**Sender of the webSocket event** */
		public var eventEmitter:Object=new EventEmitter();
		
		/****Defines a simple message body (note: 1 is the head of the system)*** */
		public var msgData:Object ={"name":"","head":-1,"data":""};
		
		public function Room()
		{
			//Interception-generated event (js native field binding bind (this))
			eventEmitter.on("message",onMessage.bind(this));
			//Interception of leaving the room (js native domain binding bind (this))
			eventEmitter.on("leaveRoom",removeUser.bind(this));
		}
		/**
		 * Add a new connected client
		 */		
		public function addUser(client:Client):void
		{
			//Add a client
			this.clients.push(client);
			//Client message event object for sending messages
			client.eventEmitter=this.eventEmitter;
			
			//Send an online user list to new clients (for judging is rename and updating of user list)
			var msgClients:Object={"clients":this.clientNames}
			//Send User List
			client.webSocket.send(JSON.stringify(msgClients))
		}
		/**
		 *Remove room users
		 */		
		private function removeUser(client:Client):void
		{
			//Finds a nick index for a outgoing client
			var index:int=clientNames.indexOf(client.clientName);
			//If you find it,
			if(index!=-1)
			{
				//Removes the outgoing client nickname
				clientNames.splice(index,1);
			}
			
			//Find Client Index
			var index1:int = this.clients.indexOf(client);
			//If you find it,
			if(index1!=-1)
			{	
				//Remove an exit client
				this.clients.splice(index1,1);
				//Leave message hint
				trace("系统消息:"+client.clientName+"离开了房间！");
				msgData.name ="系统";
				msgData.head=-1;
				msgData.data = "“"+client.clientName+"”离开了我们的房间！！";
				//System radio leaving messages.
				this.broadcast(JSON.stringify(msgData));
			}
			
			//Update User Nick List
			updateClientNames();
		}
		
		/**
		 *Message received.
		 */
		private function onMessage(msg:Object):void
		{
			//The messages received fall into two categories: login user nicknamed messages, conversation messages
			//Update client name and send a welcome message if you have just connected
			if(msg.hasOwnProperty("login"))
			{
				//Connection Hint
				msgData.name="系统";
				msgData.head=-1;
				msgData.data ="欢迎“"+msg.name+"”加入我们的房间！！";
				this.clientNames.push(msg.name);
				//Update User Nick List (broadcast to everyone)
				updateClientNames();
			}else//Otherwise, you can use the conversation directly.
			{
				//Directly Generate Dialogue Message
				msgData.name = msg.name;
				msgData.head=msg.head;
				msgData.data = msg.data;
			}
			
			//Systematic broadcast of conversations or welcome news
			this.broadcast(JSON.stringify(msgData));
		}
		
		/**
		 * Radio message
		 * Message string sent by @param msg
		 */		
		public function broadcast(msg:String):void
		{
			//Retrieve total clients
			var len:int = this.clients.length;
			var client:Client;
			//Walk through all clients and send messages
			for(var i:int = 0;i<len;i++)
			{
				client =this.clients[i];
				client.webSocket.send(msg);
			}
		}
		/**
		 * Add user nicknames and broadcast them to everyone
		 * New user nickname for @paramclientName
		 */		
		public function updateClientNames():void
		{
			//User List Information
			var msgClients:Object={"clients":this.clientNames};
			//Broadcast to all clients
			broadcast(JSON.stringify(msgClients));
		}
	}
}
```



### Client classCliet

The current-end connection to the server will generate a front-end client-end mirror with the same socket as the front-end, and the message reception and dispatch is between the two brothers. The Client class therefore mainly serves to listen to the message event and the client-end break-up, and then informs the room to handle the follow-up logic.

Cliet class codes are as follows:

```
package
{
	/**
	 *Client-end mirror when the server is connected
	 * @author CHENZHENG
	 */	
	public class Client
	{
		/***Client-end mirror socket* */
		public var webSocket:Object;
		/***Original nodejs event sender** */
		public var eventEmitter:Object;
		/***Connected client name** */
		public var clientName:String="";
		/***Message body (note: 1 for system header)** */
		private var  msgData:Object ={"name":"","head":-1,"data":""};
		
		public function Client(webSocket:Object)
		{
			//Examples of socket
			this.webSocket = webSocket;			
			//Client message listening (with js native field tied bind (this)
			this.webSocket.on("message",messageHandler.bind(this));
			//Client off wire (with js native field binding bind (this)
			this.webSocket.on("close",closeHandler.bind(this));
		}
		/**
		 * Receive client messages
		 * @param msg
		 */		
		public function messageHandler(msg:String):void
		{
			//Message to obj
			var obj:Object=JSON.parse(msg);
			//Update client name
			this.clientName=obj.name;
			//Client has a message, which corresponds to an event in the laa Air engine, with data
			eventEmitter&&eventEmitter.emit("message",obj);
		}
		/**
		 * Client Disconnected
		 */		
		public function closeHandler():void
		{
			//Send client departure message
			eventEmitter&&eventEmitter.emit("leaveRoom",this);
		}
	}
}
```



## Compile running servers

When the server is installed, compile code! Open cmd and enter into the *bin-debug/h5* directory. **node** runs the *GameSever.max.js* file, which we have compiled, and it can be seen that the server is already running (figure 4).

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-4-4697979a.png)<br/>(Figure 4)



Of course, it is not easy to debug in cmd and it is not possible to interrupt the debugging if there is a code error, so students are advised to download the Visual Studio Code running server to support the code viewing query and debugging! (Figure 5)

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-5-f8d28168.png)<br/>(Figure 5)

This section ends with any logical questions about the code above that can be tested during the preparation of the client.
