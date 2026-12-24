---
title: "创建自定义脚本"
description: "LayaAir 2.x 开发教程，介绍创建自定义脚本。"
slug: "layaair-js/3d/script3d/customscript"
draft: true
---

##### *version :2.1.0beta   Update:2019-6-26*

在这里讲解下如何在LayaAirIDE2.0中创建自定义脚本。

右键文件夹 => 创建模板文件 => 新建叫TestScript文件。

![](/zh/2.x/layaair-js/3d-script3d-customscript-1-f2753f4a.png)<br>(图1)

然后输入我们的脚本文件名。这里我们输入的 TestScript。

然后我们来看下生成的脚本文件。

![](/zh/2.x/layaair-js/3d-script3d-customscript-2-74c4237c.png)<br>(图2)

这是2.0 IDE中自带的默认脚本文件格式。

**注意**：该模板默认继承的2D Script。需要自己手动修改。如果继承的2D的`Script`类，在使用时是不会报错的。但是会缺少3D脚本中的部分属性，还有可能会出现未知错误，所以一定要注意是基础 **Script3D** 类。



修改后：

![](/zh/2.x/layaair-js/3d-script3d-customscript-3-331c6f95.png)<br>(图3)
