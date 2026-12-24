---
title: "chat room client GUI (Part 1)"
description: "LayaAir 1.x documentation for chat room client GUI (Part 1)."
slug: "layaair-as3/2d/examples/chat/2"
draft: true
---

### Simple client requirement analysis

In the last lesson, we explained the course of developing webSocket chat server with AS3, which we began to study on the client side. First of all, the need to sort out, clear ideas! (Figure 1) 

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-60-aeef2fd7.png)<br/>（Picture 1） 

According to mind map analysis, the contents of the client include the main class (socket connection and process management), login interface, chat interface, expression interface and chat dialogue bar. Some of the contents include the production of UI interface and the realization of program logic. Reference diagrams and logic are as follows:

Login interface
Game player nickname input, and according to the user list sent by the server to check whether the duplicate name; click the refresh button to customize avatars; click the OK button on the chat interface and login to the server to send information.

 ![img](/zh/2.x/layaair-as3/2d-examples-chat-2-6-04940836.png)<br/>（Picture 2）

Chat main interface
The user inputs the content to be sent, and the content may include the selected emoticon; click the send button, the client sends the data to the server; the client receives the chat message broadcast by the server, and generates a chat dialog of the text and text to be displayed in the chat box.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-7-151067e4.png)<br/>（Picture 3）

Facial expression selection interface
Click on the expression and generate the expression logo into the chat interface input box. In this statement, the resources used are all the original developers, this example is only for research and learning, source and resources do not use.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-8-6aec7146.png)<br/>（Picture 4）



### Create a project and connect to the WebSocket server

Open the LayaAir IDE, create a new empty project, select the type ActionScript3.0 project, project name ChatClient. Then import the project through Flash Buider (Flash Buider environment configuration see "Technical Documentation -2D Basics"). The new ChatClient.as class inherits from the laya engine's Sprite class and is set as the default application.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-9-30295080.png)<br/>（Picture 5）

We first initialize the engine in the class and establish the socketInit () method, which is connected to the port number of the server erected in the last class through the IP.

LayaAir engine socket browser webSocket package, be careful not to use the Flash version of the Socket, or compile error.

After the socket was instantiated, we monitored three events:

Event.OPEN，Monitor whether the server is connected, and the connection triggers the event.

Event.MESSAGE，If the message is heard, the message is received and the data is triggered, further logical processing can be made according to the data.

In the server setup course, we talked about the chat room mainly using three kinds of messages, the login message, the dialogue message and the user's nickname list message. The login message is received by the server, so we only recognize the "dialogue message" and "the user's nickname list message" when the client receives the message event.

Event.ERROR，Monitor whether the connection is wrong, after the error, the connection will be broken, can be used as a broken network hint.

The specific code is as follows

```
package
{
	
	import laya.display.Sprite;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.net.Socket;
	import laya.webgl.WebGL;
	
	/**
	 *Chat system client
	 * @author CHENZHENG
	 * 
	 */	
	public class ChatClient extends Sprite
	{

		/***客户端webSocket****/
		public static var socket:Socket;
		
		/***是否连接上webSocket服务器****/
		public static var isConnect:Boolean=false;
		
		public function ChatClient()
		{
			//Initialize Engine
			Laya.init(1280, 768,WebGL);
			//Minimum Scale
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Autoscreen
			Laya.stage.screenMode = Stage.SCREEN_HORIZONTAL;
			
			//Connect to Servers
			socketInit();
		}
		
		/**初始化webSocket,连接服务器*/
		private function socketInit():void
		{
			//Example ClientSocket
			socket = new Socket();
			//Whether to listen to the server
			socket.on(Event.OPEN,this,socketOpen);
			//Listen to messages sent by the server
			socket.on(Event.MESSAGE,this,socketMessage);
			//Listening to a bug
			socket.on(Event.ERROR,this,socketError);
			
			//Connect to Servers
			socket.connect("10.10.20.51",8999);
			//Method 2: socket.contractByUrl("ws://10.10.20.51:8999");
		}
		
		/**webSocket错误,服务器断开*/
		private function socketError():void 
		{
			//Server connection aborted
			isConnect=false;
		}
		
		/**收到webSocket消息*/
		private function socketMessage(msg:String):void
		{
			//Messages received are divided into two categories: user nickname list messages, dialogue messages
			trace("收到消息："+msg);
			//Convert JSON string to object
			var obj:Object=JSON.parse(msg);
			//Whether or not user list type
			if(obj.hasOwnProperty("clients"))
			{
				trace("用户昵称列表-----"+obj.clientNames);
			}//是否聊天信息
			else if(obj.hasOwnProperty("name"))
			{
				trace("用户消息-----"+obj.name+obj.head+obj.data);
			}
		}
		
		/**webSocket已连接**/
		private function socketOpen():void
		{
			trace("服务端连接成功！")
			//Server connected
			isConnect=true;
		}
	}
}
```

Run the server in cmd node, and then we compile and run the client, we can see the server cmd console display output: “A player is online ! ”。

In the Google browser page running on the client, press F12 to open debugger. We can see that we have received the "user list" message, because no other user has logged in, and he has not sent the login message to the server, so the user list is empty.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-90-3fcb2526.png)<br/>（Picture 6）



### Create a visual interface

After the server can connect successfully, we begin to make the chat client UI interface, including the login, chat, and expression selection interface.

First, we import the resources in LayaAir IDE, and we copy the fine arts resources into the ...\ChatClient\laya\assetsdirectory and refresh them in the IDE. You can see that three folders are included, UI resources are stored in chat, face is a chat expression, and icon_head is the user's head image (Figure 7).

Note: because the expression and image of the image need to be used in a graphic mix, so it can not be packaged into an atlas. Right click on the folder, click on the default property settings, and select "do not pack" in the pop-up "directory properties settings" interface.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-91-2c272540.png)<br/>（Picture 7）

Interface production here we simply introduce, no detail guidance! For the detailed tutorial, please refer to the "technical document - LayaAir IDE".

In the project manager, the new Login.ui is built, and the type is the Dialog dialog box (with a pop-up animation effect). Drag into the corresponding components and resources from chat into the results shown below (Figure 8). Variable names are selected for the selected controls. The names of VaR variables are txt_warning, txt_name, icon_head, btn_head and btn_ok. They will generate global public variables after publishing.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-92-37956d71.png)<br/>（picture 8）



In the project manager, the new Chat.ui is built, and the type is View page. Drag into the corresponding components and resources from chat into the results shown below (Figure 9). The variable names are in order:icon_head、txt_name、chatPanel、chatInfo、btn_face、btn_send。

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-93-2ebb8120.png)<br/>（picture 9）



In the project manager, a new chatFace.ui is built, dragged from the chat into the expression picture, and eventually converted to the List component to achieve the effect shown in the following figure (Figure 10). The VaR variable is named faceList.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-94-7f8e4447.png)<br/>（picture 10）



The shortcut key F12 is released, and the project is viewed under code mode. The UI folder is generated in the project. There are three UI display classes: ChatUI.as, ChatFaceUI.as and LoginUI.as. In these three classes, we must not directly add logical codes, and we can implement logic in their derived classes, because if we modify the interface in IDE, we will overwrite the original class when we republish it, and the logic code before it will disappear.



### Login interface function

The main function of login interface is to select names and select avatars for the client, and send "login message" to the server. After receiving the server, the user list and nickname list will be updated. The new LoginView.as is inherited from LoginUI.

The concrete logic is as follows:

1. Check the same method

First, the online nickname list is obtained from the server side, and then it is judged by the inputted nickname.

Note: when the client and server are just connected, the client mirroring in the server is not nickname. After the login message is assigned, the assignment is resolved, and the list of nicknames is sent to all users. As a result, you can see that when the first user is connected, the list of nicknames sent by the server is empty.

Duplicate detection: through the frame of the focus of judgment on the nickname input, focus that are input, do not perform duplicate detection; when the focus is lost that input, perform duplicate checks, such as repetition, display a warning.

2. The function of head changing is relatively simple, which is equivalent to the round selection of the head picture, the head information is kept on the client side, and each chat message is sent with this information.

3. Send the login message. Message body format: {"login":"","name":ChatClient.clientName}; The name is empty or the same, or no socket connection cannot login and send messages, and display a warning message.

The code is as follows:

```
package view
{
	import laya.events.Event;	
	import ui.LoginUI;

	/**
	 * Login interface and functionality
	 * @author CHENZHENG
	 * 
	 */	
	public class LoginView extends LoginUI
	{
		/**是否重名*/
		private var isSameName:Boolean=false;
		
		public function LoginView()
		{
			//Warning temporarily hidden
			this.txt_warning.visible=false;
			//Limit Character Inputs
//			this.txt_name.restrict="a-zA-Z\u4e00-\u9fa5";
			//Listening to Text Inputs
			this.txt_name.on(Event.INPUT,this,onInput)
			//Whether the focus of listening to the text box is off
			this.txt_name.on(Event.BLUR,this,onIsName)
			//Confirm button bugging
			this.btn_ok.on(Event.MOUSE_DOWN,this,onLogin)
			//Head brush button bugging
			this.btn_head.on(Event.MOUSE_DOWN,this,onChangeHead)
		}
		
		/**修改用户头像*/
		private function onChangeHead():void
		{
			//Increased head numbering
			ChatClient.headIndex++;
			//Up to number 15, or we start over.
			if(ChatClient.headIndex>15) ChatClient.headIndex=0
			//Change the player's head
			this.icon_head.skin="icon_head/head"+ChatClient.headIndex+".png"
		}
		
		/**正在输入文本*/
		private function onInput():void
		{
			//Warn not to show when entering text
			this.txt_warning.visible=false;
			//Initialise warning text
			this.txt_warning.text="您的昵称已被占用，请重新输入"
			//No rename
			this.isSameName=false;
		}
		
		/**检查是否重名*/
		private function onIsName():void
		{
			//Name Input Box Text
			var txt:String=txt_name.text;
			//Check for renaming
			if(ChatClient.clientNames.indexOf(txt)!=-1)
			{
				//Show warnings when renameed
				this.txt_warning.visible=true;
				this.isSameName=true;
			}else
			{
				//User name successful without name
				ChatClient.clientName=txt;
			}
		}
		
		/**登录*/
		private function onLogin():void
		{
			//Note: If the focus moves from the text input box, the engine will trigger a loss of focus event before the mouse event!
			//Login is not allowed if renameed and no server is connected
			if(isSameName||!ChatClient.isConnect) return;
			
			//No nick for the user
			if(ChatClient.clientName=="")
			{
				//Modify Warning Message
				this.txt_warning.text="登录前必须输入用户昵称！"
				//Show Warnings
				this.txt_warning.visible=true;
				//Exit Login
				return;
			}
			
			//User login information data
			var  msgLogin:Object ={"login":"","name":ChatClient.clientName};
			//Send user login information to the server
			ChatClient.socket.send(JSON.stringify(msgLogin));
			//Send loginable events
			this.event("loginOK");
		}
	}
}
```



Modifys the main category ChatCliet.as, adding properties such as user nickname lists, user nicknames, header numbers, and login interface examples. Load resources and exemplify login interfaces. Note: An example is displayed before a socket connection is made, otherwise the part of the message received is misdirected and the object is empty.

The modified master code is as follows:

```
package
{
	import laya.display.Sprite;
	import laya.display.Stage;
	import laya.events.Event;
	import laya.net.Loader;
	import laya.net.Socket;
	import laya.utils.Handler;
	import laya.webgl.WebGL;

	import view.LoginView;
	
	/**
	 *Chat system client
	 * @author CHENZHENG
	 * 
	 */	
	public class ChatClient extends Sprite
	{
		/***登录界面****/
		private var login:LoginView;
		
		/***游戏所需资源数组****/
		private var assetArr:Array=[{url: "res/atlas/chat.atlas"}];
		/***客户端webSocket****/
		public static var socket:Socket;
		/***是否连接上webSocket服务器****/
		public static var isConnect:Boolean=false;
		
		/***用户昵称（用户昵称）****/
		public static var clientName:String="";
		/***用户昵称列表****/
		public static var clientNames:Array=[];
		/**用户头像编号*/
		public static var headIndex:int=0;
		
		public function ChatClient()
		{
			//Initialize Engine
			Laya.init(1280, 768,WebGL);
			//Minimum Scale
			Laya.stage.scaleMode = Stage.SCALE_SHOWALL;
			//Autoscreen
			Laya.stage.screenMode = Stage.SCREEN_HORIZONTAL;
			
			//Resource requirements for loading engines
			Laya.loader.load(assetArr, Handler.create(this, onLogin));
			
		}
		/**加载完资源，实例化登录UI*/		
		private function onLogin():void 
		{
			//Example Login Interface
			login=new LoginView();
			//Popup Login Interface
			login.popup();
			//Listening to a successful login
			login.on("loginOK",this,onChatUI);
			//Center position
			login.pos(Laya.stage.width - login.width>>1,Laya.stage.height - login.height>>1);
			
			//Connect to Servers
			socketInit();
		}
		
		/**登录设置成功后，打开聊天界面*/
		private function onChatUI():void
		{		
        	//Close Login Interface
			login.close();
		}
		
		/**初始化webSocket,连接服务器*/
		private function socketInit():void
		{
			//Example ClientSocket
			socket = new Socket();
			//Whether to listen to the server
			socket.on(Event.OPEN,this,socketOpen);
			//Listen to messages sent by the server
			socket.on(Event.MESSAGE,this,socketMessage);
			//Listening to a bug
			socket.on(Event.ERROR,this,socketError);
			
			//Connect to Servers
			socket.connect("10.10.20.51",8999);
			//socket.connectByUrl("ws://10.10.20.51:8999");
		}
		
		/**webSocket错误,可能接服务器断开*/
		private function socketError():void 
		{
			//Server connection aborted
			isConnect=false;
			//Error hint
			login.txt_warning.text="服务器断开，无法登录！！"
			//Show hints
			login.txt_warning.visible=true;
		}
		
		/**收到webSocket消息*/
		private function socketMessage(msg:String):void
		{
			//Messages received are divided into two categories: user nickname list messages, dialogue messages
			trace(msg)
			//Convert JSON string to object
			var obj:Object=JSON.parse(msg);
			//Is the user list type
			if(obj.hasOwnProperty("clients"))
			{
				//Update User Nick List
				clientNames=obj.clients;
				trace("用户昵称列表-----"+ChatClient.clientNames);
			}//是否是聊天信息
			else if(obj.hasOwnProperty("name"))
			{
				trace("用户消息-----"+obj.name+obj.head+obj.data);
			}
		}
		
		/**webSocket已连接**/
		private function socketOpen():void
		{
			//Server connected
			isConnect=true;
			//Warning message does not appear
			login.txt_warning.visible=false;
		}
	}
}
			
```



To compile and run the customer service end code, we can see that the login interface has been displayed, and the name and switch head image function is normal. Take the nickname after click the login button, because no duplicate names, so submit messages and close the interface. In Google browser, press F12 to open debugger. We can see that "login information" has been sent out and received the reply of the server on the console. New user nicknames list and welcome message (Figure 11).



![img](/zh/2.x/layaair-as3/2d-examples-chat-2-95-3757031f.png)<br/>（Picture 11）
