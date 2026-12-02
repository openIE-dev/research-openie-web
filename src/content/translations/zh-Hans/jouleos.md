---
title: "寻找 JouleOS"
deck: "对当今操作系统、指令集与智能体沙箱组合方式的综述，以及一台机器若要在能量预算下调度、计量并拒绝智能体行动所必须满足的各项要求——并附 Horizon H65（@ db58d86）43-PD + 3-VM seL4 Microkit 2.1.0 实证落地（3.81 MiB、28 道零写入被动门槛、744/744 轮冷重启验证及 115 条 Quad-Stack / 189 条总计 Lean 4.36.0 定理）。"
lang: "zh-Hans"
source: "jouleos"
complete: true
---

<div id="the-search-for-jouleos" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

本研究综述了当今内核、构建系统、客户机与指令集的组合方式，指出它们无一将能量作为智能体行动的前置条件，并列出了能够实现这一目标的机器所必须满足的可核验要求，最后在第 15 节记述了 JouleOS 直至 **Horizon `H65`（`@ db58d86` / `0166305`）**的实测工程状态（`3.81 MiB` `43`-PD + `3`-VM `seL4 Microkit 2.1.0`、`1,323` 个 CapDL 对象、`28` 道零写入被动门槛、横跨 `12 / 12` 次双板引导运行的 `744 / 744` 轮冷重启验证，以及 `I1 = 128 µJ` 下 `115` 条 Quad-Stack / `WaiosProofs` 总计 `189` 条无选择公理 `Lean 4.36.0` 定理）。

**通俗阐释**

1. 当今的计算机堆叠了许多彼此分离的层级，而 AI 智能体只是被直接叠加在顶层，并未改变底层结构。
2. 在智能体采取行动之前，没有任何一个层级会询问该行动将消耗多少能量，或者该行动是否被允许执行。
3. 专为智能体构建的机器应当测量能量，为每个智能体分配严格的预算，并拒绝任何突破该预算的行为。

计算机是硬件。软件是在约束条件下针对该硬件编写的应用工程。

---

<div id="1-what-this-study-is" class="anchor-alias" aria-hidden="true"></div>

## 1. 本研究的定位

本研究是对现有计算基底（compute fabric）及其上所编写软件的系统梳理。该基底与软件所暴露出的问题正是本文的核心所在。按照当今技术栈的组合方式，一台能够依据法则对智能体进行调度、计量与拒绝的机器并不存在。这些问题所指明的需求，正是 JouleOS 这一类解决方案。但本研究并非该项目的工程文档。

本文是对当今安全计算如何组合而成的综述，也是一份设计指南，阐明如果要在法则之下对智能体进行调度、计量与拒绝，机器必须遵循何种契约与规范。本文不是对各类内核的排名，也不是关于绿色计算的口号。

全文贯穿的排序准则在此明确声明一次：在通过某项任务正确性测试的各个系统之中，系统按完成任务所需的能量（以焦耳计）进行排序。延迟、词元计数与基准测试得分均不是决定某项行动是否被允许的度量单位。

<div id="terms-used-here" class="anchor-alias" aria-hidden="true"></div>

### 本文使用的术语

软件参考实现（software reference implementation）是指在不进行板级综合或封装能量计量的前提下，用于检验研究主张的软件路径。信息价值（value of information）是指在做出决策之前通过观测某个量所带来的决策收益期望增益（R. A. Howard, "Information Value Theory," IEEE Transactions on Systems Science and Cybernetics 2(1), 1966, doi:10.1109/TSSC.1966.300074）。凡陈述依据 OpenIE 作者尚未发表的分析之处，正文均予明确说明；这类内容属于定义或解读，而非依赖私有路径的证明。

教学顺序与六项契约源自 OpenIE 作者在命名任何目标系统之前对技术栈所作的未发表分析。每一个具名系统的归类位置均依据该系统自身的公开页面，并在出现处注明出处。

规定调度方案、运行法则、提交契约与隔离阶梯的各项标准，均为发布于 transaction.science 的公开规范草案：[eoc.transaction.science](https://eoc.transaction.science/)、[jcp.transaction.science](https://jcp.transaction.science/)、[joulecontract.transaction.science](https://joulecontract.transaction.science/) 以及 [sandbox.transaction.science](https://sandbox.transaction.science/)。凡问题本身要求此类解决方案之处，文中均点明 JouleOS。

---

<div id="2-the-view-that-assumes-the-floor-is-fixed" class="anchor-alias" aria-hidden="true"></div>

## 2. 假定底层固定不变的视角

许多项目在审视智能体安全问题时，都默认其下方的层级是固定不变的。内核保持原样，进程模型保持原样，安装路径也保持原样。智能体被包裹起来，而这层包裹物本身就成了产品。源材料中已有的两个具体案例清晰展示了这一类别的共性。

<div id="21-nvidia-openshell-on-top-of-an-existing-agent" class="anchor-alias" aria-hidden="true"></div>

### 2.1 叠加在现有智能体之上的 NVIDIA OpenShell

2026 年 9 月 28 日，NVIDIA 发布了开放智能体安全平台（Open Agent Safety Platform）。OpenShell 是该平台中的开源安全运行时。公开技术博客与投资者新闻稿描述了一个沙箱、一个位于智能体工作负载外部的监督器（supervisor）、若干策略控制机制，以及一个名为 Sentry 的可选带外看门狗（watchdog），后者可运行在 BlueField 数据处理器（DPU）上。在这一架构下，智能体依然是一个子进程；宿主机操作系统及其特权法则依然是底层地板。OpenShell 为运行在中央处理器上的智能体划定边界；当配备 BlueField 硬件时，Sentry 从独立的硅域增加监控与隔离检疫能力，而没有该硬件时 OpenShell 同样可以运行。其共性机制十分清楚：安全被实现为叠加在现有智能体栈之上的运行时层，而非对机器法则的重写。

该归类的资料来源：NVIDIA 技术博客，"Add Runtime Controls to AI Agents with NVIDIA OpenShell"，2026 年 9 月 28 日（https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/）；NVIDIA 2026 年 9 月 28 日投资者新闻稿（https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx）；关于网关、监督器与沙箱如何划分控制与强制执行的 NVIDIA OpenShell 文档（https://docs.nvidia.com/openshell/dev/about/how-it-works）。

<div id="22-openhuman-a-rust-harness-whose-core-stays-on-the-host" class="anchor-alias" aria-hidden="true"></div>

### 2.2 OpenHuman：核心驻留于宿主机的 Rust 运行框架

OpenHuman 是一个采用 Rust 核心的开源智能体运行框架（agent harness），以 GPL-3.0 许可证发布，其 README 将其描述为早期测试版（early beta，https://github.com/tinyhumansai/openhuman）。同一个核心可驱动桌面应用、浏览器用户界面、终端客户端以及可嵌入库。该 README 中的密度数据来自项目自身的集群扫描内存测量与冷启动计时。

该项目自身的拉取请求（pull request）与安全文档中所呈现的沙箱设计，正是此处关键的共性机制。其沙箱后端被命名为 None、Local 与 Docker。Local 在 Linux 上使用 Landlock，在 macOS 上使用 Seatbelt，在 Windows 上使用 AppContainer；若宿主机不提供隔离牢笼（jail），则会回退到文档明确记载的空操作（no-op）。当选用 Docker 路径时，系统以加固默认配置运行临时容器。在执行强制层面，ReadOnly 解析为 None：它并不会增加隔离牢笼。诸如 git、install、docker 管理以及进程操作等提权工具被定义为脱离隔离牢笼并在宿主机路径上直接运行。框架核心始终运行在宿主机上，只有当运行框架选择限制某项工具执行时，智能体才会受到约束。宿主机内核与进程模型依然是底层地板。

资料来源：OpenHuman README（https://raw.githubusercontent.com/tinyhumansai/openhuman/main/README.md）；描述沙箱后端与提权路径的 OpenHuman 第 3261 号拉取请求（https://github.com/tinyhumansai/openhuman/pull/3261）；OpenHuman 安全架构页面（https://tinyhumans.gitbook.io/openhuman/developing/architecture/security）。

<div id="23-the-class-not-the-brand" class="anchor-alias" aria-hidden="true"></div>

### 2.3 关注类别而非品牌

OpenShell 与 OpenHuman 并非这一类别仅有的成员，它们只是两个具名实例。其共性机制如出一辙：在将智能体下方的特权软件视为既定事实的前提下构建智能体安全方案。Mixture of Limits（极限混合）绝不能只是站在这套既定底座旁边的监督器；Metabolic Intelligence（代谢智能）也绝不能只是挂在同一条安装路径背后的廉价模型。底层地板本身必须纳入审视范围。

---

<div id="3-the-teaching-line-silicon-to-human-interface" class="anchor-alias" aria-hidden="true"></div>

## 3. 教学主线：从硅片到人机界面

在提及任何产品名称之前，先厘清这条主线。OpenIE 作者称之为教学栈（teaching stack）。它是一种教学顺序，而非产品普查名录。自下而上依次为：

1. 硅材料（Silicon）
2. 芯片（Chip）
3. 电路板（Board）
4. 固件（Firmware）
5. 指令集（Instruction set）
6. 硬件抽象（Hardware abstraction）
7. 操作系统（Operating system）
8. 编译器与运行时（Compiler and runtime）
9. 程序（Programs）
10. 人机界面（Human interface）

硅是物理材料。芯片是由硅制成的电路器件。电路板则是配备了电源、时钟、内存与连接器的芯片载体。这三者共同构成了计算机本身；无论是否存在任何程序，它们都客观存在。

固件是为特定电路板编写的第一层软件，负责唤醒电路板并与板载设备通信。它是应用工程，而不是硅片自身的某个物理层。

指令集是芯片对外提供的契约，规定了芯片将执行的操作以及关于寄存器、内存与陷入（trap）的规则。汇编语言（assembly）位于该契约身旁，是用文本直接点明芯片操作的表示形式。在宿主计算机上，汇编通常由编译器发出；而在微控制器上，软件产品往往到此为止。教学主线并未替汇编凭空捏造第十一个编号层级；汇编就坐落在指令集身旁。

硬件抽象是向其上层软件屏蔽电路板与芯片差异的软件。各家厂商文档并非都把它放在操作系统正下方一个悬空的独立层级上：Microsoft 的驱动程序文档将硬件抽象层置于 Windows 内部；CMSIS 以及诸如 STM32CubeF4 HAL 之类的厂商硬件抽象层本质上是库，而非操作系统。教学主线保留了 OpenIE 栈分析中的排列顺序，而后文归纳契约时则拒绝将硬件抽象拔高为第七类独立契约。

在这条主线上，操作系统是为其他程序管理计算机的软件。这一级并非单一职责；应当按职责（job）加以区分，而不是按知名度划分。

编译器将人类编写的文本转化为面向特定契约的指令；运行时则在程序运行期间伴随其左右。二者都是针对硬件契约的应用工程，而非计算机本身。

程序是具体的工作负载。智能体就是一个程序，它占据的正是这一级；它既不是一种新型物质，也不是一个操作系统。

人机界面是人与工作成果交汇的地方：屏幕、键盘、指针设备、语音通道或串口控制台。教学主线在人这里画上句号。智能体、传感器与其他机器固然是该计算机的真实客户端，但它们并不是位于人之上的更高层级，而是另外的技术栈，或者是当前栈中的客户机（guest）。

十级顺序来源：OpenIE 作者未发表的技术栈分析第 2、3、7 节。具名系统均依据其各自的公开页面归位。

---

<div id="4-where-the-teaching-line-already-splits" class="anchor-alias" aria-hidden="true"></div>

## 4. 教学主线已然分叉之处

这条主线看似是一架单线阶梯，但在实际工程考察中它早已在三个地方发生分叉。

<div id="41-host-computer-and-microcontroller" class="anchor-alias" aria-hidden="true"></div>

### 4.1 宿主计算机与微控制器

微控制器往往在到达宿主操作系统之前就已经止步。它坦诚的终点要么只有固件与汇编，要么是一个并非宿主产品的小型实时内核。FreeRTOS 与 Zephyr 正是面向这一领域的内核。seL4 自身的常见问题页面指出，在没有完整内存管理单元（MMU）的硬件上使用 seL4 几乎没有意义，因为它的资源管理建立在虚拟内存之上。不同的机器有不同的终点，但仍处于同一条教学主线上。

<div id="42-assembly-and-the-compiler" class="anchor-alias" aria-hidden="true"></div>

### 4.2 汇编与编译器

汇编与编译器并不是同一级的两个名称。在微控制器分支上，编译器通常运行在另一台宿主机上，其编译产物随后被烧录或加载到目标电路板上；而在宿主机分支上，编译器与运行时本身就是远高于指令集的一个独立层级。Yocto 的入门文档从构建侧记录了同样的分离：构建宿主机为异构目标硬件生成系统镜像。编译器所在的一级与指令集所在的一级往往位于不同的物理机器之上。

<div id="43-firmware-hardware-abstraction-and-the-operating-system" class="anchor-alias" aria-hidden="true"></div>

### 4.3 固件、硬件抽象与操作系统

固件唤醒特定电路板；硬件抽象屏蔽底层差异；操作系统为其他程序管理整台计算机。同一个软件产品可能同时包含这三部分。把它们混为一谈，正是让人误以为这十个房间已经齐备完工的根源，而实际上远非如此。

资料来源：OpenIE 作者未发表的技术栈分析第 3 节。具名系统均依据其各自的公开页面归位。

---

<div id="5-operating-systems-are-not-one-thing" class="anchor-alias" aria-hidden="true"></div>

## 5. 操作系统并非单一事物

教学栈中名为“操作系统”的那一级，汇集了职责并不相同的各类软件。应当按职责加以组织，不作高下排名，也不按国家或实验室归类。

<div id="51-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.1 内核

内核是以硬件特权权限运行、并为其他软件管理资源的软件。seL4 的常见问题页面采用了这一定义：内核代码即运行在硬件特权模式下的代码。

Linux 是一个内核。随内核源码发布的 README 指出，Linux 内核是任何 Linux 操作系统的核心，并将发行版维护者的职责与内核本身的职责区分开来。XNU 是一个内核；Apple 的 XNU README 将其置于 Darwin 内部，供 macOS 与 iOS 使用。macOS 是用户启动的完整操作系统，而 XNU 并不是整个产品。Windows 内核则是 Microsoft 驱动程序文档在谈及硬件抽象层之上“操作系统其余部分”时所指的特权核心；本研究沿用该页面上的称谓。

<div id="52-distribution" class="anchor-alias" aria-hidden="true"></div>

### 5.2 发行版

发行版（distribution）是打包好的完整系统：由内核加上构成可启动产品的各类库、程序与策略共同组成。Poky 是 Yocto Project 的参考发行版；该项目明确指出 Poky 并非产品级发行版，而是一个起点。

<div id="53-build-system" class="anchor-alias" aria-hidden="true"></div>

### 5.3 构建系统

Yocto Project 是用于为嵌入式产品定制基于 Linux 系统的构建系统，其中 BitBake 是任务执行引擎。Yocto 不是内核；它所构建镜像内部的内核是 Linux。将 Yocto 称为操作系统，就是把构建工具与它所构建的产物混为一谈了。Buildroot 是另一款通过交叉编译生成嵌入式 Linux 系统的工具，而 west 则是 Zephyr 的元工具（meta-tool）；它们都不是各自协助构建的那个内核。

<div id="54-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.4 中间件

Robot Operating System 2（ROS 2）是中间件。ROS 2 官方文档用自己的话明确写道：尽管名字里带有“操作系统”，但 ROS 在传统意义上并不是操作系统，而是一套用于构建机器人应用程序的库与工具集。节点可以位于同一进程、不同进程甚至不同机器之上；ROS 2 运行在 Ubuntu、Windows 或 macOS 之上。一个 ROS 发行版只是这套中间件的打包集合，既不是 Linux 发行版，也不是内核。

<div id="55-hypervisor" class="anchor-alias" aria-hidden="true"></div>

### 5.5 虚拟机监控器

虚拟机监控器（hypervisor）在同一台物理机器上将其它操作系统作为客户机来运行。Xen 是 1 型（type-1）虚拟机监控器；KVM 是 Linux 以内核模块形式承担虚拟机监控器职责的实现；bhyve 是 FreeBSD 基础系统中的虚拟机监控器；Hyper-V 是 Microsoft 的 1 型虚拟机监控器；Jailhouse 在 Linux 一旁实施硬件分区；ACRN 是面向嵌入式设备的 1 型参考虚拟机监控器；seL4 同样可以将 Linux 作为客户机承载。虚拟机监控器本身并不是客户机。

<div id="56-verified-kernel-and-separation-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.6 形式化验证内核与分离内核

seL4 是带有机器检查证明（machine-checked proof）的微内核，Trustworthy Systems 记录了其于 2009 年完成的功能正确性证明。Muen 是采用 SPARK 2014 编写、面向 Intel x86/64 的分离内核（separation kernel）。ProvenCore 在其厂商页面上被称为形式化验证微内核。它们都是带有数学证明或严格分区的机器法则，而不是与 Linux 比拼流行度的竞品。

<div id="57-real-time-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.7 实时内核

在本研究的梳理中，FreeRTOS、Zephyr、RTEMS、Apache NuttX、Eclipse ThreadX、Tock、Hubris、RIOT、Apache Mynewt、Contiki-NG、VxWorks、QNX、INTEGRITY 与 embOS 均归入实时与嵌入式内核领域。Mbed OS 附带生命周期终止说明归入此类：Arm 的组织页面声明 Mbed 已于 2026 年 7 月停止维护（sunsetted）。裸机（bare metal）仍然是一种控制方案，而非操作系统。

<div id="58-teaching-kernel-and-research-kernel" class="anchor-alias" aria-hidden="true"></div>

### 5.8 教学内核与研究内核

xv6、Pintos、Nachos 与 OS/161 是教学内核。诸如 Exokernel 系列工作、Singularity、Barrelfish 与 CertiKOS 等研究系统则旨在回答实验室中的科学问题。它们是为了让人能够通读、或让实验室能够检验某项假设而编写的机器法则；它们既不是普通用户作为商业产品购买的宿主系统，也不是一种新型契约。

<div id="59-library-operating-system-and-unikernel" class="anchor-alias" aria-hidden="true"></div>

### 5.9 库操作系统与单内核

MirageOS 利用软件库构造单内核（unikernel），并将其置于虚拟机监控器之下运行；Unikraft 与 IncludeOS 则是另外的库操作系统与单内核技术路径。应用程序与操作系统功能被链接进同一个客户机镜像之中。在架构图里，这类客户机并不直接拥有属于它自己的物理硅片。

<div id="510-other-host-operating-systems-by-job" class="anchor-alias" aria-hidden="true"></div>

### 5.10 按职责归类的其他宿主操作系统

FreeBSD、NetBSD、OpenBSD、DragonFly BSD、illumos（核心及其下游发行版）、Redox、运行于 Zircon 之上的 Fuchsia、OpenHarmony（在内核抽象层背后采用 Linux 或 LiteOS）、SerenityOS、Haiku、MINIX 3、HelenOS、GNU Hurd、MenuetOS、KolibriOS 与 ToaruOS，均是工作研究依据抓取到的公开页面所归位的宿主系统或宿主核心系统。它们是机器法则的不同替代实现，或是围绕该法则构建的完整系统；本文不对它们作高下排名。

<div id="511-what-not-to-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.11 不可混为一谈的界限

Linux 是内核；Linux 发行版是围绕该内核打包而成的系统；Yocto 构建此类系统，但其自身并非内核；Poky 是该构建体系内的参考发行版；ROS 2 是位于宿主机之上的中间件；Windows 与 macOS 是用户启动的操作系统，XNU 是 macOS 所使用的内核；seL4 是亦可承载客户机的形式化验证微内核；Xen 是虚拟机监控器；FreeRTOS 与 Zephyr 是面向小型机器的内核；教学内核就是教学内核；MirageOS 是构建为单内核的库操作系统。

任何人如果在说“操作系统”时把上述所有事物一锅端地混为一谈，就是在用同一个层级去指代截然不同的多种职责。

资料来源：OpenIE 作者未发表的技术栈分析第 4、8、9、10、11 节。具名系统均依据其各自的公开页面归位。

<div id="512-three-names-that-stay-unresolved" class="anchor-alias" aria-hidden="true"></div>

### 5.12 保持未决的三个名称

商用 HarmonyOS 停留在两份声明之间：OpenHarmony 的概览页面称该项目在内核抽象层背后采用多内核设计（Linux 或 LiteOS）；而工作研究抓取到的华为消费者业务文档页面仅返回了一个标题为 Document 的外壳，没有任何说明其内核的句子。因此，商用产品的具体内核在此不做断言。

WeensyOS 保持未决：工作研究访问的课程网址返回了 404，而 2026 年课程主页并未提及该名称。本文不对其内核作猜测。

Taos 保持未决：抓取到的公开页面均未说明其性质。本文不对其内核作猜测。

---

<div id="6-instruction-sets-are-contracts-that-move" class="anchor-alias" aria-hidden="true"></div>

## 6. 指令集是不断演进的契约

指令集是一份契约：芯片承诺提供哪些操作、哪些寄存器，以及关于内存与陷入的规则；软件则针对这一承诺来编写。然而这份承诺并非自然常数，各家厂商会不断发布修订版本。

扩展指令集从家族内部生长：Intel AVX-512 是 Intel 架构指令集的扩展。基础指令集也会分化：RISC-V 发布了包括 RV32 与 RV64 在内的已批准基础指令集与扩展规范。产品线会更换芯片：Apple 于 2020 年宣布向 Apple Silicon 迁移，以 Rosetta 作为翻译层，并在后续页面中限定了该翻译层的保留期限。加速器则是拥有自身独立内存的“第二台计算机”：PTX 以及 NVIDIA 工具链导出的 SASS 形式，都是这第二台计算机的指令契约，而不是并列在宿主契约之外的第七类事物。CHERI 用架构级能力（architectural capabilities）扩展现有指令集，它并非抹去 MIPS、RISC-V 或 Arm 的替代性基础指令集。

翻译层位于不同契约之间：Rosetta、QEMU 的微型代码生成器（Tiny Code Generator）、box64 与 FEX 都属于这一层。翻译并不会让两份契约变成同一份契约。WebAssembly 是面向基于栈的虚拟机的二进制指令格式，而非物理芯片的指令集；WASI 是面向编译为 WebAssembly 的软件的系统接口，而非操作系统。

资料来源：OpenIE 作者未发表的技术栈分析第 5、8、11 节。具名系统均依据其各自的公开页面归位。

---

<div id="7-what-the-ai-install-path-treats-as-fixed" class="anchor-alias" aria-hidden="true"></div>

## 7. AI 安装路径将什么视为既定前提

开发者最先拿到的 CUDA 与 PyTorch 安装文档，开篇便默认了一条主导路径：一台开发宿主机、一条经过认证支持 CUDA 的 Linux 路径、用 Python 编写模型程序，以及把繁重计算交给图形处理器（GPU）。尽管同一份文档其实已经列出了不止一个指令集家族和不止一种宿主系统，但真正被固定下来的是“起点”：顺着默认引导路径走下去的人最终都会落脚在 Linux 宿主机、Python 与 NVIDIA 图形处理器上，而计算机的其余一切自此退出了讨论。

不妨将这一默认起点与前文各节对照审视：微控制器那一列本身就是计算机；seL4 是可以将 Linux 作为客户机承载的内核；ROS 2 是中间件；教学内核仍在不断编写；指令集仍在持续修订。而 AI 安装指南恰恰是在为了跑通工具链而宣布上述一切事实均已“尘埃落定”之后，才开始它的叙述。

资料来源：OpenIE 作者未发表的技术栈分析第 6 节。具名系统均依据其各自的公开页面归位。

---

<div id="8-the-constellation-by-job" class="anchor-alias" aria-hidden="true"></div>

## 8. 按职责划分的系统星图

工作研究将其他技术路线、学术与研究系统、另一视角审视以及遗留未决项绘制成按职责分组的图谱。这套分类方法本身就是核心要点。

目前已明确区分的职责包括：宿主操作系统、内核、实时内核、形式化验证内核或分离内核、虚拟机监控器、单内核或库操作系统、指令集契约、加速器契约、翻译层、构建系统、发行版、中间件、硬件抽象库、教学内核、研究内核，以及人机表面（human surface）。

名气不是分类依据。一个名称之所以出现在图谱中，是因为某个项目页面、厂商页面、高校页面或标准页面给出了响应并明确陈述了其职责。按国家或实验室组织分类，只会人为制造出本研究拒绝采纳的地域划分。对某项归类的批评同样直指共性机制：职责标签贴错、将构建工具混同于内核、把中间件称为操作系统，或者把客户机画得仿佛直接拥有物理硅片。

资料来源：OpenIE 作者未发表的技术栈分析第 8 至 11 节。具名系统均依据其各自的公开页面归位。

---

<div id="9-the-handful-of-contracts" class="anchor-alias" aria-hidden="true"></div>

## 9. 屈指可数的六项契约

当每个实验室都各自发布一个新名字、却不明说自己究竟遵循哪一项契约时，呈现出来的就是一长串令人眼花缭乱的名录。经本研究检验，所有这些职责最终可收敛为六项契约，不多不少。中间件、硬件抽象、固件与发行版均不构成第七项契约。

<div id="91-the-instruction-contract" class="anchor-alias" aria-hidden="true"></div>

### 9.1 指令契约

芯片承诺操作、寄存器以及内存与陷入规则。各类扩展与厂商新增特性都是对该契约的修订。加速器公开发布的机器接口，则是第二台计算机的指令契约。

<div id="92-the-machines-law" class="anchor-alias" aria-hidden="true"></div>

### 9.2 机器的法则

它规定什么可以运行、什么可以提交。内核就是硬件特权模式下的这项法则；实时内核是小型机器上的同一项法则；分离内核与形式化验证内核则是带有分区或数学证明的同一项法则。Linux、XNU、Windows 内核、FreeRTOS、Zephyr、seL4 以及后文列举的各类实时内核与分离内核名称，都是这项法则的不同替代实现，而非六种不同契约，更不是排名先后。

<div id="93-the-build-that-produces-an-image" class="anchor-alias" aria-hidden="true"></div>

### 9.3 生成镜像的构建契约

Yocto 构建系统，但它并非系统内部的内核；Poky 是该构建体系内的参考发行版。编译器将人类编写的文本转化为面向特定契约的指令，且编译过程往往发生在与实际运行目标不同的另一台计算机上。构建契约决定了哪一个镜像得以生成，而镜像内部的内核才是机器的法则。把这两者混为一谈，就会犯下将 Yocto 称为操作系统的错误。

<div id="94-the-guest-that-has-no-silicon-of-its-own" class="anchor-alias" aria-hidden="true"></div>

### 9.4 不拥有专属硅片的客户机契约

客户机运行在并不归它所有的机器之上。Xen 运行客户机；seL4 可以承载 Linux；单内核是由各类库链接而成的客户机镜像。在明确命名这一契约之前，单线教学阶梯甚至找不到安放这一列的位置。客户机是一项你可以把程序翻译过去的契约，但它不是一颗物理芯片。

<div id="95-the-translation-layer" class="anchor-alias" aria-hidden="true"></div>

### 9.5 翻译层契约

当程序针对某一项契约编写，而物理机器提供的是另一项契约时，软件便介于二者之间充当桥梁。Rosetta、QEMU 的翻译器、box64 与 FEX 属于这一层；从 PTX 到 CUDA 工具链所导出的 GPU 机器码形式这一步同样属于这一层。翻译层本身并不是指令集。

<div id="96-the-human-surface" class="anchor-alias" aria-hidden="true"></div>

### 9.6 人机表面契约

教学主线在人与工作交汇之处抵达终点。这是一项与人缔结的契约，而非与程序缔结的契约。智能体不是人机表面。

<div id="97-what-does-not-fit-as-a-seventh" class="anchor-alias" aria-hidden="true"></div>

### 9.7 为何其余各项不构成第七项契约

中间件是程序之间的对话机制，例如 ROS 2 坐落在操作系统之上；硬件抽象在 Windows 文档中位于操作系统内部，而 CMSIS 与各厂商 HAL 则是软件库；固件是特定电路板上的第一层软件；发行版是对构建产物与机器法则的打包封装。它们当中没有任何一项是能够用来对芯片进行翻译映射的第七项契约。

资料来源：OpenIE 作者未发表的收敛性分析。

---

<div id="10-the-agent-under-those-contracts" class="anchor-alias" aria-hidden="true"></div>

## 10. 处于上述契约之下的智能体

智能体是一个程序。它是一名客户机：运行在并非由它书写的法则之下，驻留在并非归它所有的硬件之上。它并不会获得一个新的层级。它对其他程序、传感器和外部机器发起的调用虽然走出了单线阶梯，但并不会在人之上创造出更高的层级。

调度方案（schedule）是机器法则决定什么可以运行；计量器（meter）是从机器读取并标明来源的“运行所需的能量”；拒绝机制（refusal）则是同一项法则驳回未经证书核准的行动。本综述中的形式化验证内核表明，一次拒绝完全可以具备数学证明的严格性（第 5.6 节）。

能量预算是硬件所能支出的能量上限。最优答案是在该预算之内得出、且能通过正确性测试的答案；消耗更少能量本身并不能为错误的或更差的答案提供正当性。

<div id="11-the-standards-that-speak-the-schedule-the-law-the-commit-and-the-ladder" class="anchor-alias" aria-hidden="true"></div>

## 11. 规定调度方案、运行法则、提交与隔离阶梯的各项标准

一套不遵循这些核心要素的安全架构，终究只是固定地板上的又一块补丁。在使用任何缩写之前，我们先完整阐明每一项标准的名称与内涵。

<div id="111-energy-oriented-computing-is-the-schedule" class="anchor-alias" aria-hidden="true"></div>

### 11.1 Energy-Oriented Computing 是调度方案

Energy-Oriented Computing（首次出现写出全称，阐明后简称 EOC）就是调度方案。其规范页面规定了四阶段流水线：状态构造（state-construct）、检索（retrieve）、精化（refine）、检查（check）。工作负载具备明确类型、事实锚定、完成判据与验证闭环。大语言模型只是众多精化算子中的一个，排在最后一位，唯有当更廉价的一切手段都未能产出通过检查的答案时才会被调用。调度单位不是词元；规范附录明确将词元经济学列为非目标：EOC 不以词元计价、结算或推理。

资料来源：[eoc.transaction.science](https://eoc.transaction.science/) 的流水线与规范页面。

<div id="112-the-joule-context-protocol-is-the-law" class="anchor-alias" aria-hidden="true"></div>

### 11.2 Joule Context Protocol 是运行法则

Joule Context Protocol（本句之后简称 JCP）是规范智能体行动的法则。一份授权凭证（Grant）在同一个签名对象中将主体与特定能力（capability）及焦耳预算绑定在一起。子级授权只能收窄权限：更少的能力、更低的预算、更早的到期时间以及累加的限制条件（caveats）。工具输出一律视为数据，绝不视为指令。授权裁决由模型外部的运行时做出，每一次裁决都封装为一份带签名的 JCR-1 收据。无力支付焦耳预算的能力请求会被拒绝；超出获授能力范围的能量支出同样会被拒绝。在模型外部完成一次检查，并封装进一份收据。

在为本计划构建的软件参考主干（`jcp-satb-cad-spine`，跨 `jcp-schema`、`jcp-grant`、`jcp-runtime`、`jcp-receipt`、`jcp-energy`、`jcp-efficiency` 及一致性测试套件共通过 `310` 项 Rust 测试）中，每一项裁决均编码为仅含整数与字符串的规范确定性简明二进制对象表示（`det-CBOR`，严禁浮点数、布尔值与空值），封装于由 `BLAKE3-256` 内容标识符链接的 Ed25519 `COSE_Sign1` 信封内。两阶段强制执行机制（执行前由 `Runtime::hold` 预留 `held_uj`，执行后由 `Runtime::settle` 记录 `settles`）保证了抗崩溃预写式持久性：`jcp_receipt::verify_log` 与 `jcp_receipt::replay_ledger` 可在跨重启后重建完全一致的授权余额，同时拒绝 `Trust::Data` 工具投毒帧（`untrusted-control`）、已吊销授权（`revoked`）、超预算调用（`budget-exceeded`）以及重复结算（`already-resolved`）。

资料来源：[jcp.transaction.science](https://jcp.transaction.science/) 与 `jcp-satb-cad-spine` 参考工作区。

<div id="113-joulecontract-is-the-commit" class="anchor-alias" aria-hidden="true"></div>

### 11.3 JouleContract 是提交契约

JouleContract 是提交契约。Transaction Science 页面源码声明其核心对象包含前置条件（precondition）、后置条件（postcondition）、不变量（invariant）、可变帧（frame）与焦耳上限（joule ceiling）。可变帧是显式声明的可变足迹：即状态转移被允许触及的一切范围；位于可变帧之外的一切均隐式保持不变。0.3.0 版规范草案正文在其核心对象章节中将前置条件、后置条件、不变量与焦耳上限列为四项核心义务，并将功能安全、能源管理与 AI 治理准则统一继承到同一份收据之中。焦耳上限是相对于声明基线的能源绩效指标。溯源标签伴随每一个焦耳数值传递；估计器（Estimator）与未计入（unaccounted）类别绝不会被提升冒充为实测焦耳。

资料来源：[joulecontract.transaction.science](https://joulecontract.transaction.science/)。0.3.0 版草案正文尚未公开发布。

<div id="114-the-sandbox-standard-is-the-s0-to-s7-ladder" class="anchor-alias" aria-hidden="true"></div>

### 11.4 沙箱标准是 S0 至 S7 隔离阶梯

Transaction Science 的沙箱规范页面定义了从 S0 到 S7 的八级隔离阶梯：裸运行（Bare）、能力约束（Capability）、沙箱（Sandbox）、硬件分区（Partition）、单内核（Unikernel）、微虚拟机（MicroVM）、机密计算（Confidential）、主权隔离（Sovereign）。其准则是选用满足工作需求的最低隔离级；向上提级只是应急逃生舱口，而非默认入口。执行单元触及的每一项资源都必须获得显式授权。每次运行都会发出一份带签名的能量收据，读数明确标注为硬件分流器（HwShunt）、基于模型（ModelBased）或估计器（Estimator）。远程证明（attestation）声明运行了哪一个镜像、处于哪一隔离层级、依据哪些授权、在何种硬件之上以及付出了多少能量代价。在机密计算与主权隔离层级，硬件证明与审计链链接一并纳入声明。

资料来源：[sandbox.transaction.science](https://sandbox.transaction.science/)。

<div id="115-why-a-patch-that-omits-these-is-still-a-patch" class="anchor-alias" aria-hidden="true"></div>

### 11.5 为何遗漏这些要素的方案终究只是补丁

OpenShell 可以提供沙箱、实施监督、证明策略合规并外挂 BlueField Sentry，但它并未实现 EOC 的调度方案、JCP 的计量授权、JouleContract 的提交条款，也没有实现带有诚实计量标签的 S0 至 S7 隔离阶梯。OpenHuman 可以将工具关进隔离牢笼并将提权操作留在宿主机上，但它并未把“运行所需的能量”作为拒绝行动的判定条件。这些都是“固定地板打补丁”模式的共性机制：它们是有价值的工程实践，但并非本研究追寻的终点。

**将能量作为操作系统资源并非新鲜事物。** ECOSystem 曾将能量列为一等公民资源：它为每个任务分配一种名为“currentcy”的单位，并在任务的 currentcy 耗尽时将其停止（Zeng, Ellis, Lebeck and Vahdat, ASPLOS 2002, DOI:[10.1145/605397.605411](https://doi.org/10.1145/605397.605411)）。Cinder 为每个主体提供由能量水龙头（taps）补给的能量储备（reserves），并允许像能力凭证一样对储备进行委托与细分（Roy et al., EuroSys 2011, DOI:[10.1145/1966445.1966459](https://doi.org/10.1145/1966445.1966459)）。Odyssey 通过降低应用程序数据的保真度来达成电池续航目标（Flinn and Satyanarayanan, SOSP 1999, DOI:[10.1145/319151.319155](https://doi.org/10.1145/319151.319155)）。EnerJ 将数据类型划分为精确型与近似型，以便让近似部分运行在更低功耗的硬件上（Sampson et al., PLDI 2011, DOI:[10.1145/1993498.1993518](https://doi.org/10.1145/1993498.1993518)）。Barroso 与 Hölzle 提出服务器功耗应与所完成的工作量成正比（*Computer* 40(12), 2007, DOI:[10.1109/MC.2007.443](https://doi.org/10.1109/MC.2007.443)）。Linux 依据处理器的能量模型放置任务（能量感知调度 Energy Aware Scheduling，[kernel docs](https://docs.kernel.org/scheduler/sched-energy.html)），并通过 powercap 框架限制功率上限。上述每一项工作都在预算能量或削减能耗，但它们无一将“提交”建立在“计量焦耳界限内获得经证书核准的结果”这一条件之上。ECOSystem 与 Cinder 只是在预算耗尽时叫停任务；而 JouleContract 则在证书验证失败或即将越过焦耳上限时拒绝提交，并将该拒绝封装进收据。这种在程序外部裁决、将正确性门槛与焦耳上限合二为一的机制，正是上述标准所带来的核心增量。

---

<div id="12-what-the-problems-require" class="anchor-alias" aria-hidden="true"></div>

## 12. 上述问题所要求的架构

第 2 节至第 11 节所揭示的诸多问题，归根结底是同一个问题：底层地板被默认固定不变；智能体被外部包裹；运行所需的能量并非拒绝行动的判定条件；权限是弥散在环境中的默认权限（ambient authority）；能量计量要么把估计器当成实测值，要么干脆缺位；指令契约、机器法则、构建系统、客户机、翻译层与人机表面各自为政，分属互不共享同一意图的独立产品。

这些问题所呼唤的，正是类似 JouleOS 的解决方案：硬件、运行时、编程语言与人机表面共同构成单一产物；单一意图流被下降（lower）到运行时实测所处的坐标之上；WebAssembly 运行时是外部可见的操作系统，而裸机内核则是机器法则原生驻留的坐标。JouleOS 正是这一类型的研发项目。

<div id="121-what-the-readme-says-it-is" class="anchor-alias" aria-hidden="true"></div>

### 12.1 README 对其定位的描述

JouleOS 在其 README 中被描述为在通用商用硬件上实现的 Unified Design Architecture（统一设计架构）运行时。在该架构命题中，硬件、运行时、编程语言与人机表面是协同设计的单一产物。由于该项目并不自研物理硅片，运行时会在启动时测量自身所处的环境坐标并据此向下编译：即单一意图中间表示（intent intermediate representation），在启动阶段针对控制向量进行特化。

代码树采用 Rust 编写。可信计算基（TCB）是受 THEOREM 文档所声明代码行数上限约束的 `joule-os-kernel` crate。提前编译（AOT）解释执行包含在可信计算基之内；基于 Cranelift 的即时编译（JIT）则位于可信计算基之外的兄弟 crate 中。由于 Cranelift 依赖标准库，它在构造上根本无法链接进裸机 `no_std` 内核。这种链接器层面的拒绝本身就是结构性证明，而非一纸策略备忘录：它是由链接器保证的隔离证明，但并非针对内核本身的机器检查形式化证明。seL4 的形式化证明覆盖的是其内核 C 代码相对于规范的功能正确性（Klein et al., SOSP 2009, DOI:[10.1145/1629575.1629596](https://doi.org/10.1145/1629575.1629596)），并未涉及能量。当今尚无任何内核自带关于焦耳的形式化证明。

资料来源：[jos.transaction.science](https://jos.transaction.science/) 以及 JouleOS 项目文档（README、架构说明、内核定理说明）。其源码树尚未公开，此处陈述属于项目方主张。

<div id="122-single-level-store" class="anchor-alias" aria-hidden="true"></div>

### 12.2 单级存储

内存中的字节就是持久化字节，持久化路径上不存在序列化与反序列化步骤。界面、界面内容、意图历史以及能力账本共同驻留在一片由稳定对象标识符索引的映射内存区（mapped arena）中。每一次状态变更都包裹在附带撤销日志（undo log）的单次变更事务内，从而保证在任意指令边界发生掉电时，变更要么完整回滚，要么完整提交。README 将 Twizzler 与 Corundum 列为技术谱系渊源，并声明该切换已在第 3 切片（slice 3）中落地。

<div id="123-cascade-under-energy-oriented-computing" class="anchor-alias" aria-hidden="true"></div>

### 12.3 Energy-Oriented Computing 下的级联

依照 EOC 0.2 版规范，多族精化算子按能耗从低到高排列成级联。README 将 Lawful 族置于约 1 微焦耳量级，将 LlmInLoop 族置于约 5 毫焦耳量级，二者之间还设有若干中间精化族。调度器始终优先挑选能够满足要求的最低成本算子族。检查阶段是完全确定性的：包括模式校验、约束求值与溯源验证，不存在“以大语言模型充当裁判”的做法。该项目自身的 README 声称，相对于“事事调用大语言模型”的基准语料库，其单次工作焦耳比降低了约十万倍。这一数字属于来自 JouleOS README 的**项目方主张**，并非本研究的实测结果；本研究未就该比值提供测试方法学、基线工作负载、硬件配置或任务复杂度归一化说明。软件参考路径准则依然适用：估计值不是 `measured_j`。

没有物理能量计时，运行时依然可以限制工作量上限。例如 Wasmtime 的燃料（fuel）机制统计已执行的 WebAssembly 操作数，并在燃料耗尽时触发陷入（[Wasmtime docs](https://docs.wasmtime.dev/examples-interrupting-wasm.html)）。但燃料只是指令计数，而不是焦耳：取决于内存访存流量、运行频率以及底层计算基底，1 单位燃料所消耗的实际物理能量可能相差悬殊。真正的焦耳上限需要物理能量计，或者明确贴上估计标签的估计值。

<div id="124-capability-ledger" class="anchor-alias" aria-hidden="true"></div>

### 12.4 能力账本

能力凭证在构造上不可伪造：唯有内核账本能够签发带类型的能力凭证。权限委托取交集运算；权限吊销通过代数（generation）递增以构造性方式即时生效。THEOREM 文档声明了由一致性测试套件强制执行的公理与不变量。八种带类型的能力类别门控着所有 I/O 路径，系统中不存在弥散的环境默认权限。

<div id="125-energy-oracle-with-provenance" class="anchor-alias" aria-hidden="true"></div>

### 12.5 带溯源标签的能量预言机

凡硬件平台暴露能量计数器之处，能量预言机（energy oracle）均直接读取计数器：在 Apple M 系列硬件上读取进程能量接口，在 Linux 上读取 RAPL，在其他平台上则使用估计器。抬头显示界面（HUD）会明确标注能量数据来源；估计器标签绝不等同于实测焦耳。即便在部分处理器上，RAPL 本身也带有模型推算成分：Schöne 等人发现 AMD Zen 2 上的 RAPL 属于建模推算而非物理实测，它会遗漏操作数数值本身对功耗的影响，因此他们判定其不适合用于优化总能耗（arXiv:[2108.00808](https://arxiv.org/abs/2108.00808)）。正因如此，RAPL 读数会在其溯源标签中一并携带处理器家族信息。单次工作焦耳数的“工作类别”按类别分别定义，绝不跨类别相加；这种不可互换性（non-fungibility）是该项目架构笔记中的核心不变量。

为了在可执行代码中形式化这一隔离准则，`jcp-satb-cad-spine` 及其 `openie-cad` 桥接模块（`cad-joules::jcp_satb_bridge`）将系统与任务边界输入/输出（`SATB-IO`）格（`L0..L4` 边界 × `A1, A2, B, C, D, P, N` 归因准则）与 `JCP` `JCR-1` 能量等级严格对齐：位于 `L0..L2` 且满足 `A1..B` 的串联物理电源轨分流器映射为 `HwShunt`（`Whole` 或 `Partial`，即 `measured_j`）；厂商不透明片上系统计数器（`IOReport`、`RAPL`、`NVML`、`ri_energy_nj`）映射为厂商不透明 `HwShunt`（`reported_j`，绝不静默提升为 `measured_j`）；`C` 类利用率分摊（如 `Kepler` CPU 份额）映射为 `ModelBased`（`reported_j`）；`D` 类解析模型映射为 `Estimator`（`est_j`）；未经证明的 `L4` API 则映射为 `NotAvailable`。覆盖全部 `280 × 280 = 78,400` 个状态对的穷举性质测试验证了下确界算子（meet operator）绝不会虚增溯源等级或电源轨覆盖范围（`Whole ∧ Partial = Partial`）；与此同时，`SATB` 证伪器 6（空闲基线漂移 `<= 5.00%`）会在宿主机背景漂移超过 `500` 个基点时丢弃 `derived_marginal_uj`，而 `SATB` 步骤 7 则在 `1 µJ` 容差内检查顺序阶段能量守恒。在微控制器这一级（第 4.1 节）上，配套的 `MEI-JCP-Tag-v1` 开源硬件包（[Metabolic Intelligence（代谢智能）](/products/mei/) 第 4.4 节）在零 DRC 违规的 `32 mm × 24 mm` 双层 PCB 上集成了 `100 mΩ` `INA238` 分流器与 `256-Kb` SPI `FRAM` `JCR-1` 收据环（在完成物理实验台组装前标记为 `board_metered: false`），并在 `10,000` 次模拟冷链唤醒中验证了：链式 `hold` / `settle` 分片机制能够在 `-20 °C` `CR2032` 电压跌落时拒绝非必要无线电突发，同时 100% 保留安全关键型温漂越限警报。

<div id="126-unified-design-architecture-and-the-runtime-that-is-seen" class="anchor-alias" aria-hidden="true"></div>

### 12.6 Unified Design Architecture 与可见运行时

Unified Design Architecture 指代单一协同产物：硬件、运行时、编程语言与人机表面协同设计。运行时在启动阶段测量其所处坐标，并将单一意图流下降到该坐标之上。控制向量包含四个正交维度：地址空间所有权、能力强制执行、持久化直接性以及调度触达范围。浏览器没有持久化命名空间，但拥有坚硬的能力隔离墙；托管进程位于宿主机的命名空间之内；裸机则独占地址空间并自行构建能力纪律。

如前文所定义，WebAssembly 是面向基于栈的虚拟机的二进制指令格式，而非芯片的物理指令集。WebAssembly 运行时就是外部可见的操作系统：同一个模块在托管坐标、裸机坐标以及浏览器中具有完全一致的语义。虚拟机与容器各自都是一种坐标，各自提供一道隔离边界；WebAssembly 运行时则是被下降到该边界之上的操作系统。一旦所处坐标无法兑现能力或能量保障，意图即予以拒绝。

裸机内核是机器法则原生驻留的坐标。其可信计算基无需宿主标准库即可完成链接，即时编译器被严格隔离在该基座之外。裸机内核并不是第二个独立产品，外部硬件基底只是不同的目标机器；对外呈现的始终是同一个模块、同一份收据与同一种拒绝机制。

资料来源：[jos.transaction.science](https://jos.transaction.science/) 以及关于 Unified Design Architecture、下降编译与 WebAssembly 运行时 crate 的 JouleOS 项目文档。源码树尚未公开。

---

<div id="13-design-guide-what-to-require" class="anchor-alias" aria-hidden="true"></div>

## 13. 设计指南：应当提出哪些要求

一份设计指南最终应当落脚于读者可逐条核验的技术要求，而非品牌偏好。

1. 先点明职责，再谈产品名称：区分内核、构建系统、中间件、虚拟机监控器、客户机、翻译层与人机表面。
2. 保持概念边界清晰：Yocto 是构建系统，ROS 2 是中间件，seL4 是形式化验证微内核，Linux、XNU 与 Windows 内核是内核，汇编位于指令集身旁。
3. 在一手官方页面明确声明其内核之前，将商用 HarmonyOS、WeensyOS 与 Taos 保持为未决状态。
4. 将智能体视为受机器法则管辖的客户机程序，而不是凌驾于人之上的新层级。
5. 要求采用“状态构造、检索、精化、检查”而非基于词元的调度方案：即 Energy-Oriented Computing。
6. 要求采用将能力与焦耳预算绑定、在委托时逐级收窄权限、将工具输出视为数据、在模型外部执行检查并封装 JCR-1 收据的运行法则：即 Joule Context Protocol。
7. 要求提交对象具备前置条件、后置条件、不变量、可变帧与焦耳上限：即 JouleContract。
8. 要求选用满足工作需求的最低 S0 至 S7 隔离层级，并附带显式授权、HwShunt / ModelBased / Estimator 计量标签以及远程证明：即沙箱标准。
9. 要求调度方案、能量计量器与拒绝机制运行在机器自身之上，且每一笔能量读数都标明其来源。
10. 要求针对每个实测坐标下降单一意图流，以 WebAssembly 运行时作为可见操作系统，并以裸机内核作为机器法则原生驻留的坐标。

---

<div id="14-claim-ledger" class="anchor-alias" aria-hidden="true"></div>

## 14. 主张台账

类别说明：定义（Definition，本文采用的范畴区分）、有据事实（Sourced fact，公开页面或文件明确记载的事实）、项目主张（Project claim，具名项目自身给出的数值或状态）、OpenIE 分析（OpenIE analysis，在 OpenIE 作者未发表的技术栈分析或收敛性分析中陈述的结论）。

| 主张 | 类别 | 来源 |
| --- | --- | --- |
| 计算机是硬件。软件是在约束条件下编写的应用工程。 | 定义 | OpenIE 定义 |
| 教学顺序：硅材料、芯片、电路板、固件、指令集、硬件抽象、操作系统、编译器与运行时、程序、人机界面。 | 定义 | 技术栈分析 §2 |
| 汇编位于指令集身旁，而非第十一个编号层级。 | 定义 | 技术栈分析 §2 |
| Yocto 是构建系统；其所生成镜像内部的内核是 Linux。 | OpenIE 分析 | 技术栈分析 §4 |
| ROS 2 是中间件，而非操作系统。 | OpenIE 分析 | 技术栈分析 §4 |
| seL4 是形式化验证微内核；内核代码即特权模式代码。 | OpenIE 分析 | 技术栈分析 §4 |
| Linux、XNU 与 Windows 内核均属内核（Windows 内核沿用 Microsoft 驱动文档中的称谓）。 | OpenIE 分析 | 技术栈分析 §4 |
| 六项契约：指令契约、机器法则、构建契约、客户机契约、翻译层契约、人机表面契约。中间件、HAL、固件、发行版均不构成第七项契约。 | OpenIE 分析 | 收敛性分析 |
| 商用 HarmonyOS 内核、WeensyOS 与 Taos 保持未决。 | OpenIE 分析 | 技术栈分析 §11；收敛性分析 §4 |
| NVIDIA 开放智能体安全平台 / OpenShell 于 2026 年 9 月 28 日发布；含沙箱、监督器、策略与可选 BlueField Sentry。 | 有据事实 | https://developer.nvidia.com/blog/add-runtime-controls-to-ai-agents-with-nvidia-openshell/ ; https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Open-Agent-Safety-Platform-to-Secure-Agents-From-Testing-to-Deployment/default.aspx |
| OpenHuman 采用 Rust 编写，GPL-3.0 许可，早期测试版；核心驻留于宿主机；沙箱后端为 None / Local / Docker；ReadOnly 在隔离牢笼强制层面解析为 None；提权工具脱离牢笼运行；README 密度数据为内存测量值。 | 有据事实 / 项目主张 | https://github.com/tinyhumansai/openhuman ; https://github.com/tinyhumansai/openhuman/pull/3261 |
| EOC 流水线为状态构造、检索、精化、检查；不以词元为单位。 | 有据事实 | [eoc.transaction.science](https://eoc.transaction.science/) |
| JCP 授权凭证将能力绑定至焦耳预算；子级授权收窄权限；工具输出视为数据；在模型外部检查；生成 JCR-1 收据。 | 有据事实 | [jcp.transaction.science](https://jcp.transaction.science/) |
| JouleContract 提交对象包含前置条件、后置条件、不变量、可变帧与焦耳上限（页面源码）；v0.3 草案正文在 §3 中规定前置条件、后置条件、不变量与焦耳上限。 | 有据事实 | [joulecontract.transaction.science](https://joulecontract.transaction.science/)；v0.3.0 草案正文尚未公开发布 |
| S0 至 S7 沙箱阶梯；选用满足要求的最低层级；计量标签为 HwShunt / ModelBased / Estimator；含远程证明。 | 有据事实 | [sandbox.transaction.science](https://sandbox.transaction.science/) |
| JouleOS：单级存储、EOC 级联、能力账本、带溯源标签的能量预言机、Rust 实现、小型 TCB、AOT 在 TCB 内而 JIT 在外、支持裸机与托管运行。 | 项目主张 / 有据事实 | [jos.transaction.science](https://jos.transaction.science/)；项目文档（源码树未公开） |
| 能量作为操作系统资源：ECOSystem currentcy、Cinder 储备与水龙头、Odyssey 保真度调节、EnerJ 近似类型、能量成比例计算、Linux EAS。以上均未将提交门控建立在计量焦耳界限内的证书结果之上。 | 有据事实 / 文献解读 | 第 11.5 节所列 DOI |
| Wasmtime 燃料统计操作数而非焦耳；AMD Zen 上的 RAPL 含建模成分；seL4 的证明针对功能正确性而非能量。 | 有据事实 | 第 12.1、12.3、12.5 节 |
| JouleOS README 称 Lawful 约为 ~1 µJ，LlmInLoop 约为 ~5 mJ，在特定语料库上较全量调用 LLM 降低约 ~10^5×。 | 项目主张（仅限 README；非本研究实测） | [jos.transaction.science](https://jos.transaction.science/)；项目 README |
| Unified Design Architecture 是按每个实测坐标下降的单一产物；WebAssembly 运行时是可见表面；虚拟机或容器均属坐标；裸机内核是法则原生驻留之处，而非第二个独立产品。 | 定义 / 源码树设计解读 | 项目文档（源码树未公开） |
| `jcp-satb-cad-spine` 将 `SATB-IO`（`L0..L4 × A1..N`）映射至 `JCP` 等级（`78,400` 个下确界状态对，`0` 次静默越级），强制执行 `Falsifier 6`（`<= 5.00%` 漂移）与 `Step 7`（`<= 1 µJ` 求和守恒），并在 `310` 项通过的 Rust 测试中验证 Ed25519 `JCR-1` 收据链。 | 有据事实（软件参考测试） | 第 11.2、12.5 节；`jcp-satb-cad-spine` 套件 |
| `MEI-JCP-Tag-v1`（`32 mm × 24 mm` 双层 PCB，`0` 项 DRC 违规，含 `INA238` + `FRAM` 及 `36 × 28 × 7.5 mm` B-Rep 外壳）通过 `hold` / `settle` 分片在 `10,000` 次模拟 `-20 °C` 唤醒中保留全部 `40 / 40` 条关键警报；`board_metered: false`，`measured_j: null`。 | 有据事实（CAD + 仿真包） | 第 12.5 节；[Metabolic Intelligence（代谢智能）](/products/mei/) §4.4 |
| Horizon `H56`（`joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）：`26-PD` + `3-VM` `seL4` 虚拟机监控器（Ring-0 驱动/JSON/TLS/Ed25519 代码行数为 `0`：`netd`、`signer`、`intentd` 均位于 Ring 3）、实机 Alif Ensemble DK-E7 四核 CPU + 双 `Ethos-U55` Vela（`CONV+POOL+ADD`）+ 双向 `J28 DWMAC` 硬件法定人数、`VirtIO 1.2`（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）、后量子 `FIPS 203 ML-KEM-512` / `ML-DSA-44` / `SLH-DSA-SHA3-128` / `NIST SP 800-232 Ascon` 门槛，以及 `55` 条经 Lean `4.36.0` 内核检查的定理。 | 有据事实（公开参考提交） | 第 15.1 节；`openIE-dev/joule-os-sota`、`hardware-invariance`、`joule-os-tristack` |
| Horizon `H63`（`hardware-invariance @ 10060fb`，[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`39-PD` + `3-VM` 垃圾回收最小化 `seL4 Microkit 2.1.0`（`3.70 MiB` `loader.img`、`1,210` 个 CapDL 根对象、`24` 道零写入被动 MCS 门槛、`12/12` 次冷重启 = `696/696` 轮）、`Qualcomm QCM6490` 零编译 `13,120 B` `QnnContext` `.bin`（`466..506 µs` 对比 `.dlc` 的 `1,152..1,253 µs`，提速 `2.47x..2.69x`）+ 直接有符号 `Adreno 643` `OpSDotAccSat`（`4454`）+ `0` 跳 `6` 胶囊 `WAIOSWG4`、`Alif Ensemble E7` 四纪元 `OSPI0 AES-128` + `8` 级 Vela（`26` 个算子，`12,544` 次 MAC）+ 双向 `IEEE 1588-2008` `PTP` 伺服（`-24,960 ns -> 40 ns`，`624x` 收敛，`4,520 ns` 路径延迟）、`Slot O` 精确 `Q12`/`Q24` 闭环（`q24_raw_dist_o = 0`，`q12_subdist_o = 0`），以及 `107` 条 Quad-Stack / 共 `148` 条无选择公理 `Lean 4.36.0` 定理（`I1 = 128 µJ`）。 | 有据事实（公开参考提交） | 第 15.2 节；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H64`（`hardware-invariance @ 5eda7bf`，[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`41-PD` + `3-VM` 垃圾回收最小化 `seL4 Microkit 2.1.0`（`3.75 MiB` `loader.img`、`1,262` 个 CapDL 根对象、`26` 道零写入被动 MCS 门槛、`12/12` 次冷双板引导运行 = `720/720` 轮）、`PD #33`（`0x88CD` `WAIOSMGQ`）`QCM6490` 多图共享 `QnnContext` `.bin`（`numGraphs = 2`、`34 = 17 + 17` 个算子、`25,544 B`、CRC `0x461af0e2`、`1,334-1,704 µs` 对比 `2,756-3,295 µs` = 提速 `2.07×`）+ `Adreno 643` `Wave-128` 协作子组前缀扫描（`scan_s8 = 463`）+ `OpSDotAccSat` + `0` 跳 `896 B` `7` 胶囊 `WAIOSWG5`（`1,422 B < 1,472 B` Wi-Fi MTU）、`PD #34`（`0x88CE` `WAIOSPPS`）`Alif Ensemble E7` 五纪元 `OSPI0 AES-128`（`5` 个密钥槽，`keyrot5 = 0x83051091`）+ `9` 级 `Arm Vela 5.2.0`（`30` 个 NPU 算子，`14,656` 次 MAC，`0%` CPU 回退）+ `Synopsys DWMAC4` `IEEE 1588-2008` `PPS0` 硬件目标时间触发（`0 ns` 触发延迟，`TSTARGT0 = 0x2`，`TSTRGTERR0 = 0`）门控 `11 × 142 B = 1,562 B` `J28` 突发帧、`13` 路 `JOUARENA` `Slot P` 双正交纪元新鲜度闭环（`q24_raw_dist_p = 0`、`prov_p > prov_o`、`crc_p = 0xf4aaf87f != crc_o`、`O(1)` 协同回滚），以及 `111` 条 Quad-Stack / 共 `155` 条无选择公理 `Lean 4.36.0` 定理（`I1 = 128 µJ`）。 | 有据事实（公开参考提交） | 第 15.3 节；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| Horizon `H65`（`hardware-invariance @ db58d86` / `0166305`，[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）：`43-PD` + `3-VM` 垃圾回收最小化 `seL4 Microkit 2.1.0`（`3.81 MiB` `loader.img`、`1,323` 个 CapDL 对象、`28` 道零写入被动门槛、横跨 `12/12` 次双板引导运行的 `744 / 744` 轮冷重启验证、`+0` Ring-0 LoC）、`PD #35`（`0x88CF` `WAIOSMEM`）`QCM6490` 零拷贝 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`）跨 `3` 图共享 `QnnContext` 内的 `6` 个 `QnnMem_register` 句柄共享（`2,182 µs` 对比 `4,565 µs` = 提速 `2.09×`）+ 零拷贝 `VK_EXT_external_memory_dma_buf` `Adreno 643` `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`）封入第 6 纪元 `0` 跳 `1,024 B` `8` 胶囊隧道（`1,400 B < 1,472 B` MTU）、`PD #36`（`0x88D0` `WAIOSTSN`）`Alif Ensemble E7` 六纪元 `OSPI0 AES-128`（`keyrot6 = 0x83061091`）+ `10` 级 `Arm Vela 5.2.0`（`34` 个 NPU 算子，`16,768` 次 MAC，`0%` CPU 回退）+ `Synopsys DWMAC4` 硬件 TSN 门控调度（`MTL_TxQ0_Op_Mode = 0x0007000a`，`1,704 B` `J28` 二层突发帧）、`I1 = 128 µJ` 下 `14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格闭环（第 31 纪元溯源，`q24_raw_dist_q = 0`，`O(1)` 协同回滚），以及 `115` 条 Quad-Stack / `WaiosProofs` 总计 `189` 条无选择公理 `Lean 4.36.0` 定理。 | 有据事实（公开参考提交） | 第 15.4 节；[`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) |
| `open-standards`（`JCP` `C17`、`C21`、`C25`、`C36`；`JCR-1 v1.2`）：持久化修正接受流、受污染子预算精确 `u64` 扣减、`RAPL 10 ms` / `NVML 100 ms` 计数器更新周期下限（更短跨度一律定级为 `Est`，绝不定为 `HwShunt`）、`S2` Wasm 燃料与微虚拟机能量越界封存、`DPoP` + `RFC 9396/8693` 授权衰减、混合 `ML-DSA + Ed25519` 复合收据（`213` 项跨语言裁决），以及 `JouleClaw` 反事实引证支撑与欧盟机械法规附件 III（Annex III）Merkle 安全日志。 | 有据事实（开放标准套件） | [/standards/](/standards/)；第 15.1 节 |

---

<div id="15-jouleos" class="anchor-alias" aria-hidden="true"></div>

## 15. JouleOS

JouleOS 是由 OpenIE 作者旨在满足第 13 节各项要求而构建的一项具体设计方案。本文将其作为研究对象加以记述，而非将其当作论证上述要求的证据。硬件、运行时、编程语言与人机表面构成单一产物，这一架构安排的名称即为 Unified Design Architecture。

运行时测量其所占据的坐标，并将单一意图流下降到该坐标之上。所谓坐标，可以是浏览器、托管进程、虚拟机、容器或裸机。WebAssembly 是面向基于栈的虚拟机的二进制指令格式，而非芯片的指令集；WebAssembly 运行时就是外部可见的操作系统。同一个模块在每一个坐标上都具有相同的语义；一旦所处坐标无法兑现能力保障或能量保障，意图即予以拒绝。

机器的法则是一份能力账本：唯有内核能够签发带类型的能力凭证，委托只能收窄已授予的权限，吊销通过代数递增实现，不存在弥散的环境默认权限。

持久化采用单级存储：内存中的字节即为持久化字节，每一次变更都在指令边界处原子地提交或回滚。

调度方案采用 Energy-Oriented Computing：精化算子族按成本从低到高依次运行，检查阶段完全确定，不以大语言模型充当裁判。该项目声明 Lawful 约为 1 微焦耳量级，LlmInLoop 约为 5 毫焦耳量级。

能量计量器读取平台所暴露的硬件计数器并标明来源：在 Apple Silicon 上该来源为进程能量接口，在 Linux 上为 RAPL，在其他平台上则为估计器；估计器绝不等同于实测焦耳，且不同工作类别之间绝不直接相加。

裸机内核是这套法则原生驻留的坐标：其可信计算基体量精简，无需宿主标准库即可完成链接，即时编译被严格置于该基座之外。而在其他每一个坐标之上，运行的都是同一个运行时；裸机内核并不是第二个独立产品。

<div id="151-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 15.1 2026 年 11 月 Horizon `H56` 虚拟机监控器、Alif DK-E7 法定人数与后量子收据主干（`@ d744028` / `@ 87b3a52` / `@ 90fa086`）

跨越 `joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086` 与 [`open-standards`](/standards/) 的三项公开工程里程碑，在虚拟机监控器、嵌入式 NPU/以太网硅片、后量子密码学以及机器检查证明四个维度上具体实现了第 13 节的各项要求：

- **`26-PD` + `3-VM` `seL4` 虚拟机监控器（`joule-os-sota @ d744028`）**：Horizon `H56` 将执行切分为 `26` 个 `seL4` 保护域（protection domains）与 `3` 台隔离虚拟机，实现 **`0` 行 Ring-0 驱动、JSON、TLS 或 Ed25519 代码**，将 `netd`、`signer` 与 `intentd` 完全移入通过 **`VirtIO 1.2`**（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）环形队列互连的无特权 Ring-3 保护域中。
- **实机 Alif Ensemble DK-E7 硬件法定人数（`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）**：跨越 **Alif Ensemble DK-E7** 四核 CPU 复合体（`Cortex-A32` + 双核 `Cortex-M55`）、运行 Vela 编译算子（`CONV+POOL+ADD`）的双 **`Ethos-U55`** 微型 NPU 以及双向 **`J28 DWMAC`** 以太网帧，执行实机异构硬件法定人数（quorum）共识。
- **后量子密码学门槛与 `55` 条 Lean `4.36.0` 定理**：准入与收据边界强制执行 `FIPS 203 ML-KEM-512` 密钥封装、`ML-DSA-44` 与基于无状态哈希的 `SLH-DSA-SHA3-128` 数字签名，以及 `NIST SP 800-232 Ascon` 认证加密，并附带 **`55` 条经 Lean `4.36.0` 内核检查的形式化定理**。
- **`open-standards` `JCP` 与 `JCR-1 v1.2` 对齐**：强制执行 `JCP` 条款 `C17`、`C21`、`C25` 与 `C36`（持久化修正接受流、受污染子预算精确 `u64` 扣减、`RAPL 10 ms` 与 `NVML 100 ms` 计数器更新周期下限，其中短于该周期的时间跨度一律定级为 `Est` 而绝不定为 `HwShunt`、`S2` WebAssembly 燃料与微虚拟机能量越界封存，以及 `DPoP` + `RFC 9396/8693` 授权衰减）、`JCR-1 v1.2` 混合 `ML-DSA + Ed25519` 复合收据（`213` 项跨语言裁决一致），以及带欧盟机械法规附件 III（Annex III）Merkle 安全日志的 `JouleClaw` 反事实引证支撑。

<div id="152-december-2026-horizon-h63-39-pd-370-mib-gc-minimized-sel4-zero-compile-qnncontext-bin-and-bidirectional-ieee-1588-2008-ptp-servo--10060fb" class="anchor-alias" aria-hidden="true"></div>

### 15.2 2026 年 12 月 Horizon `H63`：`39`-PD `3.70 MiB` 垃圾回收最小化 `seL4`、零编译 `QnnContext` `.bin` 与双向 `IEEE 1588-2008` `PTP` 伺服（`@ 10060fb`）

在 Horizon `H56`（`26` 个保护域）与 Horizon `H62`（`37` 个保护域）的基础上，**Horizon `H63`**（`hardware-invariance @ 10060fb`，详述于 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）将 Quad-Stack 虚拟机监控器扩展至 **`39` 个 `seL4 Microkit 2.1.0` 保护域与 `3` 台第 2 阶段（Stage-2）虚拟机**，同时向 `joule-os-kernel` Ring-0 基座新增的代码行数为 **`+0` 行**：

- **`3.70 MiB` 垃圾回收最小化 `seL4` 镜像与 `24` 道零写入被动门槛**：使用 `--gc-sections -u microkit_name -u microkit_passive` 链接全部 `39` 个保护域，将 `loader.img` 从 `15.72 MiB`（`4,225` 个静态 CapDL 对象）缩减 `4.25×` 至 **`3.70 MiB`（`1,210` 个静态 CapDL 根对象，`ppcall = 45.4 µs`）**，在严格 `I1 = 128 µJ`（`112 + 11 + 1 + 4 = 128 µJ`）能量守恒约束下，跨越 **`12 / 12` 次冷掉电重启（`696 / 696` 个确定性轮次）**，将不可信边缘硬件入口隔离在 **`24` 道持有零可写共享内存映射（`rwMapCount = 0`）的被动 MCS 验证门槛**之后。
- **`Qualcomm QCM6490` 零编译 `QnnContext` `.bin` 与直接有符号 `OpSDotAccSat`**：在 **`466..506 µs`** 内冷加载持久化的 `13,120 B` 离线 `QnnContext` 二进制文件（`0x88CB` `WAIOSCTX`，`CRC-32 = 0x4c89c6e2`），相比 `.dlc` 中间表示编译所需的 `1,152..1,253 µs` **提速 `2.47×..2.69×`**，并将六个片上系统内部引擎（含 `Adreno 643` 原生 SPIR-V 1.6 `OpSDotAccSat` `4454` `sdot = 74`）锁定在未分片的 `0` 跳 `768 B` `6` 胶囊 `X25519 + Ascon-AEAD128` 数据报（`WAIOSWG4 -> WAIOSWGU`，`1,414..1,415 B < 1,472 B` Wi-Fi MTU）内部。
- **`Alif Ensemble E7` 双向 `IEEE 1588-2008` `PTP` 伺服与 `Slot O` 闭环**：将四纪元 `SE-RTSS` `OSPI0 AES-128` 密钥轮换（`keyrot4_tag = 0x83041091`）及并发 `8` 级 Vela 双 `Ethos-U55` 执行（`26` 个算子，`12,544` 次 MAC，`0%` CPU 回退）与**双向 `Synopsys DWMAC` 硬件发送（`TTSS`）+ 接收（`CTXT`，`23` 个描述符）`PTP` 伺服**（`0x88CC` `WAIOSSRV`）配对，将时钟偏移从 **`-24,960 ns` 锁定至 `40 ns`（`624×` 收敛，`4,520 ns` 路径延迟）**，并以**精确为零的 `Q24`、`Q12` 与 `Q8` 距离**（`q24_raw_dist_o = 0`，`q12_subdist_o = 0`）提升 `12` 路 `JOUARENA` **`Slot O`**，背后由跨越四个 OpenIE 代码仓库共 `1,592` 项六内核声明中的 **`107` 条 Quad-Stack / 共 `148` 条无选择公理 `Lean 4.36.0` 定理**提供形式化证明支撑。

<div id="153-december-2026-horizon-h64-41-pd-375-mib-sel4-multi-graph-shared-qnncontext-bin--wave-128-scan-and-synopsys-dwmac4-pps0-target-time-hardware-triggering--5eda7bf" class="anchor-alias" aria-hidden="true"></div>

### 15.3 2026 年 12 月 Horizon `H64`：`41`-PD `3.75 MiB` `seL4`、多图共享 `QnnContext` `.bin` + `Wave-128` 扫描与 `Synopsys DWMAC4` `PPS0` 目标时间硬件触发（`@ 5eda7bf`）

在 Horizon `H63`（`39` 个保护域）的基础上直接演进，**Horizon `H64`**（`hardware-invariance @ 5eda7bf`，详述于 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）将 Quad-Stack 隔离主干扩展至 **`41` 个 `seL4 Microkit 2.1.0` 保护域与 `3` 台第 2 阶段虚拟机**（`3.75 MiB` `loader.img`、`1,262` 个静态 CapDL 根对象、持有 `rwMapCount = 0` 的 **`26` 道零写入被动验证门槛**、横跨 **`12 / 12` 次双板引导运行共 `720 / 720` 个冷重启轮次**，且向 Ring-0 `joule-os-kernel` 新增 `+0` 行代码）：

- **`PD #33`（`0x88CD` `WAIOSMGQ`）：`QCM6490` 多图共享 `QnnContext` `.bin` 与 `Wave-128` 协作扫描**：在 **`1,334-1,704 µs` 内（对比双图分别构建的 `2,756-3,295 µs`，提速 `2.07×`）**水合加载共享的 `25,544 B` 多图 `QnnContext` 二进制文件（`numGraphs = 2`，`34 = 17 + 17` 个算子，CRC `0x461af0e2`），并同步运行 `Adreno 643` `Wave-128` 协作子组前缀扫描（`scan_s8 = 463`）、原生有符号 `OpSDotAccSat`，以及第 5 纪元 `0` 跳 **`896 B` `7` 胶囊 `WAIOSWG5` 隧道（`1,422 B < 1,472 B` Wi-Fi MTU）**。
- **`PD #34`（`0x88CE` `WAIOSPPS`）：`Alif Ensemble E7` 五纪元 `AES-128` + `9` 级 `Arm Vela 5.2.0` + `PPS0` 目标时间触发**：轮换 `5` 个 `OSPI0 AES-128` 硬件密钥槽（`keyrot5 = 0x83051091`），在并发双 `Ethos-U55` 核心上执行 `30` 个 NPU 算子（`14,656` 次 MAC，`0%` CPU 回退），并将 `H63` 双向 `PTP` 伺服（`-24,960 ns -> 40 ns`）与主动式 **`Synopsys DWMAC4` `IEEE 1588-2008` `PPS0` 硬件目标时间触发器（`0 ns` 触发延迟，`TSTARGT0 = 0x2`，`TSTRGTERR0 = 0`）**配对，精准门控 `11 × 142 B = 1,562 B` 的 `J28` 二层突发帧。
- **`13` 路 `JOUARENA` `Slot P` 双正交纪元新鲜度闭环与 `155` 条无选择公理 `Lean 4.36.0` 定理**：通过高 `56` 位纪元新鲜度（`prov_p > prov_o`，`crc_p = 0xf4aaf87f != crc_o`）确定性打破零距离定点平局（`q24_raw_dist_p = 0`，`q12_subdist_p = 0`，`dist_p = 0`），支持 `O(1)` 协同回滚（`tx_epoch: 28 -> 29 -> 30`），并在 **`111` 条 Quad-Stack / 共 `155` 条 `waiOS` 无选择公理 `Lean 4.36.0` 定理**上严格保持精确的 `I1 = 128 µJ` 能量守恒。

<div id="154-december-2026-horizon-h65-43-pd-381-mib-sel4-zero-copy-fastrpc-dma-buf--vulkan-subgroup-ballot-10-stage-vela--dwmac4-tsn-gate-schedule-and-slot-q-closure--db58d86" class="anchor-alias" aria-hidden="true"></div>

### 15.4 2026 年 12 月 Horizon `H65`：`43`-PD `3.81 MiB` `seL4`、零拷贝 FastRPC `DMA-BUF` + `Vulkan` 子组选票、`10` 级 `Arm Vela 5.2.0` + `Synopsys DWMAC4` TSN 门控调度与 `Slot Q` 闭环（`@ db58d86` / `0166305`）

由 Horizon `H64`（`41` 个保护域）进一步演进，**Horizon `H65`**（`hardware-invariance @ db58d86` / `0166305`，详述于 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/)）将 Quad-Stack 虚拟机监控器扩展至 **`43` 个 `seL4 Microkit 2.1.0` 保护域与 `3` 台虚拟机**（**`3.81 MiB` `loader.img`**、**`1,323` 个 `CapDL` 对象**、**`28` 道零写入被动门槛**、横跨 **`12 / 12` 次双板引导运行的 `744 / 744` 轮冷重启验证**、Ring-0 新增 `+0` 行代码，以及 **`115` 条 Quad-Stack / `WaiosProofs` 总计 `189` 条无选择公理 `Lean 4.36.0` 定理**）：

- **`PD #35`（`0x88CF` `WAIOSMEM`）：`QCM6490` 零拷贝 FastRPC `DMA-BUF` 与 `VK_EXT_external_memory_dma_buf`**：在 `3` 图共享 `QnnContext` 中跨 `6` 个 `QnnMem_register` 句柄零拷贝共享单份 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`，**`2,182 µs` 对比 `4,565 µs` = 提速 `2.09×`**），并配以 `Adreno 643` 零拷贝 `VK_EXT_external_memory_dma_buf` 执行 `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`），封入第 6 纪元 `0` 跳 `1,024 B` `8` 胶囊隧道（`1,400 B < 1,472 B` MTU）。
- **`PD #36`（`0x88D0` `WAIOSTSN`）：六纪元 `OSPI0 AES-128` + `10` 级 `Arm Vela 5.2.0` + `Synopsys DWMAC4` TSN 门控调度**：在 `Alif Ensemble E7` 上结合 `6` 纪元 `OSPI0 AES-128` 密钥轮换（`keyrot6 = 0x83061091`）、**`10` 级 `Arm Vela 5.2.0`（`34` 个 NPU 算子，`16,768` 次 MAC，`0%` CPU 回退）**，以及 `Synopsys DWMAC4` 硬件 TSN 门控调度表（`MTL_TxQ0_Op_Mode = 0x0007000a`，释放 `1,704 B` `J28` 二层突发帧）。
- **`14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格闭环**：在精确 `I1 = 128 µJ` 守恒约束下封存第 31 纪元溯源（`q24_raw_dist_q = 0`，支持 `O(1)` 协同回滚）。
