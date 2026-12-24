---
title: "CPU particle system"
slug: "ide/layapackage/enterprise/cpuparticle"
---

CPU I don't know, party system. GPU Partical system flexible, but CPU Particle system applies to a wider range of hardware and can provide better support for mobile phones or old devices. CPU It's not as good as it looks. GPU particle system 。

In LayaAir-IDE, open the package manager and install the CPU particle system.

![0-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-0-1.png)

(Figure 1)

After importing the plugin, add the CPU particle in Hierarchy panel, as shown in figure 2.

![0-2](/zh/3.2/ide/layapackage-enterprise-cpuparticle-0-2.png)

(Figure 2)

The 3D particles in LayaAir consist of three parts: particle system, particle rendering, particle coloring.



<span id="一粒子系统"></span>

## I. Particular system

Particle system (Particle System) contains a global picture that affects the system. Most of these applications are used to control the initial state of newly created particles.

<span id="11-通用"></span>

### 1.1 Universal

<span id="111-参数说明"></span>

#### 1.1.1 Description of parameters

A generic module for particle system, as shown in figure 1-1, is used to set the basic setup for particle system. This module is an inherently indisable module. The module defines some of the basic parameters of the column 's duration, circulation, speed of launch, size, etc. at the time of the initialization of a particle.

![1-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-1-1.png)

(Figures 1-1)

`运行时长`: Particle system The duration of continuous particle launch, or the possibility of multiple particle launch during a cycle period, at which time the particle ceases to be launched.

`Loop`: After ticking, partele system starts again and continues to repeat loops at the end of the duration.

`延迟开始`: Delay before the system starts to launch after commissioning.

`Lifetime`: Control the life cycle of each particle, that is, how long after the particle has occurred.

`起始速度`: The initial velocity of each particle in the appropriate direction.

`起始大小`: The initial size of each particle, if you want to control the size of each axis separately, enable the option of "Sizing the size of the XYZ axis separately".

`起始旋转`: The initial rotation angle of each particle. If you want to control the rotation of each axis separately, the option of "Control the rotation of the XYZ axis separately" is enabled.

`起始颜色`: The initial colour of each particle.

`重力影响`: Sets the physical gravity value. Zero closes the gravity.

`模拟空间`: Control of particle motion is in the local space of the parent object (move with the parent), in world space or relative to the custom object.

`模拟速度`: Adjust the entire party speed update.

`缩放模式`: The scale mode for controlling particles. Local applies only to particle system changes to scale, ignoring any parent level. The Shape mode applies scale to the start of a particle, but does not affect the size of a particle.

`最大粒子数`: The maximum number of particles in a system. If the limit is reached, some particles are removed. If set to 1, the particle system will eject particles one by one.

`自动播放`: If enabled, parte system will start automatically when the object is created.

`自动随机种子`: Each play will be different after it is enabled.

<span id="112-参数模式"></span>

#### 1.1.2 Parameter model

When adjusting parameters, a particle curve editor is sometimes used, which supports the setting of a curve that changes part of part of the parte system over time. The default is in constant form, clicking on the lower arrow button of the perfect box right side, so you can select the editing form:

![1-2](/zh/3.2/ide/layapackage-enterprise-cpuparticle-1-2.png)

(Figures 1-2)

`Constant`: Sets the constant value of the product, which does not change throughout the life cycle of the particle.

![1-3](/zh/3.2/ide/layapackage-enterprise-cpuparticle-1-3.png)

(Figures 1-3)

`Curve`: Switches to curve editing, clicking on a curve box opens the curve editor and edits a curve chart with the value of the curve over time.

![1-4](/zh/3.2/ide/layapackage-enterprise-cpuparticle-1-4.png)

(Figures 1-4)

`双曲线间随机`: Select random values at the upper and lower limits of a given point in the life cycle, when using two curves to set the value of compliance over time.

![1-5](/zh/3.2/ide/layapackage-enterprise-cpuparticle-1-5.png)

(Figures 1-5)

`双常量间随机`: Sets the range of property values by two constants, where the actual values vary randomly over time.

![1-6](/zh/3.2/ide/layapackage-enterprise-cpuparticle-1-6.png)

(Figures 1-6)



<span id="12-发射"></span>

### 1.2 Launch

The rate and time of the launch of the party system will be affected by the level of production in this module. When a new partele system is created, the launch module will be enabled by default.

![2-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-2-1.png)

(Figure 2-1)

`随单位时间产生的粒子数`: Number of particles per second fired.

`随单位距离产生的粒子数`: The number of particles per mobile distance unit fired, a model that simulates the particles actually produced by the movement of the object (e.g. dust left by the wheels of the mud road).

`爆发`: An outbreak is an event that produces particles. It is allowed to launch particles at a specified time. Multiple clusters of flashpoints can be set, each modified at a time, the minimum number of particles and the maximum number of particles.

![2-2](/zh/3.2/ide/layapackage-enterprise-cpuparticle-2-2.png)

(Figures 2-2)

`时间`: Set the time to launch an outbreak particle (particle system seconds after the play starts).

`数量`: Set the value of the number of particles that may be launched.

`Cycle Count`: Sets the value of the number of times an outbreak is played.

`间隔`: Set the value of the interval (in seconds) that triggers each outbreak cycle.

`概率`: Controls the probability of particles being generated by each outbreak. Higher values produce more particles for the system, while the value 1 ensures that the system produces particles.



<span id="13-形状"></span>

### 1.3 Shapes

Shape profile defines the shape of the launch volume and the rest of the module will differ according to the shape chosen by the developer. LayaAir provides the shapes of a cube, a ball, a cone, a circle, etc.

![3-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-1.png)



(Figure 3-1)

<span id="131-立方体"></span>

#### 1.3.1 Cubes

Cube shapes that allow all particles to be launched in a single direction, and that allow for a good simulation of the effects of rain- and snow-like particles.

![3-2](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-2.png)

(Figures 3-2)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.

`发射于`: Select the portion of a cube that ejects particles.

<span id="132-球半球"></span>

#### 1.3.2 Balls, hemispheres

The shape of the ball, which is capable of launching particles on all sides. The ball has the same property as the hemisphere.

![3-3](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-3.png)

(Figures 3-3)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.

`Radius`: Circle radius of shape.

`半径厚度`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`弧形`: This is used to determine the range of angles that form part of a complete circle. The area where the particles are launched is affected, 360 means that the particles can be launched outward in all directions.

<span id="133-圆锥"></span>

#### 1.3.3 Cones

A cone, so that particles are drawn from a point to a circle like light from a flashlight.

![3-4](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-4.png)

(Figures 3-4)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.

`Radius`: Circle radius of shape.

`半径厚度`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`角度`: The cones have an angle at their top. A cylindrical is created at 0, and a cylindrical at 90 degrees.

`弧形`: This is used to determine the range of angles that form part of a complete circle.

`长度`: The length of the cone. This option applies only when the " launched on " profile is set to " volume ".

`发射于`: The cone emits the particle part.

<span id="134-圆"></span>

#### 1.3.4 Circle

The particles are launched evenly from the centre or edge of the circle. The particles move only within the plane of the circle.

![3-5](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-5.png)

(Figures 3-5)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.

`Radius`: Circle radius of shape.

`半径厚度`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`弧形`: This is used to determine the range of angles that form part of a complete circle.

<span id="135-圆环"></span>

#### 1.3.5 Rings

Circle shapes, ejects particles from the ring. The particle moves from the ring to the outside.

![3-6](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-6.png)

(Figures 3-6)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.

`Radius`: Radius of the main circle.

`半径厚度`: The size of the particles launched. The value 0 is for particles launched from the outer surface of the shape. The value 1 is for particles launched from the entire volume. The values between the two will use a percentage of the size.

`弧形`: This is used to determine the range of angles that form part of a complete circle.

`圆环半径`: Width of ring, bruising of outer circle.

<span id="136-边缘"></span>

#### 1.3.6 Margins

Launchs particles from the line segment. The particles move up (Y) in the direction of the object of the launcher.

![3-7](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-7.png)

(Figures 3-7)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.

`Radius`: This radius is used to define the length of the edge.

`半径模式`: Defines how particles are generated along a radius. Random means that particles are produced randomly along a radius. Loop means that particles are generated along a shape in a radius sequence and return to the starting point at the end of each cycle. PingPong The same is basically the same as Loop, where the difference is that each cycle occurs in the opposite direction to the previous cycle.

`半径扩散`: Dissociation intervals of particles can be generated along a radius. For example, a value of 0 means that particles are allowed to be generated at any location along a radius and a value of 0.1 means that particles are generated only at 10% intervals along a radius.

`半径速度`: Speed at which launch position moves along radius.

<span id="137-网格网格渲染"></span>

#### 1.3.7 Mesh, mesh rendering

Mesh shape, ejects particles from any of the mesh shapes. Mesh renderings are similar to mesh. The only difference is that mesh is the choice of the mesh filter Mesh shape, and mesh rendering is the choice of the mesh Renderer with the skin.

![3-8](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-8.png)

(Figures 3-8)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.

`Mesh`: Select the Mesh mesh resource.

`类型`: Specifies where to launch the particles. Vertex means to launch the particles from the top, Egg means to launch the particles from the edge and Triangle means to launch the particles from the triangle.

`Mode`: Specifies how to select the mesh position for each new particle. For particles to select random locations, choose Random; for each new particle to be launched from the next top in the mesh, choose Loop; PingPong similar to the Loop mode, but will rotate along the mesh top after each cycle.

`单材质`: After ticking, you can set the sub-mesh index.

<span id="138-矩形"></span>

#### 1.3.8 Rectangular

Fires particles from a rectangle. The particles move up from a rectangular.

![3-9](/zh/3.2/ide/layapackage-enterprise-cpuparticle-3-9.png)

(Figures 3-9)

`方向对齐`: This setting is used if you want to simulate large car paints that fly out of the body during a collision.

`随机化方向`: Mix the particles in a random direction. This setting does not work when set to 0. When set to 1, the particles are entirely random.

`球面化方向`: Mix the particles in the direction of the sphere and move from their transformation centre to the outside. This setting does not work when set to 0. Set to 1 when the particles are left from the centre (the same behaviour as when the shape is set to the ball).

`随机位置`: Moves particles in random quantities until the specified value is reached. This setting does not work when the property set to 0. Any other value applies randomity to the particle generation position.

`Position`: Application of a deflection to launcher shapes that generate particles.

`旋转`: Rotating particle launcher shape.

`Zoom`: Resize particle launcher shape.



<span id="14-生命周期"></span>

### 1.4 Life cycle

The module defines the property within the life cycle of the ejected particle.

![4-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-1.png)

(Figure 4-1)

<span id="141-速度随生命周期变化"></span>

#### 1.4.1 Speed changes over life cycle

![4-2](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-2.png)

(Figures 4-2)

`direction`: Linear velocity of particles on X, Y and Z axes.

`Space`: Specifies whether the X, Y and Z axes refer to local or world space.

`径向`: The particle is far from/to the centre.

`速度修正`: Apply a multiplier to the velocity of particles in/round the current direction of movement.

<span id="142-限制速度随生命周期变化"></span>

#### 1.4.2 Restricted velocity changes with life cycle

![4-3](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-3.png)

(Figures 4-3)

`Separate Axes`: Split the axis into separate X, Y and Z fractions.

`限制`: Set velocity limits for particles.

`抑制`: The rate of reduction of the particle when the velocity exceeds the velocity limit.

`阻力`: Linear resistance to particle velocity.

`乘以大小`: Larger particles will be more affected by resistance factors when this program is enabled.

`乘以速度`: With the introduction of this property, faster particles will be more affected by resistance factors.

<span id="143-继承速度"></span>

#### 1.4.3 Speed of succession

![4-4](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-4.png)

(Figures 4-4)

`Mode`: Specifies how launcher speed should be applied to particles. Initial indicates that each particle will be born at the speed of a launcher and that any change in the speed of the launcher after its birth will not affect the particle. Current indicates that the current speed of the launcher will be applied to all particles on each frame, for example, if the launcher slows down, all particles will slow down.

`曲线乘数`: Proportion of launcher speed that particles should inherit.

<span id="144-力随生命周期变化"></span>

#### 1.4.4 Power over life cycle

![4-5](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-5.png)

(Figures 4-5)

`Space`: Select whether to work in local or world space.

`direction`: Force per particle on X, Y and Z axes.

<span id="145-旋转随生命周期变化"></span>

#### 1.4.5 Rotation over life cycle

![4-6](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-6.png)

(Figures 4-6)

`Separate Axes`: Allows rotations to be specified according to each axis. When this option is enabled, you can set rotations for each axis in the X, Y and Z axes.

`Angular Velocity`: Rotation velocity (in degrees/seconds). When particles represent small objects (e.g. fragments from explosions), the distribution of random rotation values will make the effect more real than the particle remains straight during flight. Random rotation can also help to break the pattern of particle shapes (repeated identical textures may be very obvious).

<span id="146-旋转随速度变化"></span>

#### 1.4.6 Rotation with speed

![4-7](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-7.png)

(Figures 4-7)

`Separate Axes`: Separately controlled rotation for each rotation axis.

`角速度`: Rotation speed (in degrees/secs).

`Range`: The lower and upper limits of the speed range that the size curve maps to. If the speed is within that range, it is treated according to the corresponding rules. If the speed exceeds that range, the speed is mapped to the two end points of the curve.

<span id="147-大小随生命周期变化"></span>

#### 1.4.7 Size as it changes over life cycle

![4-8](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-8.png)

(Figures 4-8)

`Separate Axes`: Independent control of particle size on each axis.

`Size`: How the size of particles changes over their life cycle.

<span id="148-大小随速度变化"></span>

#### 1.4.8 Changes in size and speed

![4-9](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-9.png)

(Figures 4-9)

`Separate Axes`: Independent control of particle size on each axis.

`Size`: Define the size of the particle velocity range.

`Range`: The lower and upper limits of the speed range that the size curve maps to. If the velocity is within this range, it is treated according to the corresponding rules. If the velocity exceeds this range, the velocity is mapped to the end of the curve.

<span id="149-颜色随生命周期变化"></span>

#### 1.4.9 Colors change over life cycle

![4-10](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-10.png)

(Figures 4-10)

`Color`: Gradual colours of particles within their life cycle.

<span id="1410-颜色随速度变化"></span>

#### 1.4.10 Colours change at speed

![4-11](/zh/3.2/ide/layapackage-enterprise-cpuparticle-4-11.png)

(Figures 4-11)

`Color`: Gradient colours of particles defined within speed range.

`Range`: The lower and upper limits of the speed range of a gradient in colour. When a particle is in this range, a colour is mapped according to the speed of a particular color gradient. If a particle is out of this range, the colour is mapped to the end point of the colour gradient.

<span id="15-贴图动画"></span>

### 1.5 texture Map Animation

The module used to play animated particles, the raw material of animated particles, is a texture that contains a set of frames animated (using multiple pictures, each of which is a frame, and which is called a complete animation. Or a large picture, which contains all of the frames of an animated images) that can be animated to render particles.

![5-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-5-1.png)

(Figure 5-1)

`贴图分格`: Number of blocks divided in the direction of X (hierarchical) and Y (vertical).

`动画类型`: Animation mode can be set to whole or single line.

`起始帧`: Allow to specify which frame should the particle animation begin.

`帧随时间变化`: Specifies how the animated frame will increase over time.

 `Cycle Count`: The number of times animated sequences are repeated within the particle life cycle.

> When enabled, the corresponding material needs to be created to render the render. Refer to section II.

<span id="16-绕动"></span>

### 1.6 Rotation

![6-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-6-1.png)

(Figure 6-1)

`Separate Axes`: Independent control of intensity and remapping on each axis.

`强度`: Define how powerful the noise is for particles within their life cycle. The higher the value, the faster and the further the particles move.

`频率`: Low values produce soft, smooth noises, while high values produce fast-changing noises. Property controls the frequency with which particles change their direction and the sudden degree of direction change.

`滚动速度`: Moving noise sites over time can result in more unpredictable and unstable particle movements.

`八度数`: Specifies how many layers of overlapping noise are combined to produce the final noise value. More layers can provide a richer and more interesting noise, but the cost of performance will increase significantly.

`八度倍数`: For each additional noise layer, the intensity is reduced in this ratio.

`八度比例`: For each additional noise layer, the frequency is adjusted by this multiplier.

`位置变化`: Multiplier used to control the impact of noise on particle position.

`旋转变化`: Multiplier to control the impact of noise on particle rotation (in degrees/sec).

`大小变化`: Multiplier used to control the impact of noise on particle size.



<span id="17-子发射器"></span>

### 1.7 Sub-launchers

![7-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-7-1.png)

(Figure 7-1)

This module is used to configure a list of sub-launchers and select their trigger conditions and the property that they inherit from their parent particles.



<span id="18-自定义数据"></span>

### 1.8 Custom Data

![8-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-8-1.png)

(Figure 8-1)

This module allows the definition of a custom data format to be attached to a particle, which can be a vector or colour.



<span id="二粒子渲染"></span>

## II. Particle Rendering

Renderer module settings determine how particles are colored and drawn.

![9-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-9-1.png)

(Figure 9-1)

`Receive Shadows`: Determines whether particles in this system can receive a shadow from another source. Only non-transparent materials can receive a shadow.

`投射阴影`: If this program is enabled, particle system will create shadow when projecting a shadow light shooting.

`光照贴图缩放倍率`: Adjustment of the density of pixels in the final lightmap of a particular object.

`Materials`: The matrinal used to rewrite particles. A self-defined particle is selected after the material, for example, animated by texture map.

`渲染模式`: How to generate a renderable image from a graphic image (or mesh). There are five modes:

Billboard: To render particles billboards and always to the camera;

Stretched: Particles are allowed to be used while facing the camera;

Horizontal Billboard: Particle level parallel to XZ bottom level;

Vertical Billboard: The particles are straight on the Y axis, but face the camera;

Mesh: The particles are rendered from 3D mesh instead of texture;

`排序偏移`: Use this program to influence the drawing order.



<span id="三粒子着色"></span>

## III. Particle colouring

A plugin can be added with built-in or customed particles that can render various CPU particle system effects. Developer can add a custom in the "metanal list" of particles, default being a built-in shadow:

![10-1](/zh/3.2/ide/layapackage-enterprise-cpuparticle-10-1.png)

(Figure 10-1)

`Alpha Test Value`: Tests will be conducted based on alphaTexture and Alberto Color ' s alpha superb values, and less than AlphaTestValue worth will be discarded without rendering.

`Tiling Offset`: This can be used to set uv scale and offset values to achieve sampling of different locations for Alberto texture map.

`Albedo Color`: The overall reflective color can be set for the matrinal.

`Albedo Color Intensity`: Set the strength of the diffuse reflection colour.

`Albedo Texture`: Set the whole texture of the material.

`Metallic Gloss Map`: Set the metal sufficiency information for the r-channel storage model for surface metal and smoothness.

`Metallic`: Effect used to set surface luminous metal.

`Smoothness`: The smoothness of the surface, the smoother it is, the more visible the high light.

`Normal Map`: Use to set the nomal map.

`Emission Color`: Collapse of whole spontaneous light colours.

`Emission Texture`: Set the spontaneous light texture Map to superimpose the spontaneous light colour to different top positions.

`Emission Color Intensity`: Set the intensity of the spontaneous light colour.

`EMISSION`: Set whether spontaneous light is on.

























