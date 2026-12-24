---
title: "android development environment to build -Eclipse"
description: "LayaAir 1.x documentation for android development environment to build -Eclipse."
slug: "layanative/setupandroidenvironment-eclipse"
---

## A. Install JDK

### 1. JDK Download

Open the web site [http://www.oracle.com/technetwork/java/javase/downloads/jdk8-downloads-2133151.html](http://www.oracle.com/technetwork/java/javase/downloads/jdk8-downloads-2133151.html)，check “Java SE” Download page, as shown in Figure 1-1, click on the windows x86 version to download.

![Figure 1-1](/zh/1.x/layanative/setupandroidenvironment-eclipse-1-e10a98e9.jpg)

**Figure 1-1 Java SE download page**



### 2. Install JDK

Double-click jdk-8u121-windows-i586.exe, get the interface as shown in Figure 1-2.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-2-ee65ea3a.png)

**Figure 1-2 Java SDK settings interface**



Click “Next step”, Change and confirm the installation path（D:\Java\jdk1.6.0_21\, Please note if you change the path please add Java\jdk1.6.0_21\, prevent installation files and D drive files mixed）,Click “Next step”。

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-3-14fd9c75.png)

**Figure 1-3 Java target folder installation interface**



After changing the path click Next, then “complete”。

### C. Environment variable settings

XP：“My computer” -->Right-click the property --> “advanced” -->“Environment variables” -->System variables（WIN7：“my computer -->Right-click the property -->“Advanced system settings” -->“advanced” -->“Environment variables” -->System variables）.

**Set the following three properties and their values:**

`java_home：D:\Program Files\Java\jdk1.6.0_21`

Pointing to the JDK installation path, you should be able to find bin, lib, and other directories under this path. The installation path of the JDK can choose any disk directory, but it is recommended that the directory is at a lower level.

`path：%java_home%\bin;%java_home%\jre\bin`

Point to the JDK bin directory, compiling execution commands are stored in this directory, so system can identify java commands in any path，And when the console is compiled and run, there is no need to type a large string. Otherwise, every time after running a java program must first move its class file to %java_home%\bin directory, then open the DOS to change the path to the path and execute the class file.

Since JDK has been installed, the directory has two virtual machines (JDK JRE and JRE), so you need to include the bin folder under two virtual machines.

If not added in the path “jdk1.6.0_21\bin”, situation shown in Figure 1-4 will appear:

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-4-4756f562.png)

**Figure 1-4 javac problem**

`classpath：.;%java_home%\lib\dt.jar;`

The search path of the class file that points to the Java program at runtime, JVM tell what path to use or execute on the class, easy to load class files by JVM, purpose of the user can import *，“.;” class file that represents the current directory when the compilation runtime，dt.jar function is the runtime environment class library, Provide support for Java Swing to build display, can open it with WinRAR. jaris the same as the zip  format, only the extension name is different. Only the extension name is different；tools.jar role is to provide non-core classes for utility classes and utilities；lib provide development tools to use the file.

Open “Start” -->“Function”, Enter “cmd”, Access to the DOS system interface. And then enter “javac”, if the installation is successful, the system displays a series of parameters and usage about the javac command.

attention ：java_home Behind can not add “;”，and note that the path name is the path of the JDK, not JRE, and the variable name is not case-sensitive.

#### additional: dt.jar、rt.jar、tools.jar

dt.jar and tools.jar  are the most basic packages of two Java, it contains the most important Lang packages in Java to a variety of advanced functions such as visual swing packages, essential to Java.

| jar Package      | Category                                       | Note description                                     |
| --------- | ---------------------------------------- | ---------------------------------------- |
| tools.jar | The class library, compilation, and running of the class sun.tools.java.*，sun.tools.javac.* | Usually used only in javac，java XXX.java Equivalent to java –classpath=%java_home%/lib/tools.jar XX.XXX.main XXX.java，javac is the encapsulation of the above commands,  so it doesn't have to be added to classpath. The application server is used to compile JSP files, application server will load its own, do not have to set up your own settings. |
| rt.jar    | java Basic class library                                 |  The default is in the load path of the root classloader, No need to add to classpath, same jre/lib Most of the jar below is in this path； Detection method: delete the classpath of rt.jar, use java –verbose Command detection.  |
| dt.jar    | Class library for running environment, Mainly swing packages                        | It's best to add to swing, default of the Eclipse development environment is JRE, so it needs to be set up   |

**Reference resources ：**

Role of three Jar packages:[http://blog.csdn.net/hlw881008/article/details/5505251](http://blog.csdn.net/hlw881008/article/details/5505251)

The role of three packages under Eclipse:[http://blog.csdn.net/dy_paradise/article/details/3909212](http://blog.csdn.net/dy_paradise/article/details/3909212)

Role of JDK folders:[http://blog.csdn.net/qcontriver/archive/2010/03/09/5360975.aspx](http://blog.csdn.net/qcontriver/archive/2010/03/09/5360975.aspx)



## II. Install Eclipse

### 1. Eclipse downloads

Open official website[www.eclipse.org](http://www.eclipse.org/), click Downloads and select Eclipse Classic 3.6.1 for Windows 32 Bit to download, i.e.[http://www.eclipse.org/downloads/download.php?file=/eclipse/downloads/drops/R-3.6.1-201009090800/eclipse-SDK-3.6.1-win32.zip](http://www.eclipse.org/downloads/download.php?file=/eclipse/downloads/drops/R-3.6.1-201009090800/eclipse-SDK-3.6.1-win32.zip). Download to D:\.

### 2, Eclipse installed

The zip compressor that you download will release, and the shortcut to create the desktop with the eclypse.exe diagram (right-key chart --> " Send to " --> " desktop shortcut) will be easy to start.

Note: SDK is just like JDK of Java, ADT is just an eclipse plugin, so the installation order for both is not strictly required.



## III. Install SDK

### 1. Download SDK

Open site[http://www.onlinedown.net/softdown/32289_2.htm](http://www.onlinedown.net/softdown/32289_2.htm)Download android-sdk_r08-windows.zip and unplugged to D:\Android.

### 2, SDK installed

Run folder D: \Android\android-sdk_SDK Manager.exe in r08-windows\android-sdk-windows appears in figure 3-1, selecting the files to be installed and then "Install", waiting for long long time.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-5-042f5a83.png)

**Figure 3-1 Installation interface for SDK**



If the message "Failed to reach URL..." comes up with an error hint, then the HTTPS mode needs to be changed to HTTP mode, selecting "Settings" on the left side of the window "Android SDK and AVD Manager" and selecting "Force" https://...”选项，点击“Save & Apply", and rerun SDK Setup.exe

I took a long time here, and I found out that some outdated files were downloaded, so I needed to be careful. Click on the Available Packages to select a high version of SDK.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-6-d82a553f.png)

**Figure 3-2 Available packages**



![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-7-dddaeafd.png)

**Figure 3-3 Installed Packages**



Note: In order to reduce the user ' s long waiting time, the downloaded directory is packaged into compressed files so that it can be used directly without implementing step SDK installation. See the software directory ' s android-sdk-windows.rar compression package.

The list of documents after the installation is as follows: some of them may be redundant, and explanations available online:

Add-ons: some extended libraries, such as Google APIs Add-On

Docs: API documents, etc.

Platforms: Platform components in various versions

samples: some examples

toos: various support tools

usb_Driver: Some Usb Drives under Windows

Temp: storage of temporary documents during downloading of platform components

### 3, SDK Configuration

Adds the path of the folder where the tools are located (my path is D:\Program Files\android\android-sdk-windows\tools;) to the environment variable in the Path, in the same way as to set the environment variable.

Please note that the installation of Android SDK must be perfected at this time to be successful, as follows:

1) SDK Location Pointing to Android Directory

In Windows Preferences, the adroid option, SDK Language should contain the installation path of Android SDK (here is D:\android\android-sdk-windows).

Supplementary: If the "SDK installation" is a direct decompression of the adroid-sdk-windows.rar compressor package, the SDK configuration is required before the SDK installation can be perfected.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-8-c2f169a1.png)

**Figure 3-4 Android SDK Path Configuration**

If you do not set the value for SDK Language, there will be an error in figures 3-5.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-9-f0cbd719.png)

**Figure 3-5 No SDK path error added**

2) Update SDK in eclipse

"Window" - "Android SDK and AVD Manager" - >Installed captages" - > "Update All" - > "Accept All" - > "Install Accessed", details are given in figures 3-6. The full installation time is approximately 45 minutes, the ADB Restart dialogue box appears, click "Yes" and finally closes the dialogue box other than eclipse, so ADT installation is successful.

After "Install Accessed" appears "Failed to fetch URL" http://dl-ssl.google.com/android/repository/repository.xml”

A lot of information has been searched, including by:

1) "Android SDK and AVD Manager" to the left, select "Force" https://…”这个选项；

2) Unselect "Ask before fighting ADB4 ", Save Settings, SDK Downloader, no "Save and Apply" and modify settings automatically download to the specified address

3) If the connection succeeds, then it's OK, and then it's downloading the installation.

Question: There is no "Setting" option on the left side, but practice has shown that this situation is not problematic.

Select the package needed:

a. If you just try Android 2.0 Emulator, then you just choose "SDK Platform Android 2.0. API 5, Revision 1" to install it.

b. If you want to develop applications and game applications on SDK here, you need to accept and comply with all permitted content (Accept All)

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-10-322215d1.png)

**Figure 3-6 SDK Update Interface**

If the SDK is not updated, there will be an error of "An SDK Target must be created", as in figures 3-7.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-11-11cd51b6.png)

**Figure 3-7 An SDK Target must be specific**



## IV. Configure ADT

Open Eclipse, Help->Install New Software Opens Dialog 4-1

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-12-d0db83cb.jpg)

**Figure 4-1 Web site settings for ADT download**

Write in "Location"[http://dl-ssl.google.com/android/eclipse](http://dl-ssl.google.com/android/eclipse), i.e., fill out the text in the red box, and then click on OK, and there will be an interface for Figure 4-2, after clicking on "Select All ", to change the key parts of the red box to the same place, click on "Next" under two different pages, then select "I update the terms of reference of the list " and "Findish" and then patiently wait for about 20 minutes to get the system Install Software to come into effect, noting that there may be "Security Warning" at this time, which means that ADT contains unsigned content and is not valid and authentic, asking whether to continue installation, which is not relevant, and click OK. Finally, eclipse will alert ADT to become effective, and then click Rest Now.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-13-7a2d96b6.png)

**Figure 4-2 Installation of ADT**



## V. Creating Simulators (AVD)

Windows->Android SDK and AVD Manager->Virtual records-- >News, as shown in figure 5-1, will be fine-tuned to click on Create AVD.

Note: If you click on the left panel, and then click on New on the right, and the target drop list is not optional, then click on the left panel 's Available Packages, and check on the righthttps://dl-ssl.google.com/android/repository/repository.xml，然后点击Install Selected Buttons, next we're going to do it with a hint.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-14-73389224.png)

**Figure 5-1 Create a new emulator**

Explanation: Target is a usable platform for simulators; SD Card is a memory card, i.e. a memory card for a mobile phone; Skin is a screen size displayed by simulators with the following parameters:

> WVGA：800*480
>
> QVGA：320*240
>
> VGA：640*480
>
> HVGA：480*320
>
> WQVGA400：240*400
>
> WQVGA432：240*432
>
> WVGA800：800*480
>
> WVGA854：854*480

Alternatively, you can choose Resolition, which sets the size of the screen of the free simulator. The values in Hardware (special devices required by AVD): Abstacted LCD decision (resolution) values are automatically set by the selected Skin, etc.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-15-201ed4b6.jpg)

**Figure 5-2 Run simulator**

SDK Android2.2 is selected, with the start->Launch in point, to appear as a simulator for Figure 3-3.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-16-cdef2cb7.png)

**Figure 5-3 Activating simulator**



![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-17-5392cf4e.png)

**Figure 5-4 Unknown virtual devices**



Error in the scroid simulator, emular: ERROR: unknown civil device name

Reason: The default location of my document was changed as a result of the creation of the file path reference error.

Law one: "F: \USERS\"<username>Copy files under \.android to "C:\USERS\<username>".androids can solve this problem, but one obvious drawback of such a solution is that if AVD is newly created, it will have to be replicated.

Model II: "My computer" -- right-click properties --> "Advanced" --> "Environmental variables" --> "System variables" --> "New" variable named "ANDROID"_SDK_HOME (Note that this variable name cannot be changed, only this name!) and then change the variable value to the location where you want the AVD folder ".android" to be placed, for example: "F:\androidEmulator", where I put it in the Android SDK bag, with the following value: "D:\ProgramFiles\android-sdk-windows"



## VI. HelloWorld program

### #1 Create Android Project

"File"-->New"->Other"->Android Project---'Android Project's interface 3-1 appears and then fills in the Project name, Application name, Package name, Create Activity content as required, and selects the Build Target.

**Of which:**

Project name: The name of the project corresponds to a folder.

Build Target: Select the SDK version used for the application.

Application name: The name of the application appears in the heading bar of the application.

Pakcage name: This name is theoretically optional, but Pakcage has some naming norms, i.e. the first entry indicates the type of organization, e.g., the company, org, the organization, the educational component; the second entry refers to the organization, e.g., the sun, etc., which I use myself; the third and later can be defined according to my own classification.

Creak Activity: Activity is a running entity for an Andrid program, which is somewhat similar to a main function in a C language, and the difference is that an Android program can have multiple entities similar to a main function.

Min SDK Version: This item generally corresponds to Build Target and does not need to be specifically mentioned.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-18-94ac7aaf.png)

**Figure 6-1 New Android Project**

### 2. Create AVD devices

See section V. If the AVD device is not created, it is not relevant to hit engineering à "Run As" > "Run Navigations" > "Android Application" > "Android" > "Target" (set deployment options to Manuel to prevent confusion in multiple deployments) > Run. Select "Launch a new Android Field Office" in the jumping dialogue box and select SDK to click OK.

### 3. Compile and run programs

Open the Hello.java file, as shown in figure 6-2:

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-19-3fc801f1.png)

**Figure 6-2 Hello.java file contents**



![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-20-578ce5ae.png)

**Figure 6-3 Java Build Path Settings**



Project->Properties, with the Diagram 6-3 dialogue box, hooks Android 2.2 and clicks OK; Run->Run (Ctrl+F11)---Yes-----sdK, clicks on Start-->Launch--OK, and waits for two minutes to show success with the 6-4 result interface.

Note: A right-click on the Java file to be operated -- > "Run As" -- > "Run Conventions" -- > "Android Application" -- > "Android" (filling the name of the project to be operated) -- >Target (setting the deployment option to Manuel, preventing confusion when multiple deployments are available) -- >Run" is sufficient.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-21-1960fc8a.png)

**Figure 6-4 Operational Results Interface**

Source of reference:[http://blog.csdn.net/zhq56030207/archive/2010/08/31/5852130.aspx](http://blog.csdn.net/zhq56030207/archive/2010/08/31/5852130.aspx)

### 4. Debugging program

#### Debug program via DDMS:

(1) Switch the working interface of the Eclipse development tool to the DDMS label. As shown in figures 6-5 and 6-6.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-22-9bc33999.png)

**Figure 6-5 Open View Layout Show Operations**

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-23-19590e4d.png)

**Figure 6-6 View Layout Selection Box**

(2) Select the Devices label in the DDMS interface to see its menu function: Debug Process (debug process), Update Threads (update thread), Update Heap (updating pile), Cause GC (inducing waste recycling), Stop Process (stop line), Screen Capture (screenshot), Reset adb (reopening Android Debug Bridge) menu options.

#### Debugging program via DLDD's Logcat

(1) "Logcat" searches for errors and printing system log messages through static methods of the "andrdoi.util.Log" class.

There are five methods commonly used by andrdoi.util.Log:

Log.v(String tag, String msg);      VERBOSE

Log.d(String tag, String msg);      DEBUG

Log.i(String tag, String msg);              INFO

Log.w(String tag, String msg);     WARN

Log.e (String Tag, String msg); ERROR, for debugger programs with breakpoints

Log.v, Log.d should exist only in the development process, and the final version could contain only Log.i, Log.w, Log.e.

(2) Click on the Run - >Debug menu command to enter debugging mode.

(3) Switches to the DMS interface, clicks on the Logcat tab, and views the Log information that we have just printed in the program. Different colours are used to display different levels of information to facilitate tracking the program.

(4) Debug Method

1) Set breakpoint, step by step: double-click the tag bar on a line

2) Declaration of condition breakpoints, trigger completion: Breakpoint triggers when the expression value changes. Double-click the breakpoint after the breakpoint, select " Breakpoint Products " on the hook " Enable ", " Conditional ", write the expression variable in the box, and when satisfied, the program will hang up; also use code help when you enter a condition expression. In the context menu, results are shown by Ctrl+Shift+I or right-click variables and by selecting the Inspect selection.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-24-991fb352.png)

**Figure 6-7 Debug Interface Settings**



## vii. Import an existing project

### Import non-Android engineering method:

"File"->"Import"->"Gender"->Existing Project into Workspace"-> "Next"->Select root technology->""Browse, select the location where the project is to be imported.

Note: In the absence of Android's package, "Build Path" needs to be reset.

### Import the Android project method:

"File" - >New" - >Project - > "Android Project" - > "Next" - > "Contents" - > "Project name" (a different name) - > "Create project from implementing source" - > "Location" - > "Browse" (choose the folder where the Android project is located, until the folder where.xml is) > >Build Target (choice simulator platform version) - > Finish.



## VIII. Installing APK software

### 1. Installation of APK software on emulators

First we go into Android SDK's folder, and because the simulator takes a few minutes to start, we start the simulator with a command (note: double-click toools folder) and then copy the files under the platform-tools to the tools under the Android SDK folder (and, if there is a duplicate overlay, add the platform-tools environmental variables), then open the " run ", enter the cmd, click the " OK ", enter "adb install " and press Enter in the cmd, and then the pk to be executed will appear at the 8-1 interface, Success!

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-25-7fdc4c4e.png)

**Figure 8-1 Command prompt interface**

Note: The files under platform-tools must be copied to the tools or the path of platform-tools added to the environment variable in the path, because the adb command is not available in platform-tools, so if this operation is not done, there will be an error in figure 8-2.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-26-23a8136f.png)

**Figure 8-2 `adb' is not an internal or external command interface**



If the apk filename contains Chinese, there will be errors in figure 8-3 and only need to replace it with English and a number.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-27-570e7e69.png)

**Figure 8-3 "Segmentation fault" interface**



![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-28-b9697e57.png)

**Figure 8-4 apk Install the effects interface**



When installed, the icon in the red box appears on the emulator panel, and you can run by clicking.



### 2. Unmount APK software on emulator

"Setting (as Setting icons in Figure 8-4)" - >Applications (applications) - >Manage Applications (management applications) > > WaterWave -- >Uninstall (unloaded) - > OK (confirmed). The "WaterWave" icon on the unmounting successful panel is missing at this time.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-29-90324844.png)

**Figure 8-5 APK unmounting successful**



### 3. Installation of APK software on the real machine

First " Settings " - > " Applications " - > Check " Unknown source " - > " Return " - > " Development " > Check " USB Debug.

#### 3.1 Method I

Downloads and installs 91 mobile phone assistants for Android.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-30-93efe969.png)

**Figure 8-6 91 Mobile Assistant Start interface**



"A manual connection" -->" USB connection -->"? --"System maintenance" --> "Document management" --> "Quick access" --> "Repository card" --> "Find upload to device" (choice of.apk files to be installed) --> Double click on the.apk file to be installed, with figures 8-7 appearing, click installation, complete.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-31-62d9071b.png)

**Figure 8-7 installation interface for apk**



Or a simple way: direct double-click.apk can be installed on a mobile phone.

#### 3.2 Method II

Yes.http://www.hiapk.com/bbs/thread-40417-1-1.html上下载HiAPK Installer (APK installer), which is installed (only on a computer) by direct double-clicking, such as Figure 8-8. This software will automatically connect to your APK program, which can be installed automatically on a mobile phone with a double-click on the APK program.

![img](/zh/1.x/layanative/setupandroidenvironment-eclipse-32-a2a1ab91.png)

**Figure 8-8 HiAPK Installer installation of the interface**



#### 3.3 Method III

Install ASTRO (file manager): Places ASTRO.apk in the phone SD card midpoint of the mobile file manager and then shows the ASTRO icon on the panel. When you install the software, you can install and unload the software on the APK installer on the phone.

#### 3.4 Method IV

Download a cell phone with a built-in APK installer and then copy the.apk file to the SD card, so that the mobile phone can be installed.

Complement: File manager functionality: file viewing, file management, file search, program unmounting and backup, process management, SD card status.

APK Installer: Simplify the process of installing apk files so that they can be operated on a computer so that the apk software can be installed on a mobile phone.

Note: When a mobile phone is connected to a computer, it downloads a drive or an APK installation (commonly peas clips, 91 assistants) or simply links a cell phone to a computer, which is not connected to a mobile phone.
