---
title: "测试App安装"
description: "LayaAir 1.x 文档，介绍测试App安装。"
slug: "layanative/how-to-use-runtime"
---

### 一、下载与安装

打开LayaAirIDE，在“工具”菜单里点击"运行器下载"，会弹出二维码下载地址。

	![图片](/zh/1.x/layanative/how-to-use-runtime-1-76715b7b.png)
	图(1)

	![图片](/zh/1.x/layanative/how-to-use-runtime-2-2cc08341.png)
	图(2)
**Tips：LayaPlayer不是浏览器，输入地址的请输入全路径，即使默认启动的是index.html，也要输入/index.html。**
* http://testgame.layabox.com/index.html      正确  
* http://192.168.0.100:8899/index.html        正确  
* http://testgame.layabox.com/                错误    
* http://testgame.layabox.com                 错误  
* http://192.168.0.100:8899/                  错误  
* http://192.168.0.100:8899                   错误  

**Tips：输入地址后，如果发现屏幕上没有显示任何画面，有可能是因为项目没有正确设置横竖屏，请参考文档：[横竖屏设置](/layanative/screen-orientation/) **

#### 1.Android下载和安装

直接用android手机进行扫码，点击apk进行安装即可。

**Tips：如果使用微信扫码，由于微信的安全设置，扫码后需要复制链接地址到手机浏览器中进行下载。**    

#### 2.iOS下载和安装

　　用微信扫码后，点击“在Safari中打开”，在Safari浏览器中打开后点击 Install按钮，然后点击安装即可，如下图所示：

**步骤1：**

	![图片](/zh/3.4/released/native-previewrunner-2-3.png)<br/>
	图(3)

 

**步骤2：**

	![图片](/zh/3.4/released/native-previewrunner-2-4.png)<br/>
	图(4)

 

**步骤3：**

	 ![图片](/zh/3.4/released/native-previewrunner-2-5.png)<br/>
	图(5)

  **Tips**：

点击安装后，这里没有自动跳转功能，需要手动去系统桌面上看一下，是否存在Layabox的应用正在安装，如果正在安装，就等待安装结束后进行下一步操作。



　　安装成功后，点击运行会弹出"未受信任的企业开发者"，这个时候需要开发者自己进行设置一下。需要点击"设置"-->"通用"-->"设备管理"-->"点击LayaBox Network Technology.."-->"点击信任"，随后再打开LayaBox应用程序便可以使用了，如下图所示：

**步骤4：**

	![图片](/zh/3.4/released/native-previewrunner-2-6.png)<br/>
	图(6)

 

**步骤5：**

	![图片](/zh/3.4/released/native-previewrunner-2-7.png)<br/>
	图(7)

 

**步骤6：**

	![图片](/zh/3.4/released/native-previewrunner-2-8.png)<br/>
	图(8)

 

**步骤7：**

	![图片](/zh/3.4/released/native-previewrunner-2-9.png)<br/>
	图(9)

 

**步骤8：**

	![图片](/zh/3.4/released/native-previewrunner-2-10.png)<br/>
	图(10)

 

#### 3.打开应用

　　打开应用之后，会看见如图11的界面：

	![图片](/zh/1.x/layanative/how-to-use-runtime-11-04d623ed.png)<br/>
	图(11)

　　默认的地址是LayaBox提供的一个性能测试实例，点击“GO”按钮便可以进入性能测试。当然开发者可以输入自己的项目地址进行测试，如下图所示：



	![图片](/zh/1.x/layanative/how-to-use-runtime-12-f7fb7c8e.png)<br/>
	图(12)

 

在项目中可以点击AssistiveTouch，点击后退便可以返回首页。

	![图片](/zh/1.x/layanative/how-to-use-runtime-12-f7fb7c8e.png)<br/>
	图(13)

 

第二次打开app的时候会自动记录上次输入的地址。

	![图片](/zh/1.x/layanative/how-to-use-runtime-14-a18f41a5.png)<br/>
	图(14)

 

#### 4.注意事项

　　文本格式的文件（例如:ini、xml、html、json、js等）都必须是utf8编码格式，因为IOS设备现在尚不支持非utf8格式编码的文件。


#### 5.建议

　　建议开发者学习一下android和ios开发的基本知识，使用过程中可以把移动设备连接到电脑上，随时查看log，log中有很多重要的信息，可以帮助开发者定位问题。比如：非utf8格式编码的文件名字、网络错误、下载错误等等。
