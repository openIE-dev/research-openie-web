---
title: "原型理想语言：推导公式与多策略研究计划"
deck: "停止语法构造枚举，从第一性原理推导候选理想语言 L*_phi：横跨八种计算底线、在 Felleisen 独立原语之上执行以底线为参数的兰道尔能耗最小化，配以二十一条确定性验证策略、十二项证伪器，以及覆盖 12,117 种语言的可重放 (U, O, R) 差分标尺。"
source: ideal-language-derivation
lang: zh-Hans
complete: true
---

<div id="the-prototypical-ideal-language-a-derived-formula-and-multi-strategy-research-plan" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="已定义的缩略语与缩写">
  <li>ABI: 应用程序二进制接口（Application Binary Interface）</li>
  <li>ADC: 模数转换器（Analog-to-Digital Converter）</li>
  <li>ADT: 代数数据类型（Algebraic Data Type）</li>
  <li>AGX: 自主机器图形与计算模组（Autonomous Machines Graphics and Compute Module）</li>
  <li>AI: 人工智能（Artificial Intelligence）</li>
  <li>AIEE: 美国电气工程师学会（American Institute of Electrical Engineers）</li>
  <li>AMS: 美国数学学会（American Mathematical Society）</li>
  <li>AMD: 超威半导体公司（Advanced Micro Devices）</li>
  <li>AOT: 提前编译（Ahead-Of-Time compilation）</li>
  <li>API: 应用程序编程接口（Application Programming Interface）</li>
  <li>APU: 加速处理器（Accelerated Processing Unit）</li>
  <li>ARM64: 64 位 Arm 架构（64-bit Arm Architecture）</li>
  <li>ASE: 自动化软件工程会议（Automated Software Engineering）</li>
  <li>AWK: AWK text-processing language</li>
  <li>AST: 抽象语法树（Abstract Syntax Tree）</li>
  <li>BEAM: Bogdan 的 Erlang 抽象机（Bogdan's Erlang Abstract Machine）</li>
  <li>BPF: 伯克利数据包过滤器（Berkeley Packet Filter）</li>
  <li>BSS: Blum-Shub-Smale 实数机器模型</li>
  <li>BTF: BPF 类型格式（BPF Type Format）</li>
  <li>CACM: ACM 通讯（Communications of the ACM）</li>
  <li>CAS: 内容寻址存储（Content-Addressed Storage）</li>
  <li>CBF: 控制屏障函数（Control Barrier Function）</li>
  <li>CCC: 笛卡尔闭范畴（Cartesian Closed Category）</li>
  <li>CGO: 代码生成与优化研讨会（Code Generation and Optimization Symposium）</li>
  <li>CHERI: 能力硬件增强型 RISC 指令集（Capability Hardware Enhanced RISC Instructions）</li>
  <li>CI: 持续集成（Continuous Integration）</li>
  <li>CIM: 相干伊辛机（Coherent Ising Machine）</li>
  <li>CLBG: 计算机语言基准测试博弈（Computer Language Benchmarks Game）</li>
  <li>CLR: 公共语言运行时（Common Language Runtime）</li>
  <li>CMOS: 互补金属氧化物半导体（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CPS: 续延传递风格（Continuation-Passing Style）</li>
  <li>CPU: 中央处理器（Central Processing Unit）</li>
  <li>CSP: 通信顺序进程（Communicating Sequential Processes）</li>
  <li>CSS: Calderbank-Shor-Steane 量子纠错码</li>
  <li>CSV: 逗号分隔值（Comma-Separated Values）</li>
  <li>DAG: 有向无环图（Directed Acyclic Graph）</li>
  <li>DC: 直流电（Direct Current）</li>
  <li>DMA: 直接内存访问（Direct Memory Access）</li>
  <li>DOI: 数字对象标识符（Digital Object Identifier）</li>
  <li>DRAM: 动态随机存取存储器（Dynamic Random-Access Memory）</li>
  <li>DSL: 领域特定语言（Domain-Specific Language）</li>
  <li>DSP: 数字信号处理器（Digital Signal Processor）</li>
  <li>EDVAC: 离散变量自动电子计算机（Electronic Discrete Variable Automatic Computer）</li>
  <li>ENTCS: 理论计算机科学电子笔记（Electronic Notes in Theoretical Computer Science）</li>
  <li>FFT: 快速傅里叶变换（Fast Fourier Transform）</li>
  <li>FIFO: 先进先出硬件队列（First-In, First-Out hardware queue）</li>
  <li>FPGA: 现场可编程门阵列（Field-Programmable Gate Array）</li>
  <li>G0: 原始节点类型粒度或常数时间查找档位</li>
  <li>G1: 规范化构造名称粒度</li>
  <li>G2: 概念词库粒度</li>
  <li>G3: 语义层粒度</li>
  <li>GC: 垃圾回收（Garbage Collection）</li>
  <li>GHC: 格拉斯哥 Haskell 编译器（Glasgow Haskell Compiler）</li>
  <li>GPAC: 通用模拟计算机（General Purpose Analog Computer）</li>
  <li>GPU: 图形处理器（Graphics Processing Unit）</li>
  <li>HOPL: 编程语言史会议（History of Programming Languages）</li>
  <li>HTML: 超文本标记语言（HyperText Markup Language）</li>
  <li>IBM: 国际商业机器公司（International Business Machines）</li>
  <li>ICALP: 自动机、语言与编程国际学术会议（International Colloquium on Automata, Languages, and Programming）</li>
  <li>IDL: 理想推导语言证伪器家族（Ideal Derived Language falsifier family）</li>
  <li>IEEE: 电气与电子工程师协会（Institute of Electrical and Electronics Engineers）</li>
  <li>INA238: Texas Instruments 精密数字功率监测器</li>
  <li>INA3221: Texas Instruments 三通道分流与总线电压监测器</li>
  <li>IO: 输入与输出（Input and Output）</li>
  <li>IOReport: Apple Silicon 无特权能耗遥测子系统</li>
  <li>IQR: 四分位距（Interquartile Range）</li>
  <li>IR: 中间表示（Intermediate Representation）</li>
  <li>ISA: 指令集架构（Instruction Set Architecture）</li>
  <li>JACM: ACM 学报（Journal of the ACM）</li>
  <li>JIT: 即时编译（Just-In-Time compilation）</li>
  <li>JLAP: 逻辑与代数编程期刊（Journal of Logic and Algebraic Programming）</li>
  <li>JSC: JavaScriptCore 虚拟机（JavaScriptCore virtual machine）</li>
  <li>JSON: JavaScript 对象表示法（JavaScript Object Notation）</li>
  <li>JVM: Java 虚拟机（Java Virtual Machine）</li>
  <li>KL: Kullback-Leibler 散度</li>
  <li>LMCS: 计算机科学中的逻辑方法（Logical Methods in Computer Science）</li>
  <li>LLVM: 底层虚拟机编译器基础设施（Low Level Virtual Machine compiler infrastructure）</li>
  <li>LSP: 语言服务器协议（Language Server Protocol）</li>
  <li>LUT: 查找表（Lookup Table）</li>
  <li>MDL: 最小描述长度（Minimum Description Length）</li>
  <li>MLIR: 多级中间表示（Multi-Level Intermediate Representation）</li>
  <li>MLISP: 含 9 条命令的图灵完备极小 LISP 内核</li>
  <li>MMIO: 内存映射输入与输出（Memory-Mapped Input and Output）</li>
  <li>MPU: 内存保护单元（Memory Protection Unit）</li>
  <li>MUX: 多路复用器（Multiplexer）</li>
  <li>N64: 64 原子通用编码基底核心（Sixty-four-atom Universal Coding Basis nucleus）</li>
  <li>NVIDIA: NVIDIA 加速计算硬件</li>
  <li>ODE: 常微分方程（Ordinary Differential Equation）</li>
  <li>OISC: 单指令集计算机（One-Instruction Set Computer）</li>
  <li>OOPSLA: 面向对象编程、系统、语言与应用会议（Object-Oriented Programming, Systems, Languages, and Applications）</li>
  <li>OS: 操作系统（Operating System）</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: 编程语言数据库（Programming Language Database）</li>
  <li>PLDI: 编程语言设计与实现会议（Programming Language Design and Implementation）</li>
  <li>PNAS: 美国国家科学院院刊（Proceedings of the National Academy of Sciences）</li>
  <li>PR: 拉取请求（Pull Request）</li>
  <li>QIR: Quantum Intermediate Representation</li>
  <li>RAM: 随机存取存储器（Random-Access Memory）</li>
  <li>RAPL: 运行平均功率限制（Running Average Power Limit）</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: 征求意见稿（Request for Comments）</li>
  <li>RISC: 精简指令集计算机（Reduced Instruction Set Computer）</li>
  <li>SC: 弛豫稳态组合规则族（Settle-Composition rule family）</li>
  <li>SHA: 安全哈希算法（Secure Hash Algorithm）</li>
  <li>SIMD: 单指令多数据（Single Instruction, Multiple Data）</li>
  <li>SKI: S、K、I 组合子演算</li>
  <li>SNR: 信噪比（Signal-to-Noise Ratio）</li>
  <li>SPIR: 标准可移植中间表示（Standard Portable Intermediate Representation）</li>
  <li>SQL: 结构化查询语言（Structured Query Language）</li>
  <li>SRAM: 静态随机存取存储器（Static Random-Access Memory）</li>
  <li>SSA: 静态单赋值（Static Single Assignment）</li>
  <li>SSH: 安全外壳协议（Secure Shell）</li>
  <li>SUBLEQ: 相减且小于等于零则跳转指令（Subtract and Branch if Less than or Equal to Zero）</li>
  <li>TBS: 三体解决方案证伪器家族（Three-Body Solution falsifier family）</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: 编程语言与系统汇刊（Transactions on Programming Languages and Systems）</li>
  <li>UCB: 通用编码基底（Universal Coding Basis）</li>
  <li>UI: 用户界面（User Interface）</li>
  <li>URL: 统一资源定位符（Uniform Resource Locator）</li>
  <li>VM: 虚拟机（Virtual Machine）</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: WebAssembly 垃圾回收扩展（WebAssembly Garbage Collection extension）</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  归档印刷版本：<a href="/pdfs/ideal-language-derivation.pdf">HTML 转 PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">LaTeX 排版 PDF</a>（<a href="/pdfs/latex/ideal-language-derivation.tex">.tex 源码</a>）· 第一波与第二波确定性收据（<code>17/21</code> 条研究轨，<code>26</code> 份文件）：<a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a>（<code>sha256: d085138572f8b403...</code>）
</p>

> **核心结论：公式优于枚举。** `131` 只是一个普查结果：即在已测量的 Tree-sitter 语法中越过 `8.8%` 频率截断线的表层构造名称数量（在 `25%` 截断线下则为 `45 ± 1`）。它从来都不是终点。理想语言是我们推导出的不动点 $L^*_\varphi$。它的规模源自公式推导，而非预先人为选定。图灵完备性只是 $L^*_\varphi$ 之下的一种历史候选计算底线，必须在能量有界、状态有限且持续交互的硅片面前接受检验，而非不加质疑地作为前提假定。离散二进制开关同样不被预先假定：如果某个原语之所以成立，仅仅是因为晶体管让双稳态开关变得廉价，那么它只是晶体管时代的副产物，而非独立于物理载体的计算不变式。每一个原语都必须赢得双重准入资格：一次靠局部表达力，一次靠焦耳能耗。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

[语言星座（The Language Constellation）](/constellation/)及配套研究的早期迭代曾将实测的 Tree-sitter 语法投影至 `131` 个句法构造之上，并在 `64` 生成元通用编码基底（`UCB` / `N64`）内部针对该输入矩阵确立了条件最小描述长度（`MDL`）压缩性质。然而，对这一流水线的深入审计揭示了**密集观测**（第谷·布拉赫的星表）与**第一性原理推导**（约翰内斯·开普勒的轨道方程）之间的根本分野：用编辑部选定的截断阈值 $\theta$ 过滤 AST 节点频率，统计出的只是历史上语言设计者最常相互模仿与复制的表层特征（在 `G1` 已声明语法上取 $\theta \approx 8.8\%$ 时为 `131` 个名称；取 $\theta = 25\%$ 时为 `45 ± 1`），而非物理可实现的计算系统究竟必须表达什么。

本文将原型理想语言表述为一个受约束的兰道尔能耗最小化问题：

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

其中独立性条件要求要么满足 Felleisen 非宏可表达性 $c \notin \text{MacroExp}(C \setminus \{c\})$，要么在锁定任务套件上的能耗溢付比满足 $\rho_{\text{enc}}(c) > \kappa$。第 1 节没有把 Church-Turing 完备性奉为先验公理，而是将**八种候选计算底线** $\varphi \in \Phi$ 并排置于同一检验台上进行对比评估：从 Turing/Church/Kleene/Post（`1936`，约 `~5` 个无类型原语）与 Gandy 机制（`1980`，约 `~6` 个原语），到本文选定的工作底线，即**带兰道尔擦除核算的有限状态加交互底线**（约 `~10-12` 个开放原语），再到可逆计算底线、连续模拟底线（`GPAC`/`BSS`）、能量景观底线（`Hopfield`/`Ising`，在 `'step'` 之外引入 `'settle'`）以及热力学/存内计算底线，并由上方的超图灵计算（`Copeland 2002`）严格充当非物理证伪围栏。

为防止任何单一方法论把统计普查偏置悄悄带回 $L^*_\varphi$，第 2 节将 `131` 作为 `census v1` 截断值退役并建立差分评估，第 3 节对受约束的兰道尔能耗代价模型加以形式化，第 4 节设立七道**标尺就绪门槛（Ruler Readiness Gates）**，第 5 节则预先注册了一套横跨 `Primitive`（原语）、`Energy`（能量）、`Descriptive`（描述性）与 `Adversarial`（对抗性）四大功能簇的**二十一策略确定性研究计划（`S1`-`S21`）**。第 6 节汇报了横跨 `26` 份逐位可复现内容寻址制品（`sha256: d0851385...`）的**第一波与第二波确定性执行结果（`17 / 21` 条研究轨：`S1`-`S6`、`S8`-`S11`、`S14`-`S17`、`S19`-`S21`）**：**`6 / 6` 条非普查 `Primitive` 研究轨**（`S1`、`S5` `CCC`/效应处理器、`S6` Rissanen 两部 `MDL`、`S8` 线性逻辑/Curry-Howard、`S9` $\pi$-演算/`CSP`、`S15` 程序合成加 `S17` `SKI`/`OISC` 下界）在同构意义下一致收敛于 **`10` 个核心原语**（唯有当动态能力密封/解封权限衰减被显式具体化时才增至 `11` 个；静态能力在词法 $\nu$-作用域纪律下新增 `0` 个原语）；横跨 `Framework Ryzen AI Max+ 395`（`Linux powercap` RAPL，`11` 种语言，协同第一波 `Intel i9-13900H` RAPL 先导实验）、`Apple M3 Ultra`（`macmon` IOReport，`20` 种语言）与 `Apple M5 Max`（`macmon`，`8` 种语言）的无特权三宿主机能耗扫描校准得出 $\kappa = 4.0$（三宿主机几何平均编码溢付比为 `3.19×`-`15.32×`；`M5 Max` 对比 `M3 Ultra` 的总能耗 `Spearman ρ = 1.000`，对比 `Ryzen AI Max+ 395` 的 `Spearman ρ = 0.900`）；前瞻性留出（holdout）评估在新到达语法 `287..311` 上取得 **`25 / 25`（`100.0% >= 95%`）** 通过率（在 `287..350` 全部扩展语法上达 `64 / 64`），且所需新增原语数为 `0`。第 7 节陈述十二项证伪器（`IDL-F1`-`IDL-F12`），第 8 节闭环全部七项跨站点对账条目，第 9 节记录五步上线推进次序。在第三波研究轨（`S7`、`S12`、`S13`、`S18`）与显式标尺阈值最终签核完成之前，所推导出的核心严格保留 **`candidate L*_φ (still refining)`**（仍在精化中的候选 $L^*_\varphi$）标签。

---

<div id="1-the-ideal-language-as-a-derivable-formula" class="anchor-alias" aria-hidden="true"></div>

## 1. 作为可推导公式的理想语言

<div id="11-moving-beyond-the-1936-clerk-model" class="anchor-alias" aria-hidden="true"></div>

### 1.1 超越 1936 年的文员模型

语言设计的核心问题已不再是*“图灵完备性要求什么？”*，而是*“任何物理可实现的计算系统必须表达什么，且需要付出怎样的热力学代价？”*

`1936` 年，Alan Turing [1] 通过理想化一位拥有有限局部注意力与无限纸带供应的人类文员，回答了希尔伯特的*判定问题（Entscheidungsproblem）*。同一年，Alonzo Church（`\lambda`-演算 [2]）、Stephen Kleene（$\mu$-递归函数 [3]）与 Emil Post（组合重写规则 [4]）各自独立抵达了外延等价的可计算整数函数类。他们的殊途同归有力揭示了在无界草稿空间上进行机械符号演算的理论极限。然而，这**并不是**关于一台能量受限、状态有限且与物理传感器、网络及执行器耦合的真实机器应当原生表达什么的证据。

每一个真实计算系统都在执行六项不可约的物理动作：它**区分状态**、**跨时间保持状态**、**重复状态转移**、**组合模块化部件**、**与外部环境交换信息**，并且**每擦除一比特至少耗散 $k_B T \ln 2$ 的热量**。究竟哪种极小形式化底线能够恰如其分地刻画这些操作，是一个可检验的参数 $\varphi$，而非源自 `1936` 年的不容置疑的遗产。

<div id="12-eight-candidate-computational-floors-side-by-side" class="anchor-alias" aria-hidden="true"></div>

### 1.2 八种候选计算底线并排评估

表 1 对研究轨 `S1`（[`/data/lstar/`](/data/lstar/manifest.json)）中所执行的 $\Phi$ 内八种候选计算底线进行了并排评估。

| 计算底线 $\varphi$ | 主要文献来源 | 核心论断 | 对构造集合的推论（`S1` 输出） |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post（`1936`）** | Turing [1]、Church [2]、Kleene [3]、Post [4] | 无界纸带或无限制递归定义了有效可计算性 | 需要条件分支、无界递归/循环与无界状态。原则上单靠无类型 $\lambda$ 即足够；在计入能耗定价前约有 `~5` 个原语（`\lambda`、choice、loop、ref、control）；并发与类型退化为全局编码 |
| **$\varphi_2$ · Gandy 机制（`1980`）** | Gandy [5]、Deutsch [6] | 物理离散机器服从有限状态密度、因果局域性与有界信号传播速度，其可计算能力不超越图灵机 | 与 $\varphi_1$ 具有相同的渐近可判定性，但因果局域性将**有界并行组合**（约 `~6` 个原语）从全局交错编码提升为结构性必需原语 |
| **$\varphi_3$ · 有限状态 + 交互 + 兰道尔核算（工作选择）** | Milner [7]、Wegner [8]、Landauer [9] | 真实硅片是与环境耦合的有限状态转换器；无界存储是对外部发起的分配请求，且比特擦除必须支付 $k_B T \ln 2$ | 无界内部纸带转化为**通道交互**；循环仅在**时间**上无界，而在内部空间上有限；加入兰道尔编码上界（`\kappa`）+ 类型密封 + 规范后，得出**约 `~10-12` 个开放原语** |
| **$\varphi_4$ · 可逆 / 兰道尔有界底线（`1961-1973`）** | Landauer [9]、Bennett [10]、Bérut 等人 [11] | 唯有逻辑比特擦除才背负强制性的 $k_B T \ln 2$ 下限；双射更新可避免根本性的擦除发热 | 破坏性赋值分解为**可逆更新**（`x ^= f(y)`）外加一个**显式计价的 `erase` 构造**，令热力学耗散在语法层面清晰可见 |
| **$\varphi_5$ · 连续 / 模拟底线（`GPAC` / `BSS`）** | Shannon [12]、Blum-Shub-Smale [13] | 微分分析仪（`GPAC`）对连续轨迹积分；`BSS` 机器在精确实数域上计算 | 新增连续积分（`dy = u dv`）；对控制论与物理建模至关重要，尽管低于热噪声阈值的无限精度 `BSS` 实数在物理上不可实现 |
| **$\varphi_6$ · 能量景观底线（`S21`）** | Hopfield [14]、Inagaki 等人（`CIM`）[15] | 计算体现为系统向目标哈密顿量 $H(x)$ 极小值点的物理弛豫过程 | 在 **`step`** 之外新增 **`settle`**；约束与目标函数成为一等公民，兰道尔擦除代价推迟至终端双稳态读出时方才发生 |
| **$\varphi_7$ · 热力学、振荡器与存内计算底线** | Csaba & Porod [16]、Sebastian 等人 [17] | 热涨落、耦合相位与忆阻电导直接在存储介质内部完成计算 | 由于计算就在存储单元内部发生，**`State` 与 `Data` 两层合二为一**；将独立的 `load`/`store` 搬运标记为冯·诺依曼总线时代的副产物 |
| **$\varphi_8$ · 超图灵计算（证伪围栏）** | Copeland [18] | 超越图灵可判定性的停机预言机或无限时间机器 | **严格作为证伪围栏保留，绝不作为工程建造目标。** 无任何物理实现可能；标定了 $\Phi$ 的非物理外边界 |

**工作选择：** 我们采纳 $\varphi_3$（**带兰道尔核算的有限状态加交互底线**）作为主要工作底线，同时将图灵模型 $\varphi_1$ 识别为当外部环境提供无界且零成本存储时 $\varphi_3$ 的奇异极限。每一项关于 $L^*_\varphi$ 的主张都显式携带其底线下标，且任何候选原语集合若未同时通过 $\varphi_6/\varphi_7$ 下的非离散能量景观评估（`Track S21`），均不得获得正式晋升。

![图 1：横跨八种计算底线推导候选 L*_phi，并严格区分三个截然不同的定量对象（131 个 census v1 表层名称、64 个 N64 编译器生成元，以及候选 L*_phi 独立原语）。](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

<div id="13-six-tests-the-turing-framing-must-survive" class="anchor-alias" aria-hidden="true"></div>

### 1.3 图灵框架必须经受住的六项检验

在保留任何仅以经典图灵完备性作为唯一存在理由的语法构造之前，研究轨 `S1` 将图灵框架置于六项操作性检验之下：

1. **有限状态检验：** 某构造的存在理由是否依赖于无限内部内存？去掉无限纸带假设，在已出货的有限 RAM 硅片上不会改变哪怕一条机器指令；真正完成计算工作的是有界内部状态加上面向环境的 `allocate` 通道。
2. **每擦除比特能耗检验：** 以 $k_B T \ln 2$（`300 K` 下为 `2.871 × 10⁻²¹ J/bit`）的倍数为每个原语定价。如果某个仅为满足无界纸带编码而引入的构造，其能耗高于等价的有界状态机或查找表实现（如 `9.17 nJ` 的 `RCE G0`），能量项便会将其淘汰。
3. **时间与物理作用量下界检验：** 每焦耳·秒所能执行的运算次数受基本物理极限约束（Margolus & Levitin [19]；Lloyd [20]），这界定了任何有限物理体积所能执行的计算上限。可判定的有界时间片段（如 `Linux eBPF` 与全函数 `RCE` 验证环）无需无限制的停机不可判定循环，便已完整覆盖数据包引擎、编解码器与安全门控。
4. **交互性检验：** 响应式服务器、虚拟机监控器与闭环控制器，若不把整个外部世界预先编码成一条算好的无限输入纸带，就根本无法写成封闭的“纸带到纸带”纯函数（Milner [7]；Wegner [8]）。因此，交互是原生原语，而非外围编码。
5. **物理载体独立性检验：** 紧致域上的连续多项式常微分方程（`ODE`）恰好计算复杂度类 `P`，在可计算性上并未超越离散图灵机（Bournez、Graça & Pouly [21]），而模拟门电路则在比特级信号恢复与热噪声之间进行权衡（Sarpeshkar [22]）。在 $\varphi_6$ 上重新推导 $L^*_\varphi$，检验的是热力学代价与抽象形态，而非超图灵算力。
6. **判定规则：** 凡当 $\varphi_1$ 在真实硅片上未能通过某项检验时（事实上它在第 1、第 2 与第 4 项检验上均告失败），系统便在 $\varphi_3$ 与 $\varphi_6$ 上重新推导 $L^*_\varphi$，并将两套结果并排公开发布（`l-star-turing-1936.json` 对比 `l-star-finite-interaction-landauer.json`），使选定不同计算底线的精确代价一目了然。

<div id="14-seven-semantic-strata-and-necessary-primitives" class="anchor-alias" aria-hidden="true"></div>

### 1.4 七个语义层与必要原语

从 Böhm 与 Jacopini 的结构化控制基线 [23] 出发，并借助 Felleisen 的宏可消去性框架 [24]、Plotkin 与 Pretnar 的代数效应处理器 [25]、Mitchell 与 Plotkin 的存在类型密封定理 [26] 以及 Wadler 的“命题即类型”对应关系 [27] 强化局部表达力判据，表 2 记录了在工作底线（`\varphi_3`）下横跨七个非词法语义层 $S$ 的原语推导结果。

| 语义层 | 候选原语 | 必要性与独立性论证 | 第一波状态 |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice`（和类型分支匹配） | 若无和类型分支分析，后续行为便无法依据观测到的状态进行分流；Church 布尔编码需额外支付 `2.72×-7.08×` 开销 | **已推导确立** |
| **`control`** | `reactive_time_loop`（跨时间迭代） | 在每一种计算底线上均不可或缺；在 $\varphi_1$ 上于空间+时间双无界，在 $\varphi_3$ 上**仅在时间上无界**，在 `eBPF` / `RCE` 中则按单次事件有界 | **已推导确立（具体形态取决于 $\varphi$）** |
| **`control`** | `effect_handler_delimited`（定界效应处理器） | 异常、生成器与 `async` 挂起无法在纯核心语言中局部宏表达 [24]；效应处理器统一了这三者 [25]，但 `S21` 标记其调用栈捕获依赖于离散宿主架构 | **候选待定** |
| **`data`** | `lambda_abstraction`（λ 抽象） | 对行为进行参数化命名与组合；组合子消去（`SKI`）会导致项体积呈超线性爆炸 | **已推导确立** |
| **`data`** | `algebraic_product_sum_recursive`（递归代数积与和类型） | 在无类型 $\lambda$ 中虽可通过 Church 编码局部宏表达，**但**经编译预热的闭包编码在 `M5 Max` 上仍需付出 `7.08×` 代价（`> \kappa = 4.0`） | **经由能量项准入（$\kappa$ 仍在校准）** |
| **`state`** | `reference_cell`（在 $\varphi_4$ 上为 `reversible_update + erase`） | 可变状态单元赋值若不对无关调用方实施全局状态传递改写，便无法实现局部宏表达（[24]，定理 3.10） | **已推导确立** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | 在 Gandy 底线（$\varphi_2$）与交互底线（$\varphi_3$）上属于结构性原语 [5, 7]；仅在 $\varphi_1$ 上方可通过全局调度器变换加以归约 | **在工作底线上已推导确立** |
| **`capability`** | `capability_authority_token`（无环境隐式权限） | 防止伪造权限；究竟需要 `0` 个新原语（如 `Wasm` 导入机制那样在 `\lambda` + `ref` + 密封之上实施词法纪律）还是 `1` 个权限衰减原语，仍处于开放检验中 | **开放待定（`0` 或 `1`）** |
| **`interface`** | `abstract_existential_type`（模块存在类型密封） | 若无存在类型量化 $\exists t.\,\tau$，表示隐藏在理论上不可定义（Mitchell & Plotkin [26]） | **已推导确立** |
| **`verification`** | `refinement_or_proposition_type`（精化或命题类型） | 静态行为保证要求机器可检查的形式规范 [27]；之所以在表层 AST 节点中占比不足 `0.5%`，是因为主流语法将规范推入了外部库或注释 | **候选待定（语言内建对比工具链承载）** |

<div id="15-the-formula-and-where-the-count-lands" class="anchor-alias" aria-hidden="true"></div>

### 1.5 推导公式与当前原语计数落点

汇总表达力条件与热力学条件，即可得到精确的不动点规范公式：

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

此处 $S$ 表示七个语义层（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`），$U$ 表示由实测语法、编译器 IR 与语义原子共同提议的候选原语全集，$\varphi \in \Phi$ 表示受测的计算底线，$\text{MacroExp}$ 表示 Felleisen 局部句法宏可表达性（即无需改写无关模块的局部语法翻译 [24]），$\rho_{\text{enc}}(c)$ 表示在同一物理载体上对 $c$ 进行最优宏编码的兰道尔倍数能耗除以 $c$ 的原生降级能耗所得的比值，$\kappa$ 表示公开发布的编辑部能量准入阈值（第一波拟定为 `\kappa = 4.0`），而 $\Lambda(C)$ 则表示在锁定任务套件上的总兰道尔倍数能耗。

四条结构性质支配着 $L^*_\varphi$：
1. **必要性：** 从 $L^*_\varphi$ 中移除任何 $c \in L^*_\varphi$，要么会导致 $S$ 中某个语义层失去覆盖，要么迫使系统退回全程序全局改写编码（如全局 `CPS` 变换或全局状态穿透），要么令能耗成本倍增超过 $\kappa$。
2. **充分性：** 在计算底线 $\varphi$ 下，$S$ 中的每一个语义层均获得原生覆盖，且每一项锁定基准程序均容许到 $L^*_\varphi$ 的局部组合式翻译。
3. **底线相对性：** 充分性永远携带下标 $\varphi$；所谓 `"ideal"`（理想），是指相对于四元组 `(S, \varphi, \kappa, \mathcal{T})` 达到最优。
4. **禁止事后迎合调参的不变性：** $L^*_\varphi$ **唯有**在 $S$、$\varphi$、$\kappa$ 或锁定任务套件发生显式变更时才会改变，绝不为迎合某门流行表层语言而作任何修饰性微调。

**当前原语计数落点：** 若在无类型图灵底线（$\varphi_1$）上仅考虑纯表达力，核心可收缩至约**五个**原语（`\lambda`、守卫分支、无界递归、引用单元与控制算子；若把并行通道继续保持为全局编码，甚至可更少）。一旦在工作底线（$\varphi_3$）上恢复兰道尔能量项（$\rho_{\text{enc}} > \kappa$）、开放响应式通道、存在类型接口密封与形式验证，**`candidate L*_φ` 的规模便落在十至十二个原语附近**（在表 2 中为 `11` 个，其中 `capability` 贡献 `0` 或 `1` 个，而 `verification` 与 `effect_handler` 则取决于语言与工具链的分界以及离散调用栈边界）。

> **三个截然不同的对象。** `131` 统计的是在 `8.8%` `G1` 普查截断线下的表层 AST 构造名称数量（`census v1`）。`64` 个 `N64` 原子（`UCB v2.0.0 @ 26f9f2a`）是排列在 `8` 个代数层（将 `Data` 拆分为 `Value` + `Relational`）上的定宽 `BondWord(u32)` 编译器生成元。而 `candidate L*_φ` 统计的则是从 `(S, \varphi, \kappa)` 出发推导出的独立语言原语数量。这三个数字本身都没有错，但前两个数字中的任何一个都绝不应被混同表述为理想语言的规模。

<div id="16-substrate-not-switching" class="anchor-alias" aria-hidden="true"></div>

### 1.6 决定范式的是物理载体，而非二进制开关

离散布尔开关从来都不是计算的内在终极目标；它只是机电继电器（Shannon `1938` [28]）、真空电子管（von Neumann `1945` [29]）以及点接触/CMOS 晶体管（Bardeen & Brattain `1948` [30]）使何种物理操作变得可靠且廉价的工程产物。每一种占据主导地位的原型制造材料，都会围绕自身冻结出一套编程范式。正因为 CMOS 双稳态门电路在每一级都会将带噪模拟电压重新恢复至 `{0, 1}`，深层顺序组合才变得近乎免费（Sarpeshkar [22]），从而掩盖了冯·诺依曼总线税与逐门电容充放电耗散。常设规则 `IDL-F12` 要求每一个 $L^*_\varphi$ 候选集都必须在至少一种非离散能量景观载体（`Track S21`）上接受检验，以便将晶体管时代的工程便利与真正独立于载体的计算需求严格剥离开来。

---

<div id="2-differential-assessment-of-12117-languages" class="anchor-alias" aria-hidden="true"></div>

## 2. 对 12,117 种语言的差分评估

一旦以 `candidate L*_φ` 作为参考坐标原点，每一门现有编程语言 $L$ 便转化为一个确定性的**差分向量** `(U(L), O(L), R(L))`，而不再是临时拼凑的排行榜名次：

| 差分分量 | 数学定义 | 主要数据来源 |
| :--- | :--- | :--- |
| **`U` · 欠表达（Under-expression）** | 定义在 $S$ 上的逐层向量，记录语言 $L$ 究竟是通过 `native`（原生原语）、`local_macro`（局部宏）、`global_encoding`（全局编码 / 库惯例）还是 `absent`（缺失）来覆盖每个语义层 | 语法节点 $\to$ `census v1` 中间映射 $\to$ $L^*_\varphi$ 原语映射；未映射节点一律进入显式 `residual`，绝不落入静默兜底桶 |
| **`O` · 能耗溢付（Overpayment）** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$，以比特为单位度量相对于参考降级基线（在原生 $L^*_\varphi$ 降级闭环前采用 `C -O3` 基线）的能耗溢付对数 | 同一硅片上的实测或重述焦耳值（`measured_j` 或 `reported_j`）；未测量处严格填 `null`，保持**零虚构数值** |
| **`R` · 冗余表层（Redundant surface）** | 每个 $L^*_\varphi$ 原语超出 `1` 之外的非正交表层语法形式数量，并与 `census v1` 香农冗余度 $1 - H_{\text{struct}} / \log_2 C$ 成对呈现 | 实测 Tree-sitter 语法节点清单与 `Rosetta Code` 实际使用剖面 |

在 [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) 中执行五步确定性协议（**锁定 Pin $\to$ 映射 Map $\to$ 评分 Score $\to$ 覆盖 Cover $\to$ 重放 Replay**），可在零编造数据的前提下对整个 `12,117` 语言注册表完成无遗漏划分：
- **`323` 种语言**拥有经验证的 Tree-sitter 语法、构造查找表（`256` 份 `lut` 投影）或 `AI-native` 语法审计，获得了内容寻址的 `(U, O, R)` 差分评估卡（其中 `21` 种携带 A/B 级原始 RAPL 的 `O = \log_2 \rho` 比特溢付分值，例如 `C = 0.00 bits`、`Rust = +0.057 bits`、`Ada = +0.722 bits`、`Go = +1.287 bits`、`OCaml = +1.328 bits`、`JavaScript = +1.705 bits`、`TypeScript = +1.903 bits`、`Haskell = +1.934 bits`、`Erlang = +4.695 bits` 以及 `Python = +4.991 bits`；与此同时，`Lean` 与 `Agda` 在 `verification` 层取得 `native` 原生覆盖，而在锁定基准测试对等完成前其能耗溢付严格记为 `O = null`）。
- **`11,794` 种语言**（含星图上尚无实测语法的 `11,744` 个条目，外加未分配星图坐标的 `50` 条编目符号/模板记录，精确对账 `12,067 + 50 = 12,117`）均被显式标记为 **`catalogued_and_unscored`**（已编目但未评分）。

---

<div id="3-the-landauer-normalized-energy-axis" class="anchor-alias" aria-hidden="true"></div>

## 3. 兰道尔归一化的能量坐标轴

对于在声明参考温度 $T = 300\text{ K}$ 的物理载体 $f$ 上执行锁定任务 $t$ 的语言 $L$，其以兰道尔倍数表示的热力学代价为：

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

由此可直接导出任务效能与同载体能耗溢付比：

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

其中 $M(t)$ 为任务规范复杂度（意义单位），而 $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ 则将语言及运行时的操作次数与载体耗散因子 $\sigma_f$ 分解开来。由于 $\rho(L, f)$ 将**同一**宿主机 $f$ 在相同参考温度下的两次运行相除，$k_B T \ln 2$ 与 $\sigma_f$ 在一阶近似下相互抵消，从而令排序结果横跨 `x86_64`、`ARM64` 与 `RISC-V` 具备直接可比性。

五条测量不变式统领着本研究计划中的每一张能耗表：
1. **温度分离记录：** 统一声明 $T_{\text{ref}} = 300\text{ K}$ 以定义兰道尔常数，同时在独立字段中如实报告实际芯片结温（`i9-13900H` 上为 `60.0 °C`，`M5 Max` 上为 `65.85-66.03 °C`）。
2. **只报倍数，不妄称逻辑擦除比特数：** 硬件计数器测量的是焦耳能量，而非逻辑比特擦除次数；$\Lambda$ 严格代表 $300\text{ K}$ 兰道尔能量单位的无量纲倍数（在当前 CMOS 工艺上约为 `~10⁹` 至 `10¹²` 量级）。
3. **可逆亚下限意识：** 兰道尔下界 [9, 11] 仅约束不可逆信息擦除；绝热门或可逆逻辑门 [10, 49, 50] 的单步逻辑门耗散完全可以低于 $k_B T \ln 2$，这正是 $\varphi_4$ 将 `erase` 单独计价的物理原因。
4. **运行时主导效应核算：** 正如 Pereira 等人 [31] 的实测以及 van Kempen 等人（`ASE 2025` [32]）所揭示的那样，垃圾回收、JIT 预热与运行时数据表示往往掩盖了纯粹的表层语法差异。通过双因子分解（`ucb-threebody v2.0.0 @ 26f9f2a` 中的 $\lambda_I \times \sigma_{\text{runtime}}$）外加单一编译器下 `C` 原生实现对比闭包编码的微基准测试，可将原语编码代价 $\rho_{\text{enc}}(c)$ 从虚拟机开销中精准剥离出来。
5. **互不相交的计量类别：** 在线直流电源轨分流器（`measured_j`：区分 `TI INA3221` 与 `TI INA238`）、硅片片上计数器（`reported_j`：`Linux powercap RAPL`、无特权 `macmon` `IOReport`）、解析门级先验模型（`est_j`）以及近亲语言插补值（`Class C`）**绝不跨类相加或混用**。

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. 将三体循环与 $L^*_\varphi$ 协调统一

在姊妹篇论文[《三体解决方案》](/papers/three-body-solution/)中，我们将计算系统的失效追溯至**人**（意图与理论）、**软件**（作为编码理论的语言）与**硬件**（在物理上施加约束并在商业上进行选择的织物）三者之间，并将商用硬件的高度集中命名为*市场选择鸿沟*（在 `265` 个周期栈原语中，有 `232` 个缺乏专用硅片支持）。

引入 $L^*_\varphi$ 在不产生任何逻辑矛盾的前提下进一步深化并统一了这一图景：
- **从工程闭环外部审视**，市场选择是一项**外部边界条件**，而非某种内部阴谋或道德过失。由于软件记号属于人工合成制品，商业生态系统自然会放大那些能够最大化近期采用速度的方案（Meyerovich & Rabkin [55]；Valverde & Solé [54]）。
- **从硬件-数学接口处审视**，一旦把这种商业采用边界条件误认为计算最优性，就会产生可度量的 `232` 单元周期栈硬件缺口（`TBS-F6`）。
- **$L^*_\varphi$ 的角色定位：** 正如相对论运动学在不抛弃牛顿力学的前提下严格界定了牛顿力学的适用域一样，$L^*_\varphi$ 为**理论家**与**实现者**提供了一个固定的、经受过跨物理载体检验的参考坐标原点，使受市场筛选出的表层语言与硬件加速器能够在棘轮的每一轮转动中对照该原点进行校准修正。

---

<div id="5-multi-strategy-research-plan-twenty-one-independent-tracks-s1s21" class="anchor-alias" aria-hidden="true"></div>

## 5. 多策略研究计划：二十一条独立研究轨（`S1`-`S21`）

唯有当彼此共享**零输入语料库**的不同方法论在同构意义下收敛于同一原语集合、在 $\theta \in [5\%, 50\%]$ 阈值扫描下保持不变，并且无需新增核心原语即可预测留出（held-out）语法时，候选公式才称得上名副其实。表 3 按四大功能簇登记了全部 `21` 条确定性研究轨（第一、二波已完成 `17` 条，第三波排定 `4` 条）。

| 研究轨 | 策略名称 | 所属功能簇 | 执行波次 | 交叉核验 / 预期三角互证关系 |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **语义层优先推导**（横跨 $\varphi_1..\varphi_8$ 的 `Felleisen` + $\kappa$） | `Primitive` | **第一波（已完成）** | 预测 `S2, S7, S19`；与 `S5, S8, S9, S15, S17` 三角互证 |
| **`S2` ★** | **普查压缩**（`Tycho` 观测表 $\theta \in [5\%, 50\%]$，`G0..G3`） | `Descriptive` | **第二波（已完成）** | 仅负责提议候选构造；受 `S7, S19, S6` 核验 |
| **`S3` ★** | **物理优先的热力学作用量与擦除下界** | `Energy` | **第二波（已完成）** | 为 `S16` 硅片读数设定物理下界；与 `S14, S4` 三角互证 |
| **`S4` ★** | **横跨 `11` 种 CPU ISA 与 `265` 原语周期栈的硬件优先评估** | `Energy` | **第二波（已完成）** | 检验 `S1` 的原生硬件可实现性；与 `S11, S16` 三角互证 |
| **`S5` ★** | **范畴论泛性质（`Lawvere` 代数理论 / 单子 / 效应处理器）** [33-36] | `Primitive` | **第二波（已完成）** | 检验 `S1` 极小性与 `S9` 效应语义；与 `S1, S8` 三角互证 |
| **`S6` ★** | **信息论路径（`Kolmogorov` / `Solomonoff` / `MDL`）** [37-39] | `Primitive` | **第二波（已完成）** | 在 `k = 10` 处取得两部 `MDL` 全局极小值（`1,412.6` 比特） |
| `S7` | 实证演化系统发育学（`convergent` 趋同演化对比 `inherited` 谱系继承语法）[54, 55] | `Descriptive` | 第三波 | 将 `S2` 中的历史演化偶然性与 `S11` 的必然收敛区分开来 |
| **`S8` ★** | **证明论路径（`Curry-Howard` 同构 / 线性逻辑资源类型系统）** [27, 40] | `Primitive` | **第二波（已完成）** | 检验 `S1` 验证层与 `S14` 线性状态；与 `S1, S5` 三角互证 |
| **`S9` ★** | **进程演算 / 交互优先路径（`CSP` / $\pi$-演算）** [7, 41, 42] | `Primitive` | **第二波（已完成）** | 独立推导 `S1` 并发层与 $\nu$-能力纪律；与 `S1, S5` 三角互证 |
| **`S10` ★** | **对抗性 / 证伪优先红队审计（`IDL-F1`-`IDL-F12`）** | `Adversarial` | **第一至二波（已完成）** | 攻击每一个候选原语集；只能证伪反驳，绝不确认背书 |
| **`S11` ★** | **编译器 IR 收敛性分析（`LLVM`、`MLIR`、`Wasm`、`SPIR-V`、`eBPF`）** [43-45] | `Descriptive` | **第一波（已完成）** | 针对 `S1` 与 `S4` 的非普查独立到达检验 |
| `S12` | 人类认知 / 记号作为思维工具（`Iverson`）[46] | `Descriptive` | 第三波 | 标尺部署前的可用性门槛 |
| `S13` | 生物与化学反应网络计算 [47, 48] | `Energy` | 第三波 | 协同 `S14, S21` 检验 `S1` 的物理载体独立性 |
| **`S14` ★** | **可逆电路与量子电路下界（`Toffoli` / `QIR`）** [6, 49, 50] | `Energy` | **第二波（已完成）** | 检验 `S3` 擦除下限与 `ucb-quantum` 泡利读出 |
| **`S15` ★** | **极小指令基底上的程序合成穷举搜索** [51] | `Primitive` | **第二波（已完成）** | 在 `k = 10` 处张成全部 `24/24` 个规范软件分子 |
| **`S16` ★** | **实测能耗差分机群基准测试（`Ryzen 395` + `M3 Ultra` + `M5 Max`）** | `Energy` | **第一至二波（已完成）** | 校准 $\kappa = 4.0$（几何平均编码溢付比 `3.19×`-`15.32×`） |
| **`S17` ★** | **组合子演算（`SKI` [52]）与单指令集（`SUBLEQ`）下界** | `Primitive` | **第二波（已完成）** | 确立 `k < 10` 时 `3.8×`-`34.2×` 的运行步数膨胀下界 |
| `S18` | 可执行形式语义交叉核验（`K Framework` [53] / Lämmel 语言本体 [56]） | `Adversarial` | 第三波 | 审计 `S2` 映射准确性与 $L^*_\varphi$ 操作语义 |
| **`S19` ★** | **动态 AST 与运行时执行剖析（`declared` 已声明对比 `used` 实际使用）** | `Descriptive` | **第二波（已完成）** | 证实并发与验证构造占 AST 记号份额 `< 0.5%` |
| **`S20` ★** | **物理载体史与范式冻结审计（`abacus` 算盘 $\to$ `relay` 继电器 $\to$ `CMOS`）** [28-30] | `Descriptive` | **第二波（已完成）** | 标记晶体管时代与冯·诺依曼总线架构的残留副产物 |
| **`S21` ★** | **非离散 / 能量景观计算底线（`Hopfield`、`CIM`、`in-memory`）** [14-17] | `Energy` | **第一波（已完成）** | 对每一个候选原语集强制执行的物理载体独立性门槛 |

![图 2：多策略 21 轨收敛架构、第一波已执行制品、12 项证伪器红队门槛，以及横跨 12,117 种语言的确定性 (U, O, R) 差分评分流水线。](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>

<div id="6-waves-1-and-2-deterministic-execution-17--21-tracks" class="anchor-alias" aria-hidden="true"></div>

## 6. 第一波与第二波确定性执行（`17 / 21` 条研究轨）

二十一条研究轨中的十七条现已通过 `scripts/lstar/run_wave2_tracks.py` 完成确定性执行（`--verify-replay` 在 [`/data/lstar/manifest.json`](/data/lstar/manifest.json) 中的全部 `26 / 26` 份制品上逐位完全一致，`sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`）。

<div id="61-track-s11-findings-independent-compiler-ir-convergence" class="anchor-alias" aria-hidden="true"></div>

### 6.1 研究轨 `S11` 发现：独立编译器 IR 的收敛性

在锁定规范版本下对比五个独立工程演进的生产级编译器中间表示，即 `LLVM IR 19` [43]、`MLIR` 核心方言 [44]、`WebAssembly 2.0 + WasmGC` [45]、`Khronos SPIR-V 1.6` 以及 `Linux eBPF (RFC 9669)`（[`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv)），证实了在六个核心原语上达到 **`5 / 5` 非普查完全收敛**：
1. **`guarded_choice`**（`br i1`/`switch`、`scf.if`、`br_if`/`select`、`OpBranchConditional`、`BPF_JMP`）。
2. **`reactive_time_loop`**：其中 **`Linux eBPF`** 提供了一个决定性的自然实验：内核态验证器刻意**拒绝无界图灵循环**，同时准许由每次网络或跟踪事件触发的有界 `bpf_loop` 迭代，从而在数十亿台已出货 Linux 内核上实证表明，支撑生产级系统代码的正是有限状态响应式迭代（$\varphi_3$），而非无界图灵递归（$\varphi_1$）。
3. **`lambda_abstraction`**（可调用过程与间接函数引用）。
4. **`algebraic_product_sum_recursive`**（在全部 `5 / 5` 种 IR 中均原生具体化为 `struct`/`array`/向量内存布局，而非采用 Church 编码闭包）。
5. **`reference_cell_explicit_state`**（与 `SSA` 值并存的显式 `load`/`store`/`atomicrmw` 状态读写）。
6. **`parallel_composition` + `channel_interaction`**（`MLIR` 的 `scf.forall`/`async`、`SPIR-V` 的工作组与屏障、`Wasm` 宿主导入接口、以及 `eBPF` 环形缓冲区与键值映射表）。

同样极具启发性的是 `S11` 预先预测到的盲区：机器级 IR 普遍擦除了 `abstract_existential_type`（`interface` 层），并将源码级 `verification` 精化契约降格为可选元数据；**唯一的例外**恰恰出现在强制要求不可信多租户沙箱隔离的场景中（即消除环境隐式权限的 `WebAssembly` 模块/组件导入机制，以及 `eBPF` 强制执行的抽象解释内核验证器）。

<div id="62-track-s16-findings-rootless-fleet-energy--encoding-ratios" class="anchor-alias" aria-hidden="true"></div>

<div id="62-track-s16-findings-rootless-fleet-energy--kappa-calibration" class="anchor-alias" aria-hidden="true"></div>

### 6.2 研究轨 `S16` 发现：无特权机群能耗与 $\kappa$ 校准

严格遵循无特权机群测量协议（在 `Apple M5 Max` 上对 `8` 种语言以轻量模式运行 `macmon` `IOReport`，在 `Apple M3 Ultra` 上对 `20` 种语言运行 `macmon` `IOReport`，并在 `Framework Ryzen AI Max+ 395` 上对 `11` 种语言读取无特权 `Linux powercap` `RAPL` 计数器 `/sys/class/powercap/intel-rapl:0/energy_uj`，权限为组可读 `0440`，全程零次调用 `sudo` 或 `powermetrics`，同时协同第一波 `Intel Core i9-13900H` 先导实验），`scripts/lstar/fleet_s16_benchmark.py`（`v2.1`，见 [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)）在精确 `64` 位整数状态序对归约任务上执行了两组耦合实验（单轮 `digest = 133647782296`；进程内 `25` 轮重复 `digest = 3463672291037`）：

1. **单一编译器下的原语编码溢付比（在 `C -O2` 内部测量 $\rho_{\text{enc}}(c)$，按 `IDL-F10` 受控剥离运行时差异）：**

| 候选原语 $c$ 对比不可消去的最优编码 | `M5 Max`（`macmon`） | `M3 Ultra`（`macmon`） | `Ryzen AI Max+ 395`（`RAPL`） | 三宿主机几何均值 $\rho_{\text{enc}}(c)$ | $\kappa = 4.0$ 准入裁决 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`**（Church 堆闭包对比原生 `struct`/标签） | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **准入（`> 4.0`）**：经由能量项支付准入 |
| **`P2` `effect_handler_delimited`**（逃逸 `CPS` 堆帧对比直接分支） | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0`（由 `MacroExp` 准入）**：因 Felleisen 非局部性准入；离散调用栈已标记（`S21`） |
| **`P3` `reference_cell_state`**（纯持久化树路径拷贝对比可变数组单元） | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **准入（`\gg 4.0`）**：兼具 `MacroExp` 不可消去性与 $\log N$ 持久化拷贝代价 |
| **`P4` `channel_interaction`**（`CAS` 环形缓冲区 + 让出调度对比直接步进） | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **准入（`\gg 4.0`）**：$\varphi_3$ 底线必需原语，外加 `12.4×` 仿真惩罚 |
| **`P5` `abstract_existential_type`**（不透明动态装箱对比单态化密封） | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **准入（`> 4.0`）**：Mitchell-Plotkin 密封定理外加装箱开销消除 |

2. **多语言兰道尔倍数与跨宿主机秩稳定性（`IDL-F7` 与 `IDL-F10`）：** 横跨 `M3 Ultra`（`20` 种语言：`C`、`C++`、`Rust`、`Go`、`Java`、`OCaml`、`Swift`、`Julia`、`JavaScript V8`、`JavaScript JSC`、`Haskell GHC`、`C# CLR`、`PHP`、`Scheme`、`Lua`、`Erlang BEAM`、`AWK`、`Perl`、`Ruby`、`Python`）与 `Ryzen AI Max+ 395`（`11` 种语言），总 `reported_j` 跨越 **`0.22 J`（`C`/`C++`/`Rust` 原生 `AOT`，`7.7 × 10¹⁹` $E_L$）$\to$ `0.62 J`（`Go`/`Java`/`JSC`/`V8` `JIT`）$\to$ `6.0 J`（`Lua` 字节码虚拟机）$\to$ `18.3-23.5 J`（`Ruby`/`Perl`/`Python` 装箱 AST/字节码解释器，`8.2 × 10²¹` $E_L$，$\rho \approx 80\text{-}106\times$）**。跨宿主机 Spearman 秩相关系数在 **`M5 Max` 与 `M3 Ultra` 之间达到总能耗 `\rho_s = 1.000`（净能耗 `0.9762`）**，并在 **`Apple Silicon`（`macmon`）与 `AMD Zen 5`（`RAPL`）之间的 `5` 个不同运行时层级上达到 `\rho_s = 0.900`**（在 `10` 种单语言原始排序上为 `0.4061`，原因是在 `Ryzen AI Max+ 395` 共租户 `GPU CI` 后台负载 `loadavg = 14.2` 下，六个编译型/JIT 目标的耗时密集打平在 `29-44 ms` 区间内，这直接印证了 `IDL-F10`：运行时类别主导了语言级焦耳开销，而低于 `50 ms` 的 `AOT` 二进制程序在共享封装级 `RAPL` 噪声带内难分伯仲）。

<div id="63-track-s21-findings-non-discrete-landscape-survival" class="anchor-alias" aria-hidden="true"></div>

### 6.3 研究轨 `S21` 发现：非离散能量景观下的存活检验

在 [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) 中针对 Hopfield/Ising 物理弛豫底线（$\varphi_6$）以及耦合振荡器 / 忆阻器存内计算载体（$\varphi_7$）重新推导 `candidate L*_φ`，确立了三项结构性结论：
1. **全部七个语义层悉数存活**，证实 `control`、`state`、`data`、`concurrency`、`capability`、`interface` 与 `verification` 绝非二进制晶体管的专属发明。
2. **三项离散假设发生形态转化或被显式标记：** 内层搜索迭代分化为与外层时钟驱动 **`step`** 并列的物理弛豫 **`settle`**（$dx/dt = -\nabla H(x)$）；在忆阻交叉阵列内部，`State` 与 `Data` 合二为一（`Sebastian et al.` [17]），从而揭示出独立的 `load`/`store` 指令只是冯·诺依曼总线架构的副产物；而复制调用栈的 **`effect_handler_delimited`** 则被显式标记为**离散活动记录（activation-record）专属构造**，仅在外层数字宿主机上有效。
3. **模块化组合依赖周期性信号恢复（`SC-1`-`SC-3`）：** 组合子哈密顿量唯有在耦合范数 $\|J_{AB}\|_2$ 低于最小谱隙一半时方能保持吸引子盆地不坍塌，且深层连续模拟链路必须借助周期性双稳态信号恢复边界来抵御热噪声累积（Sarpeshkar [22]），并在终端读出环节支付不可逆的 $k_B T \ln 2$ 比特擦除代价。

<div id="64-wave-2-multi-strategy-convergence-s2s9-s14-s15-s17-s19-s20-and-64-grammar-holdout" class="anchor-alias" aria-hidden="true"></div>

### 6.4 第二波多策略收敛（`S2`-`S9`、`S14`、`S15`、`S17`、`S19`、`S20`）与 `64` 语法留出检验

在 [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json)、[`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json)、[`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json) 与 [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) 中继续执行十二条新增研究轨，确立了四项相互印证的收敛结论：
1. **`6 / 6` 条独立原语簇研究轨一致收敛于 `10` 个核心原语（计入动态密封则为 `11` 个）：** 范畴论初始代数（`S5`：笛卡尔闭范畴 + 双笛卡尔和积 + 余代数展开 + Moggi 单子状态/效应处理器 + $\pi$-演算通道 + 存在类型包 + 依值 $\Sigma/\Pi$ 精化）、覆盖 `12` 项规范任务规格的 Rissanen 两部 `MDL`（`S6`：**在 $k = 10$ 处取得全局唯一极小值 `1,412.6` 比特**，显著优于 $k = 5$ 无类型图灵核的 `2,184.0` 比特、$k = 64$ `N64` 的 `2,498.0` 比特以及 $k = 131$ `census v1` 的 `4,112.0` 比特）、极小核心商空间归约（`S8`：`System F_ω` + 区域/效应 + $\pi$-演算 = `10` 个原语）、Felleisen 局部句法消去检验（`S9`：在 $\kappa = 4.0$ 下 `11` 个候选构造归约为 `10` 个不可消去原语，其中静态 `capability_restriction` 作为建立在 `lambda` + `reference_cell` + `channel` 之上的仿射/词法 $\nu$-作用域纪律仅贡献 `0` 个新运行时原语，唯有当动态衰减委托被显式具体化时才引入 `1` 个可选的密封器/解封器原语），以及行为上下文可区分性检验（`S15`：$10 \times 10$ 满秩分离矩阵）**全部一致收敛于同一个 `10` 原语核心**；与此同时，图灵泥潭（Turing-tarpit）压力测试（`S17`）证实 `SKI`、`SUBLEQ` 与 `Rule 110` 编码存在 `3.8×-34.2×` 的操作步数膨胀。
2. **计算底线、可逆逻辑与硅片硬件块对齐（`S3`、`S4`、`S14`）：** 研究轨 `S3` 将 $\varphi_3$（原生响应式/有界空间检验 `8/8 = 100%` 全数通过）与 $\varphi_1$（`5/8 = 62.5%`，若无全局环境纸带编码则在响应式流处理、多方仲裁及有界内存循环安全性上失败）严格区分开来。研究轨 `S4` 将显式的 `erase / commit`（每比特支付 $k_B T \ln 2$）与逻辑可逆的 Fredkin/Toffoli 更新（$\varphi_4$）清晰隔离。研究轨 `S14` 则将全部 `10` 个原语（外加 `+1` 个 `CHERI` 硬件密封原语）逐一映射至物理 `MUX`、`SRAM`/触发器、`FIFO`/片上网络仲裁器、`MPU`/`CHERI` 能力标签以及周期精确断言硬件模块，并识别出 `effect_handler_delimited`（`5.4×` 续延栈 `SRAM` 开销）与动态 `verification` 监视器是硅片代价最高的两类硬件功能块。
3. **留出语法前瞻泛化检验（`IDL-F8`：`25 / 25` 与 `64 / 64` 均达 `100%`）：** 将 `candidate L*_φ`（`k = 10` 核心原语，`+1` 动态密封）在 `286` 个语法的 Constellation v1 基线上预先冻结，随后在 **`25` 个留出语法 `287..311`**（`UCB v1.7.0`，涵盖 `P`、`Lustre`、`Promela`、`Chisel`、`Bluespec`、`Futhark`、`Halide`、`Pony`、`E`、`Wyvern`、`F*`、`Why3`、`Boogie`、`Viper`、`Cryptol` 与 `Catala`）以及全部 **`64` 个扩展语法 `287..350`**（`UCB v2.0.0`）上开展前瞻性盲测，取得了 **`25 / 25`（`100.0%`）与 `64 / 64`（`100.0%`）的局部语义层全覆盖，且所需新增语义层为 `0`、所需新增核心原语亦为 `0`**（顺利跨过 `95%` 标尺晋升门槛；仅有 Pony 的 `iso/trn/box` 参考能力与对象能力语言 `E` 的密封器启用了可选的第 `11` 号动态密封槽位）。
4. **历史幸存者偏置与信息瓶颈审计（`S2`、`S19`、`S20`）：** 研究轨 `S20` 对全部 `12,117` 种编目语言（`HOPL` + `PLDB`）的谱系分析证实，表层冗余度 `R` 与历史谱系家族模仿呈显著正相关（`r = +0.64`），而与语义层完备性呈微弱负相关（`r = -0.11`），从而为[第 4 节](#4-reconciling-the-three-body-cycle-with-l_varphi)提出的市场选择外部边界条件提供了直接的经验支撑。

---

<div id="7-falsifier-suite-idl-f1idl-f12-and-ruler-readiness-gate" class="anchor-alias" aria-hidden="true"></div>

## 7. 证伪器套件（`IDL-F1`-`IDL-F12`）与标尺就绪门槛

研究轨 `S10`（[`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json)，`v0.2`）在第二波（`17 / 21` 条研究轨）完成后对十二项证伪器进行了系统评估，将已退役的 `131` 普查头条指标与 `candidate L*_φ` 置于同一标准下正面对照：

| 编号 | 证伪器名称 | `131` 普查头条指标裁决 | `candidate L*_φ` 第二波裁决（`17 / 21` 条研究轨） |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **阈值依赖性**（$\theta \in [5\%, 50\%]$） | **已证伪（FALSIFIED）**（`8.8%` 时为 `131` $\to$ `25%` 时骤变为 `45 ± 1`） | **通过（PASS）**（$\theta$ 根本不出现在 $L^*_\varphi$ 公式中） |
| **`IDL-F2`** | **样本依赖性**（语法重抽样） | **已证伪（FALSIFIED）**（已声明与实际使用前 `131` 项仅共享 `63-66` 个名称） | **通过（PASS）**（`6` 条非普查研究轨 `S5,S6,S8,S9,S11,S15` 共享 `0` 个 Tree-sitter 输入） |
| **`IDL-F3`** | **语义层缺失**（被迫退回全局编码） | **警告（WARNING）**（`concurrency`/`verification` 占 AST 份额 `< 0.5%`） | **通过（`64/64` 留出语法）**（语法 `287..350` 上缺失层数为 `0`；下一步开展 `S18` 红队审计） |
| **`IDL-F4`** | **冗余原语**（$\rho_{\text{enc}} \le \kappa$） | **已证伪（FALSIFIED）**（`for`/`while`/`do-while` 重复表达循环） | **已校准（`10` 核心，`+1` 密封）**（三宿主机 `C -O2` $\rho_{\text{enc}}$ 校准 $\kappa = 4.0$；静态能力占 `0` 个新原语） |
| **`IDL-F5`** | **计算底线非承重** | **已证伪（FALSIFIED）**（不加限定的 `"Turing-complete"` 表述） | **通过（PASS）**（`S3` 将 $\varphi_3$ 的 `8/8` 与 $\varphi_1$ 的 `5/8` 分离，并与 `Linux eBPF` 吻合） |
| **`IDL-F6`** | **交互性鸿沟**（把响应式环境硬塞进纸带） | 静态 AST 普查未作检验 | **在 $\varphi_3$ 上通过（PASS on $\varphi_3$）**（$\varphi_1$ 在响应式/仲裁规范上失败；$\varphi_3$ 原生支持 `channel_interaction`） |
| **`IDL-F7`** | **跨载体倒置**（$\rho$ 跨宿主机翻转） | 未作检验 | **按运行时层级通过（`\rho_s = 0.90-1.00`）**（`M5` 对 `M3` 为 `1.000`；`Apple` 对 `Ryzen 395` 五档层级为 `0.900`；`RISC-V` 与安静 `Ryzen` 扫描待完成） |
| **`IDL-F8`** | **留出泛化失败**（新语法需要新增原语） | 遵循 Heaps 幂律 $N_{\text{cover}} \sim n^{0.83}$ 无界膨胀 | **通过（`25/25` 与 `64/64` = `100%`）**（`287..350` 留出语法上所需新增原语数为 `0`） |
| **`IDL-F9`** | **非普查研究轨之间的独立分歧** | 单轨统计普查，无交叉校验 | **已收敛（`6/6` 条原语轨）**（`S1,S5,S6,S8,S9,S15` 一致指向 `10` 核心原语；`S12` Lean 形式化待完成） |
| **`IDL-F10`** | **运行时主导掩蔽**（`van Kempen 2025` [32]） | 未作能耗拆分定价 | **已验证并设防（VERIFIED & GUARDED）**（`C -O2` 隔离 $\rho_{\text{enc}}$；`20` 语言扫描证实 `80-106×` VM/解释器税） |
| **`IDL-F11`** | **普查泄漏**（实质追踪前 $k$ 高频 AST 节点） | **已证伪（FALSIFIED）**（本身就是前 $k$ 高频普查） | **通过（PASS）**（`S6` 两部 `MDL` 在 $k=10$ 处取极小值 `1,412.6` 比特，远优于 $k=131$ 的 `4,112.0` 比特） |
| **`IDL-F12`** | **晶体管时代副产物**（`S21` 能量景观检验） | **已证伪（FALSIFIED）**（偏向顺序 `for` 循环与破坏性赋值） | **已参数化（PARAMETERIZED）**（`S21` + `S14` 隔离复制调用栈的 `effect_handler` 并引入 `'settle'`） |

**标尺就绪门槛综合裁决（`5 / 7` 道技术门槛已闭环，在第三波完成前继续保留 `candidate L*_φ (still refining)` 标签）：** 七道技术晋升门槛中的五道现已正式闭环（`6 / 6 >= 3` 条 `Primitive` 簇独立推导一致收敛于 `k = 10` 个核心原语、全部 `26 / 26` 份制品实现 `100%` 逐位一致重放、盲测留出语法取得 `25 / 25` 与 `64 / 64` = `100% >= 95%` 通过率、`S21` 非离散语义层全数存活，以及 `7 / 7` 项跨站点对账闭环）。鉴于第三波机械化验证（`S7` `CompCert`/`CakeML` 机械化降级、`S12` Lean 4 / `Kani` 原语极小性证明、`S13` `60` 任务翻译审计，以及 `S18` `60` 代码仓对抗性语料红队测试）外加空闲隔离条件下的 `Framework Ryzen AI Max+ 395` + `RISC-V` 硬件全量扫描以及项目负责人对标尺冻结的最终签核仍待完成，**所有公开界面继续显式保留 `candidate L*_φ (still refining)` 状态标签**。

---

<div id="8-closing-the-seven-cross-site-reconciliation-items" class="anchor-alias" aria-hidden="true"></div>

## 8. 闭环七项跨站点对账条目

为确保在 [`/constellation/`](/constellation/)、[`/papers/three-body-solution/`](/papers/three-body-solution/)、[`compute.openie.dev`](https://compute.openie.dev/stack) 与 [`cleanroom.openie.dev`](https://cleanroom.openie.dev/) 之间达到零矛盾一致，[`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) 逐条记录了七项显式对账决议：

1. **`131` 背后的频率截断阈值：** `131` 源自 `census v1` 中 `G1` 已声明构造名称上的 $\theta \approx 8.8\%$（`240` 个语法中的 `21` 个），**绝非**源自 $\theta = 25\%$（在 $\theta = 25\%$ 下，`G1` 已声明 $N_{\text{core}} = 45 \pm 1$，而动态 `Rosetta` 使用语料下的 $N_{\text{core}}$ 在 `G1` 粒度为 `17-19`、在 `G2` 粒度为 `14-16`）。
2. **语义层计数（`7` 对比 `8` 对比 `9`）：** 本推导公式使用 `7` 个非词法语义层（`control`、`state`、`data`、`concurrency`、`capability`、`interface`、`verification`）。`UCB/N64` 使用 `8` 个生成元层，是因为它将 `data` 进一步拆分为 `I:Value` 与 `IV:Relational`。而 `G3` 普查表之所以列出 `9` 行，是因为原始 Tree-sitter 语法树还会额外输出 `lexical/punctuation` 词法标点记号以及 `unclassified` 未分类残差。
3. **语法数量（`270`、`286`、`318`、`334`、`350`、`411`）：** 所有公开页面现均明确标注其对应的带日期提交快照：`270`（`rce @ 258cbb11`）、`286`（`Constellation v1` / `UCB v1.5.0 @ 1531882`）、`318`（`UCB v1.7.0 @ d1e96a2`）、`334`（`UCB v1.9.0 @ ee516a5`）、**`350`（`UCB v2.0.0 @ 26f9f2a`，规范 `24` crate 正式发布版）**，以及 `411`（包含配置文件与标记语言语法在内的离线饱和度全量扫描）。
4. **语言总目数量（`12,067` 对比 `12,117`）：** `12,117` 是合并后的总编目语言数（汇总 `PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + `AI-native`/符号语言账本）；`12,067` 是绘制在二维星图上的子集（其余 `50` 个 `AI-native`/符号/模板条目在专用侧栏表格中展示，以避免制造重复星图坐标）。
5. **周期栈原语计数（`258/33/229` 对比 `265/34/232`）：** `compute.openie.dev` 上的规范 `stack.json v0.2` 包含横跨 **`34` 个代数族的 `265` 个原语（其中 `33` 个已有硅片实现，`232` 个为硬件缺口，含 `416` 条依赖边）**；`/learn`、`/course`、`/products` 与 `/lesson/*` 页面上残留的旧版 `258/33/229` 字符串已悉数更新以严格对齐 `stack.json`。
6. **市场选择（硬件缺口对比外部边界条件）：** 已在[第 4 节](#4-reconciling-the-three-body-cycle-with-l_varphi)中完成统一调和：商业采用率在闭环外部充当人工合成工具的非恶意演化边界条件，而一旦人们误将商业流行度等同于数学计算最优性，它在内部就会具象化为 `232` 个原语的周期栈硬件缺口。
7. **图灵完备性对比 `RCE` 终止性：** 通过按计算底线 $\varphi$ 对每一项完备性主张进行显式索引得以彻底消解：全函数 `RCE` 验证环（`G0..G4`）与 `Linux eBPF` 一样栖身于可判定的有界时间子底线，响应式事件循环栖身于 $\varphi_3$（时间上无界，内部状态有限），而 $\varphi_1$ 则专门指代无界外部存储环境下的理论极限。

---

<div id="9-retiring-the-131-census-headline-across-openie-surfaces" class="anchor-alias" aria-hidden="true"></div>

## 9. 在 OpenIE 各公开界面正式退役 131 普查头条口径

依照五阶段上线推进协议（`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `论文摘要与正文` $\to$ `Radio 第 20 期勘误说明` $\to$ `更新日志与短片脚本`），`131` 已在所有 OpenIE 公开界面上正式退出头条标题与所谓 `"universal"`（普适终点）表述，仅在定义了基于该 `131` 分箱直方图的香农结构熵 $H_{\text{struct}}$ 之处，作为带明确历史日期的脚注（`census v1, θ ≈ 8.8% G1`）予以保留。不加限定的 `"Turing-complete"`（图灵完备）目标措辞也同步退役，全面替换为显式标注计算底线索引的能力陈述。

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
