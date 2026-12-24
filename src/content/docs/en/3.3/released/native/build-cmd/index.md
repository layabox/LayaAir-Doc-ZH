---
title: "LayaNative command line tool"
slug: "released/native/build-cmd"
---

The Lalainati command line tool is used to generate Android and iOS original projects, as well as project resource refreshing functions to facilitate resource renewal in the project process. 

<span id="1命令详解"></span>

<span id="1-detailed-explanation-of-commands"></span>


## 1. Detailed description of the order
<span id="1安装layanative"></span>

<span id="1-install-layanative"></span>


### 1. Installation of alayanative
windows
```   
$ npm install -g layanative3
```
mac
```   
$ sudo npm install -g layanative3 
```
<span id="2查看sdk版本信息"></span>

<span id="1-check-sdk-version-information"></span>


### 2. View SDK version information
SDK is the template for the native project. The libversion command lists all currently available SDK versions of information, and specifies the required version by parameters when creating the native item below.    
```   
$ layanative3 listversions  
```
<span id="3创建native项目"></span>

<span id="2-create-native-project"></span>


### 3. Create a native project
Createapp command for creating native items  
You can use the following command to see the help of the command createapp first.
```
$ layanative3 createapp --help
```
<span id="用法"></span>

<span id="usage-1"></span>

<span id="usage-2"></span>


#### Usage:
    layanative3 createapp [-f res_path] [--path output_path] [-s sdk_path | -v version] [-p all|ios|android_studio] [-t 0|1|2] [-u url] [-n project_name] [-a app_name] [--package_name package_name]

<span id="参数说明"></span>

#### Description of parameters:

| Keywords | Description
| ------------ | ------------ 
| `--folder,-f` | Asset path: packages the game assets into the client to reduce network downloads. Choose the local game directory. For example, if the startup file is `d:/game/index.js`, use `d:/game`. Optional when `t` is 0. |
| `--path` |       Native Item Output Directory [default value: ".]
| `--version，-v` |       SDK version: Automatically uses a specific version of SDK, the system downloads SDK from the server and stores it in a specific location. -Version and -sdk contradict each other and cannot be assigned simultaneously, neither of which uses the latest version of SDK by default.
| `--platform, -p` |    Project platform [optional: all, ios, android_studio] [default value: all]
| `--type, -t` | Creation type: 0 = no asset package, 1 = package assets, 2 = standalone version. Default: 0. |
| `--url, -u` |       Game address [when t is 0 or 1, must be filled, when t is 2, do not fill]
| `--name, -n` |       Project name: name of the native project [default value: LayaBox
| `--app_name, -a` |      Apply name: name displayed after app is installed on the mobile phone [default value: LayaBox
| `--package_name` |       Package name [default value: com.layabox.game
| `--sdk,-s` |       SDK Local Directory: A custom SDK Directory, optional parameter. Use it in the case of a network break, and generally recommend the parameter -- version.
When type is 1 or 2, an asset package is included in the Native project. When it is 0, no asset package is created. Resource packaging uses DCC internally. See the [LayaDcc tool](/released/native/layadcc-tool/) for details.
Use --path parameters to specify the output path of the item, default output to the current path.

SDK according to-v using version v2.0
```
$ layanative3 createapp -f SnowBallH5 -t 1 -n SnowBallNative -u http://10.10.20.102:8899/index.js -v v2.0
```

Neither -v nor -s, using the latest version of SDK
```
$ layanative3 createapp -f SnowBallH5 -t 1 -n SnowBallNative -u http://10.10.20.102:8899/index.js
```
Use --version or-v specified version requires a network environment, which can be used in case of a break-up -- sdk or-s-as-designated SDK catalogue.[SDK Download Address](https://ldc.layabox.com/layadownload/?type=layaairnative-LayaAir%20Native%20SDK%200.9.6)
```
$ layanative3 createapp -f SnowBallH5 -t 1 -n SnowBallNative -u http://10.10.20.102:8899/index.js -s D:/v2.0
```
<span id="4刷新native项目资源包"></span>

<span id="3-refresh-the-native-project-resource-package"></span>


### 4. Refresh the native project
Refreshres command to refresh the native project  
In the course of project overlaps, the h5 project was modified and repackaging resources and codes into the native project could be used to refreshres command.
<span id="用法-1"></span>

#### Usage:
    layanative3 refreshres [-p all|ios|android_studio] [--path path] [-u url]

<span id="参数说明-1"></span>

#### Description of parameters:

| Keywords | Description
| ------------ | ------------ 
| `--platform, -p` |    Project platform [optional: all, ios, android_studio] [default value: all]
| `--path` |       The path of the native project [default value: ".]
| `--url, -u` |       Game Address


If the item is created as a single machine version, refreshres does not need to enter a url. If you enter a web version of url, use bindle, then you need to change the code to become a web version of the project.  
If the item is created on a web version, refreshres must enter a url. If you enter a new address, the code setting url in the item will be changed to complete the replacement of the URL. If you enter a single version of the address, you type an app bindle, then you will have to change the project code to a single version of the project.    
Manually switch single and online versions, reference [LayaBox build tool](/released/native/build-tool/).

Createapp writes the resource path in a native.json file under the resulting directory of native projects. If the resource is moved somewhere else, it is reported wrongly. If the --t parameter is assigned to 0, no resource path is specified, and the resource path written in native.json is empty, and the resource path is reported to be empty when the project is refreshres. Both of the above scenarios can manually modify the native.json file and specify the correct resource path.
<span id="5删除native项目资源包"></span>

### 5. Delete native items
Removeres command used to delete items  
<span id="用法-2"></span>

#### Usage:
    layanative3 removeres [--path path] 
<span id="参数说明-2"></span>

#### Description of parameters:

| Keywords | Description
| ------------ | ------------ 
| `--path` |       The path of the native project [default value: ".]

<span id="2应用实例"></span>

## 2. Examples of application
1. Create the directory structure shown below. `jellyfish` is the HTML5 project directory.

![Figure 1](/zh/3.0/released/native-build_cmd-1.jpg)  
2. View SDK version information  
![Figure 2](/zh/3.0/released/native-build_cmd-2.jpg)  
3. Create a native project  
![Figure 3](/zh/3.0/released/native-build_cmd-3.jpg)  
4. Generate the catalogue structure shown in the figure below.  
![Figure 4](/zh/3.0/released/native-build_cmd-4.jpg)  
5. Asset bindle  
In the dev directory, specify the directory of the native project by --path    
![Figure 5](/zh/3.0/released/native-build_cmd-5.jpg)       
Enter the directory of the native items without the need to specify --path parameters  
![Figure 5](/zh/3.0/released/native-build_cmd-6.jpg)   
5. Remove the set bindle if it is not needed    
In the dev directory, specify the directory of the native project by --path     
![Figure 5](/zh/3.0/released/native-build_cmd-7.jpg)    
Enter the directory of the native items without the need to specify --path parameters   
![Figure 5](/zh/3.0/released/native-build_cmd-8.jpg)  