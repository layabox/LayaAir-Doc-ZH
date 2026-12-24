---
title: "LayaAir 2.x - vivo engine plugin use description"
description: "LayaAir 2.x tutorial on LayaAir 2.x - vivo engine plugin use description."
slug: "minigame/vivo/plug-in"
---

*IDEversion：2.7.0beta Date：2020-05-21*

### 1, what's LayaAir 2.x - vivo engine plugin

Vivo small game platform, which supports public engine pools in the form of plugins and public pools.

If, for example, A, B, C, D, E, F six games, all using the LayaAir engine plugin, if the user plays any of the games, none of the other games will have to re-download the engine library, just download its project JS library code.

The engine plugin mode undoubtedly enhances the user's load experience when playing games, compared to the original model of loading the engine from the local package. Moreover, the size of the engine plugin does not count into the total amount of the local package, which is equivalent to saving a significant reservoir of engine space, allowing the project to play with greater intensity.



### 2, which engine version is supported by the vivo engine plugin

The vivo engine plugin is automatically recognised by the platform. The plugin engine library is separated when LayaAirIDE is released and the developers do not have a sense of the process.

Theoretically, the engine versions that can be released through LayaAirIDE as vivo games can be engine plugin versions (all that support vivo adaptations can see engine updates).

This is different from the little game version that we can only use for the official uploading of the LayaAir engine. Making the engine plugins more liberal, even though they have been modified to the official engine version, or the beta version of the engine, can also become the plugin version. But, if the engine is modified, the following problems will arise:

- If the engine is modified and a BUC appears, the engine will no longer be maintained free of charge. It can only be considered a private version of the modification and can only be handled through commercial cooperation.
- Each of the different engine versions will form a plugin version, and if you change the engine version, it means that your engine plugin is only valid for games using the same library, meaning that if you use one version, without influence, it will be largely impossible to enjoy the benefits of the plugin version, or even its disadvantages (and it will be a bad thing). Because the public version of the plugin is hundreds of games products that are in use, and your revision version may be the only one using its own company. Your own product, perhaps, may always be the first to download, rather than being downloaded first, and it will not be able to enjoy the advantage of directly starting a public plugin that has been downloaded.



### 3. Other matters of interest

- The disadvantage is to use all the engines that are separated from the engine of LayaAir, for example, the LayaAir engine, which has six plugins, even if the developers' project is only three, the player will be down six when it first downloads. Of course, if you are not the seed of the plugin, then use the public plugin version that has been downloaded without loading. So, the harm is that if your game product is a player's seed plugin, it will be encountered. So the developers try not to use the beta version as a plug engine.
- Default ticking, starting with the official version of the 2.6.1 engine`Whether to use the compressed version library`That is, the default engine library is the compressed Min package, which reduces the loading speed of the plugin feed, and the vivo is released as the rpk package, which is then recompressed, and the engine pool is about a quarter of the size of the engine Mini package. So, it is suggested that you don't cancel it.`Whether to use the compressed version library`. Once cancelled, it is also judged not to be a public engine that affects the loading experience of the plugin version.
- Do not change the official version of the LayaAir engine, and try not to open the project engine library at will. Because any changes to any of the engine files could result in a conviction as non-public engine plugin, not even a single space.
