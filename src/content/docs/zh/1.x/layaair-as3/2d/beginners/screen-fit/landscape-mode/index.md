---
title: "自动锁定游戏到景观屏幕模式"
description: "LayaAir 1.x 文档，介绍自动锁定游戏到景观屏幕模式。"
slug: "layaair-as3/2d/beginners/screen-fit/landscape-mode"
draft: true
---

在谈论自动景观模式之前, 我们需要为屏幕游戏澄清横向显示语句 。

使用智能手机更自然, 更自然地与智能手机互动。
因此,从这个用户的经验来看,我们倾向于说垂直屏幕在理论上最有适应性。然而,应该拒绝肖像模式吗?这是对本次辩论主题的三个主要要点的介绍。

#### 1. 横向屏幕游戏是否需要更多性能消耗?

我们可以怀疑旋转到纵向模式是否会导致资源流失。 由于处理过程在开关时只做一次,所以它完全可以避免。 此外,屏幕的传输量与垂直屏幕状态相比也没有很大差别,因此这个问题可以忽略。

#### #2. 水平屏幕游戏用户转换率将降低?

在首届HTML5游戏的早期阶段,大多数引擎不支持定向屏幕和水平模式。因此游戏游戏应该局限于唯一垂直屏幕模式,这可能导致某些用户丢失。 LayaAir 引擎可以支持两种模式,并且取决于游戏设计或内容再配,开发者不受显示类型的限制。因此,历史上,用户的经验被用于浏览内容的景观。 

#### #3 垂直屏幕游戏的游戏经验比水平屏幕游戏的更好?

不可否认的第一件事是垂直屏幕游戏中有许多伟大的游戏。 但横向屏幕游戏,特别是APP水平屏幕游戏, 也有很多成功的游戏案例。 因此,只要制作团队精良, 无论是横向屏幕游戏还是垂直的屏幕游戏, 都可以制作出一部杰作。 取决于您想要开发的游戏或用户体验最适合您设计的游戏, 将会对选择产生重大影响。 在多数情况下, 肖像显示适合为硬核心游戏员提供随意和肖像。 



## 如何为LayaAir 引擎设置自动水平屏幕

如上所述,LayaAir发动机设置了一个自动水平屏幕,锁定在景观模式下。  

```javascript
package 
{
    import laya.display.Stage;
    import laya.display.Text;
    import laya.webgl.WebGL;
 
    public class SmartScale
    {
        public function SmartScale() 
        {
            // Automatically switch to Canvas when WebGL is not supported
            Laya.init(500, 300, WebGL);
       
           // Let the  stage in the middle of the screen
            Laya.stage.alignH = "center";
 
            //  Keep the original aspect ratio, the stage will cover with the screen
            Laya.stage.scaleMode = "showall";
  
            // Automatic horizontal screen, the horizontal direction of the game is always perpendicular to the browser screen edge
            Laya.stage.screenMode = "horizontal";
             
            // Set the stage background color
            Laya.stage.bgColor = "#232628";
     
            showText();
        }
         
        private function showText():void 
        {
            var text:Text = new Text();
             
            text.text = "游戏水平方向";
            text.color = "gray";
            text.fontSize = 50;
             
            text.x = Laya.stage.width - text.width >> 1;
            text.y = Laya.stage.height - text.height >> 1;
             
            Laya.stage.addChild(text);
        }
    }
}
```



**代码在垂直状态中的功能如下: **

	![blob.png 血压( blob.png)](/zh/2.x/layaair-ts/2d-beginners-screen-fit-landscape-mode-1-fb766357.png)<br/>
	图(1) 横向屏幕模式设置示例

**该代码在屏幕状态下的行动如下: **

	![blob.png 血压( blob.png)](/zh/2.x/layaair-ts/2d-beginners-screen-fit-landscape-mode-2-6409102b.png)<br/>
	图(2) 改变演示最短一侧的影响



自动水平屏幕的处理代码是“Laya.stage.scredemode = 阶段。SCREEN_HORIZONTAL;”样本代码中的评论已经作了描述。 我们可以体验编码过程。
