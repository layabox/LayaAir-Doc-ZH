---
title: "Use custom shader"
description: "LayaAir 2.x tutorial on Use custom shader."
slug: "layaair-js/2d/advanced/extension-modules/shader"
draft: true
---

In game or application development, there are always many kinds of graphics processing.

This article will step by step explain how to use a custom Shader in the LayaAirIDE project.

Shader has two kinds. One is the vertex shader, which controls the vertices of the geometry to draw the 3D surface mesh; the other is the chip shader, which controls the color of the pixels. These two shaders can be used at the same time.

### Use custom shader

**1. Create a new TypeScript empty project for LayaAirIDE. And add a picture resource to the project output directory.**

**2. Write the shader variable class.**

A new class file myShaderValue. JS is created in the src/shaser directory to write variable classes for shader programs.

The code is as follows:


```typescript

var myShaderValue = (function(_super){
    function myShaderValue(){
        myShaderValue.super(this,0,0);
        var _vlen = 8*Laya.CONST3D2D.BYTES_PE;
        //Properties-related description defined in the Shacher application file: [Property length, attribute type, false, property start-up index*CONST3D2D.BYTES_PE]
        this.position = [2,Laya.WebGLContext.FLOAT,false,_vlen,0];
        this.texcoord = [2,Laya.WebGLContext.FLOAT,false,_vlen,2*Laya.CONST3D2D.BYTES_PE];
        this.color = [4,Laya.WebGLContext.FLOAT,false,_vlen,4*Laya.CONST3D2D.BYTES_PE];
    }
    Laya.class(myShaderValue,"myShaderValue",_super);
    return myShaderValue;
})(Laya.Value2D);
```


**3. Write the Colorer entry class.**

Create a new class file myShader.js under src/shader directory to write the entry class of shader program

The code is as follows:


```typescript

/**
*Custom Colourer
*
*/
var myShader = (function (_super) {
    function myShader() {
        //A top colorer program and a meta-colorer program.
        var vs = "attribute vec2 position;attribute vec2 texcoord;attribute vec4 color;uniform vec2 size;uniform mat4 mmat;varying vec2 v_texcoord;varying vec4 v_color;void main(){vec4 pos =mmat*vec4(position.x,position.y,0,1);gl_Position = vec4((pos.x/size.x-0.5)*2.0, (0.5-pos.y/size.y)*2.0, pos.z, 1.0);v_color = color;v_texcoord = texcoord;}";
        var ps = "precision mediump float;varying vec2 v_texcoord;varying vec4 v_color;uniform sampler2D texture;void main(){vec4 t_color = texture2D(texture, v_texcoord);gl_FragColor = t_color.rgba * v_color.rgba;}";
        myShader.__super.call(this, vs, ps, "myShader");
        // return _this;
    }
    Laya.class(myShader, "myShader", _super);
    /**
     *An example object for the current colorer
     */
    myShader.shader = new myShader();
    return myShader;
})(Laya.Shader);
```


**4. Use the newly written shader in the project.**

Create a new class file myShaderSprite. JS in the SRC directory that inherits from the Sprite class to write code for the use of custom shaders

In this class, the init function is defined, and a texture object is passed to the function. Within the init function, a set of vertex data and a set of triangular index data consisting of the indexes of these vertices are generated.

Note: When using custom shaders, you need to set the rendering mode of this display object class: this. _renderType |= RenderSprite. CUSTOM; and you need to override the rendering processing functions of this class.

The code is as follows:


```typescript

/*
该类需继承自显示对象类
在该类中使用了自定义的着色器程序
注意：使用自定义着色器时，需要设置该显示对象类的渲染模式this._renderType |= Laya.RenderSprite.CUSTOM;并且需要重写该类的渲染处理函数
*/
var myShaderSprite = (function (_super) {
    this.iNum = 0;
    function myShaderSprite() {
        myShaderSprite.super(this);
    }
    Laya.class(myShaderSprite, "myShaderSprite", _super);
    /*
    初始化此类
    texture纹理对象
    vb顶点数组
    ib顶点索引数组
    */
    myShaderSprite.prototype.init = function(texture,vb,ib){
        this.vBuffer = Laya.VertexBuffer2D.create();
        this.iBuffer = Laya.IndexBuffer2D.create();
        this.ibData = new Uint16Array();
        if(vb){
            vbArray = vb;
        }
        else{
            vbArray = [];
            var texWidth = texture.width;
            var texHeight = texture.height;

            //Define color value, range 0~1 float point
            var red = 1;
            var greed = 1;
            var blue = 1;
            var alpha = 1;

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
            ibArray.push(0,1,3);//Index from the top of the first triangle
            //ibArray.ush (3,1,2); vertex index for the second triangle
        }
        this.iNum = ibArray.length;

        this.vbData = new Float32Array(vbArray);
        this.ibData = new Uint16Array(ibArray);

        this.vBuffer.append(this.vbData);
        this.iBuffer.append(this.ibData);

        this.shaderValue = new myShaderValue();
        this.shaderValue.textureHost = texture;
        this._renderType |= Laya.RenderSprite.CUSTOM;//Set the rendering mode for the current display object to custom rendering mode
    }
    //Rewrite Rendering Functions
    myShaderSprite.prototype.customRender = function(context,x,y){
        context.ctx.setIBVB(x, y, (this.iBuffer), (this.vBuffer), this.iNum, null, myShader.shader, this.shaderValue, 0, 0);
    }
    return myShaderSprite;
})(Laya.Sprite);
```


**5. Add myShaderSprite display object to main document class**

Load a picture in Main. ts, instantiate the myShaderSprite class in the load completion callback function and add it to the stage display, and pass the loaded image texture to the init method of the myShaderSprite class. The code is as follows:


```typescript

/*
* Initializes the LayaAir engine.
* Loads a picture resource and, when loaded, creates an example of the display object class using a custom colourer that transmits the loaded image texture object to this example and then adds the display object to the stage for display.
*/
//Initialize Engine
Laya.init(900, 700, Laya.WebGL);
Laya.stage.bgColor = "#cfcfcf";
//Load a picture
Laya.loader.load("res/texture.png", Laya.Handler.create(this, loadComplete));
function loadComplete() {
    var texture = Laya.Loader.getRes("res/texture.png");
    var spe = new myShaderSprite();
    spe.init(texture);
    spe.pos(50, 50);
    Laya.stage.addChild(spe);
}
```


**8. Debug and run the project to see the effect.**

A triangle image is displayed on the page.

We can modify the vertex data vbArray in myShaderSprite's init method or add another triangle data to ibArray to change the final display effect.

![1](/zh/2.x/layaair-ts/2d-advanced-extension-modules-shader-1-9210758d.png)</br>
