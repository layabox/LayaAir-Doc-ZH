---
title: "WebSocket Communication"
description: "WebSocket The protocol is widely used in online games, real-time chats, data pushes, etc. because of its full-time, low-delayed features. LayaAir Engine's inside right. WebSocket encapsulation (through) Laya.Socket and integration Laya.Byte To achieve an efficient reading and writing of binary data, a simple web-based communication interface is provided for the development of data..."
slug: "basics/common/network/websocket"
---

> Author: Charley

WebSocket The protocol is widely used in online games, real-time chats, data pushes, etc. because of its full-time, low-delayed features. LayaAir Engine's inside right. WebSocket encapsulation (through) `Laya.Socket` and integration `Laya.Byte` To achieve an efficient reading and writing of binary data, a simple web-based communication interface is provided for the development of a developer. This document will provide you with a step-by-step understanding of how to get there from scratch. LayaAir Used WebSocket Data communication.

<span id="一websocket基础概念"></span>

## 1. WebSocket Basic Concepts

WebSocket is a network communication protocol designed to establish a persistent, full-duplex connection between the client (e.g., a web browser) and the server. This means that once the connection is established, both parties can actively send and receive data at any time without needing to establish a new connection and wait for request responses, as is the case with traditional HTTP protocols.

<span id="11-背景与起源"></span>

### 1.1 Background and Origin

Before WebSocket, real-time communication between the client and server was typically achieved through polling or long-polling techniques.

Polling refers to the client periodically sending requests to the server to fetch the latest data, which results in a large number of unnecessary requests, wasting bandwidth and server resources.

Long-polling improved on this but still wasn't true real-time communication. To address these issues, the WebSocket protocol was introduced in the HTML5 specification.

<span id="12-主要特点"></span>

### 1.2 Key Features

<span id="121-全双工通信"></span>

<span id="121-full-duplex-communication"></span>


#### 1.2.1 **Full-time double-entry.**

After establishing the WebSocket connection, both the client and server can send data to each other at any time without waiting for the other party's request. For example, in an online chat application, the client can send a message to the server at any time, and the server can push messages from other users to the client immediately.

<span id="122-实时性高"></span>

<span id="122-high-real-time-performance"></span>


#### 1.2.2 **High in real time.**：

Since it is a full-duplex communication, data can be transmitted in real time, without the delay problems associated with traditional polling methods. This makes WebSocket ideal for applications requiring high real-time performance, such as stock price displays and online games.

<span id="123-持久连接"></span>

<span id="123-persistent-connection"></span>


#### 1.2.3 **Last Connection**

Once the connection is established, the channel between the client and server remains open until either party actively closes the connection. This greatly reduces the overhead associated with frequently establishing and closing connections.

<span id="124-低开销"></span>

<span id="124-low-overhead"></span>


#### 1.2.4 **Low cost**

After the connection is established, the header information in WebSocket communication is very small, much smaller than the header information in HTTP requests, thus reducing data transmission overhead.

<span id="125-跨域通信"></span>

<span id="125-cross-domain-communication"></span>


#### 1.2.5 **Cross-domain communications**

WebSocket allows cross-domain communication, enabling the client to interact with servers from different domains in real-time, without being restricted by the same-origin policy.

<span id="13-工作原理"></span>

### 1.3 Working Principle

<span id="131-握手阶段"></span>

<span id="131-handshake-phase"></span>


#### 1.3.1 **The handshake phase.**

Client through HTTP Request to launch to server WebSocket Connection request, the header of the request contains special fields such as `Upgrade: websocket` and `Connection: Upgrade`, indicating that the client wishes to have the current HTTP Connect to WebSocket . The server receives the request, if supported WebSocket The protocol returns a status code 101 response, agreeing to upgrade the connection.

<span id="132-数据传输阶段"></span>

<span id="132-data-transmission-phase"></span>


#### 1.3.2 **Data transfer phase**

After the handshake succeeds, the TCP connection remains open, and both the client and server can freely send and receive data through this connection. Data is transmitted in the form of frames, with WebSocket protocol defining different types of frames, such as text frames and binary frames.

<span id="133-关闭连接阶段"></span>

<span id="133-closing-connection-phase"></span>


#### 1.3.3 **Close Connection Phase**

When either the client or server needs to close the connection, a close frame is sent. The receiving party sends a close confirmation frame, and both parties then close the TCP connection.

<span id="二layasokcet通信基础"></span>

## 2. Laya.Socket Communication Basics

LayaAir used in WebSocket The core category of communications is `Laya.Socket` The method of its use is described in detail below.

<span id="21-建立连接的方式"></span>

### 2.1 Establishing a Connection

<span id="211-构造函数传参"></span>

#### 2.1.1 Constructor Parameters

You can directly pass the host address and port in the constructor to attempt the connection immediately.

```typescript
// Note: the host parameter does not require a prefix for "ws://"; the default is ws
let socket = new Laya.Socket("192.168.1.2", 8899);
//If a wss security agreement is required, the parameter 4 needs to be True.
// let socket = new Laya.Socket("192.168.1.2", 8899, null, true);
```

<span id="212-connect-方法"></span>

#### 2.1.2 **Connect Method**

Creates the Socket object first, then calls `connect(host, port)` to create a connection.

```typescript
let socket = new Laya.Socket();
socket.connect("192.168.1.2", 8899);
//If a wss security agreement is required, the parameter 3 needs to be True.
// socket.connect("192.168.1.2", 8899, true);
```

<span id="213-connectbyurl-方法"></span>

<span id="213-connectbyurl-method"></span>


#### 2.1.3 connectByUrl Methodology

Directly pass the complete WebSocket URL, including the protocol prefix (e.g., "ws://").

```typescript
let socket = new Laya.Socket();
socket.connectByUrl("ws://localhost:8989");
```

<span id="22-事件监听与处理"></span>

<span id="22-event-listeners-and-handling"></span>


### 2.2 Incident listening and handling

Since both the connection and data transfer of WebSocket are asynchronous, after establishing the connection, you typically need to register the following event listeners:

- **Event.OPEN**: Triggered after successful establishment of connection.
- **Event.MESSAGE**: Trigger when receiving data sent by the server.
- **Event.CLOSE**: Trigger when connection is closed.
- **Event.ERROR**: Trigger when connection error occurs.

Sample code:

```typescript
// Example of registered incident listening
this.socket.on(Laya.Event.OPEN, this, this.onSocketOpen);
this.socket.on(Laya.Event.MESSAGE, this, this.onMessageReceived);
this.socket.on(Laya.Event.CLOSE, this, this.onSocketClose);
this.socket.on(Laya.Event.ERROR, this, this.onConnectError);
```



<span id="三websocket数据通信实例"></span>

## 3、WebSocket Data Communication Example

<span id="31-字符串数据通信"></span>

### 3.1 String data communication

Example of sending string data:

```typescript
// Send String Data
this.socket.send("Hello, LayaAir!");
```

The data received by the server is a plain string, and the client directly processes it upon receipt.

Complete example of receiving string data:

```typescript
const { regClass } = Laya;

@regClass()
export class WebSocketDemo extends Laya.Script {
    private socket: Laya.Socket;

    //Execute when component is enabled, e. g. when node is added to the stage
    onEnable(): void {
        this.socket = new Laya.Socket();

        // Registered incident listening
        this.socket.on(Laya.Event.OPEN, this, this.onSocketOpen);
        this.socket.on(Laya.Event.MESSAGE, this, this.onMessageReceived);
        this.socket.on(Laya.Event.CLOSE, this, this.onSocketClose);
        this.socket.on(Laya.Event.ERROR, this, this.onConnectError);

        // Create connection (using connectByUrl here, and actually choose another if required)
        this.socket.connectByUrl("wss://echo.websocket.org:443");
    }


    /** Connections returned successfully, sending string data */
    private onSocketOpen(e: any): void {
        console.log("WebSocket 已连接");

        // Send String Example
        this.socket.send("Hello, LayaAir WebSocket!");
    }

    /**  Receiving data echo */
    private onMessageReceived(msg: any): void {
        console.log("接收到消息：");
        if (typeof msg === "string") {
            console.log("文本数据：", msg);
        } else {
            console.log("接收到非字符串数据", msg);
        }
        // Clear input cache to avoid residual data
        this.socket.input.clear();
    }

    /** Connection closed echo */
    private onSocketClose(e: any): void {
        console.log("WebSocket 连接已关闭", e);
    }

    /** Connection error echo */
    private onConnectError(e: any): void {
        console.error("WebSocket 连接出错：", e);
    }
}
```

Once the example code successfully connects, the console output will appear as shown in Figure 1-1:

![](/zh/3.3/basics/common-network-websocket-1-1.png) 

(Figures 1-1)

If the connection encounters an error or is closed, the console output will appear as shown in Figure 1-2:

![](/zh/3.3/basics/common-network-websocket-1-2.png)

(Figures 1-2)

<span id="32-二进制数据通信"></span>

### 3.2 Binary Data Communication

<span id="321-二进制通信优势"></span>

#### 3.2.1 Advantages of Binary Communication

Compared to string data communication, the size of binary data is typically 50%-80% smaller than text (such as JSON), and decoding is 3-5 times faster than text parsing (without serialization/deserialization overhead). Binary data allows direct memory manipulation, reduces the creation of temporary objects, and has other advantages.

<span id="322-二进制通信数据类型"></span>

#### 3.2.2 Binary Communication Data Types

In the WebSocket protocol, the basic binary types supported are Blob and ArrayBuffer.

**Blob** The focus is on the storage and transmission of files, mainly for web interactive scenarios, etc. **ArrayBuffer** More suitable for data processing, such as the interaction of game data.

As ArrayBuffer is the best option in the game engine, in **It's dead in the LayaAir engine envelope.**, Blob is not supported.

<span id="323-arraybuffer数据通信"></span>

#### 3.2.3 ArrayBuffer Data Communication

**ArrayBuffer** is a basic data structure used in JavaScript to represent **Original binary data**, which does not itself directly store the data, but provides a fixed size memory area using **TypedArray** or **DataView** data types to access and operate the data.

The complete example code is as follows:

```typescript
const { regClass } = Laya;
import Socket = Laya.Socket;
import Event = Laya.Event;

@regClass()
export class ArrayBufferSocketDemo extends Laya.Script {
    private socket: Socket;

    onEnable(): void {
        this.socket = new Socket();
        this.socket.connectByUrl("wss://echo.websocket.org:443");

        this.socket.on(Event.OPEN, this, this.onSocketOpen);
        this.socket.on(Event.MESSAGE, this, this.onMessageReceived);
        this.socket.on(Event.ERROR, this, this.onConnectError);
    }

    private onSocketOpen(): void {
        console.log("Socket Connected");

        // Creates an 8 byte size ArrayBuffer
        let buffer = new ArrayBuffer(8);
        let view = new DataView(buffer);

        // Write Integer
        view.setInt32(0, 123456, true);  // Small byte order
        view.setInt32(4, 654321, true);

        // Send Data
        this.socket.send(buffer);
    }

    private onMessageReceived(message: any): void {
        if (message instanceof ArrayBuffer) {
            // Create DataView To interpret. ArrayBuffer
            const view = new DataView(message);
            try {
                // Parsing data
                const num1 = view.getInt32(0, true); // Small byte order
                const num2 = view.getInt32(4, true);

                // Print Resolution
                console.log("Received binary data:");
                console.log("Number 1:", num1);
                console.log("Number 2:", num2);
            } catch (error) {
                console.error("Error parsing binary data:", error);
            }
        } else {
            console.log("Received non-binary message:", message);
        }
    }

    private onConnectError(): void {
        console.log("Connection Error");
    }
}
```

Add this script to your scene, and you'll see the output in the console as shown in Figure 2-1.

![](/zh/3.3/basics/common-network-websocket-2-1.png) 

(Figure 2-1)

<span id="324-二进制图像传输示例"></span>

#### 3.2.4 Binary Image Transmission Example

Sometimes, you may need to read binary images from the server and display them. Here is a simulated binary image example script for developers to reference.

The complete example code is as follows:

```typescript
const { regClass } = Laya;

@regClass()
export class ArrayBufferSocketDemo extends Laya.Script {
    private socket: Laya.Socket;

    onEnable(): void {
        this.socket = new Laya.Socket();
        this.socket.connectByUrl("wss://echo.websocket.org:443");
        this.socket.on(Laya.Event.OPEN, this, this.onSocketOpen);
        this.socket.on(Laya.Event.MESSAGE, this, this.onMessageReceived);
        this.socket.on(Laya.Event.ERROR, this, this.onConnectError);
    }

    private onSocketOpen(): void {
        console.log("Socket 已连接");
        /** A binary image resource path (local or online), please replace the local binary image path.
         * or download an example image from the official web (path: https://layaair.com/3.x/demo/resources/res/test.bin)
         */
        const imageUrl = "resources/res/test.bin";
        // Load binary image files
        Laya.loader.fetch(imageUrl, "arraybuffer").then((arrayBuffer: ArrayBuffer) => {
            // Send loaded data directly ArrayBuffer
            this.socket.send(arrayBuffer);
            console.log("发送 ArrayBuffer 数据", arrayBuffer);
        });
    }
    private onMessageReceived(message: any): void {
        if (message instanceof ArrayBuffer) {
            console.log("收到 ArrayBuffer 数据", message);

            // Skips the previous 4 bytes used for encryption and only handles valid data. If the resource is not encrypted, the second parameter can be left unwritten.
            const uint8Array = new Uint8Array(message, 4);

            // ConvertArrayBuffer to photo data and load to LayaAir engine
            const img = new Laya.Image();
            img.size(110, 145); // Set the size of the picture
            img.skin = Laya.Browser.window.URL.createObjectURL(new Blob([uint8Array], { type: 'image/png' }));
            img.centerX = 0; // Set the image to be displayed in the centre

            // Add pictures to the stage display
            Laya.stage.addChild(img);
        } else {
            console.log("收到数据:", message);
        }
    }

    private onConnectError(): void {
        console.log("Connection Error");
    }
}
```

The runtime result is shown in Figure 3-1.

![](/zh/3.3/basics/common-network-websocket-3-1.png)

(Figure 3-1)

<span id="33-基于layabyte二进制通信"></span>

<span id="33-binary-communication-based-on-layabyte"></span>


### 3.3 Based on Laya.Byte binary communications

<span id="331-typedarray基础概念"></span>

<span id="331-typedarray-basic-concept"></span>


#### 3.3.1 TypedArray Foundation Concept

The typographical arrays (TypedArray) are important tools for the efficient processing of binary data in JavaScript, which is essentially based on a view of `ArrayBuffer`. `ArrayBuffer` is a fixed length binary data buffer, while TypedArray provides a way of accessing data in `ArrayBuffer` by specific data types (such as integer, floating points, etc.).

It needs to be clear that TypedArray is not a single object, but the generic name of a series of construction functions. Each of these construction functions corresponds to different data types and is used to create specific types of binary arrays. For example, the `Uint8Array` construction function can create a byte-reading and operation data typographical array for processing image pixel data, audio samples, etc., and the construction function `Float32Array` can create a byte-based array for reading and processing data based on 32-bit floating points, often used for scientific calculations, graphic processing, etc., where precision and performance requirements are higher.

With TypedArray, a developer can avoid the complexity of direct operation of raw byte data without manual processing of byte deviations, conversions, and coding. It allows developer to process binary data as easily as it can handle normal arrays and improve development efficiency.

Common TypedArray The view data types are as follows:

| Type             | illustrate                           |
| ---------------- | ------------------------------ |
| **Uint8Array**   | Use to operate 8-bit unsigned integer arrays.  |
| **Int8Array**    | Used to operate 8-bit integer arrays with symbols.  |
| **Uint16Array**  | Use to operate 16-bit unsigned integer arrays. |
| **Int16Array**   | Use to operate 16-bit integer arrays with symbols. |
| **Uint32Array**  | Use to operate 32-bit unsigned integer arrays. |
| **Int32Array**   | Use to operate 32-bit integer arrays with symbols. |
| **Float32Array** | To operate a 32-bit array of floating points.     |
| **Float64Array** | To operate the 64-bit float number array.     |

<span id="332-dataview基础概念"></span>

<span id="332-dataview-basic-concept"></span>


#### 3.3.2 DataView Foundation Concept

`DataView` is a powerful tool in JavaScript for processing binary data for reading and writing binary data on `ArrayBuffer`. `DataView` does not store data per se, but rather, as a view of `ArrayBuffer`, provides a set of methods to access bottom binary content by different data types.

and `TypedArray` It's different.`DataView` Not the whole thing. `ArrayBuffer` Bind specific data types and allow for the same `ArrayBuffer` Accesses above with different data types. This means that the developer can be read in the same buffer zone. `Int8`、`Uint16`、`Float32` Waiting for different types of data, and `TypedArray` Only the single data type that you specify when you construct it is used.

When reading and writing multibyte data, `DataView` allows the developer to specify the byte order, i.e. the order of storage in the data stored in the memory. You can select a large byte or sub-byte order, which is controlled by the boolean parameters of the method, which is very important when dealing with different systems and network protocols.

In addition, `DataView` allows accurate control of data access. Developer can read or write data from any byte deviation position in `ArrayBuffer`, whereas `TypedArray` can only be accessed in sequence. This flexibility makes `DataView` particularly relevant to the resolution of complex binary data structures. For example, you have to read different types of data in `ArrayBuffer` (e.g. read first `Int16` and then read later `Float32`), `TypedArray`.

Of course.`TypedArray` There are also a number of unique advantages.

For example, `TypedArray` has a higher performance, applies to large-scale numerical calculations and offers methods similar to normal arrays (e.g. `map`, `forEach`, `set`), allowing the developmenter to operate binary data like ordinary arrays, etc.

**When is it used `TypedArray`?**

- Processing **Large-scale numerical calculation** (e.g. audio, video, physical simulation).
- Interactive with **Web APIs** (e.g. `WebGL`, `fetch`, `Web Audio`).
- **High-performance access required** `ArrayBuffer` Data while.

**When is it used `DataView`?**

- Yes.**Reading different data types**(if `Int16`、`Float32` Mixed use.
- Need **Specify byte order manually** (e.g., to interpret network protocols, file formats).
- Need for **Any bytes to freely access `ArrayBuffer`** instead of continuous data.

<span id="333-layabyte的优势"></span>

<span id="333-layabyte-advantages"></span>


#### 3.3.3 The advantages of Laya.Byte

The `Byte` class of the Layair engine, which combines TypedArray with the DataView advantage, has been sealed. An efficient and flexible binary data reading and writing program is available.

In terms of data storage and management,`Byte` Classic `TypedArray` (if `Uint8Array`) achieve efficient data storage.`TypedArray` A continuous memory storage feature that allows quick index access like normal arrays and is well suited to storing a large number of binary data blocks, which makes it possible to store a large number of binary data pieces. `Byte` Classes maintain good performance in processing large data.`Byte` Classes available**AutoScalm**The mechanism can be dynamically resized when the data exceed the capacity of the current buffer zone, avoiding the complexity of manual memory management.

In the data reading and writing operation, the `Byte` class uses `DataView` to achieve flexibility in the treatment of different data types and byte sequences. `DataView` Allows different data types and byte sequences to be read and written in the same `ArrayBuffer`, meeting the diversity needs of different systems and protocols. Develpper can easily switch the byte series by setting `endian` practice using the `DataView` method to accurately read and write multibyte data types, such as integer numbers, floating points, etc.

In terms of performance optimization,`TypedArray` volume capacity and `DataView` The combination of precision reading and writing skills makes `Byte` Classes are efficient and flexible when processing binary data. For large data blocks, use is made of `TypedArray` fast batch writing;for specific types of data, use `DataView` Accurate reading and writing avoids unnecessary types of conversion and memory costs.

In addition, the `Byte` category can also perform a uniform error processing and boundary check when using both TypedArray and DataView objects for data operations, such as checking whether the data are beyond the range of the data and, if so, dropping anomalies, enhancing the robustness of the code.

<span id="334-创建-layabyte-对象并设置端序"></span>

<span id="334-creating-layabyte-object-and-setting-endianness"></span>


#### 3.3.4 Create Laya.Byte objects and set the order of the end

Sets the order of the bytes used to show the program which bytes are ordered when processing multibytes of data (e.g. 16 bits, 32 bits integer or floating point numbers). Simply put, specifies whether the order of the bytes in which the data are stored in the memory is the " big end mode " or the " small end mode ".

BIG_ENDIAN: The large byte sequence, the height of the low storage value of the address, the low storage value of the high address. It is also sometimes referred to as the network byte sequence.

LITTLE_ENDIAN: Small byte sequence, low address storage value, high address storage value.

Data may need to be harmonized when transmitted across systems in such settings as web communications, document reading and writing. If the sender and the recipient understand the sequence differently, a data resolution error occurs. Therefore, in data transfers, both parties must consult and use the same sequence uniformly, and it is recommended that the lower end (LITTLE_ENDIAN) be set uniformly to ensure consistency between the end(s).

The sample code is as follows:

```typescript
//  Initialization for binary data processing Laya.Byte
let byte = new Laya.Byte();
// Set the byte order to small-end mode
byte.endian = Laya.Byte.LITTLE_ENDIAN;
```

<span id="335-用-layabyte-写入和发送数据"></span>

#### 3.3.5 Writing and sending data with Laya.Byte

After creating the object and setting the sequence, we call the corresponding writing methods (e.g. writeByte, writeInt16, writeFloat32, writeUTFString, etc.) in accordance with the protocol order, and then send the data.

The sample code is as follows:

```typescript
// Write data sequentially
byte.writeByte(1);
byte.writeInt16(20);
byte.writeFloat32(20.5);
byte.writeUTFString("LayaAir WebSocket");

//The sender must enter byte.buffer (ArrayBuffer object) instead of directly into the byte object.
socket.send(byte.buffer);
```

<span id="336-接收数据与完整示例"></span>

<span id="336-receiving-data-and-full-example"></span>


#### 3.3.6 Examples of data reception and completeness

After receiving the ArrayBuffer sent by the server, we still read the data through Laya.Byte, just like the process sent.

The full sample code is as follows:

```typescript
const { regClass } = Laya;

@regClass()
export class WebSocketDemo extends Laya.Script {
    private socket: Laya.Socket;
    private byte: Laya.Byte;

    onEnable() {
        // Create Socket Object
        this.socket = new Laya.Socket();
        //  Initialization for binary data processing Laya.Byte
        this.byte = new Laya.Byte();
        // Set the byte order to small-end mode
        this.byte.endian = Laya.Byte.LITTLE_ENDIAN;

        // Registered incident listening
        this.socket.on(Laya.Event.OPEN, this, this.onSocketOpen);
        this.socket.on(Laya.Event.MESSAGE, this, this.onMessageReceived);
        this.socket.on(Laya.Event.CLOSE, this, this.onSocketClose);
        this.socket.on(Laya.Event.ERROR, this, this.onConnectError);

        // Create connection (using connectByUrl here, and actually choose another if required)
        this.socket.connectByUrl("wss://echo.websocket.org:443");
    }

    // Connections returned successfully
    private onSocketOpen(e: any): void {
        console.log("WebSocket 已连接");
        // Writing data sequentially: one byte, one 16-bit integer, one 32-bit floating point, a string
        this.byte.writeByte(99);
        this.byte.writeInt16(2025);
        this.byte.writeFloat32(0.12345672398805618);
        this.byte.writeUTFString("二进制数据示例");

        // The binary data byte. buffer (ArrayBuffer objects) must be sent instead of the byte object
        this.socket.send(this.byte.buffer);
        //Clear the buffer zone to avoid the residual effects of subsequent operations.
        this.byte.clear();
    }

    // Receive Data Back
    private onMessageReceived(msg: any): void {
        console.log("接收到消息：", msg);

        // Determining whether message type is ArrayBuffer (binary data)
        if (msg instanceof ArrayBuffer) {
            // Creates Laya.Byte instance to run binary data
            let byte = new Laya.Byte();
            // Set the byte order of the byte series
            byte.endian = Laya.Byte.LITTLE_ENDIAN;
            // Write binary data in ArrayBuffer to Laya.Byte objects
            byte.writeArrayBuffer(msg);

            // Reset the byte stream position pointer, read data from 0
            byte.pos = 0;

            // Read a byte from byte stream (8 bits)
            let a = byte.getByte();  // Get a byte (1 byte)
            // Read a 16-bit integer from byte stream (2 bytes)
            let b = byte.getInt16();  // Get a 16-digit integer
            // Read a 32-bit floating point from byte stream (4 bytes)
            let c = byte.getFloat32();  // Get a 32-digit floating point
            // Read a string of UTF-8 encodings from byte streams
            let d = byte.getUTFString();  // Get a UTF-8 string

            // Print Resolution
            console.log("解析结果：", a, b, c, d);
        }
        // Emptys the data in the socket input stream to make sure that the next reading is clean
        this.socket.input.clear();
    }


    // Connection Closes Recall
    private onSocketClose(e: any): void {
        console.log("WebSocket 连接已关闭");
    }

    // Connection Error Resume
    private onConnectError(e: any): void {
        console.error("WebSocket 连接出错：", e);
    }
}
```

The running effects are shown in figure 4-1, and binary data were successfully sent and received through Laya. Byte and read out for printing.

![](/zh/3.3/basics/common-network-websocket-4-1.png) 

(Figure 4-1)

<span id="四其它api"></span>

## 4、Other APIs

After familiarizing yourself with the main process, other APIs can be found in the engine source code or the official API documentation:

[/docs/en/3.4/api/index.html](/docs/en/3.4/api/index.html)

https://github.com/layabox/LayaAir