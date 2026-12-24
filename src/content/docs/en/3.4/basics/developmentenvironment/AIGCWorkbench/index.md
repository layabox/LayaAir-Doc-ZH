---
title: "AIGC Workstation"
description: "Presentation of the use of creative workstations LayaAir AI, 2D and 3D creative abilities, typical workflows, and guidance to special teaching web pages."
slug: "basics/developmentenvironment/aigc-workbench"
---

LayaAir AIGC The work desk is official. AI The portal is called **AI Creative workstation**. It is oriented towards the production of game resources and can be used directly in the browser or installed as a plugin. LayaAir IDE, saves the generated resources to the current item.

This paper focuses on why the workstation is oriented towards the design of the game production process, what the capabilities address, and how these capabilities are linked to a resource stream of accessible resources; specific buttons and parameters can be viewed in the web file AIGC.

It is different from a generic generation tool, not simply to "create a map or a model", but to bring the results closer to assets that can be directly entered into the project.

> Workstation functions and operating processes are continuously updated. Please refer to the latest instructions for [LayaAir AI Specialized teaching web page](https://ai.layaair.com/index.html#/docs).

<span id="1使用方式"></span>

## 1. Method of use

<span id="11-在线版"></span>

### 1.1 Online version

The online version does not need to be installed LayaAir IDE or plugins. After login to the account number of the service, you can select the resource type, fill in the description or upload the reference file in the browser, confirm the parameters and the expected costs and start generating them. After generation, the results can be previewed and downloaded locally and imported.

<span id="12-ide-插件版"></span>

### 1.2 IDE Plugin Version

Search and install **LayaAir AI Works** in the LayaAir IDE package manager, which can be opened at the top right corner of IDE through the AI portal or top menuAI service – AI creative workstation]. The plugin version can save the results directly to the current project and is more appropriate for the work stream of the project to be produced and verified.

Specific installation steps, version requirements and interface entrance, please see [Install and open the workstation](https://ai.layaair.com/index.html#/aigc-overview).

<span id="22d-创作能力"></span>

## 2, 2D Creativity

2D Workstations organise according to [picture generation] role and animation → effects UI atlas and reprocessing audio. The left side menu below is presented from top to bottom, and corresponds to the actual interface when readable.

<span id="21-图片生成"></span>

### 2.1 Photo generation

Pictures can be generated for roles, props, devices, icons, and scene background.

The hint should describe a whole subject and write out the material, perspective, painting and white; the negative hint is used to supplement the limitations of "no need for text, watermarks, excess objects". The output size and mass affect consumption, but simply the increase in size cannot substitute for a clear description.

For example, "Blue magic water bottles, crystal glass, silver bottler, two thirds of the view on the front, hand-walking icons, clear contour, high contrasts" combine subject, mathematical, perspective, use and image features into an enforceable description.

When you need material for direct use in games, you can enable the removal of background; pixel game material can enable pixel art constraints. When you generate it, check whether the subject is complete, transparent channels and fine edges are correct, and then enter into the image reprocessing or preservation PNG. As shown in figure 2-1, the reference map, the description of the target, the generation parameters, the progress and the preview results are all grouped in the same working area.

![Figure 2-1](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-1.png)

(Figure 2-1)

<span id="22-角色图分层-psd"></span>

### 2.2 Role stratification PSD

The role map layer function can divide general character images into head, body, limb, weapon and decoration layers and generate PSD files that allow for continued editing or animation.

Enter the support PNG, JPG and JPEG for the complete contour, covering less of the front or 3/4 positions. The function does not require a hint; missing or concealed parts of the body may not be accurately filled.

When generation is complete, the visibility should be changed from layer to layer, checking automatic naming, contour, colour, masking and drawing order. Only the layer PSD completes the scrap, which is not the same as the bone bound or animated. As shown in figure 2-2, the layer can be hidden, sorted and moved separately, then exported PSD, Spine or prefab.

![Figure 2-2](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-2.png)

(Figures 2-2)

PSD Preview, import and export depend on Python 3.10～3.14. When first used, the workstation will be prepared to separate the tool environment; if Python is not found, the required version will need to be installed and added to `PATH`, or the interpreter path will be specified through `AIGC_PSD_PYTHON`, and then reboot IDE. If the layer task has been generated but the preview environment is not ready, the PSD document will be retained, the environment should be repaired and the preview retested, and no fee will be charged immediately.

<span id="23-spine-动画-ai-换肤"></span>

### 2.3 Spine Animation AI Change skin

Spine Animation AI can generate a new skin look for a role based on the preservation of the original bones and movements. Either you can choose a template with the required action, or you can import your own Spine resource, upload a reference map or describe clothing, colouring and configuration.

After selecting the reference image, you can check the pattern, model and image quality in an interface and perform a key change, as shown in figure 2-3.

![Figure 2-3](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-3.png)

(Figures 2-3)

When generated, you can resize, resizing, scale, and rotate the widgets. If a widget does not need to be replaced, you can continue to use the original components. After confirming the effects under different actions, you can export the Spine animation resource or import the role into the scene.

The component calibration should allow template and new players to play the same action on time, comparing joint stitches, parts location and back-to-back cover, as shown in figure 2-4.

![Figure 2-4](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-4.png)

(Figures 2-4)

Select the target Spine version and texture map dimensions at export and keep bone data, Atlas description and PNG.

<span id="24-静态角色生成序列帧"></span>

### 2.4 Static role generation sequence frames

The function is designed and validated by the character setting, orientation master and action header, and then generates action video and atlas. The execution mode is divided into:

- **Manual confirmation**: Suspended during the reference drawing phase, suitable for the first creation of a role or debugging of a new action;
- **Automatically**: Generate continuously to Atlas based on configured parameters, suitable for parameters and styles of missions that have stabilized.

After selecting the full character chart, fill in the action name, action description and mode of play, and set the character structure, game lens, generation direction, single frame texture, and video specification. Asymmetric roles should be generated in the right and left directions separately, avoiding the reversal of the weapon or emblem in the mirror.

Animation is generated after the reference chart is confirmed. When completed, the slide, blink, missing frames, equipment jumps, transparency edges and loops are checked in groups by movement and direction, and the number of frames, FPS, single frame sizes and loops are checked. As shown in Figure 2-5, each frame can be checked using the " Full Tiled " and the Atlas description and all texture pages can be saved.

![Figure 2-5](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-5.png)

(Figures 2-5)

<span id="25-文本或图片生成特效序列帧"></span>

### 2.5 Text or image generation special effects sequence frame

[Text / Picture → The special effects sequence] provides three different creation routes. The three serve the three categories of "fast application of common structures" "retains existing artist designs" and "continuous adjustment of programmed effects".

<span id="251-模板生成"></span>

#### 2.5.1 Template Generation

Templates generate common structures that provide projector hits, central explosions, continuous flasks, shield loops, transmission and dissipation. The template that is close to the target is selected, the colour, shape and light effects are determined by text, and the main vision, mirrors, video and end atlas are generated. If a phase is not ideal, the location and scale of the reference map for that phase can be adjusted separately, without the need to work as a whole.

The same template can produce different effects through different descriptions, as shown in figures 2-6, and is suitable for the rapid production of common effects such as explosions, flasks, shields and projectors.

![Figure 2-6](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-6.png)

(Figures 2-6)

<span id="252-参考帧图片"></span>

#### 2.5.2 Frame pictures

When a concept map, design script or key action image is available, a picture 2～9 can be uploaded and sequenced to describe how the adjacent picture changes. Each phase can be set separately, time-consuming, or a black frame can be inserted to control the time of occurrence and end. This route focuses on preserving the original design rather than allowing AI.

As shown in figure 2-7, the order, location and scale of keyframes can be adjusted before they are generated. It is still necessary to check the bridging phase, transparent background and rhythm, and then to output video and atlas.

![Figure 2-7](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-7.png)

(Figures 2-7)

<span id="253-aigc-程序化-2d-粒子"></span>

#### 2.5.3 AIGC Programmatic 2D particles

Programmatic particles provide both pixel and non-pixel wind routes. They can be adapted from the template to size, speed and colour, or from Agent to produce or modify effects according to the natural language. For example, a single lightning strike can be changed to "centre thunder and four surrounding drop points" and continue to be adjusted through multiple rounds of dialogue.

Complex effects can be broken down into multiple components, and then reassemble and export. Subsequent changes can modify existing parameters while retaining the original algorithms, and follow-up changes to the same task and local export can also restore the first cost return. The edit and combination of programmed particles is shown in figure 2-8.

![Figure 2-8](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-8.png)

(Figures 2-8)

Whatever route is used, it should eventually be played continuously and checked for contour, transparency edges and end-of-end links; if necessary, frame or weight, and then `.atlas` With all PNG The texture page is saved together.

<span id="26-ui-设计和生成"></span>

### 2.6 UI Design and generation

"No manual spell-outs required UI. The goal of the workstation is not to produce only one effect map, but to use the effect map or PSD Convert to Match LayaAir Regulates, still editable scenes or prefabs. The module contains seven capabilities that are interconnected but have different uses.

<span id="261-效果图生成-ui"></span>

#### 2.6.1 Effect map generation UI

Import Normal UI You can manually check the area where a layer is required after effect diagrams, or you can let AI Automatically recognizes a large number of buttons, icons and decoration elements. A free manual frame selection is appropriate for less elements; complex interface is available AI Autobox selection reduces duplication of operations. Automatic stratification after box selection, check node type, location and hierarchy relationships, and eventually export LayaAir UI Scene or prefab.

As shown in figures 2-9, this process brings together traditional cut maps, resources, node creation and layout restoration within the same workspace.

![Figure 2-9](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-9.png)

(Figures 2-9)

<span id="262-psd-生成-ui"></span>

#### 2.6.2 PSD Generate UI

If the import is PSD, the workstation can read the existing layer structure of the file directly, and no longer re-identify and split the normal effects map. Either complete interface or only part of node is selected at the time of export, as shown in figure 2-10. The automatically unbundled button still needs to check the component type, and the business event also needs to be connected to the project.

![Figure 2-10](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-10.png)

(Figure 2-10)

<span id="263-ai-换皮"></span>

#### 2.6.3 AI Change of skin

AI The skin change is directed to an already existing LayaAir UI scenario or prefab. After importing the resource, the page, version or theme style is described in the natural language, replacing the visual resource with the original structure and layout. The results are generated in contrast to the original layout; if you are not satisfied, a single node image can be selected for local fine-tuning and a new scene or prefab is exported. The contrast effect before and after the skin change is shown in figure 2-11.

![Figure 2-11](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-11.png)

(Figure 2-11)

<span id="264-ui-风格库"></span>

#### 2.6.4 UI Style library

Once a single generation is satisfactory interface, you can save the reference to it as a style preset. The same preset is used for the subsequent generation of backpacks, shopping malls and task pages to keep coloring, mathematical, ornamental elements consistent with visual language. Figure 2-12 shows the way the style master is reused in the subsequent interface.

![Figure 2-12](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-12.png)

(Figure 2-12)

<span id="265-图标生成"></span>

#### 2.6.5 Icon generation

icons generate icons for a larger number of props, devices, and skills. A developer can enter multiple icon files directly, or lets AI first support the creation of descriptions, then mass creation and selection of results. A batch icon generates interface, as shown in figure 2-13.

![Figure 2-13](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-13.png)

(Figure 2-13)

<span id="266-生成组件皮肤"></span>

#### 2.6.6 Generate component skin

Progress bars, scrollbars, slide bars, option boxes and multi-state buttons are not a normal picture, but are subject to the engine status, structure, or cut rules. Component skin functions generate background, fill, and state materials for the selected component type, reducing general life maps and then manually cropping, collating, and matching tasks. Component skin results consistent with engine rules are shown in figures 2-14.

![Figure 2-14](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-14.png)

(Figures 2-14)

<span id="267-图片-ai-工具"></span>

#### 2.6.7 Pictures AI Tools

UI Infinite canvasss also provide tools such as cropping, partitioning, scrubbing, elemental stratification, background extraction, material extraction, scalding, and background removal. They can be used on a continuous basis with effect stratification, skin exchange and icon generation, such as extracting buttons from the complete interface, removing unwanted content, and removing background for the material. The tools are grouped in the same canvas, as shown in figures 2-15.

![Figure 2-15](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-15.png)

(Figures 2-15)

<span id="27-视频生成序列帧图集"></span>

### 2.7 Video generation sequence frame atlas

For existing actions or special effects videos, active spaces can be intercepted and dynamic content converted to game frame animations by drawing frames, frames and speed adjustments.

Input Support MP4、MOV、WebM、MKV、AVI and M4V. Sets the intercept interval, the number of frames, the single size, and the playing FPS, loops and transparency modes begin to be split and then the image to be retained is selected by frame. As shown in figures 2-16, the workstation displays video input, frame parameters, transparent processing and candidate frames.

![Figure 2-16](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-16.png)

(Figures 2-16)

Generates at least two frames before alas and checks the actual playtime with the "frame number ÷ FPS " . Saves at the same time a description file `.atlas` and all PNG texture pages. Atlas also removes transparent edges, tight alignments and equivalents from scale; previews the animation and looks at expected texture memory usage before saving.

<span id="28-图片后处理"></span>

### 2.8 Photo reprocessing

You can process local pictures, or select the resources generated from historical records. The combination of steps can include sketches, edge plume and de-smutation, cropping, flipping, rotation, size and canvas adjustment, and high-level magnification.

Charts include maintaining the existing opacity, automatic drawings, local box selections or brushes, as well as the choice of points or boxes that require the corresponding service SAM. When adjusting the size, you must distinguish the size of the main picture from the size of the final canvas and select the stretch, complete placement, or latching edges. As shown in Figure 2-17, the results and the Alpha preview should be checked first and exported as a new resource, avoiding overlaying the input diagram.

![Figure 2-17](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-17.png)

(Figures 2-17)

<span id="29-音效创作"></span>

### 2.9 Sound creation

The workstation supports short sound effects such as text description button clicks, role attacks, skill release, prop pick-up and environmental interaction. The description should be clear of the voice source, action, dynamic and spatial environment and set the time, loop, hint compliance and generation code.

Generates the full audio before setting up the scalding, volume, deflating and peaking. Wave shapes and constituencies can be used to avoid severing the sound or tailing, as shown in figures 2-18, and eventually exportMP3 or WAV as required by the project.

![Figure 2-18](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-18.png)

(Figures 2-18)

Unlike text-to-sound generation, the standalone sound-effects library provides prepared assets, keyword search, preview playback, filtering by name and duration, and batch download, as shown in Figure 2-19. At the release of v1.2.0, it contained 281 sound effects at 2 credits per download. Refer to the current workbench interface for the actual number of assets and cost.

![Figure 2-19](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-19.png)

(Figures 2-19)

<span id="210-音乐创作"></span>

### 2.10 Musical creation

Musical creation describes the use, style, emotion, rhythm, instrument and structure, and selects 30, 60, or 180 seconds. It sets the code for compulsory pure instrumentation, looping and generation, which is used in the main menu, in the search scenario or in the combat background.

Generates the complete music before adjusting the selection, volume, relativation and repainting. As shown in figure 2-20, the generation time and compressed files may show a slight difference in duration; the loop music should be examined at the end of the first wave shape instead of just the number of seconds requested.

![Figure 2-20](/zh/3.4/basics/developmentenvironment-aigcworkbench-2-20.png)

(Figures 2-20)

<span id="33d-创作能力"></span>

## 3, 3D Creativity

The workstation provides complete 3D tools from model generation to project suitability, including model generation, LOD, bone binding, animation redirection, particle effects and sky box generation.

Generates content that is suitable as a prototype resource or as a starting point for production.

3D workstations are organized according to [model production → model optimization → bone and animation → special effects and environment]. Model production is divided into three separate portals: text, pictures, and multiple views.

<span id="31-文本生成模型"></span>

### 3.1 Text-generation models

Text generation does not require a reference map, which describes the role, props or scenes directly, and is suitable for quick verification of the idea and the direction of the artist. Specific configurations and details are random and should be as clear as possible about the shape, style, parts and content as possible before being formally generated.

As shown in figure 3-1, the text model interface contains a description of the target, the inverse hint, the number of objects, geometric mass, PBR and UV. The model parameters and projected costs should be confirmed before submission.

![Figure 3-1](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-1.png)

(Figure 3-1)

After generation is complete, you can switch the view of mesh, no texture Map, texture Map, and the line and standard PBR and check the model Statistics, as shown in figure 3-2.

![Figure 3-2](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-2.png)

(Figures 3-2)

<span id="32-图片生成模型"></span>

### 3.2 Photo-generation models

Pictures generate a graphic control model appearance using a character original, prop effect map or AI. It retains the design, coloring and visual features of the design more directly than a pure text input.

The reference chart should contain only one subject, complete outline, simple background and clear direction. If the character looks are not determined, a low-cost image can be created using 2D images before satisfactory images can be used for 3D models and the cost of repeated models can be reduced.

You can set the number of objects, geometry and texture mass, PBR, UV, real dimensions, and model-supported automapping, texture map alignment and direction options. As shown in figure 3-3, the generation must rotate the model, examining the shapes, holes, and details of the shapes and sides that are not visible from the reference map.

![Figure 3-3](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-3.png)

(Figures 3-3)

<span id="33-多视图生成模型"></span>

### 3.3 Multiview Generation Model

Multiviews provide reference maps from multiple angles, such as the front, side and back, and reduce AI the amount of resources that are suitable for speculation about unshowed structures and that are identified by the artist image and that require a higher degree of relativity and structural consistency.

A front chart is based on the left side, back or right side. Each picture must be in the right slot and maintain the same ratio, clothing, colour and structure of the same object.

When generated, you can continue to set parameters such as target size, geometric mass, texture map mass, PBR material, UV, model direction and true dimensions. As shown in figure 3-4, the compatibility of the model with the reference design should be checked from all angles after completion.

![Figure 3-4](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-4.png)

(Figures 3-4)

<span id="34-lod-生成"></span>

### 3.4 LOD Generate

LOD (Live of Detail, Multi-Specific Level) Balances image effects and performance by preparing mesh of different complexity for the same model and switching it to a screen scale.

The workstation provides LayaAir local simplification and Tripo cloud treatment. The input format, material processing and cost are different: the local way to select Model or stand-alone Mesh LOD0 from the project Assets, which can be processed in the service-supported model format and in the number of objects.

The number or proportion of objects in the 2～5 slots can be set and a lower level-by-show ratio for each slot can be set. As shown in figure 3-5, the actual face count and contour should be looked at on a stylized basis after generation; retaining the boundary and the minor error may result in the actual face count being higher than the target value.

![Figure 3-5](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-5.png)

(Figures 3-5)

Confirms that there is no apparent loss of key profiles and saves LODGroup with all association models, material and texture map after checking the transition changes under the actual game lens.

<span id="35-骨骼绑定"></span>

### 3.5 Bones tied

Static role models need to be completed before they can use walk, run, jump, etc., skelletal animation. The current automatic binding of two-legged and separated human parts is not appropriate for spheres, common props, animals or unprepared mechanical structures.

After importing the source model, select the human or bilegal bone type in the output format of GLB, FBX. The workstation will perform a strap-in check, then generate a skeletal hierarchy, and complete the skin strapped.

When the binding is completed, the bone ploughing shall be opened and the head, torso, arm and leg bone positions and model deformations shall be checked by means of ancillary wires and lock node, as shown in Figure 3-6. The selection for use in LayaAir shall be given priority GLB; after preservation to Project Assets, the animation shall be redirected.

![Figure 3-6](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-6.png)

(Figures 3-6)

<span id="36-动画生成与重定向"></span>

### 3.6 Animation generation and reorientation

Once the bone is tied, the action can be added to the target model by [animated redirection]. The target model must have been tied to the bone, but it does not require animation to be included in advance. AI Template actions, local action libraries, video action captures and text generation four types of action sources.

<span id="361-ai-模板动作"></span>

#### 3.6.1 AI Template Actions

AI The action service provides action by type of basic movement, dance and performance, emotions and communication, daily life, sports and combat. The Tripo version provides 101 actions, with a single selection of up to 5; these are versions of data, which should be based on the current interface. Figure 3-7 illustrates the process of selecting basic actions for robots, walking, running, turning and jumping.

![Figure 3-7](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-7.png)

(Figures 3-7)

<span id="362-本地动作库"></span>

#### 3.6.2 Local action libraries

Local action libraries use prepared animation resources, do not call clouds AI to regenerate, or consume extra credits. The relevant version of the action library AnimationLab contains 2446 actions and 36 categories covering mobile, combat, shock, physical exercise, dance, emotion, labour, props, dual interaction and vehicle.

You can search the original animation by classification, name, label or source and preview it before selecting it; local way selects up to 20 actions in a single batch. Figure 3-8 shows the filtering and selection of the local action library. The number of actions changes with the installed package and imported resources.

![Figure 3-8](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-8.png)

(Figures 3-8)

<span id="363-视频动作捕捉"></span>

#### 3.6.3 Video action capture

The video motion-capture feature introduced in v1.2.0 identifies human motion in live-action video and converts it into animation suitable for 3D characters. Basketball, dance, sports, and everyday motions are suitable sources. Use footage of a single clearly visible person with their entire body in frame, avoiding occlusion and camera cuts.

As shown in Figure 3-9, after uploading the video, you can extract the motion and apply it to the target model. v1.2.0 supports inputs lasting 2–60 seconds, at 24–120 FPS, with a width of 300–4096 pixels and a maximum file size of 500 MB. Refer to the current interface for actual limits.

![Figure 3-9](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-9.png)

(Figures 3-9)

<span id="364-文字生成动作"></span>

#### 3.6.4 Text generation actions

Text-generated actions do not require the preparation of videos, which can directly describe actions such as "acts running forward and jumping" and "play-shaking successive attacks" and set action lengths and random seeds, as shown in figures 3-10.

![Figure 3-10](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-10.png)

(Figures 3-10)

The actions generated by video or text are saved in the local action library, which is then freely matched to other characters that meet the requirements of the bones. Its core value is "one generation, multiple role reuse", allowing the project to slowly sink its own action assets, rather than being extracted or generated over and over and over again for each role.

<span id="365-重定向检查"></span>

#### 3.6.5 Redirectional inspection

Regardless of how the action comes from, the target model skeletal examination should be confirmed and the body, head, right and left hand, pelvic and joint maps calibrated. The original animated drawings and target characters are created and played in sync, with a focus on the bottom penetrating, knee bending, body penetration, pelvis gravity, turnover, jump and role shifting. The preview should also be kept in Assets after normal reading, and the animation segments and control logic should be examined in the real scene.

<span id="37-粒子特效生成"></span>

### 3.7 Particle special effects generation

This function requires the installation of the LayaAir official CPU particle library in the current project and the selection of the connected execution Agent. The need should be clear about the subject, direction, scale, duration, and start and end processes, such as ring shields, points of light floating up and physical diameter.

After generation is complete, the real-time preview will load the edited particles prefab. As shown in figures 3-11, pauses, frame-by-frame, time-axis, multiple speeds, deep shallow background and rice mesh should be used to check the formation, stabilization and dissipation phase.

![Figure 3-11](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-11.png)

(Figures 3-11)

Each particle should also be shown or hidden on a case-by-case basis, examining the role of each component in the overall effect and using a straight line or circle to move to test drag tails and simulations. After confirmation, save the dependency on `.lh` prefab and material, texture Map, mesh and shadow; use the word "continue to change" to keep the previous version when local modifications are required.

<span id="38-天空盒生成"></span>

### 3.8 Sky Box Generation

The sky box can be created with a text description or a style reference map of 2:1 panorama. The description should cover the sky colour, cloud cover, weather, horizon, lighting and the environment as a whole, and select the resolution of atmosphere, service generation, mass and 1024 x 512, 2048 x 1024 or 4096 x 2048.

As shown in figures 3-12, when generated, the view should be rotated in a preview of the sphere, examining the left and right seams, tops, bottoms and horizons, rather than just looking straight ahead.

![Figure 3-12](/zh/3.4/basics/developmentenvironment-aigcworkbench-3-12.png)

(Figures 3-12)

Before applying, it is recommended to open a stand-alone presentation, save the panoramic PNG and associated sky, return to the main editor to check the end effects and save the scene. The sky box is not generated automatically to complete all environment configurations; the environmental light baker needs to be executed separately as required by the project.

<span id="4典型创作流程"></span>

## 4. Typical creative processes

<span id="41-从想法到可交互的-3d-角色"></span>

### 4.1 From thought to interactive 3D roles

In robotic roles, for example, the workstation can combine model production, bone binding, motion production and sceneing into a complete workflow:

1. Generates a role-effect map from text or prepares an existing character original.
2. Select the text, single chart or multiview to generate a 3D model based on the need.
3. The model structure, material and face count are checked to automatically bind the bone to the model.
4. Generates a role action from an action library, video or text, and redirects it to the target model.
5. Imports the model into the LayaAir project and puts it into the scene.

When models, bones and movements are completed, the role is placed on the real project scene, as shown in figure 4-1.

![Figure 4-1](/zh/3.4/basics/developmentenvironment-aigcworkbench-4-1.png)

(Figure 4-1)

6. Jean. LayaAir Agent combines the current scene, node and resources through MCP Creates animation control script, interactive buttons and event logic.
7. Run the scene, check the action switch and interactive effects, and continue to adjust the resource and code.

A developer allows an intelligent body to create animated control script for the current robot and to add buttons that can be changed to different actions. The smart body combines scenes, node, script and resources, mounts script, creates buttons and connects events by MCP; the interactive effects of running are shown in figure 4-2.

![Figure 4-2](/zh/3.4/basics/developmentenvironment-aigcworkbench-4-2.png)

(Figures 4-2)

This process is suitable for quick role prototypes and validation games: developer can first turn ideas into running and interactive prototypes, then improve resources around actual experience. AI The results of the production still need to be manually checked and should not skip the monitoring of model structures, bones, animations, script and performance.

<span id="42-从创意到特效图集"></span>

### 4.2 From creativity to special effects

1. Select a template to generate, frame a picture or program 2D particles according to available material and control requirements.
2. Sets the text description, reference diagram, keyframe sequence, phase time-consuming or particle parameters.
3. Main visual and critical phases are identified before video or sequence frames are generated.
4. A partial reworking of individual phases or particle parameters to avoid unnecessary overall redecorating.
5. Tailored transparency edges, compact sequences and previews of anatlas animations.
6. Export resources to check play speed, texture occupancy and actual performance in the project.

<span id="5通用操作流程"></span>

## 5. Universal operating processes

1. Select a 2D or 3D, and select a specific resource tool.
2. Enter a description as required by the tool and add reference files such as pictures, videos or models.
3. Submit tasks after checking the generation parameters, projected costs and output specifications.
4. Pending completion of the task and preview of the results; checking the current results and manually moving to the next stage if the process is "pending confirmation".
5. Export or download the results after confirmation that they meet the requirements and check the end effects in the LayaAir project.

Generating, confirming and saving are different steps. When you see a preview or progress of 100%, you still have to check and save the file; saving failure is not the same as creating a failure, and the creation task should not be submitted again immediately.

:::note[Versions and cost statements]
Model names, actions and volume of sound, generation of credits, input limits and interface entrances are updated with the service. These data are not used as permanent fixed rules. For practical use, please refer to the workstation interface and AI.
:::

<span id="6查看完整教程"></span>

## 6. Viewing the full curriculum

[LayaAir AI Specialized teaching web page](https://ai.layaair.com/index.html#/docs) Provides a step-by-step instruction programme for the functions of the workstation, as well as historical records, fees and frequently asked questions. It is recommended to enter from the first page of the course and to use left side. AI Create workstations) Directory selects specific tasks.

- [Accessing the Academy LayaAir AI](https://ai.layaair.com/index.html#/docs)
- [View desktop installation and opening](https://ai.layaair.com/index.html#/aigc-overview)
- [Open the online creative workstation](https://ai.layaair.com/studio/index.html)

<span id="61-相关文章"></span>

### 6.1 Relevant articles

- [LayaAir 3.4.2 Heavy pounds public: completely new AI Creative workstation, allowing AI deep game development to develop the entire process](https://mp.weixin.qq.com/s/DTNoDHovqzlmMy3vrkt7Hw)
- [No modelling! AI One key generates 3D characters and actions and automatically encodes interactions!](https://mp.weixin.qq.com/s/5KyzHn_HAvUdRuQy9FfbiQ)
- [LayaAir 3.4.3 public: engine and AI capability continues to upgrade](https://mp.weixin.qq.com/s/KWIfWDzA7K4e1eP21YyOeg)
- [AI Capability upgrade! Support for Spine skin change, video action extraction and application to 3D models](https://mp.weixin.qq.com/s/g6jIKXGBRSeoM1vMlMGnmA)
