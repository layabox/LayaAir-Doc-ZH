---
title: "Distance joint DistanceJoint"
description: "The distance joint describes the distance between two rigid body anchor points, and ultimately maintains this constrained distance."
slug: "ide/component/physics2d/distancejoint"
---

> Author : Charley

> General compliance (editing joint connections, binding another rigid body, setting anchoor, vibrating frequency, stifling, collision connection) [2D Physical Edition Summary](/ide/physicseditor/physics2d/) Medium joint general function section.

The distance joint describes the distance between two rigid body anchor points, and ultimately maintains this constrained distance.

Depending on the characteristics of the distance joint, the feature of this joint is related to length, which is the length, minimum length, maximum length, as shown in figure 1:

![](/zh/3.0/ide/physicseditor-physics2d-19-1.png)

(Figure 1)

<span id="一长度length"></span>

## I. Length `length`

The default value of length is 0, which does not mean there is no length, but the length between the two joint anchor points of the joint is automatically obtained.

If we set a length manually, the length here is the final length of the two joints after the oscillation stops.

However, when we set the minimum length and maximum length, the setting of the length will be affected by these two properties. Let's continue reading.

<span id="二最小长度minlength与最大长度maxlength"></span>

## II. Minimum length `minLength` and maximum length `maxLength`

The minimum length refers to the minimum distance that can be achieved between two rigid bodies connected by a joint. When two rigid bodies are constrained by a joint, the distance between them will not be less than this minimum length. This prevents the two rigid bodies connected by the joint from getting too close, ensuring that the objects do not penetrate or behave abnormally during movement.

Maximum length refers to the maximum distance that can be achieved between two rigid bodies connected by a joint. When two rigid bodies are joint-constrained, they will never be farther apart than this maximum length. This helps limit the distance between the two objects connected by the joint, ensuring they don't separate too far.

Therefore, these two joints are parameters that affect the distance range from the joint. Even large oscillation amplitudes (low frequencies) will be affected by this range.

For example, in the bells example, if the minimum and maximum length are not set, the shortest elastic distance during the shock is smaller than the length, and the maximum elastic distance is larger than the length. And when the minimum and maximum length are set, the minimum and maximum range of oscillation will be fixed between the two defined ranges. Even if the minimum is consistent with the maximum length, there will be no immediate vibration, as with the bar, the two rigid body bound by the joints will be fixed at the distance of that length.

![](/zh/3.1/ide/physicseditor-physics2d-19-2.webp)

(Moved figure 2)
