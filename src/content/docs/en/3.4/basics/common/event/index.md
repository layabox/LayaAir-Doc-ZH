---
title: "Event management"
description: "Event Event refers to a predefined action by the system that allows the object to be identified and responded to. An event is an object ' s response to an external action. When an event occurs, the corresponding code is implemented. For example, the object is predefined to recognize the event by clicking on an object."
slug: "basics/common/event"
---

<span id="1-认识事件"></span>

## 1. Awareness of events

<span id="11-什么是事件"></span>

### 1.1 What is an event?

Event Event refers to a predefined action by the system that allows the object to be identified and responded to. An event is an object ' s response to an external action. When an event occurs, the corresponding code is implemented. For example, the object is predefined to recognize the event by clicking on an object.

<span id="12-事件的分类"></span>

### 1.2 Classification of events

1. Engine built-in event

2. Custom events

The events we use can be those in-engine or those that are self-defined, using the type of events that we use as a self-defined event.

<span id="2-引擎内置的事件"></span>

## 2. Engine built-in events

Events in the LayaAir 3.0 engine are divided into three main categories.

`Laya.Event` Event type, event interface, which is performed for different event types.
`Laya.EventDispatcher` Events are sent and each passing incident is distributed to a particular handler.
`Laya.Handler` Event processing, the interface to be performed by different processors.

<span id="21-事件类型-layaevent"></span>

<span id="21-event-type-layaevent"></span>


### 2.1 Type of incident `Laya.Event`

`Laya.Event` It's a collection of event types, when it happens.`Laya.Event` Object will be passed on to the event detector as a parameter.[API](/docs/en/3.4/api/Event.html) document.

<img src="/zh/3.0/basics/common-event-2-1.png" alt="2-1" style="zoom:50%;" /> 

(Figure 2-1)

For example... `Laya.Event.CLICK:string = "click"`。`CLICK` Static progress to define event objects `type` Type of compliance value is a click event. This event is a system-distributed event following a mouse click trigger, and a developer can also call the event() method to send the event, how the event is sent will be covered below.

![2-2](/zh/3.0/basics/common-event-2-2.png) 

(Figures 2-2)

Click on any of the three buttons in figure 2-2 to access the corresponding function. Let's see how the code works.`CLICK` ; (the following code is from "2D getting started example"):

```typescript
onEnable(): void {

        console.log("IndexRT onEnable")
        //Listen ui button to click on event
        this.uiBtn.on(Laya.Event.CLICK, this, () => {
            //Open the example of the UI scene after clicking
            console.log("uiBtn");
            Laya.Scene.open("scenes/UiMain.ls");
        });

        //Listen to Physics Button Click Event
        this.phyBtn.on(Laya.Event.CLICK, this, () => {
            //Open the example of a physics game after clicking
            console.log("phyBtn");
            Laya.Scene.open("scenes/PhysicsGameMain.ls");
        });

        //Listen to 3D mixed button click on event
        this.d3Btn.on(Laya.Event.CLICK, this, () => {
            //Open an example of a 3D hybrid scenario after clicking
            console.log("d3Btn");
            Laya.Scene.open("scenes/D3Main.ls");
        });        
}
```



<span id="22-事件派发-layaeventdispatcher"></span>

<span id="22-event-dispatch-layaeventdispatcher"></span>


### 2.2 Incidents dispatched `Laya.EventDispatcher` 

The incident distribution pattern `Laya.EventDispatcher` is an extension of the interception pattern, driven by an event, and whenever an event occurs, it is distributed by the event distributor `Laya.EventDispatcher` to a specific event handler `Laya.Handler`. `Laya.EventDispatcher` indicates the sender of the event, the transmission and distribution of the event capture.

`Laya.EventDispatcher` Event distributor is a base class for scheduling events, such as Node, which is the basis for node.`Laya.EventDispatcher` Classes, if you inherit them, you can send them as an event sender to its listener. So, for example, Button in the example code above is the inheritance.`Laya.EventDispatcher` It's working.`.on` The way to intercept the CLICK's incident.

`Laya.EventDispatcher` Have the following functions:

<span id="221-事件派发-event"></span>

<span id="221-event-dispatch-event"></span>


#### 2.2.1 Incidents dispatched `event`

```typescript
	/**
     * Sending incident.
     * @param type event type.
     * @paramdata (optional) returns data. <b> Note: </b> If you need to transmit multiple parameters p1, p2, p3,... you can use array structures such as: [p1, p2, p3,...]; if you need to return a single parameter p, and p is a array, you need to use a structure such as [p], and other individual parameters p, you can pass them directly to argument p.
     * @return Whether this event type has a listener or, if there is a listener, a true value, otherwise it is a false.
     */
    event(type: string, data: any = null)
```

For distribution events, for example, we can send a `CLICK` event in the code:

```typescript
//Listen ui button to click on event
this.uiBtn.on(Laya.Event.CLICK, this, () => {
	//Open the example of the UI scene after clicking
	console.log("uiBtn");
	Laya.Scene.open("scenes/UiMain.ls");
});

//uiBtn sent itself a click event and, because of the bug on it, immediately started opening the uiMain scene.
this.uiBtn.event(Laya.Event.CLICK);
```

<span id="222-持续事件侦听-on"></span>

<span id="222-continuous-event-listening-on"></span>


#### 2.2.2 Continuous incident interception `on`

```typescript
	/**
     * Use EventDispatcher objects to register the object of the specified type of event detector to enable the bug to receive notification of the event.
     * @param type event type.
     * The execution area for the @paramcaller event listening function.
     * @paramlister event listening function.
     * The echo parameters of the @param angs (optional) event listening function.
     * @return this EventDispatcher object.
     */
    on(type: string, caller: any, listener: Function, args: any[] = null)
```

When you hear an event, the field is called. `caller` The method of return `listener`。

In the example of 2.2.1 above `this.uiBtn.on`, continuous interception was used.

<span id="223-单次事件侦听-once"></span>

<span id="223-single-event-listening-once"></span>


#### 2.2.3 Single incident interception `once`

```typescript
	/**
     * Use EventDispatcher objects to register the object of the specified type of event detector to enable the bug to receive notification of the event, which is automatically removed after one response.
     * @param type event type.
     * The execution area for the @paramcaller event listening function.
     * @paramlister event listening function.
     * The echo parameters of the @param angs (optional) event listening function.
     * @return this EventDispatcher object.
     */
    once(type: string, caller: any, listener: Function, args: any[] = null)
```

An event detector that is used to register an event transmitter of the type specified to the event distributor to receive an event notification, which is automatically removed once the event detector has responded. For example, the button in the above example 2.2.1 can also be replaced with a single event intercept:

```typescript
//Listen to a ui button click event
this.uiBtn.once(Laya.Event.CLICK, this, () => {
	//Open the example of the UI scene after clicking
	console.log("uiBtn");
	Laya.Scene.open("scenes/UiMain.ls");
});
```

<span id="224-删除指定的侦听-off"></span>

<span id="224-delete-the-specified-listener-off"></span>


#### 2.2.4 Delete specified interception `off`

```typescript
	/**
     * Remove the listening device from the EventDispatcher object.
     * @param type event type.
     * The execution area for the @paramcaller event listening function.
     * @paramlister event listening function.
     * @return this EventDispatcher object.
     */
    off(type: string, caller: any, listener?: Function, args?: any[]): EventDispatcher
```

To remove the listening device from the object of the event distributer:

```typescript
onDestroy(): void {
	//Remove ui button bug
	this.uiBtn.off(Laya.Event.CLICK, this);     
}
```

When this scenario is removed from destruction, it is advisable to delete the button from the event interception and to ensure that all references are released.

<span id="225-删除指定事件类型的所有侦听-offall"></span>

<span id="225-delete-all-listeners-of-the-specified-event-type-offall"></span>


#### 2.2.5 Delete all interceptions of the specified event type `offAll`

```typescript
	/**
     * Removes all listeners of the specified event type from the EventDispatcher object.
     * @param type (optional) event type removes all types of listening devices from this object if the value is null.
     * @return this EventDispatcher object.
     */
    offAll(type: string = null)
```

To remove all bugs of the specified event type from the event distribution object. For example, the uiBtn button registers multiple events for listening, which can be deleted at one time by `offAll`:

```typescript
onDestroy(): void {
	//Remove ui button bug
	this.uiBtn.offAll(Laya.Event.CLICK);    
}
```

<span id="226-删除指定作用域的所有侦听-offallcaller"></span>

<span id="226-delete-all-listeners-in-the-specified-scope-offallcaller"></span>


#### 2.2.6 Delete all listenings from the specified fields `offAllCaller`

```typescript
	/**
     * Remove all caller events as target interception
     * @paramcallercaller object
     */
    offAllCaller(caller: any)
```

To remove all listeners from the object of the event distributer that specify the field. For example, the uiBtn button registers multiple events for listening, which can be deleted at one time by `offAllCaller`:

```typescript
onDestroy(): void {
	//Remove the interrogatories of thisis fields
	this.uiBtn.offAllCaller(this);
}
```

<span id="227-检查是否已注册侦听-haslistener"></span>

<span id="227-check-whether-the-listener-haslistener-has-been-registered"></span>


#### 2.2.7 Check whether the interception has been registered `hasListener`

The object of the event dispenser is used to determine whether a bug has been registered for a particular type of event.

```typescript
    /**
     * Inspection EventDispatcher Whether the object is registered with any listener for a particular event type.
     * @param type event type.
     * @return if the specified type of bug is registered, the value is true; otherwise, the value is False.
     */
    hasListener(type: string)
```

 For example:

```typescript
if( this.uiBtn.hasListener( Laya.Event.CLICK ) )
	console.log("uiBtn有点击事件侦听");
```



<span id="23-事件处理-layahandler"></span>

<span id="23-event-handling-layahandler"></span>


### 2.3 Incident management `Laya.Handler`

When you hear the incident, the processor is used to deal with it.

- Processors include:

  1, `caller: Object | null;` Implementation area

  2 `method: Function | null` Means of implementation

  3, `args: any[] | null` parameters

  4,`once = false` indicates whether to do it only once. If it is true, recover() will be recovered and reused by default.

- The processors include:

  1, `create()` Create Handler from the object pool

`Laya.Handler` Event processor, which is recommended to be created using the `Laya.Handler.create()` method to reduce object creation consumption. When the created `Handler` object is no longer in use, it can be recycled to the object pool using `Laya.Handler.recover()`, and if it is recovered, it will not cause unexpected errors. It should be noted that because the mouse event is also in use, incorrect recovery and call may affect the execution of the event.

```typescript
onAwake(): void {
	console.log("Game Start");
	this.Tab.selectHandler = Laya.Handler.create(this,(index:number)=>{
		console.log(index);
	})
}
```

`Tab` listens to a user for a label and creates a processor from the object pool.

2`clear(): Handler` Clear object reference

```typescript
this.Tab.selectHandler.clear();  
```

3,`recover(): void` clean and recover to Handler object pool

```typescript
this.Tab.selectHandler.recover();
```

4, `run(): any` Executing processor

```typescript
this.Tab.selectHandler.run(); //You can call run(s) yourself
```

5, `runWith(data: any): any` Execute processors and carry additional data

```typescript
this.Tab.selectHandler.runWith(1); //You can call RunWith() yourself and enter parameter 1
```

6,`setTo(caller: any, method: Function | null, args: any[] | null, once = false): Handler ` sets the specified property value for this object.

```typescript
onAwake(): void {
	console.log("Game Start");
	this.Tab.selectHandler = Laya.Handler.create(this,(index:number)=>{
		// console.log(index);
	})
	this.Tab.selectHandler.setTo(this,(index:number)=>{
		console.log(index);
	},[],false);
}
```

You can change the specified profile yourself.



<span id="3-自定义的事件"></span>

<span id="3-customized-events"></span>


## 3. Custom events

In most cases, a developer uses an engine-based event, sometimes also using a custom event. The following is an example of a self-defined event.

In LayaAir IDE, create a new 2D empty item, create a new custom component script under Scene2D and add the following code:

```typescript
onAwake(): void {
	//Listen to the custom event "Click."
	this.owner.on("Click",this,()=>{
		console.log("侦听到自定义的“Click”事件");
	})
}

//Execute after the mouse click and send the Click event.
onMouseClick(evt: Laya.Event): void {
	//Custom Events
	this.owner.event("Click");
}
```

This.owner is Scene2D in the example, and when the mouse clicks on the scene, it sends a custom event "Click" and this "Click" is a custom event. When you hear "Click", you print a log "Click Event" of the custom.



