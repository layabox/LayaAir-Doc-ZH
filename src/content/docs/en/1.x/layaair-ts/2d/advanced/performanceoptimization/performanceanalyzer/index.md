---
title: "Performance analyser using Google Browser"
description: "LayaAir 1.x documentation for Performance analyser using Google Browser."
slug: "layaair-ts/2d/advanced/performanceoptimization/performanceanalyzer"
draft: true
---

## 

### **I. PERFORMANCE ANALYSIS (Profiles)**

        Profiles is part of the tool for the developer of chrome, either by selecting the review element on the right page or by pressing F12 on the Google Browser page to open the chrome developers tool. Click the Profiles to switch to the Performance Analyst panel.

 

### Two.**CPU occupancy analysis**

         Select the Collect JavaScript CPU Profile, click on the Start button (and also on the black inner circle on the left), at which time Chrome will start recording the execution of the current web page. Ending this monitoring will require clicking on the Stop button (or the red inner circle on the left). After the monitoring is over, a monitoring outcome will be listed on the left, and this will be open to monitor the outcome.
        The results of the monitoring are presented in the form of a data table. This table records the time the function is executed, the sequence of the function execution and the inclusion of relationships, and the trend of CPU changes.

    ![Photo 1.png](/zh/2.x/layaair-js/2d-advanced-performanceoptimization-performanceanalyzer-1-4307232c.png)<br/>
    (Figure 1)

     ![Photo 1.png](/zh/2.x/layaair-ts/2d-advanced-performanceoptimization-chrome-profiles-2-55283bd6.png)<br/>
    (Figure 2)

    ![Photo 1.png](/zh/2.x/layaair-ts/2d-advanced-performanceoptimization-chrome-profiles-3-15fde6ed.png)<br/>
    (Figure 3)

 

### **III. RAM ANALYSIS**

         Select the Take Heap Snapshot, click on the Take Snapshot button (also click on the black heart circle on the left), which will generate a memory snapshot of the current web page under the Profiles field on the left.
        The resulting memory snapshot file is recorded in the form of a data table, the number of current web objects, the size of the memory held, etc.
        After you have taken the next memory snapshot, you will operate the page and then take the next memory snapshot. Click to select a second memory snapshot, and you will select the change between this second and first snapshot in the Comparison mode.

     ![Photo 1.png](/zh/2.x/layaair-ts/2d-advanced-performanceoptimization-chrome-profiles-4-b9499c7b.png)<br/>
    (Figure 4)

    ![Photo 1.png](/zh/3.0/2d/performanceoptimization-5-6.png)<br/>
    (Figure 5)

    ![Photo 1.png](/zh/3.0/2d/performanceoptimization-5-7.png)<br/>
    (Figure 6)
