---
title: "LayaAir 2.3.0beta1 更新日志"
description: "LayaAir 2.3.0beta1 更新日志"
slug: "log/layaair/2-3-0beta1"
draft: true
---

- BUG 无效数据

- 维修和合并

## 公共公共
调整动态以发布新的解决方案和增加动态分包
游戏释放增加了日志级别选项, 方便开发者调试

## 3D 3D

-**修理错误**

源和离视图端时值错误的 BUG 修理。 保护功能是同一个变量

对某些设备进行天闪屏幕修理

修理像素LineSprite3D 方法除去Line () BUG

修复触摸移动浏览器错误的问题

固定分解已固定分解

修理舒里肯粒子平铺

固定固定静态批次和合并到可能崩溃的 BUG 多重呼叫

阴影3D 添加函数 编译 ShaderByDefineNames, 可以通过宏定义名称预先编译

粒子可以通过添加模拟速度属性来调整其排放速度。

添加的系统元件 支持 Texture 格式和系统元件 支持 RenderTexture Formats 检测功能

沙德尔添加了全球u_获得全球阳光光的日光变量

添加质质格式、 种子外观格式、 种子外观外观外观外观外观质质化格式插图 。

添加了 R32G32B32A32浮点纹理格式的纹理格式

添加混合方程以支持三个ADD、Subtratract Appact和REWERSE的列举_小组委员会

添加像素LineSprite 约束框

递增基底 Render 和 MarkAsssusUnStaltic 函数

删除关于静态批处理器. 组合函数必须将静态标记为真实的限制

简化自定义形状进程,并删除与子形状构建器中的向导和材料宏定义相关的参数

添加多光源支持, 现场可以同时添加任何类型的多个光源

-**升级更新说明**
升级后,宏定义从原始编号改为 ShaderDefine 类型,购置宏定义从原始注册Define 函数改为静态 Shader3D.getDefineBy 函数,这更便于使用。您可以参考官方网站上最新的自定义 Shader 案例。

灯光.glsl 中的三个光结构属性被修改为小写

更新的 Shader 预编译器建议使用编译 ShaderByDefineNames 。 宏定义字符比编译的 Shader 遮罩值更稳定, 并且不会因注册命令的调整而更改值 。

新引擎默认会打开多源转换模式。 如果您想要返回到单一源模式, 您可以修改 Config3D.enbaleMultiLight , 使其为假 。

新版本取消了IOS Wechat 平台不能合并 GPU 事件的限制 。

-**3 残疾**

固定 StartFrame 定序框架图片在粒子纹理工作表动画中的导出错误

导出尾端部件三重导导线的排程参数

粒子材料UV动画反方向的固定虫虫

Capsule 物理环形框的衍生方向属性

-**U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U U PLP 插件**

建议版本升级为Unity 2018.4.7, Unity 2018以下版本可能不支持 Unity 插件的新版本。

对于旧版Unity项目,您可以直接进口Unity 208.4.7版本升级和使用新版插件。

导出光光照地图需要将玩家设置的 Lightmap 编码切换到 Unity 的正常模式

## IDE 开发协会

-**新加新**

- 调整活力,以公布新的解决方案,增加活力分包

- 游戏释放增加了日志级别选项, 方便开发者调试

-**优化优化**

- JS语言、统一联合股编辑导出代码,改写为ES6语言

- 优化出版和压缩联署材料参数

-**修理修理**

- 在 UI 编辑器中修正已知的错误
