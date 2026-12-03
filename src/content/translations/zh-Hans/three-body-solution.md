---
title: "三体解决方案"
deck: "将关于计算失效的接口诊断转化为工程处方：横跨人、软件（作为编码理论的语言）以及作为约束与选择主体的硬件构建有向循环，借助语言星座与周期栈加以度量，以焦耳与兰道尔倍数定价，并弥合意图-语言、语言-织物与市场选择三大鸿沟。"
source: three-body-solution
lang: zh-Hans
complete: true
---

<div id="the-three-body-solution" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="已定义的缩略语与缩写">
  <li>AGI: 通用人工智能（Artificial General Intelligence）</li>
  <li>AGX: 自主机器图形与计算模组（Autonomous Machines Graphics and Compute Module）</li>
  <li>AMI: 美国微系统公司（American Microsystems, Inc.）</li>
  <li>FORM: 符号演算系统 FORM（Symbolic Manipulation System FORM）</li>
  <li>GF180: GlobalFoundries 180 纳米开放工艺节点</li>
  <li>GP: 数论计算器 GP（Gallery of Number Theory Calculator GP）</li>
  <li>IEEE: 电气与电子工程师协会（Institute of Electrical and Electronics Engineers）</li>
  <li>KB: 千字节（Kilobyte）</li>
  <li>NVIDIA: NVIDIA 加速计算硬件</li>
  <li>PARI: PARI 数论计算机代数系统</li>
  <li>SG13G2: IHP 130 纳米 SiGe BiCMOS 开放工艺节点</li>
  <li>SKY130: SkyWater 130 纳米开放 CMOS 工艺节点</li>
  <li>API: 应用程序编程接口（Application Programming Interface）</li>
  <li>ASIC: 专用集成电路（Application-Specific Integrated Circuit）</li>
  <li>AST: 抽象语法树（Abstract Syntax Tree）</li>
  <li>BLAKE3: BLAKE3 密码学哈希函数</li>
  <li>BLC: 二进制 λ 演算（Binary Lambda Calculus）</li>
  <li>BOND: BondWord 组合式接口证伪器家族（BondWord compositional interface falsifier family）</li>
  <li>C2: 良基循环变元与时钟原子</li>
  <li>C4: 显式快速失败守卫原子</li>
  <li>C25: Texas Instruments TMS320C25 数字信号处理器</li>
  <li>CAS: 比较并交换协调与内容寻址存储（Compare-And-Swap coordination and Content-Addressed Storage）</li>
  <li>CDC: 变更数据捕获与跨时钟域转换（Change-Data-Capture and Clock-Domain Crossing）</li>
  <li>CI: 置信区间（Confidence Interval）</li>
  <li>CID: 内容标识符（Content Identifier）</li>
  <li>CLBG: 计算机语言基准测试博弈（Computer Language Benchmarks Game）</li>
  <li>CMOS: 互补金属氧化物半导体（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CPU: 中央处理器（Central Processing Unit）</li>
  <li>DAG: 有向无环图（Directed Acyclic Graph）</li>
  <li>DBSP: 数据库流处理器增量视图维护（Database Stream Processor incremental view maintenance）</li>
  <li>DC: 直流电（Direct Current）</li>
  <li>DFS: 深度优先搜索（Depth-First Search）</li>
  <li>DOI: 数字对象标识符（Digital Object Identifier）</li>
  <li>DRAM: 动态随机存取存储器（Dynamic Random-Access Memory）</li>
  <li>DSP: 数字信号处理（Digital Signal Processing）</li>
  <li>E0: 能力与边界守卫原子</li>
  <li>E1: 输入域守卫原子</li>
  <li>E2: 效应包络守卫原子</li>
  <li>E3: 资源配额守卫原子</li>
  <li>E4: 隔离边界守卫原子</li>
  <li>E5: 机密清零原子</li>
  <li>E7: 证明守卫原子</li>
  <li>EARS: 面向需求的简易语法方法（Easy Approach to Requirements Syntax）</li>
  <li>ECST: 欧洲语音技术会议（European Conference on Speech Technology）</li>
  <li>EDN: 电子设计新闻（Electrical Design News）</li>
  <li>FFT: 快速傅里叶变换（Fast Fourier Transform）</li>
  <li>FNV: Fowler-Noll-Vo 哈希</li>
  <li>FPGA: 现场可编程门阵列（Field-Programmable Gate Array）</li>
  <li>G0: 原始节点类型粒度或常数时间查找档位</li>
  <li>G1: 规范化构造名称粒度</li>
  <li>G2: 概念词库粒度</li>
  <li>G3: 语义层粒度</li>
  <li>G4: 有界验证第四环</li>
  <li>GC: 垃圾回收（Garbage Collection）</li>
  <li>GEMM: 通用矩阵乘法（General Matrix Multiply）</li>
  <li>GF: 结构字段角色签名粒度</li>
  <li>HIL: 硬件在环（Hardware-in-the-Loop）</li>
  <li>HLDS: 高层数据结构（High-Level Data Structure）</li>
  <li>HMI: 人机界面（Human-Machine Interface）</li>
  <li>I1: 足迹同态不变式</li>
  <li>I2: 层内局部写入不变式</li>
  <li>I3: 完全中介不变式</li>
  <li>I4: 见证类型化不变式</li>
  <li>I5: 规范形式唯一性不变式</li>
  <li>IC: 集成电路（Integrated Circuit）</li>
  <li>ILP: 整数线性规划（Integer Linear Programming）</li>
  <li>INA238: Texas Instruments INA238 精密功率监测器</li>
  <li>INA260: Texas Instruments INA260 精密电流与功率监测器</li>
  <li>INA3221: Texas Instruments INA3221 三通道分流监测器</li>
  <li>IPC: 每周期指令数（Instructions Per Cycle）</li>
  <li>IR: 中间表示（Intermediate Representation）</li>
  <li>ISA: 指令集架构（Instruction Set Architecture）</li>
  <li>ISLE: 指令选择与降级表达式（Instruction Selection and Lowering Expressions）</li>
  <li>JEPA: 联合嵌入预测架构（Joint-Embedding Predictive Architecture）</li>
  <li>LLM: 大语言模型（Large Language Model）</li>
  <li>LSP: 语言服务器协议（Language Server Protocol）</li>
  <li>LUT: 查找表（Lookup Table）</li>
  <li>LUT6: 六输入查找表（Six-Input Lookup Table）</li>
  <li>M6: 带溯源标签的能耗收据原子</li>
  <li>MCP: 模型上下文协议（Model Context Protocol）</li>
  <li>MCU: 微控制器单元（Microcontroller Unit）</li>
  <li>MDL: 最小描述长度（Minimum Description Length）</li>
  <li>MHz: 兆赫兹（Megahertz）</li>
  <li>MLIR: 多级中间表示（Multi-Level Intermediate Representation）</li>
  <li>N64: 64 元素最小基底核心（64-Element Minimum Basis Nucleus）</li>
  <li>N90: 覆盖 90% 语料库使用量的构造计数</li>
  <li>N95: 覆盖 95% 语料库使用量的构造计数</li>
  <li>N99: 覆盖 99% 语料库使用量的构造计数</li>
  <li>NASA: 美国国家航空航天局（National Aeronautics and Space Administration）</li>
  <li>NBER: 美国国家经济研究局（National Bureau of Economic Research）</li>
  <li>NEC: 日本电气股份有限公司（Nippon Electric Company）</li>
  <li>OEIS: 在线整数数列百科全书（On-Line Encyclopedia of Integer Sequences）</li>
  <li>OLTP: 联机事务处理（Online Transaction Processing）</li>
  <li>OOPSLA: 面向对象编程、系统、语言与应用会议（Object-Oriented Programming, Systems, Languages, and Applications）</li>
  <li>PACMPL: ACM 编程语言汇刊（Proceedings of the ACM on Programming Languages）</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: 编程语言（Programming Language）</li>
  <li>PMIC: 电源管理集成电路（Power Management Integrated Circuit）</li>
  <li>QMA: 量子 Merlin-Arthur 复杂度类（Quantum Merlin-Arthur complexity class）</li>
  <li>R5: 数据流与调度合成残差轴</li>
  <li>R7: 密码学成帧与摘要原子</li>
  <li>RAPL: 运行平均功率限制（Running Average Power Limit）</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: 残差织物利用率（Residual Fabric Utilization）</li>
  <li>RISC-V: 第五代精简指令集计算机（Reduced Instruction Set Computer Five）</li>
  <li>S4: 有界缓存载体原子</li>
  <li>S5: 仅追加单调日志原子</li>
  <li>S6: 内部环状态载体原子</li>
  <li>SDF: 同步数据流（Synchronous Dataflow）</li>
  <li>SF: 规模因子（Scale Factor）</li>
  <li>SI: 国际单位制（International System of Units）</li>
  <li>SKI: S、K、I 组合子演算</li>
  <li>SOS: 结构操作语义（Structural Operational Semantics）</li>
  <li>SPRU011: Texas Instruments TMS320 系列开发支持参考指南</li>
  <li>SQL: 结构化查询语言（Structured Query Language）</li>
  <li>SRAM: 静态随机存取存储器（Static Random-Access Memory）</li>
  <li>SURF: 简洁范围过滤器（Succinct Range Filter）</li>
  <li>SWE: 软件工程（Software Engineering）</li>
  <li>TBP: 三体问题前作证伪器家族（Three-Body Problem predecessor falsifier family）</li>
  <li>TBS: 三体解决方案证伪器家族（Three-Body Solution falsifier family）</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: 动作时序逻辑（Temporal Logic of Actions）</li>
  <li>TMS320: Texas Instruments TMS320 数字信号处理器系列</li>
  <li>TMS32010: 第一代商用 Texas Instruments TMS320 处理器</li>
  <li>TMS32020: 第二代 Texas Instruments TMS320 处理器</li>
  <li>TMS320C25: CMOS 工艺 Texas Instruments TMS320C25 处理器</li>
  <li>TOPS: 每秒万亿次运算（Tera-Operations Per Second）</li>
  <li>TPC: 事务处理性能委员会（Transaction Processing Performance Council）</li>
  <li>TPS: 每秒事务数（Transactions Per Second）</li>
  <li>TS: TypeScript</li>
  <li>UCB: 通用编码基底（Universal Coding Basis）</li>
  <li>V2: 显式和类型变体消去原子</li>
  <li>V7: 显式编解码双射原子</li>
  <li>VAULT16: 16 存储体 64 千字节 LUT6 SRAM 存储库</li>
  <li>VIN: 输入供电电压轨（Input supply voltage rail）</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: WebAssembly 文本格式（WebAssembly Text format）</li>
  <li>WCET: 最坏情况执行时间（Worst-Case Execution Time）</li>
</ul>

*{{revision}}。[《AGI 的追求解决了计算中的三体问题》](/papers/three-body/)之续篇。配套实现：[通用编码基底（`UCB v2.0.0 @ 26f9f2a`）](/papers/universal-coding-basis/) · [研究 #35（`candidate L*_φ`）](/papers/ideal-language-derivation/) · [引导式实验 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [复现套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93`（`/threebody`）](https://scholar.askdavidc.ai/threebody)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

前作论文[《AGI 的追求解决了计算中的三体问题》](/papers/three-body/) [1] 将计算失效定位在各角色之间未经审视的交接边界上。本文将这一诊断转化为具体的工程处方。计算并非静态堆叠的层级栈，而是一个有向循环：理论提出构想，语言加以编码，硬件施加约束与选择，并将存活下来的结果（以及硅片拒绝制造的部分）作为修订后的理论反馈回去。硬件是一个拥有自身物理约束与商业激励的主动施动主体，而非被动的底层地板。本处方中的三体分别是**人**（意图与领域模型）、**软件**（作为编码理论的语言）以及**硬件**（施加约束与选择的计算织物）。三种失效模式分别坐落在这三者之间的三个接口上：**意图-语言鸿沟**、**语言-织物鸿沟**以及**市场选择鸿沟**；在市场选择鸿沟中，芯片厂商把资金投向原语张量中已经拥有现成客户群的狭窄切片（在当下即面向深度学习的稠密矩阵乘法），却让热力学性能更优的原语一直无人建造。两套开放仪器在不充当排他性高墙的前提下对整个循环进行度量：[语言星座（The Language Constellation）](/constellation/)（横跨 `12,117` 种编目语言的 `411` 个归一化语法，在受测的 $N = 64$ 正交生成元核心之上通过频率阈值函数 $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ 推导核心构造集合）以及[周期栈（The Periodic Stack）](https://compute.openie.dev/stack)（横跨 `34` 个代数族的 `265` 个不可约计算原语，其中 `33` 个单元已有量产专用硅片，其余 `232` 个仍为开放的硬件缺口）。表达力、兰道尔归一化效能与冗余度作为诊断仪器运作，而非准入门槛。可计算硬件中原语的完备性构成了结构性护城河：谁能填补这 `232` 个缺口，谁就能在完工总焦耳能耗上赢得下游计算。六项预先注册的证伪器（`TBS-F1` 至 `TBS-F6`）与四个开放理论问题为每一项主张划定了严格边界。

**通俗阐释**

1. 我们的第一篇三体论文指出了重大计算机失效从*何处*开始：各团队与各层级之间未成文的猜测。本续篇则明确阐明*应当建造什么*来修复这一闭环。
2. 计算机芯片并非中立的背景管道。芯片制造商只建造眼下能大批量售出的功能（目前就是神经网络所需的矩阵运算），而让 `265` 个基础计算构建块中的 `232` 个缺乏专用硬件支持。硅片上造出了什么，反过来又限制了软件与研究人员下一步去尝试什么。
3. 通过利用语言星座度量语言、利用周期栈测绘缺失的芯片运算、对每一次交接进行自动检查，并以焦耳与兰道尔单位为计算工作定价，这一闭环每转动一圈都会变得更加严密；谁为那些缺失的构建块造出硬件，谁就能在能效与速度上胜出。

<div id="1-from-diagnosis-to-prescription" class="anchor-alias" aria-hidden="true"></div>

## 1. 从诊断到处方

前作研究 [1] 确立了一项结构性诊断：当各自内部自洽的参与者（理论家、制造者与用户）跨越未经审视的边界交换规范、二进制文件与运行反馈时，物理单位、数值包络或指令契约上的微小失配会沿着每一个消费层向上传播（火星气候探测者号 [2]；阿丽亚娜 5 号 501 次航班 [3]；Hyrum 观察结论 [4]；抽象泄漏 [5]；需求与领域鸿沟 [6]）。借助组织镜像关系 [7]、信息隐藏设计规则 [8] 以及拉格朗日共转三体平衡解 [9, 10]，前作表明，只要检查每一项边界谓词，就能将修正限制在其所在的层级之内（[`/papers/three-body/`](/papers/three-body/)，命题 1 至命题 5）。

然而，当底层计算载体本身也在不断演进时，单凭诊断并不能告诉工程团队应当建造什么。把计算视作三个静态叠放的层级，遗漏了闭合整个回路的返回边。在工程实践中，计算是作为一个**有向循环**运作的：

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

硬件并非静候在软件下方的固定地板。通过物理极限与商业资本配置的双重作用，硅片主动筛选出哪些抽象能够廉价运行、哪些抽象陷入资源匮乏，Hooker 将这一机制命名为*硬件彩票（hardware lottery）* [11]。这些筛选结果会直接反馈回去，决定理论家下一步提出怎样的模型。延续前作 [1] 中的拉格朗日位置保持（station-keeping）图景，动态稳定性归属于在同一个共享且持续受检的参考系内维持的三体相互关系。本文在[第 2 节](#2-the-three-bodies-redefined)、[第 3 节](#3-the-directed-cycle-and-the-ratchet)、[第 4 节](#4-three-failure-modes-one-per-interface)、[第 5 节](#5-the-constellation-as-the-map)、[第 6 节](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools)、[第 7 节](#7-hardware-as-an-agent-constrains-and-selects)、[第 8 节](#8-closing-all-three-gaps-completeness-as-a-moat)、[第 9 节](#9-conclusion)与[第 10 节](#10-open-questions-and-falsifiers)中展开的工程处方，将完整闭合这一循环的全部三条边，包括硅片与数学之间的市场选择边。

![将计算描绘为横跨人、软件（作为编码理论的语言）与硬件（施加约束与选择的织物）的有向循环示意图，展示了意图-语言鸿沟、语言-织物鸿沟、市场选择鸿沟，以及由语言星座、周期栈和带溯源标签的焦耳收据驱动的中央位置保持棘轮。](/figures/three-body-solution/directed-cycle-ratchet.svg)

*图 1。作为有向循环与位置保持棘轮的三体解决方案。人提出意图与形式模型；软件将理论编码为结构化语言投影；硬件在物理上施加约束并在商业上进行选择，将存活的运行结果与缺失单元拒绝信号返回以修订理论。红色虚线框标出了三种接口失效模式；中心框标出了度量仪器。*

<div id="2-the-three-bodies-redefined" class="anchor-alias" aria-hidden="true"></div>

## 2. 重新定义的三体

为了从组织层面的失效分析迈向可建造的工程仪器，我们围绕承载计算的具体工程制品重新定义三体：**人**、**软件**（作为编码理论的语言）以及**硬件**（施加约束与选择的计算织物）。将其映射回前作基于角色的三体（*理论家*、*制造者*、*用户* [1]）之所以富有启发，恰恰在于这一映射**并非一一对应**：

| 本处方中重定义的主体 | 核心制品与能动性 | 与前作*理论家 / 制造者 / 用户* [1] 的关系 | 映射并非一一对应之处 |
|---|---|---|---|
| **1. 人** | 持有领域意图、数学模型、安全包络与任务目标的人类及智能体委托方 | 横跨*理论家*（提出模型）与*用户*（发起任务并观测现场结果） | 同一个人或自主智能体经常在几分钟内交替扮演模型规范制定者与输出消费者的角色；在形式化编码之前，意图栖身于此 |
| **2. 软件（作为编码理论的语言）** | 形式语法、类型/效应演算、规范中间形式以及降级编译器 | 将*理论家*的数学编码为由软件*制造者*构建并维护的可执行记号 | 编程语言既不是纯粹的人类散文，也不是裸露的硅片；它是凝固的理论（Frozen Theory），充当从高熵意图通往确定性状态转移的通信信道 [12] |
| **3. 硬件（施加约束与选择的织物）** | 晶体管、时钟、存储层次结构、专用数据通路以及厂商产品路线图 | 由硅片*制造者*建造，由*用户*在物理包络下运行，并重塑*理论家*的研究议程 [11] | 前作仅将硬件简要处理为“一组有待显式化的接口”。而在本文中，硬件是完整的第三体，其热力学下限与厂商商业选择会主动过滤另外两体 |

[图 1](#1-from-diagnosis-to-prescription) 中的每一条有向边都是一个可操作的接口：

1. **意图 $\to$ 语言（`People` $\to$ `Software`）：** 领域需求、物理单位与不变式被投影进可编码的语法与语义核心之中。
2. **语言 $\to$ 织物（`Software` $\to$ `Hardware`）：** 结构化项跨越指令集、内存序或可配置逻辑契约被降级到物理开关之上。
3. **织物 $\to$ 理论（`Hardware` $\to$ `People`）：** 硅片能够廉价执行的部分，以及它拒绝实现或定价高昂到难以企及的部分，会作为经验成本信号返回给人类与机器理论家，从而重塑哪些算法在表面上看起来切实可行 [11]。

<div id="3-the-directed-cycle-and-the-ratchet" class="anchor-alias" aria-hidden="true"></div>

## 3. 有向循环与棘轮

令 $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ 表示计算生态系统在第 $k$ 轮循环时的状态，其中 $\mathcal{A}_k$ 是横跨三条边的接口假设集合，$\mathcal{G}_k \subseteq \{1, \dots, 265\}$ 是在经验证的硬件或常数时间查找织物中得以实现的不可约计算原语子集，而 $\mathcal{C}_k$ 则是带有溯源标签能耗收据、按内容寻址的已验证软件分子目录。

在第 $k \to k+1$ 轮推进中，理论提出候选抽象，语言将其编码为结构化项，随后硬件施加复合存活过滤器：

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

其中 $\Phi_{\text{phys}}$ 强制执行物理守恒、时序收敛以及兰道尔擦除下界（在温度 $T$ 下每不可逆擦除一比特耗散 $E_L = k_B T \ln 2$ [13, 14]），而 $\Phi_{\text{mkt}}$ 则反映芯片厂商选择流片并量产哪些数据通路。若缺乏仪器度量，$\Phi_{\text{mkt}}$ 仅仅因为现有硬件缺乏对相关原语的原生支持，便会悄无声息地淘汰掉在数学上成立且低能耗的优秀设计。

当全部三个接口都配备度量仪器后，每一轮推进便转而作为**单调位置保持棘轮** $\mathcal{R}(s_k) = s_{k+1}$ 运作，与 [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15] 中分析的非退化法定人数棘轮同构。

**定义 1（棘轮的一轮收紧）。** 在固定任务基准集 $\mathcal{T}$ 上，若以下三个可度量条件同时成立，则循环状态转移 $s_k \to s_{k+1}$ 构成棘轮的一轮收紧转动：

1. **未检查假设减少：** 未经审视的接口谓词占比 $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ 下降（$u(s_{k+1}) \le u(s_k)$），同时此前已验证的规范分子与变异体击杀证书绝不发生退化（$\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$）。
2. **原语完备性提高：** 横跨物理载体清单的已占据且已验证原语单元数量不发生萎缩（$|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$），且新填补的缺口单元均得到显式登记。
3. **完工焦耳能耗降低：** 对于基准集中的任务 $t \in \mathcal{T}$，在正确性对齐且遥测类别完全一致的前提下（同一电源轨上的 `measured_j` 仅与 `measured_j` 比较；`reported_j` 仅与 `reported_j` 比较），完工能耗满足 $J_{k+1}(t) \le J_k(t)$，且至少在一项任务或一个接口上取得严格不等号。

**从全函数步形式逼近图灵完备性。** 当我们指出棘轮*朝图灵完备性方向收紧*时，会浮现出一个微妙的理论张力：在 Reality Code Engine（[`/papers/rce/`](/papers/rce/) [16]）中，规范形式 `Form` $P = (S, E, \delta, D, \lambda)$ 要求单步转移 $\delta : S \times E \to S$ 是全函数且必然终止的，并刻意不引入任何无守卫发散，以确保等价性与边界谓词保持可判定。在本文中，“朝图灵完备性方向棘轮收紧”是指**在任意有界视界 $B \in \mathbb{N}$ 上单调扩展由燃料索引（fuel-indexed）的全函数、经重放验证的单步转移与硬件原语族**（`C2` 显式时钟/燃料变元），逐步弥合表达力缺口与物理载体缺口，使得任何具有有界物理能量预算 $J_{\max} < \infty$ 的可计算轨迹均可实现，而无需在单步内部重新引入未经验证的不终止性。至于在无限预算极限下，燃料索引的全函数性与无界图灵通用性之间如何精确关联，仍在[第 10 节](#10-open-questions-and-falsifiers)中作为显式的开放问题列出。

<div id="4-three-failure-modes-one-per-interface" class="anchor-alias" aria-hidden="true"></div>

## 4. 三种失效模式，每个接口各居其一

相互耦合的开放参数（不断变化的环境、持续演进的工作负载、迁移中的硬件目标）与封闭参数（冻结的二进制契约、固化的单位惯例、刚性的硅片光掩模）令三体闭环极为脆弱。追求通用人工智能（AGI，按跨多样化环境与能力层级的运行广度加以定义 [17, 18]）要求同时在全部三体上实现通用性，这注定会撞上每一处未经审视的失配（[`/papers/three-body/`](/papers/three-body/)，命题 4 [1]）。将每一处暴露出的失配写成由机器求值的谓词，便可在[图 1](#1-from-diagnosis-to-prescription) 的三条边上分离出三种截然不同的失效模式：

<div id="41-intent-language-gap-people--software" class="anchor-alias" aria-hidden="true"></div>

### 4.1 意图-语言鸿沟（人 $\leftrightarrow$ 软件）

**意图-语言鸿沟**涵盖了人类或智能体委托方在物理或数学领域中的真实意图，与所选编程语言显式表示并检查的内容之间的未成文假设。它统一了前作中从理论家到制造者以及从用户到理论家的失效：遗漏的物理单位（火星气候探测者号中的 `lbf·s` 对比 `N·s` [2]）、未声明的环境不变式 [6]，以及**隐藏在库调用背后的语义**。对 `240` 个编程语言语法与 `37` 种语言使用语料库的实证分析（[第 5 节](#5-the-constellation-as-the-map)）表明，并发与验证在结构语法节点中所占比例不足 `< 0.5%`（分别为 `0.06%-0.10%` 与 `0.14%-0.50%`），因为主流语言将它们深埋在无类型的库调用（`spawn`、`lock`、`assert`）内部。表层语法解析器看到的只是一次普通函数调用，而并发或安全义务却在不言之中悄然越过了边界。

<div id="42-language-fabric-gap-software--hardware" class="anchor-alias" aria-hidden="true"></div>

### 4.2 语言-织物鸿沟（软件 $\leftrightarrow$ 硬件）

**语言-织物鸿沟**涵盖了语言的抽象执行契约与目标编译器及硅片织物实际执行行为之间的未成文假设。它包括跨越轨迹包络的静默整数溢出（阿丽亚娜 5 号 [3]）、指令集契约修订与翻译层退役（RISC-V 扩展配置 [19]；二进制翻译生命周期 [1]）、跨线程调度的非结合浮点归约，以及**非同态投影漂移**。当规范的多层软件分子被投影为存量表层代码，随后仅靠启发式关键字匹配器而非保结构的端口-效应（port-and-effect）表往回提升（lift）时，便会滋生虚假的能力位并丢失已声明的不变式（在引入同态 Tree-sitter 提升之前，朴素拼接探针下的精确足迹往返成功率为 `0 / 24`）。闭合这一接口既需要组合式端口-效应类型检查，也需要权威的 ISA 降级验证，例如 *Arrival* [20] 中针对 `10,807` 条 Cranelift AArch64 路径所展示的形式化验证。

<div id="43-market-selection-gap-hardware--mathematics" class="anchor-alias" aria-hidden="true"></div>

### 4.3 市场选择鸿沟（硬件 $\leftrightarrow$ 数学）

**市场选择鸿沟**坐落在从硬件返回数学理论的反馈边上，这是前作论文未曾命名的第三种失效模式。硅片厂商并不会对数学原语张量进行均匀采样；他们将光掩模预算、先进封装以及编译器团队集中配置给已经拥有大规模商业需求的狭窄切片。在今天，这个切片就是面向自回归神经网络负载的稠密低精度矩阵乘法（`GEMM`）。

在包含 `265` 个原语的周期栈中，其余 `232` 个原语单元（包括可逆置换、精确 Kulisch 超累加器、内容寻址 `LUT6` 路由存储体、格/偏序集并运算、有界能力标签以及确定性数据流屏障）在商用硅片中依然无人建造，即便它们的热力学下限已逼近零比特擦除。随后，研究人员在针对 `GEMM` 深度优化的 GPU 上对新理论进行基准测试，观察到未经硬件加速的结构化算法挂钟速度不佳，便误以为随机稠密矩阵模型在数学本质上优于精确符号表示或查找表公式 [11]。市场流行度就这样伪装成了基础计算最优性。

<div id="5-the-constellation-as-the-map" class="anchor-alias" aria-hidden="true"></div>

## 5. 作为地图的语言星座

测绘从`人类意图 → 可编码语言 → 可计算织物`的路径，需要一张实证测绘地图，而非流于轶事的语言优劣论辩。[语言星座（The Language Constellation）](/constellation/)通过五个显式组件提供了这张地图：涵盖 `12,117` 种语言的编目目录、归一化的 Tree-sitter 与编译器预言机（`HLDS`）语法测量、分析透镜、三维语义流形，以及隔离在六边形端口与受检适配器 [21] 之后的确定性重放收据。

<div id="51-core-vocabulary-as-a-derivation-function-not-a-dogma" class="anchor-alias" aria-hidden="true"></div>

### 5.1 作为推导函数而非教条的核心词汇表

我们的跨语法压缩研究（最初共 `411` 个去重唯一语法，以 `n = 240` 种通用编程语言覆盖 `270` 个具名 OpenIE 条目中的 `263` 个；随后 `ucb-arrive v1.9.0 @ ee516a5` 在仅追加 `prev_cid` 到达账本中补齐了全部 `7` 个缺失的星座名称：`Austral`、`Ezhil`、`Nadeshiko`、`Alusus`、`PARI/GP`、`FORM` 与 `Cadabra`，实现 `270 / 270` 全数闭环，而 `ucb-threebody v2.0.0 @ 26f9f2a` 则在 [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) 与 [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json) 中将 `#![no_std]` 实测语法扩展至**横跨 `24` 个 `#![no_std]` `#![forbid(unsafe_code)]` crate 的 `350` 个，且保持 `0` 个 `SemanticGenerator` 残差**）得出了一项核心方法论发现：**全覆盖表层词汇表持续发散，而频率阈值核心则迅速趋于饱和**：

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

此处 $\mathcal{S}$ 为语法样本，$\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ 为归一化粒度，$\text{df}_{\mathcal{S}}(c)$ 为文档频率（即声明了构造 $c$ 的语法占比）：

| 粒度 $\gamma$ | 全并集 $V$（`n = 240` 种编程语言） | 亚线性指数 $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$（`20` 次抽样稳定性） | $\text{df} \ge 10\%$ | `95%` 平均覆盖率 | 两部分 MDL 拐点 |
|---|---|---|---|---|---|---|---|
| `G0` 原始节点类型 | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` 规范化名称 | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` 字段角色签名 | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` 概念 + 开放残差 | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` 语义层 | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

在原始或规范化的表层构造中，有 `65%` 至 `78%` 仅在单一语法中出现过一次。强行要求未分桶的 `100%` 表层覆盖率会制造出一个随每一种新到达语法按 $n^\beta$ 不断膨胀的移动靶，而 $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ 在 $n \approx 25$ 时便已趋于平坦。在这一推导函数下，**`131` 绝非先验公理**：它是 $N_{\text{core}}$ 在 `G1` 已声明名称上取 $\theta \approx 8.8\%$（`240` 个语法中的 `21` 个）时的经验求值结果，同时恰好吻合横跨 *Rosetta Code*（`RosettaCodeData @ 1d475861` [22]）与 `60` 个锁定开源仓库解析的 `37` 种语言上的 `99%` 汇总概念使用覆盖率（在 `G2` 粒度下 $N_{99} = 120\text{--}137$）；在这些语料中，中位单一语言将 `90%` 的 AST 节点花在区区 `25-26` 个构造上（汇总为 `28-29` 个概念），而已声明的前 `131` 项构造与实际使用频率前 `131` 项构造之间仅共享 `63-66` 个名称。[研究 #35（`/papers/ideal-language-derivation/`）](/papers/ideal-language-derivation/)通过将 `census v1` 的 `131` 个表层名称（严格作为中间表层映射表保留）与 `64` 个 `N64` `BondWord(u32)` 编译器生成元以及按计算底线索引的推导核心 **`candidate L*_φ`**（`计数开放`）区分开来，使这一分层关系完全显式化。

<div id="52-the-64-atom-nucleus-port-and-effect-bonding-and-honest-residuals" class="anchor-alias" aria-hidden="true"></div>

### 5.2 64 原子核心、端口-效应成键与诚实残差

在表层语法之下坐落着**通用编码基底（`UCB v2.0.0 @ 26f9f2a` / `N64`）**（[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]）：组织在 `8` 个计算机科学语义层（`Value`、`Control`、`State`、`Relational`、`Concurrency`、`Capability`、`Interface`、`Verification`）上的 `64` 个正交语义生成元，横跨 **`24` 个 `#![no_std]` `#![forbid(unsafe_code)]` crate**（`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` 与 `ucb-threebody v2.0.0 @ 26f9f2a`）及 **`350` 个实测语法**，由 `24` 个规范软件分子完整张成（`0` 个死原子）。无论是由 `131` 个构造组成的表层核心（`census v1`），还是由 `64` 个原子组成的语义核心，在本文中均严格作为**受测工作假说**（`TBS-F4`）提出，绝非不可撼动的常数。

两项结构性保障机制确保这张地图保持诚实：

1. **回应语义本体相对性（Turner 与 Eden）。** Turner 与 Eden [24, 25] 指出，编程语言的本体会因采用集合论指称语义还是构造性类型论语义而发生偏移。`N64` 核心通过在小步状态转移 [26] 与四种组合键（顺序键 `;`、Bernstein 不相交并行键 $\otimes$ [27]、单所有者融合载体键 $\&$ 以及验证见证键 $\langle g \rangle$）之上，使用具体的 `32` 位操作**接口字** $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$（`BondWord(u32)`，在 `11` 种分类 `Unit..Any` 上将全部 `64` 个接口字紧凑打包进 `256 B`）为每个原子 $a \in \{0, \dots, 63\}$ 赋予类型，消解了这一歧义；所有成键合法性均可在 $O(|\text{term}|)$ 掩码运算内判定而无需组合枚举，并由 `4` 个零公理 Lean `4.36.0` 模块（`Bond`、`BondCert`、`Arrive`、`Necessity`）、击杀全部 `144 / 144`（`100.0% >= 95%`，Clopper-Pearson `0.0206`）个 `BOND-F3` 成键变异体，以及横跨 `6` 种语言的 `144 / 144` 份 `Landed(m, L)` 往返准入收据（`BOND-F5`，[`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)）加以支撑。
2. **不设准入高墙的纯粹度量。** 语言星座**只做度量，绝不拒绝或审查新到达的语言**。在仅追加到达流水线（`ucb-arrive v1.9.0 @ ee516a5`）中，任何未被可逆“构造到项”映射表覆盖的语法节点类型，都会进入一个**显式公开发布的残差集合**，而绝不会被悄无声息地塞进一个兜底桶来人为制造同义反复式的 `100%` 覆盖率。真正的完备性意味着没有任何本质语义被静默丢弃。

<div id="6-expressiveness-efficacy-and-redundancy-as-measuring-tools" class="anchor-alias" aria-hidden="true"></div>

## 6. 作为度量工具的表达力、效能与冗余度

三体解决方案不把语言比较当作宗派之争或排他性准入门槛，而是在语言 $L$、任务 $t$ 与计算织物 $f$ 之上定义了三个定量坐标：

<div id="61-expressiveness-elf-capped-by-shipped-silicon" class="anchor-alias" aria-hidden="true"></div>

### 6.1 表达力 $E(L, f)$：受限于已出货硅片

在语言层面上，跨层均衡表达力 $E(L) \in [0, 1]$ 度量已声明概念（$D_L$）与活跃使用概念（$U_L$，节点占比 $\ge 10^{-4}$）在七个非词法语义层（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`）上的平均覆盖率：

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

至关重要的是，**系统实际兑现的表达力**是语言与织物的联合函数：

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

其中 $\text{Native}(f)$ 是由织物 $f$ 直接原生支持而无需软件模拟陷入（emulation traps）的原语子集。厂商市场选择（[第 4.3 节](#43-market-selection-gap-hardware--mathematics)）压缩了 $\text{Native}(f)$ 的范围：即便一门语言能够干净利落地表达精确区间累加器、带能力标签的指针或细粒度确定性屏障，实际兑现的表达力 $E(L, f)$ 依然受限于硅片厂商实际出货的硬件，而非仅仅取决于物理学所容许的极限。

<div id="62-efficacy-flf-landauer-multiples-per-unit-of-meaning" class="anchor-alias" aria-hidden="true"></div>

### 6.2 效能 $F(L, f)$：每意义单位的兰道尔倍数

要将前作 [1] 的命题 5（*正确性是前提条件；焦耳能耗对通过验证的候选方案进行排序*）推广至语言层面，需要一个不会随每次 CMOS 光刻制程微缩而过时的分母。遵循 Landauer [13] 与 Bérut 等人的实验验证 [14]（并参照近期的非平衡反馈热浴研究 [28] 与硅基 DRAM 擦除极限测量 [29]），我们将能耗表示为热浴温度 $T$ 下的无量纲**兰道尔倍数（Landauer multiples）**：

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

并按任务规范 $t$ 的不可替代**意义单位** $M(t)$（即规范构造计数或所需输出信息量 $I(t)$）加以归一化。将 $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ 进行分解，可把语言/工具链运算量 $N_{\text{ops}}$ 与载体耗散因子 $\sigma_f = J_{\text{op}}(f) / E_L$ 清晰剥离。在同一公共载体 $f$ 上相对于 C 基线的相对效能定义为 $F(L, f) = 1 / \rho(L, f)$，其中 $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$。

在 Pereira 等人 [30] 涵盖 `40` 种语言的计算机语言基准测试博弈（`CLBG`）队列（`Haswell i5-4460` `RAPL` CPU + DRAM）上施加显式编辑部透镜 $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$（即 $F \ge 0.25$），既揭示出鲜明的能效分层，也暴露出必须透明陈述的聚合方式敏感性：

- **基准套件总和表（`Pereira 2021` 表 4 算术能耗总和，`selected21`）：** 筛选出 **`21` 种语言**，其中包括 `14` 种直接实测语言（`C` 在每任务 $2.02 \times 10^{22}$ $E_L$ 下取 $\rho = 1.00$，`Rust` $1.03$，`C++` $1.34$，`Ada` $1.70$，`Java` $1.98$，`Pascal` $2.14$，`Common Lisp` $2.27$，`OCaml` $2.40$，`Fortran` $2.52$，`Swift` $2.79$，`Haskell` $3.10$，`C#` $3.14$，`Go` $3.23$，`Dart` $3.83$）外加 `7` 种标记为 `needs_measurement` 的暂定纳入语言（`D`、`Nim`、`Scala`、`Kotlin`、`Zig`、`Clojure`、`Julia`）；同时将 `F#`（$4.13$）、`JavaScript`（$4.45$）、`Racket`（$7.91$）、`TypeScript`（$21.50$）、`PHP`（$29.30$）、`Erlang`（$42.23$）、`Ruby`（$69.91$）、`Python`（$75.88$）与 `Perl`（$79.58$）降级。
- **原始日志几何平均敏感性（`ucb-threebody` 中的 `selected23`，[`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)）[31]：** 在原始 `greensoftwarelab/Energy-Languages @ 1356528` 逐任务 `RAPL` 日志（`6-10` 项任务，剔除计数器回绕，从而避免单一重型基准主导结果）上重新计算 Fleming-Wallace 几何平均值，会筛选出 **`23` 种语言**（`selected23`）：`F#`（$4.13 \to 2.67$）、`JavaScript`（$4.45 \to 3.26$）与 `TypeScript`（横跨 `6` 项任务从 $21.50 \to 3.74$）下穿 $\rho = 4.0$ 阈值，而 `Dart` 则移至 $4.48$，其中 `Haskell`、`JavaScript`、`TypeScript` 与 `Dart` 恰好处于留一任务交叉验证（leave-one-task-out）边界上。
- **运行时与工具链警示：** 正如 van Kempen 等人 [32] 在受控再分析中所展示的那样，语言间的能耗差异主要追踪的是运行时机制、内存流量与具体实现选择，而非孤立的表层语法标签；插补估算的近亲语言数据绝不能与直接 `RAPL` 或直流分流器实测值混为一谈。

<div id="63-redundancy-rl-shannon-and-kolmogorov-proxies" class="anchor-alias" aria-hidden="true"></div>

### 6.3 冗余度 $R(L)$：香农代理与柯尔莫哥洛夫代理

第三个坐标度量的是仅增添语法糖 [33, 34] 而未引入语义区分的表层多样性：

1. **实测香农结构冗余度 [12]：** 在语言星座已测量的各语法中，设语言具有 $C(L)$ 个被占据构造且构造使用熵为 $H(L) = -\sum_c p_c \log_2 p_c$，则表层冗余度定义为 $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$。
2. **拟议的柯尔莫哥洛夫式算法冗余度：** 由于基于 AST 节点标签的香农熵无法区分十个不同的循环关键字究竟是否编译为同一个状态机，我们提出算法冗余度伴随指标 $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$，并预先通过一个**可计算代理指标**加以操作化：

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

在对齐的 Rosetta 任务语料库上对比压缩后的规范 `BondWord` DAG 字节数与压缩后的归一化表层 AST 字节数（`TBS-F3`）。全部三个坐标（$E$、$F$ 与 $R$）都是帮助看清工程权衡的诊断仪器，绝非禁止在人类交互边界使用高冗余度或动态类型记号的高墙，只要其投影能够干净无损地落入已验证核心即可。

<div id="7-hardware-as-an-agent-constrains-and-selects" class="anchor-alias" aria-hidden="true"></div>

## 7. 作为施动主体的硬件：约束与选择

硬件既不是中立的沙砾，也不是无足轻重的实现细节。每一个商用芯片家族都体现着一项鲜明论断：哪些运算配得上专用连线，而哪些运算必须在通用核心上缴纳高达 `100×-10,000×` 的取指、寄存器堆与 DRAM 流量税。当深度学习 `GEMM` 主导风险投资与超大规模云厂商资本开支时，硅片路线图便不断加深稠密低精度乘加阵列，同时令计算基底的其余部分陷入资源枯竭。

<div id="71-verified-historical-precedent-dedicated-fft-silicon" class="anchor-alias" aria-hidden="true"></div>

### 7.1 经核实的历史先例：专用 FFT 硅片

计算史早已记录下，当一项基础数学变换走出通用软件循环、迁入专用硬件架构时会发生什么。严格依据经核实的一手时延文献：

| 平台与执行体制 | 32 点复数 `FFT` | 64 点复数 `FFT` | 128 点复数 `FFT` | 256 点复数 `FFT` | 256 点下相对于 `8088` / `68010` 的加速比 | 一手文献来源 |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`**（编译型 C，通用微处理器） | - | - | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus & Whitaker `1987`，第 `1145` 页 [35] |
| **Motorola `68010` @ `10 MHz`**（编译型 C，通用微处理器） | - | - | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus & Whitaker `1987`，第 `1145` 页 [35] |
| **TI `TMS32010` @ `20 MHz`**（单芯片 `DSP`，手写汇编） | **`272 µs`**（*EDN* `1982` [36]） | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`，表 `2-3` [37]；[35] |
| **TI `TMS320C25`**（`CMOS` 单芯片 `DSP`，基 2 循环 / 基 4） | - | **`217 µs`** | - | **`3.44 ms`**（基 4 为 `1.5 ms`） | **`127.9×`** / **`32.0×`**（基 4 为 `293×`） | TI `SPRU011` `1986`，表 `2-3`，第 `2-13` 页 [37] |

将中等规模的复数傅里叶变换迁移到早期 `TMS320` 数字信号处理器上，使 `256` 点帧的执行时延从通用微处理器上的数百毫秒骤降至个位数毫秒（从 `440 ms` 与 `110 ms` 降至 `16 ms` 与 `3.44 ms`，实现 **`27.5×` 至 `127.9×` 的缩减**），并使 `32` 点与 `64` 点帧降至**数百微秒**（`272 µs` [36]；`555 µs` 与 `217 µs` [37]），从而在下游一举解锁了实时语音编码、声呐、调制解调器与医学成像。

**方法论说明：** Angus 与 Whitaker [35] 中的 `8088` 和 `68010` 时延测量的是 `1987` 年编译型 C 程序，而 `SPRU011` [37] 与 Cushman [36] 中的 `TMS320` 时延则是厂商针对手写汇编例程发布的基准数据。因此，每一组比值比较的都是**硬件平台加上其惯用工具链**，而非孤立的裸晶体管物理性能。即便坦诚阐明这一前提，其结构性启示依然稳固成立：为不可约原语配备原生数据通路，会从根本上改变哪些下游应用在物理上可行。

![双面板对比图：左侧对比经核实的 8088、68010、TMS32010 与 TMS320C25 历史 256 点复数 FFT 时延，右侧展示横跨 34 个代数族共 265 个不可约原语的周期栈清单（33 个拥有出货硅片的单元对比 232 个尚未建造的硬件缺口）。](/figures/three-body-solution/market-selection-stack-gaps.svg)

*图 2。左图：经核实的一手 `FFT` 时延数据（[35, 36, 37]），展示了当算法获得专用数据通路硅片支持时实现的 `27.5×-127.9×`“平台加代码”时延骤降。右图：规范周期栈清单（横跨 `34` 个代数族的 `265` 个原语：`33` 个已占据硅片单元对比 `232` 个未建造缺口），直观揭示了市场选择鸿沟。*

<div id="72-the-periodic-stack-and-provenance-labeled-energy-observability" class="anchor-alias" aria-hidden="true"></div>

### 7.2 周期栈与带溯源标签的能耗可观测性

为了看清当今以 `GEMM` 为中心的市场究竟遗落了什么，[周期栈（The Periodic Stack）](https://compute.openie.dev/stack)（规范参考版本 `2026-04-08`）沿着六个代数与热力学坐标对计算运算进行了系统分类：

- **`265` 个不可约原语**，组织为 **`34` 个代数族**；
- **`33` 个单元（`12.5%`）拥有已出货专用硅片**，高度聚集在稠密线性代数、标准整数/IEEE 浮点算术、密码学哈希以及数据包成帧周围；
- **`232` 个显式硬件缺口（`87.5%`）**，凡在坐标空间中直接毗邻已占据邻居的未建造单元，均支持门捷列夫式的空位预测。

在每一项跨载体比较的根基处，都坐落着**严格的能耗溯源纪律**。生态系统中的每一个能耗数值都必须携带四个不可互换标签之一：`measured_j`（外部物理直流电源轨分流器实测，如 `TI INA3221`、`TI INA238` 或 `TI INA260`，且绝不跨不同分流 IC 芯片求和）、`reported_j`（片上 `RAPL` 或 `IOReport` 硬件计数器）、`est_j`（解析门级电容模型或蒙特卡洛模型），或 `unmetered`（形式化证明与语法计数）。举例而言，`2026` 年近期一项超导涡旋存储器研究 [38] 测量到低于 $k_B T \ln 2$ 的连续驱动耗散，但通过数值仿真推导出比特擦除功（在 `150 kHz` 下约为兰道尔下限的 `~5×`）；在我们的账本中，该数值严格按*建模估计值*（`est_j`）入账，绝不标为 `measured_j`。凡是高频复现构造容许经验证的规范查找表或电路形式之处，确定性查找（[`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39] 中 `TI INA3221` 净动态 `measured_j` 为 `9.17 nJ`；[`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40] 中 `VIN` `TI INA238` `measured_j` 为 `28.98 nJ`）在能效上均以超过七个数量级的优势击败随机词元生成，从而将生成式推理严格保留给未曾见过的新颖残差任务。

<div id="8-closing-all-three-gaps-completeness-as-a-moat" class="anchor-alias" aria-hidden="true"></div>

## 8. 弥合全部三大鸿沟；作为护城河的完备性

两项工程原则统领着本处方：**公式优于枚举**（一次性发现并验证规范不变式，随后以 $O(1)$ 执行或查表，而非在每次调用时重新采样词元 [40, 41]）以及**极简主义**（维护最小的正交基底，使其类型化组合能够完整张成目标领域，且不发生静默语义丢失 [23]）。

弥合[图 1](#1-from-diagnosis-to-prescription) 的全部三条边，需要将每一种失效模式与一项具体的机器检查配对：

1. **弥合意图 $\leftrightarrow$ 语言：** 将上下文隔离的 `EARS` 规范（`Spec` $\perp$ `Impl`）与 `7` 基本 `SI` 量纲及尺度包络余跨度检查（`ucb-cospan`，在链接期捕获单位失配）以及 `512 / 512` 语义 AST 变异体击杀坩埚配对，同时由 `ucb-arrive` 将每一个未映射构造记录进显式残差账本。
2. **弥合语言 $\leftrightarrow$ 织物：** 将组合式 `BondWord(u32)` 端口-效应检查（`I1` 足迹同态、`I2` 层内局部写入、`I3` 守卫主导完全中介、`I4` 见证类型化、`I5` `BLAKE3` 规范形式唯一性）与五部分投影收据 `Landed(m, L)` 配对；该收据要求满足层精确往返提升 $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$、`CID` 相等性、语言 $L$ 内的成键变异体击杀、`10` 次重命名 alpha 不变性，以及 `M6` 能耗溯源标签。
3. **弥合硬件 $\leftrightarrow$ 数学（以完备性构筑竞争护城河）：** 周期栈让市场选择鸿沟清晰可见：**商业流行度不等于基底完备性**。在此我们提出本文的核心战略论断与可检验预测：*谁能在可验证、低能耗的可计算硬件中率先实现那些缺失的原语单元（横跨 FPGA 叠加层如 `VAULT16` `LUT6` 存储体 [41]、开放代工厂 ASIC 宏单元如横跨 `14` 个目标直抵后版图 `SkyWater 130 nm` 的 `Liquid Silicon` [42]，以及确定性调度织物），谁就能在完工焦耳能耗与下游时延上赢得通用计算*。评价计算织物的标准应当是其填补的周期栈缺口单元数与经验证的完工焦耳能耗，而非在眼下恰好畅销的某一个单一算子内核上堆砌的峰值 `TOPS`。

<div id="81-one-worked-turn-of-the-ratchet-on-existing-receipts" class="anchor-alias" aria-hidden="true"></div>

### 8.1 基于现有收据的棘轮单轮实证推演

为了在不虚构远期数据的前提下具体演示定义 1，我们利用横跨 [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39]、[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43] 与 [`/papers/lut-adapt/`](/papers/lut-adapt/) [41] 的现有经审计制品，完整追踪棘轮完成的一轮转动：

- **入轮状态（$s_k$）：** 一份新到达规范作为未见残差任务进入系统（在 NVIDIA Jetson AGX Thor `TI INA3221` 物理直流电源轨分流器上进行冷态 `RepoFormJepa` 合成：**净动态 `measured_j` 为 `0.357 J`**，总能耗为 `3.619 J`；或者对于 `R5` 上 `167.77M` 元素 `8` 线程数据流调度，`LLM` 基线调度消耗高出 `5.705×` 的 `TI INA238` `measured_j`，而四个得分更高的候选调度方案则暗藏共享内存竞态或存储体冲突隐患 [43]）。
- **三接口联合检查：** （i）*意图-语言接口：* 候选程序被剥离为无标识符的 De Bruijn `Form`（横跨 Rust、Python 与 C 实现 `0.0` alpha 重命名漂移），并针对 `EARS` 输入/输出探针完成核验；（ii）*语言-织物接口：* `ucb-fabric` 的 R1-R5 静态分析器在执行前悉数拦截并拒绝全部 `4 / 4` 个暗藏隐患的高分调度方案 [43]；（iii）*硬件-数学接口：* 存活下来的已验证制品通过 `BLAKE3` 进行内容寻址，并降级进常数时间 `G0` / `VAULT16` `LUT6` `SRAM` 槽位，而非滞留在自回归词元空间内 [39, 41]。
- **出轮状态（$s_{k+1}$）：** 准入路径上未经检查的接口隐患降至 `0`（`4 / 4` 个竞态/冲突候选被拒绝）；周期栈中的查找/路由单元得到直接调用（`VAULT16` `64.00 KB` `Beneš-LUT6` `SRAM` 存储库重放全部 `1,464 / 1,464` 个已结晶扰动 [41]）；同一条 Jetson AGX Thor `TI INA3221` 电源轨上的重复执行能耗从**净动态 `measured_j` `0.357 J` 骤降至 `9.17 nJ`**（总能耗 `0.164 µJ`，在同一块电表上实现 **`38.9M×` 动态 `measured_j` 缩减**，同时严格保持 `TI INA3221`、`TI INA238` 的 `12.226 J` 调度 `measured_j`、宿主机 `RAPL` `reported_j` 与解析 `est_j` 互不混用）。此后每一次后续调用均可以 $O(1)$ 复杂度直接继承这份已验证收据。全部六项证伪器（`TBS-F1..TBS-F6`）、Felleisen [34] 宏可表达性核心分层，以及 `selected21`/`selected23` Landauer `v3` 表均在 `ucb-threebody`（`UCB v2.0.0 @ 26f9f2a`，[`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json)，[引导式实验 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)，[复现套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar)）中确定性执行，并实时呈现于 `Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 个模型上下文协议（`MCP`）工具，[`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)）、`JouleDB v0.40.0`（`@ 0ecbd2c`，`132` 个 `MCP` 工具、`67` 格式 `CAS`、简洁范围过滤器（`SURF` / `SuRF`）、`FastLanes-1024`、`3` 表 `CDC` `DBSP`、`TPC`-H `SF = 1.0` 仅 `298.9 ms` 及 `SF = 10.0` 几何平均 `1.34×`、`20.9k TPS` 下 `8 / 8` `PG18` `OLTP`）、`MathGround v82.0.0`（`@ 741afa4`，`HMI` `10.6`，`512` 个 `MCP` 工具、`1,032` 个支柱、`356` 轮波次、`81` 道门槛、`570` 项六内核 Lean `4.36.0` 证明）与 `Wateringhole v0.91.0`（`@ 320bea83`，`221` 个工具、`204` 个 `MCP` 工具、`102` 个应用）。

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. 结论

计算的三体（人、作为编码理论的软件，以及作为约束与选择主体的硬件）唯有在彼此之间的每一个接口都显式化、经由机器检查并以带溯源标签的焦耳能耗明确定价时，才能维持稳定的协同构型。这一要求同样毫不含糊地延伸至硅片与数学之间的**市场选择鸿沟**：厂商对单一热门算子内核的过度聚焦，令 `265` 个计算原语中的 `232` 个无人建造，并在无声无息中扭曲了理论界下一步的探索方向。真正弥合这些缺口（而非一味加深现有的 `GEMM` 切片），才是通往高效通用智能的物理强制函数。[语言星座](/constellation/)与[周期栈](https://compute.openie.dev/stack)提供了开放的度量仪器，逐轮清晰标示出整个循环中有多少已经闭合、又有多少仍有待建造。

<div id="10-open-questions-and-falsifiers" class="anchor-alias" aria-hidden="true"></div>

## 10. 开放问题与证伪器

全部六项证伪器均在旨在检验它们的实验运行之前预先锁定：

| 编号 | 预先注册的可观测结果 | 一旦触发将推翻的主张 |
|---|---|---|
| **TBS-F1** | 在固定多体工作负载上经历连续多轮推进后，溯源对齐的完工焦耳能耗 $J_k$ 与未经审视的接口假设占比 $u(s_k)$ 均未下降 | [第 3 节](#3-the-directed-cycle-and-the-ratchet)中的棘轮收紧模型 |
| **TBS-F2** | 语言-织物联合表达力 $E(L, f)$ 在下游缺陷率与能耗结果上对语言的排序能力，并不优于平凡基线（仅靠原始构造计数 $C(L)$） | [第 6.1 节](#61-expressiveness-elf-capped-by-shipped-silicon)中作为诊断仪器的表达力指标 |
| **TBS-F3** | 香农冗余度 $R_{\text{Shannon}}(L)$ 与压缩规范 DAG 代理指标 $\widehat{R}_K(L; P)$ 对语言的区分能力，均未超越原始表层与构造之比 $N/C$ | [第 6.3 节](#63-redundancy-rl-shannon-and-kolmogorov-proxies)中的冗余度坐标与柯尔莫哥洛夫代理指标 |
| **TBS-F4** | 实测生产程序所需的某项语义原语无法在 `131` 构造表层核心上表示，或无法在不发生静默语义丢失的前提下在 `64` 原子 `BondWord` 核心上赋予类型（`BOND-F1` / `BOND-F5`） | [第 5 节](#5-the-constellation-as-the-map)所陈述的当前 `131` 构造 / `64` 原子基底假说（要求修订基底，但无需抛弃度量框架本身） |
| **TBS-F5** | 当各主体内部均自洽时，对多体计算闭环的实证失效审计发现了无法归因于全部三个接口（`intent-language`、`language-fabric`、`market-selection`）中任何一个的系统性失效 | [第 2 节](#2-the-three-bodies-redefined)与[第 4 节](#4-three-failure-modes-one-per-interface)中的三体接口解释框架 |
| **TBS-F6** | 在对齐硅片面积与功耗预算的前提下，实现了周期栈 `232` 个缺口单元中更大比例的计算织物，相较于单纯加深稠密矩阵乘法的织物，在完工焦耳能耗（`measured_j`）或下游应用时延上并未展现出可度量的优势 | [第 7 节](#7-hardware-as-an-agent-constrains-and-selects)与[第 8 节](#8-closing-all-three-gaps-completeness-as-a-moat)中关于“完备性即护城河”的主张与工程处方 |

伴随上述证伪器，还有四个开放的基础性问题留待持续探究：

1. **全函数步形式对比按计算底线索引的完备性（已在[研究 #35](/papers/ideal-language-derivation/) 中予以回应）。** 规范的 `RCE` `Form` 在每一次状态转移上强制要求终止性，且不增添任何无界内部纸带算力，而传统文献往往将表达力与 `1936` 年图灵完备性（$\varphi_1$）混为一谈。按计算底线 $\varphi$ 对完备性进行显式索引即可消解这一张力：全函数 `RCE` 验证环（`G0..G4`）与 `Linux eBPF` 栖身于有界时间可判定子底线，开放事件循环栖身于有限状态加交互底线（$\varphi_3$，在时间上无界而在内部状态上有限），而市场选择则在外部充当非恶意的采用率边界条件，并对照 `candidate L*_φ` 持续加以校准修正。
2. **软件主体的粒度。** `软件 = 作为编码理论的语言`究竟是一个单一而干净的主体，还是实证失效模式终将迫使我们将其拆分为四体系统，把*声明式语言规范*与*优化降级编译器*分离开来？
3. **零插补下直接可计算的 $E(L, f)$ 与 $F(L, f)$。** 鉴于隐藏在库中的并发/验证语义（占语法节点不足 `< 0.5%`）以及跨基准测试的工具链方差 [32]，究竟怎样的最小调用解析静态分析加上无特权硬件计数器协议（将 `perf` 指令计数与物理直流分流器配对），才能使 $E(L, f)$ 与兰道尔归一化的 $F(L, f)$ 横跨全部 `240` 种编程语言实现零插补行的直接计算？
4. **促使厂商填补缺口的激励机制。** 怎样的开放披露制度、基准测试采购规则或多项目硅片拼车晶圆经济学（`SKY130`、`SG13G2`、`GF180` 或可重构 `LUT6` 叠加层），才能使硬件厂商填补`周期栈`缺口单元的商业成本低于再流片一代稠密 `GEMM` 阵列？

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Mars Climate Orbiter Mishap Investigation Board, <i>Phase I Report</i>, National Aeronautics and Space Administration, November 1999. <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf">https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf</a></li>
<li>J.-L. Lions et al., <i>Ariane 5: Flight 501 Failure, Report by the Inquiry Board</i>, Paris, 19 July 1996. <a href="https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf">https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf</a></li>
<li>H. Wright, "Hyrum's Law," in T. Winters, T. Manshreck, and H. Wright (eds.), <i>Software Engineering at Google</i>, O'Reilly, 2020, ch. 1 and ch. 8. <a href="https://www.hyrumslaw.com/">https://www.hyrumslaw.com/</a></li>
<li>J. Spolsky, "The Law of Leaky Abstractions," <i>Joel on Software</i>, 11 November 2002. <a href="https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/">https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/</a></li>
<li>P. Zave and M. Jackson, "Four dark corners of requirements engineering," <i>ACM Transactions on Software Engineering and Methodology</i> 6(1), pp. 1-30, 1997. doi:<a href="https://doi.org/10.1145/237432.237434">10.1145/237432.237434</a></li>
<li>M. E. Conway, "How do committees invent?," <i>Datamation</i> 14(4), pp. 28-31, April 1968.</li>
<li>D. L. Parnas, "On the criteria to be used in decomposing systems into modules," <i>Communications of the ACM</i> 15(12), pp. 1053-1058, 1972. doi:<a href="https://doi.org/10.1145/361598.361623">10.1145/361598.361623</a></li>
<li>H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," <i>Acta Mathematica</i> 13, pp. 1-270, 1890.</li>
<li>J. Barrow-Green, <i>Poincaré and the Three Body Problem</i>, History of Mathematics, vol. 11, American Mathematical Society, 1997.</li>
<li>S. Hooker, "The hardware lottery," <i>Communications of the ACM</i> 64(12), pp. 58-65, 2021. doi:<a href="https://doi.org/10.1145/3467017">10.1145/3467017</a></li>
<li>C. E. Shannon, "A mathematical theory of communication," <i>Bell System Technical Journal</i> 27(3), pp. 379-423 and 27(4), pp. 623-656, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
<li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i> 483, pp. 187-189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Biophysical Thresholds, Attested Multi-Agent Orchestration, and Physical Shunt Telemetry," 2026 (45 Lean 4.36.0 theorems in <code>openie-research-experiments/communication-avalanche/{QuorumRatchet,OrchestrationFlow,EnzymaticSynthesis}.lean</code>). <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>Open Interface Engineering, "Reality Code Engine (RCE): Deterministic Total Step Forms and Verified Replay," 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>S. Legg and M. Hutter, "Universal intelligence: A definition of machine intelligence," <i>Minds and Machines</i> 17(4), pp. 391-444, 2007. doi:<a href="https://doi.org/10.1007/s11023-007-9079-x">10.1007/s11023-007-9079-x</a></li>
<li>M. R. Morris et al., "Position: Levels of AGI for operationalizing progress on the path to AGI," <i>Proceedings of the 41st International Conference on Machine Learning</i>, PMLR 235, 2024. <a href="https://arxiv.org/abs/2311.02462">https://arxiv.org/abs/2311.02462</a></li>
<li>RISC-V International, <i>The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture</i>, ratified specification, 2024. <a href="https://riscv.org/technical/specifications/">https://riscv.org/technical/specifications/</a></li>
<li>M. McLoughlin, A. Sheng, C. Fallin, B. Parno, F. Brown, and A. VanHattum, "Scaling instruction-selection verification against authoritative ISA semantics," <i>Proceedings of the ACM on Programming Languages</i> 9(OOPSLA2), Article 418, pp. 4064-4090, 2025. doi:<a href="https://doi.org/10.1145/3764383">10.1145/3764383</a></li>
<li>A. Cockburn, "Hexagonal architecture," Alistair Cockburn practitioner article, 2005. <a href="https://alistair.cockburn.us/hexagonal-architecture/">https://alistair.cockburn.us/hexagonal-architecture/</a></li>
<li>S. Nanz and C. A. Furia, "A comparative study of programming languages in Rosetta Code," <i>Proceedings of the 37th International Conference on Software Engineering (ICSE)</i>, pp. 778-788, 2015. <a href="https://arxiv.org/abs/1409.0252">https://arxiv.org/abs/1409.0252</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB v2.0.0 @ 26f9f2a</code>, <code>24</code> <code>#![no_std]</code> crates, <code>350</code> measured grammars, <code>ucb-arrive</code> <code>BondWord(u32)</code>, and <code>ucb-threebody</code> <code>selected23</code>)," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a></li>
<li>R. Turner and A. H. Eden, "Towards a programming language ontology," in G. Dodig-Crnkovic and S. Stuart (eds.), <i>Computation, Information, Cognition: The Nexus and the Liminal</i>, Cambridge Scholars Publishing, pp. 147-159, 2007. <a href="https://eden-study.org/pubs/2007ontology/">https://eden-study.org/pubs/2007ontology/</a></li>
<li>A. H. Eden and R. Turner, "Problems in the ontology of computer programs," <i>Applied Ontology</i> 2(1), pp. 13-36, 2007. doi:<a href="https://doi.org/10.3233/APO-2007-026">10.3233/APO-2007-026</a></li>
<li>G. D. Plotkin, "A structural approach to operational semantics," <i>The Journal of Logic and Algebraic Programming</i> 60-61, pp. 17-139, 2004 (original Aarhus technical report DAIMI FN-19, 1981). doi:<a href="https://doi.org/10.1016/j.jlap.2004.05.001">10.1016/j.jlap.2004.05.001</a></li>
<li>A. J. Bernstein, "Analysis of programs for parallel processing," <i>IEEE Transactions on Electronic Computers</i> EC-15(5), pp. 757-763, 1966. doi:<a href="https://doi.org/10.1109/PGEC.1966.264565">10.1109/PGEC.1966.264565</a></li>
<li>S. Dago and L. Bellon, "Shifting erasure cost below the Landauer bound with a demon-biased thermal bath," <i>Physical Review Letters</i> 137(14), 147101, 2026. doi:<a href="https://doi.org/10.1103/rw6w-bskc">10.1103/rw6w-bskc</a></li>
<li>T. Shimizu, K. Chida, G. Yamahata, and K. Nishiguchi, "Thermodynamic constraints in dynamic random-access memory cells: Experimental verification of energy efficiency limits in information erasure," <i>Physical Review Letters</i> 136(11), 117103, 2026. doi:<a href="https://doi.org/10.1103/1sgm-dhys">10.1103/1sgm-dhys</a></li>
<li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i> 205, 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
<li>P. J. Fleming and J. J. Wallace, "How not to lie with statistics: The correct way to summarize benchmark results," <i>Communications of the ACM</i> 29(3), pp. 218-221, 1986. doi:<a href="https://doi.org/10.1145/5666.5673">10.1145/5666.5673</a></li>
<li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
<li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i> 9(5), pp. 366-371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
<li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i> 17(1-3), pp. 35-75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
<li>J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," <i>Proceedings of the European Conference on Speech Technology (ECST)</i>, Edinburgh, pp. 1144-1147, 1987. doi:<a href="https://doi.org/10.21437/ECST.1987-59">10.21437/ECST.1987-59</a></li>
<li>R. H. Cushman, "EDN product showcase: ICs and semiconductors," <i>EDN</i>, 16 July 1982 (online publisher reprint; print page unverified). <a href="https://www.edn.com/edn-product-showcase-ics-and-semiconductors/">https://www.edn.com/edn-product-showcase-ics-and-semiconductors/</a></li>
<li>Texas Instruments, <i>TMS320 Family Development Support Reference Guide (SPRU011)</i>, Table 2-3, p. 2-13, 1986. <a href="https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf">https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf</a></li>
<li>N. Fridman, I. Keren, A. Noah, Y. Zur, M. E. Huber, N. Katz, R. Willa, H. Steinberg, and Y. Anahory, "Approaching Landauer's limit in a single superconducting vortex memory bit," <i>Nature Communications</i> 17, 11101, 2026. doi:<a href="https://doi.org/10.1038/s41467-026-77988-x">10.1038/s41467-026-77988-x</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula," 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a></li>
<li>Open Interface Engineering, "Downward Compilation of Admitted Intelligence into Lookup Tables and Reconfigurable Logic (lut-adapt)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "Liquid Silicon: Bit-Exact Portable Hardware Lowering Across Open Foundries and Reconfigurable Fabrics," 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "After the Language-to-Machine Mapping Closes: Residual Fabric Utilization, Gear-Leakage Accounting, and Workload Break-Even Falsifiers," 2026. <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
</ol>
