---
title: "Display the Current Location Using Baidu Map"
description: "This url is available free of charge on the official website of the 100-degree map.html, which needs to be introduced in index.html before beginning. The url used in the presentation is the code added to the http://api.map.baidu.com/api?v=2.0&ak=LIhOlvWfdiPYMCsK5wsqlFQD8wW4Bfy6，在 label as follows:"
slug: "basics/common/device/baidumap"
---

> This section shows step by step the current location using watchPosition() on 100-degree maps. API，**For further information, please read Geolocation [Basic Documents](/basics/common/device/geolocation/) or Geolocation [API Document](/docs/en/3.4/api/Geolocation.html).**
>

This url is available free of charge on the official website of the 100-degree map.html. The url used in the presentation is [http://api.map.baidu.com/api?v=2.0&ak=LIhOlvWfdiPYMCsK5wsqlFQD8wW4Bfy6](http://api.map.baidu.com/api?v=2.0&ak=LIhOlvWfdiPYMCsK5wsqlFQD8wW4Bfy6), and the code added to the `<body> </body>` label is as follows:

```html
<script src="https://api.map.baidu.com/api?v=2.0&ak=LIhOlvWfdiPYMCsK5wsqlFQD8wW4Bfy6&s=1&callback=appendCode"></script>
```



<span id="一首先介绍成员变量"></span>

<span id="1-introduce-the-member-variables"></span>


### **I. Introduction of membership variables:**

```typescript
// 100-degree map
private map: any;// Map Reference
private marker: any;// Earth Icon Note
private BMap: any = Laya.Browser.window.BMap;// 100-degree map naming space
private convertor: any;// Coordinate conversion interface
private mapDiv: any;// Div container with 100 degrees of map
```

<span id="二接着是构造函数"></span>

### 2. then the constructor:

```typescript
    constructor() {
        Laya.init(1, 1);

        this.init();

        // Use high accuracy position
        Laya.Geolocation.enableHighAccuracy = true;
        Laya.Geolocation.watchPosition(Laya.Handler.create(this, this.updatePosition), Laya.Handler.create(this, this.onError));

        // Binding convert To BaiduCoord field
        this.convertToBaiduCoord = this.convertToBaiduCoord.bind(this);
    }
}
```

Since this example does not need to use the display elements of LayaAir, the stage size is set to 1. The initialization of the Baidu Map interface is placed in init(). Then, it listens for changes in the device position. Finally, it should be noted that the function convertToBaiduCoord() is to convert the obtained coordinates to Baidu Map coordinates. Since it is used as a parameter of convertor.translate(), the scope will be changed when triggered. Therefore, the scope of this function is bound here.

<span id="21-init函数"></span>

##### 2.1 init function:

```typescript
private  init(): void {
  this.mapDiv = Laya.Browser.createElement("div");
  Laya.Browser.document.body.appendChild(this.mapDiv);

  // Fit to window size
  this.refit();
  Laya.stage.on(Laya.Event.RESIZE, this, this.refit);

  // Initialization of maps
  this.map = new this.BMap.Map(this.mapDiv);

  // Disable partial interaction
  //this.map.disableDragging();
  this.map.disableKeyboard();
  this.map.disableScrollWheelZoom();
  this.map.disableDoubleClickZoom();
  this.map.disablePinchToZoom();
  // Initial location Beijing, scale coefficient 15
  this.map.centerAndZoom(new this.BMap.Point(116.32715863448607, 39.990912172420714), 15);

  // Create Tags
  this.marker = new this.BMap.Marker(new this.BMap.Point(0, 0));
  this.map.addOverlay(this.marker);
}
```

The init() function initializes Baidu Map. Most interaction functions are closed, leaving only the dragging of the map. The initial location of the map is in Beijing, and the zoom factor is 15. And a map marker is added.

<span id="22-refit函数"></span>

##### 2.2 refit function:

```typescript
private  refit(): void {
  this.mapDiv.style.width  =  Laya.Browser.width  / Laya. Browser.pixelRatio  +  "px";
  this.mapDiv.style.height  = Laya. Browser.height  / Laya. Browser.pixelRatio  +  "px";
}
```

The refit() function makes the Baidu Map fill the entire window. Since the resize event is listened to, the window will be refilled when the window is resized.

<span id="23-updateposition函数"></span>

#####    2.3 updatePosition function:

```typescript
// Update Device Location
private  updatePosition(p: Laya.GeolocationInfo): void {
  // Convert to 100 degrees map coordinates
  var  point:any = new this.BMap.Point(p.longitude,  p.latitude);
  // The original coordinates were converted to 100 degrees, and part of the device was likely to be captured by Google coordinates, and the third parameter was changed to 3.
  this.convertor.translate([point],  1,  5,  this.convertToBaiduCoord);
}
```

The updatePosition() is the trigger function of Geolocation.watchPosition(). After each position change is detected, the obtained original coordinates need to be converted to Baidu coordinates to display the correct position on Baidu Map.

Note that for some device browsers, the obtained coordinates may be Google coordinates. At this time, the third parameter of convertor.translate is not 5 but 3.

<span id="24-converttobaiducoord函数"></span>

##### 2.4 convertToBaiduCoord function:

```typescript
// Convert original coordinates to 100 degrees
private  convertToBaiduCoord(data: any): void {
  if  (data.status  ==  0) {
    var  position: any  =  data.points[0];
    // Set the position of the label
    this.marker.setPosition(position);

    this.map.panTo(position);
  }
}
```

After the conversion is completed, set the position of the marker and pan the viewport to the center of the marker.

<span id="25-onerror函数"></span>

##### 2.5 onError function:

```java
private onError(e: any): void {
        var errType: string;
        if (e.code == Laya.Geolocation.PERMISSION_DENIED)
            errType = "Permission Denied";
        else if (e.code == Laya.Geolocation.POSITION_UNAVAILABLE)
            errType = "Position Unavailable";
        else if (e.code == Laya.Geolocation.TIMEOUT)
            errType = "Time Out";
        alert('ERROR(' + errType + '): ' + e.message);
    }
```

After completing the above steps, you can view the effect in the browser on the device. If the position is incorrect, try treating the obtained coordinates as Google coordinates. Note that the security restrictions of the browser itself may require the user to manually allow the web page to use the geographical location, or Chrome requires an https protocol address to be able to use the geographical location.