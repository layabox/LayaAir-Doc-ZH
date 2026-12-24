---
title: "Playing and Control of Music and Sound Effect"
description: "LayaAir 2.x tutorial on Playing and Control of Music and Sound Effect."
slug: "layaair-ts/2d/beginners/devices/soundmanager"
---

There are currently two mainstream modes of HTML5 audio play, one by the Audio tag and the other by the WebAudio binary.

Audio belongs to the dom element, has a ui interface, plays on the mobile end Audio on the side of the download and is suitable for larger files with sound files, but Audio has a hand gesture limit on the moving end, and the gesture-requirement-for-media-playback properties indicate that a user's hand gesture must be used to play it.

WebAudio is a new sound playform that can be synthesized with multiple sounds, which is played in formats supported by binary file decoding as browsers. And with this interface, it can even be animated by the audio spectrum, allowing the sound to be synthesized.

Music and sound are the basic elements commonly used in games, and the LayaAir engine covers WebAudio and Audio, gives preference to WebAudio on browsers that support WebAudio, uses Audio on browsers that do not support WebAudio, maximizes the support of all browsers to audio formats and makes it easier for developers to play audio directly by calling the lata.media.SoundManager API interface.

## I. The difference between music and audio applications

Music: The background music of the game. PlayManager is played using a playMusic method in the audio management class of the playa.media.SoundManager. Because of the background music, playMusic methods can only play one audio file at a time.

Sound: The playSound method in the audio management class of lata.media.SoundManager allows multiple audio files to be played simultaneously.

## II. Preparation for compatibility of audio

Due to differences in the compatibility of the browsers for audio play questions, we need to prepare for the pre-compatibility before we start applying.

(1) Use the Format Factory audio file conversion tool. Select 44100Hz, 96kbps for conversion.

(2) Audio files are as small as possible, not only in terms of bandwidth limits, but also in terms of the efficiency of browser audio decoding.

## III. Audio volume control

Sound volume control can be set up by setting the setSoundVolume in the audio management class of lata.media.SoundManager.

As shown in the figure above, we can see that by setting the volume parameters, you can effectively control the volume size of the sound file to which the URL corresponds. The initial value is 1. Volume ranges from 0 (silent) to 1 (maximum volume).

## iv. Device silence control

If you want audio to follow the device automatically via the device static key. You need to set useAudioMusic to false.

```javascript
Laya.SoundManager.useAudioMusic = false;
```

## V. Treatment without focus

If it is not a full screen game for a mobile phone, or if it interacts in a browser. It may lead to a loss of focus after a game is cut out, and when it loses focus, the audio will stop playing, which is the result of a browser mechanism that developers have two ways to avoid.

One is to set the autoStapMusic as false in the entry file.

```typescript
……
//Whether to stop background music automatically after losing focus.
Laya.SoundManager.autoStopMusic = false;
……
```

If this is not set, when the focus stops, the developers are required to control themselves when they lose focus and recovery, by listening to the loss of focus and getting focus. (In small game platforms, rules are cut out for each game), the reference code recovered in the browser is as follows:

```typescript
……
//Play _sound
_sound.play(0);

//Losing the stage focus (cut out the game)
Laya.stage.on(Laya.Event.BLUR, this, () => {
    _sound.stop();
});
//Get the stage focus (cutback game) processed
Laya.stage.on(Laya.Event.FOCUS, this, () => {
    _sound.play(0);
});
……
```



## VI. Full examples of music and audio play

The full code address for the example is:[https://layaair.ldc.layabox.com/demo/?2d&Sound&SimpleDemo](https://layaair.ldc.layabox.com/demo/?2d&Sound&SimpleDemo)
