---
title: "Use Geolocation to Obtain Location Information"
description: "If the device supports Geolocation and the browser support is used, the current location of the device can be obtained using Geolocation. http://caniuse.com/#search=geolocation查看有哪些浏览器版本支持Geolocation。显示Supported表示支持。"
slug: "basics/common/device/geolocation"
---

<span id="地理位置"></span>

## Geographical Location

If the device supports Geolocation and the browser support is used, the current location of the device can be obtained using Geolocation.[http://caniuse.com/#search=geolocation](http://caniuse.com/#search=geolocation) See which Brownser versions support Geolocation. Shows support from Supported.

![1](/zh/3.0/basics/common-device-geolocation-1.png)

Geolocation returns GeolocationInfo, which contains the following information:

- `latitude` — Latitude (degrees).
- `longitude` — Longitude (degrees).
- `altitude` - Altitude (m) relative to sea level. If the equipment does not provide elevation data, the value `altitude` is null.
- `accuracy` - returns the longitude accuracy of the longitude, in metres.
- `altitudeAccuracy` - Return to the accuracy of the altitude, in metres. `altitudeAccuracy` May be `null`.
- `heading` — returns the direction of the device's movement (angle), indicating a distance from the north. 0 degrees means the direction northward, and the direction rotates around the clockwise (which means 90 degrees east and 270 degrees west).`speed` It's 0.`heading` It would be.`NaN`. If equipment cannot be supplied `heading` Information, Value is `null`。
- `speed` - returns the speed of movement (m) per second of the device. `speed` may be `null`.
- `timestamp` - Get the time to get the device in its current position.

The static property values of Geolocation contain the following general settings:

- `enableHighAccuracy` - Boolean values, if set to True and the device can provide a more accurate location, apply to obtain the best possible result. Note that this may lead to longer response times and larger power consumption (e.g., mobile devices are turned on GPS). If set to false, it will receive faster response and less electricity consumption. default value is false.
- `timeout` - represents the maximum time limit (ms) for return to the position. Default value is `1E10`, meaning `getCurrentPosition()` will not return until the position is available.
- `maximumAge` - represents the maximum time limit for the available cache position to return. If set at 0, this means that the device does not use the cache position and always tries to acquire the real-time location. If set at `Infinity`, the device must return the cache location regardless of its lifetime.

<span id="1获取当前定位"></span>

### 1. Obtaining the Current Position

Use static method `Geolocation.getCurrentPosition()` to get the current position, `getCurrentPosition()` only triggers once.

```typescript
    /**
     * Gets the current position of the device.
     * @param onSuccess echo processor with the sole <code> Position </code> parameter.
     * @param onError is optional. The echo processor with the wrong information is one of the wrong codes of Geoocation.PERMISSION_DENIED, Geooculation.POSITION_UNAVAILABLE and Geoocracy.TIMEOUT.
     */
    static getCurrentPosition(onSuccess: (info: GeolocationInfo) => void, onError?: (err: { code: number, message: string }) => void): void;
    /** @deprecated */
    static getCurrentPosition(onSuccess: Handler, onError?: Handler): void;
    static getCurrentPosition(onSuccess: Handler | ((info: GeolocationInfo) => void), onError?: Handler | ((err: { code: number, message: string }) => void)): void {
        PAL.device.getCurrentPosition(
            info => {
                if (onSuccess instanceof Handler)
                    onSuccess.runWith(info);
                else
                    onSuccess(info);
            },
            err => {
                if (onError instanceof Handler)
                    onError.runWith(err);
                else if (onError)
                    onError(err);
            },
            {
                enableHighAccuracy: Geolocation.enableHighAccuracy,
                timeout: Geolocation.timeout,
                maximumAge: Geolocation.maximumAge
            }
        );
    }
```

In LayaAir IDE, add a custom component script to Scene2D and add the following code to obtain the geographical location after a mouse click.

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    constructor() {
        super();
    }

    onMouseClick(evt: Laya.Event): void {
        // Try to get the current position
        Laya.Geolocation.getCurrentPosition(
            Laya.Handler.create(this, this.onSuccess),
            Laya.Handler.create(this, this.onError)
        );
        console.log("click");
    }

    // Trigger after successful position acquisition
    onSuccess(info: Laya.GeolocationInfo): void {
        console.log('经纬度: (' + info.longitude + '°, ' + info.latitude + '°)，精确度：' + info.accuracy + 'm');

        if (info.altitude != null)
            console.log('海拔：' + info.altitude + 'm' + (info.altitudeAccuracy != null ? ('，精确度：' + info.altitudeAccuracy + 'm') : ''));

        if (info.heading != null && !isNaN(info.heading))
            console.log('方向：' + info.heading + "°");

        if (info.speed != null && !isNaN(info.speed))
            console.log('速度：' + info.speed + "m/s");
    }

    // Trigger after position is failed
    onError(err: any): void {
        var errType: String;
        if (err.code == Laya.Geolocation.PERMISSION_DENIED)
            errType = "Permission Denied";
        else if (err.code == Laya.Geolocation.POSITION_UNAVAILABLE)
            errType = "Position Unavailable";
        else if (err.code == Laya.Geolocation.TIMEOUT)
            errType = "Time Out";
        console.log('ERROR(' + errType + '): ' + err.message);
    }
}
```

The above example code demonstrates the use of `getCurrentPosition()` to obtain current location information, print geographic information when successful, print error information when unsuccessful and cause the error.

If the developer clicks the browser preview in the IDE, the above example will print the error information of Permission Denied (no permission). The reason is that when obtaining location information using getCurrentPosition(), the use of navigator.geolocation in Geolocation can only use the https protocol, and the ordinary http protocol cannot be executed. However, the default Google browser opened in the IDE uses the http protocol.

Here is a test that provides a developer that can be tested first [Web publish](/released/web/) and then start with ananywhere command for https. Here, note that the example places the method of acquisition of geographical location in a mouse click event, because Navigator.geolocation only returns geographic information if it responds to a user's gesture. So if it is not possible to put it directly in a global approach like anonStart(), it can be used as a response function to a gesture like anonmouseClick().

> To get location information, an agent needs to be opened.

<span id="2监视位置改变"></span>

### 2. Monitoring Position Changes

In addition to obtaining the current position, you can also monitor the change of position.`Geolocation.watchPosition()` Monitor position change. This function returns a monitor ID value that can be used `Geolocation.clearWatch()` and send the ID value to cancel by `watchPosition()` Registered position monitor.

```typescript
    /**
     * Monitors the current position of the device. The echo processor is executed when the device is changed.
     * @param onSuccess echo processor with the sole <code> Position </code> parameter.
     * @param onError is optional. The echo processor with the wrong information is one of the wrong codes of Geoocation.PERMISSION_DENIED, Geooculation.POSITION_UNAVAILABLE and Geoocracy.TIMEOUT.
     */
    static watchPosition(onSuccess: (info: GeolocationInfo) => void, onError?: (err: { code: number, message: string }) => void): number;
    /** @deprecated */
    static watchPosition(onSuccess: Handler, onError?: Handler): number;
    static watchPosition(onSuccess: Handler | ((info: GeolocationInfo) => void), onError?: Handler | ((err: { code: number, message: string }) => void)): number {
        return PAL.device.watchPosition(
            info => {
                if (onSuccess instanceof Handler)
                    onSuccess.runWith(info);
                else
                    onSuccess(info);
            },
            err => {
                if (onError instanceof Handler)
                    onError.runWith(err);
                else if (onError)
                    onError(err);
            },
            {
                enableHighAccuracy: Geolocation.enableHighAccuracy,
                timeout: Geolocation.timeout,
                maximumAge: Geolocation.maximumAge
            }
        );
    }

    /**
     * Remove the specified processor installed in <code> watchPosition </code>.
     * @param	id
     */
    static clearWatch(id: number): void {
        PAL.device.clearWatchPosition(id);
    }
```

The following example has the same testing method as the example in Section 1 and needs to be tested after publishing.

```typescript
const { regClass, property } = Laya;

@regClass()
export class NewScript extends Laya.Script {

    constructor() {
        super();
    }
    
    onKeyDown(): void {
        // Geolocation.watchPosition function signed
        Laya.Geolocation.watchPosition(
            Laya.Handler.create(this, this.updatePosition),
            Laya.Handler.create(this, this.onError));
        console.log("keydown");
    }
    
    updatePosition(info: Laya.GeolocationInfo): void {
        console.log('经纬度: (' + info.longitude + '°, ' + info.latitude + '°)，精确度：' + info.accuracy + 'm');
    }
    
    onError(err: any): void {
        var errType: String;
        if (err.code == Laya.Geolocation.PERMISSION_DENIED)
            errType = "Permission Denied";
        else if (err.code == Laya.Geolocation.POSITION_UNAVAILABLE)
            errType = "Position Unavailable";
        else if (err.code == Laya.Geolocation.TIMEOUT)
            errType = "Time Out";
        console.log('ERROR(' + errType + '): ' + err.message);
    }
}
```

`watchPosition()` has the same function as `getCurrentPosition()`. For more applications about `watchPosition()`, you can see the document [Using 100-degree maps](/basics/common/device/baidumap/).