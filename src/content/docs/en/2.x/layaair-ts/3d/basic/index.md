---
title: "Zero Foundation Understanding the 3D Game Development Foundation"
description: "LayaAir 2.x tutorial on Zero Foundation Understanding the 3D Game Development Foundation."
slug: "layaair-ts/3d/basic"
---

Author ：charley        Date ：2019-11-06

 The biggest obstacle to learning is the unknown, such as the fact that 18 weapons are not recognized in front of you, and talk about how the 3D game was developed. Moreover, it was a very high-threshold job. 

 At the very least, we need to know what the foundations of the 3D world are, and then learn from the official files on a case-by-case basis. 

[TOC]

### I. Scene and camera

The scene is the 3D world in the game, where all objects, including cameras, can be added to the scene.

And the camera is the eye of the 3D world, and through the camera, the player sees the 3D world in the game and the objects in the scene.

So, at least one camera is needed.

![](/zh/3.0/basics/3d-beginner-1-1.png) 

When we write the code for 3D games, you have to add 3D scenes to the stage and 3D cameras.

Cameras can be the only ones in 3D scenes, or they can be placed on multiple cameras, such as window change panels appearing in 3D scenes, or multiple cameras when some of the same screen requirements for battle games are present.

![Figure 2](/zh/3.0/basics/3d-beginner-1-2.png) 

Here, by the way, the camera has both visual and transect effects. The 3D camera of the LayaAir engine is by default a visual mode, which simulates the visual effects of the human eye, and it's very small.

![Figure 3-1](/zh/3.0/basics/3d-beginner-1-3.png) 

 The orthopaedic is not perceptive and is often used in some 2D-mixed games or model viewers, etc. 

![Figure 3-2](/zh/3.0/basics/3d-beginner-1-4.png) 



### II. Coordinates and coordinates

The coordinates are one of the foundations of the 3D space world, and there is nothing to do without coordinates, mobile cameras, positioning, drawing graphics, etc.

In studying LayaAir 3D, we need to know two coordinates, one for position and the other for UV.

Before we know about these two coordinates, we will first introduce the direct corner coordinates of Space Cartesian.

The direct corner coordinate system of the space cartesian is composed of three vertical axes of Xyz, which pass through the same original point.

![Figure 5](/zh/3.0/basics/3d-beginner-2-1.png) 

Where the two axes of the system of coordinates are in the same direction, the coordinates are divided into the left-hand and right-hand coordinate systems because the third axis is in the opposite direction.

Both of these coordinate systems are not good or bad and are used more widely, such as the left-hand system for engines like Unity, and the right-hand system for engines like LayaAir. It is therefore necessary to understand what is left-hand and right-hand-coordinate, and the difference between the two.

The two 3D coordinates are named separately by their right and left hands in order to facilitate the memory of the three fingers in the direction of the three axises, thumbs, index finger and middle finger, respectively, using the direction of the left hand and right hand.

Whether on the left hand or the right hand, let us remember that the thumb is directed in the direction of the x axis, the index finger is directed in the direction of the y axis and the middle finger is directed in the direction of the z axis.

Now, we look to the screen and prepare our hands for shape. Point the index finger of the right and left hand (the y-axis) towards the sky (in the room, the ceiling) and then push the middle finger (the direction of the eye as it stands) forward (the direction of the eye as it looks in the direction of the standing). The middle finger of both hand should be 90 degrees vertical with the index finger. Then, the thumb (x-axis) and the index and the middle finger are 90 degrees vertical. You can refer to the hand gesture below.

![Figure 4](/zh/3.0/basics/3d-beginner-2-2.png) 

> There are different accounts and descriptions of the left-hand coordinate system in the network, and if the image and axle are different from the description in the present, it is usually from the camera angle, and it is easy to learn that LayaAir understands memory by reference to the present.

When set, we find that the x axis is in the opposite direction when the z and y axes are in the same direction. This is the difference between the left and right hand coordinate systems. The uniity of the LayaAir engine is the reverse of the X axis to automatically match the LayaAir engine. So, direct editing in the unity, then in the LayaAir engine, no manual conversion of coordinates is necessary. If the developers must manually adjust coordinates in the LayaAir engine project, then it is necessary to note the difference between the left and right hand coordinates in the direction of the x axis.

Once we've got the coordinates, we'll get the top. The top is understood to be the location of any of the Xyz coordinates in the 3D space, but the top contains not only coordinates, but also UVs, lines, colors, etc. We'll continue to understand UVs.

UV is actually the coordinates, and the complete term is UVW (which is indicated by three letters since Xyz is already occupied by the top coordinate axis), which is the horizontal direction of the screen, V is the vertical direction of the screen, W is the vertical direction of the monitor surface, and so far the general game is not developed, so we usually call it UV.

The UV coordinates are a 2D plane coordinates, which can be used for model textures, etc. (also mentioned when the textures are presented later).

![Figure](/zh/3.0/basics/3d-beginner-2-3.png) 

UV coordinates' pegs are right and down the UV coordinates's coordinates' direct direction. The range of values is 0-1. No matter how many pixels are in the texture picture, the top of the model data derived from the 3D artwork software corresponds to the MV coordinates's textures to ensure that the sampling is correct when rendering.

![Figure](/zh/3.0/basics/3d-beginner-2-4.png) 

 As opposed to the UV coordinates, which ultimately will be a pixel point on the texture to be attached, there is no constant unit of measure at the top, the smallest unit being the point, whether real or 3D, is a basic abstract concept, and he represents a single individual, which can be unlimited or small. So, the point can be either a pixel or a base unit of any unit, such as 1 mm, 1 nanometer, or 1 kilometer. The unit of measure used between the final top point is usually set by 3D in combination with the game design, and the number of units used in 3D in fine art is more rice. So the procedure is set in harmony with the units set for fine arts, otherwise it will cause too large or too small visual effects, which are not in line with the design. 



### III. Triangular, grid, model

Models are the basis of visible objects in 3D games, such as people, houses, trees, mountains, rivers, etc., and almost the vast majority of visible objects are model-based.

To get a better idea of models, we start with the triangle plane, which is made up of three tops, the only basic polygon that the card can handle. One important reason for seeing the triangle as the most basic polygon is that the triangle of three dots must be on the same plane, while the polygon of four or more dots is in three-dimensional space, not necessarily on the same plane.

The grid, which is made up of a triangle or multiple triangles, is the basis for the construction of the model shape. In the LayaAir engine, the condensed data of the tops of the triangle that make up the various graphic shapes, as well as the index data of the triangle, are the grid, so the grid is invisible when the game is running, and the next diagram is the grid that uses pixel-wilds to express the model.

![Figure 7](/zh/3.0/basics/3d-beginner-3-1.png)

The models are made up of grids (Mesh) and material (Material). There are too many materials to expand. We can sort out the following relationships from three-dimensional graphic shapes, based on grids, and grids on triangles. The more triangles, the more detail the models can perform. The next figure is exactly 4000 and 4,000 and 400. The details are rich, often called fine models, and the less detailed ones are called simple models.

![img](/zh/3.0/basics/3d-beginner-3-2.png) 

The use of precise or simple models requires research and development techniques that combine the overall effect and the unbearable pressure of the hardware performance of the game to present a demand to the art, where mobile end H5 and small game and hand-walking APP standards can be kept equal.



### IV. Materials

The grid is just three-dimensional data, as we have said before, and the grid is not visible in itself. How can you see, it needs material.

By definition, materials are material properties. For example, wood and metals, glass and hair, different material properties can vary markedly in terms of roughness, lightness, reflection, transparency, color, texture, etc.

Depending on the difference between these objects, we can divide the material into many categories, and the materials supported by the LayaAir engine are classified as model material, sky material, tug tail material, particle material. (The sky, tug tail, particles are not mentioned, we first describe model material.)

![Figure](/zh/2.x/layaair-ts/3d-basic-9-1-0d4ebee1.png) 

The model material of the LayaAir engine can also continue to be divided between light (BlinnPhongMaterial), unlightable (Unlit Material), special effects (EffectMetterail), PBR standard material (PBRStandardMeterial), PBR high light material (PBRSspecial Metal), and Water Materials (WaterPrimary Metal).

The BlinnPhong material is the standard sensory material to be used by default, while the Unlit Material material is the opposite and is not affected by light and shows only the appearance of the image effects of the original picture.

 The left of the figure below is the effect of the light (BlinnPhongMaterial) after the light. The right of the figure is the effect of the Unlit Material (Unlit Material) after the same light.

![Figure 9](/zh/3.0/basics/3d-beginner-4-1.png)  

 The special effects material (Effect Materail) is a material that produces a visual visual effect of light without external light and is often used in the production of special effects. The visual effects are shown in the figure below. 

![Figure](/zh/3.0/basics/3d-beginner-7-1.png) 

 The PBR material is a Physicallly Based Rendering material that simulates the physical patterns of the natural world to make the 3D model more realistic, close to or restores the material in the real world. For example, the drums in the following graph use PBR material. 

![Figure](/zh/3.0/basics/3d-beginner-4-2.png) 

In the LayaAir engine, PBR material is divided into two main categories: PBR standard material (PBRStandard Material) and PBR high-light material (PBRSpecural Metalial). The PBR standard material is a PBR material expression for metal flow, and PBR high-light material is a PBR material expression.

 WaterPrimary Metal is a material that can be used to construct water properties, such as surface reflections and vortexs. The following graphs show:

![Figure](/zh/2.x/layaair-ts/3d-basic-9-5-f9f043ae.png) 



### V. Textures, stickers, facials

Texture is the appearance of the surface of the object in the form of a 2D bitmap. The following is the texture of the 3D surface of the instrument.

![Figure](/zh/3.0/basics/3d-beginner-5-1.png) 

A simple and general understanding of the pixmap is the process of putting the texture 2D to the 3D grid. The process of mapping the UV coordinates of the 3D toppoint to the 2D texture is done by the engine, with the developers calling API directly to set the texture for the material. The left side of the figure below is for the texture only, without the effect of the peg. The right side of the chart is for the fined effect of the texture.![Figure](/zh/3.0/basics/3d-beginner-5-2.png) 

We can see from the effect maps that, while the grid and the material can be shown in the 3D game scene, they're not pegged to the material, they're not texture, they're not texture, they're just colored color models with different textures. Textures make a real rich look. So texture is also an important knowledge point, and if it's developed, it's a lot to describe.

When we introduce this, we can begin to understand the difference between texture and the peg. But, in many cases, when a document or oral communication is made, the texture used for the pegs is called a peg. So we should understand that the pint is a proxy fingerprint in some applications.

 The reason for putting the facials together in textures is that when you do not understand the 3Ds, many people have a misperception that they have a 2D texture in 3D space. In fact, even a single triangle in 3D space can form a grid that can set the material, that is a model. So the facials are essentially the same as any other polymorphous model. In the next picture, the meadows we see in 3D space are actually the patches of the grass-land material. 

![Figure](/zh/3.0/basics/3d-beginner-5-3.png) 

### VI. Lights, shadows, reflections

The light source is an essential component of the 3D scenario, and the grid and texture determine the shape and appearance of the object, while the light can light, generate shadows, influence the environment and the color, brightness, atmosphere, etc. of the 3D model.

Lights in 3D are light, and other sources, such as fluorescent, environmental light, are light-activities rather than light-sources. There are three types of light in 3D, parallel light, pointlight, SpotLight, and the LayaAir engine not only support any type of light but also the addition of multiple different types of light in the same setting.

Parallel light is a light that simulates the nature of the sun. The light comes from an infinity of places, and the light from the source is always parallel and non-decompression. The engine can be set in the direction of the light source and be used to light the whole landscape.

![Figure](/zh/3.0/basics/3d-beginner-6-1.png) 

The light is a light source that is centered around a light source, which is launched around it, and which is located somewhere in 3D space. It has a range of exposures and half of the path of decay, similar to the way in which it is produced in reality, such as candlelights, bonfires, home-based electric lamps. Outside the light, it is in the dark.   

![Figure](/zh/3.0/basics/3d-beginner-6-2.png) 

The spotlight is similar to the dotted light, and it is located in a location in 3D space, with a range of exposures and a half-way path, but, unlike the no-directional dots that spread around it, it has a light-source orientation and is a light source with a conical angle, similar to the actual light-source effects of a flashhole, stage spotlight, etc.

![Figure](/zh/3.0/basics/3d-beginner-6-3.png) 

Shadows are created by light-lighting models, and real-time shadows change with light angles, light intensity, model position, and so on. They create a stronger sense of stereos and authenticity. 

![Figure](/zh/3.0/basics/3d-beginner-6-4.png)  

 Reflecting light is the light-effects of reflection from the light source in the direction of a 3D model. To simulate natural reflections, the engine uses different light models for reflections depending on the material, for example, the BlinnPhong material uses diffuse reflection and mirror reflection models. Let's briefly understand the difference. 

![Figure](/zh/3.0/basics/3d-beginner-6-5.png)

In the engine, the general reflection is mainly a crude optical reflection of the rough and flat surface of the simulated material, which is completely smooth and non-glossy, and when the light source hits the material, it displays a dissociative reaction from the departure.

The mirror reflection in the engine is used to simulate the optical reflection effect of smooth horizontal surfaces, which is a directional reflection, which is reflected in the direction of the mirror plane with the angle of the angle of the direction of entry. The desired high-light reflection material is completely smooth, like a mirror. The mirror reflection is often used for the visual effects of flashing light and produces bright spot-like flares, so the mirror reflection is sometimes called mirror heights, and if the LayaAir text refers to high-light colours or high-light patches, we need to understand that this is the high-light color and high-light-painting charts for mirror reflections.

Based on the optical phenomena of diffuse reflection and mirror reflection, the engine uses a number of light models to simulate the reflections in natural light. This section opens a bit. For the time being, there is a preliminary understanding. We continue to learn about some other light-related concepts.



### VII. color-based light, environmental light, fluorescent light, photogram

The last subsection is about 3D lights and the light that is associated with the light. It's still about the light, but it's not about the light, it's just about what looks like some of the effects of the light. We'll know about some of the other light in the LayaAir engine, one by one.

The first is coloured light, which allows the material itself to have light effects, which is a sense of light that is simulated through colouring, and which is not produced by light, such as the special effects described above. The spontaneous light effects of this kind do not affect the surrounding environment and other models, but are influenced by back colours.

![Figure](/zh/3.0/basics/3d-beginner-7-1.png) 

The environment light is similar to the global color filter. The white colours, even without light, are brighter in the scene. To show the darkness of the day, you can add some dark environmental light colours. Or to show the night vision mirrors, etc., they can be set through the environment light.

![Figure](/zh/3.0/basics/3d-beginner-7-2.png) 

Panlight is a latent effect in the LayaAir engine. Even without light-source exposure, it can produce a similar photo-dizzer effect.

![Figure](/zh/3.0/basics/3d-beginner-7-3.png) 

 A light image is a picture-based simulation of the visual effects of the game scene and a pseudo-visual effect that is commonly used in the game to save performance. The light effect in the image below is not achieved by the light, but by the light. 

![Figure](/zh/3.0/basics/3d-beginner-7-4.png) 



### VIII. Shader

Shader is called a colourer, and Shader is essentially a program that operates on GPU in the GLSL color language (in several color languages, based on WebGL only in GLSL language) to tell graphic software how to calculate and output images. Shader is divided into two main categories: the top colorer and the snippet colourer (also called the piece colorer).

The top colourer is the program used to process top-point data, such as top-point coordinates, French lines, colours, and texture coordinates. It is used at each top point to convert geometric graphics (e.g. triangles) from one position to another, for example, for top-point conversion, texture-coordinate generation, texture-coordinate conversion, etc.

 Snippet colourer is used to calculate and fill the colours of each pixel, so it is also called pixel colourer. It can be used for value-pluging operations, texture access, texture applications, fog, color computing, etc. 

 LayaAir provides custom Shader functions that allow developers to achieve functions or effects that are not provided by engines. Shader achieves a certain threshold, and the newcomer does not have to hurry to study this, but has to have a basic understanding. 



### Nine, the sky, the particles, the tails

The concept of a model is based on grids and materials, and all visible shape objects are models. But, depending on the ease of use developed, engines will further encapsulate some of the commonly used functions, which this section will continue to describe, such as the sky, particle systems and tailings.

The 3D sky that LayaAir simulates provides two ready grids, one of which is a cube grid called SkyBox. The other is a sphere grid known as SkyDome, which can be called a sky sphere or a spherical sky, and of course, the developers can define other sky grids.

The sky, based on a cubic grid, is formed with six seamlessly connected textures, similar to boxes that open up the floor. For example, the textures below.

![Figure](/zh/3.0/basics/3d-beginner-4-3.jpg) 

The sky of the spherical grid is formed with a texture liner that allows identical visual effects to be made in comparison to the sky box, but the spherical grid has more peaks than the sky box, and the performance is naturally more expensive. If there is only one technical formula that can be used for skyball, it is recommended that the sky box be used.

In addition, the differences in the use of the two 3D sky technology programmes are also related to materials, with the LayaAir engine carrying a Sky Box (SkyBoxMetterial), which corresponds to the grid of the Sky Box, and the Sky Ball using either the SkyProcedural Metal, which does not require a picture, or the model material because the sky is not light-affected and preferably non-luminous.

![Figure](/zh/2.x/layaair-ts/3d-basic-12-1-21731ff6.png) 

Particle systems are a group of scattered micro-objects that can achieve more dynamic effects, such as flame, smoke, explosion, running water, by allowing these tiny objects to move according to some algorithm. The particle system is not a drawing form, but an animation method, and the particle system is used to control them over the life cycle of particle creation, motion, change, and disappearance. The particle system of the LayaAir engine includes several components, such as particle launchers, particle animations, and particle recoupers.

![Figure](/zh/3.0/basics/3d-beginner-4-6.png) 

Drag tails, which, by their name, are used for the same effect as drag tails, are often used to wear strip 3D effects, such as a knife tow tails, and drag tails in the action tracks of a cool ball game.

![Figure](/zh/3.0/basics/3d-beginner-4-7.png) 



### Ten, 3D physical system, 3D animation system

The 3D physical system calculates gravity, motion, rotation, collision feedback, etc. by simulation of real physical properties, and the LayaAir engine has a bullet 3D physical engine.

Animation is an integral part of an interactive game. The LayaAir engine supports the use of material animations, just body animations, camera animations, and bone animation types. 

Of these, material animations are animations that change the color of the material and the way it is pegged.

Animation is also called animation. It is based on the material, which rotates, scales, moves, etc., to the model without changing the top of the model. It is often used in conjunction with animation.

Bones animated drawings are also known as monstrosity animations, which are mainly animated by changing the top of the model. 

Animation of a camera means an animation effect by changing the location of the camera.



### 11, 3D basics of commonly used mathematics

In the previous 10 sections, we had a basic conceptual understanding of 3D games and graphics. Finally, we have a few basic concepts that are common to 3D mathematics. For example, vectors, matrices, Eurasia, quadratic numbers, rays, sieges.

#### 1, vector

 Both size and direction are called vectors (the physics is called vectors) and vectors, for example, 2-D, 3-D, 4-D. The vector corresponds to quantity (the physics is called markers), which is a size without direction. Some articles interpret numbers as a 1-D vector, whereas the vector we usually refer to is 2-D or more dimensions, not one-dimensional. 

In the LayaAir engine, examples of containment methods for 2-D, 3-D, 4-D vectors are Vector2 (1, 2), Vector3 (1, 1, 3), Vector4 (1, 2, 3, 0.5). However, the Vector method for the LayaAir engine covers not only vectors, but also top-point coordinates, or colours. For example, the original coordinates Vector 3 (0, 0, 0), colours Vector 3 (0.6, 0.6, 0.6), Vector 4 (0.9, 0.5, 0.1, 1).

Mention vectors, and then follow the vectors, and we divide a vector into the sum of the vectors in several directions, which are called the vectors of that vector (also known as vector projections), for example, a vector coordinates u (5,10), the decomposition coordinates w1 (5,0) and w2 (0,10) are the vector coordinates. In the engine, we can also see vector elements as the fractions, e.g. Vector 3 (0.6, 0.6, 0.5), and there are three fractions, 0.5 of which is called the third fraction of this vector.

#### 2. Matrix

In online algebras, the matrix is a rectangular array organized in the form of rows and columns. If you define a vector as a one-dimensional array, the matrix is a two-dimensional array. Here, do not interpret a two-dimensional dimension as a two-dimensional array, which refers to rows and columns forming a two-dimensional dimension. It is understood from the perspective of arrays that a vector is a number array, and a matrix is a vector array.

The matrix is a direct description of the position in graphic API. The LayaAir engine provides a three-by-three-by-three rotation matrix, Matirx3x3() and 4x4 variant matrix, Matrix4x4(4), which can be used to scale, rotate and scale calculations.

#### Three, Eurasia, four dollars

Eura Corner and quadragon are mathematical methods for rotating calculations, and the matrix that has just been presented can also be used for rotating calculations. In contrast, 3 x 3 rotation matrices require 9 numbers, the Eura Corner requires only 3 digits (3-dimensional vectors), and the four-digit number (4-dimensional vector) is obviously much lighter.

#### Four, rays

The ray is a straight line that has an unlimited extension of only one endpoint, and the ray in the Layair engine Ray is a data object with two attributes: the starting point and the launch direction. It is often used for base collision detection and also for mouse pick-up.

#### Five, the siege

The encirclement is used for visual detection calculations. The basic idea is to replace the structurally complex encirclement with a slightly larger and simple-structured encirclement, which, when tested, is more efficient. For example, once the encirclement is detected, it is invisible, whatever the model of the encirclement is.

#### 

### In the end

LayaAir has already provided a large number of engine files on the engine network, especially 3D documents, examples of DEMOs and API profiles. However, some developers have been unable to do so when learning 3D, and this more basic introductory document should have covered most of the underlying concepts. It is hoped that you will have an enlightenment, further learning about the use of engines, and a focused in-depth study of concepts that are not fully understood from this paper.

This document is intended to cover as many basic concepts as possible as a basic entry document, but in order to maintain the continuity of the writing logic, some basic concepts, such as the French line, the eight-fork tree, and the Q-coordinates, are not fully presented. Developers can buy basic graphics books or find suitable articles in search engines to supplement the lessons as much as possible in the course of learning from the web files, if they encounter strange words.



## This paper appreciates

If you think this paper will help you, welcome the author, and you are inspired by the fact that we are the driving force behind more quality documents.

![wechatPay](/zh/2.x/wechatpay-e161a9be.jpg)
