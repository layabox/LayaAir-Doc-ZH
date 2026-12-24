---
title: "New Character"
description: "LayaAir 1.x documentation for New Character."
slug: "log/layanative/0-9-5"
draft: true
---

iOS supporti386,x86_64 architecture, iOS can run the project in a simulator environment

2. Adding fault reporting mechanisms, parsing index.html, and alerting errors if unsupported labels are found

3. Add error reporting mechanisms, playSound in the accelerator, and if mp3 is in mp3 format, the error message will be prompted

4. When packing, the font file may be embedded, and detailed for reference officers ' web document, " Android embedded in fonts " in LayNative

5. Add a new webview function to control the size and location of the webview.

6. The debug and release models are added.

7. Adding all interfaces to be shown as semi-transparent functions to facilitate the search for efficiency and memory issues that have not been removed from the interface

	Call Conch.config.setTransparentMode() for settings

	For more information, please refer to the online documentation of the officer, "Measuring Management " in LayaNative

8-DrawRect, drawCircle, drawPolly, etc. in graphics, with colours supporting direct input into 16-points

9. Additional memory clean-up time for graphics without uploading through script configuration

	Call Conch.config.setImageReleaseSpaceTime() for settings

	For more information, please refer to the online documentation of the officer, "Measuring Management " in LayaNative

### Fix Bug

1. Change sound and file name different path to local bug resulting in error

2. The sound-to-Wav format limitation was modified to be open to 22050 sampling rate, 16bit, monochannel

3. Align background music mp3 and set one play under ios, but twice bug

4- Solves a series of problems caused by the system's own clean-up tool on vivos and opo phones, which would remove all caches.

5. Resolved bugs with inconsistent effect after the flip and rotation of the Sprite setup and the LayaAir web version

6. Changes in the graphics mapping vectors, and results in bugs in scaling

Seven. Solves bugs that the session cannot save.

8-- the default shut down AssistantTouch.
