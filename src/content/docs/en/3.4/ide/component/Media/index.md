---
title: "Multimedia"
description: "The LayaAir engine provides two multimedia components for audio and video play, which are inherited from Component and can be added to any node."
slug: "ide/component/media"
---

The LayaAir engine provides two multimedia games, audio and video, which are inherited from `Component` and can be added to any node.

Multimedia Component is the original multimedia node (SoundNode, VideoNode) version of the component-based version. The advantage of the component-based version is that it is not necessary to create anyde extra in the scene, but simply to add a component to an existing node, which is more in line with the development philosophy of the component-based.

> In addition to using multimedia copont, LayaAir And it's in favour of adoption. `SoundManager` Wait. API Control audio play directly in the code, see [Code Control Audio.](/basics/common/device/media/) and [Code Control Video.](/basics/common/device/video/)。

| component | illustrate |
| --- | --- |
| [Audio Play SoundPlayer](/ide/component/media/soundplayer/) | To play background music or sound, support the setting of loops, autoplays, etc., through `SoundManager` |
| [Video playcomponent VideoPlayer](/ide/component/media/videoplayer/) | To play video, support the player and the codec mode, the decoder mode can render the video to the texture participation engine. |
