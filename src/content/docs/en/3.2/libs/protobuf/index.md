---
title: "ProtocolBuffer Communication"
slug: "libs/protobuf"
---

> Author: Charley

Protocol Buffers (referred to as Protobuf) is an efficient, flexible, and lightweight data serialization format developed by Google.

It is mainly used for the serialization and deserialization of structured data. In data transmission and storage scenarios, Protobuf can convert complex data structures (such as objects containing multiple data types, such as integers, strings, nested objects, arrays, etc.) into a compact binary format, greatly reducing the volume of data. This can reduce bandwidth usage and improve transmission speed for network transmission. Moreover, when deserializing the serialized binary data, the original data structure and data values can be accurately restored.

Protobuf has higher performance than other data sequence formats (e.g. XML and JSON). Its binary format allows faster resolution and, because its message structure is defined as strong, allows the formatting of messages to be checked at the level of the compile, reducing error in running. Moreover, the structure of messages, including fields in messages, field types, and whether to be necessary fields, can be clearly defined through the `.proto`. This definition is done in a way that facilitates team collaboration and facilitates the maintenance and updating of data structure definitions.

<span id="一protobuf的准备工作"></span>

## 1. Preparation Work for Protobuf

<span id="11-安装-protobufjs-cli"></span>

### 1.1 Installation `protobufjs-cli`

First, open a command line at random and install protobufjs-cli via npm to generate static code, etc.

```sh
npm install protobufjs-cli --save-dev
```

![](/zh/3.2/libs/protobuf-1-1.png) 

(Figures 1-1)

> Npm Environments are not available, please install Node.js and continue reading.

<span id="12-编写proto文件"></span>

### 1.2 Preparation of document `.proto`

`.proto` The document is used to define data structure and message formats. It is at the core of Protobuf, and the client and the service are communicating on the basis of this document protocol. `chat.proto` File, developer needs to define the structure of the message, the type of field, the field name, the number of the field etc.

We're here.`项目根目录\src\libs\protobuf\` Synchronising folder `protobuf.proto` Empty file, then open with an editor and prepare the following example code:

```protobuf
syntax = "proto3"; // Specifies the use of Protobuf 3 Syntax

// Define One ChatMessage Message
message ChatMessage {
  string user = 1;     // Username, field number 1
  string message = 2;  // Message content, field number 2
  int64 timestamp = 3; // Message time stamp, field number 3
}
```

**Role of the various components:**

1. **`syntax = "proto3";`**: Specifies the use of Protobuf 3 syntax. `proto3` is the latest version of Protobuf 's writing, with simplified syntax and broader support.
2. **`message`**: Defines a message structure. Each message is a data structure with multiple fields.
3. **`string`、`int32`、`int64`** et al.: Specifies the type of field, Protobuf supports a variety of data types, such as string, integer, floating points, etc.

> For more information on the use of.proto, please search the curriculum on your own volition, and this document will be used only as an instruction for the basic process.

<span id="13-生成-js-和-dts-文件"></span>

### 1.3 Generate `.js` and `.d.ts` files

Through `protobufjs-cli` Tools generated `.js` and `.d.ts` It's based on `.proto` Documents generated as required include only items `.proto` The type of message and field that is defined in the document is required and does not contain the whole `protobufjs` The contents of the library. Thus, the documentation generated on demand is usually lighter than the full js library provided by the official, and only the process of using this method is described here.

<span id="131-配置工具指令"></span>

#### 1.3.1 Configure Tool Instructions

The `protobufjs-cli` tool has two instructions: `pbjs` and `pbts`, which are used to generate the JavaScript library file `.js` and the TypeScript declaration file `.d.ts`. Because of the large number of parameters of the instruction, it is usually configured in the project, and direct call of the shortcut is sufficient.

The sample code is as follows:

```json
"scripts": {
    "pbjs": "pbjs -t static-module -w commonjs -o ./src/libs/protobuf/protobuf.js ./src/libs/protobuf/protobuf.proto",
    "pbts": "pbts -o ./src/libs/protobuf/protobuf.d.ts ./src/libs/protobuf/protobuf.js"
  },
```

The effect is shown in Figure 1-2:

![](/zh/3.2/libs/protobuf-1-2.png) 

**`pbjs` Role of the command parameters:**

Replace the `.proto` file with the JavaScript file. The `.js` document generated contains definitions and sequenced methods for all message types that are suitable for direct use in the project.

1. **`-t static-module`**

   - `-t`: Specifies the target type of the generation code, i.e. the format of the target code.
   - `static-module`: This represents the generation of a static module code that directly converts the contents of the `.proto` document into a JavaScript module, rather than generating dynamic messages class.
     Use `static-module` direct use of the code generated without the `protobufjs` library. This is more efficient in cases where there are fewer files or when there is a clear need for modularization.

2. **`-w commonjs`**

   - `-w`: Specifies the code style for generating modules.
   - `commonjs`: Indicates that the code is generated that meets the norm of CommonJS and is suitable for the use of the item that is imported in `require`.

3. **`-o ./src/libs/protobuf/protobuf.js`**

   - `-o`: Specifies the path to the output file.
   - `./src/libs/protobuf/protobuf.js`: This is generated after the compile JavaScript File path.
     After running the `pbjs` command, all `.proto` file contents will be made available to this `protobuf.js` file.

4. **`./src/libs/protobuf/protobuf.proto`**

   This is the path of the `.proto` file that requires a compile. This document contains the format and structure of the message that we defined earlier.

**`pbts` Role of the command parameters:**

Generated from `.js` File Generation TypeScript type statement file.`.d.ts` The document contains the corresponding type definitions, so that TypeScript The project is supported by a complete type of support.

1. **`-o ./src/libs/protobuf/protobuf.d.ts`**

   - `-o`: Specifies the path to the output file.
   - `./src/libs/protobuf/protobuf.d.ts`: This is the path of the generated `.d.ts` document, which contains all the type definitions generated.
     This document will define all message types, fields and methods to obtain type tips and comple checks for the TypeScript project.

2. **`./src/libs/protobuf/protobuf.js`**

   This is the path of the previous command-generated `protobuf.js` file,`pbts` that reads the contents of the document to produce the corresponding `.d.ts` document. The `.d.ts` document contains the TypeScript type corresponding to the structure defined in the `.proto` document, which is easily accessible directly in the TypeScript project.

<span id="132-生成文件"></span>

#### 1.3.2 Generate Files

Because `pbts` Commands need to depend.`pbjs` Command generated `protobuf.js` So let's do it first.`pbjs` by the Commands of the

```shell
npm run pbjs
```

Then execute the instruction of pbts.

```shell
npm run pbts
```

Two commands were executed, and it was possible to see that the files `protobuf.js` and `protobuf.d.ts` were generated under the specified output path, as shown in figures 1-3.

![](/zh/3.2/libs/protobuf-1-3.png) 

(Figures 1-3)

<span id="二编码使用protobuf"></span>

## 2. Encoding and Using Protobuf

<span id="21-创建脚本导入protobuf"></span>

### 2.1 Create Script and Import Protobuf

When it's formed `protobuf.js` and `protobuf.d.ts` Then we can use it directly in Ts projects.

We first add an empty script to the scene, named `ProtobufDemo`, as shown in figure 2-1.

![](/zh/3.2/libs/protobuf-2-1.png) 

(Figure 2-1)

> Script does not create an official basic document to read first.

Then, based on the current script path, you can directly import the generated protobuf module. As shown in the following code:

```typescript
// src/ProtobufDemo.ts
// Introduction of the generated protobuf module, path relative to the current file
import * as protobuf from "./libs/protobuf/protobuf";
const { regClass } = Laya;
@regClass()
export class ProtobufDemo extends Laya.Script {
    onEnable() {
        console.log("Game start");
   }
}
```

<span id="22-protobuf示例脚本"></span>

### 2.2 Protobuf Sample Script

After importing the protobuf module, it can be directly used in the project. Here we wrote a simple sample DEMO. The complete code is as follows:

```typescript
// src/ProtobufDemo.ts
// Introduction of the generated protobuf module, path relative to the current file
import * as protobuf from "./libs/protobuf/protobuf";
const { regClass } = Laya;

@regClass()
export class ProtobufDemo extends Laya.Script {
    private ChatMessage: any;
    private socket: WebSocket | null = null;

    onStart() {
        console.log("Game start");
        // Initialize protobuf
        this.initializeProtobuf();

        // Initialization WebSocket Connection
        this.initializeWebSocket();
    }

    // Initialize protobuf and load message definition
    private initializeProtobuf() {
        // ChatMessage is the type of message defined in the. proto file, which contains field user, message and timestamp, used to indicate user names, message content and time stamp, respectively.
        this.ChatMessage = protobuf.ChatMessage;
    }

    // Initialize WebSocket and process messages
    private initializeWebSocket() {
        this.socket = new WebSocket("ws://localhost:8080");
        this.socket.binaryType = "arraybuffer";
        // Send test messages when connection is successful
        this.socket.onopen = () => {
            console.log("WebSocket connected");

            // Sends a greeting message of the ChatMessage type, the user field indicates the user 's name of the sender. The message field contains the message content.
            const greetingMessage = { user: "LayaAir", message: "Hello, Server!", timestamp: Date.now() };
            //Call encode method, will greetingMessage Object coded as binary format (i.e. sequenced), returns a binary buffer zone of the Unit8Array type through.finish().
            const greetingBuffer = this.ChatMessage.encode(greetingMessage).finish();
            //Send binary data greetingBuffer through WebSocket to the server if the locket is not null or undefined.
            this.socket?.send(greetingBuffer);
        };

        // Receive message from server return
        this.socket.onmessage = (event) => {
            //Converts event.data to the Uint8Array type to pass to the decoding function handleServerResponse for processing.
            const buffer = new Uint8Array(event.data);
            this.handleServerResponse(buffer);
        };

        // Connection Close Process
        this.socket.onclose = () => {
            console.log("WebSocket closed");
        };

        // Connection Error Process
        this.socket.onerror = (error) => {
            console.error("WebSocket error:", error);
        };
    }
    private handleServerResponse(buffer: Uint8Array) {
        // Try decoding to ChatMessage, using the decode method, to convert the collected Uint8Array data buffer counter-sequenced to ChatMessage type JavaScript object.
        const chatMessage = this.ChatMessage.decode(buffer);
        console.log("Received ChatMessage from server:", chatMessage);
    }
}
```

Detailed comments have been added to the code, and no detailed analysis will be given here.

<span id="三测试protobuf通信"></span>

## 3. Testing Protobuf Communication

<span id="31-搭建一个简单的服务器环境"></span>

### 3.1 Build a Simple Server Environment

Protobuf communication naturally cannot be separated from the server side. So we first build a simple server based on node.

First of all, we find a directory that uses npm to install two-way communications based on the WebSocket server module `ws` for sending and receiving binary data, and Protobuf module `protobufjs` to ensure that both sides are able to interpret messages correctly.

```sh
npm install protobufjs ws
```

Once the installation order has been implemented, we can see that the installation of the protobufjs and ws modules has been successfully completed under the extra node_modules catalogue, as shown in figure 3-1.

![](/zh/3.2/libs/protobuf-3-1.png)  

(Figure 3-1)

<span id="32-建立proto-文件"></span>

### 3.2 Establishment of a document `.proto`

On the server, create the same `.proto` file as the client so that the server can also interpret and generate data in Protobuf format. We can copy the client file `protobuf.proto` directly into the server item. Ensure that the file is consistent with the client definition so that both parties can communicate using the same structure.

The sample directory structure is shown in Figure 3-2.

![](/zh/3.2/libs/protobuf-3-2.png) 

(Figures 3-2)

<span id="33-编写服务端代码"></span>

### 3.3 Write Server Code

Next, create a simple WebSocket Server, use `ws` Module to handle connection requests and use `protobufjs` To load processing `.proto` Definition in the document to decode and respond to the data received.

**Example: File `server.js`:**

```javascript
//C:\server\node\protobuf\server.js
const WebSocket = require("ws");
const protobuf = require("protobufjs");

// Load. proto files, same as client
protobuf.load("./protobuf.proto", (err, root) => {
    if (err) throw err;

    // Get Message Type
    const ChatMessage = root.lookupType("ChatMessage");

    // Create WebSocket server and define 8080 port to be aligned with client request port
    const wss = new WebSocket.Server({ port: 8080 });

    wss.on("connection", (ws) => {
        console.log("Client connected");

        // Listening to messages
        ws.on("message", (data) => {

            // Decoding received binary databuffer (reverse sequenced) to ChatMessage objects
            const receivedMessage = ChatMessage.decode(new Uint8Array(data));
            console.log("Received ChatMessage from client:", receivedMessage);

            // Answer a message of hello.
            const responseMessage = { user: "Server", message: `Hello, ${receivedMessage.user}!`, timestamp: Date.now() };
            const responseBuffer = ChatMessage.encode(responseMessage).finish();
            ws.send(responseBuffer);
        });

        // Listening off events
        ws.on("close", () => {
            console.log("Client disconnected");
        });
    });

    console.log("WebSocket server is running on ws://localhost:8080");
});
```

<span id="34-执行测试代码"></span>

### 3.4 Execute the Test Code

After completing the code writing, we start the server-side code in the server directory using node in the command line,

```sh
node server.js
```

The running effect is shown in Figure 3-3.

![](/zh/3.2/libs/protobuf-3-3.png) 

(Figures 3-3) 

Because the client's script we were created on the basis of the scene in the previous article, we could also run the scene directly, on the basis of the fact that we're not going to be able to do it.`Game` Interface, let's open `Developer Tools`, you can see the client successfully connect to the service and also receive a message from the service return.

![](/zh/3.2/libs/protobuf-3-4.png)  

(Figures 3-4)

We switch back to the command line interface of the server side and can also see the print information of the message from the client, as shown in Figure 3-5.

![](/zh/3.2/libs/protobuf-3-5.png) 

(Figures 3-5)

So far, a complete process based on Protobuf communication within the LayaAir3 project has been verified and passed.



