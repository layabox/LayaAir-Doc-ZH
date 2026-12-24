---
title: "Introduction of version management function"
description: "LayaAir 1.x documentation for Introduction of version management function."
slug: "layaair-as3/ide/code-mode/version"
draft: true
---

Start with 1.7.15 Beta, open the release interface, last one is management.**Whether to enable version management**The function.

![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-publish-c092c6e9.png) 

	When version management is enabled, the file name with the hash will be generated and a version.json file name map file will be generated, which can be controlled in the project using the ResourcesVersion class, and automatically loaded with the hash file name at the time of loading.

Unpackaged items:
![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-old-29a3e868.png) 
After packing:
![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-hashed-53ce4836.png) 



Loads the management resource version through the ResourcesVersion class in the code

The following are examples of specific usage codes:

```java
package {
	import laya.net.Loader;
	import laya.net.ResourceVersion;
	import laya.utils.Handler;
	import view.TestView;
	
	public class LayaUISample {
		
		public function LayaUISample() {
			//Initialize Engine
			Laya.init(600, 400);
			
			//Set version control type as the way to map using file names
			ResourceVersion.type = ResourceVersion.FILENAME_VERSION;
			//Loading version information files
			ResourceVersion.enable("version.json", Handler.create(this, beginLoad));		
		}
		
		private function beginLoad():void
		{
			//Resource requirements for loading engines
			Laya.loader.load([{url: "res/atlas/comp.atlas", type: Loader.ATLAS}], Handler.create(this, onLoaded));
		}
		
		private function onLoaded():void {
			//Example UI interface
			var testView:TestView = new TestView();
			Laya.stage.addChild(testView);
		}
	}
}
```

The actual loading diagram of the program's operation:
![publish](/zh/1.x/layaair-as3/ide-code-mode-version-res-load-d36f1eed.png)
