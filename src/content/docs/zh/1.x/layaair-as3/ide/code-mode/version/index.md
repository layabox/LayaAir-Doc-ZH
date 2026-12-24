---
title: "版本管理功能介绍"
description: "LayaAir 1.x 文档，介绍版本管理功能介绍。"
slug: "layaair-as3/ide/code-mode/version"
draft: true
---

从1.7.15beta开始，打开发布界面，最后一项是管理**是否启用版本管理**的功能。

![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-publish-c092c6e9.png) 

	启用版本管理之后，将会生成带hash的文件名，并生成一个version.json的文件名映射文件，在项目中可以通过使用ResourceVersion类进行版本控制，使用版本控制之后就会在加载时自动去加载带hash的文件名。

未打包的项目：
![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-old-29a3e868.png) 
打包后的项目：
![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-hashed-53ce4836.png) 



代码中通过ResourceVersion类加载管理资源版本

以下为具体的使用代码示例：

```java
package {
	import laya.net.Loader;
	import laya.net.ResourceVersion;
	import laya.utils.Handler;
	import view.TestView;
	
	public class LayaUISample {
		
		public function LayaUISample() {
			//初始化引擎
			Laya.init(600, 400);
			
			//设置版本控制类型为使用文件名映射的方式
			ResourceVersion.type = ResourceVersion.FILENAME_VERSION;
			//加载版本信息文件
			ResourceVersion.enable("version.json", Handler.create(this, beginLoad));		
		}
		
		private function beginLoad():void
		{
			//加载引擎需要的资源
			Laya.loader.load([{url: "res/atlas/comp.atlas", type: Loader.ATLAS}], Handler.create(this, onLoaded));
		}
		
		private function onLoaded():void {
			//实例UI界面
			var testView:TestView = new TestView();
			Laya.stage.addChild(testView);
		}
	}
}
```

程序运行实际的加载图：
![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-load-d36f1eed.png)
