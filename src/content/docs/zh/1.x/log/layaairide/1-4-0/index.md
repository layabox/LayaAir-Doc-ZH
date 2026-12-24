---
title: "1 4 0"
description: "LayaAir 1.x 文档，介绍1 4 0。"
slug: "log/layaairide/1-4-0"
draft: true
---

新功能：

Graphics动画

![Animation](/zh/1.x/log/layaairide-ani-43eaf84a.gif)

```
通过新建菜单，可以创建Graphics动画了，轻松制作高性能的动画效果，比如角色动画，UI动画，特效动画
```

脚本扩展
![Script](/zh/1.x/log/layaairide-script1-b8aed228.gif)	

![Script2](/zh/1.x/log/layaairide-script2-0a2e376b.gif)

```
如果觉得组件功能不够用，现在增加了新的扩展方式，创建一个扩展脚本（ide只是增加脚本配置信息，脚本逻辑可以用不同语言书写），
```

```
直接修改组件行为，甚至增加新的属性，比如按钮+扩展脚本=更个性化的按钮 Sprite+Role扩展脚本=Role类
```

```
同时还可以添加多个附加脚本来扩展。扩展脚本和附加脚本的区别：扩展脚本继承自组件本身，附加脚本只修改组件，不继承
```

预设
![perfab](/zh/1.x/log/layaairide-perfab-6b806b3e.gif)

```
如果你修改了某个组件的行为，想作为模板保存下来，拖入别的场景直接用，并且再次修改这个组件，全部使用的地方均能跟着变化
```

```
那么预设就是你想要的，比如创建了一个Sprite组件，拖入动画，设置一些属性，甚至附加Role脚本，然后保存为预设，以后就可以直接拖入场景使用
```

增加更多右键快捷菜单，使用更方便

![menu](/zh/1.x/log/layaairide-menu-0bdf36d8.jpg)

增加3D粒子模式

改进IDE树节点操作体验

Code模式增加文件Icon显示

新增文件模板，用来快速创建类对象

增加App打包管理器
