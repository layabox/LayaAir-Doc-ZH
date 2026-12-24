---
title: "Execute the basics of the code when running"
description: "LayaAir 1.x documentation for Execute the basics of the code when running."
slug: "layaair-js/2d/advanced/performanceoptimization/codebasics"
draft: true
---

The LayaAir engine supports the development of the AS3, TypeScript, and JavaScript languages, but whatever the development language is used, the final execution is JavaScript code. All the images are drawn through the engine, and the frequency of the update depends on the FPS specified by the developers, such as the 60FPS frequency, which is 60 times one second of each frame's implementation time at the time of operation, so the frame is higher and the visual feeling is more fluid and 60 frames are full. 

        Since the operational environment is in the browser, performance also depends on the efficiency of the JavaScript interpreter, which may not be achieved at the specified FPS frame speed in the low performance interpreter, this part is not determined by the developers, who can do so by optimizing the speed of the FPS frame as far as possible, either in low end equipment or in low performance browsers. 

        The LayaAir engine is re-mixed in each frame and, in performance optimization, in addition to the CPU consumption associated with the implementation of the logical code in each frame, attention is also required to the number of drawing instructions per frame and the number of texture submissions of the GPU.
