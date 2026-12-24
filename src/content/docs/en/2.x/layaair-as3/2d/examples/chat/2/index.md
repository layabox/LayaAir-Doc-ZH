---
title: "The client of mixed layout chat room (I)"
description: "LayaAir 2.x tutorial on The client of mixed layout chat room (I)."
slug: "layaair-as3/2d/examples/chat/2"
draft: true
---

### Client Simple Requirement Analysis

In the last lesson, we explained the course of developing webSocket chat server with AS3. In this lesson, we started the research of client side. First of all, the needs are sorted out and ideas are sorted out. (Fig. 1)

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-60-aeef2fd7.png)<br/>(Figure 1) 


According to Mind Map analysis, the content of client includes the main class (socket connection and process management), login interface, chat interface, expression interface, chat bar, and part of the content includes UI interface production and program logic implementation. References and logic are as follows:

Login interface
Player's nickname input, and according to the list of users sent by the server to check whether rename; click the refresh button to customize the avatar; click the confirmation button to login to the chat interface and send login information to the server.



 ![img](/zh/2.x/layaair-as3/2d-examples-chat-2-6-04940836.png)<br/> (Figure 2)

Chat main interface
Users input and send content, which can include the selected expression identification; click the send button, the client sends data to the server; the client receives the chat message broadcasted by the server, and generates a chat bar mixed with pictures and text to display in the chat box.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-7-151067e4.png)<br/> (Figure 3)

Expression selection interface
Click on the selected expression to generate the expression logo into the chat interface input box. Here's a statement: All the resources used are owned by the original developer. This example is only for research and learning. The source code and resources are not commercially available.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-8-6aec7146.png)< br / > (Figure 4)



### Create projects and connect to WebSocket servers

Open LayaAir IDE, create an empty project, select the type of ActionScript 3.0 project, the project name is ChatClient. Then import the project through Flash Buider (see "Technical Documents - 2D Foundation Chapter" for Flash Buider environment configuration). The new ChatClient. as class inherits from the Laya engine's Prite class and is set as the default application.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-9-30295080.png)<br/> (Fig. 5)

We first initialize the engine in the class, and establish socketInit () method, which connects with the server set up in the last lesson through IP and port number.

Socket in LayaAir engine is the encapsulation of browser webSocket. Be careful not to use Flash version Socket, otherwise compilation will error.

After socket instantiation, we listened to three events:

Event. OPEN, which monitors whether to connect to the server and triggers the event after connection.

Event. MESSAGE, which monitors whether a message is received or not, triggers after receiving the message data, can be further processed according to the data.

In the course of Server Setup, we talked about three kinds of messages used in chat room: login message, conversation message and user nickname list message. The login message is received by the server, so we can only identify "conversation message" and "user nickname list message" in the event that the client receives the message.

Event. ERROR, monitor whether the connection is wrong, after the error is reported, the connection will be disconnected, you can make a disconnection prompt.

The code is as follows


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

		/*** Client webSocket****/
		public static var socket:Socket;
		
		/*** Whether to connect to the webSocket server****/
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
		
		/** Initialize webSocket, connect to server*/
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
		
		/**webSocket error, server disconnected*/
		private function socketError():void 
		{
			//Server connection aborted
			isConnect=false;
		}
		
		/**WebSocket message received **/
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
			}//Chat Information
			else if(obj.hasOwnProperty("name"))
			{
				trace("用户消息-----"+obj.name+obj.head+obj.data);
			}
		}
		
		/**WebSocket connected**/
		private function socketOpen():void
		{
			trace("服务端连接成功！")
			//Server connected
			isConnect=true;
		}
	}
}
```


The node runs the server in cmd, and then we compile and run the client. We can see that the output is displayed in the CMD console of the server: "Some players are online!!".

When you open the debugging tool by pressing F12 on the Google Browser page running on the client side, we can see that you have received the "User List" message, because no other user has logged in and no login message has been sent to the server, so the user list is empty.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-90-3fcb2526.png)< br / > (Figure 6)



### Creating Visual Interface

After the server was able to connect successfully, we started to make a chat client UI interface, including login, chat, expression selection interface.

First, import resources in LayaAir IDE. We will copy the classified art resources into the \ ChatClient laya assets directory and refresh them in IDE. It can be seen that there are three folders, the chat contains UI resources, the face contains chat expressions, and the icon head contains the user's head image (Figure 7).

Note: Because facial expressions and head pictures need to be mixed with pictures and text, they can not be packaged into an atlas. Right-click on the folder, click on the default property settings, and select "Not packaged" in the pop-up "Catalog Property Settings" interface.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-91-2c272540.png)<br/> (Figure 7)

Interface production here we briefly introduce, do not make detailed guidance! For detailed tutorials, please refer to "Technical Documents - LayaAir IDE Chapter".

A new Login. UI is created in the Project Manager with the type of Dialog dialog (with pop-up animation effects). Drag the corresponding components and resources from the chat to compose the effect shown in the following figure (Figure 8). The variable names of the selected controls are txt_warning, txt_name, icon_head, btn_head and btn_ok, which generate global public variables after publication.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-92-37956d71.png)<br/> (Figure 8)



Create a new Chat. UI in the Project Manager, type View page. Drag the corresponding components and resources from chat to form the effect shown in the figure below (Figure 9). The VaR variable names are icon ﹣ head ﹣ TXT ﹣ name ﹣ chatpanel ﹣ chatinfo ﹣ BTN ﹣ face ﹣ BTN ﹣ send.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-93-2ebb8120.png)<br/> (Figure 9)



Create a new chatFace. UI in the project manager, drag the emoticons from the chat and convert them into List components to achieve the effect shown below (Figure 10). The var variable is named faceList.

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-94-7f8e4447.png)<br/> (Fig. 10)



Press F12 to publish. View the project in code mode. The project generates a UI folder, which contains three UI display classes: chatui.as, chatfaceui.as and loginui.as. In these three classes, we must not add logic code directly. We can implement logic in their derived classes, because if the interface is modified in the IDE, the original class will be overwritten when redistributed, and all the logic code written before will disappear.



### Login Interface Function

The main function of the login interface is to select the name and avatar for the client and send the "login message" to the server. The server will update the list of users and nicknames when it receives it. New LoginView. as inherits from LoginUI.
The concrete logic is as follows:

1. Check the method of renaming

First, we need to get an online list of nicknames from the server, and then we can judge by the input nicknames.

Note: When the client is connected to the server, the client image in the server does not have a nickname. The assignment is resolved after the "login message" and the list of nicknames is updated and sent to all users. So you can see that after the first user connects, the nickname list sent by the server is empty.

Duplicate Name Detection: By judging the focus of the nickname input box, when there is a focus, it indicates that the input is in progress, and does not perform duplicate name detection; when the focus is lost, it performs duplicate name checking, such as duplicate name, to display warning information.

2. The function of changing the head image is relatively simple, which is equivalent to rotating the head image. The head image information is saved in the client, and this information is carried every time the chat message is sent.

3. Send login message. The message body format is {"login":"", "name": ChatClient. clientName}; the name is empty or renamed, or no socket connection can not log in and send messages, and display warning information.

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
		/** Is the name renameed?*/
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
		
		/**Modified user image*/
		private function onChangeHead():void
		{
			//Increased head numbering
			ChatClient.headIndex++;
			//Up to number 15, or we start over.
			if(ChatClient.headIndex>15) ChatClient.headIndex=0
			//Change the player's head
			this.icon_head.skin="icon_head/head"+ChatClient.headIndex+".png"
		}
		
		/**Text entered*/
		private function onInput():void
		{
			//Warn not to show when entering text
			this.txt_warning.visible=false;
			//Initialise warning text
			this.txt_warning.text="您的昵称已被占用，请重新输入"
			//No rename
			this.isSameName=false;
		}
		
		/*:: Check for renaming*/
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
		
		/** Login*/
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




Modify the main class ChatClient. as, add the user nickname list, user nickname, Avatar number, and login interface instance and other attributes. Load resources and instantiate the login interface. Note: connect the socket after the instance display interface, otherwise some logic errors will be reported after the message is received, and the object is empty.

The modified main class code is as follows:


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
		/*** Login interface****/
		private var login:LoginView;
		
		/*** Resource requirements for the game group****/
		private var assetArr:Array=[{url: "res/atlas/chat.atlas"}];
		/*** Client webSocket****/
		public static var socket:Socket;
		/*** Whether to connect to the webSocket server****/
		public static var isConnect:Boolean=false;
		
		/*** User nickname (user nickname)****/
		public static var clientName:String="";
		/*** User nickname list****/
		public static var clientNames:Array=[];
		/**User image number*/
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
		/** Loading of resources and exemplifying login UI*/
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
		
		/**Initiation of chat interface after login has been successful*/
		private function onChatUI():void
		{		
        	//Close Login Interface
			login.close();
		}
		
		/** Initialize webSocket, connect to server*/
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
		
		/**webSocket error, possibly disconnected by the server*/
		private function socketError():void 
		{
			//Server connection aborted
			isConnect=false;
			//Error hint
			login.txt_warning.text="服务器断开，无法登录！！"
			//Show hints
			login.txt_warning.visible=true;
		}
		
		/**WebSocket message received **/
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
			}//Is it a chat message?
			else if(obj.hasOwnProperty("name"))
			{
				trace("用户消息-----"+obj.name+obj.head+obj.data);
			}
		}
		
		/**WebSocket connected**/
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




Compiling and running the customer service code, we can see that the login interface has been displayed, and the function of naming and switching the avatar is normal. After the nickname is taken, click the login button, because there is no rename, so the message is submitted and the interface is closed. When you open the debugging tool by pressing F12 under Google Browser, you can see on the console that "login information" has been sent and received a response from the server - a new list of user nicknames and welcome messages (Figure 11).



![img](/zh/2.x/layaair-as3/2d-examples-chat-2-95-3757031f.png)<br/> (Fig. 11)
