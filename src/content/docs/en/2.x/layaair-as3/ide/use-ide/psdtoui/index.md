---
title: "Psd2UI"
description: "LayaAir 2.x tutorial on Psd2UI."
slug: "layaair-as3/ide/use-ide/psdtoui"
---

> author: Laya update: 2019.03.27

*[Note] LayaAirIDE 2.0.0 is the official version of this tutorial. If there are any differences, please refer to the latest version of LayaAirIDE.*

Psd2UI in laya's integration tool can convert PSD files made by PS according to certain rules into UI that Laya can use.

![1](/zh/2.x/layaair-as3/ide-use-ide-psdtoui-2-da0488ee.png)

When you open the tool, you will see the following interface, drag in the folder containing psd, and click OK to convert.

![1](/zh/2.x/layaair-as3/ide-use-ide-psdtoui-3-527982ad.png)

As mentioned earlier, PSD can only be converted into the UI used by Laya according to certain rules. The rules are as follows:

1. All unrecognized types are image, which is consistent with IDE editors.

2. Except for box and Label, the others are consistent with the UI naming rules of IDE, prefix or suffix.

3. Controls need to be named according to the prefix and suffix rules. The three states are as follows: normal, over, down.

4. Container_prefix is recognized as Box container. Label uses not only text control, but also lowercase TXT as prefix, or upper case Txt as suffix.



![1](/zh/2.x/layaair-as3/ide-use-ide-psdtoui-1-80bbe1ad.png)   


After transformation, you will see two folders

![1](/zh/2.x/layaair-as3/ide-use-ide-psdtoui-4-4a243dcc.png)

We need to put the contents of the assets folder in the assets folder of the project, the contents of the pages folder in the pages folder of the project, or paste the two folders directly into the Laya folder and choose to merge the two folders.

Then open the editing mode of the project, and you can see that the UI has been made. The effect is as follows:

![1](/zh/2.x/layaair-as3/ide-use-ide-psdtoui-5-c52ba8cb.png)

For more questions, visit ask.layabox.com
