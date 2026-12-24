---
title: "Client of Mixed-Arrangement Chat Room (Part 2)"
description: "LayaAir 2.x tutorial on Client of Mixed-Arrangement Chat Room (Part 2)."
slug: "layaair-as3/2d/examples/chat/3"
draft: true
---

### Selection of facial function

The use of facial expressions in chat rooms is indispensable, which enhances the richness and interesting of chat content. Before, we used List component to make expression selection interface in IDE. Now we begin to write logic code. Please pay attention to the code logic usage of List component. List component is very common in game interface.

Create a new chattfaceview.as class, which inherits from chattfaceui.


```

package view
{
	import laya.events.Event;
	import laya.ui.Box;
	import laya.ui.Image;
	import laya.utils.Handler;
	
	import ui.ChatFaceUI;
	
	/**
	 * Chat Emoticon ResourceUI
	 * @date 2016-12-09
	 */	
	public class ChatFaceView extends ChatFaceUI
	{
		/*** The array of faces to store**/
		private var faceArray:Array=[];
		
		public function ChatFaceView()
		{
			//Add emoticons to array
			for (var i:int = 0; i < 20; i++ )
			{
				//Add URL
				faceArray.push({url:"face/face"+i+".png"});
			}
			//Give value to components (fundamental attribute)
			faceList.dataSource = faceArray;
			//Cells render and revalue cells (pictures)
			faceList.renderHandler = new Handler(this, this.onRender);
			
			//Set Scrollbar
			faceList.vScrollBarSkin = "";
			//Set Click Status
			faceList.selectEnable = true;
			//Set rubber band time to bounce back
			faceList.scrollBar.elasticBackTime = 100;
			//Set the rubber band to bounce back at distance
			faceList.scrollBar.elasticDistance = 200;
		}
		/**
		 * Cell Rendering Method
		 * @param cell
		 * @param index cell number
		 */
		public function onRender(item:Box,index:int):void 
		{
			//Get a picture from a cell
			var img:Image= item.getChildAt(0) as  Image;
			//Replace skin with pictures in cells (photos)
			img.skin = faceArray[index].url;
			//Add picture click event
			img.on(Event.CLICK, this, onFaceClick,[index]);
		}
		
		/*:: Emoticon-type event after the expression is selected**/
		private function onFaceClick(index:int):void
		{
			//Send Emoticon Data Events
			this.event("faceType",["@" + index + "@"])
			//Hide emoticons
			this.visible=false;
		}
	}
}
```




### Chat Bar

When we receive the message, we need to display the dialog bar in the chat box. Chat bars are not simple texts. In our conversation messages, there are avatars, expressions and text combinations. The LayaAir engine provides HTML DivElement components to solve this problem of mixing graphics and text, which can be directly converted into the desired effects using HTML tags and styles.

Create a new ChatLineView class that inherits from the Box class.

In the code, we exemplify a DIV tag object. Then the HTML tag format of the three texts of the message is transformed.

1. User Nickname HTML Format Conversion: Defining the Color Style of Names

`var clientName:String = "<span style="color:#ffcc00;">"+msgObj.name+"：</span>";`

2. HTML format conversion of user's avatar: using img to display picture labels


```

"<img src='icon_head/head"+msgObj.head+".png' style='width:45px;height:45px'></img>"
```


3. Expression ID HTML format conversion: we use the replace () method of string to find expression ID and replace it with HTML to display image tag.


```

//Replace emoticon text with html image style
newChatStr +=data.replace(/@0@/g,"<img src='face/face0.png' style='width:40px; height:40px'></img>")......
```


The code is as follows:


```

package view
{
	import laya.html.dom.HTMLDivElement;
	import laya.ui.Box;
	
	/**
	 * Chat Single UI
	 */	
	public class ChatLineView extends Box
	{
		/**Text chat content box**/
		private var textfiled:HTMLDivElement;
		
		public function ChatLineView()
		{
		}
		
		/**
		 * Convert dialogue data sent by the server
		 * @param msgObj Chat Information Name: Username, Head: Head id, Data for Dialogue
		 */		
		public function init(msgObj:Object):void
		{
			//Position
			this.pos(0,0);
			//Example chat content box
			if(textfiled == null)
			{
				textfiled = new HTMLDivElement();
				addChild(textfiled);
			}
			//Text Wide
			textfiled.width = 890;
			//Text color Styles
			textfiled.style.color = "#10922a";
			//Text Fonts
			textfiled.style.fontFamily="黑体";
			//Text font size style
			textfiled.style.fontSize = 26;
			//Text Alignment Styles
			textfiled.style.valign = "middle";
			//Username
			var clientName:String = "<span style='color:#ffcc00;'>"+msgObj.name+"：</span>";
			
			//Convert user header and name information
			var clientInfo:String = "<span style='color:#ff9900;'>【世界】</span>"+ 
			"<img src='icon_head/head"+msgObj.head+".png' style='width:45px;height:45px'></img>" + clientName;
			
			//Convert messages into html graphics with a face.
			var msgHtml:String = getFaceHtmlText(msgObj.data)
			
			//Add Chat Contents
			textfiled.innerHTML= clientInfo  +  msgHtml;
			//The actual height of chat content
			textfiled.height = textfiled.contextHeight + 10;
		} 
		
		
		/** Replace headers in chat content with html format*/
		private function getFaceHtmlText(data:String):String 
		{
			var newChatStr:String = "";
			//Replace emoticon text with html image style
			newChatStr +=
			data.replace(/@0@/g,"<img src='face/face0.png' style='width:40px; height:40px'></img>")
				.replace(/@1@/g,"<img src='face/face1.png' style='width:40px; height:40px'></img>")
				.replace(/@2@/g,"<img src='face/face2.png' style='width:40px; height:40px'></img>")
				.replace(/@3@/g,"<img src='face/face3.png' style='width:40px; height:40px'></img>")
				.replace(/@4@/g,"<img src='face/face4.png' style='width:40px; height:40px'></img>")
				.replace(/@5@/g,"<img src='face/face5.png' style='width:40px; height:40px'></img>")
				.replace(/@6@/g,"<img src='face/face6.png' style='width:40px; height:40px'></img>")
				.replace(/@7@/g,"<img src='face/face7.png' style='width:40px; height:40px'></img>")
				.replace(/@8@/g,"<img src='face/face8.png' style='width:40px; height:40px'></img>")
				.replace(/@9@/g,"<img src='face/face9.png' style='width:40px; height:40px'></img>")
				.replace(/@10@/g,"<img src='face/face10.png' style='width:40px; height:40px'></img>")
				.replace(/@11@/g,"<img src='face/face11.png' style='width:40px; height:40px'></img>")
				.replace(/@12@/g,"<img src='face/face12.png' style='width:40px; height:40px'></img>")
				.replace(/@13@/g,"<img src='face/face13.png' style='width:40px; height:40px'></img>")
				.replace(/@14@/g,"<img src='face/face14.png' style='width:40px; height:40px'></img>")
				.replace(/@15@/g,"<img src='face/face15.png' style='width:40px; height:40px'></img>")
				.replace(/@16@/g,"<img src='face/face16.png' style='width:40px; height:40px'></img>")
				.replace(/@17@/g,"<img src='face/face17.png' style='width:40px; height:40px'></img>")
				.replace(/@18@/g,"<img src='face/face18.png' style='width:40px; height:40px'></img>")
				.replace(/@19@/g,"<img src='face/face19.png' style='width:40px; height:40px'></img>");
			return newChatStr;
		}
	}
}
```




### Chat Interface Function

With the facial expression interface and chat bars ready, we created a new ChatView. as inherited from ChatUI. Start to implement the main logic of the chat interface.

1. Click the Send button, if the input box is not empty, then send the "dialog message" data to the server, which is implemented in onSendMsg () method.

2. Receiving network conversation messages, generating chat bars, adding chat boxes and then rearranging them, which are implemented in msgReceive () and reChatLinePos () methods.

3. Click on the Select Expressions button to display or hide the Expressions Selection Interface. After clicking on the selected expression, the interface is hidden and the emoticons are added to the information input box.

The whole code is as follows


```

package view
{
	import laya.events.Event;
	import laya.utils.Ease;
	import laya.utils.Handler;
	import laya.utils.Pool;
	import laya.utils.Tween;
	
	import ui.ChatUI;
	
	public class ChatView extends ChatUI
	{
		/*♪ Chat content entry UI storage container ♪*/
		private var chatLineArr:Array=[];
		/**Total height of chat content entry**/
		private var msgTotalHeight:Number= 0;
		/*♪ Emoticon container ♪*/
		private var chatFace:ChatFaceView;
		
		public function ChatView()
		{
			//Show user nicknames
			this.txt_name.text=ChatClient.clientName;
			//Show user headers
			this.icon_head.skin="icon_head/head"+ChatClient.headIndex+".png"
			
			//Listen to Send Information Events
			this.btn_send.on(Event.CLICK,this,onSendMsg);
			//Listening to Emoticon Events
			this.btn_face.on(Event.CLICK,this,onSelectFace);
			
			//Add a scrollbar to the chat content entry container
			//No scroll strip skin
			chatPanel.vScrollBarSkin = "";
			//Scroll Vertically
			chatPanel.vScrollBar.isVertical = true;
			//Scroll in head or bottom time
			chatPanel.vScrollBar.elasticBackTime = 600;
			//Scroll at maximum distance at head or bottom
			chatPanel.vScrollBar.elasticDistance = 200;
			
			//UI for emoticons
			chatFace =  new ChatFaceView;
			//The type of expression to listen to the selection
			chatFace.on("faceType",this,onGetFaceType)
			//Set Location
			chatFace.pos(812,400);
			//Load to stage.
			addChild(chatFace);
			//Hide temporarily
			chatFace.visible = false;
		}
		
		/** Show emoticon selection box**/
		private function onSelectFace():void
		{
			//Hide if shown, otherwise show
			chatFace.visible?chatFace.visible=false:chatFace.visible=true;
		}
			
		/*♪ Get the type of look on the click ♪*/
		private function onGetFaceType(type:String):void
		{
			chatInfo.text += type;
		}
		
		/** Send current data**/
		private function onSendMsg():void
		{
			//If empty, do not send messages
			if(chatInfo.text=="") return;
			//User Chat Input Information Data
			var  msg:Object =
            {"name":ChatClient.clientName,"head":ChatClient.headIndex,"data":chatInfo.text};
			//Send user login information to the server
			ChatClient.socket.send(JSON.stringify(msg));
			//After sending a message, the input box is set as empty
			chatInfo.text = "";
		}
		
		/*:: Receive information on the network**/
		public function msgReceive(msgObj:Object):void
		{
			//Create chat information bar
			var chatLine:ChatLineView = Pool.getItemByClass("chatLine",ChatLineView);
			//Initialize chat information bar
			chatLine.init(msgObj);
			//Loading into chat box
			chatPanel.addChild(chatLine);
			
			//Delete after 15 articles greater than
			if(chatLineArr.length > 15)
			{
				//Information to delete
				var deleteChatLine:ChatLineView = chatLineArr.shift();
				//Remove yourself
				deleteChatLine.removeSelf(); 
				//Back to the object pool.
				Pool.recover("chatLine",deleteChatLine);
				//Rehearsal chat entries
				reChatLinePos();
			}
			//Y coordinates as current chat box height
			chatLine.y = msgTotalHeight;
			//Update total height of chat box
			msgTotalHeight += chatLine.height;
			//Join chat box arrays
			chatLineArr.push(chatLine);

			//Update the maximum scrollbar value
			chatPanel.vScrollBar.max = chatPanel.contentHeight;
			//Set Scrollbar Current Position to Bottom
			chatPanel.vScrollBar.value=chatPanel.vScrollBar.max;
		}
		
		/** Replace all positions of chhatlineUI**/
		private function reChatLinePos():void
		{
			//Reset Total Height
			msgTotalHeight = 0;
			var chatLine:ChatLineView
			//Reset the position of each chat message bar
			for(var i:int = 0,sz:int = chatLineArr.length;i<sz;i++)
			{
				chatLine = chatLineArr[i] as ChatLineView;
				chatLine.y = msgTotalHeight;
				msgTotalHeight += chatLine.height;
			}
		}
	}
}
```



Modify the main class ChatClient. as code. Add function: After login, display the chat interface. When receiving the message, the chat interface receives and displays it.

The whole code is as follows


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
	
	import view.ChatView;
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
		/*** Chat interface****/
		private var chatUI:ChatView; 
		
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
			//Load to stage.
//			Laya.stage.addChild(login);
			login.on("loginOK",this,onChatUI);
			//Center position
			login.pos(Laya.stage.width - login.width>>1,Laya.stage.height - login.height>>1);
			
			//Connect to Servers
			socketInit();
		}
		
		/**Initiation of chat interface after login has been successful*/
		private function onChatUI():void
		{
			trace("用户昵称："+clientName+"  头像编号："+headIndex)
			//Close Login Interface
			login.close();
			//Example Chat Interface
			chatUI= new ChatView();
			//Load to stage.
			Laya.stage.addChild(chatUI);
			//Center position
			chatUI.pos(Laya.stage.width - chatUI.width>>1,Laya.stage.height - chatUI.height>>1);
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
			//Convert JSON string to object
			var obj:Object=JSON.parse(msg);
			//Is the user list type
			if(obj.hasOwnProperty("clients"))
			{
				//Update User Nick List
				clientNames=obj.clients;
				
			}//Is it a chat message?
			else if(obj.hasOwnProperty("name"))
			{
				this.chatUI.msgReceive(obj);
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




Here, the chat room logic code is completed. Compiling and running multiple clients, you can see that you can chat with each other before, and the effect of image-text mixing is also good. Of course, you can also expand on this code, modifying the client and server side to increase private chat is not very complicated!

![img](/zh/2.x/layaair-as3/2d-examples-chat-2-7-151067e4.png)< br / > (Figure 1)
