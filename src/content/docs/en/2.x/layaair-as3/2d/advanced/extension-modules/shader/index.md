---
title: "Use custom shader"
description: "LayaAir 2.x tutorial on Use custom shader."
slug: "layaair-as3/2d/advanced/extension-modules/shader"
draft: true
---

In game or application development, there are always many kinds of graphics processing.

This article will step by step explain how to use a custom Shader in the LayaAirIDE project.

Shader has two kinds. One is the vertex shader, which controls the vertices of the geometry to draw the 3D surface mesh; the other is the chip shader, which controls the color of the pixels. These two shaders can be used at the same time.

### Use custom shader

**1. Create a new ActionScript 3.0 empty project for LayaAirIDE. And add a picture resource to the project output directory.**

**2. Write a vertex shader program.**

A new file myShader.vs is created in src/shader directory to write vertex shader program.

The code is as follows:


```

attribute vec2 position;
attribute vec2 texcoord;
attribute vec4 color;
uniform vec2 size;
uniform mat4 mmat;
varying vec2 v_texcoord;
varying vec4 v_color;
void main(){
  vec4 pos =mmat*vec4(position.x,position.y,0,1);
  gl_Position = vec4((pos.x/size.x-0.5)*2.0, (0.5-pos.y/size.y)*2.0, pos.z, 1.0);
  v_color = color;
  v_texcoord = texcoord;
}
```


**3. Write the program of chip shader.**

A new file myShader.ps is created in src/shader directory to write the chip shader program.

The code is as follows:


```

precision mediump float;
varying vec2 v_texcoord;
varying vec4 v_color;
uniform sampler2D texture;
void main(){
  vec4 t_color = texture2D(texture, v_texcoord);
  gl_FragColor = t_color.rgba * v_color.rgba;
}
```


**4. Write the shader variable class.**

A new class file myShaderValue. as is created in the src/shaser directory to write variable classes for shader programs.

The code is as follows:


```typescript

package shader
{
	import laya.webgl.WebGLContext;
	import laya.webgl.shader.d2.value.Value2D;
	import laya.webgl.utils.CONST3D2D;
	/**
	 *Variable definition of the colorer
	 * 
	 */
	public class myShaderValue extends Value2D
	{
		public var texcoord:*;
		public function myShaderValue()
		{
			super(0,0);
			var _vlen:int = 8*CONST3D2D.BYTES_PE;
			//Properties-related description defined in the Shacher application file: [Property length, attribute type, false, property start-up index*CONST3D2D.BYTES_PE]
			this.position = [2,WebGLContext.FLOAT,false,_vlen,0];
			this.texcoord = [2,WebGLContext.FLOAT,false,_vlen,2*CONST3D2D.BYTES_PE];
			this.color = [4,WebGLContext.FLOAT,false,_vlen,4*CONST3D2D.BYTES_PE];
		}
	}
}
```


**5. Write the Colorer entry class.**

Create a new class file myShader. as in the src/shader directory to write the entry class of the shader program

The code is as follows:


```typescript

package shader
{
	
	import laya.webgl.shader.Shader;
	/**
	 *Custom Colourer
	 * 
	 */
	public class myShader extends Shader
	{
		/**
		 *An example object for the current colorer
		 */		
		public static var shader:myShader = new myShader();
		public function myShader()
		{
			//_INCLUDESTR__: contains a text file into the program code. Identify a text and convert it to a string.
			//Introduction of the top colorer program and the membrane colourer program through the _INCLUDESTR_ method.
			var vs:String = __INCLUDESTR__("myShader.vs");
			var ps:String = __INCLUDESTR__("myShader.ps");
			super(vs,ps,"myShader");
		}
	}
}
```


**6. Use the newly written shader in the project.**

Create a new class file myShaderSprite. as in the SRC directory that inherits from the Sprite class and is used to write code for the use of custom shaders

In this class, the init function is defined, and a texture object is passed to the function. Within the init function, a set of vertex data and a set of triangular index data consisting of the indexes of these vertices are generated.

Note: When using custom shaders, you need to set the rendering mode of this display object class: this. _renderType |= RenderSprite. CUSTOM; and you need to override the rendering processing functions of this class.

The code is as follows:


```typescript

package
{
	import laya.display.Sprite;
	import laya.renders.RenderContext;
	import laya.renders.RenderSprite;
	import laya.resource.Texture;
	import laya.webgl.canvas.WebGLContext2D;
	import laya.webgl.utils.Buffer;
	import laya.webgl.utils.IndexBuffer2D;
	import laya.webgl.utils.VertexBuffer2D;
	
	import shader.myShader;
	import shader.myShaderValue;

	/**
	 *This category needs to be inherited from the object category shown.
	 * A custom colorer program is used in this category.
	 * Note: When using custom colourers, this object class is required to be shown in a renderer mode:this. _rederType ⁇ = RenderSprite.CUSTOM; and this type of rendering processing function is required to be rewritten
	 * 
	 */
	public class myShaderSprite extends Sprite
	{
		/**
		 *Top buffer zone
		 */		
		public var vBuffer:Buffer;
		/**
		 *Fractal buffers
		 */		
		private var iBuffer:Buffer;
		private var vbData:Float32Array;
		private var ibData:Uint16Array;
		private var iNum:int = 0;
		/**
		 *Colourer Variables
		 */		
		private var shaderValue:myShaderValue;
		public function myShaderSprite()
		{
		}
		/**
		 *Initialize this kind of thing
		 * @param textture texture object
		 * @paramvb vertex array
		 * @param ib vertex index arrays
		 * 
		 */		
		public function init(texture:Texture,vb:Array = null,ib:Array = null):void{
			vBuffer = VertexBuffer2D.create();
			iBuffer = IndexBuffer2D.create();
			ibData = new Uint16Array();
			
			var vbArray:Array;
			var ibArray:Array;
			if(vb){
				vbArray = vb;
			}
			else{
				vbArray = [];
				var texWidth:Number = texture.width;
				var texHeight:Number = texture.height;
				//Define color value, range 0~1 float point
				var red:Number = 1;
				var greed:Number = 1;
				var blue:Number = 1;
				var alpha:Number = 1;
				
				//Place four vertexes in the vertex array
				//Data for each vertex: (coordinate x, coordinates y, u, v, R, G, B, A)
				vbArray.push(0,0,0,0,red,greed,blue,alpha);
				vbArray.push(texWidth,0,1,0,red,greed,blue,alpha);
				vbArray.push(texWidth,texHeight,1,1,red,greed,blue,alpha);
				vbArray.push(0,texHeight,0,1,red,greed,blue,alpha);
			}
			
			if(ib){
				ibArray = ib;
			}
			else{
				ibArray = [];
				//Put a vertex index in the vertex index array that makes up a triangle
				//The vertex index in a triangle corresponds to the dot index in the vertex array vbArray, which starts with zero.
				ibArray.push(0,1,3);//First triangle vertex index.
				//ibArray.ush (3,1,2);/second triangle vertex index
			}
			iNum = ibArray.length;
			vbData = new Float32Array(vbArray);
			ibData = new Uint16Array(ibArray);
			
			vBuffer.append(vbData);
			iBuffer.append(ibData);
			
			shaderValue = new myShaderValue();
			shaderValue.textureHost = texture;
			this._renderType|=RenderSprite.CUSTOM;//Sets the rendering mode of the current display object to custom rendering mode,
		}
		//Rewrite Rendering Functions
		override public function customRender(context:RenderContext, x:Number, y:Number):void{
			(context.ctx as WebGLContext2D).setIBVB(x,y,iBuffer,vBuffer,iNum,null,myShader.shader,shaderValue,0,0);
		}
	}
}
```


**7. Add myShaderSprite display object to main document class**

Load a picture in Main. as, instantiate the myShaderSprite class in the load completion callback function and add it to the stage display, and pass the loaded image texture to the init method of the myShaderSprite class. The code is as follows:


```typescript

package
{
	import laya.net.Loader;
	import laya.resource.Texture;
	import laya.utils.Handler;
	import laya.webgl.WebGL;

	/**
	 *Initializing LayaAir engine
	 * Load a picture resource and, when loaded, create an object class example using a custom colourer, pass the loaded image texture object to this example, and then add the object to the stage for display
	 * 
	 */	
	public class Main
	{
		public function Main()
		{
			//Initialize Engine
			Laya.init(900,700,WebGL);
			Laya.stage.bgColor = "#cfcfcf";
			//Load a picture
			Laya.loader.load("res/texture.png",Handler.create(this,loadComplete));
		}
		/**
		 *Loading Resource Processing Functions
		 * 
		 */		
		private function loadComplete():void
		{
			var texture:Texture = Loader.getRes("res/texture.png");
			var spe:myShaderSprite = new myShaderSprite();
			spe.init(texture);
			spe.pos(50,50);
			Laya.stage.addChild(spe);
		}
	}
}
```


**8. Debug and run the project to see the effect.**

A triangle image is displayed on the page.

We can modify the vertex data vbArray in myShaderSprite's init method or add another triangle data to ibArray to change the final display effect.

![1](/zh/2.x/layaair-ts/2d-advanced-extension-modules-shader-1-9210758d.png)</br>
