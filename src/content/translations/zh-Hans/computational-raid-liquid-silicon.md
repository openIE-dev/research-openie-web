---
title: "面向液态硅基的计算 RAID：异构自有硬件上的能力沙箱条带化、递进法定人数、编码线性代数与热力学方案选择"
deck: "摒弃静态五副本复制与峰值每秒万亿次运算（TOPS）采购迷信，构建面向自有异构计算机群的计算型独立磁盘冗余阵列（Computational RAID）代数与热力学体系：融汇能力隔离沙箱、横跨 Apple 64 位 Arm（ARM64）、超威半导体（AMD）Zen 5 与 Intel x86_64 的三厂商实机逐比特精确执行、递进拜占庭法定人数、Reed-Solomon 与 Lagrange 编码矩阵乘法、提交后秘密种子 Freivalds 校验，以及线性规划截止期条带化。"
source: computational-raid-liquid-silicon
lang: zh-Hans
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。液态研究主线姊妹论文：[液态语言（研究 #36）](/papers/liquid-language/) · [感觉通道架构（研究 #37）](/papers/sensory-channel-collapse-bci-intent/) · [从虚拟硅到液态硅](/papers/liquid-silicon/)。可复现收据：[/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)。*

<ul id="terms" class="sr-only" aria-label="已定义的缩略语与缩写">
  <li>ABI: 应用程序二进制接口（Application Binary Interface）</li>
  <li>ABFT: 基于算法的容错（Algorithm-Based Fault Tolerance）</li>
  <li>AI: 人工智能（Artificial Intelligence）</li>
  <li>ALU: 算术逻辑单元（Arithmetic Logic Unit）</li>
  <li>AMD: 超威半导体公司（Advanced Micro Devices）</li>
  <li>AMU: Apple 活动监测单元能耗计数器（Activity Monitor Unit）</li>
  <li>ANE: Apple 神经网络引擎（Apple Neural Engine）</li>
  <li>API: 应用程序编程接口（Application Programming Interface）</li>
  <li>APU: 加速处理器（Accelerated Processing Unit）</li>
  <li>ARM64: 64 位 Arm 指令集架构</li>
  <li>ASIC: 专用集成电路（Application-Specific Integrated Circuit）</li>
  <li>ASPLOS: 编程语言与操作系统架构支持国际会议</li>
  <li>AST: 抽象语法树（Abstract Syntax Tree）</li>
  <li>AVX: 高级向量扩展（Advanced Vector Extensions）</li>
  <li>AVX2: 高级向量扩展第 2 代（Advanced Vector Extensions 2）</li>
  <li>BCI: 脑机接口（Brain-Computer Interface）</li>
  <li>BF16: 16 位脑浮点表示（Brain Floating Point 16-bit）</li>
  <li>BFT: 拜占庭容错（Byzantine Fault Tolerance）</li>
  <li>BLAKE3: 256 位密码学树形哈希函数</li>
  <li>BOINC: 伯克利开放式网络计算基础设施（Berkeley Open Infrastructure for Network Computing）</li>
  <li>BOS: 序列起始词元（Beginning-of-Sequence token）</li>
  <li>BPE: 字节对编码（Byte Pair Encoding）</li>
  <li>CALM: 一致性即逻辑单调性定理（Consistency As Logical Monotonicity）</li>
  <li>CAP: 能力描述符（Capability descriptor）</li>
  <li>CapDL: seL4 能力分发语言（Capability Distribution Language）</li>
  <li>CAS: 内容寻址存储（Content-Addressed Storage）</li>
  <li>CC: 高速缓存一致性（Cache-Coherent）</li>
  <li>ccNUMA: 高速缓存一致性非一致内存访问（Cache-Coherent Non-Uniform Memory Access）</li>
  <li>CEGIS: 反例引导归纳综合（Counterexample-Guided Inductive Synthesis）</li>
  <li>CENTAUR: IEEE A-SSCC 2025 报道的超高能效混合精度存内计算加速器</li>
  <li>CIM: 存内计算（Compute-In-Memory）</li>
  <li>CLI: 命令行界面（Command-Line Interface）</li>
  <li>CMOS: 互补金属氧化物半导体（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CODATA: 国际科学理事会数据委员会</li>
  <li>CPU: 中央处理器（Central Processing Unit）</li>
  <li>CRAID: 计算 RAID 证伪器系列前缀</li>
  <li>CSPRNG: 密码学安全伪随机数发生器</li>
  <li>CXL: 计算快速链路（Compute Express Link）</li>
  <li>DAC: 设计自动化会议（Design Automation Conference）</li>
  <li>DC: 直流电（Direct Current）</li>
  <li>DISC: 国际分布式计算研讨会</li>
  <li>DMA: 直接内存访问（Direct Memory Access）</li>
  <li>DRAM: 动态随机存取存储器（Dynamic Random-Access Memory）</li>
  <li>DSA: DeepSeek 稀疏注意力（DeepSeek Sparse Attention）</li>
  <li>DSM: 分布式共享内存（Distributed Shared Memory）</li>
  <li>ECC: 纠错码内存（Error-Correcting Code memory）</li>
  <li>EPFL: 洛桑联邦理工学院（École Polytechnique Fédérale de Lausanne）</li>
  <li>ETH: 苏黎世联邦理工学院（Eidgenössische Technische Hochschule Zürich）</li>
  <li>FHE: 全同态加密（Fully Homomorphic Encryption）</li>
  <li>FLOPS: 每秒浮点运算次数（Floating-Point Operations Per Second）</li>
  <li>FMA: 融合乘加运算（Fused Multiply-Add）</li>
  <li>FP16: 16 位 IEEE-754 浮点数</li>
  <li>FP32: 32 位 IEEE-754 浮点数</li>
  <li>FPGA: 现场可编程门阵列（Field-Programmable Gate Array）</li>
  <li>FTO: 自由实施专利与现有技术边界（Freedom-to-Operate）</li>
  <li>FUSE: 用户空间文件系统（Filesystem in Userspace）</li>
  <li>GB: 吉字节（Gigabyte）</li>
  <li>GDSII: Graphic Data System II 晶圆光掩模格式</li>
  <li>GEMM: 通用矩阵乘法（General Matrix Multiplication）</li>
  <li>GF: 伽罗瓦域（有限素域，Galois Field）</li>
  <li>GGUF: GPT 生成式统一格式量化模型容器</li>
  <li>GPU: 图形处理器（Graphics Processing Unit）</li>
  <li>HBM: 高带宽存储器（High Bandwidth Memory）</li>
  <li>HBM2: 第 2 代高带宽存储器</li>
  <li>HBM2e: 增强型第 2 代高带宽存储器</li>
  <li>HC1: Taalas 掩模 ROM 硬连线 Llama 推理处理器</li>
  <li>HPC: 高性能计算（High-Performance Computing）</li>
  <li>HTML: 超文本标记语言（HyperText Markup Language）</li>
  <li>HTP: 高通 Hexagon 张量处理器（Hexagon Tensor Processor）</li>
  <li>HTTP: 超文本传输协议（Hypertext Transfer Protocol）</li>
  <li>HVX: 高通 Hexagon 向量扩展（Hexagon Vector Extensions）</li>
  <li>IEEE: 电气与电子工程师协会</li>
  <li>INA238: 德州仪器精密数字功率监视器</li>
  <li>IO: 输入/输出（Input/Output）</li>
  <li>IOKit: macOS 内核设备驱动框架</li>
  <li>IP: 网际协议（Internet Protocol）</li>
  <li>IPC: 进程间通信（Inter-Process Communication）</li>
  <li>ISA: 指令集架构（Instruction Set Architecture）</li>
  <li>JSON: JavaScript 对象表示法（JavaScript Object Notation）</li>
  <li>KB: 千字节（Kilobyte）</li>
  <li>KLU: Clark Kent LU 稀疏直接电路求解器</li>
  <li>KV: 键值注意力缓存（Key-Value attention cache）</li>
  <li>LAN: 局域网（Local-Area Network）</li>
  <li>LCC: 拉格朗日编码计算（Lagrange Coded Computing）</li>
  <li>LIQB1: 液态语言 64 字节二进制线格式第 1 版</li>
  <li>LLM: 大语言模型（Large Language Model）</li>
  <li>LP: 线性规划（Linear Programming）</li>
  <li>LRAT: 线性消解非对称重言式证明格式</li>
  <li>LUT: 查找表（Lookup Table）</li>
  <li>LUT4: 四输入查找表</li>
  <li>M3U: Apple M3 Ultra 处理器</li>
  <li>MAC: 乘累加运算（Multiply-Accumulate）</li>
  <li>MB: 兆字节（Megabyte）</li>
  <li>MCP: 模型上下文协议（Model Context Protocol）</li>
  <li>MDS: 最大距离可分代数码（Maximum Distance Separable）</li>
  <li>MEEK: DAC 2025 报道的异构核级执行检查器</li>
  <li>MICRO: IEEE/ACM 国际微架构研讨会</li>
  <li>MLX: Apple Silicon 数组与机器学习框架</li>
  <li>MMIO: 内存映射输入/输出（Memory-Mapped Input/Output）</li>
  <li>MOESI: 修改-独占拥有-独占-共享-无效高速缓存一致性协议</li>
  <li>MOSFET: 金属氧化物半导体场效应晶体管</li>
  <li>MOSIX: 面向 UNIX 的多计算机操作系统</li>
  <li>MT: 多线程（Multi-Thread）</li>
  <li>NEON: Arm 高级 SIMD 架构扩展</li>
  <li>NPU: 神经网络处理器（Neural Processing Unit）</li>
  <li>NUMA: 非一致内存访问（Non-Uniform Memory Access）</li>
  <li>NVIDIA: 英伟达加速计算芯片厂商</li>
  <li>OOM: 内存耗尽中止状态（Out-of-Memory）</li>
  <li>OS: 操作系统（Operating System）</li>
  <li>OSDI: USENIX 操作系统设计与实现研讨会</li>
  <li>OSS: 开源软件（Open-Source Software）</li>
  <li>PASS: 预注册证伪器校验通过</li>
  <li>PD: seL4 保护域（Protection Domain）</li>
  <li>PID: 进程标识符（Process Identifier）</li>
  <li>PMIC: 电源管理集成电路（Power Management Integrated Circuit）</li>
  <li>POSIX: 可移植操作系统接口（Portable Operating System Interface）</li>
  <li>QCM6490: 高通 Dragonwing 工业级片上系统</li>
  <li>QF: 无量词逻辑（Quantifier-Free）</li>
  <li>QNN: 高通神经网络软件开发工具包（Qualcomm Neural Network SDK）</li>
  <li>QUIC: 基于 UDP 的多路复用加密传输协议</li>
  <li>RAID: 独立磁盘冗余阵列（此处广义化为计算型 Computational RAID）</li>
  <li>RAIS: 独立服务器冗余阵列（存储/服务器故障切换架构）</li>
  <li>RAM: 随机存取存储器（Random-Access Memory）</li>
  <li>RAPL: 运行平均功率限制硬件能耗计数器</li>
  <li>RDMA: 远程直接内存访问（Remote Direct Memory Access）</li>
  <li>RISC: 精简指令集计算机（Reduced Instruction Set Computer）</li>
  <li>RMS: 均方根（Root Mean Square）</li>
  <li>ROM: 只读存储器（Read-Only Memory）</li>
  <li>RPC: 远程过程调用（Remote Procedure Call）</li>
  <li>RRNS: 冗余余数系统（Redundant Residue Number System）</li>
  <li>RUP: 反向单位传播（Reverse Unit Propagation）</li>
  <li>RV32G: 32 位 RISC-V 通用指令集</li>
  <li>SAT: 布尔可满足性（Boolean Satisfiability）</li>
  <li>SC26: 2026 国际高性能计算、网络、存储与分析大会</li>
  <li>SDC: 静默数据损坏（Silent Data Corruption）</li>
  <li>SGI: 硅图公司（Silicon Graphics, Inc.）</li>
  <li>SHA: 安全哈希算法（Secure Hash Algorithm）</li>
  <li>SHM: 共享内存（Shared Memory）</li>
  <li>SIGBUS: POSIX 总线错误保护故障信号</li>
  <li>SIGSEGV: POSIX 段违例保护故障信号</li>
  <li>SIMD: 单指令多数据（Single Instruction Multiple Data）</li>
  <li>SLA: 服务等级协议（Service-Level Agreement）</li>
  <li>SLS: 单级存储（Single-Level Store）</li>
  <li>SNN: 脉冲神经网络（Spiking Neural Network）</li>
  <li>SNR: 信噪比（Signal-to-Noise Ratio）</li>
  <li>SPEF: 标准寄生参数交换格式（Standard Parasitic Exchange Format）</li>
  <li>SPICE: 集成电路重点仿真程序（Simulation Program with Integrated Circuit Emphasis）</li>
  <li>SRAM: 静态随机存取存储器（Static Random-Access Memory）</li>
  <li>SSCC: IEEE 亚洲固态电路会议（A-SSCC）</li>
  <li>SSH: 安全外壳协议（Secure Shell protocol）</li>
  <li>SSI: 单一系统映像（Single System Image）</li>
  <li>SWIM: 可扩展弱一致传染式进程组成员协议</li>
  <li>TB: 太字节（Terabyte）</li>
  <li>TB4: Thunderbolt 4 互连</li>
  <li>TB5: Thunderbolt 5（80/120 Gbps）互连</li>
  <li>TCP: 传输控制协议（Transmission Control Protocol）</li>
  <li>TDP: 热设计功耗（Thermal Design Power）</li>
  <li>TFLOPS: 每秒万亿次浮点运算（Tera Floating-Point Operations Per Second）</li>
  <li>TI: 德州仪器（Texas Instruments）</li>
  <li>TOPS: 每秒万亿次运算（Tera-Operations Per Second）</li>
  <li>UC: 加利福尼亚大学（University of California）</li>
  <li>UCB: 通用编码基底（Universal Coding Basis）</li>
  <li>UIUC: 伊利诺伊大学厄巴纳-香槟分校（University of Illinois Urbana-Champaign）</li>
  <li>ULP: 末位单元精度（Unit in the Last Place）</li>
  <li>UMA: 统一内存架构（Unified Memory Architecture）</li>
  <li>UN: 联合国（United Nations）</li>
  <li>UNIX: 贝尔实验室多用户操作系统谱系</li>
  <li>USB: 通用串行总线（Universal Serial Bus）</li>
  <li>USB4: 第 4 代通用串行总线</li>
  <li>UTC: 协调世界时（Coordinated Universal Time）</li>
  <li>VFS: 虚拟文件系统（Virtual Filesystem）</li>
  <li>VM: 虚拟机（Virtual Machine）</li>
  <li>WAI: 世界-智能体接口（World-Agent Interface）</li>
  <li>WAI2: 世界-智能体接口第 2 版</li>
  <li>WAIOS: 硬件无关操作基底（Hardware-Invariant Operating Substrate）</li>
  <li>WAN: 广域网（Wide-Area Network）</li>
  <li>WASI: WebAssembly 系统接口（WebAssembly System Interface）</li>
  <li>WASM: WebAssembly 二进制指令格式</li>
  <li>WGSL: WebGPU 着色语言（WebGPU Shading Language）</li>
  <li>WLIQKV01: 存算分离整数 KV 缓存线帧魔数</li>
  <li>WPP: 世界人口展望（World Population Prospects）</li>
  <li>XNU: macOS 混合内核</li>
  <li>ZC1: 零拷贝第 1 版盘区格式（Zero-Copy version-1 extent format）</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  存档打印版：<a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML 转 PDF</a> · <a href="/pdfs/latex/computational-raid-liquid-silicon.pdf">LaTeX 排版 PDF</a>（<a href="/pdfs/latex/computational-raid-liquid-silicon.tex">.tex</a>） · <a href="/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66">引导式实验 #25</a> · <a href="/replication/#ucb-v2-3-sensory-bci-computational-raid-h66">复现套件 #27</a> · 可执行 <code>UCB v2.3.0 (@ 3514d91)</code> <code>#![no_std]</code> crate 收据：<a href="/data/computational-raid-conformance.json">/data/computational-raid-conformance.json</a>（<code>6,203 B</code>，<code>SHA-256 766253fe...</code>，<code>BLAKE3 b8664825...</code>） · 确定性与实机跨厂商收据（<code>9 / 9</code> 个文件，经 <code>--verify-replay</code> 完成 SHA-256 校验）：<a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a>（<code>sha256: 5f6b929907099915...</code>） · 实机三厂商摘要：<a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **核心准则：算力可及性本身就是产品，人为护城河不是。** 在 2026 年年中全球约 **`83.01 亿`** 人口（`UN WPP 2024`）中，数十亿台性能强大的笔记本电脑、台式机、工作站与边缘模组要么长期闲置，要么被锁死在单一厂商的软件孤岛之内，与此同时集中式数据中心却在硬件供应链瓶颈与每台服务器 `2.5 kW` 的高度专用化壁垒后配给前沿推理算力。Open Interface Engineering 构建**计算 RAID（Computational RAID）**，旨在让自有金属硬件无条件地归属于其所有者，将默认拒绝的能力沙箱（`seL4` 保护域与 `WASI` 胶囊）确立为唯一的调度基本单元而非宿主机 root 权限，并使跨越竞争芯片厂商的容错执行在适用代数校验或奇偶编码时仅消耗单次运行能量的 **`1.006×` 至 `1.503×`**，而非暴力拜占庭复制的 **`5.000×`**。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

将异构计算机聚合为可靠、高吞吐的计算池，在历史上曾反复折戟于两个相反的极端：透明单一系统映像（`SSI`）内核在细粒度缺页中断或脉动阵列激活值跨越比封装内连线慢 `250×` 至 `14,124×` 的局域网互连时彻底崩溃；而朴素拜占庭容错（`BFT`）不仅将计算能耗乘以 `2f + 1`（在 $f = 2$ 时高达 `5.0×`），更在跨厂商浮点 `1-4 ULP` 舍入漂移面前完全失效。反过来，密码学外包方案（`FHE` 与 `zkML`）又会将证明者能耗推高 **$10^3\times$ 至 $10^5\times$**，使日常隐私计算变得高不可攀。

本研究形式化并实证检验了**面向液态硅基的计算 RAID（Computational RAID for Liquid Silicon）**：一套以能力沙箱为边界的计算工程体系，将经典存储阵列冗余概念（`RAID 0`、`RAID 1`、`RAID 5`、`RAID 6`、后台清扫 `Scrub` 以及热备切换 `Hot Spare`）精确映射至整数环上的确定性计算态射（$H_{\text{proc}} = 0$）。我们以横跨三种物理硅架构的**实机多厂商硬件执行（`Phase 1`）**全面取代早期的合成 `TDP × utilization` 估算（`Phase 0` 遥测升级）与静态桩字符串（`"mill-core-step-canonical"`），这三类芯片分别为 **`Apple M3 Ultra`**（`arm64` macOS，通过 `macmon pipe` 采集无特权 `IOReport`）、**`AMD Ryzen AI Max+ 395`**（`x86_64` Linux，`RAPL` `energy_uj` + `amdgpu` hwmon）以及 **`Intel Core i9-13900H`**（`x86_64` Linux，`RAPL` `energy_uj`）。受测的全部五组工作负载（`W1` 规范 `(3,4,5)` 蝶形与持续 `8` 三元组毕达哥拉斯 Givens 蝶形算子、`W2` `512×512` `int8`/三值 `GEMM`、`W3` `4096` 规模分块 `GEMM` 以及 `W4` `64` 词元自回归解码）在三家芯片厂商上均输出 **100% 逐比特一致的 `SHA-256` 与 `BLAKE3` 摘要**，同时能效优胜者随工作负载形态发生高达 **`4.4×` 至 `6.0×`** 的反转。在每项假说各 **`10,000` 次确定性故障注入试验（`H0` 至 `H4` 外加阴性对照）**中：递进式 `Compare-3 -> 3-of-5` 法定人数（`H0`）相比 `Always-5` 削减 **`39.90%` 同构能耗 / `72.89%` 焦耳排序异构能耗**（`0 / 10,000` 漏检故障）；Reed-Solomon `MDS` 编码 `GEMM`（`H1`）仅耗费 `5` 副本镜像能量的 **`0.301×`（$K=8, N=12$）与 `0.400×`（$K=4, N=8$）**（`0 / 10,000` 拜占庭篡改或擦除漏检）；提交后秘密种子 Freivalds 校验（`H2`）以单次运行 **`1.0057×`**（$n = 4096$）的能量捕获全部 **`10,000 / 10,000`（`100%`）**个可完全欺骗固定向量 Huang-Abraham `ABFT`（`100%` 误放行）的零空间伪造矩阵；能力定容 `LP` 条带化（`H3`）定量解释了宽松容量下 `mac-ssi` 从 `40 -> 22 tok/s` 的 `3` 节点减速现象，并在紧截止期下比均分切分节省 **`45.02%` 能量（完工时间加快 `2.53×`）**；单芯片 `1.5×` 算力冲击（`H4`）严格服从 $1 + 0.5/N$ 池化上界（在 $N = 5$ 时仅为 **`+10.00%`**，对比单芯片 `+50.0%`，且保持 `100%` 摘要不变性）；而 `7` 步有序策略编译器则将全部 **`10,000 / 10,000`** 个含分支解析器/提交内核严格路由至 `parity_eligible = false`。

| 证据标签 | 认知与遥测范围（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`） |
| :--- | :--- |
| **实机实测（Live Fleet）** | 附带密码学摘要（`SHA-256` + `BLAKE3`）的可复现 Open Interface Engineering 硬件实机运行。本研究中的硬件能耗遥测严格归属 `reported_j`（`Apple M3 Ultra` 上通过 `macmon pipe` 读取 `macOS` 无特权 `IOReport`；`AMD Zen 5` 与 `Intel Core i9-13900H` 上读取 `Linux` `powercap` `intel-rapl:0/energy_uj` 与 `amdgpu` hwmon），绝不与外部直流分流电阻 `measured_j`（如 `Jetson Thor` 上的 `TI INA238`）、`SPICE` 模型估值 `est_j` 或 `unmetered` 纯软件重放混加或混同。 |
| **文献报告（Literature / Reported）** | 外部作者在其自有测试平台上报告的同行评审系统、容错或电路测量结果（`uBFT`、`Chop Chop`、`Contagion`、`HeteroMosaic`、`ParaVerser`、`MEEK`、`CENTAUR`、`Occamy`）。 |
| **厂商披露（Company-reported）** | 芯片厂商公开披露的硅片规格、定价或机柜功耗包络（`Apple`、`AMD` / `Taalas`、`Marvell` / `Penguin Solutions`），凡原始披露未证实的非正式传闻数值均明确标注为未核实。 |
| **解析外推（Projection）** | 以明确声明的参数为条件的解析缩放界（例如 `Apple M6` 代际增幅或 `UN WPP 2024` 2026 年年中人口分母）。 |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. 硬件所有权、能力边界与四十年单一系统映像的历史教训

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 为何算力可及性胜过人为护城河，以及隐私数据如何改写成本方程

将算力编排当作专有寻租层，会重蹈云计算锁定的核心覆辙：用户交出自身硬件与私有语境的保管权，再反过来按批租用受控接口。在液态硅基架构下，**算力可及性本身就是产品，而人为护城河不是**：

1. **自有金属硬件始终处于本地所有者主权之下。** 加入家庭、实验室、企业或公共算力池绝不意味着移交 root 凭据或暴露环境 `POSIX` 文件系统可见性。每位参与者均保留瞬时单方面撤销权（`revoke_cdt_and_zeroize`）。
2. **默认拒绝的能力沙箱是唯一的调度基本单元。** 工作负载仅以受界的 `64` 字节 `LIQB1`（[`/papers/liquid-language/`](/papers/liquid-language/)）或 `WAIOS-SLS-ZC1`（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）态射抵达，并在 `seL4` 保护域（输入盘区仅具 `perms = "r"` 只读权限，零环境网络套接字）或确定性 `wasm32-wasip1` 胶囊内执行。
3. **坦诚面对隐私数据的热力学代价（`10^3×-10^5×` 密码学税对比本地 `~1.01×` 先算后验）。** 当输入数据公开或在所有者受信任的本地集群（例如工作室内部的 Mac 与 Linux 工作站）中共享时，任务可通过 `MDS` 奇偶校验或递进法定人数在节点间自由分片。但当输入包含敏感个人、临床或 `BCI` 感觉状态（[`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)）时，将原始分片外包给不受信任的第三方节点会泄露明文；而若将稠密 `GEMM` 包裹在全同态加密（`FHE`）或零知识机器学习证明（`zkML`）中，则会将能耗与延迟推高 **$10^3\times$ 至 $10^5\times$** [1]。计算 RAID 坦率阐明这一物理边界而非掩盖它：隐私工作负载保留在所有者自控的金属硬件上运行（配合通过 `CAS` 拉取的公开权重或公开磨核 Mill Core），并依靠本地约 `~1.01×` 的 Freivalds 清扫校验或可信飞地能力隔离，而非在不受信任的对等节点上空耗 `10,000×` 的证明者焦耳能耗。

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 历史审计：九代单一系统映像（`SSI`）与算力池架构（`1985-2026`）

在设计分布式算力池之前，必须诚实面对操作系统五十年的演进史。凡是试图让多台独立计算机在通用网线上伪装共享均匀纳秒级 RAM 的系统，最终都撞上了同一堵物理高墙；而凡是长久存续的系统，都严格尊重显式耦合边界：

| 系统与年代 | 架构机制 | 成功之处 | 停滞原因或物理边界所在 |
| :--- | :--- | :--- | :--- |
| **`MOSIX`**（`1985-2018`）[2] | 内核级透明 UNIX/Linux 进程迁移（`fork` + 动态负载均衡） | 粗粒度 CPU 密集型批处理进程可在高校集群间平滑迁移 | 共享内存线程、`mmap` 映射区、GPU 上下文及活跃 `IPC` 套接字会将进程死锁在原籍节点 |
| **`Sprite`**（`UC Berkeley`，`1988`）[3] | 共享网络文件系统 + 向空闲桌面工作站驱逐/迁移进程 | 高效回收空闲工作站周期并具备快速远程文件缓存 | 每次远程系统调用都必须转发回原籍工作站，在 I/O 密集负载下形成协调器瓶颈 |
| **`Amoeba`**（`1990`）[4] | 微内核 + 密码学能力对象 + 共享机柜处理器池 | 清晰的能力安全模型（`port + rights + random check field`）与高速 `RPC` | 要求抛弃现有 `POSIX` 应用生态；缺乏零拷贝加速器内存与代数容错编码 |
| **`Plan 9`**（`Bell Labs`，`1990-1995`）[5] | 按进程命名空间通过 `9P` 协议挂载远程 `CPU`、存储与设备服务 | 因保持分布式边界显式化而将核心思想延续至 Linux 命名空间与 `WASI` | 从未涉足亚内核张量分片、GPU 工作集规划或拜占庭硅片校验 |
| **`Kerrighed` / `OpenSSI`**（`2001-2010`）[6] | 完整单一 Linux 内核幻象（全局 `PID`、`IPC`、软件缺页 `DSM`） | 可将未修改的多进程脚本当作单台虚拟机运行 | 在深度 Linux 内核补丁演进冲击以及跨以太网 `4 KB` 缺页乒乓（伪共享 `false sharing`）下崩溃 |
| **`SGI Altix`**（`NUMAlink`，`2003-2011`） | 横跨数百插槽的专有硬件缓存一致性 `ccNUMA` 互连织物 | 面向 `HPC` 共享内存代码实现亚微秒级远程缓存行加载 | 专有互连造价极高且**零故障隔离**：单次不可恢复 `ECC` 或内核故障即令整套多机柜 `SSI` 宕机 |
| **`HTCondor`**（`1988-至今`）[7] | ClassAd 能力撮合匹配 + 跨空闲机器的整作业检查点/迁移 | 在粗粒度独立作业上横跨各国国家实验室持续稳定服役 `38` 年 | 仅按整作业（`分钟至小时级`）调度，不支持亚秒级交互式推理或编码矩阵分块 |
| **`BOINC`**（`2004-至今`）[8] | 采用冗余多主机复制（`Compare-2/3`）的全球志愿算力池 | 在数百万台不受信任的消费级主机上验证了公共算力汇聚 | 局限于易并行任务；IEEE-754 浮点差异迫使系统采用模糊特设校验器（同构冗余 `homogeneous redundancy`） |
| **`mac-ssi`**（`OpenIE`，`2026`，`Measured`） | `ssi run` 整进程派发；`ssi serve` Metal 工作集分片规划器（`75%-93%` `RAM`）；`ssi-memory` `SIGBUS` `MOESI` `DSM`；`g52` 单节点 Metal 引擎 | `608 GB` `4`-Mac 算力池；`120B-Q3` 达 **`40 tok/s`（单节点 `M3 Ultra`）**与 `22 tok/s`（`3` 节点）；`MOESI` `DSM` 硬件实测 **`177 MB/s`**；`g52` `DSA` 单节点内核高速执行 | 实证证明：将本可装入单节点的 `66 GB` 模型强行跨 `3` 节点分片会损失 **`45%` 速度（`40 -> 22 tok/s`）**，且 `177 MB/s` 的 `TCP` `DSM` 比 `2.5 TB/s` 的 `UltraFusion` 慢 **`14,124×`** |

历史裁定毫不含糊：**`mac-ssi` 的 `g52` 单节点 Metal 引擎与 `ssi run` 粗粒度放置之所以成功，与当年 `Plan 9`、`HTCondor` 及 `BOINC` 成功的物理原因完全相同；而对单节点即可驻留的模型做朴素 3 节点流水线分片之所以减速，也与当年 `Kerrighed` 缺页 `DSM` 停滞的物理原因如出一辙。** 互连物理定律严禁把一根 `10 GB/s` 的线缆当作 `2,500 GB/s` 的片上硅互连来使用。

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. 计算 RAID 矩阵、粒度边界与自由实施（FTO）界定

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 将存储 RAID 映射至精确环计算态射

经典存储 RAID（Patterson、Gibson 与 Katz，1988 [9]）通过显式条带化、镜像、奇偶校验与后台清扫规则，用廉价商用磁盘阵列取代了昂贵的单盘大型机存储。要将 RAID 从被动字节块推广到主动**计算态射** $y = F(x)$，必须满足液态硅基（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）所建立的一项基础前提：**精确整数/有理数环运算（$H_{\text{proc}} = 0$）**，以确保不同硅芯片厂商面对相同输入时输出逐比特一致的结果。一旦 $H_{\text{proc}} = 0$ 成立，便自然浮现出六个清晰的**计算 RAID** 等级（见`图 1`）：

| 计算 RAID 等级 | 存储阵列对应物 | $H_{\text{proc}} = 0$ 态射上的计算机制 | 拜占庭 / 掉队节点容忍度 | 相对单次运行 `1×` 的标称计算能耗 | 适用内核类别 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *能力 `LP` 条带化* | 块条带化 | 通过线性规划 $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ 划分独立分块/批次 $x_i$ | $f = 0$（截止期与内存溢出加速器；需搭配 `Scrub` 或 `RAID 5`） | 本地 `1.00×`；紧截止期 $D$ 下 `1.05×`（比均分低 `45.0%`） | 数据并行分块、批量预填充，或超出单机工作集的大模型（$W_{\text{mem}} > M_1$） |
| **`RAID 1`** · *递进法定人数* | 磁盘镜像 | 先跨 3 家不同厂商执行 `Compare-3`；仅在摘要失配时递进唤醒至 `3-of-5`（`resolve_bft_quorum_5`） | 自愈 $f = 2$ 个任意/合谋拜占庭故障（`2f + 1 = 5` 节点池） | **`3.005×`**（相对 `5.0×` `Always-5` 削减 `39.9%` 同构 / **`72.9%` 异构**能耗） | **全通用**：覆盖一切确定性内核，含分支解析器、`SAT`/`LRAT` 门槛与 `seL4` 提交 |
| **`RAID 5`** · *`MDS` 编码奇偶校验* | 单/多奇偶校验条带 | 在素域 $\mathbb{F}_{2^{61}-1}$ 上构造系统码 Reed-Solomon / Cauchy `MDS` 行块编码 $N = K + 2f$ [10, 11] + Berlekamp-Welch 译码 [12] | 以 `0` 次重试自愈 $f$ 个未知位置拜占庭篡改**或** $2f$ 个掉队擦除 | $f = 2$ 时为 **`1.503×`**（$K=8,N=12$）至 **`2.002×`**（$K=4,N=8$） | 线性与双线性算子（`int8` / 三值 `GEMM`、卷积、`KV` 投影；$\deg = 1$） |
| **`RAID 6`** · *拉格朗日 `LCC`* | 双重/广义多项式奇偶校验 | `Lagrange Coded Computing` [13]，在 $N \ge (K-1)\deg + S + 2A + 1$ 个求值点上计算 $\deg$ 次多项式 $F$ | 同时自愈 $A$ 个拜占庭敌手**与** $S$ 个掉队节点 | $K=4, \deg=2, A=2, S=0$（$N = 11$）时为 **`2.750×`** | 有界次数多项式内核（$\deg = 2$ 二次范数 / 双线性型；$\deg \ge 3$ 时切换至 `RAID 1`） |
| **`Scrub`** · *秘密种子 Freivalds* | 后台介质清扫校验 | 单工作节点计算 $C = AB$；验证器以 $2f+1$ 个提交后秘密种子检验 $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ [14] | 以 $1 - (2^{61}-1)^{-(2f+1)}$ 概率捕获**任意**伪造矩阵，失败时递进重算 | $p_{\text{fault}} = 10^{-3}$ 下为 **`1.0057×`**（$n = 4096$）至 **`1.031×`**（$n = 512$） | 计算重而验证轻的非对称任务（`GEMM`、`SAT`->`LRAT`、程序综合->`CEGIS` 见证校验） |
| **`Hot Spare`** · *`CAS` 重放与护盾* | 热备盘重建顶替 | 内容寻址 `BLAKE3` `WAIOS-SLS-ZC1` 盘区（`2.92 ns` 绑定）+ $1 + (\alpha - 1)/N$ 异构池替代 | 横跨 `ARM64` 与 `x86_64` 节点的瞬时无状态故障切换 | 待机计算能耗为 `0`；提供 `1 + 0.5/N` 集群波动护盾 | 无状态/带检查点的磨核 Mill Core、固化 `SLS` 技能与存算分离 `WLIQKV01` 缓存 |

![图 1：计算 RAID 分类体系、能耗倍率与四级执行耦合粒度](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 四级耦合粒度准则（`Instruction / Kernel / Function / Program`）

一项计算 RAID 原语究竟带来收益还是造成性能倒退，取决于算术计算量与互连传输开销在四个物理粒度层级上的比值：

1. **第 1 级：指令 / 缓存行 / 缺页 `DSM`（`< 1 ns` 计算对比 `10-200 µs` 线缆中断）：** 一颗 `Apple M3 Ultra` 通过封装内 `UltraFusion` 中介层以 **`2,500 GB/s`**（`2.5 TB/s`）搬运数据；而一根直连 `Thunderbolt 5`（`TB5`）线缆单向带宽为 `80 Gbps`（**单向 `10 GB/s`**，存在 **`250×` 带宽断崖**），`USB4`（`30 Gbps`）仅为 **`3.75 GB/s`**（`667×` 断崖），`mac-ssi` 基于 `IP`/`TCP` 的 `SIGBUS` `MOESI` 缺页 `DSM` 实测为 **`177 MB/s`**（**比 `UltraFusion` 低 `14,124×`**）。因此，指令级容错严格属于片上范畴，应通过 `6` 通道 `RRNS` 余数模集 $\{241, 247, 251, 253, 255, 256\}$（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）在裸片内部完成，绝不应跨越网络套接字。
2. **第 2 级：粗粒度算子内核（`n >= 4096` `GEMM` 分块或容量溢出层）：** $n \times n$ `GEMM` 在 $3n^2$ 字节上执行 $2n^3$ 次运算（算术强度为 $O(n)$）。只要模型本身已能装入单台宿主机的 GPU 工作集（例如 `mac-ssi` `120B-Q3` 从 `40 -> 22 tok/s`），跨 `TB5` 或 `USB4` 分片就会同时损失速度与能效；但当发生**内存容量溢出**（$W_{\text{mem}} > M_1$，例如在 `608 GB` 集群上运行 `400B-600B` 模型）或面临**紧迫延迟截止期**（$D < W / r_1$）而必须并行分块吞吐并配以 `Scrub`（`Freivalds`）或 `RAID 5`（`MDS` 奇偶校验）时，该层级便取得决定性胜出。
3. **第 3 级：能力函数 / 技能态射（`LIQB1` / `WAIOS-SLS-ZC1` 沙箱）：** 在 `seL4` 保护域或 `WASI` 胶囊内执行的自包含态射（输入 `64 B` 至 `256 KB`，附 `32 B` `BLAKE3` 收据），构成了 `RAID 1` 递进法定人数、$K = 4$ 投机延续以及 `Hot Spare` 跨指令集重放的**核心黄金甜点区**。
4. **第 4 级：完整程序 / 批处理工作单元（`ssi run`、`HTCondor`、`BOINC`）：** 执行中途零网络同步屏障；将整作业一次性放置到能耗最低的空闲主机上，互连开销几乎为零。

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 自由实施（`FTO`）边界：存储/服务器 `RAIS` 对比代数编码计算

存储/设备级服务器冗余与代数计算 RAID 之间存在清晰的技术与法律分界：

- **存储与虚拟服务器设备冗余（`RAIS`）：** 授予 *Deeply Human Inc.* 的授权专利 `US 12,710,880 B2` 及其延续申请 `US 2026/0377069 A1`（“Redundant Array of Independent Servers”）针对的是在网络附加服务器设备之间分发与重建**持久化存储数据块、虚拟服务器状态卷以及存储控制器奇偶校验条带**，作为磁盘级 RAID 的硬件/存储故障切换替代方案。
- **精确环态射上的代数计算 RAID：** 本研究中的任何原语均不对被动磁盘卷或虚拟机块镜像做条带化。相反，计算 RAID 直接建立在**历经数十年检验的公有领域数学与计算机科学经典文献**之上：随机多项式恒等式矩阵校验（`Freivalds`，`1979` [14]）、有限域多项式插值与错误定位译码（`Reed & Solomon`，`1960` [10]；`Berlekamp & Welch`，`1986` [12]）、矩阵校验和 `ABFT`（`Huang & Abraham`，`1984` [15]）、MDS 编码分布式线性代数（`Lee et al.`，`2018` [11]）、`Lagrange Coded Computing`（`Yu et al.`，`2019` [13]），以及形式化验证能力微内核（`seL4`，`Klein et al.`，`2009` [16]）。在无状态能力受界态射之上结合 `BLAKE3` 收据核验与兰道尔能耗调度，处于一个与存储卷冗余完全正交、且有坚实先有技术支撑的数学领域。

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. 热力学选择准则、交叉不等式与 7 步策略编译器

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 兰道尔倍数目标函数（公式 `1`-`2`）与三条精确交叉不等式

为避免凭经验启发式规则随意挑选容错方案，每一个满足目标故障/掉队契约 $(f, S)$ 与机密性边界 $\mathcal{C}$ 的候选方案 $s$，均按其相对于 `CODATA 2022` 室温（`300 K`）热力学比特提交下界（$k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$）[17] 的无量纲**兰道尔倍数（Landauer Multiple）** $\Lambda_s$ 定价：

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

其中 $B$ 表示向调用方提交的有效输出比特数，$E_s$ 表示方案 $s$ 在单一同质遥测类别（`measured_j`、`reported_j` 或 `est_j`）内的总期望能耗。在满足残余未检出故障上限 $\varepsilon_{\text{accept}}$ 与延迟截止期 $D$ 的合法方案集合 $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ 中，最优方案 $s^*$ 求解：

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

求解公式 `(2)` 可导出**三条闭式交叉不等式**（`/data/liquid-raid/policy-compiler-and-landauer.json`）：

1. **不等式 1：只要存在低成本非对称校验器，先算后验（`Scrub`）即严格占优编码奇偶校验（`RAID 5`）：**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   对于 $n = 4096$、$f = 2$ 且 $p_{\text{fault}} = 10^{-3}$ 的 $n \times n$ `GEMM`，$(2f+1) = 5$ 次 Freivalds 校验耗费 $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$，加上期望恢复开销 $0.002 E_{\text{single}}$，总计仅为 **`1.0057×`**，比 $K = 8, N = 12$ `MDS`（`1.503×`）节省 **`33.1%`**，比静态 `5` 副本镜像（`5.000×`）节省 **`79.89%`**。
2. **不等式 2：当校验等价于重新求值且多项式次数 $\deg$ 较小时，编码奇偶校验（`RAID 5` / `RAID 6` `LCC`）占优递进镜像（`RAID 1`）：**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   当不存在亚三次方验证器时（例如矩阵-向量流或多层多项式算子块，其输出检验成本等同于完整重算），线性 `MDS`（$\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$）与二次 `LCC`（$\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$）均优于 `Compare-3 -> 5`（`3.005×`）；而三次及更高次多项式（$\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$）以及非多项式分支算子则跨越边界切换至 **`RAID 1` 递进镜像**。
3. **不等式 3：能力 `LP` 条带化（`RAID 0`）仅在容量溢出或紧迫截止期下激活：**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   由于 $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$，当节点 $1$ 已具备最低单位计算能耗 $e_{\text{comp},1}$ 且能独立满足截止期 $D$ 时，向 $e_{\text{move},i} > 0$ 的远程链路条带化分片**永远不会**降低无约束能耗。

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 七步有序策略编译器（`Contract -> Energy -> Latency -> Supply`）

运行时通过一条确定性的 `7` 步字典序流水线编译每一份 `.liq` 或 `WAIOS-SLS-ZC1` 内核描述符，严格执行如下优先级顺序（**`1. 契约与能力 -> 2. 能耗 -> 3. 延迟 -> 4. 供应多样性`**）：

1. **第 1 步（`契约 / 能力门槛`）：** 校验显式 `seL4` `CapDL` 或 `WASI` 资源界限；立即拒绝任何携带环境 `POSIX` 权限的请求（`admitted = false`）。
2. **第 2 步（`精确环确定性门槛`）：** 检查 $H_{\text{proc}} = 0$。存在 `ULP` 结合律漂移的浮点内核不得参与跨厂商精确哈希投票，必须固定于单一架构执行或转入区间界算术（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。
3. **第 3 步（`机密性门槛`）：** 若输入带有隐私/敏感标签，严禁向不受信任的外部节点分片；默认选择本地自有金属 `Scrub`（`~1.01×`），除非调用方显式授权了 `FHE`/`zkML` 能耗预算（$10^3\text{-}10^5\times$）。
4. **第 4 步（`代数线性度与奇偶校验准入门槛`）：** 检查 AST 分支熵与多项式次数。凡出现任何数据相关分支（`if`、截断钳位 clamp、查找表控制流、分词器合并、`SAT`/`LRAT` 推理步），一律强制置 **`parity_eligible = false`**，无条件排除 `RAID 5` 与 `RAID 6`。
5. **第 5 步（`兰道尔能耗最小化`）：** 在通过第 1 至第 4 步筛选的所有合法方案中，选取最小化 $\Lambda_s$ 的方案 $s^*$（排序次序为 `Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`）。
6. **第 6 步（`截止期 LP 条带化`）：** 求解不等式 3（`solve_capability_lp`），严格按 $e_{\text{comp},i} + e_{\text{move},i}$ 升序依次唤醒远程节点，且仅唤醒至恰好闭合截止期 $D$ 与内存上限 $M_i$ 为止。
7. **第 7 步（`跨厂商供应与热备多样性`）：** 将独立的硅芯片厂商（`Apple`、`AMD`、`Intel`、`NVIDIA`、`Qualcomm`）分配至互不重叠的法定人数槽位，使任何单一微架构勘误或单芯片供应冲击均无法危及整个算力池。

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. 三厂商实机硬件执行（`Phase 0` 遥测升级与 `Phase 1` 摘要核验）

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 在真实集群金属硬件上取代 `TDP × Utilization`（`Phase 0`）与静态桩字符串（`Phase 1`）

早期的初步集群估算往往用 `TDP × utilization` 近似能耗，并在确定性静态桩字符串（`"mill-core-step-canonical"`）上测试 `ucb-silicon` 中的 `#![no_std]` 法定人数组合子。为同时闭合这两项实证缺口：

- **`Phase 0`（无特权硬件计数器遥测）：** 在 `macOS arm64` 上，测试线束通过 `macmon pipe` 以无 root 特权方式流式采集 `100 ms` 粒度的 `IOReport` 硬件能耗遥测（`chip_power`、`cpu_power`、`gpu_power`、`sys_power` -> `reported_j`）。在 `Linux x86_64` 上，线束在内核执行前后精确读取 `/sys/class/powercap/intel-rapl:0/energy_uj` 硬件封装微焦耳计数器，并同步采集 `25 ms` 粒度的 `/sys/class/hwmon/*/power1_average` `amdgpu` 功率遥测（`reported_j`），且在退出时自动清理 `/tmp` 中的全部临时编译产物。
- **`Phase 1`（三厂商实机 `W1`-`W4` 执行与法定人数表决）：** 于 `2026-12-03 UTC`，完全相同的 C11 整数内核（`-O3`，在 `Apple clang 21.0.0` 上编译为原生 `ARM64 NEON`，在 `Ubuntu clang 21.1.8` 上编译为原生 `x86_64 AVX2`）通过 `SSH` 在来自三家竞争硅厂商的三台物理机器上完成了实机执行（`/data/liquid-raid/live-cross-vendor-digests.json`）：
  1. **厂商 1（`Apple`）：** `Davids-Mac-Studio-M3-Ultra-256GB.local`（`Darwin 27.2.0 arm64`，**`Apple M3 Ultra`**，`256 GiB` `UMA`）。
  2. **厂商 2（`AMD`）：** `framework-128gb-0001`（`Linux 7.0.0-44-generic x86_64`，**`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**，`128 GiB`）。
  3. **厂商 3（`Intel`）：** `djc-asus-rog`（`Linux 7.0.0-43-generic x86_64`，**`13th Gen Intel Core i9-13900H`**）。

| 实机工作负载（`Phase 1`） | `Apple M3 Ultra`（`arm64` `IOReport` `reported_j`） | `AMD Ryzen AI Max+ 395`（`x86_64` `RAPL` `reported_j`） | `Intel Core i9-13900H`（`x86_64` `RAPL` `reported_j`） | 三厂商实机一致 `BLAKE3` 与 `SHA-256`（`0` 比特漂移） |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` 规范 `(3,4,5)` 蝶形算子**（`dim = 4096`，`12` 层，`32 KB`） | **`0.027 ms`**（`0.0028 J` `reported_j`） | `0.095 ms`（`0.0888 J` `reported_j`） | `0.075 ms`（`0.1182 J` `reported_j`） | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...`（**3/3 + Python 精确一致**） |
| **`W1` 持续 `8` 三元组蝶形算子**（`dim = 4096`，`25,000` 趟链式迭代） | **`906.69 ms`**（**`99.31 J`**，`3.97 mJ/pass`） | `5,737.56 ms`（`331.15 J`，`13.25 mJ/pass`） | `5,509.07 ms`（`307.61 J`，`12.30 mJ/pass`） | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...`（**3/3 精确一致**） |
| **`W2` `Int8 × Ternary GEMM`**（`n = 512`，`160` 趟，`1.05 MB`） | **`360.31 ms`**（**`37.65 J`**，**`0.235 J/GEMM`**） | `2,822.83 ms`（`224.79 J`，`1.405 J/GEMM`） | `3,092.31 ms`（`105.98 J`，`0.662 J/GEMM`） | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...`（**3/3 精确一致**） |
| **`W3` 分块 `Int8 × Ternary GEMM`**（`512 × 4096 × 4096` 分块，`2` 趟，`8.39 MB`） | **`391.41 ms`**（**`37.33 J`**，**`18.66 J/tile`**） | `2,129.22 ms`（`130.59 J`，`65.30 J/tile`） | `2,478.74 ms`（`109.73 J`，`54.86 J/tile`） | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...`（**3/3 精确一致**） |
| **`W4` `64` 词元磨核解码**（`d = 512`，`vocab = 4096`，`120` 流 = `7,680` tok） | `8,981.39 ms`（`922.39 J`，`120.1 mJ/tok`） | `5,761.30 ms`（`363.51 J`，`47.3 mJ/tok`） | **`5,167.70 ms`**（**`209.30 J`**，**`27.3 mJ/tok`**） | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...`（**3/3 精确一致**，词元 `[8,7,7,0,0,9,8,12...]`） |

两项核心实证发现跃然纸上（见`图 2`）：

1. **真实三厂商 `3-of-4`（$f = 1$）与 `3-of-5`（$f = 2$）法定人数闭环（`10,000 / 10,000` 次试验）：** 由于 `Apple`、`AMD` 与 `Intel` 在全部五组工作负载上独立生成逐比特一致的 `256` 位摘要（且 `W1` 与独立的纯 Python 参考实现逐通道完全吻合：`[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`），将这三份实机物理芯片摘要直接送入 `resolve_bft_quorum_4`（`3` 家实机厂商 + `1` 个拜占庭故障）与 `resolve_bft_quorum_5`（`3` 家实机厂商 + `2` 个并发合谋或独立拜占庭故障），可在全部 **`10,000 / 10,000`（`100.0%`）**次随机槽位排列中完成自愈，同时 `100%` 拒绝 `2-of-4` 平票分裂与 `2-of-5` 三故障失守情形。
2. **峰值 `TOPS` 在不同负载形态下失效的实机铁证：** 在可 SIMD 向量化的 `GEMM` 与 `4096` 宽蝶形工作负载（`W1`-`W3`）上，`Apple M3 Ultra` 以 **`5.4×` 至 `7.8×` 的挂钟速度优势**以及 **`3.3×` 至 `6.0×` 更低的 `reported_j`**（在 `W2` 上为 `0.235 J` 对比 `1.405 J`）占据统治地位。然而在 `W4`（受限于 `64` 位截断整数除法的严格单核串行自回归循环）上，高睿频 `x86_64` 核心（`Intel Core i9-13900H` 仅耗 **`209.30 J`**，`AMD Ryzen AI Max+ 395` 耗 **`363.51 J`**）反而以 **`4.41×` 与 `2.54×` 更低的 `reported_j`** 大幅击败 `M3 Ultra`（耗能 `922.39 J`，原因在于为单条标量线程唤醒整颗 `32` 核 `256 GB` `UMA` 封装需持续消耗约 `~102.7 W` 芯片功率）。唯有按实际工作负载索引的 `reported_j` / `measured_j` 实测表，而绝非纸面峰值 `TOPS`，才能把 `W3` 与 `W4` 分别路由至其真正的全局能耗极小点。

![图 2：三厂商实机硬件逐比特一致性收据与 H0-H4 故障注入基准测试](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. 可证伪实验评估：`H0`-`H4` 与阴性对照（每项 `10,000` 次试验）

`scripts/liquid-raid/run_computational_raid_experiments.py` 中的每一项假说（`master_seed = 20261203`，每种方案各运行 `10,000` 次试验，通过 `--verify-replay` 验证确定性重放）均检验一道具体的定量门槛：

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` 递进镜像（`Compare-3 -> Escalate-5` 对比 `Always-5`）

在 `5` 厂商算力池面临 $f = 2$ 拜占庭威胁模型时，初始阶段仅运行 `2` 个副本无法抵御合谋攻击，因为两个合谋的拜占庭节点可以串通返回相同的伪造摘要。初始运行 **`3` 个独立厂商节点（`Compare-3`）** 则利用抽屉原理彻底堵死了这一漏洞：若 `5` 节点池中至多存在 $f = 2$ 个故障节点，则任意 `3` 个意见一致的节点中至少包含 $3 - 2 = 1$ 个诚实节点，从而保证 `3` 方全票一致即可精确采信而无误放行。仅当第 1 阶段观测到摘要分歧时，协调器才唤醒第 `4` 与第 `5` 号节点执行 `resolve_bft_quorum_5`（`/data/liquid-raid/h0-escalating-mirror.json`）：

- **标称静默损坏 `SDC`（$p_{\text{fault}} = 10^{-3}$）：** 在 `10,000` 次试验中仅触发 `26` 次递进升级（同构能耗为 `3.0052×` 对比 `5.000×`，即**削减 `39.90%`**，超越 `>= 35%` 门槛；当优先调度集群中能耗最低的 `3` 台主机时，`reported_j` 从 `4.413 J` 降至 `1.196 J`，实现 **`72.89%` 异构能耗削减**），且实现 **`0 / 10,000` 漏检故障**。
- **恶劣对抗环境（`5%` 合谋 `f = 2` 拜占庭攻击 + $10^{-2}$ 随机故障）：** 在 `10,000` 次试验中触发 `765` 次递进升级，仍节省 **`36.94%` 同构能耗**与 **`67.49%` 异构能耗**，保持 **`0 / 10,000` 漏检故障**。（在 $f = 1$ 非合谋池中，`Compare-2 -> Escalate-3` 平均仅需 `2.0022` 份副本，**比 `4` 副本 `BFT` 低 `49.95%`**，比 `Always-3` 低 `33.26%`。）

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f2611" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` 编码奇偶校验（素域 $\mathbb{F}_{2^{61}-1}$ 上的 `MDS` 编码整数/三值 `GEMM`）

将 `int8` 激活矩阵 $A$ 划分为 $K$ 个行块，并在 $N = K + 2f$ 个工作节点（$f = 2$）上求值多项式分片 $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$，可使每个工作节点仅承担整次 `GEMM` 的 `1 / K` 算力。结果返回后，一次新鲜随机列投影 $r \in \mathbb{F}_{2^{61}-1}^{n}$ 将矩阵伴随式压缩为一维 Reed-Solomon 码字，由 Berlekamp-Welch 错误定位算法（`berlekamp_welch_locate_2_errors`）定位篡改节点后通过精确拉格朗日插值完成无损恢复（`/data/liquid-raid/h1-coded-matmul-mds.json`）：

- **`K = 4, N = 8`（容忍 $f = 2$ 个拜占庭篡改或 $2f = 4$ 个掉队擦除）：** 仅耗费单次 `GEMM` 运算量的 **`2.0020×`**，相当于 **`5` 副本镜像能量的 `0.4004×`**（节省 `59.96%`，顺利通过 `<= 0.5×` 门槛），在全部 **`10,000 / 10,000`** 次未知位置拜占庭篡改与 `4` 分片擦除试验中精确恢复有符号整数结果（`0` 次未检出损坏）。
- **`K = 8, N = 12`（容忍 $f = 2$ 个拜占庭篡改或 $2f = 4$ 个掉队擦除）：** 仅耗费单次 `GEMM` 运算量的 **`1.5029×`**，相当于 **`5` 副本镜像能量的 `0.3006×`**（节省 `69.94%`），同样达成 **`10,000 / 10,000`** 次逐比特精确恢复（`0` 次未检出损坏）。

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` 先算后验（秘密种子 `Freivalds` 对比被零空间伪造攻破的 `Huang-Abraham ABFT`）

经典 Huang-Abraham `ABFT` [15] 使用**固定且公开已知的全 1 权重向量** $\mathbf{1} = (1, \dots, 1)^T$ 检查行和与列和。在 `10,000` 次对抗试验（`/data/liquid-raid/h2-freivalds-verify-first.json`）中，攻击者注入同时落入 $\mathbf{1}$ 的左零空间与右零空间的平衡 $2 \times 2$ 棋盘格扰动（$\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$）：

- **固定向量 Huang-Abraham `ABFT`：** 遭遇 **`10,000 / 10,000`（`100.0%`）误放行**，每一个被篡改的矩阵都静默通过了行和与列和双重不变量校验。
- **提交后秘密种子 Freivalds（$2f + 1 = 5$ 轮校验 $\pmod{2^{61}-1}$）：** 由于随机向量 $r^{(1)}, \dots, r^{(5)}$ 是在工作节点提交 $C'$ *之后*才由密码学安全伪随机数发生器（CSPRNG）抽样生成，敌手欺骗成功的可靠性上界仅为 $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$。秘密种子 Freivalds 捕获了全部 **`10,000 / 10,000`（`100.0%`）**个伪造矩阵（`0` 误放行），在 $n = 4096$ 时能耗仅为单次运行的 **`1.0057×`**（`M3 Ultra` 上为 `18.768 J` 对比 `18.663 J`，**比 `Always-5` 低 `79.89%`**），在 $n = 512$ 时仅为 **`1.0313×`**（远低于 `<< 1.2×` 门槛）。

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` 能力定容 `LP` 条带化对比均分切分及 `mac-ssi` 实测印证

基于集群 `W3` 实测吞吐与能耗参数（本地 `UltraFusion` 主机 `Apple M3 Ultra`：`5.110 tiles/s`、`18.663 J/tile`；经 `10 GB/s` `TB5` 连接的 `Apple M5 Max`：`3.450 tiles/s`、含 `0.42 J` `TB5` 搬运能耗共 `21.820 J/tile`；经 `30 Gbps` `USB4` 连接的 `AMD Ryzen AI Max+ 395`：`0.939 tiles/s`、含 `0.95 J` 搬运能耗共 `66.247 J/tile`；见 `/data/liquid-raid/h3-lp-capability-striping.json`）求解能力 `LP`，完整验证了不等式 3 的正反两面：

1. **宽松截止期（$W = 100$ 个分块，$D = 25.0\text{ s} \ge 19.57\text{ s}$）：** `LP` 将 **`100.0%` 任务分配给本地 `M3 Ultra`，向远程节点分配 `0.0%`**（总能耗 `1,866.3 J`），从数学上精确解释了为何当 `Super-120B-Q3`（约 `~66 GB`）本已装入单台 `256 GB` Mac Studio 约 `~238 GB` 的 Metal 工作集时，`mac-ssi` `ssi serve` 从单节点 `M3 Ultra` 的 **`40 tok/s`** 切换至 `3` 节点 `ggml-rpc` 后反而跌至 **`22 tok/s`**。
2. **紧迫截止期（$W = 100$ 个分块，$D = 14.0\text{ s} < 19.57\text{ s}$）：** 单节点执行已无法按期完成 $D$。朴素均分 `Equal-Split`（每节点各 `33.33` 个分块）被最慢节点拖累（完工时间 `35.49 s` = **`2.818 tiles/s`**，严重违约错过 `14.0 s` `SLA`！），同时耗费 `3,557.7 J`。能力 `LP` 则将 `71.54` 个分块分配给 `M3 Ultra`、`28.46` 个分块分配给 `M5 Max`（`TB5`）、向 `USB4` 慢节点分配 `0.0` 个分块，分秒不差地达成 $D = 14.0\text{ s}$（吞吐率 **`7.143 tiles/s` = 比均分木桶下界快 `2.535×`**），总能耗仅 **`1,956.1 J`（削减 `45.02%` 能耗**，且在 `10,000` 组随机紧截止期扫描中平均节省 **`44.83%`**，远超 `> 15%` 门槛）。

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` 单芯片替换护盾与 `10,000` 次含分支内核阴性对照

- **`H4`（`1 + 0.5/N` 集群扰动护盾，`/data/liquid-raid/h4-chip-swap-shield.json`）：** 当单个节点经历 `1.5×` 代际提速或 `1/1.5×`（`0.667×`）热节流/供应链降级替代时，单芯片架构（$N = 1$）的产能会剧烈震荡 **`+50.00%` / `-33.33%`**（波动幅度 `>= 30%`）。而在 $N$ 节点能力条带化的液态 RAID 池中，集群总产能严格服从 $1 + (\alpha - 1)/N$：**在 $N = 3$ 时波动收敛至 `+16.67%` / `-11.11%`**，**在 $N = 5$ 时进一步收敛至 `+10.00%` / `-6.67%`**，并在全部 **`10,000 / 10,000`（`100.0%`）次试验中保持黄金 `BLAKE3` 摘要完全不变**。即便未来 `Apple M6` 相较 `M5` 实现预计约 `~10%-12%` 单核（`1T`）与 `~21%-27%` 多核（`MT`）代际跃升，在 `5` 节点池中也仅引起 `+4.2%-5.4%` 的平滑增量，彻底化解单一厂商的硬件升级绑架。
- **阴性对照（含分支内核奇偶校验排除测试）：** 在 `10,000` 个非线性含分支内核（`json_wai2_strict_parser`、`sel4_capdl_commit_gate`、`bpe_branch_tokenizer`、`rup_lrat_clause_checker`、`conditional_cinder_rollback`）测试中，策略编译器第 4 步在全部 **`10,000 / 10,000`（`100.0%`）**个案例上准确置 **`parity_eligible = false`**（`0` 次误路由）；相反，若强行对分段分支算子施加线性奇偶恒等式 $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$，则在全部 **`10,000 / 10,000`（`100.0%`）**次代数检验中悉数失败。

![图 3：兰道尔倍数方案选择、7 步有序策略编译器与后 TOPS 时代硬件采购标尺](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. 后 TOPS 时代的硬件采购标尺与 2026 前沿版图

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 以五轴采购标尺取代峰值 `TOPS`

峰值 `TOPS` 完全忽略了内存驻留边界、互连带宽断崖、校验成本与空闲封装功耗。计算 RAID 用五个可实测的采购坐标取代峰值 `TOPS`（见`图 3`）：

1. **按负载类别区分的每任务已核验焦耳数（$J_{\text{verified}}$）：** 在稠密矩阵分块（`W3`）与串行控制解码（`W4`）两类负载上，同时计入 Freivalds / MDS / 法定人数校验开销，实测 `measured_j` 或 `reported_j`。
2. **可用加速器工作集每 GB 成本（`$ / Working-Set GB`）：** 正如 `mac-ssi` 的 `plan_shards` 在硬件实测中所证实的那样，macOS Metal 将可用 GPU 缓冲区工作集限制在物理 `RAM` 的 `75%-93%` 再扣除 `KV` 缓存与临时裕量。硬件采购必须按**不触发 `OOM` 的真实可用工作集 GB 数**定价，而非纸面标称 `RAM` 容量，并且必须执行精确算术核算：一台配备 **`512 GB` 内存的 `Apple M5 Ultra` Mac Studio（`$22,299`，`Company-reported`）**在原始内存容量上等于 **`8` 台 `64 GB` `M5 Pro` Mac mini（`8 × 64 GB = 512 GB`；而 `5 × 64 GB = 320 GB`，绝非 `512 GB`）**，同时只要 `350B-450B` 规模模型能够装入单颗 `512 GB` `UltraFusion` 封装之内，就能一举规避 `7` 道外部 `TB5` 的 `250×` 带宽断崖！
3. **封装内与外部互连带宽比及数据搬运能耗（$B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$）：** 将 `2.5 TB/s` 封装内 `UltraFusion` 与 `10 GB/s` 直连 `TB5`（`RDMA` 要求 `hop_limit = 1`、零集线器中继）以及机柜级光学内存池（例如 **`SC26` 上 `Marvell` / `Penguin Solutions` 展示的 `16 TB` 光子 `CXL` 内存池**，`Company-reported`）放在同一物理尺度下对比。
4. **无特权能耗遥测与精确环整数吞吐能力：** 要求设备开放可读取的 `IOReport`、`RAPL` 或 `INA238` 电源轨接口，并配备不受浮点 `FMA` 非结合律污染的高速 `int8`/`int32`/`int64` 整数流水线。
5. **跨厂商故障独立性（`>= 3` 家不同硅芯片制造商）：** 绝不用单一晶圆代工厂、单一微架构或单一编译器后端填满 `RAID 1` 或 `RAID 5` 法定人数的全部槽位。

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 计算 RAID 在 2024-2026 研究与硅片里程碑中的坐标定位

| 2024-2026 基准系统 / 芯片里程碑 | 核心指标与披露级别 | 与计算 RAID 的结构性关系 |
| :--- | :--- | :--- |
| **`Taalas HC1`（2026 年 11 月 17 日获 `AMD` `$2.9B` 收购）**[18] | `53B` 晶体管、`815 mm²` 光罩极限、掩模 `ROM` 硬连线 `3/6-bit` 权重、`2.5 kW/台服务器`（`Company-reported`；非正式流传的 `200 W/芯片` 数据仍属**未核实**） | 验证了零取指专用化的物理极限（约 `~17,000 tok/s`），但彻底牺牲了**一切流动性**（修改任何权重均需重制晶圆光掩模）；液态磨核 Mill Core + `RAID` 则在通用自有硅片上捕获运行时专用化收益 |
| **`HeteroMosaic`**（`UIUC-ChenLab`，`MICRO 2026`）[19] | 异构加速器拼图架构的理论性能上界建模（`Literature / Reported`） | 在仿真中确立了异构调度的理论上界；计算 RAID 在此基础上补齐了实机物理 `H_proc = 0` 跨厂商一致摘要、`TB5`/`USB4` 搬运惩罚以及拜占庭故障恢复 |
| **`EPFL uBFT`**（`ASPLOS 2023`）[20] 与 **`Chop Chop`**（`OSDI 2024`）[21] | `uBFT`：**`~10 µs`** `RDMA` 尾延迟 BFT 状态机复制；`Chop Chop`：**`3.6 s`** 批延迟下实现 **`43.6M msg/s`** BFT 消息排序（`Literature / Reported`） | 在延迟与吞吐两个极点上解决了**共识与消息定序**，但仍要求副本节点将状态转移重复执行 `2f + 1` 次；`RAID 5`（`MDS`）与 `Scrub`（`Freivalds`）则将*计算执行本身*从 `5×` 压缩至 `1.006×-1.503×` |
| **`Contagion`**（`DISC 2019`）[22] | 无需确定性全局锁、仅凭 **`O(log N)`** 消息采样的无领导者概率拜占庭共识（`Literature / Reported`） | 当将 `Compare-3 -> 5` 收据传染扩散至大规模对等算力池时，与 `CALM` 半格传播互补，消除中心协调器瓶颈 |
| **`ParaVerser`**（`2025`）[23] 与 **`MEEK`**（`DAC 2025`）[24] | 针对硅片静默数据损坏 `SDC` 的多核/异构核级执行检查（`MEEK`）与并行多样化校验（`ParaVerser`）（`Literature / Reported`） | 通过片内检查核捕获单芯片内部 `SDC`；计算 RAID 将校验提升至独立芯片厂商之间（`Apple + AMD + Intel`）并引入有限域 `GF(2^{61}-1)` 代数纠错 |
| **`CENTAUR`**（`IEEE A-SSCC 2025`）[25] 与 **`Occamy`**（`ETH Zürich`，`2024-2025`）[26] | `CENTAUR`：**`38.5 TFLOPS/W`** 混合精度存内计算 `CIM` 宏单元；`Occamy`：双芯粒 **`432` 个 `RV32G` 核心** + `HBM2e`（`Literature / Reported`） | 下一代超低兰道尔倍数 $\Lambda_s$ 计算芯粒与开放 `RISC-V` 众核处理器可直接插入计算 RAID 策略编译器的第 5 步与第 7 步，无需重写上层 `.liq` 契约 |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. 预注册证伪器（`CRAID-F0`-`CRAID-F6`）与可复现产物清单

`/data/liquid-raid/` 下的全部 `7` 项预注册证伪器与 `9` 份内容寻址 JSON 产物，均可通过 `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` 逐比特一致复现（`REPLAY_OK: 9/9`，清单 `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`），并与 [`UCB v2.3.0 (@ 3514d91)`](/papers/universal-coding-basis/) 中的 `#![no_std]` crate 模块 `ucb-silicon::raid` 直接配对验证（[`/data/computational-raid-conformance.json`](/data/computational-raid-conformance.json)，`6,203 B`，`SHA-256 766253fe...`，`BLAKE3 b8664825...`：捕获对抗性 `ABFT` 固定校验和绕过的 `Freivalds Fp61` $O(n^2)$ 矩阵校验、自愈全部 `28` 组双故障对的 `LCC K = 4 / N = 8`、自愈 `2` 路拜占庭故障的 `resolve_bft_quorum_5`、`10 / 10` 零比特漂移液态硅基目标、建模估值 `est_j` `750 pJ` 卡诺低温底界，以及具备双射 `64 B` `LIQB1` 往返转换的可执行 `.liq` 乐谱 `examples/04_raid_verify_first_gemm.liq`）、[引导式实验 #25（`/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66`）](/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66)，以及[复现套件 #27（`/replication/#ucb-v2-3-sensory-bci-computational-raid-h66`）](/replication/#ucb-v2-3-sensory-bci-computational-raid-h66)：

| 证伪器编号 | 待检验假说与具体反驳门槛 | 实测结果（`10,000` 次试验 / 实机硬件） | 裁定 |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | 横跨 `Apple ARM64`、`AMD Zen 5` 与 `Intel x86_64` 的实机 `W1`-`W4` 执行必须达成 `0` 比特一致（`SHA-256` 与 `BLAKE3`），并自愈全部 `10,000 / 10,000` 次 `3-of-4` 与 `3-of-5` 实机摘要法定人数试验 | `5 / 5` 组实机负载跨 `3` 家厂商 + Python 参考实现逐比特精确一致；`10,000 / 10,000` 次 `BFT` 自愈；完整捕获 `IOReport` 与 `RAPL` `reported_j` | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` 在 $f \le 2$ 合谋威胁下必须比 `Always-5` 削减 `>= 35%` 能耗，且保持 `0 / 10,000` 漏检故障 | $p = 10^{-3}$ 下实现 **`39.90%` 同构**与 **`72.89%` 焦耳排序异构**能耗削减；`5%` 主动合谋下仍削减 `36.94%`；`0 / 10,000` 漏检 | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` 编码 `GEMM`（$K=4,N=8$ 与 $K=8,N=12$）能耗必须 `<= 0.5×` 五副本镜像，且保持 `0 / 10,000` 损坏漏检 | 能耗为五副本镜像的 **`0.4004×`**（$K=4,N=8$）与 **`0.3006×`**（$K=8,N=12$）；拜占庭篡改或 `4` 擦除恢复失败率为 **`0 / 10,000`** | `PASS` |
| **`CRAID-F3`** | `H2` 零空间伪造矩阵必须攻破固定向量 `ABFT`，而 `2f+1` 秘密种子 Freivalds 必须以 `< 1.2×` 能耗捕获全部 `10,000 / 10,000` 次伪造 | 固定 `ABFT`：**`10,000 / 10,000` 误放行（`100%`）**；秘密种子 Freivalds：以 **`1.0057×`**（$n=4096$）/ **`1.0313×`**（$n=512$）能耗捕获 **`10,000 / 10,000`** | `PASS` |
| **`CRAID-F4`** | `H3` 能力 `LP` 在宽松截止期 $D$ 下必须分配 `0` 远程分片，在紧迫截止期 $D$ 下必须比均分节省 `> 15%` 能耗并取得更高吞吐率 | 宽松 $D$ 下远程分配为 `0%`（定量诊断 `mac-ssi` `40 -> 22 tok/s`）；紧截止期下比均分**削减 `45.02%` 能耗**（`10k` 扫描均值 `44.83%`）且吞吐提升 **`2.535×`** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` 单芯片替换必须使 $N=1$ 波动 `>= 30%`，同时将 $N=3, 5$ 严格约束于 $1 + (\alpha - 1)/N$ 并保持 `100%` 摘要不变 | $N=1$：`+50.0% / -33.3%`；$N=3$：**`+16.67% / -11.11%`**；$N=5$：**`+10.00% / -6.67%`**；**`10,000 / 10,000` 黄金 `BLAKE3` 一致** | `PASS` |
| **`CRAID-F6`** | 阴性对照：`7` 步策略编译器必须将全部 `10,000 / 10,000` 个含分支解析器/提交内核路由至 `parity_eligible = false` | **`0 / 10,000` 误路由**（`100%` `parity_eligible = false`）；强行线性奇偶校验在 `10,000 / 10,000` 次代数检验中全部失败 | `PASS` |

| 产物路径（`/data/liquid-raid/`） | 大小（`B`） | `SHA-256` 前缀 | 科学与硬件实测内容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | 三厂商实机 `SSH` 硬件收据（`Apple M3 Ultra`、`AMD Ryzen AI Max+ 395`、`Intel Core i9-13900H`）、`IOReport`/`RAPL` `reported_j`、`10,000` 次 `3-of-4` 与 `3-of-5` 实机摘要法定人数校验 |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` 对比 `Always-5`（节省 `39.90%` 同构 / `72.89%` 异构能耗，`0 / 10,000` 漏检） |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` 素域 $\mathbb{F}_{2^{61}-1}$ 上的 Reed-Solomon `MDS` 编码 `GEMM`（五副本能量的 `0.3006×` 与 `0.4004×`，Berlekamp-Welch `10,000 / 10,000`） |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` 个零空间伪造矩阵（固定 `ABFT` `100%` 漏检对比秘密种子 Freivalds 以 `1.0057×` 能耗 `100%` 拦截） |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` 能力 `LP` 求解器、`TB5`/`USB4` 搬运能耗、`mac-ssi` `40 -> 22 tok/s` 物理诊断、`10,000` 次紧截止期试验 |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` 横跨 $N = 1, 3, 5$ 的单芯片 `1.5×` 与 `1/1.5×` 扰动扫描（`100%` 黄金摘要不变性） |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` 兰道尔倍数 $\Lambda_s$、`3` 条交叉不等式、`7` 步策略编译器与 `10,000` 次含分支内核阴性对照 |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` 主核验裁定账本（`7 / 7 PASS`） |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | 覆盖全部 `8` 份数据产物的内容寻址 `SHA-256` 与 `BLAKE3` 摘要清单 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor - A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57-69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518-528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025-2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862-877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429-447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1-22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181-195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
</ol>
