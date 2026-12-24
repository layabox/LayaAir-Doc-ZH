---
title: "Command Line Publishing"
slug: "released/commandline"
---

<span id="一启动编辑器"></span>

## 1. Starting the Editor

After downloading LayaAir-IDE, add Path to the local environment variable, with `D:\Program Files\LayaAirIDE` as an installation path, as shown in figure 1-1,

![1-1](/zh/3.1/ide/layapackage-plug-in-17-1.png)

(Figures 1-1)

Then open the command line window and you can start the IDE in the terminal. The command is:

```
> LayaAirIDE --project=/path/to/project
```

**--project:**  The path of the item to open (full path). For example, in `C:\Users\ASUS\Desktop\LayaProject` There's a LayaAir project. Enter it in the terminal.`LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject` This item can be opened as shown in figure 1-2.

![1-2](/zh/3.1/ide/layapackage-plug-in-17-2.png)

(Figures 1-2)



<span id="二执行脚本"></span>

## 2. Executing Scripts

Commands can also be entered in the terminal and scripts can be executed in the background. The command is:

```
> LayaAirIDE --project=/path/to/project --script=MyScript.buildWeb
```

**--project:** Project path (full path).

**--script:** Specifies the execution of the Script file.

For example, add the `MyScript.ts` Script file to the project and add the following code, and then use the command `LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildWeb` built Web platform, as shown in figure 2-1. The backstage script process automatically exits after the backstage execution.

```typescript
@IEditorEnv.regClass()
class MyScript {
    static async buildWeb() {
        return IEditorEnv.BuildTask.start("web").waitForCompletion();
    }
}
```

![2-1](/zh/3.1/ide/layapackage-plug-in-17-3.png)

(Figure 2-1)

The publishing scripts for each platform are given below,

```typescript
@IEditorEnv.regClass()
class MyScript {
    // build web
    static async buildWeb() {
        return IEditorEnv.BuildTask.start("web").waitForCompletion();
    }

    // build  WeChat Mini Game
    static async buildWxgame() {
        return IEditorEnv.BuildTask.start("wxgame").waitForCompletion();
    }

    // build  Douyin Mini Game
    static async buildBytedancegame() {
        return IEditorEnv.BuildTask.start("bytedancegame").waitForCompletion();
    }

    // build oppo mini game
    static async buildOppogame() {
        return IEditorEnv.BuildTask.start("oppogame").waitForCompletion();
    }

    // build vivo mini game
    static async buildVivogame() {
        return IEditorEnv.BuildTask.start("vivogame").waitForCompletion();
    }

    // Build Mi-Quick Game
    static async buildXmgame() {
        return IEditorEnv.BuildTask.start("xmgame").waitForCompletion();
    }

    // build  Alipay Mini Game
    static async buildAlipaygame() {
        return IEditorEnv.BuildTask.start("alipaygame").waitForCompletion();
    }

    // ♪ Build mine ♪
    static async tbgame() {
        return IEditorEnv.BuildTask.start("tbgame").waitForCompletion();
    }
}
```

The corresponding terminal commands are:

```
// build web
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildWeb
// build  WeChat Mini Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildWxgame
// build  Douyin Mini Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildBytedancegame
// build oppo mini game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildOppogame
// build vivo mini game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildVivogame
// Build Mi-Quick Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildXmgame
// build  Alipay Mini Game
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.buildAlipaygame
// ♪ Build mine ♪
>LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=MyScript.tbgame
```

Script parameters can also be specified for execution. The command is:

```
> LayaAirIDE --project=/path/to/project --script=Script.Speak --script-args="say \"hello world\""
```

**--project:** Project path (full path).

**--script:** Specifies the execution of the Script file.

**--script-args**: Specifies the script parameters to be executed. In the above example, the script parameters pass ("say", "ello world".

For example, create a new script file Script.ts in the project and then add the following code:

```typescript
@IEditorEnv.regClass()
class Script {
    
    static speak(arg1: any, arg2: any) {
        console.log(arg1); 
        console.log(arg2); 
    }
}
```

The terminal is then opened and the command `LayaAirIDE --project=C:\Users\ASUS\Desktop\LayaProject --script=Script.speak --script-args="say \"hello world\""` entered, as shown in figure 2-2, is capable of being produced successfully.

> Note: In the parameters that are passed, the quotes of the outer layer are used to define the boundary of the parameter string. The reverse slash is the transliteration character, which is combined with the inner quotes to indicate here that the double quote is part of the content of the string, not the boundary identification.

![2-2](/zh/3.1/ide/layapackage-plug-in-17-4.png)

(Figures 2-2)



