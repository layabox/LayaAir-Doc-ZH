---
title: "Using Live2D"
description: "LayaAir 2.x tutorial on Using Live2D."
slug: "layaair-ts/2d/beginners/animation/live2d"
---

This project uses the experimental TypeScript project in LayaAir IDE and the official [Live2D Cubism Web samples](https://github.com/Live2D/CubismWebSamples).



#### Engine Version: LayaAir 2.7.0 or later

Alternatively, an attempt could be made to adjust the log engine in accordance with this article.[commit](https://github.com/layabox/LayaAir/commit/fe01a6f8c3eeadfb5b43e915497c5ae60656aede)）



#### Project Structure

```
├─ .laya           # laya发布与编译相关脚本
├─ .vscode         # vscode相关文件
├─ bin             # 运行目录
├─ dist 		   # 打包 publish 脚本与 frameWork 代码输出目录
├─ laya			   # IDE编辑时资源与ui目录（可忽略）
├─ libs			   # 引擎源码
├─ src			   # 实现部分代码
|   ├─ Adapter      # 引擎适配部分代码，render部分参考Live2D CubismRenderer实现
|   └─ framework    # 来自于Live2D web官方示例 framework，可以自行替换Live2D官方示例新版本代码（可能需要同步修改adapter部分代码）
└─ scripts          # 工具代码包
	└─ publish.js   # 基于rollup实现的简单打包工具，可将 publish 脚本与 frameWork 目录代码打包，使用改功能前，请在根目录执行 npm install

```

Live2D's js core library is available from Live2D.



#### Note:

Using the homemade library, you must comply with the official Live2D software use authorization agreement:https://www.live2d.com/eula/live2d-open-software-license-agreement_cn.html



#### Usage

`具体可以参考示例`

Priority needs to be given to initializing the environment:

```typescript
//... Sources and Main.ts Line: 33-38
//Initial Rendering gl-related
CubismShader_WebGL.__init__();
//compile Live2dshader
CubismShader_WebGL.getInstance().generateShaders();
//Initializing live2d timer
Delegate.instance.initializeCubism();

```

Use the corresponding Loader to load the model:

```typescript
//Sources Main.ts Line: 48-51
let loader = new Live2DLoader();
let url = this._modelurls[this.index % this._modelurls.length];
this.index ++;
loader.loadAssets("res/"+url,url+".model3.json",Handler.create(this,this._loadSuccess));

//Source Main.ts line: 54-77
function _loadSuccess(model:Live2DModel,loader:Live2DLoader){
		if(!model)return;
		if(!this.sp){//this.sp未红色按钮
			this.sp = new Box();
			Laya.stage.addChild(this.sp);
		}
		this._model = model;//加载获取的模型
		model.isAutoPlay = false;
		// this._model.addChild(this.sp);
		// model.pivot(model.width/2,model.height/2)
    
    	/** 模型初始化 */
		model.initModel();
		Laya.stage.addChildAt(model,0);
		// this.sp.addChild(model);
		model.scale(0.2,0.2);
		let widget = model.addComponent(Widget) as Widget;
		// widget.centerX = widget.centerY = 0;
		loader.clear();
		model.on(Event.MOUSE_DOWN,this,this.onMouseDown);
		model.on(Event.CHANGE,this,this.aboutEvent);
		Laya.stage.on(Event.MOUSE_DOWN,this,this.stageOnMouseDown);
	}
```

Live2D Loader Loading Parser Reference

#### Display Settings

The broad message of the model is in the model data **CanvasWidth** and **CanvasHeight**。



#### Optimization

**The rendering efficiency cannot be ensured because the code is associated with the live2d example used in the data section and there is a logic associated with the acquisition of the WebGL state.**

Optimization component:

`Live2DSubmit` classes have patches that do not support the little game environment WebGL method, and if only the web environment runs, the following logic can be removed

```typescript
public static __init__(gl:WebGLRenderingContext){
        Live2DSubmit._gl =gl;
	    /**web 环境可以自己手动去掉 **/
        var _originBindBuffer = gl.bindBuffer;
        function bindBuffer (target: GLenum, buffer: WebGLBuffer | null):void{
            if(Live2DSubmit.isMark){
                /** 注意使用 _curAB 和 _curEAB 的相关代码也可以省略**/
                if(target == Live2DSubmit._gl.ARRAY_BUFFER){
                    Live2DSubmit._curAB = buffer;
                }else if(target == Live2DSubmit._gl.ELEMENT_ARRAY_BUFFER){
                    Live2DSubmit._curEAB = buffer;
                }
            }
            _originBindBuffer.call(Live2DSubmit._gl,target,buffer);
        }
        gl.bindBuffer = bindBuffer;
    	/** end*/
    }
```



**Note**: If updated `framework `It can be obtained from Live2D official Github and replaced directly `src/framework`. (may be partially incompatible)



#### Using Other IDE Project Types

##### 1. Standard Ts project

Yes, I can. `Adapter` and `framework` Can not delete folder: %s: Invalid operation `Adapter` Ts files under directory `import` Engine-related code adjustments:

For example:

```typescript
import { EventDispatcher } from "laya/events/EventDispatcher";
import { Loader } from "laya/net/Loader";
import { Handler } from "laya/utils/Handler";
```

Amend to read:

```typescript
import  EventDispatcher = Laya.EventDispatcher;
import  Loader = Laya.Loader;
import  Handler= Laya.Handler;
```

##### 2.js project

JS project uses source code`Adapter`and `framework` One step more than the standardts project. Use before modifying the import **tsc** Compiled `Adapter` and `framework` js version. Repeats the changes to the standard ts items.

##### 3. Project as3

As3 can be used in the form of separate reference to JS after compiling the library, using the release process.



#### Publication of relevant:

If the developers use live2D source development directly, it will not be necessary to publish it, except for the JS and AS projects, where the JS library is the only option. The Live2D needs to be released into the js library, and the API of Live2D needs to be used by introducing the js library.

Currently adopted `scripts` Down `publish.js` Scripts are already simple enough to achieve `Adapter` At `framework`Two folders are packaged into a separate library.

However, the ability to generate d.ts is not yet available. So, using the JS library, there is no API hint, and if added, the developers can prepare the libd2D d.ts themselves, depending on the project's needs.

##### Environment preparedness:

Under Project Root Directory

```
npm install
```

##### Release library:

```
npm run publish
```
