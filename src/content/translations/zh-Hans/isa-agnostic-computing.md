---
title: "超越 x86 与 Arm 双头垄断的指令集无关计算：横跨字节序、字长与开放向量架构的十一架构比特不变性"
deck: "剖析厂商数学库锁定以及隐式 C++ 指针宽度与字节序假设为何维持了处理器指令集架构（ISA）双头垄断，并在通用计算沙漏的下半部演示横跨十一种 32 位、64 位、小端序与大端序架构的零比特密码学输出不变性。"
lang: "zh-Hans"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*修订版 e1f71e37，2026年12月1日。交互式桥接图谱：[硬件星图（Hardware Constellation）](/hardware-constellation/) · [语言星图（Language Constellation）](/constellation/)。数据与代码：[research.openie.dev/data/](/data/)。*

> **2026年12月8日更正。** 本文为 `Apple M3 Ultra` 给出的能耗数值，是操作系统对单个进程的中央处理器（CPU）能耗的估计，不包含其他任何部分。不能按此成立的数值已标为撤回。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

二十余年来，通用计算与加速计算一直整合在两大主导指令集架构（`ISA`）生态系统周围，即 Advanced Micro Devices（`AMD`）与 `Intel` 工作站及服务器上的 `x86_64`，以及移动端、笔记本电脑与云原生处理器中的 `AArch64`（`Arm`），外加单一厂商的图形处理器（`GPU`）软件栈。传统观点将开放标准架构（`RISC-V`、`OpenPOWER`、`OpenSPARC`）、全新设计的主权架构（`LoongArch64`）、空间瓦片网格架构（`Tensix`、`Maverick-2`、语言处理器（`LPU`）与晶圆级引擎（`WSE`）设计）以及动态随机存取存储器存内计算（`DRAM-PIM`）架构落地缓慢的原因单纯归咎于硅芯片成熟度。然而，对生产级机器学习、数据库与系统运行时的审计揭示了一个更为尖锐的结构性根源：**由未固定归约顺序的浮点厂商库（`CUDA`、`oneDNN`、`Accelerate`）以及 `C`/`C++` 对 `64` 位指针宽度和小端序（`LSB`）内存布局的隐式假设所共同构筑的人为软件壁垒**。只要点亮一颗新处理器仍需移植数百万行手工汇编调优的数学内核，并排查静默的跨字节序序列化错误或归约漂移，挑战者芯片无论物理能效多高，都会在发布首日（Day 0）被拒之门外。

本文系统梳理了 `2025-2026` 年间挑战 `x86` 与 `Arm` 双头垄断的**五大全球硬件浪潮**，并在一项**十一架构编译二进制严苛测试**（`waiOS-H32`）中评估了 `waiOS` + `JouleDB`（`#![no_std]`、`#![forbid(unsafe_code)]`）确定性运行时。测试横跨三台物理宿主机（`Apple M3 Ultra` `Mach-O 64b arm64`、`AMD Zen 5` 可执行与可链接格式（`ELF`）`64b LSB x86-64`，以及 `NVIDIA`（`Blackwell` 架构）`Jetson Thor` `ELF 64b LSB aarch64`）与八个异构 `ISA` 编译 `ELF` 目标平台（发出 **`632` 条原生 2023 应用配置集（`RVA23`）向量扩展（`RVV`）`1.0` + `Zbb` 向量/位操作指令**的 `64` 位 RISC-V（`RV64`）、`LoongArch64` 龙芯扩展（`LSX`）`128` 位单指令多数据（`SIMD`）、小端序（`LE`）`OpenPOWER`、大端序（`BE`）`OpenPOWER`、大端序 International Business Machines（`IBM`）`Z s390x BE`、大端序可扩展处理器架构（`SPARC`）`V9 BE`、`32` 位 `x86 i686` 以及 `32` 位 `Arm ARMv7`），每一个目标平台均封存了**完全一致的 `256` 位密码学哈希（`BLAKE3`）与安全哈希算法（`SHA-256`）Merkle 根摘要**：`840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d`（横跨 `Block64-QAT` `Q24` 神经推理、`E8` Gosset 格解码、权重突触（`JSYN-v1`）容器、`10,000` 维 `BinaryHV` 联想召回以及 `Ed25519` 签名均实现 `0` 比特输出漂移）。将其置于 [`/constellation/`](/constellation/)（上方将 `270` 种已验证表层语法映射至 `131` 种通用构造）之下，`11` 种 `ISA` 加 `14` 类计算架构的硬件不变性共同拼合出一座**通用计算沙漏（Universal Computing Hourglass）**：任何编程语言均可确定性地降阶至任何双稳态或物理基底之上，彻底摆脱厂商锁定。

**通俗阐释**

1. 新兴开源芯片与专用计算机芯片（`RISC-V`、`OpenPOWER`、`LoongArch`、存内 `DRAM` 处理器与空间数据流阵列）之所以难以突围，不仅因为芯片设计本身困难，更因为主流人工智能（`AI`）与系统软件在暗中默认了 `Intel`/`AMD` 或 `Arm` 的芯片布局、`64` 位指针、小端字节序以及特定厂商的数学库。
2. 通过采用显式线格式字节序封装与精确代数环（`Q24`、`E8` 格、`10,000` 位超维向量与 `Ring R8`），在内存安全的 `#![no_std]` Rust 中编写核心计算与数据库基底（`waiOS` + `JouleDB`），任何能够执行加法、移位、异或（`XOR`）与置位计数的芯片，都能在发布首日（Day 0）直接运行整套技术栈，无需编写一行定制汇编移植代码。
3. 在**十一种截然不同的处理器目标平台**上完成编译与执行后（涵盖 `32` 位与 `64` 位字长、小端序与大端序字节排列（`s390x`、`SPARC V9`、`OpenPOWER BE`）以及开放的 `RISC-V RVA23` 向量指令），全部十一个目标平台均产出了**完全一致的 `256` 位密码学哈希（`840d67d0...956d`）**，甚至在整数流水线保持 `100%` 精确的同时，揪出了旧版大型机模拟器内部隐藏的一处浮点缺陷。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 术语与证据标签

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB：指令集架构、中央处理器、图形处理器、神经网络处理器、张量处理器、语言处理器、可重构数据流单元、数据处理器（在注明处亦指 `UPMEM` DRAM 处理单元）、量子处理器、脉冲神经网络、微控制器单元、现场可编程门阵列、粗粒度可重构阵列、专用集成电路、超长指令字、乱序执行、每周期指令数，以及重排序缓冲区</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA：最低有效字节优先（小端序）、最高有效字节优先（大端序）、小端序、大端序、可执行与可链接格式（`ELF32`、`ELF64`）、嵌入式应用程序二进制接口第 5 版、应用程序二进制接口、电气和电子工程师协会（`IEEE-754`）、末位单位、微型代码生成器、快速模拟器（Quick Emulator）、基板管理控制器、保密协议、开源软件、开源实验室（Oregon State University），以及欧洲航天局</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX：64 位 RISC-V、通用压缩 RISC-V 配置集、RISC-V 2023 应用配置集（`RVA23`）、RISC-V 向量扩展（`RVV 1.0`）、RISC-V 矩阵扩展、64 位 LoongArch、龙芯 `128` 位与 `256` 位 SIMD 扩展、龙芯二进制翻译、64 位申威架构、Elbrus 2000 VLIW 架构、OpenPOWER 向量标量扩展、矩阵乘辅助单元、SPARC 视觉指令集、高级向量扩展、流式 SIMD 扩展、Arm 高级 SIMD、可扩展向量扩展第 2 版、可扩展矩阵扩展第 2 版，以及高级矩阵扩展</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS：存内计算、动态随机存取存储器、静态随机存取存储器、磁阻式随机存取存储器、工作 RAM（`UPMEM`）、高带宽内存、双倍数据速率第 4 代同步 DRAM、双列直插式存储模块、高速外设组件互连标准、片上网络、自定义功能单元（`FPGA` 紧耦合核扩展）、寄存器传输级、超高速集成电路硬件描述语言、智能计算架构（`NextSilicon`）、热力学采样单元（`Extropic`），以及每秒万亿次运算</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT：硬件不变操作系统基底（`waiOS`）、Reality Code Engine、`JouleDB` 权重突触格式（`JSYN-v1`）、查找表（`JouleBit-LUT6`）、量化感知训练（`Block64-QAT`）、每权重比特数、有符号 40.24 定点环、超维向量（`BinaryHV`）、规范 `waiOS` 代数/物理环（`R0` 至 `R8`）、异或运算，以及置位计数</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1：`BLAKE3` 256 位密码学哈希、安全哈希算法（`SHA-256`）、macOS 混合内核（`XNU`）、Apple 活动监控单元能量计数器、运行平均功率限制片上能量计数器、Texas Instruments（`INA238` 直流轨功率监测器）、直流电、统一计算设备架构、底层虚拟机编译器基础设施（`LLVM`）、向量长度无关、硬件向量寄存器位宽（`VLEN`）、Khronos C++ 异构编程层（`SYCL`）、面向可移植性的异构计算接口、张量虚拟机（`Apache TVM`）、多级中间表示、电路 IR 编译器与工具、中间表示执行环境（`MLIR-IREE`）、电子设计自动化、铁电 RAM、循环冗余校验、伽罗瓦域（`GF(2^255 - 19)`）、联邦信息处理标准（`FIPS 180-4`）、C 编程语言，以及指令集无关研究证伪器前缀（`ISA-F1` 至 `ISA-F5`）</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX：64 位与 32 位 RISC-V 配置集（`RV64IM`、`RV32IMAC`）、64 位 Arm（`ARM64`）、可扩展向量扩展、瓦片矩阵乘法（`Intel AMX TMUL`）、IBM `POWER` / `POWER10` 服务器架构、可扩展处理器架构（`SPARC V9`、抗辐射加固 `LEON` / `LEON4` / `GR740`）、ETH Zürich `CVA6` 应用级 RISC-V 核心、Xilinx `Kria KV260`（`XCK26`）与 `Artix-7`（`XC7A100T` / `XC7A200T`）FPGA、Qualcomm `QCM6490`、Alif Ensemble `DK-E7`、Scaleway `EM-RV1` 裸金属 RISC-V 服务器、DeepComputing `DC-ROMA III`，以及 Mini-`ITX` 主板规格</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB：Advanced Micro Devices、NVIDIA 加速计算（`Jetson AGX`）、International Business Machines、`SK Hynix`、苏黎世联邦理工学院（`ETH`）、加利福尼亚大学伯克利分校（`ELF` `UCB` 机器标签）、欧洲高性能计算欧洲 RISC-V 数字自主计划（`DARE`）、Tenstorrent（`TT-Metalium`）、`Q.ANT` 光子处理器、Cerebras 晶圆级引擎（`WSE-3`）、人工智能、高性能计算、软件开发工具包、可信计算基、`seL4` 保护域、数字信号处理器、Hexagon 向量扩展、WebGPU 着色语言、标准可移植中间表示（`SPIR-V`）、并行线程执行、数据并行 C++（`DPC++`）、基础线性代数子程序、余数系统、8 位与 4 位整数、Brain Floating Point 16、16 位与 32 位浮点数、融合乘加、互补金属氧化物半导体、D 型触发器、处理单元（`liquid_silicon_pe`）、零知识证明、可信执行环境、键值注意力缓存、分离式整数 `KV` 缓存线格式头、电源管理集成电路（`qcom_pmic`）、GPT 生成统一格式、WebAssembly（`wasm32-wasip1`）、千字节、兆字节、吉字节与太字节</li>
</ul>

本研究中的每一个定量数值均携带明确的来源认识论标签，且每一个执行目标均严格区分物理硬件功率实测与异构 `ISA` 功能一致性验证（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

| 标签 | 认识论范围 |
|---|---|
| **推演预测（Projection）** | 建立在明确陈述的硅芯片流片或标准采纳假设之上的前瞻性路线图场景 |
| **厂商报告（Company-reported）** | 由芯片厂商或联盟声明、未经独立外部审计的芯片规格、主频/核心数或 SDK 能力 |
| **监管备案（Filed）** | 经正式批准的技术规范或公共机构资助披露（例如 `RISC-V International RVA23` 或 `EuroHPC DARE`） |
| **文献报告（Literature / Reported）** | 由外部研究人员发表的同行评审计算机体系结构或编译器研究结果 |
| **实测（Measured）** | 来自可复现 Open Interface Engineering 研究产物（`h32_alt_isa_revolution_gauntlet.rs`、`results/h32_alt_isa_revolution_proof.json`；`Signed Provenance · Self-Checked`）的确定性编译二进制审计（`llvm-objdump`、`readelf`）、密码学 `BLAKE3` / `SHA-256` Merkle 摘要或物理宿主机能量读数。在 `QEMU` 用户态/系统态模拟下执行的异构 `ISA` `ELF` 目标均明确标注为 **`unmetered`**（`board_metered: false`，仅检验 `ISA`/字节序/字长功能一致性，绝不伪造模拟能量），而物理 `NVIDIA Jetson Thor`（`TI INA238` `measured_j`）、`AMD Zen 5`（`Linux RAPL` `reported_j`）与 `Apple M3 Ultra`（`XNU AMU` `reported_j`）则携带经校准的硬件遥测读数 |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. 解构保护 `x86` 与 `Arm` 双头垄断的人为软件壁垒

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 将现代软件锁定在两大 `CPU` 家族上的三项隐含假设

为何全新设计的处理器（哪怕是背靠现代半导体工艺节点的开放标准架构）在运行人工智能（`AI`）、数据库与系统工作负载时，仍屡屡面临长达数年的软件点亮延迟？对主流 `C++` 与 `Python` 软件栈（`PyTorch`、`TensorFlow`、`vLLM`、`llama.cpp`、RocksDB 及嵌入式中间件）的审计分离出了三种普遍存在的软件反模式：

1. **厂商内核按 `ISA` 组合爆炸（$M \times N$ 个手写内核）。** 主流推理与线性代数栈依赖数百万行特定于架构的汇编内建函数（`CUDA PTX`、`Intel oneDNN` `AVX-512`/`AMX`、`Arm Compute Library` `NEON`/`SVE`、`Apple Accelerate`）。要在 $N$ 种处理器架构上支持 $M$ 种量化/算子变体，就必须编写并维护 $O(M \times N)$ 个 `unsafe` 汇编后端。任何缺乏专属 50 人内核工程团队的挑战者 `ISA`，都只能退回运行未优化的标量回退循环，性能比芯片真实物理能力低 `10×-100×`。
2. **隐式小端序（`LSB`）内存重解释（`reinterpret_cast` 类型双关隐患）。** 传统 `C`/`C++` 张量加载器（`GGUF`、`mmap` 扁平结构体、`Protobuf` 快速路径）习惯于假定宿主机内存为小端序，将原始文件或套接字字节指针直接强转为 `uint32_t*`、`uint64_t*` 或 `float*`。在大端序（`MSB`）企业级、电信级及航空航天架构（`IBM Z s390x`、`OpenPOWER BE`、`OpenSPARC V9 / LEON`）上，无视字节序的指针强转会悄无声息地打乱每一个权重、头部长度字段与哈希状态。
3. **隐式 `64` 位指针宽度（`usize == 64` 截断与哈希漂移）。** 直接对 `usize` 长度进行哈希而不做规范 `u64` 封装（`to_le_bytes()`），或默认存在 `> 4 GiB` 虚拟内存区的系统，在 `32` 位嵌入式、工业控制及抗辐射加固目标平台（`i686`、`ARMv7`、`RV32IMAC`、`UPMEM` `32` 位 `DRAM` `DPU`）上要么无法通过编译，要么会产出分叉的摘要。

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 三项可检验假设（`H1` 至 `H3`）

我们按递进顺序提出并检验三项假设：

- **`H1`（十一架构零漂移不变性假设）：** 基于显式规范小端序线格式封装，在 `#![no_std]` `#![forbid(unsafe_code)]` Rust 中表达神经推理（`Block64-QAT` `Q24`）、最优球堆积格量化器（`E8`）、联想超维向量（`10,000` 位 `BinaryHV`）、权重容器（`JSYN-v1`）以及密码学 Merkle 收据，能够在横跨 `32` 位与 `64` 位字长、`LSB` 与 `MSB` 字节序的 `11` 种编译架构上产出**完全一致的 `256` 位 `BLAKE3` 与 `SHA-256` Merkle 摘要（`0` 比特漂移）**。
- **`H2`（零内建函数开放向量自动向量化假设）：** 由于 `waiOS` 内层循环（`JouleBit-LUT6`、`Block64`、`BinaryHV` `XOR + POPCNT`）由无指针别名干扰的纯数据并行整数切片折叠构成（严格遵循 `&[u64]` / `&[u8]` 借用规则），`rustc`/`LLVM` 能够将*完全相同的可移植 Rust 源码*自动降阶为 **`632` 条原生 `RISC-V RVA23`（`RVV 1.0` + `Zbb`）向量/位操作指令**以及 `LoongArch64` `LSX` `128` 位 `SIMD` 指令，所需的目标平台专属 `unsafe` 内建函数为 `0`。
- **`H3`（通用计算沙漏假设）：** 在规范确定性形式（`Form`）与 `R0`-`R8` 代数环上方配接 [`/constellation/`](/constellation/)（`270` 种已验证表层语言语法 $\to$ `131` 种构造），并在下方配接 [`/hardware-constellation/`](/hardware-constellation/)（`11` 种 `CPU` `ISA` + `14` 个加速器家族），可将原本 $O(L \times F)$ 的“语言 × 硬件”移植矩阵收敛为 $O(L + F)$ 的线性投影。

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. 超越 `x86` 与 `Arm` 的五大全球架构浪潮分类谱系（`2025-2026`）

纵览开放标准、主权研发计划、空间计算初创公司、存储厂商及可重构逻辑领域的全球处理器设计，可以归纳出五股截然不同的架构浪潮（`Literature / Reported`、`Filed` 与 `Company-reported`）：

| 全球浪潮 | 代表性 `ISA`、芯片与机构（`2025-2026`） | 向量、矩阵与内存原语 | Rust / `Linux` 工具链成熟度与坦诚边界 |
|---|---|---|---|
| **第 1 浪潮 · 开放免版税通用 `CPU` `ISA`** | **`RISC-V RVA23`** [1]（`DeepComputing` Framework 13 主板、`SpacemiT K3`、`Tenstorrent Ascalon` `8` 发射 `OoO`、`AheadComputing`、`Ventana Veyron V2`、`OpenXiangShan Kunminghu-v3` [2]、`EuroHPC DARE`）；**`OpenPOWER v3.1`** [3]（`IBM POWER10/11`、`Raptor Talos II`/`Blackbird` 无闭源固件开放 `BMC`、`Microwatt`）；**`OpenSPARC V9 / LEON4 / NOEL-V`**（`Frontgrade Gaisler` `GR740` 宇航芯片）与 **`J-Core`**（`SuperH`） | `RVA23` 强制要求 **`RVV 1.0`**（`128-1024b`）、**`Zbb`**（`cpop`）、**`Zvbb`**（`vcpop.v`）；`OpenPOWER` 提供 `128b` `VSX` + 核内 **`MMA`**（`INT8`/`INT4`/`BF16`）；`SPARC VIS` | 官方 Rust Tier-2 支持（`riscv64gc`、`powerpc64le`、`powerpc64`、`sparc64`）。`RVA23` 芯片（`2025-2026`）弥补了早期前 `RVA23` 开发板的向量短板；`OpenPOWER` 在所有者可审计服务器（`OSU OSL`）领域表现优异，但缺乏笔记本形态；`LEON` 面向 `ESA` 抗辐射加固航空电子系统 |
| **第 2 浪潮 · 主权全新设计 `CPU` `ISA`** | **`LoongArch64`（`LA64`）** [4]（`Loongson 3A6000`、`3B6600` 桌面芯片、`3C6000` `16-64c` 服务器芯片、`2K3000` SoC）；**`SW64`**（`SW26010-Pro` `384` 核便笺式存储器 HPC）；**`Elbrus E2K`**（每周期 `25` 操作显式 `VLIW`） | `LoongArch` **`LSX`**（`128b` `SIMD`、`vpcnt`）+ **`LASX`**（`256b` `SIMD`）+ `LBT`；`SW64` `512b` `SIMD` + 核内便笺式存储器 | **`loongarch64-unknown-linux-gnu` 已列为官方 Rust Tier-2**（`Linux 5.19+`、上游 `LLVM` 支持、商用主板约 `~\$260-\$420` 且无需 `NDA`）；相比之下，`SW64` 与 `E2K` 仍受限于封闭的区域编译器分支 |
| **第 3 浪潮 · 空间、瓦片网格与运行时数据流 `ISA`** | **Tenstorrent `Tensix`**（`Wormhole n150/n300`、`Blackhole`、开源 `TT-Metalium` [5]）；**NextSilicon `Maverick-2`**（`5 nm` `ICA`）；**Groq `LPU`** [6]；**Cerebras `WSE-3`**；**SambaNova `RDU`**；**Mill Computing** Belt `ISA` | 消除 `40%-60%` 的 `OoO` 寄存器重命名/`ROB`/缓存一致性硅面积税：`Tensix` 每个瓦片集成 `5` 个精简 `RISC-V` 核心 + `1.5 MB` `SRAM` + `2D` `NoC`；`LPU`/`WSE-3` 以确定性流式调度 `230 MB-44 GB` `SRAM` | 与 `waiOS` 的 `0.461-1.45 BPW` `Block64` 分块天然契合，可 `100%` 装入瓦片内 `SRAM` 运行，外部 `DRAM` 流量为 `0` |
| **第 4 浪潮 · 存内计算（`PIM`）与 `R7` 物理预言机** | **`UPMEM` `DRAM-PIM`** [7]（在 `DDR4` `DIMM` 内存条内部集成 `2,560` 个独立 `32` 位多线程 `RISC` `DPU`，每核 `64 KB` `WRAM`，内部总带宽 `> 2 TB/s`）；`SK Hynix AiM` / `Samsung HBM-PIM`；`SynSense Xylo`、`Loihi 2`、`Extropic TSU`、`Q.ANT`、`IonQ`/`QuEra` | 上游 `LLVM` `dpu-upmem-dpurte-clang` 将 `#![no_std]` 代码直接编译进 `2,560` 个内存体核心；物理采样器负责提议 `R7` 候选解 | `UPMEM` 消除了 `JouleDB` `10,000` 维 `BinaryHV` `XOR + POPCNT` 与无进位 `R4` `RNS` 上的 CPU 内存总线瓶颈；`R7` 物理采样器经由整数门槛锁定至 `H_res = 0` |
| **第 5 浪潮 · 开放 `FPGA` 软核 + 定制 `CFU`** | 综合部署于市售 `AMD Kria KV260`（`XCK26`）与 `Artix-7`（`XC7A100T` / `XC7A200T`）板卡上的 **`VexRiscv` / `NaxRiscv`** [8]、**ETH Zürich `CVA6`**、**`Microwatt` `OpenPOWER`** | 紧耦合 `RISC-V` 自定义功能单元（`CFU`），在 `1` 个时钟周期内执行 `JouleBit-LUT6` / `BenesLUT6` | 定制 `ASIC` 流片成本为 `0`；开源 `Yosys + nextpnr`（`openXC7`）工具链彻底摆脱专有 `EDA` 许可证服务器 |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. 十一架构编译二进制严苛测试（`waiOS-H32`）

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 跨字节序（`LSB`/`MSB`）、跨字长（`32`/`64` 位）与多 `ISA` 验证（`H1` 与 `H2`）

为了在不依赖源码级 `#cfg` 变通补丁或逐目标误差容限的前提下检验 `H1` 与 `H2`，我们将同一份 `#![no_std]` `#![forbid(unsafe_code)]` 工作负载源码 `h32_alt_isa_revolution_gauntlet.rs` 编译为横跨**十一种不同架构目标**（`3` 台物理实验室硅芯片宿主机 + `8` 个异构 `ISA` 目标平台）的原生 `Mach-O` 与静态 `Linux` `ELF32`/`ELF64` 二进制文件，并执行端到端验证（`Measured`，封存于 `results/h32_alt_isa_revolution_proof.json`）：

![展示十一种架构矩阵的示意图，涵盖编译二进制格式、ISA 家族、32 位与 64 位字长、小端序 LSB 与大端序 MSB 字节序、包含 632 条原生 RISC-V RVA23 RVV 1.0 + Zbb 指令在内的向量与位操作配置集、顺序 f32 余弦审计（分离出 QEMU 5.1.0 s390x TCG 缺陷与其他 10/10 个目标精确一致的 0.999940），以及 11/11 逐位一致的 256 位 BLAKE3 + SHA-256 Merkle 摘要 840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d，并明确区分物理宿主机 measured_j/reported_j 与异构目标 unmetered 标签。](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*图 1. 十一架构编译 `Mach-O` / `ELF` 不变性矩阵（`waiOS-H32`）。每一个 `32` 位、`64` 位、小端序（`LSB`）与大端序（`MSB`）目标平台均封存了完全一致的 `256` 位 `BLAKE3` + `SHA-256` Merkle 摘要 `840d67d0...52d18956d`（`0` 比特输出漂移）。异构 `QEMU` 目标均携带 `unmetered` 一致性标签，与物理宿主机硬件遥测严格隔离。另提供 [PNG 副本](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png)。*

| 目标编号与二进制格式 | `ISA` 家族 | 字长 / 字节序 | 向量与位操作配置集 | 遥测范围 | `f32` 余弦审计 | `Q24` + `E8` + `BinaryHV` + Merkle `BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`**（`Mach-O 64b arm64`） | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | 物理实测（`XNU AMU` `reported_j`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`**（`ELF 64b LSB x86-64`） | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42`（`AVX-512` 宿主机） | 物理实测（`Linux RAPL` `reported_j`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`**（`ELF 64b LSB aarch64`） | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | 物理实测（`TI INA238` **`measured_j`**） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`**（`ELF 64b LSB UCB RISC-V`） | **`RISC-V`（`RV64`）** | `64b` · `LSB` | `RV64GC` + **`632` 条 `RVA23` `RVV 1.0`+`Zbb` 指令** | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`**（`ELF 64b LSB LoongArch`） | **`LoongArch`（`LA64`）** | `64b` · `LSB` | `loongarch64_lsx128`（`128b` `LSX` `SIMD`） | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`**（`ELF 64b LSB PowerPC64`） | **`OpenPOWER`（`v3.1`）** | `64b` · `LSB` | `openpower_ppc64le_vsx` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`**（`ELF 64b MSB PowerPC64`） | **`OpenPOWER`（`v3.1`）** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`**（`ELF 64b MSB IBM S/390`） | **`IBM Z`（`z/Arch`）** | `64b` · **`MSB`** | `s390x_zvector_be` | 功能一致性（`unmetered`） | `0.00000376` *（`QEMU 5.1` `TCG` 缺陷）* | **`840d67d0...52d18956d`** *（逐位精确！）* |
| **9 · `OpenSPARC V9 BE`**（`ELF 64b MSB SPARC V9`） | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`**（`ELF 32b LSB 80386`） | `x86`（`32` 位） | **`32b`** · `LSB` | `i686_sse2_32b` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`**（`ELF 32b LSB EABI5`） | `ARMv7`（`32` 位） | **`32b`** · `LSB` | `armv7_vfp_32b` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 十一目标严苛测试的三项实证发现

1. **横跨三个大端序（`MSB`）与两个 `32` 位目标的规范线格式字节序准则。** 每一个整数 `Q24` `Block64-QAT` 点积（`cos_ppm = 999,911`）、`8` 维 $E_8$ Gosset 格解码、`JSYN-v1` 权重序列化、`10,000` 位 `BinaryHV` 联想召回、`Ed25519` 签名以及 `SHA-256` `MerkleTree` 树根，均收敛至 `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d`（`11 / 11` 精确一致）。形式化地，令 $\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ 表示规范小端序字节投影（`u64::to_le_bytes`），并令 $\operatorname{dec}_{\text{LE}}$（`u64::from_le_bytes`）表示其在 `LSB`（恒等传送）与 `MSB`（单条硬件 `bswap` / `rev` 指令）加载/存储路径上的精确左逆：

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **精确整数环的故障隔离能力（捕获 `s390x` `QEMU 5.1.0` 缺陷）。** 在运行于 `qemu-s390x 5.1.0` 之上的大端序 `s390x` 目标上，`TCG` 向量寄存器别名混叠破坏了诊断性 `f32` 余弦检查（结果为 `3.76 × 10^-6`，而其余全部 `10` 种 `ISA` 均为 `0.9999399566476458`；详见 [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/) 的分析），然而在*完全同一个 `s390x` 二进制文件内部*运行的纯整数 `waiOS` + `JouleDB` 流水线却丝毫不受影响，依然产出了完全精确的 `256` 位全集群摘要 `840d67d0...52d18956d`。
3. **零 `unsafe` 原生 `RISC-V RVA23`（`RVV 1.0` + `Zbb`）向量代码生成（`632` 条指令）。** 对使用 `-C target-feature=+v,+zbb` 编译的 `#![no_std]` `#![forbid(unsafe_code)]` `riscv64gc-unknown-none-elf` 构建产物（`crates/waios-jouledb/src/alt_isa.rs`）进行反汇编后确认，编译器在未借助任何内联汇编块的情况下，由安全可移植 Rust 自动生成了 **`632` 条原生 `RVV 1.0` 向量与 `Zbb` 位操作指令**（`vsetivli zero, 8, e64, m4, ta, ma`、`vle64.v v8, (a0)`、`vxor.vv`、`cpop`）。

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 横跨 `RV64 RVA23`、`LoongArch64 LSX` 与大端序 `MSB` 目标的汇编级降阶

为了理解为何 `#![forbid(unsafe_code)]` Rust 无需借助特定架构内建函数即可在新兴开放架构与主权 `ISA` 上实现高向量利用率，不妨考察 `h32_alt_isa_revolution_gauntlet.rs` 内部的三个核心热循环内核：

1. **`10,000` 位 `BinaryHV` 联想汉明召回（`[u64; 157]` `XOR + POPCNT`）：**
   在可移植 Rust 中编写为定长 `[u64; 157]` 切片上的迭代器拉链折叠（`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`）后，`LLVM` 可同时识别出零别名切片边界与硬件置位计数语义：
   - 在 **`RISC-V RVA23`（`+v,+zbb`）**上，`rustc` 配置 `RVV 1.0` 的 `64` 位向量寄存器组（`vsetivli zero, 8, e64, m4, ta, ma`），通过 `vle64.v` 连续流式加载 `u64` 字，通过 `vxor.vv` 计算按位差异，并调用原生 `Zbb` `cpop` / 向量置位计数归约，构成了所生成的 **`632` 条 `RVV 1.0` + `Zbb` 指令**的主体部分。
   - 在 **`LoongArch64`（`loongarch64-unknown-linux-gnu`）**上，`LLVM` 在无需哪怕一个 `loongarch64` `#cfg` 属性的前提下，将完全相同的循环降阶为 `128` 位 `LSX` 向量加载（`vld`）、`vxor.v` 与 `vpcnt.d`（`64` 位通道置位计数）。
   - 在**大端序 `IBM Z s390x` 与 `OpenPOWER BE`** 上，规范 `u64::from_le_bytes` 编译为单条硬件字节反转加载指令（`s390x` 上的 `lrvg`，`PowerISA` 上的 `ldbrx`），此后寄存器级的 `XOR` 与 `POPCNT`（`popcnt` / `cntpopd`）在比特置换下具有天然的代数不变性！

2. **规范 `Q24` `Block64-QAT` 累加（`i64` / `i128` 精确环）：**
   不同于浮点 `SIMD` 水平归约（其 `vfadd` 归约树的舍入结果会随 `128b` `LSX`、`256b` `LASX`、`512b` `AVX-512` 乃至可变长度 `VLEN` `RVV` 而变化），$\mathbb{Z}/2^{64}\mathbb{Z}$ 与 $\mathbb{Z}/2^{128}\mathbb{Z}$ 中的 `Q24` 整数加法**严格满足结合律与交换律**：

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   因此，诸如 `RISC-V RVV 1.0`（`VLEN = 128..1024`）与 `Arm SVE2`（`128..2048`）之类的向量长度无关（`VLA`）架构，即便在不同代际芯片间动态改变硬件向量寄存器位宽，也不会改变哪怕一个输出比特！

3. **`E8` Gosset 格解码（$D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$）：**
   解码 `8` 维 $E_8$ 格码字仅使用 `8` 字节奇偶校验（`XOR` 和的偶性）与精确半整数移位（`i32` 倍增网格），无论在 `32` 位 `ARMv7`/`i686` 双寄存器对上，还是在 `64` 位 `RV64`/`LA64`/`OpenPOWER` 宽寄存器上，执行结果均分毫不差（全部 `11 / 11` 个目标平台均为 `cos_ppm = 999,911`）。

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 规范线格式封装原语与反汇编 `RVA23` 向量循环

我们在外部 `C++` 张量运行时中遇到或审计出的每一处跨 `ISA` 缺陷，追根溯源都源于隐式宿主机字节序内存强转，或是与指针等宽的整数序列化。在 `crates/waios-jouledb/src/alt_isa.rs` 中，三条 `#![no_std]` `#![forbid(unsafe_code)]` 规则使宿主机字节序与 `usize` 宽度对上层逻辑完全透明：

```rust
#![no_std]
#![forbid(unsafe_code)]

/// Canonical little-endian u64 word loader: compiles to 1 load on LSB,
/// and 1 hardware byte-reverse load (`lrvg` on s390x, `ldbrx` on PowerISA) on MSB.
#[inline(always)]
pub fn read_u64_le_exact(buf: &[u8], offset: usize) -> Option<u64> {
    let slice = buf.get(offset..offset.checked_add(8)?)?;
    let bytes: [u8; 8] = [
        slice[0], slice[1], slice[2], slice[3],
        slice[4], slice[5], slice[6], slice[7],
    ];
    Some(u64::from_le_bytes(bytes))
}

/// 10,000-bit BinaryHV Hamming distance: autovectorizes to RVV 1.0 + Zbb (`cpop`),
/// LoongArch64 LSX (`vpcnt.d`), AVX-512 (`vpopcntq`), and NEON (`cnt`) with 0 unsafe.
pub fn binary_hv_hamming_10k(a: &[u64; 157], b: &[u64; 157]) -> u32 {
    let mut dist: u32 = 0;
    let mut i: usize = 0;
    while i < 157 {
        dist += (a[i] ^ b[i]).count_ones();
        i += 1;
    }
    dist
}
```

对编译生成的 `riscv64gc-unknown-none-elf` 产物执行 `llvm-objdump -d --mattr=+v,+zbb` 检查可以看到，`LLVM` 将上述安全 Rust 循环直接转化为由硬件调度的 `RVA23` 向量寄存器组指令：

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 已封存 `840d67d0...52d18956d` 摘要的逐子系统拆解

`256` 位 `BLAKE3` + `SHA-256` Merkle 根 `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` 并非检验某个简单的标量校验和，而是将六个涵盖数值、几何、数据库与密码学的不同阶段按序串联起来，使得**任何一个阶段哪怕出现 `1` 比特偏差，都会级联扩散至最终封存摘要**：

| 严苛测试阶段 | 数学 / 数据结构运算 | 横跨 `11` 个目标受压检验的字长 / 字节隐患 | 实测跨目标结果 |
|---|---|---|---|
| **阶段 1 · `Block64-QAT` `Q24`** | 有符号 `40.24`（`i64`/`i128`）中的 `256 × 1024` 亚比特查表投影 | `32b`（`i686`、`ARMv7`）与 `64b` 寄存器间的符号扩展；`u8` 增益移位 | `cos_ppm = 999,911`（`11 / 11` 逐位精确） |
| **阶段 2 · `E8` Gosset 格** | `8D` $D_8^+$ 陪集奇偶校验码本解码（`XOR` + 半整数移位） | 有符号右移舍入与 `MSB` 对比 `LSB` 字节通道索引 | `0` 比特分叉（`11 / 11` 逐位精确） |
| **阶段 3 · `JSYN-v1` 容器** | 二进制权重容器编码、头部 `CRC`/摘要校验与零拷贝重解析 | `usize`（`32b` 对比 `64b`）长度字段归一化为 `u64::to_le_bytes` | 线格式字节完全一致（`11 / 11` 逐位精确） |
| **阶段 4 · `10,000` 维 `BinaryHV`** | `[u64; 157]` 联想捆绑、循环置位移位与汉明 top-$k$ 检索 | 跨字比特循环移位与 `MSB` 寄存器 `POPCNT` 不变性 | 排序与距离完全一致（`11 / 11`） |
| **阶段 5 · `Ed25519` 签名** | 确定性 Curve25519（`GF(2^255 - 19)`）标量点乘（`5`×`51`b / `10`×`26`b 分肢） | `32b × 32b -> 64b` 对比 `64b × 64b -> 128b` 进位分肢传播 | `64 B` 签名完全一致（`11 / 11`） |
| **阶段 6 · `SHA-256` Merkle + `BLAKE3`** | 多叶节点 `JouleDB` `MerkleTree` 折叠 + `256` 位 `BLAKE3` 分块压缩 | 同一二进制内大端序 `SHA-256` `u32` 字对比小端序 `BLAKE3` `u32` 字！ | **`840d67d0...52d18956d`（`11 / 11`）** |

值得留意阶段 6 刻意设计的双向字节序交叉施压：`SHA-256` 原生是*大端序* `32` 位字算法（`FIPS 180-4`），而 `BLAKE3` 原生则是*小端序* `32` 位字算法。在同一个二进制文件内横跨 `8` 种小端序架构与 `3` 种大端序架构（`OpenPOWER BE`、`s390x BE`、`OpenSPARC V9 BE`）同时执行这两种算法，从正反两个方向共同验证了对称的字节序正确性。

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. 通用计算沙漏：统一 `/constellation/` 与 `/hardware-constellation/`

![通用计算沙漏示意图。上半锥体：/constellation/ 中编目的 12,117 种人类编程语言与 270 个经语法验证的前端（COBOL、Fortran、C、C++、Rust、Python、TypeScript、Lean、Verilog）提升为 131 种通用构造。狭窄确定性腰部：规范 RCE 状态机形式 P = (S, E, delta, D, lambda) + waiOS R0 至 R8 精确代数环 + WAIOS-SLS-ZC1 零拷贝区段（H_proc = 0，BLAKE3 + COSE_Sign1 收据）。下半锥体：/hardware-constellation/ 中已验证的 11 个 CPU ISA/字节序/字长目标（x86_64、AArch64、RV64 RVA23、LoongArch64、OpenPOWER LE/BE、s390x BE、SPARC V9 BE、i686、ARMv7）与 14 个全球加速器家族（TPU、LPU/WSE-3/Tensix、GPU、NPU、FPGA、DPU、UPMEM PIM、QPU、光子、神经形态、热力学、ZKP/TEE、湿件、裸金属 MCU）。](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*图 2. 通用计算沙漏（`O(L + F)` 复杂度对比 `O(L × F)` 两两配对移植）：横跨 `12,117` 种编目语言的 `270` 种已验证表层语法（[`/constellation/`](/constellation/)）在沙漏腰部汇聚为规范确定性形式（`Form`）与 `R0`-`R8` 代数环，随后逐位一致地投影至 `11` 个 `CPU` `ISA` 目标与 `14` 个全球计算架构家族（[`/hardware-constellation/`](/hardware-constellation/)）。另提供 [PNG 副本](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png)。*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 将 $O(L \times F)$ 移植矩阵坍缩为 $O(L + F)$（`H3`）

在传统软件生态中，要在 $F$ 种硬件架构与加速器上支持 $L$ 种编程语言，需要构建 $O(L \times F)$ 套编译器后端、运行时绑定与数值验证套件；这也解释了为何传统企业级语言（`COBOL`、`Fortran`、`Ada`）长期受困于老旧大型机，而新型芯片（`RISC-V RVA23`、`Tensix`、`UPMEM` `PIM`、`LoongArch64`）则往往要苦等数年才能获得对等的 AI 框架支持。

将[语言星图（The Language Constellation）](/constellation/) [9] 与[硬件星图（The Hardware Constellation）](/hardware-constellation/) 相统一，确立了一个清晰精简的沙漏腰部：

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| 沙漏层级 | 覆盖范围与已验证规模 | 确定性与主权属性 |
|---|---|---|
| **上半锥体 · 表层语言**（[`/constellation/`](/constellation/) 与 [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)） | `12,117` 种编目语言（`855 / 855` 活跃 Linguist 闭包）；达到 `100.0%` 命名节点覆盖率的 **`270` 个语法实测前端**（`Rust`、`Python`、`C`、`COBOL`、`Fortran`、`Verilog`、`Lean`）+ `48` 种去孤岛化语言 | 剥离 `1.75×-4.15×` 的表层语法糖，提炼为 `131` 种通用构造与 `64` 个正交 `N64` 基生成元（在 `24 / 24` Rosetta Code 多语言留出集上误报数为 `0` [9]） |
| **狭窄腰部 · 规范形式（`Form`）与环** | `RCE` / `ucb-form v0.9.0` 状态机形式（`Form`）$P = (S, E, \delta, D, \lambda)$ + `waiOS` 环 `R0`-`R8` + `WAIOS-SLS-ZC1` 能力区段 | `5,393` 条 `RCE` + **`148` 条 `waiOS`（`107` 条四重栈 + `10` 条液态硅）** + **`226` 条 `lut-adapt`（`1,592` 项六内核声明）** `Lean 4.36.0` 定理；`#![no_std]` `#![forbid(unsafe_code)]`；`0` 厂商 `BLAS`/`CUDA` 依赖 |
| **下半锥体 · 开放 `ISA`、`7` 类液态基底与全球计算架构**（[`/hardware-constellation/`](/hardware-constellation/) 与 [`/papers/liquid-silicon/`](/papers/liquid-silicon/)） | **`11` 个编译 `CPU` `ISA`/字节序/字长目标**（`840d67d0...`）、**`36` 架构 `lut-adapt v4.0` 整数一致性验证**、**`7` 类逐位精确液态硅基底**（`4` 家 GPU/CPU 厂商 + `seL4` + `WASM` + `Verilog-2005` `RTL`）以及 **`14` 个加速器家族** | 首日（Day-0）逐位精确执行（在 `R0`-`R6`、`R8` 上 `H_proc = 0`；在 `R7` 物理采样器上 `H_res = 0`），并严格执行 `measured_j ⊥ reported_j ⊥ unmetered` 遥测隔离 |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 实用硬件多样性：主权供应链、航空航天与边缘长寿命运维

将软件正确性与性能同 `x86_64`、`Arm` 及 `CUDA` 解耦，能够立即释放三项关键工程能力：

1. **多厂商供应链韧性。** 一旦晶圆配额、出口许可或厂商定价导致某一 `CPU` 或 `GPU` 家族供应受阻，完全相同的 `WAIOS-SLS-ZC1` 区段与 `#![no_std]` crate 可在数秒内重新编译至 `RISC-V RVA23`、`LoongArch64`、`OpenPOWER` 或 `FPGA` 软核之上，既无需重新验证模型输出，也无需重写数据库索引（`BLAKE3` `840d67d0...` 保持不变）。
2. **异构拜占庭（`Byzantine`）跨 `ISA` 表决。** 安全关键型航空电子系统（`LEON4` `SPARC V9 BE`）、汽车电子（`ARMv8`/`RISC-V`）以及金融清算系统（`s390x` `BE` + `x86_64` `LE`）可以在*芯片设计、晶圆代工厂、字长乃至字节序完全相互独立*的多套硬件上同步运行同一工作负载，利用 `0` 比特 `BLAKE3` 比对即时揪出硬件木马、编译器错误编译或模拟器缺陷（正如在 `qemu-s390x 5.1.0` 上所实证演示的那样）。
3. **三十年尺度的二进制与状态归档。** 由于 `WAIOS-SLS-ZC1` 与 `JSYN-v1` 规定了独立于宿主机指针宽度或 `libm` 版本的线格式精确小端序布局，今天归档保存的算子在数十年后的未来 `64` 位、`128` 位或空间处理器上仍能分毫不差地精确重放。

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 双重降阶路径：可移植 `LLVM` 自动向量化与零 `LLVM` 主权代码发出

在通用计算沙漏内部，从确定性腰部向目标 `ISA` 的降阶可根据威胁模型与硬件新颖程度，同时支持两种互补的编译模式：

```text
Canonical Form P = (S, E, δ, D, λ) ⊗ Exact Rings R0..R8
  ├── Path A (Throughput & Broad Tier-2 Reach):
  │     #![no_std] #![forbid(unsafe_code)] Rust ──► rustc / LLVM
  │     ──► 11 CPU ISAs (incl. 632 RVA23 RVV+Zbb ops, LoongArch LSX, s390x BE, SPARC V9 BE)
  │     ──► 4-Vendor WGSL / SPIR-V 1.6 GPUs + Hexagon HVX + Vela Ethos-U55
  │
  └── Path B (Zero-Compiler-Trust Sovereign Emission):
        openIE-dev/rce Direct Machine-Code Backend (0 LLVM LoC)
        ──► Native x86_64, AArch64, Static Linux RV64IM ELF64 (20/20 byte-exact), and wasm32
        ──► MLIR / CIRCT + openXC7 (Yosys + nextpnr-xilinx) License-Free FPGA Gateware
```

围绕同一个 `256` 位 `BLAKE3` 预言机对路径 A 与路径 B 执行差分比对运行，可实现编译器之间的交叉互检：路径 A 即刻解锁横跨 `11` 个 `CPU` 目标与 `14` 个加速器家族的向量/矩阵扩展吞吐力；而路径 B（可信构建路径中 `LLVM` 代码行数为 `0`）则能验证在关键的 `x86_64`、`AArch64`、`RV64IM`、`wasm32` 或 `LUT6` `FPGA` 部署中，没有任何上游 `LLVM` 后端优化遍悄然篡改程序语义。

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 将跨 `ISA` 不变性扩展至七类逐位精确基底（`Verilog-2005` `PE`）与分离式 `Qwen3-8B` `KV` 远距传态

在姊妹研究[液态硅（Liquid Silicon）](/papers/liquid-silicon/)（`waios-liquid`）的第 6 阶段中，跨架构不变性进一步超越了取指型 `CPU`、`GPU` 着色器、裸金属 `seL4 Microkit 2.1.0` 保护域与 `wasm32-wasip1`（`c8a89b2d3cca8f9a...`），延伸至**第七类逐位精确基底（综合门级 `CMOS` 逻辑）**以及实时的跨厂商大语言模型分离式推理（`Measured`）：

1. **第七类基底（`Verilog-2005` `liquid_silicon_pe`）：** 将固化三值矩阵与 `4` 级精确毕达哥拉斯 Givens 蝶形旋转直接降阶为一个无乘法器（`0` `DSP` / `0` `FP16`）、仅 `15,833 B` 的流水线化 `Verilog-2005` 处理单元（`5` 周期延迟，启动间隔 `II = 1`，`RTL` `BLAKE3` 为 `c7829ef8bbf164a8...`），在 `Icarus Verilog` 仿真下实现了 **`512 / 512` 周期精确的逐位通道一致性**（`32` 组测试向量，摘要为 `b46fa3c15ffebac5832d2f38...`），并经由 `Yosys` 综合为 **`81,431` 个 `CMOS` 标准单元、`2,011` 个 `DFF` 触发器与 `84,622` 比特连线**（能耗数值已撤回）。
2. **跨厂商分离式 `Qwen3-8B` 预填充 $\to$ 解码 `KV` 远距传态：** 在 **`Apple M3 Ultra`（`ARM64` `macOS`）**上对 `4` 层固化 `Qwen3-8B-Q4_K_M.gguf` 执行 `16` 词元预填充，远距传态 `133,473 B`（`WLIQKV01` 整数 `KV` 缓存加固化区段），随后在远端 **`AMD Zen 5`（`x86_64` `Linux`：`169.2 µs/tok`、`5,910 tok/s`，`RAPL` `reported_j` 为 `710.8 mJ`）**或 **`Qualcomm QCM6490`（`ARM64` `2.89 W` 边缘平台：`713.3 µs/tok`、`1,402 tok/s`，`qcom_pmic` `measured_j` 为 `22.4 mJ`，解码焦耳能耗降低 `31.74×`）**上继续解码 `8` 个词元，两者产出了**完全一致的 `256` 位 `BLAKE3` `KV` 与词元摘要** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`；这证明计算密集的提示词预填充与低功耗边缘词元解码可以在 `x86_64` 与 `ARM64` 不同芯片厂商之间自由拆分，且完全不产生浮点 `KV` 漂移。

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. 与跨平台编译器栈的对比及全球复现路径

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 与 `CUDA`、`SYCL`/`oneAPI`、`OpenCL`/`Vulkan` 及 `TVM`/`IREE` 的五维对比

现有的可移植计算层虽然解决了跨多种加速器的*代码可运行性*，却仍未解决跨厂商逐位确定性（`H_proc = 0`）、大端序/`32` 位 CPU 一致性以及 `#![no_std]` 裸金属内存安全问题（`Literature / Reported` 与 `Measured`）：

| 可移植性技术栈 | 支持的 `CPU` 与加速器范围 | 跨厂商逐位输出同一性（`H_proc = 0`） | 大端序（`MSB`）与 `32` 位支持 | 运行时 `TCB` 与 `#![no_std]` 裸金属可行性 |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | 单一厂商（仅限 `NVIDIA` GPU） | 在工作区自动调优下跨 GPU 代际发生漂移（`Hopper` 对比 `Blackwell`） | 无（仅限 `64b` `LSB` `x86_64`/`ARM64` 宿主机） | 数 `GB` 闭源 `C++` 运行时 + 专有内核驱动 |
| **`SYCL` / Intel `oneAPI` / `HIP`** | `Intel`、`AMD` 及部分 `NVIDIA` 后端 | 浮点归约随子组/波前大小（`32` 对比 `64`）而异 | 聚焦 `64b` `LSB` 宿主机 | 庞大的 `LLVM`/`DPC++` `std` 宿主机运行时 |
| **`OpenCL` / 原生 `Vulkan`（`FP16`/`FP32`）** | 广泛的桌面与移动端 `GPU`/`DSP` 覆盖 | 未固定的 `FP16`/`FP32` `FMA` 与工作组原子操作分叉达 `1-10+ ULP` | 普遍默认小端序缓冲区假设 | 依赖宿主机驱动；唯有约束在精确整数 `WGSL`/`SPIR-V`（即 `waiOS` 路径！）下才安全 |
| **`Apache TVM` / `MLIR-IREE`** [10] | 多后端张量编译器（`CPU`、`GPU`、`Vulkan`、`Metal`、`MCU` `microTVM`） | 优先优化吞吐量（`autotvm`），允许依赖调度的浮点舍入差异 | 以 `LSB` `32b`/`64b` 为主；大端序 `s390x`/`SPARC` 极少以 `BLAKE3` 设门校验 | `IREE` C 运行时较为紧凑（约 `~50 KB`），但缺乏 `0` 比特 `11` 种 `ISA` Merkle 收据与 `Cinder` 焦耳核算 |
| **`waiOS` + `JouleDB` + `RCE` 沙漏** | **`11` 种 `CPU` `ISA`（`32/64b`、`LSB/MSB`）+ `14` 个架构家族（`4` 厂商 `GPU`、`NPU`、`FPGA`、`PIM`、`QPU`）** | **`0` 比特 `BLAKE3` 同一性（`840d67d0...` `11/11` `CPU`；`75c803d6...` `4/4` `GPU`）** | **`3 / 3` 大端序（`s390x`、`POWER BE`、`SPARC V9`）+ `2 / 2` `32b` 精确一致** | **`#![no_std]` `#![forbid(unsafe_code)]`**；可在 `seL4` `PD` 与 `Cortex-M55` 上冷启动 |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 超越本地实验室宿主机的可复现物理芯片验证路径

为便于外部研究人员在无需高昂资本开支门槛的前提下，将我们的 `3` 台本地物理实验室宿主机（`Apple M3 Ultra`、`AMD Zen 5`、`NVIDIA Jetson Thor`，外加 `Qualcomm QCM6490` 与 `Alif DK-E7`）扩展至非 `x86`/非 `Arm` 物理板卡，表 5.2 汇总了与表 3.1 中异构 `ELF` 目标一一对应的已验证远程云实例与开源硬件测试床：

| 替代 `ISA` / 计算架构家族 | 可获取的物理芯片测试床（`2025-2026`） | 验证命令与预期 `BLAKE3` 封存摘要 |
|---|---|---|
| **`RISC-V 64`（`RV64GC` / `RVA23`）** | Scaleway `EM-RV1` 裸金属 `RISC-V`（`fr-par-2`）、`DeepComputing` Framework `DC-ROMA III`、`SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1`（`ppc64le` / `ppc64`）** | Oregon State University 开源实验室（`OSU OSL`）免费 `IBM POWER10` 社区虚拟机与 `Raptor Talos II` | 原生 `POWER10` `VSX`/`MMA` 执行 $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` 大端序（`MSB`）** | `IBM LinuxONE Community Cloud`（`z16` / `z17` `s390x` Linux 实例） | 验证 `840d67d0...52d18956d` 整数封存摘要 + 原生 `z16` `0`-`ULP` `f32`（`NUM-F1`） |
| **`LoongArch64`（`LA64` `LSX`/`LASX`）** | 市售 `Loongson 3A6000` / `2K3000` Mini-ITX 主板（`Debian`/`Arch` `loongarch64`） | 原生 `LSX` `128b` 执行 $\to$ `840d67d0...52d18956d` |
| **空间 `Tensix` 与 `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s`（`TT-Metalium`）与 `UPMEM` Cloud `2,560`-DPU `DDR4` 服务器 | 瓦片内 `1.5 MB` `SRAM` `Block64` 与 `DRAM` 内 `BinaryHV` `XOR+POPCNT` |
| **开放 `FPGA` 软核（`VexRiscv` + `CFU`）** | `AMD Kria KV260`（`XCK26`）与 `Artix-7`（免许可证 `openXC7` 工具链） | 硬件 `LUT6` + `1,248 × DSP48E2`（`R0` + `R3` 逐位精确） |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 字节序与字长不变系统的五条工程核查准则

将十一架构 `waiOS-H32` 点亮验证提炼为可复用的工程规范，可归纳出五条在陌生 `ISA` 上彻底消除首日（Day-0）移植故障的具体准则：

1. **严禁原始结构体指针强转（`#![forbid(unsafe_code)]` + 显式 `from_le_bytes` / `to_le_bytes`）。** 每一个持久化头部或线格式头部（`WAIOS-SLS-ZC1`、`JSYN-v1`）均通过规范小端序字节数组解码定宽机器字；这在 `LSB` 目标上编译为零开销加载，在 `MSB` 目标（`s390x`、`OpenPOWER BE`、`SPARC V9`）上则编译为单条硬件字节反转指令。
2. **绝不将 `usize` 或 `isize` 直接送入密码学哈希或二进制帧。** 将所有切片长度与偏移量统一归一化为显式 `u64`（`(len as u64).to_le_bytes()`），确保 `32` 位（`i686`、`ARMv7`、`RV32IMAC`、`UPMEM`）与 `64` 位目标产出完全一致的 Merkle 摘要。
3. **保持内层归约具备结合律或显式固定归约树结构。** 采用精确整数环（`R0`-`R6`、`Q24`、`4,352` 位 Kulisch）或纵向向量化的 `Ring R8`（`[f32; 8]` 成对归约树），使可变的硬件向量位宽（`128b` `LSX`/`NEON` 对比 `512b` `AVX-512` 对比 `VLA` `RVV 1.0`）绝不会重排舍入顺序。
4. **基于切片借用而非厂商内建函数表达数据并行循环。** 安全的定长分块循环（`&[u64; 157]`、`&[u8; 64]`）可让 `LLVM` 自动生成原生 `RVV 1.0` + `Zbb`（`632` 条指令）与 `LoongArch LSX` 指令，不留任何 `#cfg` 汇编技术债。
5. **严格隔离 `QEMU` 功能一致性验证（`unmetered`）与物理电源轨遥测（`measured_j` / `reported_j`）。** 绝不将模拟指令计数外推伪造为合成能耗声明。

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 证伪准则与开放工程边界

本研究中的每一项跨 `ISA` 主张均配有一项明确的反驳条件（`ISA-F1` 至 `ISA-F5`），并坦诚区分功能模拟与物理芯片计量：

| 证伪器编号 | 受检主张 | 具体反驳条件 | 当前实证状态与开放边界 |
|---|---|---|---|
| **`ISA-F1`** · *物理异构硅芯片一致性对比 `QEMU` 功能一致性* | 物理 `RISC-V RVA23`、`LoongArch 3A6000`、`IBM POWER10`、`IBM Z z16` 与 `LEON4 SPARC V9` 板卡均产出与 `QEMU` ELF 二进制所测完全一致的 `840d67d0...52d18956d` 摘要 | 在 `8` 个非本地 `ISA` 目标的任一原生物理硅芯片上执行编译好的 `ELF` 二进制文件时，结果与 `840d67d0...` 产生 `>= 1` 比特偏差 | 已在 `3` 台物理宿主机（`M3 Ultra`、`Zen 5`、`Jetson Thor`，外加姊妹研究中的 `QCM6490` 与 `Alif DK-E7`）真机硅片上完成验证；裸金属 `Scaleway EM-RV1`（`RISC-V`）、`OSU OpenPOWER`（`POWER10`）、`IBM LinuxONE`（`s390x`）与 `Loongson 3A6000` 物理板卡运行已列入当前活跃的硬件播种队列 |
| **`ISA-F2`** · *严格的 `unmetered` 一致性诚实准则* | 异构 `ISA` `QEMU` 运行绝不报告捏造或外推的焦耳数值 | 任何账本条目将 `measured_j` 或 `reported_j` 归因于用户态或系统态 `QEMU` 目标，而非标记为 `unmetered`（`board_metered: false`） | 在 `results/h32_alt_isa_revolution_proof.json` 与表 3.1 中严格强制执行：唯有配备 `TI INA238`、`RAPL` 或 `XNU AMU` 传感器的物理宿主机才输出能量值 |
| **`ISA-F3`** · *自动向量化性能对比手工调优矩阵单元* | 可移植 `#![forbid(unsafe_code)]` Rust 可干净地自动向量化至 `RVV 1.0`（`632` 条指令）与 `LSX`（`128b`），但外积矩阵瓦片（`AMX`、`SME2`、`POWER10 MMA`）仍需显式分块降阶 | 假定标量/向量 `LLVM` 自动向量化无需编译器后端内建函数或 `MLIR` 降阶即可自动命中 2D 矩阵寄存器扩展（`Intel AMX` `TMUL`、`Arm SME2`、`POWER10 MMA`） | 坦诚划定边界：`LLVM` 可自动向量化 1D `SIMD`（`AVX-512`、`NEON`、`RVV 1.0`、`LSX`、`VSX`），而 2D 矩阵瓦片寄存器则需要专门的能力受控 `Ring R3` 后端发出器 |
| **`ISA-F4`** · *`16` 位及亚 `32` 位 `MCU` 地址上限* | `waiOS` `#![no_std]` 核心环可干净地向下编译至 `32` 位 `ARMv7`、`i686`、`RV32IMAC` 与 `Cortex-M55` | 在不做微瓦片流式分块的情况下将完整 `41,824 B` `Block64` 区段直接部署到超微型 `16` 位 `MSP430`（`2-8 KB` `FRAM`）上导致地址空间溢出 | `32` 位与 `64` 位目标无需修改直接通过；亚 `16 KB` 的 `8`/`16` 位 `MCU` 则需采用 `R0` `BenesLUT6` 微型技能库（`<= 4 KB`） |
| **`ISA-F5`** · *小众目标上的 `LLVM` 后端缺陷暴露面* | 跨 `ISA` `BLAKE3` 比对能够捕获较少受测的 `LLVM` 后端（`sparc64`、`powerpc64` `BE`、`loongarch64`）中的错误编译 | Tier-2/Tier-3 后端上的某处 `LLVM` 指令选择缺陷在严苛测试套件之外的未测输入上悄然改变了控制流 | 通过将 `11` 目标差分执行与零 `LLVM` 主权编译（`openIE-dev/rce` `4` 种 `ISA` 直接机器码发出器 [11]）及 `Charon`/`Aeneas` `Lean 4` 函数式提取（[`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)）相配对予以缓解 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>RISC-V International, <i>RISC-V RVA23 Profile Specification (`RVA23U64` and `RVA23S64`, mandating `RVV 1.0` Vector and `Zbb`/`Zvbb` Bit-Manipulation Extensions)</i>, Ratified Standard, October 2024. https://riscv.org/specifications/ratified/</li>
<li>Y. Xu, Z. Yu, D. Tang, G. Chen, L. Chen, L. Gou, Y. Jin, Q. Li, X. Li, Z. Li, et al., "Towards developing high performance RISC-V processors using agile methodology (`XiangShan` / `Kunminghu`)," in <i>55th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, pp. 1178-1199, 2022, and <i>Kunminghu-v3</i> open RTL releases, Beijing Institute of Open Source Chip, 2025-2026.</li>
<li>OpenPOWER Foundation and IBM Corporation, <i>Power ISA Version 3.1C (`VSX` and Matrix-Multiply Assist `MMA` Architecture)</i>, 2024-2025. https://openpowerfoundation.org/specifications/isa/</li>
<li>Loongson Technology Corporation, <i>LoongArch Reference Manual Volume 1: Basic Architecture (`LA64`, `LSX` 128-bit and `LASX` 256-bit Vector Extensions)</i>, and Rust `loongarch64-unknown-linux-gnu` Tier-2 platform documentation, 2023-2026.</li>
<li>Tenstorrent Inc., <i>TT-Metalium Low-Level Programming Model and Tensix Tile Architecture (`Wormhole` and `Blackhole`)</i>, open-source documentation, 2024-2026. https://github.com/tenstorrent/tt-metal</li>
<li>D. Abts, J. Ross, J. Sparling, M. Wong-VanHaren, M. Baker, T. Hawkins, A. Bell, J. Thompson, T. Kahsai, G. Kimmell, et al., "Think fast: A tensor streaming processor (`TSP` / `Groq LPU`) for accelerating deep learning workloads," in <i>47th ACM/IEEE Annual International Symposium on Computer Architecture (ISCA)</i>, pp. 145-158, 2020. doi:10.1109/ISCA45697.2020.00023</li>
<li>J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, and O. Mutlu, "Benchmarking a new paradigm: Experimental analysis and characterization of a real processing-in-memory system (`UPMEM DRAM-PIM`)," <i>IEEE Access</i> 10, pp. 52565-52608, 2022. doi:10.1109/ACCESS.2022.3174101</li>
<li>C. Papon, "VexRiscv and NaxRiscv: Open-source SpinalHDL RISC-V processors with Custom Function Unit (`CFU`) extensions," SpinalHDL open-source hardware repository, 2018-2026. https://github.com/SpinalHDL/VexRiscv</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 270 Measured Tree-Sitter Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. Krishnamurthy, "TVM: An automated end-to-end optimizing compiler for deep learning," in <i>13th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 578-594, 2018; The IREE Authors, <i>MLIR-IREE Compiler and Runtime</i>, 2020-2026.</li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (Sovereign Zero-LLVM 4-ISA Backend)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
</ol>
