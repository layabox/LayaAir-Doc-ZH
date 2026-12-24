---
title: "Use Baidu Map to Display Current Location"
description: "LayaAir 2.x tutorial on Use Baidu Map to Display Current Location."
slug: "layaair-js/2d/beginners/devices/baidumap"
draft: true
---

> This section demonstrates step by step the use of watchPosition () to mark the current location on the Baidu map. The watchPosition method is derived from the Geolocation API.**Read the Geolocation Foundation Document or the Geolocation API Document before you learn this section.**
>

Before we start, we need to introduce the script file of Baidu Map in index. html, which is available free of charge on Baidu Map's official website. The URL used in the demonstration is[http://api.map.baidu.com/api?v=2.0&ak=LIhOlvWfdiPYMCsK5wsqlFQD8wW4Bfy6](http://api.map.baidu.com/api?v=2.0&ak=LIhOlvWfdiPYMCsK5wsqlFQD8wW4Bfy6)

## **First, introduce the member variables:**


```java

// API of 100-degree maps
var map;                              // Map Reference
var marker;                           // Earth Icon Note
var BMap = Laya.Browser.window.BMap;       // 100-degree map namespace
var convertor = new BMap.Convertor(); // Coordinate conversion interface
 
var mapDiv; // Div container with 100 degrees of map
```


### Second, the constructor follows:


```java

Laya.init(1, 1);

// Use high accuracy position
Laya.Geolocation.enableHighAccuracy = true;
Laya.Geolocation.watchPosition(Laya.Handler.create(this, updatePosition), Laya.Handler.create(this, onError));

// Bind Fields
convertToBaiduCoord = convertToBaiduCoord.bind(this);
```


Since the LayaAir display element is not required in this example, the stage size is set to 1. The initialization of Baidu map interface is put in init (). Then it monitors the location of the device. Finally, it should be noted that the function convertToBaiduCoord () converts the obtained coordinates to Baidu map coordinates. Since it is a parameter of convertor. translate (), the trigger scope will be changed, so the scope of the function is bound here.

##### 2.1 init function:


```java

function init() {
    mapDiv = Laya.Browser.createElement("div");
    Laya.Browser.document.body.appendChild(mapDiv);

    // Fit to window size
    refit();
    Laya.stage.on(Laya.Event.RESIZE, this, refit);

    // Initialization of maps
    map = new BMap.Map(mapDiv);

    // Disable partial interaction
    //map.disableDragging();
    map.disableKeyboard();
    map.disableScrollWheelZoom();
    map.disableDoubleClickZoom();
    map.disablePinchToZoom();
    // Initial location Beijing, scaling factor 15
    map.centerAndZoom(new BMap.Point(116.32715863448607, 39.990912172420714), 15);

    // Create Tags
    marker = new BMap.Marker(new BMap.Point(0, 0));
    map.addOverlay(marker);
}
```


Init () function initializes Baidu map. Turn off most of the interaction, leaving only the drag map. The map was originally located in Beijing with a zoom factor of 15. And a map annotation was added.

##### 2.2 refit function:


```java

function  refit() {
    mapDiv.style.width  =  Laya.Browser.width  /  Laya.Browser.pixelRatio  +  "px";
    mapDiv.style.height  =  Laya.Browser.height  /  Laya.Browser.pixelRatio  +  "px";
}
```


Refit () fills the whole window with Baidu Map. Because of listening to resize events, the window will be refilled when resize.

##### 2.3 updateposition function:


```java

// Update Device Location
function  updatePosition(p) {
    // Convert to 100 degrees map coordinates
    var  point  =  new  BMap.Point(p.longitude,  p.latitude);
    // The transposition of the original coordinates to 100 degrees coordinates, and the browsers of some of the devices may have access to Google coordinates, the third parameter being changed to 3 in order to be correct.
    convertor.translate([point],  1,  5,  convertToBaiduCoord);
}
```


UpdatePosition () is the trigger function of Geolocation. watchPosition (). After each change of position is monitored, the original coordinates acquired need to be converted to Baidu coordinates in order to display the correct position on Baidu map.

Note that some device browsers may get Google coordinates, when convertor. translate's third parameter is not 5, but 3.

##### 2.4 ConvertToBaiduCoord function:


```java

// Convert original coordinates to 100 degrees
function  convertToBaiduCoord(data) {
    if  (data.status  ==  0) {
        var  position  =  data.points[0];
        // Set the position of the label
        marker.setPosition(position);

        map.panTo(position);
    }
}
```


After the conversion is completed, the position of the tag is set, and the view angle is shifted to the tag-centered view.

##### 2.5 onError function:


```java

function  onError(e) {
    var  errType;
    if  (e.code  =  Laya.Geolocation.PERMISSION_DENIED)
        errType  =  "Permission Denied";
    else  if  (e.code  ==  Laya.Geolocation.POSITION_UNAVAILABLE)
        errType  =  "Position Unavailable";
    else  if  (e.code  ==  Laya.Geolocation.TIMEOUT)
        errType  =  "Time Out";
    alert('ERROR('  +  errType  +  '): '  +  e.message);
}
```


After completing the above steps, you can view the effect in the browser on the device. If the position is wrong, try using the coordinates you get as Google coordinates. Note that browser security restrictions may require users to manually allow web pages to use geographic location, or Chrome needs the address of the HTTPS protocol to use geographic location.
