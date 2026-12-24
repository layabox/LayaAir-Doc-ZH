---
title: "Using WebXR"
description: "LayaAir 2.x tutorial on Using WebXR."
slug: "layaair-ts/3d/advance/webxr"
---

> Update: 2021-12-20

### I. Introduction to WebXR

WebXR is a set of standards that support the use of 3D scenes to present virtual worlds (virtual reality, also known as VRs) or to add graphic images to the real world (enhanced reality, also known as AR). The WebXR device API has achieved the core of the WebXR functionality set, manages the selection of output devices, presents 3D scenes to the selected device at the appropriate frame speed, and manages the motion vector created with the input controller.

From the engine level, the scene is presented from the perspective of each user by calculating the lens applied to the scene, so that the scene is presented in 3D, taking into account the regular distance between the eyes, and then rewrite the scene twice, once for each eye. The images generated (the scene is presented twice on a frame, half for each eye) are shown to the user. As shown in figure 1.

![](/zh/3.0/3d/webxr-1.png)  

(Figure 1)

### II. Status and prospects of WebXR

Whether the VR device, which is a virtual world-impregnated experience, or the AR device, which is enhanced in the real world, is starting to move into people's lives, and the number of devices purchased is increasing. As with the early state of smartphones, as the equipment becomes lighter and the wearing experience becomes more friendly, it is believed that it will become more widespread.

Of course, we also need to recognize that the current XR device, if the penetration is to reach the size of a smart phone, has a number of hard targets to achieve. For example, to achieve the visual experience of the real world, the visual angle of the VR device must be taken into account. The horizontal angle of a person's one-eye without a shield is about 150 degrees, and the vertical angle is about 120 degrees. If we want to reach the retina level at close proximity to this FOV, we need to look at the high-level. That single eye would take 8 K, with 16 K in visual size. This is definitely not a short-term solution for the transfer bandwidth and hardware performance at the end of the web. Even using millisecond-size eye tracking techniques, it would require a physical resolution of 4K and 8K with one eye. Given the speed at which 5Gs are spread and hardware performance is enhanced, products are carried and worn. It will take at least a few years to reach the basic threshold of the national level.

Despite the current and recent inability to reach the level of universal application, VR hardware configuration, wearing experiences, platform content quality, and so on, has become markedly better, so users are growing. Adding to the wave after wave of the 2021 dollar cosmos concept, capital markets have a better future for this immersion experience.

The LayaAir engine started supporting the WebXR standard in version 2.13 and can be operated either directly in the browser of the mainstream VR device or in the Chrome on mobile that supports the WebXR standard.

### III. Using WebXR in LayaAir

#### 3.1 Displaying WebXR on a Phone

##### 3.1.1 Mobile Browsers with WebXR Support

When you run a cell phone, the VR box that holds the cell phone will be able to satisfy the VR display. As shown in figure 2.

![](/zh/2.x/layaair-ts/webxr-2-b2b4d13e.gif) 

(Moved figure 2)

Because the browsers on the phone are not friendly with WebXR now, the currently known WebXR browser environment is only available in Chrome 79 for Android and Samsung Internet 11.2. There is also a need to go over the wall to the services needed to run WebXR. There is no fully-fledged set-up for interactive operations. Therefore, VRs on the phone, apart from watching films, are not suitable for the current application of our usual mobile phone for interactive experiences. We do not recommend VR development based on mobile phones, unless there is no need for demonstration, such as a 3D gallery.

##### 3.1.2 Set Up WebXR

The hardware equipment used in the preparation of this document is the OPPO iQOO type and the browser environment is Chrome 96.

You also need to download the Google Play application store by flipping the wall (VPN in Hong Kong, China). You can search for Google Play Services for AR and Google VR services in the application shop.

> The operating environment does not have to be identical to the present one, so that the Google Play application store and the latest version of the Chrome for Android can be installed.

The above preparation is completed before a link based on the webXR standard can be displayed properly.

##### 3.1.3 Develop a WebXR Project in LayaAir

With respect to the webXR display, the WebXR of the Network already has all the examples that describe the main processes, and you can go to the Web example to see the full sample source.

First, the loading of the scene, the control of the camera, the addition of scripts, UI, etc., is no different from the preparation of the normal 3D game (so this part is not introduced).

Before starting the VR mode,

Typically, developers need to judge whether the current environment supports the VR mode of webXR, and decide whether to activate the VR mode or activate the UI button that activates the VR mode.

The API supporting VR is:`WebXRExperienceHelper.supportXR("immersive-vr")` 

```typescript
//There are three modes that determine whether the browser supports VR mode.
this.changeActionButton.visible = await WebXRExperienceHelper.supportXR("immersive-vr");
```

The parameters are the parameters of the VR mode. If the AR mode is the parameters are the same as those of the VR mode. This document only describes the VR mode.

If a VR environment is detected, you can enter VR mode directly, or activate the UI button into VR mode, and enter VR mode by listening to the button click.

```typescript
/** 初始化XR */
async initXR(){
  //Create a webXR camera
  let caInfo : WebXRCameraInfo = new WebXRCameraInfo();
  //Set Remote
  caInfo.depthFar = this.camera.farPlane;
  //Set near-cut
  caInfo.depthNear = this.camera.nearPlane;
  //Apply for XR interaction to enter VR information
  let webXRSessionManager = await WebXRExperienceHelper.enterXRAsync("imersive-vr","local",caInfo);
  //Setup WebXR cameras
  WebXRExperienceHelper.setWebXRCamera(this.camera, webXRSessionManager);
}
```

By the code above, you can complete the VR display.

#### 3.2 Display and Interaction on Oculus

##### 3.2.1 Code

Whether mobile browsers or Oculus VR devices are based on WebXR standards, the developers have the same code process wherever displayed.

It is just that VR head displays like Oculus are not just natural webXR environments (no additional XR services are required) as opposed to mobile browsers, but are also very friendly in terms of interactive operations, which are also the VR development and experience environments that we recommend.

So, in this subsection, we will not introduce the VRs, just the interactive parts.

```typescript
/** 初始化XR */
async initXR(){
  //Create a webXR camera
  let caInfo : WebXRCameraInfo = new WebXRCameraInfo();
  //Set Remote
  caInfo.depthFar = this.camera.farPlane;
  //Set near-cut
  caInfo.depthNear = this.camera.nearPlane;
  //Apply for XR interaction to enter VR information
  let webXRSessionManager = await WebXRExperienceHelper.enterXRAsync("imersive-vr","local",caInfo);
  //Setup WebXR cameras
  let webXRCameraManager = WebXRExperienceHelper.setWebXRCamera(this.camera, webXRSessionManager);
  
  //Attention, this is starting to interact with VR's access handle input.
  let webXRInput = WebXEExperienceHelper.setWebXRInput(webXRSessionManager, webXRCameraManager); 
  this.bindMeshRender(webXRInput);
}

bindMeshRender(webXRInput:WebXRInputManager){
		let rightControl = Laya.loader.getRes("res/OculusController/controller.gltf") as Sprite3D;
		let leftControl = Laya.loader.getRes("res/OculusController/controller-left.gltf") as Sprite3D;
		let pixelright = new PixelLineSprite3D(20,"right");
		let pixelleft = new PixelLineSprite3D(20,"left");
		this.scene.addChild(rightControl);
		this.scene.addChild(leftControl);
		this.scene.addChild(pixelright);
		this.scene.addChild(pixelleft);

		webXRInput.bindMeshNode(leftControl,WebXRInput.HANDNESS_LEFT);
		webXRInput.bindMeshNode(rightControl,WebXRInput.HANDNESS_RIGHT);
		webXRInput.bindRayNode(pixelleft,WebXRInput.HANDNESS_LEFT);
		webXRInput.bindRayNode(pixelright,WebXRInput.HANDNESS_RIGHT);

		//Get xrInput's Frame Cycle Program
		webXRInput.getController(WebXRInput.HANDNESS_RIGHT).on(WebXRInput.EVENT_FRAMEUPDATA_WEBXRINPUT,this,this.getRightInput);
		webXRInput.getController(WebXRInput.HANDNESS_LEFT).on(WebXRInput.EVENT_FRAMEUPDATA_WEBXRINPUT,this,this.getLeftInput);
		/**
		 * 0 triggers
		 * 1 Side trigger
		 * Three, rocker down.
		 * 4 X, A
		 * 5 Y, B
		 */
		// Left controller listens.
		let leftXRInput = webXRInput.getController(WebXRInput.HANDNESS_LEFT);
		// Left controller button event bugging
		leftXRInput.addButtonEvent(0,ButtonGamepad.EVENT_TOUCH_OUT,this,this.LeftbuttonEvent0);
		// Watch the different triggers of the same button.
		leftXRInput.addButtonEvent(1,ButtonGamepad.EVENT_TOUCH_STAY,this,this.LeftbuttonEvent1);
		leftXRInput.addButtonEvent(1,ButtonGamepad.EVENT_TOUCH_OUT,this,this.LeftbuttonEvent1_1);
		leftXRInput.addButtonEvent(3,ButtonGamepad.EVENT_TOUCH_OUT,this,this.LeftbuttonEvent3);
		leftXRInput.addButtonEvent(4,ButtonGamepad.EVENT_TOUCH_ENTER,this,this.LeftbuttonEvent4);
		leftXRInput.addButtonEvent(5,ButtonGamepad.EVENT_TOUCH_OUT,this,this.LeftbuttonEvent5);
		// The left-hand controller's rock rod bugging.
		leftXRInput.addAxisEvent(1,AxiGamepad.EVENT_OUTPUT,this,this.LeftAxisEvent);

		// Right controller listening.
		let rightXRInput = webXRInput.getController(WebXRInput.HANDNESS_RIGHT);
		// Right controller button event bugging
		rightXRInput.addButtonEvent(0,ButtonGamepad.EVENT_PRESS_ENTER,this,this.RightbuttonEvent0);
		rightXRInput.addButtonEvent(0,ButtonGamepad.EVENT_PRESS_VALUE, this, this.rightTriggerOn);
		// Watch the different triggers of the same button.
		rightXRInput.addButtonEvent(1,ButtonGamepad.EVENT_PRESS_STAY,this,this.RightbuttonEvent1);
		rightXRInput.addButtonEvent(1,ButtonGamepad.EVENT_PRESS_OUT,this,this.RightbuttonEvent1_1);
		rightXRInput.addButtonEvent(3,ButtonGamepad.EVENT_PRESS_OUT,this,this.RightbuttonEvent3);
		rightXRInput.addButtonEvent(4,ButtonGamepad.EVENT_PRESS_ENTER,this,this.RightbuttonEvent4);
		rightXRInput.addButtonEvent(5,ButtonGamepad.EVENT_PRESS_OUT,this,this.RightbuttonEvent5);
		// The right controller's rock pole case is bugged.
		rightXRInput.addAxisEvent(1,AxiGamepad.EVENT_OUTPUT,this,this.RightAxisEvent);
	}

/** 省略的代码请前往官网示例查看 **/
```

> , not all of the codes. For all of the codes on oculus displaying and interacting, go to the officials' net example.

##### 3.2.2 Demo test tips

Once the code has been compiled, the test address is entered into the browser that is attached to the oculus Quest and the test effect is run.

> Synchronising folder
>
> The default state in the example is normal mode, and you need to click a button to switch to WebXR mode, where you can see the VR example and interact with it via the controller.

After setting the game area of the VR device, open the VR device browser and jump to the address of the WebXRController example, waiting for the example to be loaded and run, the default state in the example is normal, and the same will require clicking on the button to switch to WebXR mode, where the VR example can be viewed and interacted through the controller.

**Example control interactive description:**

- Ray detection and pick-up of objects

Visible in VR scenes are left and right controllers and rays, which can detect and pick objects by ray, which are directed at the end of the ray or at the direction of the ray towards the object to be picked up, and**Ongoing**Press the side trigger of the control to lock the object.

- Reconciling distance from collecting objects

When you pick up an object, you can adjust the distance to the object by pressing on the controller; on the right controller, the "B" key is to increase the distance to the object, the "A" key is to reduce the distance to the object; on the left controller, the "Y" key is to increase the distance to the object, the "X" key is to reduce the distance to the object. Attention is needed to events of the left controller's type X, the "Y" button is to the TOUCH, to trigger sensitivity, to touch the key, to trigger.

- Adjust the rotation speed of the picker object

When the object is picked up, it can be controlled by the trigger key on the controller; the trigger range of the right controller is linear; it can be controlled by the force applied to the trigger in a range of 0 to 1; the trigger event of the left controller can also be linear; to distinguish the event trigger, the left trigger is set at fixed value and cannot be reconciled by the left trigger.

- Adjust the rotation angle of the picker on the x-y axis

After picking up the object, it is possible to adjust its rotational angle on the x-y axis through a rocking pole on the controller, the two poles are logically aligned, the rocking poles move forward and forward to adjust the object ' s angle on the x-axis, and the rock pole ' s right and left move to adjust the object ' s angle on the y-axis.

- Control incident listening

The controller event bugging is divided into two main categories: TOUCH and PRESS. The following is the logic for the event bugging and realization:

EVENT_TOUCH_ENTER and EVENT_PRESS_ENTER: The corresponding listening is the X, A key for the right and left controller, and the logical difference is that the X key triggers the trigger, and the A key needs to be pressed to trigger the trigger.

EVENT_TOUCH_STAY AND EVENT_PRESS_STAY: Reciprocal listening is the side trigger key for the right and left controller, which requires constant light touch or constant press.

EVENT_TOUCH_OUT AND EVENT_PRESS_OUT: The corresponding listening is the Y, B key for the left and right controller, the logical difference being that the Y key is lightly touched away and the B key is pressed.

EVENT_PRESS_VALUE: Corresponding listening is an event with a range of output types such as the right trigger. Logical realization is the return of a floating value based on the pressure level of the trigger.
