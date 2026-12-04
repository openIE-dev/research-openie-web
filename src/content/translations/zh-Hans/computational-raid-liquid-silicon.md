---
title: "面向液态硅基的计算 RAID：异构硬件上的能力沙箱条带化、递进仲裁、编码线性代数与热力学方案选择"
deck: "以面向自有异构计算机的代数与热力学计算独立磁盘冗余阵列（RAID）规范取代静态五副本复制与峰值每秒万亿次操作（TOPS）采购迷信：统一能力隔离沙箱、横跨 Apple 64 位 Arm（ARM64）、Advanced Micro Devices（AMD）Zen 5 与 Intel x86_64 的实时三厂商逐位一致执行、递进拜占庭仲裁、Reed-Solomon 与 Lagrange 编码矩阵乘法、提交后秘密种子 Freivalds 校验以及线性规划截止期条带化。"
source: computational-raid-liquid-silicon
lang: zh-Hans
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。配套液态路线研究：[液态语言（研究 #36）](/papers/liquid-language/) · [感觉通道架构（研究 #37）](/papers/sensory-channel-collapse-bci-intent/) · [从虚拟硅基到液态硅基](/papers/liquid-silicon/)。可复现回执：[/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)。*

<ul id="terms" class="sr-only" aria-label="已定义的缩略语与缩写">
  <li>ABI: 应用程序二进制接口（Application Binary Interface）</li>
  <li>ABFT: 基于算法的容错（Algorithm-Based Fault Tolerance）</li>
  <li>AI: 人工智能（Artificial Intelligence）</li>
  <li>ALU: 算术逻辑单元（Arithmetic Logic Unit）</li>
  <li>AMD: 超微半导体（Advanced Micro Devices）</li>
  <li>AMU: Apple 活动监视单元能量计数器</li>
  <li>ANE: Apple 神经网络引擎（Apple Neural Engine）</li>
  <li>API: 应用程序编程接口（Application Programming Interface）</li>
  <li>APU: 加速处理单元（Accelerated Processing Unit）</li>
  <li>ARM64: 64 位 Arm 指令集架构</li>
  <li>ASIC: 专用集成电路（Application-Specific Integrated Circuit）</li>
  <li>ASPLOS: 编程语言与操作系统架构支持国际会议</li>
  <li>AST: 抽象语法树（Abstract Syntax Tree）</li>
  <li>AVX: 高级矢量扩展指令集（Advanced Vector Extensions）</li>
  <li>AVX2: 高级矢量扩展 2 指令集（Advanced Vector Extensions 2）</li>
  <li>BCI: 脑机接口（Brain-Computer Interface）</li>
  <li>BF16: 脑浮点 16 位表示（Brain Floating Point）</li>
  <li>BFT: 拜占庭容错（Byzantine Fault Tolerance）</li>
  <li>BLAKE3: 256 位密码学树哈希函数</li>
  <li>BOINC: 伯克利开放式网络计算基础设施</li>
  <li>BOS: 序列起始词元（Beginning-of-Sequence）</li>
  <li>BPE: 字节对编码（Byte Pair Encoding）</li>
  <li>CALM: 一致性即逻辑单调性定理（Consistency As Logical Monotonicity）</li>
  <li>CAP: 能力描述符（Capability descriptor）</li>
  <li>CapDL: seL4 能力分发语言（Capability Distribution Language）</li>
  <li>CAS: 内容寻址存储（Content-Addressed Storage）</li>
  <li>CC: 缓存一致性（Cache-Coherent）</li>
  <li>ccNUMA: 缓存一致性非统一内存访问</li>
  <li>CEGIS: 反例引导归纳综合（Counterexample-Guided Inductive Synthesis）</li>
  <li>CENTAUR: IEEE A-SSCC 2025 报道的超高效混合精度存内计算加速器</li>
  <li>CIM: 存内计算（Compute-In-Memory）</li>
  <li>CLI: 命令行接口（Command-Line Interface）</li>
  <li>CMOS: 互补金属氧化物半导体</li>
  <li>CODATA: 国际科学理事会数据委员会</li>
  <li>CPU: 中央处理器（Central Processing Unit）</li>
  <li>CRAID: 计算 RAID 证伪器系列前缀</li>
  <li>CSPRNG: 密码学安全伪随机数生成器</li>
  <li>CXL: 计算高速互连协议（Compute Express Link）</li>
  <li>DAC: 设计自动化会议（Design Automation Conference）</li>
  <li>DC: 直流电（Direct Current）</li>
  <li>DISC: 分布式计算国际研讨会</li>
  <li>DMA: 直接内存访问（Direct Memory Access）</li>
  <li>DRAM: 动态随机存取存储器</li>
  <li>DSA: DeepSeek 稀疏注意力（DeepSeek Sparse Attention）</li>
  <li>DSM: 分布式共享内存（Distributed Shared Memory）</li>
  <li>ECC: 纠错码内存（Error-Correcting Code）</li>
  <li>EPFL: 洛桑联邦理工学院（École Polytechnique Fédérale de Lausanne）</li>
  <li>ETH: 苏黎世联邦理工学院（Eidgenössische Technische Hochschule Zürich）</li>
  <li>FHE: 全同态加密（Fully Homomorphic Encryption）</li>
  <li>FLOPS: 每秒浮点运算次数</li>
  <li>FMA: 融合乘加运算（Fused Multiply-Add）</li>
  <li>FP16: 16 位 IEEE-754 浮点数</li>
  <li>FP32: 32 位 IEEE-754 浮点数</li>
  <li>FPGA: 现场可编程门阵列</li>
  <li>FTO: 自由实施专利与现有技术边界（Freedom-to-Operate）</li>
  <li>FUSE: 用户态文件系统（Filesystem in Userspace）</li>
  <li>GB: 吉字节（Gigabyte）</li>
  <li>GDSII: 晶圆光刻掩模图形数据系统 II 格式</li>
  <li>GEMM: 通用矩阵乘法（General Matrix Multiplication）</li>
  <li>GF: 伽罗瓦域（有限素域，Galois Field）</li>
  <li>GGUF: GPT 生成式统一格式量化模型容器</li>
  <li>GPU: 图形处理器（Graphics Processing Unit）</li>
  <li>HBM: 高带宽内存（High Bandwidth Memory）</li>
  <li>HBM2: 第二代高带宽内存</li>
  <li>HBM2e: 增强型第二代高带宽内存</li>
  <li>HC1: Taalas 硬连线掩模 ROM Llama 推理处理器</li>
  <li>HPC: 高性能计算（High-Performance Computing）</li>
  <li>HTML: 超文本标记语言</li>
  <li>HTP: 高通 Hexagon 张量处理器</li>
  <li>HTTP: 超文本传输协议</li>
  <li>HVX: 高通 Hexagon 矢量扩展</li>
  <li>IEEE: 电气与电子工程师协会</li>
  <li>INA238: 德州仪器精密数字功率监视器</li>
  <li>IO: 输入/输出（Input/Output）</li>
  <li>IOKit: macOS 内核设备驱动框架</li>
  <li>IP: 互联网协议（Internet Protocol）</li>
  <li>IPC: 进程间通信（Inter-Process Communication）</li>
  <li>ISA: 指令集架构（Instruction Set Architecture）</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: 千字节（Kilobyte）</li>
  <li>KLU: Clark Kent LU 稀疏直接电路求解器</li>
  <li>KV: 键值注意力缓存（Key-Value）</li>
  <li>LAN: 局域网（Local-Area Network）</li>
  <li>LCC: Lagrange 编码计算（Lagrange Coded Computing）</li>
  <li>LIQB1: 液态语言 64 字节二进制线格式第 1 版</li>
  <li>LLM: 大语言模型（Large Language Model）</li>
  <li>LP: 线性规划（Linear Programming）</li>
  <li>LRAT: 线性归结非对称重言式证明格式</li>
  <li>LUT: 查找表（Lookup Table）</li>
  <li>LUT4: 四输入查找表</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: 乘加运算（Multiply-Accumulate）</li>
  <li>MB: 兆字节（Megabyte）</li>
  <li>MCP: 模型上下文协议（Model Context Protocol）</li>
  <li>MDS: 最大距离可分代数编码（Maximum Distance Separable）</li>
  <li>MEEK: DAC 2025 报道的异构核心级执行检查器</li>
  <li>MICRO: IEEE/ACM 国际微架构研讨会</li>
  <li>MLX: Apple Silicon 数组与机器学习框架</li>
  <li>MMIO: 内存映射输入/输出</li>
  <li>MOESI: 修改-拥有-独占-共享-无效缓存一致性协议</li>
  <li>MOSFET: 金属-氧化物-半导体场效应晶体管</li>
  <li>MOSIX: UNIX 多机操作系统（Multicomputer Operating System for UNIX）</li>
  <li>MT: 多线程（Multi-Thread）</li>
  <li>NEON: Arm 高级 SIMD 架构扩展</li>
  <li>NPU: 神经网络处理单元</li>
  <li>NUMA: 非统一内存访问</li>
  <li>NVIDIA: 英伟达加速计算厂商</li>
  <li>OOM: 内存溢出中止状态（Out-of-Memory）</li>
  <li>OS: 操作系统（Operating System）</li>
  <li>OSDI: USENIX 操作系统设计与实现研讨会</li>
  <li>OSS: 开源软件（Open-Source Software）</li>
  <li>PASS: 预注册证伪器校验通过</li>
  <li>PD: seL4 保护域（Protection Domain）</li>
  <li>PID: 进程标识符（Process Identifier）</li>
  <li>PMIC: 电源管理集成电路</li>
  <li>POSIX: 可移植操作系统接口</li>
  <li>QCM6490: 高通 Dragonwing 工业级片上系统</li>
  <li>QF: 无量词（Quantifier-Free）</li>
  <li>QNN: 高通神经网络 SDK</li>
  <li>QUIC: 基于 UDP 的多路复用加密传输协议</li>
  <li>RAID: 独立磁盘冗余阵列（此处推广为计算 RAID）</li>
  <li>RAIS: 独立服务器冗余阵列（存储/服务器故障切换架构）</li>
  <li>RAM: 随机存取存储器</li>
  <li>RAPL: 运行平均功率限制硬件能量计数器</li>
  <li>RDMA: 远程直接内存访问</li>
  <li>RISC: 精简指令集计算机</li>
  <li>RMS: 均方根（Root Mean Square）</li>
  <li>ROM: 只读存储器（Read-Only Memory）</li>
  <li>RPC: 远程过程调用（Remote Procedure Call）</li>
  <li>RRNS: 冗余余数系统（Redundant Residue Number System）</li>
  <li>RUP: 反向单元传播（Reverse Unit Propagation）</li>
  <li>RV32G: 32 位 RISC-V 通用指令集</li>
  <li>SAT: 布尔可满足性（Boolean Satisfiability）</li>
  <li>SC26: 2026 年国际高性能计算、网络、存储与分析大会</li>
  <li>SDC: 静默数据损坏（Silent Data Corruption）</li>
  <li>SGI: 硅图公司（Silicon Graphics, Inc.）</li>
  <li>SHA: 安全哈希算法（Secure Hash Algorithm）</li>
  <li>SHM: 共享内存（Shared Memory）</li>
  <li>SIGBUS: POSIX 总线错误保护故障信号</li>
  <li>SIGSEGV: POSIX 段违例故障信号</li>
  <li>SIMD: 单指令多数据流</li>
  <li>SLA: 服务等级协议（Service-Level Agreement）</li>
  <li>SLS: 单层存储（Single-Level Store）</li>
  <li>SNN: 脉冲神经网络（Spiking Neural Network）</li>
  <li>SNR: 信噪比（Signal-to-Noise Ratio）</li>
  <li>SPEF: 标准寄生参数交换格式</li>
  <li>SPICE: 集成电路重点仿真程序</li>
  <li>SRAM: 静态随机存取存储器</li>
  <li>SSCC: IEEE 亚洲固态电路会议（A-SSCC）</li>
  <li>SSH: 安全外壳协议（Secure Shell）</li>
  <li>SSI: 单一系统映像（Single System Image）</li>
  <li>SWIM: 可扩展弱一致性感染式进程组成员协议</li>
  <li>TB: 太字节（Terabyte）</li>
  <li>TB4: Thunderbolt 4 互连</li>
  <li>TB5: Thunderbolt 5（80/120 Gbps）互连</li>
  <li>TCP: 传输控制协议</li>
  <li>TDP: 热设计功耗（Thermal Design Power）</li>
  <li>TFLOPS: 每秒万亿次浮点运算</li>
  <li>TI: 德州仪器（Texas Instruments）</li>
  <li>TOPS: 每秒万亿次操作</li>
  <li>UC: 加利福尼亚大学（University of California）</li>
  <li>UCB: 通用编码基底（Universal Coding Basis）</li>
  <li>UIUC: 伊利诺伊大学厄巴纳-香槟分校</li>
  <li>ULP: 末位单元（Unit in the Last Place）</li>
  <li>UMA: 统一内存架构（Unified Memory Architecture）</li>
  <li>UN: 联合国（United Nations）</li>
  <li>UNIX: 贝尔实验室多用户操作系统谱系</li>
  <li>USB: 通用串行总线</li>
  <li>USB4: 第四代通用串行总线</li>
  <li>UTC: 协调世界时</li>
  <li>VFS: 虚拟文件系统（Virtual Filesystem）</li>
  <li>VM: 虚拟机（Virtual Machine）</li>
  <li>WAI: 世界-智能体接口（World-Agent Interface）</li>
  <li>WAI2: 世界-智能体接口第 2 版</li>
  <li>WAIOS: 硬件不变操作基底</li>
  <li>WAN: 广域网（Wide-Area Network）</li>
  <li>WASI: WebAssembly 系统接口</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU 着色语言</li>
  <li>WLIQKV01: 解聚整数 KV 缓存线帧魔数</li>
  <li>WPP: 世界人口展望（World Population Prospects）</li>
  <li>XNU: macOS 混合内核</li>
  <li>ZC1: 零拷贝第 1 版区段格式</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  存档打印版：<a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML 转 PDF</a> · 确定性与实时跨厂商回执（<code>11 / 11</code> 个文件，经 <code>--verify-replay</code> 完成 SHA-256 校验）：<a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a>（<code>sha256: b2d976cf9ce3a85f...</code>） · 实时三厂商摘要：<a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **核心原则：算力可及性本身就是产品，护城河不是。** 面对 2026 年年中估计 **`83.01 亿`（`8.301 billion`）** 全球人口（`UN WPP 2024`），数十亿台性能强劲的笔记本、台式机、工作站与边缘模组闲置在单一厂商软件孤岛之后，而集中式数据中心却因硬件供应瓶颈与每台服务器 `2.5 kW` 的专用化门槛对前沿推理实行配给。Open Interface Engineering 构建**计算 RAID**，使自有硬件无条件归其所有者保有，将默认拒绝的能力沙箱（`seL4` 保护域与 `WASI` 胶囊）作为调度的唯一单元而非主机 root 权限，并在适用代数校验或奇偶校验的场景下，使跨越竞争芯片制造商的容错执行仅消耗单次运行能量的 **`1.006×` 至 `1.503×`**，而非 **`5.000×`** 的蛮力拜占庭复制。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

将异构计算机汇集成一个可靠、高吞吐的计算池，在历史上反复受挫于两个相反极端：当细粒度缺页异常或脉动激活跨越比封装内连线慢 `250×` 至 `14,124×` 的局域网互连时，透明单一系统映像（`SSI`）内核立即崩溃；而朴素拜占庭容错（`BFT`）将计算能耗乘以 `2f + 1`（$f = 2$ 时为 `5.0×`），且在 `1-4 ULP` 的跨厂商浮点漂移下彻底失效。另一方面，密码学外包（`FHE` 与 `zkML`）将证明者能耗推高 **$10^3\times$ 至 $10^5\times$**，使日常隐私计算在经济上遥不可及。

本研究形式化并实证验证了**面向液态硅基的计算 RAID**：一种将经典存储阵列冗余概念（`RAID 0`、`RAID 1`、`RAID 5`、`RAID 6`、后台 `Scrub` 与 `Hot Spare` 故障切换）映射到精确整数计算态射（$H_{\text{proc}} = 0$）上的能力沙箱化体系。我们将合成 `TDP × 利用率` 估算（`Phase 0` 遥测升级）与固定测试字符串（`"mill-core-step-canonical"`）替换为横跨三种物理硅基架构的**实时多厂商硬件执行（`Phase 1`）**，涵盖 **`Apple M3 Ultra`**（`arm64` macOS，通过 `macmon pipe` 获取无根权限 `IOReport`）、**`AMD Ryzen AI Max+ 395`**（`x86_64` Linux，`RAPL` `energy_uj` + `amdgpu` hwmon）与 **`Intel Core i9-13900H`**（`x86_64` Linux，`RAPL` `energy_uj`）。全部五组被测负载（`W1` 规范 `(3,4,5)` 与持续 `8` 三元组毕达哥拉斯 Givens 蝶形运算、`W2` `512×512` `int8`/三值 `GEMM`、`W3` `4096` 规模分块 `GEMM` 与 `W4` `64` 词元自回归解码）在三家芯片商上均输出 **100% 相同的 `SHA-256` 与 `BLAKE3` 摘要**，同时能效胜出者在不同负载形态间发生 **`4.4×` 至 `6.0×`** 的翻转。在每项假说 **`10,000` 次确定性故障注入试验（`H0` 至 `H4` 加负对照）** 中：递进 `Compare-3 -> 3-of-5` 仲裁（`H0`）相对 `Always-5` 节省 **`39.90%` 同构 / `72.89%` 按焦耳排序的异构能量**（漏检故障 `0 / 10,000`）；Reed-Solomon `MDS` 编码 `GEMM`（`H1`）仅以 `5` 副本镜像能量的 **`0.301×`（$K=8, N=12$）与 `0.400×`（$K=4, N=8$）** 运行（漏检拜占庭或擦除损坏 `0 / 10,000`）；提交后秘密种子 Freivalds 校验（`H2`）以 **`1.0057×`**（$n = 4096$）的单次运行能量捕获 **`10,000 / 10,000`（`100%`）** 欺骗固定向量 Huang-Abraham `ABFT`（`100%` 假接受）的零空间伪造矩阵；能力大小感知的 `LP` 条带化（`H3`）解释了宽松容量下 `mac-ssi` 的 `40 -> 22 tok/s` `3` 节点降速现象，并在紧截止期下相对均分条带化节省 **`45.02%` 能量（完工时间提速 `2.53×`）**；单芯片 `1.5×` 冲击（`H4`）严格遵循精确的 $1 + 0.5/N$ 计算池界限（$N = 5$ 时为 **`+10.00%`**，对比单芯片 `+50.0%`，摘要保持 `100%` 不变）；而 `7` 步有序策略编译器将 **`10,000 / 10,000`** 含分支解析器/提交核严格路由至 `parity_eligible = false`。

| 标签 | 认识论与遥测范围（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`） |
| :--- | :--- |
| **实测（实时机群 / Measured (Live Fleet)）** | Open Interface Engineering 附带密码学摘要（`SHA-256` + `BLAKE3`）的可复现执行。本研究中的硬件遥测严格属于 `reported_j`（`Apple M3 Ultra` 上通过 `macmon pipe` 采集的 `macOS` 无根权限 `IOReport`；`AMD Zen 5` 与 `Intel Core i9-13900H` 上通过 `Linux` `powercap` `intel-rapl:0/energy_uj` 与 `amdgpu` hwmon 采集），绝不与外部直流分流器 `measured_j`（`Jetson Thor` 上的 `TI INA238`）、`SPICE` 模型 `est_j` 或 `unmetered` 软件重放相加或混同。 |
| **文献报道（Literature / Reported）** | 外部作者在其各自测试平台上发表的同行评审系统、容错或电路测量结果（`uBFT`、`Chop Chop`、`Contagion`、`HeteroMosaic`、`ParaVerser`、`MEEK`、`CENTAUR`、`Occamy`）。 |
| **厂商公开（Company-reported）** | 厂商披露的硅片规格、定价或机架功率包络（`Apple`、`AMD` / `Taalas`、`Marvell` / `Penguin Solutions`），当一手披露缺失细节时明确标注未核验的非正式宣称。 |
| **推演预测（Projection）** | 基于明确陈述参数的解析缩放界限（例如 `Apple M6` 代际性能提升或 `UN WPP 2024` 2026 年中人口分母）。 |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. 所有权、能力边界与四十年单一系统映像的教训

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 为何算力可及性胜过人为护城河，以及隐私数据如何改变成本方程

将算力编排当作专有收租层，是在重演云端锁定的核心错误：用户交出硬件与私有上下文的控制权，只为回租批处理端点。在液态硅基架构下，**算力可及性本身就是产品，护城河不是**：

1. **自有硬件置于本地所有者主权之下。** 加入家庭、实验室、企业或公共计算池绝不让渡 root 凭据或环境 `POSIX` 文件系统可见性。每个参与者均保留单方面即时撤销权（`revoke_cdt_and_zeroize`）。
2. **默认拒绝的能力沙箱是调度的唯一单元。** 工作负载仅以有界 `64` 字节 `LIQB1`（[`/papers/liquid-language/`](/papers/liquid-language/)）或 `WAIOS-SLS-ZC1`（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）态射的形式抵达，运行于 `seL4` 保护域（输入区段 `perms = "r"`，零环境网络套接字）或确定性 `wasm32-wasip1` 胶囊之中。
3. **坦诚面对隐私数据热力学（`$10^3\times$-$10^5\times$` 密码学税对比 `~1.01×` 本地先验后算）。** 当输入公开或在所有者可信本地机群（如工作室的 Mac 与 Linux 工作站）内共享时，作业可通过 `MDS` 奇偶校验或递进仲裁自由分片跨节点执行。而当输入包含敏感个人、临床或 `BCI` 感觉状态（[`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)）时，将原始分片外包给不可信第三方节点会泄露明文，而把稠密 `GEMM` 塞进全同态加密（`FHE`）或零知识机器学习证明（`zkML`）则会使能耗与延迟暴涨 **$10^3\times$ 至 $10^5\times$** [1]。计算 RAID 坦率划定而非掩盖这一边界：私有负载驻留在所有者控制的硬件上（使用经 `CAS` 拉取的公共权重或公共 Mill Core），并依托本地 `~1.01×` Freivalds 清洗或可信飞地能力隔离，而非在不可信节点上白白烧掉 `10,000×` 的证明者焦耳。

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 历史审计：九代单一系统映像（`SSI`）与计算池架构（`1985-2026`）

在设计分布式计算池之前，必须诚实面对五十年操作系统史的经验教训。所有试图让独立计算机假装通过商用连线共享均匀纳秒级 RAM 的系统，都撞上了同一堵物理墙；而所有存续下来的系统，都尊重显式的耦合边界：

| 系统与年代 | 架构机制 | 成功之处 | 停滞原因或其物理边界所在 |
| :--- | :--- | :--- | :--- |
| **`MOSIX`**（`1985-2018`）[2] | 内核级透明 UNIX/Linux 进程迁移（`fork` + 动态负载均衡） | 粗粒度 CPU 密集型批处理进程可在大学集群间顺畅迁移 | 共享内存线程、`mmap` 区域、GPU 上下文与活动 `IPC` 套接字将进程钉死在宿主节点 |
| **`Sprite`**（`UC Berkeley`，`1988`）[3] | 共享网络文件系统 + 桌面工作站空闲期进程驱逐/迁移 | 配合快速远程文件缓存成功收割闲置工作站周期 | 每次远程系统调用都回传给宿主工作站，在 I/O 密集负载下引发协调器瓶颈 |
| **`Amoeba`**（`1990`）[4] | 微内核 + 密码学能力对象 + 共享机架处理器池 | 清晰的能力安全模型（`port + rights + random check field`）与高速 `RPC` | 要求放弃既有 `POSIX` 应用；缺少零拷贝加速器内存或代数容错编码 |
| **`Plan 9`**（`Bell Labs`，`1990-1995`）[5] | 每进程命名空间通过 `9P` 挂载远程 `CPU`、存储与设备服务器 | 凭借显式分布理念延续至 Linux 命名空间与 `WASI` | 从未尝试内核下张量分片、GPU 工作集规划或拜占庭硅片校验 |
| **`Kerrighed` / `OpenSSI`**（`2001-2010`）[6] | 完整单 Linux 内核幻象（`PID`、`IPC`、软件缺页 `DSM`） | 将未修改的多进程脚本当作单台虚拟机运行 | 在沉重的 Linux 内核补丁维护成本与以太网上 `4 KB` 缺页乒乓（`伪共享`）中崩溃 |
| **`SGI Altix`**（`NUMAlink`，`2003-2011`） | 跨越数百插槽的专有硬件缓存一致性 `ccNUMA` 互联织网 | 为 `HPC` 共享内存程序提供亚微秒级远程缓存行加载 | 极其高昂的专有织网成本，且**零故障隔离**：单次不可恢复的 `ECC` 或内核故障即可拖垮整套多机架 `SSI` |
| **`HTCondor`**（`1988-至今`）[7] | ClassAd 能力匹配 + 跨闲置机器的整作业检查点/迁移 | 在国家实验室粗粒度独立作业上保持 `38` 年生产寿命 | 调度整份作业（`分钟至小时`），不适用于亚秒级交互推理或编码矩阵分块 |
| **`BOINC`**（`2004-至今`）[8] | 采用冗余多主机复制（`Compare-2/3`）的全球志愿计算池 | 在数百万台主机上验证了不可信消费级硬件池化的可行性 | 局限于易并行任务；IEEE-754 浮点差异迫使采用模糊的临时校验器（`同构冗余`） |
| **`mac-ssi`**（`OpenIE`，`2026`，`Measured`） | `ssi run` 整进程派发；`ssi serve` Metal 工作集分片规划器（`75%-93%` `RAM`）；`ssi-memory` `SIGBUS` `MOESI` `DSM`；`g52` 单节点 Metal 引擎 | `608 GB` `4`-Mac 池；`120B-Q3` 达 **`40 tok/s`（`1` 节点 `M3 Ultra`）** 与 `22 tok/s`（`3` 节点）；`MOESI` `DSM` 硬件实测 **`177 MB/s`**；`g52` `DSA` 单节点内核速率 | 实证表明将可装入 `1` 个节点的 `66 GB` 模型跨 `3` 节点分片反而损失 **`45%` 速度（`40 -> 22 tok/s`）**，且 `177 MB/s` `TCP` `DSM` 比 `2.5 TB/s` `UltraFusion` 慢 **`14,124×`** |

历史裁决清晰无误：**`mac-ssi` 的 `g52` 单节点 Metal 引擎与 `ssi run` 粗粒度放置之所以成功，与 `Plan 9`、`HTCondor` 和 `BOINC` 成功出于完全相同的物理原因；而将单节点可容纳的模型朴素跨 3 节点流水线分片之所以降速，与 `Kerrighed` 缺页 `DSM` 停滞出于完全相同的物理原因。** 互连物理定律禁止把一条 `10 GB/s` 的线缆当作 `2,500 GB/s` 的硅片内总线使用。

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. 计算 RAID 矩阵、粒度边界与自由实施边界

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 将存储 RAID 映射至精确环计算态射

经典存储 RAID（Patterson、Gibson 与 Katz，1988 [9]）用遵循显式条带化、镜像、奇偶校验与清洗规则的廉价磁盘阵列取代了单台昂贵的大型机磁盘。将 RAID 从被动字节块推广到主动**计算态射** $y = F(x)$，需要液态硅基（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）确立的一项根本前提：**精确整数/有理数环（$H_{\text{proc}} = 0$）**，从而使独立硅片厂商在相同输入下产生逐比特完全一致的输出。只要 $H_{\text{proc}} = 0$ 成立，便自然浮现出六个清晰的**计算 RAID** 等级（`图 1`）：

| 计算 RAID 等级 | 存储类比 | 基于 $H_{\text{proc}} = 0$ 态射的计算机制 | 拜占庭 / 掉队节点容错 | 相对 `1×` 单次运行的名义计算能耗 | 适用核函数类别 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *能力 `LP` 条带* | 块条带化 | 通过线性规划 $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ 划分独立分块/批次 $x_i$ | $f = 0$（截止期与内存溢出加速器；可与 `Scrub` 或 `RAID 5` 配对） | 本地 `1.00×`；紧截止期 $D$ 下 `1.05×`（比均分低 `45.0%`） | 数据并行分块、批处理预填充，或超出单机工作集的模型（$W_{\text{mem}} > M_1$） |
| **`RAID 1`** · *递进仲裁* | 磁盘镜像 | 跨 `3` 家不同厂商执行 `Compare-3`；仅在摘要不一致时升级至 `3-of-5`（`resolve_bft_quorum_5`） | 修复 $f = 2$ 个任意/合谋拜占庭故障（`2f + 1 = 5` 节点池） | **`3.005×`**（相对 `5.0×` `Always-5` 节省 `39.9%` 同构 / **`72.9%` 异构**） | **通用**于所有确定性核函数，包括含分支解析器、`SAT`/`LRAT` 门控与 `seL4` 提交 |
| **`RAID 5`** · *`MDS` 编码奇偶校验* | 单/多奇偶校验条带 | 在 $\mathbb{F}_{2^{61}-1}$ 上进行系统化 Reed-Solomon / Cauchy `MDS` 行分块编码 $N = K + 2f$ [10, 11] + Berlekamp-Welch 解码 [12] | `0` 次重试修复 $f$ 个未知位置拜占庭损坏**或** $2f$ 个掉队节点擦除 | $f = 2$ 时 **`1.503×`**（$K=8,N=12$）至 **`2.002×`**（$K=4,N=8$） | 线性与双线性算子（`int8` / 三值 `GEMM`、卷积、`KV` 投影；$\deg = 1$） |
| **`RAID 6`** · *Lagrange `LCC`* | 双/广义多项式奇偶校验 | `Lagrange 编码计算` [13]，在 $N \ge (K-1)\deg + S + 2A + 1$ 个点上求值 $\deg$ 次多项式 $F$ | 同时修复 $A$ 个拜占庭敌手**与** $S$ 个掉队节点 | $K=4, \deg=2, A=2, S=0$（$N = 11$）时为 **`2.750×`** | 有界次数多项式核函数（$\deg = 2$ 二次范数/双线性型；$\deg \ge 3$ 时切换回 `RAID 1`） |
| **`Scrub`** · *秘密种子 Freivalds* | 后台介质清洗 | 单工作节点计算 $C = AB$；验证器用 $2f+1$ 个提交后秘密种子检验 $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ [14] | 以概率 $1 - (2^{61}-1)^{-(2f+1)}$ 捕获**任意**伪造矩阵，失败时升级 | $p_{\text{fault}} = 10^{-3}$ 下 **`1.0057×`**（$n = 4096$）至 **`1.031×`**（$n = 512$） | 计算重、验证轻的非对称任务（`GEMM`、`SAT`->`LRAT`、综合->`CEGIS` 见证校验） |
| **`Hot Spare`** · *`CAS` 重放与护盾* | 热备盘重建 | 内容寻址 `BLAKE3` `WAIOS-SLS-ZC1` 区段（`2.92 ns` 绑定）+ $1 + (\alpha - 1)/N$ 异构计算池替代 | 跨 `ARM64` 与 `x86_64` 节点的瞬时无状态故障切换 | `0` 待机计算；`1 + 0.5/N` 机群方差护盾 | 无状态/检查点化的 Mill Core、固化 `SLS` 技能与解聚 `WLIQKV01` 缓存 |

![图 1：计算 RAID 分类体系、能耗倍率与四级执行粒度](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 四级耦合粒度原则（`指令 / 核函数 / 函数 / 程序`）

计算 RAID 原语究竟是胜出还是退化，受四个物理粒度上算术运算量与互连传输量之比的支配：

1. **第 1 级：指令 / 缓存行 / 缺页 `DSM`（`< 1 ns` 计算对比 `10-200 µs` 线缆故障）：** 一台 `Apple M3 Ultra` 通过封装内 `UltraFusion` 中介层传输数据的带宽高达 **`2,500 GB/s`**（`2.5 TB/s`）。直连 `Thunderbolt 5`（`TB5`）线缆提供 `80 Gbps`（双向各 **`10 GB/s`**，即 **`250×` 带宽断崖**），`USB4`（`30 Gbps`）提供 **`3.75 GB/s`**（`667×` 断崖），而 `mac-ssi` 基于 `IP`/`TCP` 的 `SIGBUS` `MOESI` 缺页 `DSM` 仅达到 **`177 MB/s`**（比 **`UltraFusion` 低 `14,124×`**）。因此，指令级容错必须严格留在片上通过 `6` 通道 `RRNS` 模数 $\{241, 247, 251, 253, 255, 256\}$ 实现（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)），绝不可跨越网络套接字。
2. **第 2 级：粗粒度算子核函数（`n >= 4096` `GEMM` 分块或容量溢出层）：** 一个 $n \times n$ `GEMM` 在 $3n^2$ 字节上执行 $2n^3$ 次运算（$O(n)$ 算术强度）。当模型已经能装入单台主机的 GPU 工作集时，跨 `TB5` 或 `USB4` 分片既损速度又费能量（`mac-ssi` `120B-Q3` `40 -> 22 tok/s`）；但当发生**内存容量溢出**（$W_{\text{mem}} > M_1$，如跨 `608 GB` 运行 `400B-600B` 模型）或遇到**紧延迟截止期**（$D < W / r_1$）需要并行分块吞吐并配合 `Scrub`（`Freivalds`）或 `RAID 5`（`MDS` 奇偶校验）时，分片则取得决定性胜出。
3. **第 3 级：能力函数 / 技能态射（`LIQB1` / `WAIOS-SLS-ZC1` 沙箱）：** 在 `seL4` 保护域或 `WASI` 胶囊内执行的自包含态射（`64 B` 至 `256 KB` 输入、`32 B` `BLAKE3` 回执）是 `RAID 1` 递进仲裁、$K = 4$ 推测延续与 `Hot Spare` 跨 ISA 重放的**首要甜区**。
4. **第 4 级：整程序 / 批处理工作单元（`ssi run`、`HTCondor`、`BOINC`）：** 零执行期网络栅栏；将整份作业放置到能耗最低的闲置主机上几乎不产生互连开销。

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 自由实施（`FTO`）边界：存储/服务器 `RAIS` 对比代数编码计算

清晰的技术与法律界线将存储/设备服务器冗余与代数计算 RAID 区分开来：

- **存储与虚拟服务器设备冗余（`RAIS`）：** 授权专利 `US 12,710,880 B2` 及延续申请 `US 2026/0377069 A1`（受让人 *Deeply Human Inc.*，“独立服务器冗余阵列”）针对的是在网络附加服务器设备之间分布并重构**已存储的数据块、虚拟服务器状态卷与存储控制器奇偶校验条带**，作为磁盘级 RAID 的硬件/存储故障切换替代方案。
- **基于精确环态射的代数计算 RAID：** 本研究中的任何原语均不条带化被动磁盘卷或虚拟机块镜像。相反，计算 RAID 直接立足于**数十年历史且已进入公有领域的数学与计算机科学基础**：随机化多项式恒等矩阵验证（`Freivalds`, `1979` [14]）、有限域多项式插值与错误定位解码（`Reed & Solomon`, `1960` [10]；`Berlekamp & Welch`, `1986` [12]）、矩阵校验和 `ABFT`（`Huang & Abraham`, `1984` [15]）、MDS 编码分布式线性代数（`Lee et al.`, `2018` [11]）、`Lagrange 编码计算`（`Yu et al.`, `2019` [13]）以及经形式化验证的能力微内核（`seL4`, `Klein et al.`, `2009` [16]）。在带有 `BLAKE3` 回执校验与兰道尔能量调度的无状态能力有界态射上运行，占据了一个正交且根植于现有公知技术的数学领域。

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. 热力学选择准则、交叉不等式与 7 步策略编译器

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 兰道尔倍数目标（`方程 1-2`）与三条精确交叉不等式

为在无任意启发式规则的情况下排序容错方案，每一个满足目标故障/掉队契约 $(f, S)$ 与机密性边界 $\mathcal{C}$ 的候选方案 $s$，均按其相对于 `CODATA 2022` 室温（`300 K`）热力学比特提交下界（$k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$）[17] 的无量纲**兰道尔倍数** $\Lambda_s$ 来定价：

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

其中 $B$ 表示提交给调用方的有效输出比特数，$E_s$ 为单一齐次遥测类别（`measured_j`、`reported_j` 或 `est_j`）下方案 $s$ 的总期望能耗。在满足残余漏检故障上限 $\varepsilon_{\text{accept}}$ 与延迟截止期 $D$ 的有效方案 $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ 中，最优方案 $s^*$ 求解：

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

求解方程 `(2)` 可得出**三条闭式交叉不等式**（`/data/liquid-raid/policy-compiler-and-landauer.json`）：

1. **不等式 1：只要存在廉价的非对称验证，先算后验（`Scrub`）便严格优于编码奇偶校验（`RAID 5`）：**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   对于 $n = 4096$、$f = 2$ 与 $p_{\text{fault}} = 10^{-3}$ 的 $n \times n$ `GEMM`，$(2f+1) = 5$ 次 Freivalds 校验耗费 $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$，加上 $0.002 E_{\text{single}}$ 期望恢复能耗 = **`1.0057×`**，比 $K = 8, N = 12$ `MDS`（`1.503×`）低 **`33.1%`**，比静态 `5` 副本镜像（`5.000×`）低 **`79.89%`**。
2. **不等式 2：当验证需要重新求值且多项式次数 $\deg$ 较小时，编码奇偶校验（`RAID 5` / `RAID 6` `LCC`）优于递进镜像（`RAID 1`）：**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   当不存在亚立方验证器时（例如矩阵-向量流或输出校验等价于完整求值的多层多项式块），线性 `MDS`（$\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times$-$2.00\times$）与二次 `LCC`（$\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$）击败 `Compare-3 -> 5`（`3.005×`），而三次及以上多项式（$\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$）与非多项式分支则交叉切换至 **`RAID 1` 递进镜像**。
3. **不等式 3：能力 `LP` 条带化（`RAID 0`）仅在容量溢出或紧截止期时激活：**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   由于 $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$，当节点 $1$ 已经拥有最低 $e_{\text{comp},1}$ 且满足截止期 $D$ 时，跨越 $e_{\text{move},i} > 0$ 的远程链路进行条带化**绝不可能**降低无约束能耗。

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 七步有序策略编译器（`契约 -> 能量 -> 延迟 -> 供给`）

运行时通过一条确定性 `7` 步词典序流水线编译每个 `.liq` 或 `WAIOS-SLS-ZC1` 核描述符，强制执行严格优先级顺序（**`1. 契约与能力 -> 2. 能量 -> 3. 延迟 -> 4. 供给`**）：

1. **第 1 步（`契约 / 能力门`）：** 校验显式 `seL4` `CapDL` 或 `WASI` 资源界限；立即拒绝环境 `POSIX` 权限（`admitted = false`）。
2. **第 2 步（`精确环确定性门`）：** 检查 $H_{\text{proc}} = 0$。具有 `ULP` 结合律漂移的浮点核无法使用精确跨厂商哈希投票，会被钉选至单架构执行或区间界限（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。
3. **第 3 步（`机密性门`）：** 若输入带有私有/敏感标签，禁止不可信外部分片；选择本地自有硬件 `Scrub`（`~1.01×`），除非显式授权 `FHE`/`zkML` 预算（$10^3$-$10^5\times$）。
4. **第 4 步（`代数线性度与奇偶校验资格门`）：** 检查 AST 分支熵与多项式次数。任何数据依赖分支（`if`、钳位、查找表控制流、分词器合并、`SAT`/`LRAT` 步进）均强制设置 **`parity_eligible = false`**，无条件排除 `RAID 5` 与 `RAID 6`。
5. **第 5 步（`兰道尔能量最小化`）：** 在通过第 1-4 步的所有方案中，选取最小化 $\Lambda_s$ 的 $s^*$（`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `递进 Compare-3->5` $<$ `静态 Always-5`）。
6. **第 6 步（`截止期 LP 条带化`）：** 求解不等式 3（`solve_capability_lp`），严格按 $e_{\text{comp},i} + e_{\text{move},i}$ 升序唤醒远程节点，仅唤醒至满足 $D$ 与 $M_i$ 为止。
7. **第 7 步（`多厂商供给与热备多样性`）：** 将不同硅片厂商（`Apple`、`AMD`、`Intel`、`NVIDIA`、`Qualcomm`）分配至独立的仲裁槽位，使任何关联微架构勘误或单一芯片供给冲击都不会危及计算池。

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. 实时三厂商硬件执行（`Phase 0` 遥测与 `Phase 1` 摘要）

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 在实时机群硬件上替换 `TDP × 利用率`（`Phase 0`）与固定测试字符串（`Phase 1`）

先前的初步集群估算常通过 `TDP × 利用率` 近似能量，并在 `ucb-silicon` 中使用确定性固定字符串（`"mill-core-step-canonical"`）测试独立的 `#![no_std]` 仲裁组合子。为同时补齐这两项缺口：

- **`Phase 0`（无根权限硬件计数器遥测）：** 在 `macOS arm64` 上，我们的测试框架通过 `macmon pipe` 无根权限流式采集 `100 ms` `IOReport` 硬件能量遥测（`chip_power`、`cpu_power`、`gpu_power`、`sys_power` -> `reported_j`）。在 `Linux x86_64` 上，它在核函数执行前后从 `/sys/class/powercap/intel-rapl:0/energy_uj` 读取精确的硬件封装微焦耳计数器，并配合 `25 ms` `/sys/class/hwmon/*/power1_average` `amdgpu` 遥测（`reported_j`），退出时清理 `/tmp` 中的所有临时编译产物。
- **`Phase 1`（实时三厂商 `W1`-`W4` 执行与仲裁）：** 于 `2026-12-03 UTC`，完全相同的 C11 整数核函数（`-O3`，`Apple clang 21.0.0` 原生 `ARM64 NEON` 对比 `Ubuntu clang 21.1.8` `x86_64 AVX2`）通过 `SSH` 在来自三家竞争硅片厂商的三台物理机器上实时执行（`/data/liquid-raid/live-cross-vendor-digests.json`）：
  1. **厂商 1（`Apple`）：** `Apple M3 Ultra` 工作站主机（`Darwin 27.2.0 arm64`，**`Apple M3 Ultra`**，`256 GiB` `UMA`）。
  2. **厂商 2（`AMD`）：** `framework-128gb-0001`（`Linux 7.0.0-44-generic x86_64`，**`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**，`128 GiB`）。
  3. **厂商 3（`Intel`）：** `djc-asus-rog`（`Linux 7.0.0-43-generic x86_64`，**`13th Gen Intel Core i9-13900H`**）。

| 实时负载（`Phase 1`） | `Apple M3 Ultra`（`arm64` `IOReport` `reported_j`） | `AMD Ryzen AI Max+ 395`（`x86_64` `RAPL` `reported_j`） | `Intel Core i9-13900H`（`x86_64` `RAPL` `reported_j`） | 实时三厂商一致 `BLAKE3` 与 `SHA-256`（`0` 比特漂移） |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` 规范 `(3,4,5)` 蝶形运算**（`dim = 4096`，`12` 层，`32 KB`） | **`0.027 ms`**（`0.0028 J` `reported_j`） | `0.095 ms`（`0.0888 J` `reported_j`） | `0.075 ms`（`0.1182 J` `reported_j`） | `BLAKE3`：`bd46d6925ab260c7...` · `SHA-256`：`e9a284015ea76a99...`（**3/3 + Python 精确一致**） |
| **`W1` 持续 `8` 三元组蝶形运算**（`dim = 4096`，`25,000` 次链式通道） | **`906.69 ms`**（**`99.31 J`**，`3.97 mJ/pass`） | `5,737.56 ms`（`331.15 J`，`13.25 mJ/pass`） | `5,509.07 ms`（`307.61 J`，`12.30 mJ/pass`） | `BLAKE3`：`8211a656f4e2e71d...` · `SHA-256`：`572ddcff86c5ac60...`（**3/3 精确一致**） |
| **`W2` `Int8 × 三值 GEMM`**（`n = 512`，`160` 趟，`1.05 MB`） | **`360.31 ms`**（**`37.65 J`**，**`0.235 J/GEMM`**） | `2,822.83 ms`（`224.79 J`，`1.405 J/GEMM`） | `3,092.31 ms`（`105.98 J`，`0.662 J/GEMM`） | `BLAKE3`：`b65079d3e187634f...` · `SHA-256`：`97727dd81e7eefdd...`（**3/3 精确一致**） |
| **`W3` 分块 `Int8 × 三值 GEMM`**（`512 × 4096 × 4096` 分块，`2` 趟，`8.39 MB`） | **`391.41 ms`**（**`37.33 J`**，**`18.66 J/tile`**） | `2,129.22 ms`（`130.59 J`，`65.30 J/tile`） | `2,478.74 ms`（`109.73 J`，`54.86 J/tile`） | `BLAKE3`：`b607557df922a974...` · `SHA-256`：`f15262d9b22491bf...`（**3/3 精确一致**） |
| **`W4` `64` 词元 Mill-Core 解码**（`d = 512`，`vocab = 4096`，`120` 条流 = `7,680` tok） | `8,981.39 ms`（`922.39 J`，`120.1 mJ/tok`） | `5,761.30 ms`（`363.51 J`，`47.3 mJ/tok`） | **`5,167.70 ms`**（**`209.30 J`**，**`27.3 mJ/tok`**） | `BLAKE3`：`18db1da15ca03b7f...` · `SHA-256`：`de87a83f8651ec3a...`（**3/3 精确一致**，词元 `[8,7,7,0,0,9,8,12...]`） |

两项实证结果尤为突出（`图 2`）：

1. **真实三厂商 `3-of-4`（$f = 1$）与 `3-of-5`（$f = 2$）仲裁闭环（`10,000 / 10,000` 次试验）：** 由于 `Apple`、`AMD` 与 `Intel` 在全部五组负载上独立产生完全相同的 `256` 位摘要（且 `W1` 逐通道匹配独立纯 Python 参考实现：`[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`），将这些实时物理厂商摘要直接送入 `resolve_bft_quorum_4`（`3` 家实时厂商 + `1` 个拜占庭故障）与 `resolve_bft_quorum_5`（`3` 家实时厂商 + `2` 个同时合谋或独立的拜占庭故障），在 **`10,000 / 10,000`（`100.0%`）** 次随机槽位排列中全部成功修复，同时 `100%` 拒绝 `2-of-4` 分裂与 `2-of-5` 三重故障越界。
2. **峰值 `TOPS` 在不同负载形态下失效的实时铁证：** `Apple M3 Ultra` 在可 SIMD 矢量化的 `GEMM` 与 `4096` 宽蝶形负载（`W1`-`W3`）上取得 **`5.4×` 至 `7.8×` 的挂钟速度优势**以及 **`3.3×` 至 `6.0×` 更低的 `reported_j`**（`W2` 上 `0.235 J` 对比 `1.405 J`）。然而在 `W4`（严格受限于 `64` 位截断整数除法的单核串行自回归循环）上，高睿频 `x86_64` 核心（`Intel Core i9-13900H` 为 **`209.30 J`**，`AMD Ryzen AI Max+ 395` 为 **`363.51 J`**）却以 **`4.41×` 与 `2.54×` 更低的 `reported_j`** 反超 `M3 Ultra`（`922.39 J`，因仅为一个标量线程保持 `32` 核 `256 GB` `UMA` 封装唤醒就会消耗约 `102.7 W` 芯片功率）。唯有按负载类型索引的实时 `reported_j` / `measured_j` 查找表（而非峰值 `TOPS`）才能将 `W3` 与 `W4` 各自路由至其真正的能量极小值。

![图 2：实时三厂商硬件逐位一致回执与 H0-H4 故障注入基准测试](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. 可证伪评估：`H0`-`H4` 与负对照（各 `10,000` 次试验）

`scripts/liquid-raid/run_computational_raid_experiments.py` 中的每项假说（`master_seed = 20261203`，每方案 `10,000` 次试验，经 `--verify-replay` 验证确定性重放）均检验一道具体的定量门槛：

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` 递进镜像（`Compare-3 -> Escalate-5` 对比 `Always-5`）

在 `5` 厂商池的 $f = 2$ 拜占庭威胁模型下，初始仅运行 `2` 个副本无法抵御合谋攻击，因为两个合谋拜占庭节点可以就伪造摘要达成一致。通过鸽巢算术，初始运行 **`3` 个独立厂商节点（`Compare-3`）** 即可封堵这一漏洞：若 `5` 节点池中至多有 $f = 2$ 个故障节点，则任意 `3` 个意见一致的节点中至少包含 $3 - 2 = 1$ 个诚实节点，从而使 `3` 路全票一致在不产生假接受的前提下精确成立。仅当第 1 阶段观察到分歧时，协调器才唤醒节点 `4` 与 `5` 执行 `resolve_bft_quorum_5`（`/data/liquid-raid/h0-escalating-mirror.json`）：

- **标称 `SDC`（$p_{\text{fault}} = 10^{-3}$）：** 在 `26 / 10,000` 次试验中升级（`3.0052×` 对比 `5.000×` 同构能耗 = **`39.90%` 降幅**，超过 `>= 35%` 门槛；当优先调度焦耳消耗最低的 `3` 台机群主机时，实现 **`72.89%` `reported_j` 降幅** [`1.196 J` 对比 `4.413 J`]），且 **`0 / 10,000` 漏检故障**。
- **敌对 `5%` 合谋 `f = 2` 拜占庭攻击 + $10^{-2}$ 随机故障：** 在 `765 / 10,000` 次试验中升级，仍节省 **`36.94%` 同构**与 **`67.49%` 异构**能量，且 **`0 / 10,000` 漏检故障**。（在 $f = 1$ 非合谋池中，`Compare-2 -> Escalate-3` 仅使用 `2.0022` 个副本 = 比 **`4` 路 `BFT` 低 `49.95%`**，比 `Always-3` 低 `33.26%`。）

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbb-f_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` 编码奇偶校验（$\mathbb{F}_{2^{61}-1}$ 上的 `MDS` 编码整数/三值 `GEMM`）

将 `int8` 激活矩阵 $A$ 划分为 $K$ 个行分块，并在 $N = K + 2f$ 个工作节点（$f = 2$）上求值多项式分片 $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$，使每个工作节点仅计算 `1 / K` 的 `GEMM`。结果返回后，新鲜随机列投影 $r \in \mathbb{F}_{2^{61}-1}^{n}$ 将矩阵伴随式坍缩为一维 Reed-Solomon 码字，通过 Berlekamp-Welch 错误定位（`berlekamp_welch_locate_2_errors`）及精确 Lagrange 插值求解（`/data/liquid-raid/h1-coded-matmul-mds.json`）：

- **`K = 4, N = 8`（$f = 2$ 拜占庭或 $2f = 4$ 掉队节点）：** 消耗 **`2.0020×`** 单次 `GEMM` 运算 = **`5` 副本镜像能量的 `0.4004×`**（节省 `59.96%`，通过 `<= 0.5×` 门槛），在 **`10,000 / 10,000`** 次未知位置拜占庭与 `4` 分片擦除试验中全部恢复精确有符号整数（`0` 漏检损坏）。
- **`K = 8, N = 12`（$f = 2$ 拜占庭或 $2f = 4$ 掉队节点）：** 消耗 **`1.5029×`** 单次 `GEMM` 运算 = **`5` 副本镜像能量的 `0.3006×`**（节省 `69.94%`），同样实现 **`10,000 / 10,000`** 逐位精确恢复（`0` 漏检损坏）。

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` 先算后验（`秘密种子 Freivalds` 对比伪造攻击下的 `Huang-Abraham ABFT`）

经典 Huang-Abraham `ABFT` [15] 使用**固定且公开已知的权重向量** $\mathbf{1} = (1, \dots, 1)^T$ 检查行和与列和。在 `10,000` 次对抗试验（`/data/liquid-raid/h2-freivalds-verify-first.json`）中，攻击者注入同时位于 $\mathbf{1}$ 的左、右零空间内的平衡 $2 \times 2$ 棋盘格扰动（$\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$）：

- **固定向量 Huang-Abraham `ABFT`：** 遭遇 **`10,000 / 10,000`（`100.0%`）假接受**，每一个被篡改的矩阵都静默通过了行和与列和不变量检查。
- **提交后秘密种子 Freivalds（$2f + 1 = 5$ 次检验 $\pmod{2^{61}-1}$）：** 由于 $r^{(1)}, \dots, r^{(5)}$ 是在工作节点提交 $C'$ *之后*才由 CSPRNG 抽取的，敌手欺骗成功的可靠性概率至多为 $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$。秘密种子 Freivalds 捕获 **`10,000 / 10,000`（`100.0%`）** 伪造矩阵（`0` 假接受），在 $n = 4096$ 时仅耗费 **`1.0057×`** 单次运行能量（`M3 Ultra` 上 `18.768 J` 对比 `18.663 J`，比 **`Always-5` 低 `79.89%`**），在 $n = 512$ 时为 **`1.0313×`**（远低于 `1.2×` 门槛）。

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` 能力大小感知 `LP` 条带化对比均分与 `mac-ssi` 实证锚定

跨实测机群 `W3` 速率求解能力 `LP`（本地 `UltraFusion` 主机 `Apple M3 Ultra` 为 `5.110 tiles/s`、`18.663 J/tile`；经 `10 GB/s` `TB5` 的 `Apple M5 Max` 为 `3.450 tiles/s`、`21.820 J/tile`，含 `0.42 J` `TB5` 搬运能耗；经 `30 Gbps` `USB4` 的 `AMD Ryzen AI Max+ 395` 为 `0.939 tiles/s`、`66.247 J/tile`，含 `0.95 J` 搬运能耗；`/data/liquid-raid/h3-lp-capability-striping.json`），同时证实了不等式 3 的两个分支：

1. **宽松截止期（$W = 100$ 分块，$D = 25.0\text{ s} \ge 19.57\text{ s}$）：** `LP` 将 **`100.0%` 分配给 `M3 Ultra`，`0.0%` 分配给远程节点**（`1,866.3 J`），定量解释了为何当 `Super-120B-Q3`（约 `66 GB`）本就可装入单台 `256 GB` Studio 的约 `238 GB` Metal 工作集时，`mac-ssi` `ssi serve` 却从 **`40 tok/s`（`1` 节点 `M3 Ultra`）** 跌至 **`22 tok/s`（`3` 节点 `ggml-rpc`）**。
2. **紧截止期（$W = 100$ 分块，$D = 14.0\text{ s} < 19.57\text{ s}$）：** 单节点执行无法满足 $D$。朴素`均分（Equal-Split）`（每节点 `33.33` 分块）受阻于最慢节点（完工时间 `35.49 s` = **`2.818 tiles/s`**，违背 `14.0 s` `SLA`！）同时消耗 `3,557.7 J`。能力 `LP` 将 `71.54` 分块分配给 `M3 Ultra`、`28.46` 分块分配给 `M5 Max`（`TB5`）、`0.0` 分配给 `USB4` 节点，精确满足 $D = 14.0\text{ s}$（**`7.143 tiles/s` = 比均分下界快 `2.535×`**），耗能仅 **`1,956.1 J`（降低 `45.02%` 能量**；跨 `10,000` 次随机紧截止期试验平均节省 **`44.83%`**，远高于 `> 15%` 门槛）。

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` 单芯片替换护盾与 `10,000` 次含分支负对照

- **`H4`（`1 + 0.5/N` 机群扰动护盾，`/data/liquid-raid/h4-chip-swap-shield.json`）：** 对 `1` 个节点施加 `1.5×` 代际提速或 `1/1.5×`（`0.667×`）降频/供给替换时，单芯片架构（$N = 1$）波动 **`+50.00%` / `-33.33%`**（`>= 30%` 剧烈摆动）。而在一个 $N$ 节点能力条带化液态 RAID 池中，机群容量严格遵循 $1 + (\alpha - 1)/N$：**$N = 3$ 时为 `+16.67%` / `-11.11%`**，**$N = 5$ 时为 `+10.00%` / `-6.67%`**，并保持 **`10,000 / 10,000`（`100.0%`）黄金 `BLAKE3` 摘要不变性**。即便 `Apple M6` 相对 `M5` 预计带来约 `10%-12%` 单核与约 `21%-27%` 多核提升，也仅使 `5` 节点池偏移 `+4.2%-5.4%`，从而化解单一厂商升级勒索。
- **负对照（`含分支核函数奇偶校验排除`）：** 测试 `10,000` 个非线性含分支核函数（`json_wai2_strict_parser`、`sel4_capdl_commit_gate`、`bpe_branch_tokenizer`、`rup_lrat_clause_checker`、`conditional_cinder_rollback`），策略编译器第 4 步对 **`10,000 / 10,000`（`100.0%`）** 设置 **`parity_eligible = false`**（`0` 误路由），而强行将线性奇偶校验 $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ 施加于分段分支算子则在 **`10,000 / 10,000`（`100.0%`）** 次代数检验中全数失败。
- **洁净室规范差分检查与突发性遥测混叠探针：** 将第 5 节扩展至两项结构性证伪探针，同时确认了运行时投票能捕获什么与不能捕获什么：(1) 将独立洁净室 Python/C89 参考预言机（`2,000 / 2,000` 次 `Freivalds` + `K=4,N=8` `LCC` 匹配）与源自 Knight & Leveson [28] 的注入规范级缺陷（`3,000` 次试验）配对，证明运行时 `N=3` 投票会漏掉 **`3,000 / 3,000`（`100%`）** 共享规范共模缺陷（例如差一边界或静默 `i32` 钳位），而 `Spec ⊥ Impl` 差分验证则捕获 **`3,000 / 3,000`（`100%`）**（[`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)）；(2) 仿真一个突发 `2 ms` `120 W` / `18 ms` `15 W` 计算方波（真实能量 `255.0 J`），证明 `10-50 Hz` 轮询（`nvidia-smi` 风格，Yang, Adamek & Armour [29]；`MLPerf Power` [30]；`Hawkeye` [31]；`Gupta et al.` [32]；`Schöne et al.` [33]）遭受高达 **`370.59%` 的混叠误差**，而积分型 `reported_j` 累加器保持在 **`0.0016%`** 以内，`10 kHz` 硬件分流器保持在 **`0.0%`** 以内（[`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)）。

![图 3：兰道尔倍数方案选择、7 步有序策略编译器与后 TOPS 采购准则](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. 后 TOPS 硬件采购准则与 2026 年前沿格局

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 以五轴采购准则取代峰值 `TOPS`

峰值 `TOPS` 忽略了内存驻留、互连断崖、验证开销与空闲封装功耗。计算 RAID 用五个可测量的采购坐标取代峰值 `TOPS`（`图 3`）：

1. **按负载类别划分的每任务已验证焦耳数（$J_{\text{verified}}$）：** 测量在稠密分块（`W3`）与串行控制（`W4`）两类负载上包含 Freivalds/MDS/仲裁验证在内的 `measured_j` 或 `reported_j`。
2. **可用加速器工作集美元单价（`$ / Working-Set GB`）：** 正如 `mac-ssi` 的 `plan_shards` 在硬件上所证实的，macOS Metal 将可用 GPU 缓冲区工作集上限限制为物理 `RAM` 的 `75%-93%` 再减去 `KV` 与暂存余量。采购必须按**可用且不触发 `OOM` 的工作集吉字节**定价，绝非按标称贴纸 `RAM`，并执行精确算术：一台 **`512 GB` `Apple M5 Ultra` Mac Studio（`$22,299`，`厂商公开`）** 的原始内存相当于 **`8` 台 `64 GB` `M5 Pro` Mac mini（`8 × 64 GB = 512 GB`；而 `5 × 64 GB = 320 GB`，并非 `512 GB`）**，同时只要 `350B-450B` 模型能装入单一 `512 GB` `UltraFusion` 封装，便可避免 `7` 条外部 `TB5` `250×` 带宽断崖！
3. **封装内与织网间带宽比及搬运能量（$B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$）：** 对比 `2.5 TB/s` 封装内 `UltraFusion` 与 `10 GB/s` 直连 `TB5`（`RDMA` 需 `hop_limit = 1`，零集线器）以及机架级光学内存池，例如 **`SC26` `Marvell` / `Penguin Solutions` `16 TB` 光子 `CXL` 内存池**（`厂商公开`）。
4. **无根权限遥测与精确环整数吞吐：** 要求具备可访问的 `IOReport`、`RAPL` 或 `INA238` 测量轨，以及不受浮点 `FMA` 非结合性污染的高速 `int8`/`int32`/`int64` 流水线。
5. **跨厂商故障独立性（`>= 3` 家不同硅片制造商）：** 绝不将 `RAID 1` 或 `RAID 5` 仲裁的所有槽位全部部署在单一晶圆代工厂、微架构或编译器后端上。

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 将计算 RAID 置于 2024-2026 年研究与硅基里程碑坐标中

| 2024-2026 年基准 / 系统 | 主要指标与披露类别 | 与计算 RAID 的结构关系 |
| :--- | :--- | :--- |
| **`Taalas HC1`（`AMD` 以 `$2.9B` 收购，2026 年 11 月 17 日）** [18] | `53B` 晶体管、`815 mm²` 光罩、掩模 `ROM` `3/6` 比特权重、`2.5 kW/服务器`（`厂商公开`；非正式 `200 W/芯片` 数字仍**未核验**） | 证明了零取数专用化的物理极限（`~17,000 tok/s`），但牺牲了**全部流动性**（任何权重修改均需重做晶圆掩模）；液态 Mill Core + `RAID` 在通用自有硅片上实现运行时专用化 |
| **`HeteroMosaic`**（`UIUC-ChenLab`, `MICRO 2026`）[19] | 异构加速器镶嵌阵列的架构上界建模（`文献报道`） | 在仿真中确立了理论异构调度上限；计算 RAID 补齐了实时物理 `H_proc = 0` 跨厂商摘要、`TB5`/`USB4` 搬运代价与拜占庭恢复 |
| **`EPFL uBFT`**（`ASPLOS 2023`）[20] 与 **`Chop Chop`**（`OSDI 2024`）[21] | `uBFT`：**`~10 µs`** `RDMA` 尾延迟 BFT 状态机复制；`Chop Chop`：**`43.6M msg/s`** BFT 排序（`3.6 s` 批延迟）（`文献报道`） | 分别在延迟与吞吐极点解决了**共识/消息排序**问题，但仍要求副本执行状态转移 `2f + 1` 次；`RAID 5`（`MDS`）与 `Scrub`（`Freivalds`）将*计算执行*从 `5×` 降至 `1.006×-1.503×` |
| **`Contagion`**（`DISC 2019`）[22] | 无需确定性全局锁、消息采样复杂度为 **`O(log N)`** 的无主概率拜占庭共识（`文献报道`） | 当将 `Compare-3 -> 5` 回执八卦传播扩展到大规模对等节点池时，与 `CALM` 半格传播形成互补并消除协调器瓶颈 |
| **`ParaVerser`**（`2025`）[23] 与 **`MEEK`**（`DAC 2025`）[24] | 多核/异构核心级执行检查（`MEEK`）与并行多样化验证（`ParaVerser`）抵御硅片 `SDC`（`文献报道`） | 通过本地检查核心捕获芯片内 `SDC`；计算 RAID 将检查提升至跨独立芯片商（`Apple + AMD + Intel`）与代数 `GF(2^{61}-1)` 编码层面 |
| **`CENTAUR`**（`IEEE A-SSCC 2025`）[25] 与 **`Occamy`**（`ETH Zürich`, `2024-2025`）[26] | `CENTAUR`：**`38.5 TFLOPS/W`** 混合精度 `CIM` 宏单元；`Occamy`：双芯粒 **`432` 个 `RV32G` 核心** + `HBM2e`（`文献报道`） | 新一代超低 $\Lambda_s$ 计算芯粒与开源 `RISC-V` 众核无需重写 `.liq` 契约即可直接接入计算 RAID 策略编译器的第 5 步与第 7 步 |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. 预注册证伪器（`CRAID-F0`-`CRAID-F6`）与可复现清单

`/data/liquid-raid/` 下的全部 `7` 项预注册证伪器与 `11` 个内容寻址 JSON 产物均可通过 `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` 逐位一致重现（`REPLAY_OK: 11/11`，清单 `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`）：

| 证伪器编号 | 假说与具体反驳门槛 | 实测结果（`10,000` 次试验 / 实时硬件） | 裁定 |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | 跨 `Apple ARM64`、`AMD Zen 5` 与 `Intel x86_64` 的实时 `W1`-`W4` 执行必须达到 `0` 比特一致（`SHA-256` & `BLAKE3`），并修复 `10,000 / 10,000` 次 `3-of-4` 与 `3-of-5` 实时摘要仲裁 | `5 / 5` 实时负载跨 `3` 家厂商 + Python 参考 `0` 比特一致；`10,000 / 10,000` 次 `BFT` 修复；捕获 `IOReport` 与 `RAPL` `reported_j` | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` 在 $f \le 2$ 合谋下必须相对 `Always-5` 节省 `>= 35%` 能量且 `0 / 10,000` 漏检故障 | $p = 10^{-3}$ 下 **`39.90%` 同构**与 **`72.89%` 按焦耳排序**降幅；`5%` 主动合谋下 `36.94%`；`0 / 10,000` 漏检 | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` 编码 `GEMM`（$K=4,N=8$ 与 $K=8,N=12$）必须以 `5` 副本镜像能量的 `<= 0.5×` 运行且 `0 / 10,000` 漏检损坏 | `5` 副本镜像的 **`0.4004×`**（$K=4,N=8$）与 **`0.3006×`**（$K=8,N=12$）；**`0 / 10,000`** 拜占庭或 `4` 擦除失败 | `PASS` |
| **`CRAID-F3`** | `H2` 零空间伪造矩阵必须欺骗固定向量 `ABFT`，同时 `2f+1` 秘密种子 Freivalds 在 `< 1.2×` 能耗下捕获 `10,000 / 10,000` | 固定 `ABFT`：**`10,000 / 10,000` 假接受（`100%`）**；秘密 Freivalds：**`10,000 / 10,000` 捕获**，能耗 **`1.0057×`**（$n=4096$）/ **`1.0313×`**（$n=512$） | `PASS` |
| **`CRAID-F4`** | `H3` 能力 `LP` 必须在宽松 $D$ 下分配 `0` 远程条带，并在紧 $D$ 下超越均分 `> 15%` 能量且获得更高吞吐 | 宽松 $D$ 下 `0%` 远程（诊断 `mac-ssi` `40 -> 22 tok/s`）；紧 $D$ 下相对均分**降低 `45.02%` 能量**（`10k` 扫描均值 `44.83%`）且**吞吐达 `2.535×`** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` 芯片替换必须使 $N=1$ 摆动 `>= 30%`，同时将 $N=3, 5$ 约束在 $1 + (\alpha - 1)/N$ 并保持 `100%` 摘要不变性 | $N=1$：`+50.0% / -33.3%`；$N=3$：**`+16.67% / -11.11%`**；$N=5$：**`+10.00% / -6.67%`**；**`10,000 / 10,000` 精确 `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | 负对照：`7` 步编译器必须将 `10,000 / 10,000` 含分支解析器/提交核路由至 `parity_eligible = false` | **`0 / 10,000` 误路由**（`100%` `parity_eligible = false`）；强行施加线性奇偶校验在 `10,000 / 10,000` 次代数检验中失败 | `PASS` |

| 产物路径（`/data/liquid-raid/`） | 大小（`B`） | `SHA-256` 前缀 | 科学与硬件内容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | 实时 `SSH` 硬件回执（`Apple M3 Ultra`、`AMD Ryzen AI Max+ 395`、`Intel Core i9-13900H`）、`IOReport`/`RAPL` `reported_j`、`10,000` 次 `3-of-4` 与 `3-of-5` 实时摘要仲裁 |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` 对比 `Always-5`（`39.90%` 同构 / `72.89%` 异构节省，`0 / 10,000` 漏检） |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | $\mathbb{F}_{2^{61}-1}$ 上 `H1` Reed-Solomon `MDS` 编码 `GEMM`（`5` 副本的 `0.3006×` 与 `0.4004×`，Berlekamp-Welch `10,000 / 10,000`） |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` 次零空间伪造矩阵（固定 `ABFT` `100%` 失效对比秘密种子 Freivalds `1.0057×` 下 `100%` 捕获） |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` 能力 `LP` 求解器、`TB5`/`USB4` 搬运能量、`mac-ssi` `40 -> 22 tok/s` 诊断、`10,000` 次紧截止期试验 |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` 跨 $N = 1, 3, 5$ 的 `1.5×` 与 `1/1.5×` 单芯片扰动扫描（`100%` 黄金摘要不变性） |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` 兰道尔倍数 $\Lambda_s$、`3` 条交叉不等式、`7` 步编译器与 `10,000` 次含分支负对照 |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | 已登记于清单 | `2,000` 次洁净室预言机检查 + `3,000` 次 Knight & Leveson 共模 `Spec ⊥ Impl` 证明 |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | 已登记于清单 | `2 ms` `120 W` / `18 ms` `15 W` 混叠（粗粒度轮询 `370.59%` 对比积分计数器 `0.0016%`） |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` 主验证裁定账本（`7 / 7 PASS`） |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | 覆盖全部 `10` 个数据产物的内容寻址 `SHA-256` 与 `BLAKE3` 清单 |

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
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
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
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96-109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
