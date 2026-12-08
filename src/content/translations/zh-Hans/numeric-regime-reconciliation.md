---
title: "反浮点教条与唯浮点教条何处双双失效：四范畴数值准则、脉动分块精确性与 Kulisch 4,352 位能量账本"
deck: "公开修正我们自身在大型机模拟器上的浮点诊断误差，分离跨厂商数值漂移背后的四类编译器与归约根源，对亚比特查找表与硬件浮点运算单元之间的物理缓存驻留交叉点进行基准实测，并将九个精确代数环与 4,352 位 Kulisch 超级累加器融为一体。"
lang: "zh-Hans"
source: "numeric-regime-reconciliation"
complete: true
---

<div id="where-anti-float-and-pro-float-dogmas-fail-a-four-regime-numeric-discipline-systolic-tile-exactness-and-kulisch-4352-bit-energy-ledgers" class="anchor-alias" aria-hidden="true"></div>

*修订版 e1f71e37，2026年12月1日。交互式桥接图谱：[/hardware-constellation/](/hardware-constellation/)。数据与代码：[research.openie.dev/data/](/data/) · [指令集无关计算（Instruction-Set-Agnostic Computing）](/papers/isa-agnostic-computing/)。*

> **2026年12月8日更正。** 本文为 `Apple M3 Ultra` 给出的能耗数值，是操作系统对单个进程的中央处理器（CPU）能耗的估计，不包含其他任何部分。不能按此成立的数值已标为撤回。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

系统工程与机器学习界在数值格式选择上往往分裂为两种针锋相对的教条。*唯浮点教条（pro-float dogma）*把未固定归约顺序的 16 位与 32 位浮点库当作放之四海而皆准的默认选项，即便受内存带宽限制的单流推理因动态随机存取存储器（`DRAM`）传输而严重停顿，或非结合的并行归约在不同厂商芯片之间悄然分叉并污染跨尺度能量账本，也依然照用不误。相反，*反浮点教条（anti-float dogma）*则由跨厂商归约漂移过度外推，错误地断言电气和电子工程师协会第 754 号标准（`IEEE-754`）的 `binary32`（`f32`）与 `binary64`（`f64`）算术在本质上具有非确定性，或者相对于定点整数和基数 3 三值查找表已经过时。

本文从硅晶体管门级物理、构造性形式化证明以及跨平台硬件功率实测三个维度同时批驳这两种极端观点。我们首先做出一项坦诚的自我修正：此前在十一目标平台 `waiOS-H32` 严苛测试中，于大端序 `s390x` 上观测到的表面 `f32` 坍缩（`3.76 × 10^-6`），根源并非 `IEEE-754` 标准，而是 2020 年版 `qemu-s390x 5.1.0` 的一处向量寄存器别名缺陷；事实上，全部 `10 / 10` 个符合标准的物理与模拟架构均给出了完全一致的 16 位有效数字 `f32` 结果 `0.9999399566476458`，末位单位（`ULP`）误差为 `0`。接着，我们证明为何单靠定点 `Q24`（`i64`）无法覆盖 `616` 个十进制数量级的动态范围（它会将 `256 / 256` 个微小的 `AdamW` 二阶矩更新 $g^2 \sim 10^{-15}$ 全部冲刷为零，且需要 `4,096` 个 Wallace 乘法器位门，而 `f32` 仅需 `576` 个），并精确测绘出 `0.461` 比特/权重（`BPW`）`Block64` 6 位查找表（`LUT6`，`15.1` KB）内核与固定顺序 `f32` 单指令多数据（`SIMD`）浮点运算单元（`FPU`，`1.05` MB）执行之间的硬件交叉点：在配备 `1` MB 二级缓存的 `NVIDIA`（`Blackwell` 架构）`Jetson Thor` 上，当 `Batch = 1` 时，`LUT6` 在**速度上胜出 `1.22×`**，并在 **Texas Instruments（`TI`）电源轨分流器（`INA238`）`measured_j` 上胜出 `1.18×`**；然而只要权重能够驻留于缓存中，或者 `Batch = 64` 摊薄了内存取数开销，纵向向量化的 `[f32; 8]` `SIMD` `FPU` 执行就会反过来在**速度上以 `1.66×-4.75×`**、在**焦耳能耗上以 `1.64×-4.65×`** 击败 `LUT6`，同时保持跨架构 `0` `ULP` 漂移（`BLAKE3 = 1407af321ff786af...`）。最后，我们建立了无选择公理的 `Lean 4.36.0` 脉动分块精确性上界（$K_{\text{tile}} \le 512 \implies 8{,}258{,}048 < 2^{24}$）、`106` 位免融合乘加（`FMA`）`Dot2` 无误差变换、防止 `-1.0 J` 灾难性相消幻觉的 Ulf Kulisch `4,352` 位（`[u64; 68]`）精确 `binary64` 超级累加器，以及超越基数 3 三值算术的九环代数图谱（`R0` 至 `R8`）。

**通俗阐释**

1. 因为不同芯片给出略有差异的浮点结果就怪罪标准 `float` 和 `double` 数字，实际上是把*编译器捷径与并行加法顺序*同数字格式本身混为一谈了：只要固定加法归约顺序，十种截然不同的处理器家族都会逐位精确地算出同一个 16 位 `f32` 答案（`0.9999399566476458`）；我们此前看到的唯一异常值源于旧版模拟器的一处缺陷，本文对此予以公开更正。
2. 无论是亚比特查找表还是硬件浮点单元，都无法在所有场景下通吃：当 `Batch = 1` 且芯片的高速本地缓存装不下 `f32` 权重时，紧凑的 `LUT6` 查找表占优（在 `Jetson Thor` 上速度快 `1.22×`，板上分流器实测能耗低 `1.18×`）；而只要权重能装进缓存，或者一次批量处理 `64` 个输入，专用 `f32` 浮点硬件就能反超 `1.66×` 至 `4.75×`，并且能让定点 `Q24` `100%` 冲刷归零的微小 `10^-15` 训练梯度保持存活。
3. 通过将矩阵引擎分块深度限制在 `512` 步以内（`8,258,048 < 16,777,216`，从而保证每一个 `32` 位浮点 `FP32` 张量核心部分和都是精确整数）、跨批次纵向向量化 `f32`（`0` `ULP` 漂移）、在 `4,352` 位精确 Kulisch 寄存器（`544` 字节，横跨 `10^-21 J` 至 `10^+120 J` 完全免疫 `-1.0 J` 相消误差）中累加能量收据，并将九个代数环（`R0` 至 `R8`）精准匹配至原生硅执行单元，没有任何加速器硬件会被闲置。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 术语与证据标签

<ul id="terms">
<li>IEEE, ALU, FPU, CPU, GPU, TPU, LPU, NPU, DPU, QPU, MCU, FPGA, CGRA, ASIC, PIM：电气和电子工程师协会（`IEEE-754`）、算术逻辑单元、浮点运算单元、中央处理器、图形处理器、张量处理器、语言处理器、神经网络处理器、数据处理器、量子处理器、微控制器单元、现场可编程门阵列、粗粒度可重构阵列、专用集成电路，以及存内计算（processing-in-memory）</li>
<li>ULP, RNE, FMA, FTZ, DAZ, NaN, DFP, BFP, OCP, MXFP, MXINT4, MXINT8, FP32, FP16, FP8, BF16, INT8, INT4, Q24：末位单位、向最近偶数舍入、融合乘加、冲刷为零（flush-to-zero）、非正规数视为零（denormals-are-zero）、非数值、十进制浮点数、块浮点数、开放计算项目（Open Compute Project）、微缩放浮点数、4 位与 8 位微缩放整数、32 位、16 位与 8 位二进制浮点数、Brain Floating Point 16、8 位与 4 位有符号整数，以及有符号 40.24 定点环</li>
<li>ISA, SIMD, AVX, SSE, NEON, SVE, SME, AMX, RVV, LSX, VSX, HVX, WMMA, MXU, DSP, DSP48E2, TCG：指令集架构、单指令多数据、高级向量扩展（`AVX2`、`AVX-512`）、流式 SIMD 扩展、Arm 高级 SIMD、可扩展向量扩展、可扩展矩阵扩展、高级矩阵扩展、RISC-V 向量扩展、龙芯 SIMD 扩展、向量标量扩展、Hexagon 向量扩展、波矩阵乘加、矩阵乘法单元（`TPU`）、数字信号处理器、Xilinx UltraScale+ $27 \times 18$ 位乘法器切片（`DSP48E2`），以及微型代码生成器（`QEMU` Tiny Code Generator）</li>
<li>SRAM, DRAM, HBM, LLC, SLC, WRAM, MRAM, PCIe, WDM, TFLN, MZI, MEA：静态随机存取存储器、动态随机存取存储器、高带宽内存（`HBM3e`）、末级缓存、系统级缓存、工作 RAM（`UPMEM`）、磁阻式 RAM、高速外设组件互连标准、波分复用、薄膜铌酸锂、Mach-Zehnder 干涉仪，以及多电极阵列</li>
<li>GEMM, BLAS, FFT, FWHT, NTT, RNS, RRNS, VQ, MSE, PoT, APoT, CSD, LNS, PGA, TTFS, XNOR, QUBO, ZKP, FHE, TFHE, EBM, SSM, RoPE, PDE, CAD, FEA, SQL：通用矩阵乘法、基础线性代数子程序、快速傅里叶变换、快速 Walsh-Hadamard 变换、数论变换、余数系统（residue number system）、冗余余数系统、向量量化、均方误差、2 的幂、加性 2 的幂、规范有符号数位、对数数系、射影几何代数、首脉冲时间、同或门、二次无约束二值优化、零知识证明、全同态加密、环面全同态加密、基于能量的模型、状态空间模型、旋转位置编码、偏微分方程、计算机辅助设计、有限元分析，以及结构化查询语言</li>
<li>LUT, LUT6, LUT4, QAT, BPW, MAC, TOPS, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8：查找表（`SIMD-LUT4`、`JouleBit-LUT6`、`BenesLUT6`）、量化感知训练（`Block64-QAT`）、每权重比特数、乘累加、每秒万亿次运算、超维向量（`BinaryHV`），以及九个规范 `waiOS` 代数/物理环（`R0` 至 `R8`）</li>
<li>WAIOS, JSYN, BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, LE, BE, TF32, VPU, RDU, IMMA, BRAM, DPA, TCAM, DIMM, GPI2, CZ, LIF, TEE, CC, ZK, STARK, POPCNT, XOR, MMA, NUM：硬件不变操作系统基底（`waiOS`）、`JouleDB` 权重突触格式（`JSYN-v1`）、`BLAKE3` 256 位密码学哈希、安全哈希算法（`SHA-256`）、macOS 混合内核（`XNU`）、Apple 活动监控单元能量计数器、运行平均功率限制片上能量计数器、Texas Instruments（`INA238` 电流/功率监测器）、直流电、小端序、大端序、TensorFloat-32（`19` 位缩减尾数）、向量/可验证处理单元、可重构数据流单元、整数矩阵乘加、块 RAM、数据路径加速器、三态内容寻址存储器、双列直插式存储模块、离子阱双量子比特/单量子比特门原语（`GPI2`、`CZ`）、漏电积分点火神经元（`CuBa-LIF`）、可信执行环境、机密计算、零知识可扩展透明知识论证（`ZK-STARK`）、置位计数、异或运算、矩阵乘辅助单元，以及数值调和研究证伪器前缀（`NUM-F1` 至 `NUM-F6`）</li>
<li>AMD, NVIDIA, AGX, AWS, IBM, SK, IQM, RV64, RVA23, SVE2, VLIW, SIMT, CDNA, CDNA3, RDNA, XDNA, HMX, ANE, WSE, MN, RNGD, VU47P, XC7, OCTEON, CN101, CL1, ANT：Advanced Micro Devices、NVIDIA 加速计算、Jetson `AGX` 模组家族、Amazon Web Services（`Trainium`、`Nitro`）、International Business Machines（`IBM Z`、`IBM Heron`）、`SK Hynix`、`IQM` 超导量子处理器、64 位 RISC-V（`RVA23` 配置集）、可扩展向量扩展第 2 版、超长指令字、单指令多线程、AMD 计算/图形架构（`CDNA`、`CDNA3`、`RDNA`、`XDNA`）、Hexagon 矩阵扩展、Apple 神经网络引擎、Cerebras 晶圆级引擎（`WSE-3`）、Preferred Networks `MN-Core 2`、FuriosaAI `RNGD`、Xilinx `Virtex VU47P` 与 `Artix-7`（`XC7`）、Marvell `OCTEON 10`、Normal Computing `CN101`、Cortical Labs `CL1`，以及 `Q.ANT` 光子处理器</li>
<li>KB, MB, GB, TB, DDR4, GDDR6, UMA, CMOS, CUDA, WGSL, SPIR, INT32, PTQ1, LUT16, GMAC, SNN, TDX, SEV, SNP, CORE, MATH：千字节、兆字节、吉字节、太字节、双倍数据速率第 4 代 DRAM、图形双倍数据速率第 6 代（`GDDR6-AiM`）、统一内存架构、互补金属氧化物半导体、统一计算设备架构、WebGPU 着色语言、标准可移植中间表示（`SPIR-V`）、32 位有符号整数、1 比特训练后量化（`PTQ1_0`）、16 项调色板查找表、每秒十亿次乘累加、脉冲神经网络、Intel 可信域扩展、AMD 安全加密虚拟化-安全嵌套分页（`SEV-SNP`），以及正确舍入数学库 `CORE-MATH`</li>
</ul>

本文中的每一个定量数值均携带明确的来源认识论标签，且每一个能量数值均归属于四类正交遥测等级之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`），绝不跨等级边界相加：

| 标签 | 认识论范围 |
|---|---|
| **推演预测（Projection）** | 建立在明确陈述的硬件假设之上的前瞻性场景或解析缩放界 |
| **厂商报告（Company-reported）** | 由厂商声明、未经独立外部审计的硅芯片规格、裸片容量或吞吐量数据 |
| **监管备案（Filed）** | 公开监管文件或法定备案中经审计披露的数据 |
| **文献报告（Literature / Reported）** | 外部作者在同行评审数值分析、计算机算术或系统文献中报告的研究结果 |
| **实测（Measured）** | 来自可复现 Open Interface Engineering 研究产物（`crates/waios-rings`、`proofs/WaiosProofs/KulischExactFloat.lean`；`Signed Provenance · Self-Checked`）的确定性数值输出、周期/挂钟计时或硬件功率读数，严格区分 `measured_j`（NVIDIA Jetson AGX Thor 上的 `TI INA238` 外部物理直流轨分流器）、`reported_j`（Apple M3 Ultra 上的 `XNU AMU` 与 AMD Zen 5 上的 `Linux RAPL`）、`est_j`（解析门级/比特级模型）以及 `unmetered`（`board_metered: false` 下的逐位精确性、`ULP` 审计与 `Lean 4.36.0` 证明） |

---

<div id="1-candid-self-correction-and-the-true-sources-of-ieee-754-drift" class="anchor-alias" aria-hidden="true"></div>

## 1. 坦诚自我修正与 `IEEE-754` 漂移的真正根源

<div id="11-correcting-our-own-waios-h32-s390x-f32-diagnosis" class="anchor-alias" aria-hidden="true"></div>

### 1.1 修正我们自身在 `waiOS-H32` 中对 `s390x` `f32` 的诊断

在我们此前横跨十一种架构的 `waiOS-H32` 交叉编译研究（[`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)）中，对一个确定性顺序 `f32` 余弦相似度内核求值时，`10` 种架构（`Apple M3 Ultra`、`AMD Zen 5`、`NVIDIA Jetson Thor`、`RISC-V RV64`、`LoongArch64`、`OpenPOWER LE`、`OpenPOWER BE`、`OpenSPARC V9 BE`、`x86 i686` 与 `ARMv7`）均算出了 `0.9999399566476458`，唯独 `s390x-unknown-linux-gnu` 返回了 `3.76 × 10^-6`（`Measured` [1]）。我们当时将该单一目标平台的差异归咎于“`IEEE-754` 浮点非确定性”，这一诊断**在事实上是错误的**，在此我们完整记录其真实根因修正：

1. **根源在于模拟器向量寄存器别名缺陷，而非 `IEEE-754` 硅芯片。** 对 `ghcr.io/cross-rs/s390x-unknown-linux-gnu` 容器的审计分离出了 2020 年发布的 `qemu-s390x version 5.1.0` 与 2016 年发布的 `gcc 5.4.0` 组合，其旧版微型代码生成器（`TCG`）在翻译 `s390x` `z/Vector` 寄存器时发生了高低位向量浮点通道别名混叠。真实的物理 IBM Z（`z15`/`z16`/`z17`）大型机除了硬件十进制浮点（`DFP`）外，还严格实现了符合标准的 `IEEE-754` `binary32`/`binary64` [2]。
2. **全部 `10 / 10` 个合规 ISA 实现精确 `0`-`ULP` 一致。** 横跨全部十个合规的物理与模拟目标平台（涵盖 `32` 位与 `64` 位指针、小端序与大端序字节序，以及六个截然不同的 `ISA` 家族），顺序 Rust `f32` 与 `f64` 算术运算产出了**完全一致的 16 位有效数字结果 `0.9999399566476458`（`0` `ULP` 漂移）**。

<div id="12-the-four-actual-degrees-of-freedom-above-the-scalar-alu" class="anchor-alias" aria-hidden="true"></div>

### 1.2 标量 `ALU` 之上的四个真实自由度

在 `IEEE-754` 标准（`1985`、`2008` 与 `2019` 历次修订版 [2]）下，标量 `+`、`-`、`*`、`/`、`sqrt` 与 `fma` 都是**完全确定性的数学函数**：在默认的向最近偶数舍入（`RNE`）模式下，地球上每一颗合规处理器都必须返回距离无限精度实数结果最近的那个唯一可表示浮点数（误差 `<= 0.5 ULP`）。跨厂商浮点分叉*唯独*源于标量 `ALU` 之上的四项未固定的软件与调度自由度：

1. **非结合的并行与 `SIMD` 归约树。** 由于 $\operatorname{fl}(\operatorname{fl}(a + b) + c) \neq \operatorname{fl}(a + \operatorname{fl}(b + c))$，横向 `SIMD` 归约将括号结合顺序强绑定至寄存器通道宽度（`NEON`/`SSE` 为 `4` 通道，`AVX2` 为 `8` 通道，`AVX-512` 为 `16` 通道），而动态多线程原子累加还会在不同运行轮次间随机打乱求和顺序。
2. **隐式 `FMA` 收缩（`-ffp-contract=fast`）。** `fma(a, b, c)` 基于精确中间乘积仅舍入一次，而 `a * b + c` 则舍入两次（先 `mul` 后 `add`）；当编译器机会主义地收缩表达式时，两者在中点边界附近会产生最高 `1 ULP` 的分叉。
3. **未标准化的超越函数 `libm` 近似。** 与 `+` 和 `*` 不同，在 `CORE-MATH` [3] 等正确舍入至 `0.5 ULP` 的数学库问世之前，初等函数（`exp`、`log`、`sin`、`cos`、`tanh`、`pow`）在 `glibc`、`musl`、`libSystem` 与 `ucrt` 之间长期存在 `0.5-3.0 ULP` 的历史差异。
4. **次正规数 `FTZ`/`DAZ` 控制位与非规范 `NaN` 载荷。** 将次正规数（`f32` 中 $|x| < 2^{-126}$）直接冲刷为零的硬件快速数学模式，以及 `x86`、`Arm` 与 `RISC-V` 在静默 `NaN` 符号位/载荷传播规则上的差异，若不预先规范化，都会导致逐位哈希分叉。

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 四项可检验假设（`H1` 至 `H4`）

我们按递进顺序检验四项定量假设：

- **`H1`（动态范围与硅乘法器物理假设）：** 定点 `Q24`（`i64`）在真实 `AdamW` 二阶矩（$g^2 \sim 10^{-15}$）上遭遇 `100%` 的小梯度下溢，同时消耗比 `f32` 多 `7.11×` 的部分积乘法器门（$4{,}096$ 对比 $576$），从而从物理层面确立为何尺度与精度分离的浮点表示不可或缺。
- **`H2`（缓存驻留与批大小交叉点假设）：** 无论是 `0.461 BPW` `LUT6` 还是 `f32` `SIMD` `FPU` 都无法在所有场景中普遍占优：当 `Batch = 1` 且 `f32` 权重溢出单核二级缓存时，`LUT6` 在延迟与 `measured_j` 上双双胜出；而当权重驻留在缓存内或 `Batch >= 64` 摊薄了内存取数开销时，纵向向量化的 `[f32; 8]` `SIMD` `FPU` 则以 `1.66×-4.75×` 胜出，同时实现跨 ISA `0` `ULP` 漂移。
- **`H3`（脉动 `FP32` 精确整数分块假设）：** 将 `INT8 × INT8` 脉动阵列/张量核心累加分块深度限制在 $K_{\text{tile}} \le 512$，可保证每一个中间部分和均严格低于 `IEEE-754` `binary32` 的 `24` 位精确整数上限（$8{,}258{,}048 < 2^{24} = 16{,}777{,}216$），彻底消除跨 GPU 与 TPU 的脉动归约顺序漂移。
- **`H4`（Kulisch `4,352` 位账本与超越三值环假设）：** 在 `4,352` 位（`[u64; 68]`）Kulisch 超级累加器内累加 `f64` 能量收据，能够以严格结合律彻底消除横跨 $10^{-21}\text{ J}$ 至 $10^{+120}\text{ J}$ 的灾难性相消；与此同时，超越基数 3 三值算术扩展至九个代数环（`R0` 至 `R8`），可唤醒 `100%` 的硬化 `DSP`、张量核心、`PIM` 与物理采样器硅面积。

---

<div id="2-why-fixed-point-alone-fails--dynamic-range-multiplier-gate-physics-and-the-cache-crossover" class="anchor-alias" aria-hidden="true"></div>

## 2. 为何单靠定点数必然失效：动态范围、乘法器门物理与缓存交叉点

<div id="21-constant-relative-error-across-616-decades-vs-fixed-point-q24-collapse-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 跨越 `616` 个数量级的恒定相对误差对比定点 `Q24` 坍缩（`H1`）

基于 `i64` 的有符号 `40.24` 定点数（`Q24`）具有**恒定的绝对间距** $\Delta_{\text{abs}}(\text{Q24}) = 2^{-24} \approx 5.96046 \times 10^{-8}$ 以及最大可表示幅值 $|x|_{\max} = 2^{39} - 2^{-24} \approx 5.49756 \times 10^{11}$。每当物理信号或优化梯度缩小 $10^k$ 倍，`Q24` 就会丧失 $k$ 位十进制有效相对精度，直到 $|x| < 2^{-25} \approx 2.98 \times 10^{-8}$ 时被彻底冲刷为 **`0`**。相反，`IEEE-754` `f64`（`1` 位符号 + `11` 位指数 + `52` 位显式尾数）在跨越 **`616` 个数量级**（正规数范围 $2.225 \times 10^{-308}$ 至 $1.798 \times 10^{+308}$，次正规数延伸至 $4.94 \times 10^{-324}$）内始终保持**恒定的相对精度** $\varepsilon_{\text{mach}} = 2^{-53} \approx 1.11 \times 10^{-16}$：

| 物理或机器学习量 | 真实量级 | 定点 `Q24`（`i64`）结果 | `IEEE-754` `f32`（`binary32`） | `IEEE-754` `f64`（`binary64`） |
|---|---|---|---|---|
| **室温兰道尔单比特擦除**（$k_B T \ln 2$） | $2.8709267 \times 10^{-21}\text{ J}$ | **`0`（`100%` 下溢）** | `2.8709266e-21`（`24b` 精确） | **`2.8709267e-21`（`53b` 精确）** |
| **`AdamW` 二阶矩更新** $(1 - \beta_2)g^2$，$g = 10^{-6}$ | $1.0 \times 10^{-15}$ | **`0`（`256 / 256` 维全部失活）** | `1.0000000e-15`（`256 / 256` 存活） | **`1.000000000000000e-15`** |
| **行星级 / 多年期集群总能量账本** | $1.0 \times 10^{+20}\text{ J}$ | **溢出 `i64::MAX`（`5.5e11`）** | `1.0e20`（`24b` 精确） | **`1.0e20`（`53b` 精确）** |

在 `h33_float_double_reconciliation_bench.rs`（`Measured`）中，使用 `AdamW`（$\beta_2 = 0.999 \implies \Delta v = 10^{-3} g^2 \in [10^{-15}, 6.55 \times 10^{-11}]$）对 `256` 个真实的微小 Transformer 梯度 $g \in [10^{-6}, 2.56 \times 10^{-4}]$ 求值时，**`256 / 256`（`100.0%`）个 `Q24` 更新被冲刷为零**，导致自适应预处理完全停滞；而 `f32` 与 `f64` 则完整保留了全部 `256 / 256`（`100.0%`）个坐标。

在晶体管层面，组合逻辑 Wallace/Dadda 阵列乘法器的门数随有效尾数位宽 $W$ 按 $O(W^2)$ 二次方扩展 [4]：

$$
N_{\text{gates}}(\text{i64}) \propto 64^2 = 4{,}096, \quad N_{\text{gates}}(\text{f64}) \propto 53^2 = 2{,}809, \quad N_{\text{gates}}(\text{f32}) \propto 24^2 = 576, \quad N_{\text{gates}}(\text{BF16}) \propto 8^2 = 64
$$

浮点数将*尺度*（开销低廉的 `8` 位或 `11` 位整数指数加法器）与*相对精度*（`f32` 中仅需 $24 \times 24 = 576$ 个部分积门，比 $64 \times 64$ 定点乘法器**小 `7.11×`**）解耦开来。事实上，就连窄整数神经网络格式（`OCP MXINT4`/`MXFP` [5]、`PTQ1_0` 以及 `waiOS` 的 `Block64-QAT`）在底层本质上也是**块浮点数（`BFP`）**表示：由共享分组指数吸收重尾权重离群值（`kurtosis > 35`），而让内层点积保持窄位宽。

<div id="22-empirical-cache-residency-and-batch-crossover-lut6-vs-f32-simd-fpu-h2" class="anchor-alias" aria-hidden="true"></div>

### 2.2 实证缓存驻留与批大小交叉点（`LUT6` 对比 `f32` `SIMD` `FPU`，`H2`）

将一个 `256 × 1024` 投影矩阵压缩为 `0.461 BPW` `Block64-QAT` `JouleBit-LUT6`，可将权重内存占用缩小 **`69.41×`**（从 `1,048,576 B` `f32` 缩至 `15,108 B` `LUT6`），其实质是用查找表预计算加 `6` 位索引提取与一级缓存加载端口聚集（gather），去置换算术 `FMA` 运算。在三台物理宿主机上结合硬件功率遥测对这两个内核进行基准实测，清晰分离出了精确的物理优劣边界（`Measured`，`Signed Provenance · Self-Checked`）：

| 硅宿主机、缓存层级与功率计 | 工作负载范畴 | `Block64` `LUT6`（`15.1 KB`） | 固定顺序 `[f32; 8]` `SIMD` `FPU`（`1.05 MB`） | 实证胜出方与物理机制 |
|---|---|---|---|---|
| **`NVIDIA Jetson Thor`**（每核 `1 MB` L2 缓存，`TI INA238` **`measured_j`**） | **`Batch = 1`** | **`53.67 µs` · `1,677.4 µJ`** | `65.69 µs` · `1,978.4 µJ` | **`LUT6` 胜出（速度快 `1.22×`，`measured_j` 低 `1.18×`）**：`1.05 MB` `f32` 溢出 `1 MB` L2 缓存 |
| **`NVIDIA Jetson Thor`**（`TI INA238` **`measured_j`**） | **`Batch = 64`** | `53.13 µs/tok` · `1,430.7 µJ` | **`32.00 µs/tok` · `874.5 µJ`** | **`f32` `FPU` 胜出（速度快 `1.66×`，`measured_j` 低 `1.64×`）**：权重取数被 `64×` 摊薄 |
| **`Apple M3 Ultra`**（性能核 `32 MB` L2 缓存 + `192 MB` `SLC`，`XNU AMU` `reported_j`） | **`Batch = 1`** *（L2 热驻留）* | `46.62 µs` · 能耗数值已撤回 | **`30.10 µs`** · 能耗数值已撤回 | **`f32` `FPU` 胜出（速度快 `1.55×`）**：`1.05 MB` 完整驻留于 `32 MB` L2 缓存内 |
| **`Apple M3 Ultra`**（`XNU AMU` `reported_j`） | **`Batch = 64`** | `45.79 µs/tok` · 能耗数值已撤回 | **`17.79 µs/tok`** · 能耗数值已撤回 | **`f32` `FPU` 胜出（速度快 `2.57×`）**：纵向 `NEON` `FPU` 流水线跑满 |
| **`AMD Zen 5`**（`1 MB` L2 缓存 + `32 MB` L3 缓存，`Linux RAPL` `reported_j`） | **`Batch = 1`** *（L3 热驻留）* | `85.42 µs` · `9,049.4 µJ` | **`45.19 µs` · `4,501.1 µJ`** | **`f32` `FPU` 胜出（速度快 `1.89×`，`reported_j` 低 `2.01×`）**：`512b` `FPU` 击败标量聚集 |
| **`AMD Zen 5`**（`Linux RAPL` `reported_j`） | **`Batch = 64`** | `85.09 µs/tok` · `8,490.5 µJ` | **`17.91 µs/tok` · `1,825.9 µJ`** | **`f32` `FPU` 胜出（速度快 `4.75×`，`reported_j` 低 `4.65×`）**：计算受限下 `FPU` 全面占优 |

![双面板数据对比图。左面板：15.1 KB Block64 LUT6 与 1.05 MB 纵向向量化 f32 SIMD FPU 在 NVIDIA Jetson Thor TI INA238 measured_j（1 MB L2 溢出且 Batch=1 时 LUT6 速度快 1.22x、焦耳省 1.18x；Batch=64 时 f32 反超 1.66x）、Apple M3 Ultra XNU AMU reported_j 与 AMD Zen 5 Linux RAPL reported_j（f32 速度最高快 4.75x、焦耳省 4.65x）上的实测延迟与焦耳交叉曲线。右面板：将带宽受限冷解码（范畴 I）、计算受限/缓存热驻留预填充（范畴 II）、跨尺度优化与物理仿真（范畴 III）以及 Kulisch 4,352 位热力学账本（范畴 IV）一一映射的四范畴数值选择准则。](/figures/numeric-regime-reconciliation/four-regime-crossover.svg)

*图 1. 左：跨 `Jetson Thor`（`TI INA238` `measured_j`）、`M3 Ultra`（`XNU AMU` `reported_j`）与 `Zen 5`（`Linux RAPL` `reported_j`）硬件实测的 `0.461 BPW` `Block64` `LUT6` 与纵向向量化 `[f32; 8]` `SIMD` `FPU` 性能交叉点。右：由此导出的四范畴数值选择准则。另提供 [PNG 副本](/figures/numeric-regime-reconciliation/four-regime-crossover.png)。*

---

<div id="3-exact-systolic-fp32-tiles-k_tile--512-and-ring-r8-reproducible-ieee-754" class="anchor-alias" aria-hidden="true"></div>

## 3. 精确脉动 `FP32` 分块（`K_tile <= 512`）与 `Ring R8` 可复现 `IEEE-754`

<div id="31-choice-free-proof-of-systolic--tensor-core-exactness-kulischexactfloatlean-h3" class="anchor-alias" aria-hidden="true"></div>

### 3.1 脉动 / 张量核心精确性的无选择公理证明（`KulischExactFloat.lean`，`H3`）

为何 `GPU` 张量核心（Tensor Cores）与 `TPU` `MXU` 脉动阵列（`BF16 -> FP32`）会跨厂商产生漂移？根源绝不在乘法本身，而仅仅发生在 `FP32` 累加器超过 $2^{24} = 16{,}777{,}216$ 之后：此时整数网格间距从 `ulp = 1` 展宽至 `ulp >= 2`。对于任何满足 $|w_{ik}| \le 127$ 且 $|x_k| \le 127$ 的整数编码权重与激活（`Ternary` $\subset$ `Pentary` $\subset$ `INT4` $\subset$ `MXINT8`），只要将归约深度 $K$ 划分为满足 $K_{\text{tile}} \le 512$ 的有界分块，即可严格保证：

$$
\left|\sum_{k=1}^{K_{\text{tile}}} w_{ik} x_k\right| \le 512 \times 127^2 = 512 \times 16{,}129 = 8{,}258{,}048 < 2^{23} < 2^{24} = 16{,}777{,}216
$$

在 `proofs/WaiosProofs/KulischExactFloat.lean`（`Lean 4.36.0`，`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `ofReduceBool`，并已在 `6 / 6` 个独立证明内核上重放通过 [6]）中，四条定理严格锁定了这一上界及其精确失效边界：

```lean
def binary32RneGrid (z : Int) : Int :=
  if decide (-16777216 ≤ z ∧ z ≤ 16777216) then z else (z / 2) * 2

theorem kulisch_512_tile_step_and_significand_bound
    (k : Nat) (acc p : Int) (hk : k < 512)
    (hacc_lo : -16129 * (k : Int) ≤ acc) (hacc_hi : acc ≤ 16129 * (k : Int))
    (hp_lo : -16129 ≤ p) (hp_hi : p ≤ 16129) :
    -8258048 ≤ acc + p ∧ acc + p ≤ 8258048 ∧ binary32RneGrid (acc + p) = acc + p

theorem kulisch_binary32_significand_tightness_witness
    (z : Int) (hz_lo : -16777216 ≤ z) (hz_hi : z ≤ 16777216) :
    binary32RneGrid z = z ∧
    binary32RneGrid 16777217 = 16777216 ∧
    binary32RneGrid 16777217 ≠ 16777217
```

1. `kulisch_int8_product_bound`：借助四个非负二项乘积 $(127 \pm w)(127 \pm x) \ge 0$ 证明 $\forall w, x \in [-127, 127],\; w \cdot x \in [-16{,}129, +16{,}129]$。
2. `kulisch_512_tile_step_and_significand_bound`：在每一步 $k < 512$ 上均有 $|\text{acc} + p| \le 8{,}258{,}048 < 16{,}777{,}216$，因此 `binary32RneGrid (acc + p) = acc + p`（每个抽头处的舍入误差均为 `0`）。
3. `kulisch_binary32_significand_tightness_witness`：区间 $[-16{,}777{,}216, +16{,}777{,}216]$ 内的每一个整数 $z$ 均恒等投影到 `binary32` 上；而在 $z = 2^{24} + 1 = 16{,}777{,}217$（`ulp = 2`）处，在 `RNE` 规则下有 `binary32RneGrid 16777217 = 16777216 != 16777217`。
4. `kulisch_systolic_tree_vs_sequential_invariance`：在 $[-2{,}064{,}512, +2{,}064{,}512]$ 子部分和范围内（$4 \times 2{,}064{,}512 = 8{,}258{,}048 < 2^{24}$），顺序左折叠累加、平衡二叉树脉动累加与转置多工作线程归约均求值为**完全相同的 `binary32` 比特模式（`0` `ULP` 漂移）**。

由于 $8{,}258{,}048$ 甚至低于 $2^{23} = 8{,}388{,}608$，距离 $2^{24}$ 留有 `2.03×` 的安全裕量，即便是非对称 `INT8` 编码（$[-128, +127]$，最坏情况乘积 $(-128)(-128) = 16{,}384$，$512 \times 16{,}384 = 8{,}388{,}608 = 2^{23} < 2^{24}$），在横跨 `NVIDIA Blackwell`、`AMD CDNA`、`Apple AMX/Metal`、`Google Cloud TPU v4-v7`、`AWS Trainium` 与 `Groq LPU` 硅芯片的 `FP32` 张量核心及 `TPU` `MXU` 累加器内部也依然保持 `100%` 精确。

<div id="34-operational-decision-procedure-for-runtime-ring-dispatch" class="anchor-alias" aria-hidden="true"></div>

### 3.4 运行时代数环分发的工程判定过程

在算子绑定时刻，`waiOS` 运行时通过对四条静态 `I16` `joule.shape` 谓词求值，无需人工调优即可自动选出最优确定性代数环：

$$
\operatorname{SelectRing}(W, B, \kappa, \text{role}) = \begin{cases}
R_8 \text{ (`ExactF64Superaccumulator`)}, & \text{if } \text{role} = \text{Ledger} \lor \text{role} = \text{AllReduce}, \\
R_8 \text{ (`f64` + `Dot2`)}, & \text{if } \text{role} = \text{Optimizer} \lor \kappa > 10^6, \\
R_3 \text{ ($K_{\text{tile}} \le 512$ Systolic)} \lor R_8 \text{ (`[f32; 8]`)}, & \text{if } B \ge 16 \lor |W|_{\text{bytes}} \le C_{\text{L2, L3}}, \\
R_0 \text{ (`LUT6`)} \lor R_1 \text{ ($E_8$)} \lor R_2 \text{ (`APoT`)}, & \text{otherwise (`Batch = 1..4` cold `DRAM` / edge `SRAM`).}
\end{cases}
$$

<div id="32-ring-r8-waios_ringsieee754_repro--zero-drift-f32-gemm-dot2-and-4352-bit-kulisch-ledgers-h4" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Ring R8`（`waios_rings::ieee754_repro`）：零漂移 `f32` GEMM、`Dot2` 与 `4,352` 位 Kulisch 账本（`H4`）

`Ring R8` 以 `#![no_std]` `#![forbid(unsafe_code)]` Rust 实现（`BLAKE3 = 1407af321ff786afd4562df441d7feed151ec516c8ac9f2984591ad739d47a93`），提供了三项精确/可复现的 `IEEE-754` 原语：

1. **纵向向量化规范成对 `[f32; 8]` `GEMM`（`batched_pinned_f32_gemm`）。** 传统 `BLAS` 沿归约轴 $k$ 做*横向*向量化，导致括号结合顺序与 `NEON`（`4`）对比 `AVX-512`（`16`）的向量通道宽度强耦合。相反，`Ring R8` 固定一棵规范平衡二叉 $k$-树（`PairwiseTreeAccF32`，堆分配为 `0` 字节），并*跨 `8` 个批次词元做纵向向量化*（`[f32; 8]`）。每一条 `SIMD` 通道各自独立计算一个词元，横向混洗次数为零，在全部 `ISA` 上与单词元 `pinned_pairwise_dot_f32` 达成 **`0` `ULP`** 完全匹配，同时在 `M3 Ultra` 与 `Zen 5` 上跑出 `17.79-17.91 µs/tok` 的高速吞吐。
2. **免 `FMA` 的 `106` 位无误差变换（`Dot2`）。** 利用 Veltkamp 拆分（$c = (2^{27} + 1)a$）、Dekker `TwoProd` 与 Knuth `TwoSum`（即 Ogita、Rump 与 Oishi 提出的 `Dot2` 算法 [7]），`dot2_compensated_f64` *无需依赖硬件是否存在 `FMA` 指令*，即可以寄存器 `FPU` 速度提供约 `106` 位（`quad-double`）工作精度；在朴素 `f64` 坍缩为 `0.0` 的病态测试式 $((10^9 + 1)(10^9 - 1)) + 3.25 + 0.25 - ((10^9 + 1)(10^9 - 1))$ 上，它精确恢复出 `3.5`（`0` `ULP`）。
3. **Ulf Kulisch 的 `4,352` 位（`[u64; 68]`，`544 B`）精确 `binary64` 超级累加器（`ExactF64Superaccumulator`）[8]。** 考察对以下五个跨越宇宙学/集群总储备直至单次兰道尔比特擦除尺度的物理能量账本条目求和：

$$
S = \bigl[+10^{120},\; +1.0,\; +2.8709267 \times 10^{-21},\; -10^{120},\; -1.0\bigr]\text{ J} = +2.8709267 \times 10^{-21}\text{ J}
$$

定点 `Q24` 发生非对称钳位并直接冲刷掉兰道尔项，返回 **`-5.96046 × 10^-8 J`**（正负号错误，量级偏差达 $2 \times 10^{13}\times$）。朴素的从左至右 `f64` 求和先将 $+1.0$ 与 $+2.87 \times 10^{-21}$ 吞没进 $+10^{120}$，随后将 $10^{120} - 10^{120} \to 0.0$ 相消，最后加上 $-1.0$，返回 **`-1.0 J`，凭空幻觉出负的物理焦耳**。由于每一个有限 `f64` 都是精确的二进有理数 $(-1)^s \cdot m \cdot 2^e$（$0 \le m < 2^{53}$，$-1074 \le e \le 971$），且任意 `f64 * f64` 乘积均满足 $-2148 \le e_x + e_y \le 1942$，Kulisch 的固定 `4,352` 位（`544 B`，仅 `8.5` 条缓存行）二进制补码寄存器能够**按任意线程/节点置换顺序累加任意数量的 `f64` 数值或乘积，且全程中间舍入次数为零**，仅在最终读出时执行唯一一次舍入（`0.5 ULP` `RNE`，在 `100%` 的置换顺序下均精确返回 `+2.8709267e-21 J`）。

<div id="33-bit-level-derivation-of-the-4352-bit-kulisch-register-and-fma-free-dot2" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `4,352` 位 Kulisch 寄存器与免 `FMA` `Dot2` 的比特级推导

为便于独立开发者在 `#![no_std]` 运行时中直接复现，我们在此完整记录 `ExactF64Superaccumulator`（`crates/waios-rings/src/ieee754_repro.rs`）与 `dot2_compensated_f64` 的精确比特几何布局：

1. **精确二进乘积跨度（`4,196` 个有效数位位置 + 进位保护位）。** 每一个正规或次正规的有限 `IEEE-754` `binary64` 数值均可唯一写作 $x = (-1)^s \cdot M \cdot 2^E$，其中 $M \in [0, 2^{53} - 1] \cap \mathbb{Z}$ 且 $E \in [-1074, 971] \cap \mathbb{Z}$（其中 $2^{-1074} = 2^{-1022 - 52}$ 代表最小次正规量子 $\approx 4.94 \times 10^{-324}$，而 $(2^{53}-1)\cdot 2^{971} \approx 1.79769 \times 10^{308}$ 代表最大有限 `f64`）。对于任意精确乘积 $p = x \cdot y$：

$$
p = (-1)^{s_x \oplus s_y} (M_x M_y) \cdot 2^{E_x + E_y}, \qquad 0 \le M_x M_y < 2^{106}, \qquad -2148 \le E_x + E_y \le 1942
$$

乘积 $p$ 的最低有效位处于权重 $2^{-2148}$ 处，而最大乘积 $(2^{53}-1)^2 \cdot 2^{1942} < 2^{2048}$ 的最高有效位处于权重 $2^{2047}$ 处，总跨度为 $2047 - (-2148) + 1 = 4{,}196$ 个比特位。分配 `68` 个二进制补码 `u64` 字（`68 × 64 = 4,352` 位 = `544 B`），将第 `0` 字的第 `0` 位锚定在 $2^{-2148}$，将第 `67` 字的第 `63` 位锚定在 $2^{+2203}$（在 $2^{2047}$ 之上留出 `156` 个有符号进位/借位保护位，允许连续累加超过 $2^{155}$ 次最大 `f64 * f64` 乘积而不溢出）。由于二进制补码整数加法 `acc.merge(&peer_acc)` 严格满足结合律与交换律：

$$
\forall A, B, C \in \mathbb{Z}/2^{4352}\mathbb{Z}, \qquad (A \oplus B) \oplus C = A \oplus (B \oplus C), \qquad A \oplus B = B \oplus A
$$

跨任意线程调度或网络拓扑执行的分布式 `JouleDB` `LedgerEnergyReceipt` 归约都会生成逐位完全一致的 `544 B` 超级累加器，并导出逐位完全一致的最终 `0.5 ULP` `RNE` 读数。

2. **免 `FMA` 的 `Dot2` 无误差变换（约 `106` 位工作精度）。** 在无需为每个标量分配 `544 B` 的场景（如范畴 III 中的几何 `PDE`/`CAD` 内层循环）中，Veltkamp 拆分利用 $c = (2^{27} + 1) \otimes a$ 将任意 `53` 位 `f64` 浮点数 $a$ 精确拆分为 `26` 位高位半部与 `27` 位低位半部 $(a_{\text{hi}}, a_{\text{lo}})$：

$$
a_{\text{hi}} = c \ominus (c \ominus a), \qquad a_{\text{lo}} = a \ominus a_{\text{hi}}, \qquad a = a_{\text{hi}} + a_{\text{lo}} \text{ (exact)}
$$

随后 Dekker 的 `TwoProd` 仅用**纯 `IEEE-754` 的 `+`、`-`、`*` 且零条 `FMA` 指令**即可精确算出满足 $p + e = a \cdot b$ 的 $(p, e) = \operatorname{TwoProd}(a, b)$，在彻底消除 `x86`、`Arm` 与 `wasm32` 间 `FMA` 可用性漂移的同时，将有效尾数精度从 `53` 位翻倍至 `106` 位。

---

<div id="4-the-four-regime-numeric-discipline-and-the-nine-ring-atlas-r0-to-r8" class="anchor-alias" aria-hidden="true"></div>

## 4. 四范畴数值准则与九环代数图谱（`R0` 至 `R8`）

<div id="41-four-regime-numeric-selection-discipline" class="anchor-alias" aria-hidden="true"></div>

### 4.1 四范畴数值选择准则

| 数值范畴 | 工作负载与物理约束 | 规范 `waiOS` / `JouleDB` 基底 | 对立数值表示落败的物理原因 |
|---|---|---|---|
| **范畴 I · 带宽受限冷解码与边缘 `SRAM`** | 超出 `L2`/`L3` 缓存（`> 32 MB`）的 `Batch = 1..4` 解码，或 `MCU`/`FPGA`/`Tensix` 片上分块 `SRAM` | `Block64-QAT` `JouleBit-LUT6` / `SIMD-LUT4`（`Q24` `i64` 环，`0.461-1.45 BPW`） | `f32` 每个词元搬移多达 `69.41×` 的 `DRAM` 字节；在 `Thor` `1 MB` L2 溢出场景下，`LUT6` 速度快 `1.22×`、`measured_j` 省 `1.18×` |
| **范畴 II · 计算受限预填充与缓存热驻留层** | `Batch >= 16-64` 预填充、批量 `SQL` 打分，或 `<= 32 MB` 的缓存常驻专家层 | 纵向向量化 `[f32; 8]` `PinnedPairwiseF32`（`Ring R8`）或 $K_{\text{tile}} \le 512$ 脉动 `R3` | 专用 $24 \times 24$ / $8 \times 8$ 硬件 `FPU` 与张量核心在 `H_proc = 0` 下，速度击败 `LUT6` 聚集达 `1.66×-4.75×`，焦耳能耗省 `1.64×-4.65×` |
| **范畴 III · 跨尺度优化、物理仿真与几何计算** | `AdamW` 动量矩（$g^2 \sim 10^{-15}$）、`RoPE`/softmax、`PDE`/`CAD`/机器人运动学（$\kappa \le 10^{30}$） | `IEEE-754` `f32`/`f64` + 免 `FMA` `Dot2`（约 `106` 位）+ `CORE-MATH` `0.5 ULP` [3] | `Q24` 将 `256 / 256` 个微小 `AdamW` 坐标冲刷为 `0`；`Dot2` 在无 `FMA` 漂移的前提下提供 `106` 位补偿精度 |
| **范畴 IV · 热力学账本与并行归约** | `JouleDB` `LedgerEnergyReceipt` 求和（$10^{-21}\text{ J}$ 至 $10^{+120}\text{ J}$）、Merkle 结算、分布式全归约 | `ExactF64Superaccumulator`（`4,352` 位 `[u64; 68]` Kulisch 超级累加器） | 朴素 `f64` 在灾难性相消下幻觉出 `-1.0 J` 且随线程顺序变化；`Q24` 直接溢出；Kulisch 实现 `100%` 结合律与 `0.5 ULP` 精确度 |

<div id="42-why-radix-3-ternary-alone-leaves-80-of-silicon-dark--and-the-r0-to-r8-atlas" class="anchor-alias" aria-hidden="true"></div>

### 4.2 为何单靠基数 3 三值算术会让 `80%+` 的硅面积闲置，以及 `R0` 至 `R8` 图谱

教科书中支持三进制算术的经典论证基于在 $r = e \approx 2.718 \implies 3$ 处最小化基数经济度 $E(r, N) = r \cdot \lceil \log_r N \rceil$ [9]。然而在真实的物理硅芯片上，这一推导同时违背了四条相互独立的物理前提：（i）`CMOS` `SRAM`、`DRAM` 与总线在物理上是双稳态的（$r_{\text{phys}} = 2$），因此 $\log_2 3 \approx 1.585$ 比特/三进制位（trit）要么浪费 `2` 比特编码中 `20.8%` 的状态空间，要么需要按每字节 `5` 个三进制位（`243 / 256`）执行昂贵的整数除法解包；（ii）单位幅值集合 $\{-1, 0, +1\}$ 针对重尾通道的组内动态范围严格为零；（iii）在高维空间中，笛卡尔超立方体 $\{-1, 0, +1\}^d$ 相比 Viazovska 证明最优的 8 维 $E_8$ 格与 24 维 Leech 格 $\Lambda_{24}$ 球堆积存在显著的成形与堆积损失 [10, 11]；（iv）将无乘法器三值网络综合到一块 `AMD Kria KV260`（`XCK26`）上时，竟然让板上**全部 `1,248 / 1,248`（`100%`）个硬化 $27 \times 18$ 位 `DSP48E2` 乘法器彻底闲置**，正如标量三值解包会让 `TPU` `MXU` 与 `GPU` 张量核心上 `80%+` 的裸片面积陷入停工一样。

![双面板技术架构图。左面板：从 2^-2148 延伸至 2^+2203 的 Kulisch 4,352 位（68 x u64 = 544 B）binary64 超级累加器比特跨度，将 [+10^120, +1.0, +2.87e-21, -10^120, -1.0] J 精确解析为 +2.8709267e-21 J（而 Q24 返回 -5.96e-8 J、朴素 f64 返回 -1.0 J），并列展示 K_tile <= 512 精确 FP32 整数上限（8,258,048 < 16,777,216 对比 16,777,217 RNE 紧致性见证）。右面板：将布尔 LUT6、E8/Leech 格、二进 PoT/CSD、五值/MXINT8 脉动分块、免进位 RNS/NTT、热带半环/AdderNet、整数 Clifford PGA、物理提议与认证 R7 以及可复现 IEEE-754 R8 一一映射至全球全部 14 大加速器家族的九环代数图谱 R0 至 R8。](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.svg)

*图 2. 左：精确 `4,352` 位 Kulisch `binary64` 超级累加器跨度对比朴素 `f64` 的 `-1.0 J` 相消幻觉，以及 $K_{\text{tile}} \le 512$ 张量核心整数精确性上限（`8,258,048 < 2^24`）。右：跨全球 `14` 大计算结构家族消除搁浅硅面积的九环代数图谱（`R0` 至 `R8`，参见 [`/hardware-constellation/`](/hardware-constellation/)）。另提供 [PNG 副本](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.png)。*

为了不让任何硬件算力搁浅，`waiOS` 将九个代数与物理环（`R0` 至 `R8`）精准映射至全球 `14` 大计算结构家族的原生执行单元：

| 环编号 | 代数结构与表示形式 | 有效密度 | 优于标量三值 $\{-1, 0, +1\}$ 的核心场景 | 主要原生硅目标平台 |
|---|---|---|---|---|
| **`R0`** | 亚比特布尔逻辑 / `BenesLUT6`（$\mathbb{F}_2^k \to \mathbb{F}_2$） | `0.0-0.5 BPW` | 运行时 `MAC` 数为 `0`；将结晶后的技能直接编译为 `64` 位 `LUT` 真值表或 `P4` 匹配-动作流水级 | `FPGA`（`XCK26`、`VU47P`、`XC7`、`iCE40`）、`CGRA`、`Pensando` `P4` `DPU` |
| **`R1`** | $E_8$ Gosset 格与 Leech 格 $\Lambda_{24}$ `VQ`（$D_8^+$，`QuIP#`/`QTip` [11]） | `1.5-2.0 BPW` | 最优 8 维/24 维球堆积 [10]；在 `< 2 BPW` 下通过精确奇偶校验 `XOR + add` 取得更低量化 `MSE` | `CPU`、`GPU`、`LPU`、`UPMEM` `DRAM-PIM` 及 `UMA` 上的带宽受限解码 |
| **`R2`** | 二进 `PoT`、`APoT` / `CSD`（$\pm 2^{-a} \pm 2^{-b}$）与 `LNS` | `2.0-4.0 BPW` | 免乘法器的 `shift + add`，*同时*具备 `48-96 dB` 离群值动态范围与 `100%` 基数 2 编码密度（`0` 次基数 3 解包） | 零 `DSP` `FPGA`、裸机 `Cortex-M`/`RISC-V` `MCU`、`SSM`/注意力离群通道 |
| **`R3`** | 平衡五值 $\{-2..+2\}$ / `MXINT4` / `MXINT8`（$K_{\text{tile}} \le 512$） | `2.32-8.0 BPW` | 在 `H_proc = 0` 下点亮 `100%` 的硬化张量核心、`TPU` `MXU`、`DSP48E2`（`2× INT8` SIMD）、`XDNA 2` 与 `Hexagon HVX` | `TPU v4-v7`、`Blackwell`/`CDNA`、`Trainium`、`Groq LPU`、`Cerebras WSE-3`、`XCK26` |
| **`R4`** | 免进位 `RNS`（$\prod \mathbb{Z}/m_i\mathbb{Z}$）、`RRNS` 与有限域 `NTT`（$\mathbb{Z}_p$） | 精确模算术 | `100%` 免进位 `O(1)` 并行 `LUT` 通道；单趟宇宙射线翻转自愈（`RRNS`）；精确 $O(N\log N)$ `SSM`/`FHE`/`ZKP` | `LUT6` `FPGA`、`UPMEM` `PIM`、`WDM` 光子 `NPU`、`Fabric` `VPU`、宇航级硅芯片 |
| **`R5`** | 热带半环 $(\mathbb{Z}, \max, +)$ 与 $L_1$ `AdderNet`（$-\|W - X\|_1$） | 精确 `i8`/`i16` | 利用 `ReLU`-热带同构实现 `0` 次乘法；单趟比较器树即可求解 Viterbi/路由问题 | `BlueField`/`Pensando` `DPU`、`Hailo`/`Ethos-U55` 边缘 `NPU`、`FPGA` 比较树 |
| **`R6`** | 整数 Clifford `PGA` $\mathcal{G}(3,0,1)$ 与 Lipschitz 四元数 $\mathbb{H}_{\mathbb{Z}}$ | 精确旋量 | 以比 $3 \times 3$ 矩阵少 `4×-9×` 的参数量和 `0` 漂移实现精确 $SE(3)$ 刚体等变性 | 具身机器人、`MuJoCo` 数字孪生、`CAD`/`FEA`、生物分子几何 |
| **`R7`** | 物理提议与认证（$\mathcal{O}_{\text{phys}} \to C(z^*) \in \{0,1\}$） | `1` 脉冲/`p-bit`/量子比特 | 借助精确整数残差/见证门槛，将含噪量子、光子（`TFLN`/`MZI`）、神经形态（`TTFS`）、`p-bit` 或类器官（`MEA`）采样器转化为 `H_res = 0` 引擎 | `IonQ`/`IBM`/`QuEra`/`D-Wave` `QPU`、`Q.ANT`、`Loihi 2`/`Xylo`、`Extropic`、`FinalSpark` |
| **`R8`** | 可复现与精确 `IEEE-754`（`[f32; 8]` 成对树、`Dot2`、`4,352b` Kulisch） | `32-4,352 b` | `616` 个数量级相对精度、缓存热驻留/批量场景 `FPU` 胜出 `1.66×-4.75×`、`0` `ULP` 漂移、满足结合律的精确焦耳账本 | 全部 `IEEE-754` `CPU` `SIMD`（`AVX-512`、`NEON`、`SVE2`、`RVV`、`VSX`、`LSX`）与 `GPU` `FPU` |

---

<div id="5-eliminating-stranded-silicon-across-all-14-global-compute-fabric-families" class="anchor-alias" aria-hidden="true"></div>

## 5. 跨全球全部 `14` 大计算结构家族消除搁浅硅面积

单一格式运行时（无论是仅支持 `CUDA` 的 `BF16` 框架，还是仅面向 CPU 的三值查找表运行时）的核心工程弊病在于*搁浅硅面积（stranded silicon）*：让已经掏钱购置的硬件乘法器列、脉动阵列、向量引擎或存内存储体处理器白白闲置。表 5 将九个 `waiOS` 代数环（`R0` 至 `R8`）映射至 [`/hardware-constellation/`](/hardware-constellation/) 中编目的**全球全部 `14` 大计算结构家族**（融合实验室 `Measured` 状态与 `Company-reported` / `Literature / Reported` 架构规格）：

| 全球计算结构家族 | 代表性硅芯片生态 | 原生硬件数据通路 | 分配的 `waiOS` 代数环与不变性契约 |
|---|---|---|---|
| **1 · 超大规模云脉动 `TPU` 与张量 `ASIC`** | Google Cloud `TPU v4-v7`、`Coral Edge TPU`、AWS `Trainium`/`Inferentia2`、Azure `Maia`、Huawei `Ascend` | `128×128` / `256×256` `BF16 -> FP32` 及 `INT8 -> INT32` 脉动 `MXU` | **`R3`**（$K_{\text{tile}} \le 512$ 精确 `FP32` 内嵌整数 `MXU`，`H_proc = 0`）+ **`R8`**（`VPU` 归约） |
| **2 · 确定性 `SRAM` `LPU`、晶圆级与数据流 `ASIC`** | Groq `LPU`（`230 MB` `SRAM`）、Cerebras `WSE-3`（`44 GB` `SRAM`）、SambaNova `RDU`、Tenstorrent `Tensix`、`MN-Core 2`、Furiosa `RNGD`、`Maverick-2` | 编译器调度的 `VLIW` 数据流、`900k` 空间晶圆核心、`5` 核 RISC-V + `1.5 MB` `SRAM` `Tensix` 分块 | **`R1`**（分块 `SRAM` 内 `E8` `VQ`）、**`R3`**（`INT8`/`MXFP` 精确分块）、**`R4`**（逐分块 `RNS`） |
| **3 · `GPU` `SIMT` 与矩阵分块结构** | NVIDIA `Blackwell`（`sm_110` `Jetson Thor`、`B200`）、AMD `CDNA3/4` 与 `RDNA 3.5`（`Radeon 8060S`）、Apple `Metal 4`、Intel `Xe`/`Gaudi`、Qualcomm `Adreno 643` | `IMMA` / `WMMA` / `simdgroup_matrix` 张量核心 + `WGSL` 工作组 `SRAM` + `SPIR-V` `OpSUDotAccSat` | **`R3`**（$K_{\text{tile}} \le 512$ 张量核心）、**`R0`/`R2`**（工作组 `SRAM` 蝶形网络）、**`R8`**（`[f32; 8]` 与 `Dot2`） |
| **4 · 客户端与边缘空间 `NPU`** | AMD `XDNA 2`（`AIE-ML v2`）、Qualcomm `Hexagon v68-v79`（`HVX`+`HMX`）、Apple `ANE`、`Hailo-8/10H` | `2D` `VLIW` 分块网格、`1024b` `HVX`（实测 `103 GMAC/s` `Measured`）、调色板化 `LUT16` 图引擎 | **`R3`**（`INT8 -> INT32` 精确移位舍入）、**`R1`**（`lut16` 调色板化）、**`R5`**（`Hailo` 空间 $L_1$ 范数） |
| **5 · `FPGA`、`CGRA` 与空间逻辑** | AMD `Kria XCK26`（`117k` `LUT6` + `1,248` `DSP48E2`）、`Virtex VU47P`（`9,024` `DSP48E2`）、`Artix-7`、`Versal`、Intel `Agilex 7`、Lattice `iCE40`、Efficient `E1` | `6` 输入 `LUT` 逻辑阵列 + 硬化 $27 \times 18 \to 45$ 位 `DSP48E2` 乘法器列 + `BRAM`/`UltraRAM` | **`R0`**（`LUT` 阵列运行 `BenesLUT6`）**与 `R3` 并发协同**（在全部 `1,248` 个 `DSP48E2` 上执行 `2× INT8` 双通道打包） |
| **6 · 网内 `DPU` 与硬件飞地** | NVIDIA `BlueField-3/4`（`256` 线程 `RISC-V` `DPA`）、AMD `Pensando`（`P4` `TCAM`+`SRAM`）、Marvell `OCTEON 10`、AWS `Nitro` | `400-800 Gbps` 线速数据包匹配-动作流水线与硬件飞地 | **`R0`**（`BenesLUT6` `1:1` 编译至 `P4` 匹配-动作表）+ **`R5`**（热带半环线速路由） |
| **7 · 存内计算（`PIM`）** | `UPMEM` `DRAM-PIM`（`DDR4` `DIMM` 内置 `2,560` 个 `32b` `RISC` `DPU`，带宽 `> 2 TB/s`）、SK Hynix `GDDR6-AiM`、Samsung `HBM-PIM` | 免乘法器 `RISC` 存储体处理器（每体 `64 KB` `WRAM`）与存储体级 `MAC` | **`R0`/`R1`/`R4`**（在 `DRAM` 存储体内部直接执行免进位 `RNS` + `10,000` 位 `BinaryHV` `XOR+POPCNT`） |
| **8 · 量子处理单元（`QPU`）** | 离子阱（`IonQ`、`Quantinuum`）、超导（`IBM Heron`、`IQM`、`Rigetti`）、中性原子（`QuEra`、`Pasqal`）、光量子（`Quandela`）、`D-Wave` | 原生 `GPI2`/`CZ`/里德堡阻塞/`QUBO` 量子采样 | **`R7`**（量子提议 $z^* \to$ 精确整数数字见证门槛 $C(z^*) = 1$，`H_res = 0`） |
| **9 · 经典光子张量与光学 `NTT` 引擎** | `Q.ANT LENA`（`TFLN` 模拟光子 `NPU`）、Lightmatter `MZI`、Optalysys `Etile` 光学 `NTT` | 非线性光波混频、$SU(N)$ Clements `MZI` 干涉网格、光学傅里叶/`NTT` | **`R7`**（光学提议 + 数字迭代残差精化 $r = b - A\hat{x}$）与 **`R4`**（`WDM` 每波长对应 `1` 个模数） |
| **10 · 神经形态事件驱动硅芯片** | SynSense `Xylo Audio 3`、Intel `Loihi 2`（`Hala Point`）、`SpiNNaker2`、BrainChip `Akida` | 同步整数 `CuBa-LIF` 核心（`Xylo`）与异步分级脉冲网格 | **`R3`**（`Xylo` `100%` 确定性整数 `SNN`）与 **`R7`**（`TTFS` 脉冲提议 + 数字门槛） |
| **11 · 热力学 `p-bit` 硅芯片** | Extropic `X-0`/`Z-1`（`p-bit` 热噪声）、Normal Computing `CN101` | 亚阈值 $k_B T$ 玻尔兹曼/吉布斯弛豫与 Ornstein-Uhlenbeck 扩散 | **`R7`**（飞焦级吉布斯采样提议，经精确整数能量/约束检查门控） |
| **12 · 机密 `TEE` 与 `ZKP`/`FHE` `VPU`** | Intel `TDX`、AMD `SEV-SNP`、NVIDIA `CC`、Fabric `VPU`、Cornami `TruStream`、Ingonyama | 硬件内存加密 + `Goldilocks`/`BabyBear`/`Mersenne31` `NTT` 与 `TFHE` | **`R4`**（素域 `NTT` `ZK-STARK` 证明）与 **`R0`**（`BenesLUT6` $\equiv$ `TFHE` 可编程自举） |
| **13 · 生物计算 / 湿件平台** | FinalSpark `Neuroplatform`、Cortical Labs `CL1` | 生长在 `CMOS` 多电极阵列（`MEA`）上的活体皮层类器官 / 神经元培养物 | **`R7`**（生物脉冲序列储层提议严格隔离在数字完成性谓词 $C(z^*) = 1$ 门槛之后） |
| **14 · 全球 `CPU` 向量 `ISA` 与 `MCU`** | `x86_64`（`AMX`/`AVX-512`）、`ARMv9`（`SME2`/`SVE2`）、`RISC-V`（`RVA23` `RVV`）、`s390x`、`OpenPOWER`（`MMA`）、`LoongArch64`、`Cortex-M55` + `Ethos-U55` | `128-1024b` 向量/矩阵寄存器与确定性 `SRAM`/`MRAM` `MCU` | **`R0`-`R6` + `R8`**（`11` 目标平台逐位精确 `840d67d0...` 与 `Ring R8` `1407af32...`，`0` `ULP`） |

<div id="51-end-to-end-multi-regime-forward-backward-and-ledger-execution-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.1 端到端多范畴前向、反向与账本结算执行流

在一个同时包含连续提示预填充、单用户自回归词元解码、在线持续权重更新与密码学能量结算的真实混合负载自主系统中，强行在全部四个阶段采用单一数字格式，必然招致严重的延迟、能耗或数值稳定性惩罚。在四范畴数值选择准则下，单次前向-反向-结算周期可以在不同数值表示之间平滑切换，且全程绝不丧失跨厂商逐位可复现性：

1. **预填充阶段（`Batch = 64`，范畴 II $\to$ `Ring R8` / `R3`）：** 输入上下文块在纵向向量化的 `[f32; 8]` `SIMD` `FPU` 归约树（`17.79-32.00 µs/tok`，比 `LUT6` 快 `1.66×-4.75×`）或 $K_{\text{tile}} \le 512$ 脉动 `INT8 -> FP32` 张量核心（`8,258,048 < 2^24`，舍入误差为 `0`）上高速执行。
2. **解码阶段（`Batch = 1` 冷 `DRAM` / `1 MB` L2 溢出，范畴 I $\to$ `R0`/`R1`/`Q24`）：** 自回归单词元生成自动切换至压缩达 `69.41×` 的 `Block64-QAT` `JouleBit-LUT6`（`15,108 B` 对比 `1,048,576 B` `f32`）或 `E8` 格码本，彻底规避 `DRAM` 带宽停顿（在 `Jetson Thor` 上速度快 `1.22×`，`TI INA238` `measured_j` 低 `1.18×`）。
3. **优化与运动学反馈阶段（范畴 III $\to$ `Ring R8` `f32`/`f64` + `Dot2`）：** 反向传播的微小梯度（$g \in [10^{-6}, 10^{-4}]$）在 `IEEE-754` `f32`/`f64` 中更新 `AdamW` 二阶矩 $v_t = \beta_2 v_{t-1} + (1 - \beta_2)g_t^2 \sim 10^{-15}$（`256 / 256` 个坐标全部存活，对比 `Q24` 中的 `0 / 256`），同时高条件数几何残差通过免 `FMA` 的 `106` 位 `Dot2` 精确求值。
4. **热力学账本结算阶段（范畴 IV $\to$ `ExactF64Superaccumulator`）：** 来自每一阶段的硬件能量读数按遥测等级（`measured_j`、`reported_j` 与 `est_j`）严格分仓隔离，各自折叠进对应等级专属的 `4,352` 位 `[u64; 68]` Kulisch 超级累加器（`sum_receipt_joules_exact_kulisch`），确保跨任意分布式工作节点置换顺序达成精确 `0.5 ULP` 的 Merkle 根一致。

<div id="52-summary-comparison-against-ideological-single-format-stacks" class="anchor-alias" aria-hidden="true"></div>

### 5.2 与意识形态化单一格式技术栈的综合对比

| 评估维度 | 纯 `FP16`/`BF16` 未固定顺序 `BLAS` 栈 | 纯定点 `Q24` + 标量三值栈 | `waiOS` 四范畴 + 九环（`R0`-`R8`）调和栈 |
|---|---|---|---|
| **跨 ISA `f32`/`f64` `ULP` 漂移** | 跨 `AVX-512`、`NEON` 与线程调度产生 `1-10+ ULP` 漂移 | 靠彻底禁用硬件 `FPU` 来规避 `f32` | 通过 `[f32; 8]` 纵向树与 `Dot2`，在 `10 / 10` 个合规 `ISA` 上实现 **`0` `ULP` 漂移（`1407af32...`）** |
| **微小梯度 `AdamW` 存活率（$g = 10^{-6}$）** | 未缩放 `FP16` 中为 `0%`（`< 6e-8`）；`FP32` 主权重中为 `100%` | **`0 / 256`（在 `Q24` 中 `100%` 下溢归零）** | 在范畴 III `f32`/`f64` 中实现 **`256 / 256`（`100%` 存活）** |
| **`Batch = 1` `1 MB` 缓存溢出效率（`Thor`）** | 溢出 `1 MB` 二级缓存（`65.69 µs`，`1,978.4 µJ` `INA238` `measured_j`） | **`53.67 µs`，`1,677.4 µJ` `INA238` `measured_j`（胜出 `1.22×` / `1.18×`）** | 自动路由至范畴 I `Block64` `LUT6`（`1,677.4 µJ` `measured_j`） |
| **`Batch = 64` / 缓存热驻留预填充（`Zen 5`）** | 速度快（约 `18 µs/tok`），但横向 `SIMD` 不具确定性 | 缓慢（`85.09 µs/tok`，`8,490.5 µJ` `RAPL` `reported_j`） | 在 `0` `ULP` 下实现 **`17.91 µs/tok`，`1,825.9 µJ` `RAPL` `reported_j`（胜出 `4.75×` / `4.65×`）** |
| **硬化 `DSP48E2` / 张量核心利用率** | 使用张量核心，但在 `K > 512` 时伴随非结合 `FP32` 漂移 | **`0 / 1,248`（`0%`）个 `DSP48E2` 被使用**（`100%` 硅算力搁浅） | 在 `H_proc = 0` 下点亮 **`100%` `DSP48E2`（`2× INT8`）与张量核心（`K_tile <= 512`）** |
| **跨尺度焦耳账本（`10^-21` 至 `10^+120 J`）** | 在灾难性相消下幻觉出 **`-1.0 J`** | 钳位/下溢（返回 `-5.96e-8 J`，符号与量级皆错） | **精确输出 `+2.8709267e-21 J`**（`0.5 ULP` `RNE`，`100%` 满足结合律的 `544 B` Kulisch） |

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 证伪准则与开放工程边界

本研究中的每一项数学与微架构主张均配有一项具体的反驳检验（`NUM-F1` 至 `NUM-F6`）及明确的开放工程边界：

| 证伪器编号 | 受检主张 | 具体反驳条件 | 当前实证状态与开放边界 |
|---|---|---|---|
| **`NUM-F1`** · *物理 IBM Z `s390x` `Ring R8` 一致性* | 我们在 `waiOS-H32` 中看到的 `s390x` `f32` 差异（`3.76e-6`）源于 `qemu-s390x 5.1.0` 的 `TCG` 缺陷，物理 `z15`/`z16`/`z17` 硅芯片与 `0.9999399566476458` 及 `Ring R8` `1407af32...` 逐位匹配 | 在原生 IBM `LinuxONE`（`z16`/`z17`）硬件上运行 `h33_float_double_reconciliation_bench` 时，与其余 `10` 种 `ISA` 产生 `>= 1 ULP` 的分叉 | 模拟器 `TCG` 缺陷已定位隔离；整数摘要 `840d67d0...` 已在 `s390x` 上匹配通过；原生 `LinuxONE` 硬件 `Ring R8` 收据已列入测试计划 |
| **`NUM-F2`** · *`LUT6` 对比 `f32` 缓存交叉点漂移* | 在 CPU 上，仅当低批大小（`Batch = 1..4`）下 `f32` 权重溢出本地缓存时，`LUT6` 才会击败 `f32` `FPU` | 在冷 `DRAM` 流式传输的 `7B-70B` 大模型（`4-140 GB` >> `192 MB` `SLC`）上，当 `Batch = 1` 时，`f32` 在延迟或焦耳上反超 `Block64` `LUT6` | 已在 `1.05 MB` 单投影尺度上验证该交叉点（`Thor` `1 MB` L2 溢出对比 `M3 Ultra` `32 MB` L2 热驻留）；完整的 `70B` 多层 `INA238` 交叉曲线仍待实测 |
| **`NUM-F3`** · *脉动 $K_{\text{tile}} \le 512$ 次正规数 / `BF16` 输入守卫* | 当 $|w|, |x| \le 127$ 且 $K_{\text{tile}} \le 512$ 时，`BF16` 承载的 `INT8 -> FP32` 脉动分块在一切内部树归约顺序下均保持精确（`0` 舍入误差） | 任何厂商张量核心或 `TPU` `MXU` 将中间 `FP32` 尾数截断至低于 `24` 位（例如未公开的类似 `TF32` 的 `19` 位累加器截断） | `24` 位 `FP32` 累加器精确性已在 `KulischExactFloat.lean` 中形式化证毕；硬件运行时自检会在启动时注入 `16,777,216` 对比 `16,777,217` 见证以侦测缩减尾数模式 |
| **`NUM-F4`** · *Kulisch `4,352` 位溢出包络* | `ExactF64Superaccumulator`（`[u64; 68]`）可无中间舍入地累加数百万个有限 `f64` 数值或乘积 | 超过 $2^{55}$ 个最大有限 `f64` 项（$\pm 1.798 \times 10^{308}$）同号相加，撑爆 $2^{2147}$ 之上的 `57` 个进位保护位 | `[u64; 68]` 在最高有效位之上提供了 `4,352 - 4,291 = 61` 个高位保护/符号位（发生进位溢出前可承受 `> 10^18` 次最大 `10^308` 累加）；非有限的 `NaN`/`Inf` 输入会被显式标记并拒绝 |
| **`NUM-F5`** · *超越函数 `CORE-MATH` 集成* | `Ring R8` 的跨 `ISA` 逐位可复现性从有理/点积内核（`+`、`-`、`*`、`/`、`sqrt`、`Dot2`）延伸至 `Softmax`/`RoPE` 超越函数 | 直接调用平台 `std` 的 `f32::exp` 或 `f32::sin` 会在 `glibc` 与 `libSystem` 之间引入 `0.5-2.0 ULP` 漂移 | `Ring R8` 的有理/GEMM/`Dot2`/Kulisch 原语已实现零平台 `libm` 调用；面向 `exp`/`sincos` 的完整 `#![no_std]` `0.5 ULP` `CORE-MATH` 多项式移植正在集成中 |
| **`NUM-F6`** · *`R7` 物理采样器拒绝率开销* | `R7` 提议与认证机制借助数字检查 $C(z^*) = 1$ 将含噪量子/光子/热力学硬件转化为 `H_res = 0` 引擎 | 当物理器件噪声导致接受概率 $\Pr[C(z^*) = 1] \to 0$ 时，反复提议消耗的总能量反超直接数字 `R0`-`R4` 求解 | 受 `Cinder` 微焦耳上限严格约束：若 `R7` 物理预言机提议在预算内未能满足 $C(z^*) = 1$，执行流将确定性地回退至精确数字环 `R3`/`R4` |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>Open Interface Engineering, "Where Anti-Float Dogma Fails: Reconciling waiOS and JouleDB with the IEEE-754 Float and Double Ecosystems," <code>hardware-invariance</code> Horizon <code>waiOS-H33</code> (<code>crates/waios-rings/src/ieee754_repro.rs</code>), 2026. <a href="/hardware-constellation/">/hardware-constellation/</a></li>
<li>IEEE Computer Society, <i>IEEE Standard for Floating-Point Arithmetic (IEEE Std 754-2019)</i>, New York, July 2019. doi:10.1109/IEEESTD.2019.8766229</li>
<li>A. Sibidanov, P. Zimmermann, and S. Glondu, "The CORE-MATH project," in <i>29th IEEE Symposium on Computer Arithmetic (ARITH)</i>, pp. 26-34, 2022. arXiv:2202.04177.</li>
<li>C. S. Wallace, "A suggestion for a fast multiplier," <i>IEEE Transactions on Electronic Computers</i> EC-13(1), pp. 14-17, 1964; L. Dadda, "Some schemes for parallel multipliers," <i>Alta Frequenza</i> 34, pp. 349-356, 1965.</li>
<li>B. D. Rouhani, R. Zhao, A. More, M. Hall, A. Khodamoradi, S. Deng, D. Choudhary, M. Cornea, E. Dellinger, K. Denolf, et al., "Microscaling data formats for deep learning," Open Compute Project (OCP) specification and <i>arXiv:2310.10537</i>, 2023.</li>
<li>Open Interface Engineering, "Closing the Specification-to-Binary Trust Gap: Zero-Axiom Rust-to-Lean Functional Extraction and Six-Kernel Proof Replay," <code>proofs/WaiosProofs/KulischExactFloat.lean</code>, 2026. <a href="/papers/rust-to-lean-six-kernel-extraction/">/papers/rust-to-lean-six-kernel-extraction/</a></li>
<li>T. Ogita, S. M. Rump, and S. Oishi, "Accurate sum and dot product," <i>SIAM Journal on Scientific Computing</i> 26(6), pp. 1955-1988, 2005. doi:10.1137/030601818</li>
<li>U. W. Kulisch, <i>Computer Arithmetic and Validity: Theory, Implementation, and Applications</i>, 2nd ed., De Gruyter, Berlin, 2013; U. Kulisch and V. Snyder, "The exact dot product as basic tool for long interval arithmetic," <i>Computing</i> 91(3), pp. 307-313, 2011.</li>
<li>B. Hayes, "Third base," <i>American Scientist</i> 89(6), pp. 490-494, 2001.</li>
<li>M. S. Viazovska, "The sphere packing problem in dimension 8," <i>Annals of Mathematics</i> 185(3), pp. 991-1015, 2017; H. Cohn, A. Kumar, S. D. Miller, D. Radchenko, and M. Viazovska, "The sphere packing problem in dimension 24," <i>Annals of Mathematics</i> 185(3), pp. 1017-1033, 2017.</li>
<li>A. Tseng, J. Chee, Q. Sun, V. Kuleshov, and C. De Sa, "QuIP#: Even better LLM quantization with Hadamard incoherence and lattice codebooks," in <i>Proceedings of the 41st International Conference on Machine Learning (ICML)</i>, 2024. arXiv:2402.04396.</li>
</ol>
