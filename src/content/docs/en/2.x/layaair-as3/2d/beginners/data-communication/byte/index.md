---
title: "Byte Binary Reading and Writing"
description: "LayaAir 2.x tutorial on Byte Binary Reading and Writing."
slug: "layaair-as3/2d/beginners/data-communication/byte"
draft: true
---

In the development project, binary operation is indispensable. In the era of HTML 5, there has been a great breakthrough in support of binary. But the complexity of API is not convenient for developers to develop projects. In the era of paging, the binary array ByteArray of ActionScript 3.0 has perfect functions and easy to understand. Therefore, Laya's Byte takes on the characteristics of HTML 5's TypedArray typed array while referring to ByteArray. Here's the main usage

### common method

- Construction method



  #### Parameters:


  `length`Length

When the length parameter is passed in, an internal array buffer is created, and the size of the buffer is the length size of the passed in.


  `typedArray`Typed arrays

When an arbitrarily typed array object containing arbitrarily typed elements is passed in（`typedArray)`(for example**Int32Array)**As a parameter, typeArray is copied to a new type array. Each value in typeArray is converted according to the constructor before it is copied to the new array. The newly generated typed array object will have the same length as the incoming array.


  `ArrayBuffer`Binary data buffer.

All three methods above can instantiate a Byte and create binary data according to the different parameters.



  
```typescript

  //Example a binary array byte
  var byte:Byte = new Byte();
  //Or enter a type-in array.
  var uint8Byte:Uint8Array = new Uint8Array(10);
  var byte:Byte = new Byte(uint8Byte);
  //Or to enter an ArrayBuffer type
  var buffer:ArrayBuffer = new ArrayBuffer(20);
  var byte:Byte = new Byte(buffer);
```





-**Write Array Buffer**(arraybuffer:*, offset: uint = 0, length: uint = 0): void

Writes the specified binary buffer data. The offset and length of the specified data are as follows:



  
```typescript

  var byte:Byte = new Byte();
  var byte1:Byte = new Byte();
  byte1.writeFloat32(20.0);//Write a float number of four bytes
  byte1.writeInt16(16);//Write an integer of two bytes
  byte1.writeUTFString("hell world");//Writes a string;
  byte.writeArrayBuffer(byte1.buffer,6);//Read the byte1 data from the sixth byte.
  byte.pos = 0;//
  trace(byte.readUTFString())//Reads the string from byte.
```


- Read data


  **GetByte**(): int reads a byte in the byte stream.


  **GetInt16**(): int reads the Int16 value at the current byte offset position.


  **GetInt32**(): int reads the Int32 value at the current byte offset position


  **GetFloat32**(): Number reads Float32 at the specified byte offset position.


  **GetFloat32 Array**(start: int, len: int): * Read the specified length of data from the specified location to create a Float32Array object and return it.


  **GetFloat64**(): Number reads the Float64 value at the specified byte offset position.


  **GetInt16**(): int reads the Int16 value at the current byte offset position.


  **GetInt32**(): int reads the Int32 value at the current byte offset position.


  **GetUint8**(): uint reads the Uint8 value at the current byte offset position.


  **GetUint16**(): uint reads the Uint16 value at the current byte offset position.


  **GetUint32**(): uint reads the Uint32 value at the current byte offset position.


  **GetInt16 Array**(start: int, len: int): * Read the specified length of data from the specified location to create an Int16Array object and return it.


  **GetString**(): String reads character values.


  **GetUTFBytes**(len: int = 1): String reads a string, which must be written by the writeUTFBytes method.


  **GetUTFString**(): String reads UTF-8 strings.



----------------------------------Write data----------------------------------

-**WriteByte**(value: int): Void writes a byte in the byte stream.



  
```typescript

   var byte:Byte = new Byte();
   byte.writeByte(10);//Between 0 and 255
```


-**WriteFloat32**(value: Number): Void writes the Float32 value at the current byte offset position. The range is $ left [- 2 ^{128}, 2 ^{127}  right]$, about - 3.4E38 - 3.4E + 38.



  
```typescript

  var byte:Byte = new Byte();
  byte.writeFloat32(10.021);
```


-**WriteFloat64**(value: Number): Void writes float64-digit values ranging from - 1.7E308 to 1.7E+308.

-**WriteInt16**(value: int): Void writes the Int16 value at the current byte offset position. Range - 32768 to + 32767.



  
```typescript

  var byte:Byte = new Byte();
  byte.writeInt16(120);
```



-**WriteInt32**(value: int): Void writes the Int32 value at the current byte offset position. - Signed integers between 2,147,483,648 and + 2,147,483,647.

-**WriteUint16**(value: int): Void writes the Uint16 value at the current byte offset position.

-**WriteUint32**(value: int): Void writes the Uint32 value at the current byte offset position.

-**WriteUint8**(value: int): Void writes the Uint8 value at the current byte offset position.

-**WritteUTFBytes**(value: String): Void writes a string, which is read by the readUTFBytes method.

-**WritteUTFString**(value: String): void writes UTF-8 strings to the byte stream.

-**Clear**(): void clears data.



  
```typescript

  var byte:Byte = new Byte();
  byte.clear();//Clears all data to zero.
```


-**GetSystem Endian ()**String [static] gets the byte storage order of the system.



  
```typescript

  trace(Byte.getSystemEndian());//Byte order of the print system
```







- ###attribute

- ** BIG_ENDIAN**String = bigEndian [static] indicates that the most significant byte of a multibyte number is at the front of the byte sequence.****
****
-**LITTLE_ENDIAN**String = littleEndian [static] indicates that the lowest valid byte of a multibyte number is at the front of the byte sequence.****
****
-**[pos]**The current read position of int.****



  
```typescript

  var byte:Byte = new Byte();
  byte.writeInt16(120);
  byte.pos =0;//Read location to zero.
```
****


-**Length**Int byte length.****
****
-**Endian**String byte order.****



  
```typescript

  var byte:Byte = new Byte();
  byte.endian = Byte.BIG_ENDIAN;//Set to a large end;
```
****

-**Bytes Available**: The number of bytes that int [read-only] can read from the current location of the byte stream to the end.



  
```typescript

  var byte:Byte = new Byte();
  byte.writeFloat32(20.0);
  byte.writeInt16(16);
  byte.writeUTFString("hell world");
  byte.pos = 6;
  trace(byte.bytesAvailable)
```


Next, we will demonstrate the application of this class through a complete code, such as network connection, we receive and send network messages.


```typescript

var msg:Object ={name:"xxx",age:18,weight:65.5,height:175};
var byte:Byte = new Byte();//Example byte array
byte.endian = Byte.LITTLE_ENDIAN;//Set Size
byte.writeUTFString(msg.name);//Writing Data
byte.writeByte(msg.age);
byte.writeFloat32(msg.weight);
byte.writeInt16(msg.height);
```


The output is as follows:


```typescript

//Setpos to 0 start reading from the beginning in the order of writing
byte.pos = 0;
trace(byte.getUTFString());
trace(byte.getByte());
trace(byte.getFloat32());
trace(byte.getInt16());
```


## H5 typed array

Laya's byte encapsulates a typed array of h5, and developers can refer to the official API instructions of mdn. To expand the application of their own projects.

## -[DataView](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/DataView)Views provide a sequence (byte order) independent of the order of bytes in memory in the platform.[`ArrayBuffer`] (https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer) Read and write the underlying interface of multi-character type. [Uint8Array](https://developer.mozilla.org/zh_CN/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)The array type represents an 8-bit unsigned integer array whose content is initialized to 0 at creation time. Once created, elements in an array can be referenced either as objects or as array subscript indexes.
## -**Int8Array**: type array represents an array of 8-bit signed integers with binary complement. Content initialization is 0. Once established, you can use the object method to reference elements in an array, or use the standard array indexing syntax. **Int16Array ()**; type array represents a 16 bit signed array of binary complements.
## -**Uint16Array ()**Type arrays represent 16-bit unsigned arrays of binary complements **Int32Array ()**; type array represents a 32-bit signed array of binary complements
## -**Uint32Array ()**Type arrays represent 32-bit unsigned arrays of binary complements **Float32Array ()**Type arrays represent 32-bit floating-point arrays.
-**Float64array()**Type arrays represent 64-bit floating-point arrays.
