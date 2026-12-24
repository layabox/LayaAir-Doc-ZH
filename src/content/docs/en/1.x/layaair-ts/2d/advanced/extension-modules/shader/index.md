---
title: "Custom Shader"
description: "LayaAir 1.x documentation for Custom Shader."
slug: "layaair-ts/2d/advanced/extension-modules/shader"
---

In the game or application development, the processing of graphics is always various.

This article shows step by step how to use a custom shader in a LayaAirIDE project.

There are two kinds of Shader. One is the vertex shader, which controls the vertices of the geometry to draw 3D surface meshes. The other is the chip shaders, which are used to control the color of pixels. These two kinds of shaders can be used at the same time.

### Using a custom shader

**1. Create a LayaAirIDE TypeScript empty project. And in the project output directory add a picture resource.**

**2. Write a vertex shader program**

In the src / shader directory create a new file myShader.vs,  is used to write the vertex  shader program.

The code is as follows:

```typescript
class myShaderValue extends Laya.Value2D {
    public texcoord:any;
    constructor() {
        super(0,0);
        var _vlen:number = 8*Laya.CONST3D2D.BYTES_PE;
        //Properties-related description defined in the Shacher application file: [Property length, attribute type, false, property start-up index*CONST3D2D.BYTES_PE]
        this.position = [2,Laya.WebGLContext.FLOAT,false,_vlen,0];
        this.texcoord = [2,Laya.WebGLContext.FLOAT,false,_vlen,2*Laya.CONST3D2D.BYTES_PE];
        this.color = [4,Laya.WebGLContext.FLOAT,false,_vlen,4*Laya.CONST3D2D.BYTES_PE];
    }
}
```

**3. Write a shader variable class.**

Create a new class file myShader.js in the src / shader directory, used to write the shader program's entry class

code show as below:

```typescript
/*
自定义着色器
*/
class myShader extends Laya.Shader {
/**
 *An example object for the current colorer
 */
public static shader: myShader = new myShader();
    constructor() {
        //A top colorer program and a meta-colorer program.
        var vs: string = "attribute vec2 position;attribute vec2 texcoord;attribute vec4 color;uniform vec2 size;uniform mat4 mmat;varying vec2 v_texcoord;varying vec4 v_color;void main(){vec4 pos =mmat*vec4(position.x,position.y,0,1);gl_Position = vec4((pos.x/size.x-0.5)*2.0, (0.5-pos.y/size.y)*2.0, pos.z, 1.0);v_color = color;v_texcoord = texcoord;}"
        var ps: string = "precision mediump float;varying vec2 v_texcoord;varying vec4 v_color;uniform sampler2D texture;void main(){vec4 t_color = texture2D(texture, v_texcoord);gl_FragColor = t_color.rgba * v_color.rgba;}";
        super(vs, ps, "myShader");
    }
}
```

**4. integrate newly written shader in the project.**

In the SRC directory, a new class file, myShaderSprite.as, is inherited from the Sprite class and is used to write code for the custom shader

In this class, the init function is defined, and a texture object is sent to the function. A set of vertex data and a set of triangular index data composed of these vertices are generated in the init function.

Note: when you use a custom shader, you need to set up the rendering mode for the display object class： this._renderType |= RenderSprite.CUSTOM; and requires rewriting of this type of rendering process function.

The code is as follows:

```typescript
/*
该类需继承自显示对象类
在该类中使用了自定义的着色器程序
注意：使用自定义着色器时，需要设置该显示对象类的渲染模式this._renderType |= Laya.RenderSprite.CUSTOM;并且需要重写该类的渲染处理函数
*/
class myShaderSprite extends Laya.Sprite {
    /** 顶点缓冲区。      */
    private vBuffer: Laya.Buffer;
    /** 片元缓冲区。      */
    private iBuffer: Laya.Buffer;
    private vbData: Float32Array;
    private ibData: Uint16Array;
    private iNum: number = 0;
    /** 着色器变量。      */
    private shaderValue: myShaderValue;
    constructor() {
        super();
    }
    /*
    初始化此类
    texture 纹理对象
    vb 顶点数组
    ib 顶点索引数组
    */
    public init(texture: Laya.Texture, vb: Array<any> = null, ib: Array<any> = null): void {
        this.vBuffer = Laya.VertexBuffer2D.create();
        this.iBuffer = Laya.IndexBuffer2D.create();
        this.ibData = new Uint16Array([]);
        var vbArray: Array<any>;
        var ibArray: Array<any>;
        if (vb) {
            vbArray = vb;
        }
        else {
            vbArray = [];
            var texWidth: number = texture.width;
            var texHeight: number = texture.height;
            //Define color value, range 0~1 float point
            var red: number = 1;
            var greed: number = 1;
            var blue: number = 1;
            var alpha: number = 1;
            //Place four vertexes in the vertex array
            //Data for each vertex: (coordinate x, coordinates y, u, v, R, G, B, A)
            vbArray.push(0, 0, 0, 0, red, greed, blue, alpha);
            vbArray.push(texWidth, 0, 1, 0, red, greed, blue, alpha);
            vbArray.push(texWidth, texHeight, 1, 1, red, greed, blue, alpha);
            vbArray.push(0, texHeight, 0, 1, red, greed, blue, alpha);
        }
        if(ib){
            ibArray = ib;
        }
        else{
            ibArray = [];
            //Put a vertex index in the vertex index array that makes up a triangle
            //The vertex index in a triangle corresponds to the dot index in the vertex array vbArray, which starts with zero.
            ibArray.push(0,1,3);//从第一个三角形的顶点索引
            //ibArray.ush (3,1,2); vertex index for the second triangle
        }
        this.iNum = ibArray.length;
        this.vbData = new Float32Array(vbArray);
        this.ibData = new Uint16Array(ibArray);
        this.vBuffer.append(this.vbData);
        this.iBuffer.append(this.ibData);
        this.shaderValue = new myShaderValue();
        this.shaderValue.textureHost = texture;
        this._renderType |= Laya.RenderSprite.CUSTOM;//设置当前显示对象的渲染模式为自定义渲染模式
    }
    //Rewrite Rendering Functions
    public customRender(context:Laya.RenderContext,x:number,y:number):void{
        (context.ctx as Laya.WebGLContext2D).setIBVB(x,y,(this.iBuffer) as Laya.IndexBuffer2D,(this.vBuffer) as Laya.VertexBuffer2D,this.iNum,null,myShader.shader,this.shaderValue,0,0);
    }
}
```

**5. add myShaderSprite display objects to the main document class**

Load a picture in Main.js, instantiate the myShaderSprite class in the completed callback function, and add it to the stage to show that the loaded image texture is passed to the init method of myShaderSprite class. The code is as follows:

```typescript
/*
* Initializes the LayaAir engine.
* Loads a picture resource and, when loaded, creates an example of the display object class using a custom colourer that transmits the loaded image texture object to this example and then adds the display object to the stage for display.
*/
class Main {
    constructor() {
        //Initialize Engine
        Laya.init(900,700,Laya.WebGL);
        Laya.stage.bgColor = "#cfcfcf";
        //Load a picture
        Laya.loader.load("res/texture.png",Laya.Handler.create(this,this.loadComplete));
    }
    private loadComplete():void{
        var texture:Laya.Texture = Laya.Loader.getRes("res/texture.png");
        var spe:myShaderSprite = new myShaderSprite();
        spe.init(texture);
        spe.pos(50,50);
        Laya.stage.addChild(spe);
    }
}
new Main();
```


**6. debug and run the project to see the effect.**

A triangle picture is displayed on the page

We can modify the vertex data vbArray in the myShaderSprite's init method or add a triangulation data to the ibArray to change the final display effect.

![1](/zh/2.x/layaair-ts/2d-advanced-extension-modules-shader-1-9210758d.png)</br>
