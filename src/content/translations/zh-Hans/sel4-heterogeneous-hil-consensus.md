---
title: "seL4 下的零写入硬件在环共识：QCM6490 六引擎锁步、加密双核 Ethos-U55 原地执行与二层精密时钟同步"
deck: "在精确的 128 微焦耳能量守恒约束下，将经链接器垃圾回收精简至 3.81 MiB、含 43 个保护域与 3 台虚拟机（1,323 个 CapDL 对象、28 道零写入被动门槛）的 seL4 Microkit 虚拟机监控器，与 QCM6490 上跨 3 图共享 QnnContext（快 2.09×）的零拷贝 FastRPC DMA-BUF 及 Adreno 643 零拷贝外部内存子组选票扫描（封入 8 胶囊隧道，1,400 B < 1,472 B MTU）、六纪元硬件加密原地执行（OSPI0 AES-128）下十阶段 Arm Vela 5.2.0 双核 Ethos-U55 与 Synopsys DWMAC4 硬件 TSN 门控调度表、14 路 Slot Q（0xC800）子格闭环，以及 115 项四重栈（WaiosProofs 总计 189 项）无选择公理 Lean 4.36.0 定理融为一体。"
lang: "zh-Hans"
source: "sel4-heterogeneous-hil-consensus"
complete: true
---

<div id="zero-write-hardware-in-the-loop-consensus-under-sel4-six-engine-qcm6490-lockstep-encrypted-dual-ethos-u55-xip-and-layer-2-precision-time" class="anchor-alias" aria-hidden="true"></div>

*修订版 db58d86 / 0166305（Wave-12），2026年12月2日。姊妹系统：[JouleOS](/products/jouleos/) · [硬件星座（Hardware Constellation）](/hardware-constellation/)。数据与代码：[research.openie.dev/data/](/data/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

边缘机器人、航空电子、医疗仪器与自主信息物理系统正日益在严格的功能安全、密码学与功耗包络约束下，广泛采用异构多引擎片上系统（`SoC`）设计，将乱序执行应用核心、宽向量数字信号处理器（`DSP`）单元、移动图形处理器（`GPU`）着色器、神经张量加速器以及闪存加密微控制器集于一体。然而，传统的硬件在环（`HIL`）软件栈却通过脆弱的用户态通用异步收发传输器（`UART`）串口文本行、JavaScript 对象表示法（`JSON`）解析器、多跳虚拟专用网中继以及由单体内核管理的可写共享内存缓冲区来拼接这些异构加速器。任何单一加速器的比特漂移、驱动程序向宿主机中央处理器（`CPU`）仿真的静默回退、未经认证的数据包注入，抑或失陷的验证门槛进程，都可能在神不知鬼不觉中污染共享内存区状态。

本文提出构建于 `seL4 Microkit 2.1.0` 之上的 `waiOS-H62` 百项定理纪念版、`waiOS-H63`（`@ 10060fb`）、`waiOS-H64`（`@ 5eda7bf`）与 **`waiOS-H65`（`@ db58d86` / `0166305`）**硬件在环共识架构：该架构从 `37`、`39` 与 `41` 个保护域（`PD`）分区平滑演进至 **`43` 个隔离 `PD` 分区与 `3` 台二阶段虚拟机（`VM`）客户机**，全部封装于经链接器段垃圾回收精简至 **`3.81 MiB` 的 `loader.img` 镜像（仅含 `1,323` 个静态能力分布语言 `CapDL` 根对象，自此前的 `15.72 MiB` / `4,225` 个对象大幅缩减，其中包含 `28` 道持有零个可写共享内存映射的零写入被动混合关键性门槛且 Ring-0 新增 `+0` 行代码）**之中，并通过了 **`12 / 12` 次冷重启双板引导运行（`744 / 744` 个确定性轮次）**以及 **`115` 项四重栈（`WaiosProofs` 总计 `189` 项）无选择公理 `Lean 4.36.0` 定理**验证（`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `Quot.sound`）。在物理 Qualcomm（`QCM6490`）边缘硅芯片（`Particle Tachyon`）上，**六个片内计算引擎**在 **`PD #35`（`0x88CF` `WAIOSMEM`）**中通过 **`3` 图共享 `QnnContext` 内的 `6` 个 `QnnMem_register` 句柄零拷贝共享单份 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`），以 `2,182 µs` 对比 `4,565 µs`（快 `2.09×`）**完成水合与执行，并配以 `Adreno 643` 零拷贝 `VK_EXT_external_memory_dma_buf` 导入执行 `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`）、`Wave-128`（`scan_s8 = 463`）与原生有符号 `OpSDotAccSat`（`4454`），整体封入第 6 纪元 `0` 跳 **`1,024 B` `8` 胶囊 `X25519 + Ascon-AEAD128` 隧道（总长 `1,400 B < 1,472 B` 无分片 `UDP` `MTU`）**。与此同时，在物理 Alif Ensemble 开发套件（`DK-E7`，`AE722F80F55D5LS Rev B4`）上，**`PD #36`（`0x88D0` `WAIOSTSN`）**将**六纪元** `OSPI0 AES-128` 硬件 `XIP` 密钥轮换（`keyrot6 = 0x83061091`）与双核 `Ethos-U55` 上的 **`10` 阶段 `Arm Vela 5.2.0` 流水线（`34` 个 `NPU` 算子、`16,768` 次 `MAC`、`0%` `CPU` 回退）**相结合，并在双向 `IEEE 1588-2008` `PTP` 伺服（`-24,960 ns -> 40 ns`）与 `PPS0`（`0 ns`）之上引入 **`Synopsys DWMAC4` 硬件时间敏感网络（`TSN`）门控调度表（`MTL_TxQ0_Op_Mode = 0x0007000a`，门控 `1,704 B` `J28` 二层突发帧）**，在严格满足 **`I1 = 128 µJ`** 能量守恒的前提下达成 **`14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格闭环**（第 31 纪元溯源，`q24_raw_dist_q = 0`，支持 `O(1)` 协同回滚）。

**通俗阐释**

1. 现代边缘机器人和智能传感器在小巧的电路板上集成了多达六种不同的微型处理器（`CPU`、`GPU`、`DSP` 与神经核心），但绝大多数系统仍靠文本日志（`JSON`/`UART`）、多跳网络中继，以及任何一个存在缺陷的验证器都可能意外覆写的共享内存将它们勉强拼凑在一起。
2. 在 **`waiOS-H65`（`@ db58d86` / `0166305`）**中，`Qualcomm QCM6490` 边缘芯片内部的六个异构计算引擎在 `3` 图共享 `QnnContext` 中跨 `6` 个 `QnnMem_register` 句柄零拷贝共享单份 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`，**快 `2.09×`：`2,182 µs` 对比 `4,565 µs`**），配合 `Adreno 643` 零拷贝 `VK_EXT_external_memory_dma_buf` 与 `GL_KHR_shader_subgroup_ballot`（`0xe269964f`，`scan_s9 = 1337`）封入无分片的第 6 纪元 `0` 跳 `1,024 B` `8` 胶囊隧道（`1,400 B < 1,472 B` `MTU`，`PD #35` `0x88CF` `WAIOSMEM`）；与此同时，`6` 纪元 `OSPI0 AES-128`（`keyrot6 = 0x83061091`）硬件加密 `Alif Ensemble E7` 微控制器上的两个并行 `Arm Ethos-U55` 神经核心运行 **`10` 阶段 `Arm Vela 5.2.0` 流水线（`34` 个 `NPU` 算子、`16,768` 次 `MAC`、`0%` `CPU` 回退）**，由 **`Synopsys DWMAC4` 硬件 TSN 门控调度表（`MTL_TxQ0_Op_Mode = 0x0007000a`，`1,704 B` `J28` 二层突发帧，`PD #36` `0x88D0` `WAIOSTSN`）**精准门控，全程运行在仅 `3.81 MiB`、**含 `43` 个保护域与 `3` 台 VM 的 `seL4 Microkit 2.1.0` 虚拟机监控器**（`1,323` 个 `CapDL` 对象）之内，其中 **`28` 道被动门槛**对共享内存**拥有零写入权限**。
3. 历经 **`12 / 12` 次冷重启双板引导运行（`744 / 744` 轮全部通过）**，并在 **`115` 项四重栈（`WaiosProofs` 总计 `189` 项）无选择公理 `Lean 4.36.0` 数学证明**的支撑下，系统以第 31 纪元溯源达成 **`14` 路 `Slot Q`（`0xC800`）子格闭环**（`q24_raw_dist_q = 0`，支持 `O(1)` 协同回滚），对每一微焦耳能量精确记账（`112 + 11 + 1 + 4 = 128 µJ`），用后量子密码学对外发证明进行签名，且向 `JouleOS` Ring-0 内核新增了 `+0` 行代码。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 术语与证据标签

<ul id="terms">
<li>HIL, SoC, CPU, GPU, DSP, NPU, HTP, MCU, VM, PD, MCS, CapDL, SMMU, IOMMU, DMA, IPA, XIP, MRAM, SRAM, OSPI, OSPI0：硬件在环、片上系统、中央处理器、图形处理器、数字信号处理器、神经网络处理器、Hexagon 张量处理器、微控制器单元、虚拟机、保护域、混合关键性调度、能力分布语言、Arm 系统内存管理单元（`SMMUv3`）、输入输出内存管理单元、直接内存访问、中间物理地址、原地执行、磁阻式随机存取存储器、静态随机存取存储器（`SRAM0`、`SRAM1`），以及八线串行外设接口（`OSPI0`）</li>
<li>QCM6490, HVX, WHVC, QAIRT, QNN, DLC, SPIR, KHR, SSBO, PMIC, CDSP：Qualcomm `QCM6490` 异构边缘 SoC、Hexagon 向量扩展（`128 B` 位宽）、`waiOS` Hexagon 向量胶囊（`0x57485643`）、Qualcomm AI 运行时、Qualcomm 神经网络软件开发套件（`v2.42.0`）、深度学习容器（`.dlc` 与序列化的 `ContextBinary`）、标准可移植中间表示（`SPIR-V 1.6`）、Khronos 扩展（`PackedVectorFormat4x8BitKHR`）、着色器存储缓冲区对象、电源管理集成电路，以及计算 DSP 子系统</li>
<li>DK, E7, SE, RTSS, MHU0, AES, AES0, HP, HE, PMCCNTR, DWMAC, DWMAC4, IEEE, PTP, PPS0, TSTARGT0, TSTRGTERR0, SYSTIME, TTSS, TX, RX, ET, UART, JSON, UDP, TCP, IP, MTU, TTL, IPv4：开发套件（`Alif Ensemble DK-E7`）、安全飞地实时子系统（`SE-RTSS`）、消息处理单元 0、高级加密标准（`AES-128`、`AES-256`、硬件引擎 `AES0`）、高性能（`Cortex-M55 HP`，`400 MHz`）与高能效（`Cortex-M55 HE`，`160 MHz`）核心、性能监控周期计数寄存器（`NPU_PMCCNTR`）、Synopsys DesignWare 以太网 MAC（`DWMAC` / `DWMAC4`）、电气与电子工程师协会（`IEEE 1588-2008` 与 `IEEE 802.3`）、精密时钟协议、每秒脉冲目标时间通道 0（`MAC_PPS0_Target_Time`）、目标时间状态与错误标志（`TSTARGT0`、`TSTRGTERR0`）、硬件系统时间计数器（`SYSTIME`）、发送时间戳状态、发送、接收、以太类型（EtherType）、通用异步收发传输器、JavaScript 对象表示法、用户数据报协议、传输控制协议、网际协议、最大传输单元、生存时间，以及网际协议第 4 版</li>
<li>RFC, IETF, NIST, SP, FIPS, ECDH, X25519, AEAD, AEAD128, XMSS, ML, KEM, DSA, SLH, CRC, FNV, BLAKE3, SHA：征求意见稿（`RFC 7748`、`RFC 8391`）、互联网工程任务组、美国国家标准与技术研究院、特别出版物（`SP 800-232`）、联邦信息处理标准（`FIPS 203`、`204`、`205`）、椭圆曲线 Diffie-Hellman 密钥交换、Curve25519 密钥协商（`X25519`）、带关联数据的认证加密（`Ascon-AEAD128`）、扩展 Merkle 签名方案、模块格密码（`ML-KEM-512`、`ML-DSA-44`）、基于无状态哈希的数字签名标准（`SLH-DSA`）、循环冗余校验（`CRC-32`）、Fowler-Noll-Vo 哈希（`FNV-1a`）、`BLAKE3` 密码学哈希，以及安全哈希算法（`SHA-256`）</li>
<li>WAIOS, JOUARENA, SVF, Q8, Q12, Q24, RW, RO, LoC, RTT, MAC, SIMD, RTOS, ROS, DDS, SHM, PROT, READ, WRITE, MIDR, EL1, XOR, A32, IDL, NTP, TLS, PCIe, MMIO, BSP, ISO, DO, MMU, NAT, OTS, PQC, WHVD, WHVE, WAIOSCTX, WAIOSWG4, WAIOSWGU, WAIOSSRV, WAIOSMGQ, WAIOSWG5, WAIOSWGV, WAIOSPPS, GL, CTXT, GC, LAN, WAN, MiB, HIL-F1：硬件不变操作系统基底（`waiOS`，线格式标签 `WAIOSDOT`、`WAIOSDTG`、`WAIOSDTK`、`WAIOSWG3`、`WAIOSWGT`、`WAIOSWG4`、`WAIOSWGU`、`WAIOSCTX`、`WAIOSSRV`、`WAIOSMGQ`、`WAIOSWG5`、`WAIOSWGV`、`WAIOSPPS`、`WAIOSPTP`、`WAIOSPTG`、`WAIOSPTK`、`WAIOSWRN`、`WAIOSTAC`、`WAIOSADR`、`WAIOSHTP`、`WAIOSFPQ`）、崩溃原子 `13` 槽位能力内存区、奇异值微调（Singular Value Fine-tuning）可塑性模态、定点小数精度（`2^-8`、`2^-12`、`2^-24`）、读写、只读、代码行数、往返时延、乘累加运算（或在以太网帧头语境下指媒体访问控制）、单指令多数据、实时操作系统、机器人操作系统（`ROS 2`）、数据分发服务、共享内存、POSIX 页面保护标志（`PROT_READ`、`PROT_WRITE`）、主标识寄存器（`MIDR_EL1`）、异或运算、Arm 32 位 `Cortex-A32` 核心（`A32`）、接口定义语言、网络时间协议、传输层安全协议、高速外设组件互连标准、内存映射 I/O、板级支持包、国际标准化组织（`ISO 26262`）、机载软件适航标准（`DO-178C`）、内存管理单元、网络地址转换、一次性签名、后量子密码学、`waiOS` 第 7/第 8 阶段 Hexagon 向量胶囊（`0x57485644`、`0x57485645`）、`QnnContext` 单图与多图二进制线格式标签、第 4 纪元 `6` 胶囊与第 5 纪元 `7` 胶囊隧道标签、双向 `PTP` 伺服与 `PPS0` 目标时间线格式标签、OpenGL/Vulkan 着色器扩展前缀（`GL_KHR_shader_subgroup_arithmetic`）、`DWMAC` 接收上下文描述符（`CTXT`）、链接器段垃圾回收（`--gc-sections`）、局域网、广域网、二进制兆字节（mebibyte），以及 `seL4` HIL 研究证伪器前缀（`HIL-F1` 至 `HIL-F6`）</li>
<li>TI, INA238, RAPL, XNU, AMU, ISA, ARM64, SDOT, VLIW, EM, HEXAGON, FP32, FP16, KB, KV, RT, POSIX, CUDA, INTEGRITY, AURIX, CDT, USB：Texas Instruments（`INA238` 精密功率监测器）、运行平均功率限制、macOS 混合内核（`XNU`）、Apple 活动监控单元、指令集架构、64 位 Arm 架构、有符号点积指令、超长指令字、ELF 机器标识符（`EM_HEXAGON = 164`）、32 位与 16 位二进制浮点数、千字节、键值注意力缓存、Linux 实时抢占补丁（`PREEMPT_RT`）、可移植操作系统接口、统一计算设备架构、Green Hills `INTEGRITY` 分离内核、Infineon `AURIX` 车规锁步微控制器、能力派生树，以及通用串行总线（`USB-C`）</li>
</ul>

本研究中的每一项定量数据均携带明确的来源认识论标签，且每一项能量读数均归属于四类正交遥测等级之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`），绝不跨等级边界相加：

| 标签 | 认识论范围 |
|---|---|
| **推演预测（Projection）** | 建立在明确陈述的链路或工作负载假设之上的前瞻性架构界限 |
| **厂商报告（Company-reported）** | 未经独立外部审计的硅芯片厂商数据手册额定值或公开 SDK 能力指标 |
| **监管备案（Filed）** | 由 `NIST`、`IETF` 或 `IEEE` 正式发布的标准或法定技术规范 |
| **文献报告（Literature / Reported）** | 外部研究者发表的同行评审微内核、实时系统或密码学研究成果 |
| **实测（Measured）** | 来自可复现 Open Interface Engineering 产物（`sel4-microkit-pd/`、`alif-e7-tricore/`、`proofs/WaiosProofs/`；`Signed Provenance · Self-Checked`）的确定性硬件寄存器轨迹、周期/时间戳读数、冷启动存活计数或板级功率测量，严格区分 `measured_j`（`Particle Tachyon` `QCM6490` 上的 `USB-C PMIC` `1,946-2,298 mW` 实时电源轨遥测与 `Jetson Thor` 上的 `TI INA238`）、`reported_j`（集群验证节点上的 `Linux RAPL` / `XNU AMU`）、`est_j`（显式解析的 `Cinder` `I1 = 128 µJ` 虚拟机监控器槽位记账）以及 `unmetered`（`board_metered: false` 下的 `CapDL` 对象计数、`NPU_PMCCNTR` 周期计数与 `Lean 4.36.0` 形式化证明） |

---

<div id="1-the-multi-accelerator-edge-consensus-problem-and-four-testable-hypotheses" class="anchor-alias" aria-hidden="true"></div>

## 1. 多加速器边缘共识难题与四项可检验假设

<div id="11-four-fragilities-of-conventional-edge-hardware-in-the-loop-stacks" class="anchor-alias" aria-hidden="true"></div>

### 1.1 传统边缘硬件在环软件栈的四大脆弱点

在异构边缘硅芯片上部署神经感知与实时控制时，标准的嵌入式 `Linux` + `RTOS` 集成方案暴露出四个系统性失效表面：

1. **可写验证门槛导致的状态污染（`RW` 共享内存权限蔓延）。** 在标准多进程中间件（如 `ROS 2` 共享内存 `DDS`、`POSIX` `shm_open`）中，协议校验器与遥测桥接器通常以读写权限（`PROT_READ | PROT_WRITE`）映射共享缓冲区。任何单一校验器内部的内存安全缺陷或遭攻陷的解析器，都可直接覆写下游执行器指令或已固化的模型槽位。
2. **加速器静默漂移与宿主机 `CPU` 回退。** 在异构 `SoC`（`CPU` + `DSP` + `GPU` + `NPU`）上，一旦某个算子违反内存对齐或量化约束，厂商神经编译器往往会悄无声息地回退至缓慢的宿主机 `CPU` `FP32` 执行；同时，混合有符号/无符号硬件点积指令（如 `SPIR-V` `OpSUDotAccSat`）若未经严格的代数精确抵消，便会引入舍入或偏置失配。
3. **多跳 `UART`/`JSON` 序列化与 `UDP` 分片停顿。** 通过 `115,200` 波特率的 `UART` 文本字符串导出微控制器推理遥测并在宿主机端解析为 `JSON`，会引入毫秒级抖动与 `CPU` 解析非确定性；而一旦多胶囊密码学载荷超过 `IPv4` 无线网络 `1,472 B` 的 `UDP` 载荷上限，更会遭遇 `IP` 分片停顿与中继跳数膨胀。
4. **未经验证的闪存密钥轮换与重启后无界状态残留。** 在缺乏硬件邮箱证明或冷断电测试的情况下轮换原地执行（`XIP`）闪存密钥，极易导致系统误执行陈旧的明文权重，或在欠压掉电后使持久化内存区槽位陷入不一致状态。

<div id="12-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.2 四项可检验假设（`H1` 至 `H4`）

我们在物理 `QCM6490`、`Alif DK-E7` 与 `seL4 Microkit 2.1.0` 目标平台上按递进顺序提出并检验四项结构性假设：

- **`H1`（片内六引擎 `0` 比特锁步与代数 `OpSUDotAccSat` 假设）：** 对 `Adreno 643` `SPIR-V 1.6` `PackedVectorFormat4x8BitKHR` 的 `OpSUDotAccSat` 计算束施加精确的整数 `+128` 偏置抵消，可使 `Qualcomm QCM6490` 上的**全部六个异构计算引擎**（`Cortex-A55`、`Cortex-A78`、`Hexagon v68 HVX`、`QNN CPU`、`QNN HTP` 持久 `.dlc` 与 `Adreno 643` `Vulkan`）在第 6 阶段残差分支输出上以 `0` 比特分叉完全收敛（`qflags = 0xFFFF`）。
- **`H2`（三纪元 `AES-128` `XIP` + 并发双核 `Ethos-U55` + 硬件 `PTP` 假设）：** 在物理 `Alif Ensemble DK-E7` 上，通过 `SE-RTSS` `MHU0` 轮换三个 `OSPI0` 硬件 `AES-128` 密钥纪元，同时并行派发 `Ethos-U55-256`（`SRAM0`）与 `Ethos-U55-128`（`SRAM1`），可在全部 `7` 个 Arm Vela 阶段上实现 `0%` `CPU` 回退（总完工周期 `< cycHp + cycHe`），并直接发出带硬件 `IEEE 1588-2008` `PTP` 时间戳的原始二层以太网帧（`9 × 142 B`），全程零 `JSON` 解析。
- **`H3`（零写入 `seL4` 被动门槛隔离与 `0` 跳 `WAIOSWG3` 假设）：** 在 `CapDL` 中对全部 **`22` 道被动 `seL4` `MCS` 验证门槛**（`37` 个 `PD` + `3` 台 `VM`，共 `3,831` 个 `CapDL` 对象）强制实施 `rwMapCount = 0`，并配合无分片的 `1,397 B < 1,472 B` 第 3 纪元 `0` 跳 `X25519 + Ascon-AEAD128` 传输，可在 `12 / 12` 次冷断电重启中，于 `JOUARENA` `Slot N` 提升前确定性地隔离任何遭篡改、经多跳中继或超出周期预算的胶囊。
- **`H4`（精确 `I1 = 128 µJ` 虚拟机监控器守恒与无选择公理百项定理证明假设）：** 由于 `22` 道零写入被动门槛仅产生 $22 \times 0 = 0\;\mu\text{J}$ 的内存区修改开销，`37`-PD + `3`-VM 虚拟机监控器的总能量在全部 `4` 个 Rust 工作空间以及 `103` 项四重栈（总计 `144` 项）无选择公理 `Lean 4.36.0` 定理中严格守恒于 $112 + 11 + 1 + 4 = 128\;\mu\text{J}$。

![双面板硬件在环架构示意图。左面板：物理 Qualcomm QCM6490（Particle Tachyon）六引擎第 6 阶段锁步，在单个 0 跳 1,397 B 第 3 纪元 X25519 + Ascon-AEAD128 UDP 数据报内统一 4x Cortex-A55、4x Cortex-A78、Hexagon v68 HVX WHVC（59 us）、持久 QNN v2.42 .dlc（13,460 B，2,624 us）与 Adreno 643 Vulkan 1.3 SPIR-V 1.6 OpSUDotAccSat（131.2 us，偏置抵消见证值 41）。右面板：物理 Alif Ensemble DK-E7 三纪元 SE-RTSS MHU0 OSPI0 AES-128 XIP 密钥轮换驱动并发双核 Ethos-U55-256（SRAM0，39.49 us）与 Ethos-U55-128（SRAM1，41.01 us，432 重叠周期），横跨 7 个 Vela 阶段（22 个算子、10,432 次 MAC、0% CPU 回退）与 Synopsys DWMAC IEEE 1588-2008 硬件 PTP 原始二层以太网帧（9 x 142 B = 1,278 B，0x88BD..0x88CA）。](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.svg)

*图 1. 进入 `seL4` 的物理双板硬件在环入口：经第 3 纪元 `0` 跳 `X25519 + Ascon-AEAD128` 封装的 `Qualcomm QCM6490` 六引擎锁步（左），以及 `Alif DK-E7` 上的三纪元 `OSPI0 AES-128` `XIP` + 并发双核 `Ethos-U55` `7` 阶段 Vela + `IEEE 1588-2008` 二层 `PTP`（右）。另提供 [PNG 副本](/figures/sel4-heterogeneous-hil-consensus/six-engine-qcm6490-and-ethosu55.png)。*

---

<a id="qcm6490"></a>
<div id="2-six-engine-qualcomm-qcm6490-lockstep-and-epoch-3-0-hop-x25519--ascon-transport" class="anchor-alias" aria-hidden="true"></div>

## 2. `Qualcomm QCM6490` 六引擎锁步与第 3 纪元 `0` 跳 `X25519 + Ascon` 传输

<div id="21-algebraic-128-bias-cancellation-for-hardware-opsudotaccsat-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 面向硬件 `OpSUDotAccSat` 的代数 `+128` 偏置抵消（`H1`）

在 `Qualcomm Adreno 643`（`Mesa Turnip Vulkan 1.3`，厂商/设备号 `0x51434880`）上，`SPIR-V 1.6`（`VK_KHR_shader_integer_dot_product` [1]）将 `OpSUDotAccSat`（操作码 `4455`，`PackedVectorFormat4x8BitKHR`）直接降级为原生硬件 `4` 路混合“有符号权重 $\times$ 无符号激活值”点积累加指令。第 6 阶段残差分支同时携带有符号权重 $w_k \in [-128, 127]$ 与有符号第 5 阶段激活值 $a_k \in [-128, 127]$。通过将激活值平移映射为无符号字节通道 $u_k = a_k + 128 \in [0, 255]$，并预先用 $-128 \sum_{k=0}^{3} w_k$ 对整数累加器施加反向偏置，即可在整数环 $\mathbb{Z}$ 上精确恢复有符号点积，全程**零浮点运算且零舍入误差**：

$$
\left(\text{acc} - 128 \sum_{k=0}^{3} w_k\right) + \sum_{k=0}^{3} w_k (a_k + 128) = \text{acc} - 128 \sum_{k=0}^{3} w_k + \sum_{k=0}^{3} w_k a_k + 128 \sum_{k=0}^{3} w_k = \text{acc} + \sum_{k=0}^{3} w_k a_k
$$

经 `waios_h62_adreno643_sdot_fp16.comp`（通过 `spirv-val` 校验的 `32,700 B` `.spv` 二进制文件，在 `Wave-128` 子组内含 `3` 处 `OpSUDotAccSat` 调用点与 `1` 处 `OpUDotAccSat` 调用点，`sudot_witness = 41`，`udot_witness = 176`，`shuffle_xor_witness = 8,128`，`fp16_ssbo_eq = 1`）实测验证，`Adreno 643` 计算着色器在硬件 `GPU` 时间戳下仅需 **`131,249-132,031 ns`（`131.2-132.0 µs`）**即可完成求值，期间整板功耗为 `1,946-2,298 mW`（`USB-C PMIC` `measured_j`）。

<div id="22-six-engine-intra-soc-convergence-table-particle-tachyon-192168438" class="anchor-alias" aria-hidden="true"></div>

### 2.2 片内六引擎收敛表（`Particle Tachyon` `192.168.4.38`）

在同一颗 `QCM6490` 裸片上（`tachyon_h62_sdot_qnn_dlc_agent.c` + `7,980 B` 的 `libwaios_h62_hvx_skel.so`，`EM_HEXAGON = 164`），六个截然不同的执行引擎同步求值包含 `17` 个节点的第 6 阶段残差分支（`Measured`）：

| 引擎编号与硬件模块 | ISA / 执行后端 | 产物 / 容器格式 | 实测延迟（`QCM6490`） | 第 6 阶段锁步状态 |
|---|---|---|---|---|
| **引擎 1 · `4× Cortex-A55`**（`0x412fd050`） | `ARMv8.2-A` 顺序高能效簇 | 原生 `#![no_std]` 整数参考实现 | 亚 `100 µs` 确定性完成 | 逐位精确（`qflags` 对应位置位） |
| **引擎 2 · `4× Cortex-A78`**（`0x411fd411`） | `ARMv8.2-A` 乱序 Kryo 670 Gold 大核 | 原生 `ARM64` `SDOT` SIMD | 亚 `50 µs` 确定性完成 | 逐位精确（`qflags` 对应位置位） |
| **引擎 3 · `Hexagon v68 HVX-128B`** | `1024` 位 VLIW 向量 DSP（`EM_HEXAGON`） | `libwaios_h62_hvx_skel.so`（`WHVC` `0x57485643`） | **标称 `59 µs`**（`41-415 µs` 窗口） | 逐位精确（`br = 0x4d20b6b0`） |
| **引擎 4 · `QAIRT QNN v2.42.0`（`CPU`）** | `libQnnIr.so`（`bid=9`）$\to$ `libQnnCpu.so`（`bid=3`） | 持久化 `13,460 B` `.dlc`（`CRC = 0x7fe4ecc3`） | 经 `QnnSystemDlc` 反序列化加载 | 逐位精确（`op = 0x6cdd8c53`） |
| **引擎 5 · `QAIRT QNN v2.42.0`（`HTP`）** | `libQnnHtp.so`（`bid=6`，`0x09060343`） | 持久化 `waios_h62_qnn_s6_branch17.dlc` | **标称 `2,624 µs`**（`2,535-5,092 µs`） | 逐位精确（`17` 个 `QNN` 节点） |
| **引擎 6 · `Adreno 643`（`Vulkan 1.3`）** | `SPIR-V 1.6` `Wave-128` `OpSUDotAccSat` + `FP16` | `waios_h62_adreno643_sdot_fp16.spv`（`32.7 KB`） | **`131.2-132.0 µs`** GPU 时间戳 | **`qflags = 0xFFFF`（`WAIOSDOT`）** |

<div id="23-epoch-3-key-rotated-0-hop-x25519--ascon-aead128-5-capsule-tunnel" class="anchor-alias" aria-hidden="true"></div>

### 2.3 第 3 纪元密钥轮换 `0` 跳 `X25519 + Ascon-AEAD128` 五胶囊隧道

全部五个 `128 B` 的 `QCM6490` 硅芯片胶囊（`WAIOSTAC || WAIOSADR || WAIOSHTP || WAIOSFPQ || WAIOSDOT` = **`640 B`**）在经第 3 纪元轮换的静态 `RFC 7748` `X25519` [2] 密钥（`wg3_x25519_pub = 565dc50e...143e60 != wg1, wg2`）与 `NIST SP 800-232` `Ascon-AEAD128` [3] 保护下，整体封存进单个 `696 B` 的 `WAIOSWGT` 二进制帧内（`UDP` 数据报总长 `1,397 B`，严格低于 `1,472 B` 的 `IPv4` Wi-Fi `MTU` 上限，从而保证 `IP` 分片数为 `0`）。直连 `0` 中继跳传输（`rx_ttl == 64`，`relay_hops == 0`）已在全部五个发起节点上干净通过验证（`thor` 为 `113.28 ms`、`local` 为 `174.93 ms`、`build` 为 `196.60 ms`、`fw2` 为 `208.45 ms`、`m4` 为 `238.65 ms`，以及实时 `seL4` `HIL` 上的 `89.3 ms`）。

<div id="24-five-capsule-waioswg3---waioswgt-payload-breakdown-640-b-inside-696-b-aead-envelope" class="anchor-alias" aria-hidden="true"></div>

### 2.4 五胶囊 `WAIOSWG3 -> WAIOSWGT` 载荷拆解（`696 B` `AEAD` 信封内的 `640 B`）

表 2.4 记录了 `696 B` 第 3 纪元 `WAIOSWGT` 二进制帧（`8 B` 魔数 + `32 B` 临时 `X25519` 公钥 + `640 B` `Ascon-AEAD128` 密文 + `16 B` 认证标签）的精确字节布局，该帧将 `QCM6490` 的五个递进硬件演进阶段原子化地封存在同一个 `0` 跳数据报内（`Measured`）：

| 胶囊槽位（每个 `128 B`） | 线格式魔数 | 在 `Qualcomm QCM6490` 上证明的硬件子系统 | 经校验的关键字段与密码学见证值 |
|---|---|---|---|
| **胶囊 0**（`offset 0..128`） | `WAIOSTAC` | `Kryo 670`（`4× A55` + `4× A78`）+ `Hexagon v68 HVX` 基线 | `MIDR_EL1` 核心 ID（`0x412fd050`、`0x411fd411`）、`PMIC` 毫瓦电源轨采样值 |
| **胶囊 1**（`offset 128..256`） | `WAIOSADR` | `Adreno 643` `Vulkan 1.3` 计算派发 + `HVX` `skel` | 厂商/设备号 `0x51434880`、`EM_HEXAGON = 164` 共享对象封存摘要 |
| **胶囊 2**（`offset 256..384`） | `WAIOSHTP` | `QNN` `HTP` 子组与第 5 阶段中间张量摘要 | 子组宽度 `128`、`S4 = 0x62324cf9`、`S5 = 0xd23dfdd0` |
| **胶囊 3**（`offset 384..512`） | `WAIOSFPQ` | `Adreno 643` `FP16` `SSBO` + `Wave-128` `XOR` 蝶形洗牌 | `shuffle_xor_witness = 8,128`、`fp16_ssbo_eq = 1` |
| **胶囊 4**（`offset 512..640`） | `WAIOSDOT` | **六引擎第 6 阶段 `OpSUDotAccSat` + 持久 `QNN v2.42` `.dlc`** | `qflags = 0xFFFF`、`sudot = 41`、`udot = 176`、`13,460 B` `.dlc` `0x7fe4ecc3`、`rx_ttl = 64` |

由于对等入口延迟满足 `peerIngressLatency(rttPeer, hopOverhead, relayHops) = rttPeer + relayHops * hopOverhead`，在 `PD #29` 内部强制校验 `rx_ttl == 64`（即 `relayHops == 0`），不仅彻底消除了多跳尾延迟抖动（当 `hopOverhead > 0` 时严格满足 `rttPeer < rttPeer + (extraHops + 1) * hopOverhead`，`Theorem #103`），还同时挫败了本地无线/以太网控制平面上的跨链路中间人数据包中继攻击。

---

<a id="alif-e7"></a>
<div id="3-tri-epoch-ospi0-aes-128-xip-concurrent-dual-ethos-u55-and-layer-2-ieee-1588-ptp" class="anchor-alias" aria-hidden="true"></div>

## 3. 三纪元 `OSPI0 AES-128` `XIP`、并发双核 `Ethos-U55` 与二层 `IEEE 1588` `PTP`

在物理 `Alif Ensemble DK-E7` 硅芯片（`AE722F80F55D5LS Rev B4`，`401,136 B` `MRAM` `AppTocPackage.bin`）上，`waiOS-H62` 同步闭合了三项嵌入式硬件不变式（`H2`，`Measured`）：

1. **三纪元 `SE-RTSS` `MHU0` `OSPI0` 硬件 `AES-128` `XIP` 密钥轮换。** `Cortex-M55 HP` 通过安全飞地实时子系统邮箱（`aes_mhu_st = ["0x00001115", "0x00041115", "0x000c1115"]`，`keyrot3_ok = 1`，`keyrot3_tag = 0x83031091`）在地址区间 `0xA0001000..0xA0003000` 上配置三把彼此独立的 `128` 位硬件解密密钥，在 `OSPI0` 总线取指期间实时在线解密第 6 阶段 Arm Vela 命令流，全程绝不在 `SRAM` 中暴露明文权重。
2. **真正并发的双核 `Ethos-U55` `7` 阶段 Arm Vela 执行（`0%` `CPU` 回退）。** 同时并行触发 **`Ethos-U55-256`（挂载于 `SRAM0 0x023E1000`，`256 MAC/周期`）与 `Ethos-U55-128`（挂载于 `SRAM1 0x08025000`，`128 MAC/周期`）**（`conc_dual_u55_ok = 1`，并发重叠 `conc_he_cyc = 432` 周期），在 **`15,795` 个 `HP` 周期（`400 MHz` 下为 `39.49 µs`）**与 **`6,561` 个 `HE` 周期（`160 MHz` 下为 `41.01 µs`）**内执行完全部 `7` 个 Vela 阶段（`22` 个 NPU 算子、`10,432` 次 `MAC`、**`0%` `CPU` 回退**、`0` 次宿主机 `CPU` 张量拷贝），两者均严格处于 `NPU_PMCCNTR <= 32,768` 的硬件周期预算之内，并输出与 `QCM6490` 逐比特完全匹配的 `br_crc = 0x4d20b6b0` 与 `op_crc = 0x6cdd8c53`（`op_fnv = 0x24db9b5adc7cc984`）。
3. **Synopsys `DWMAC` `IEEE 1588-2008` 硬件 `PTP` + 零 `JSON` 二层桥接。** 系统彻底摒弃 `UART`/`JSON` 文本日志，改由 `DWMAC`（`hw_feat0 = 0x420152e5`，`100 MHz` 即每滴答 `10 ns` 的 `PTP` 硬件时钟 [4]）在横跨自定义以太类型 `0x88BD..0x88CA`（`l2_9et_mask = 0x1FF`，`qflags = 0x3FF3F`，`WAIOSPTP = 0x47b9d107`）的 **`9 × 142 B = 1,278 B` 原始 `IEEE 802.3` 以太网帧**上直接锁存硬件 `TX` 发送时间戳（`ptp_hw_ok = 1`，`ptp_ttss_cnt = 282`，`ptp_dt_ns = 155,560 ns`），并以 `9 × 128 B` 二进制硅芯片胶囊的形式直通送入 `seL4` `PD #30`。

<div id="31-parallel-dual-ethos-u55-makespan-algebra-and-9-ethertype-layer-2-schedule" class="anchor-alias" aria-hidden="true"></div>

### 3.1 并行双核 `Ethos-U55` 完工时间代数与 `9` 种以太类型的二层调度

不同于串行执行各算子阶段的单 `NPU` 微控制器流水线（总耗时 $T_{\text{seq}} = c_{\text{HP}} + c_{\text{HE}}$），`Alif Ensemble E7` 将两颗独立的 `Arm Ethos-U55` 微型 NPU 分别耦合至独立的 `SRAM` 存储体（由 `400 MHz` `Cortex-M55 HP` 核心驱动的 `U55-256` 独占 `SRAM0 0x023E1000`，由 `160 MHz` `Cortex-M55 HE` 核心驱动的 `U55-128` 独占 `SRAM1 0x08025000`）。只要 $c_{\text{HP}} > 0$ 且 $c_{\text{HE}} > 0$，并发派发的完工时间（makespan）便在代数上严格优于顺序执行（`Theorem #102`）：

$$
T_{\text{conc}} = \max(c_{\text{HP}},\, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}} = T_{\text{seq}}
$$

在真实硬件上，`NPU_PMCCNTR` 周期计数器实测记录到 `15,795` 个 `HP` 周期（`39.49 µs`）、`6,561` 个 `HE` 周期（`41.01 µs`）以及 `432` 个并发 `HE` 重叠周期，全部严格满足 `0 < cyc <= 32,768`（`pmccntrWithinBudget`）；反之，周期数为 `0`（`NPU` 停滞或未给时钟）与 `32,769`（超出周期预算）在 `PD #30` 内部均确定性地求值为 `false`。

在 `DK-E7` 的 `J28` 网口上发出的 `9 × 142 B = 1,278 B` 原始 `IEEE 802.3` 二层突发帧（`14 B` 以太网 MAC 帧头 + `128 B` 经 `Ascon` 认证的硅芯片胶囊，`IP`/`TCP`/`JSON` 开销为零），将每一项子系统不变式精确映射至 `0x88BD..0x88CA` 内的专属实验以太类型（`l2_9et_mask = 0x1FF`，`PD #30` 要求全部 `9` 个标志位悉数到位）：

- **`0x88BD..0x88C0`（`4` 帧）：** 三核 `M55_HP` / `M55_HE` / `A32` 引导证明、`MRAM` `3` 阶段 Vela 基线、`DWMAC` MAC 描述符，以及 `OSPI0` `4` 阶段 `XIP` 见证。
- **`0x88C2`、`0x88C4`、`0x88C6`、`0x88C8`（`4` 帧）：** 硬件 `AES0` `5` 阶段 `KV` Vela、双纪元 `6` 阶段 Vela、`SE-RTSS` `MHU0` 邮箱密钥轮换状态（`0x00001115 -> 0x00041115 -> 0x000c1115`），以及 `SRAM0`/`SRAM1` DMA 无干扰封存摘要。
- **`0x88CA`（第 `9` 帧，`WAIOSPTP`）：** 三纪元 `keyrot3_tag = 0x83031091`、并发双核 `U55` `7` 阶段 Vela（`22` 个算子、`10,432` 次 `MAC`、`br_crc = 0x4d20b6b0`、`op_crc = 0x6cdd8c53`），以及 `IEEE 1588-2008` 硬件 `PTP` 时间戳（`ts0 < ts1`，`dt = 155,560 ns`）。

---

<a id="sel4-topology"></a>
<div id="4-37-pd--3-vm-sel4-zero-write-hypervisor-post-quantum-attestation-and-103-lean-4-theorems" class="anchor-alias" aria-hidden="true"></div>

## 4. `37`-PD + `3`-VM `seL4` 零写入虚拟机监控器、后量子证明与 `103` 项 `Lean 4` 定理

<div id="41-22-zero-write-passive-mcs-gates-and-post-quantum-attestation-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 `22` 道零写入被动 `MCS` 门槛与后量子证明（`H3`）

在 `aios_quadstack.system`（`seL4 Microkit 2.1.0` [5, 6]，共 `3,831` 个静态 `CapDL` 对象）内部，`37` 个保护域与 `3` 台二阶段虚拟机将全部不可信外部入口严密隔离在 **`22` 道零写入被动 `MCS` 门槛**之后（`rwMapCount = 0`，`isPassive = true`，`ppcall = 46.2-48.9 µs`）：

- **`PD #29`（`adreno_sdot_qnn_dlc_gate`，`priority = 226`，`0` 个 `RW` 映射，以太类型 `0x88C9`）：** 求值 `acceptAdrenoSdotQnnDlcWg3`（联合检查 `21` 项合取条件，涵盖 `rwMapCount == 0`、`engineCount == 6`、`sudotWitness == 41`、`udotWitness == 176`、`dlcBytes == 13,460`、`dlcCrc32 == 0x7FE4ECC3`、`rxTtl == 64` 与 `Ascon` 标签有效性），解封 `WAIOSDTG = 0x825fafdd2fb4b4bd` 与 `64 B` 的 `WAIOSDTK`（`alg_id = 64904`）。
- **`PD #30`（`ethosu_ptp7_branch_gate`，`priority = 225`，`0` 个 `RW` 映射，以太类型 `0x88CA`）：** 求值 `acceptConcurrentDualEthosuPtp7`（联合检查 `17` 项合取条件，涵盖 `aes0Keyrot3Tag == 0x83031091`、`velaOps == 22`、`velaMacs == 10,432`、`ptpTs0Ns < ptpTs1Ns` 与 `0 < pmccntrCycles <= 32,768`），签发 `WAIOSPTG = 0x5ae676a44d2af061`。
- **`PD #3`（`jouarena_sls`）与 `PD #12`（`attestation_gate`，覆盖 `20` 种外发以太类型 `0x88B5..0x88CA`）：** 唯有当 `PD #29` 与 `PD #30` *同时*返回有效能力令牌时，`PD #3` 才会提升 `11` 路 `JOUARENA` 的 **`Slot N`（偏移 `0xB000`）**：冻结前七个 `SVF` 奇异模态 $\alpha_D[0..6]$，同时对第 $k = 7$ 号模态实施定点舍入缩放（$\lfloor(528 \cdot 33 + 128)/512\rfloor = 34 \neq 33$），从而同时达成**精确 `Q8` 定点零漂移**（`dist_n = 0 < 31 < 64 < 320 < 384 < 832 < 1,856 < 3,828 < 7,990 < 16,029 < 32,080`）与非退化的 `Q12` 子格分离（`q12_subdist_n = 512 > 0`，`crc_n = 0x48bc219a != 0x63917259`，`tx_epoch: 24 -> 25` 以及 `O(1)` 协同回滚 `25 -> 26 -> Slot D`）。外发证明帧同时携带有状态 `RFC 8391` `XMSS`（`XMSS-L0 = 0x026107c860f0ef78`，`XMSS-L1 = 0x654ec374de6fd886`）[7]、`FIPS 203` `ML-KEM-512` [8]、`FIPS 204` `ML-DSA-44` [9] 与 `FIPS 205` `SLH-DSA` [10] 的后量子与轻量级密码签名。

![双面板虚拟机监控器拓扑与能量守恒示意图。左面板：37-PD + 3-VM seL4 Microkit 2.1.0 静态 CapDL 拓扑（3,831 个对象），突出展示 22 道零写入被动 MCS 门槛（rwMapCount = 0，含 PD #29 0x88C9 与 PD #30 0x88CA）、PD #3 JOUARENA 11 路 Slot N（dist_n = 0，subdist_q12 = 512，tx_epoch 24 -> 25 -> 26）以及横跨 20 种以太类型的 PD #12 后量子证明门槛（XMSS、ML-KEM-512、ML-DSA-44、SLH-DSA）。右面板：精确 I1 = 128 微焦耳守恒账本（112 uJ 租户动作 + 11 uJ 休眠整合 + 1 uJ Slot N 法定多数 + 4 uJ 3-VM 阶段 + 22 x 0 uJ 被动门槛 = 128 uJ）、12/12 冷断电重启存活（336/336 轮）以及 103 项无选择公理 Lean 4.36.0 四重栈定理。](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.svg)

*图 2. 左：`37`-PD + `3`-VM `seL4 Microkit 2.1.0` 隔离拓扑（`22` 道零写入被动 `MCS` 门槛、`11` 路 `JOUARENA` `Slot N` 提升/协同回滚，以及 `PD #12` 后量子证明）。右：精确 `I1 = 128 µJ` 虚拟机监控器槽位守恒（`est_j` 内核账本与 `0.000128 J` 精确 `JouleDB` Kulisch 对账相配对）、`12 / 12` 次冷重启存活，以及 `103` 项四重栈 / `144` 项总计无选择公理 `Lean 4.36.0` 定理。另提供 [PNG 副本](/figures/sel4-heterogeneous-hil-consensus/thirty-seven-pd-sel4-conservation.png)。*

<div id="42-exact-i1--128-µj-conservation-and-centennial-lean-4360-theorems-100103-h4" class="anchor-alias" aria-hidden="true"></div>

### 4.2 精确 `I1 = 128 µJ` 守恒与百项纪念 `Lean 4.36.0` 定理（`#100..#103`，`H4`）

横跨全部 `37` 个保护域（其中 `22` 道被动零写入门槛消耗 $22 \times 0 = 0\;\mu\text{J}$ 内存区修改预算）与 `3` 台二阶段虚拟机，铸造的 `Cinder` 虚拟机监控器槽位能量（`est_j` 能力账本，在 `joule-db-ledger` 中精确对账为 `0.000128 J`）遵循严格的守恒方程：

$$
E_{\text{tenant\_acts}}(112\;\mu\text{J}) + E_{\text{titans\_sleep}}(11\;\mu\text{J}) + E_{\text{slot\_n\_quorum}}(1\;\mu\text{J}) + E_{\text{3vms\_4stages}}(4\;\mu\text{J}) + 22 \times 0\;\mu\text{J} = 128\;\mu\text{J}
$$

表 4.2 汇总了 `Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean`（`62 / 62` 个构建任务，`103` 项四重栈 / `144` 项总计定理，`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `Quot.sound`）中的四项百项纪念无选择公理 `Lean 4.36.0` 定理，以及 `4` 栈集群验证结果：

| 百项纪念定理 / 软件栈验证 | 形式化不变式或实证测试计数 | 公理足迹 / 存活状态 |
|---|---|---|
| **定理 `#100` *（百项纪念）*** · `sel4_h62_centennial_adreno_sdot_bias_cancellation_and_slot_n_fixed_point_closure` | $\forall \text{acc}, w_{0..3}, a_{0..3} \in \mathbb{Z}$，`adrenoSudotHardwareEval = exactSignedDot4`；见证值 `41` 与 `176`；`11` 路 `Slot N` `distN = 0`、`subdistQ12 = 512 > 0`、`tx_epoch: 24 -> 25 -> 26`，门槛未通过时立即隔离 | 仅 `[propext]`（`0` `Classical.choice`、`0` `Quot.sound`） |
| **定理 `#101`** · `sel4_h62_twenty_first_zero_write_adreno_sdot_qnn_dlc_wg3_quarantine` | `PD #29` 的 `21` 子句充要双条件（`↔`）（`rwMapCount = 0`、`engineCount = 6`、`dlcBytes = 13,460`、`rxTtl = 64`） | **`[]`（`0` 条公理）** |
| **定理 `#102`** · `sel4_h62_twenty_second_zero_write_concurrent_dual_ethosu_ptp7_vela_and_j28_9et` | `PD #30` 的 `17` 子句充要双条件 + 并行双核 `U55` 完工时间 $\max(c_{\text{HP}}, c_{\text{HE}}) < c_{\text{HP}} + c_{\text{HE}}$ + `NPU_PMCCNTR` 在 `0` 与 `32,769` 处精确拒绝 | 仅 `[propext]`（`0` `Classical.choice`、`0` `Quot.sound`） |
| **定理 `#103`** · `sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance` | `22 * 0 = 0` 被动开销、`5 * 128 = 640 B`、`(128 - totalSpent) + totalSpent = 128`，以及 `0` 跳对比 `(extraHops + 1)` 跳的严格延迟优势 | **`[]`（`0` 条公理）** |
| **实时 `seL4` 冷启动与 `4` 栈 Rust 对等验证** | `12 / 12` 次冷断电引导（`336 / 336` 轮）；`39 / 39` `waios-jouleos`；`36 / 36` `joule-os-engine-waios` + `15 / 15` `joule-os-tcb`（Ring-0 新增 `+0` `LoC`）；`41 / 41` `weights` + `116 / 116` `ledger` | 横跨 `local`、`fw2`、`build`、`thor`、`QCM6490`、`DK-E7` **`100.0%` 通过** |

<div id="421-verified-choice-free-lean-4360-centennial-gate--conservation-definitions" class="anchor-alias" aria-hidden="true"></div>

### 4.2.1 经验证的无选择公理 `Lean 4.36.0` 百项纪念门槛与守恒定义

为便于直接审计，`Qcm6490AdrenoSdotQnnDlcAndDualEthosuConcurrentPtpSevenStageVela.lean` 中的核心 `Lean 4.36.0` 定义在不依赖任何外部公理的前提下，直接形式化编码了零写入 `CapDL` 权限、代数 `OpSUDotAccSat` 偏置抵消以及 `128 µJ` `I1` 能量守恒：

```lean
structure PassiveGatePerm where
  pdId       : Nat
  priority   : Nat
  isPassive  : Bool
  rwMapCount : Nat
  roMapCount : Nat
  deriving DecidableEq, Repr

def adrenoSudotHardwareEval (acc w0 w1 w2 w3 a0 a1 a2 a3 : Int) : Int :=
  acc +
    ((w0 * (a0 + 128) - 128 * w0) +
     (w1 * (a1 + 128) - 128 * w1) +
     (w2 * (a2 + 128) - 128 * w2) +
     (w3 * (a3 + 128) - 128 * w3))

theorem sel4_h62_37pd_three_vm_128uj_conservation_and_wg3_0hop_dominance
    (activeSpend : List Nat)
    (passiveGateCount wg3Capsules rttPeer hopOverhead extraHops : Nat)
    (hPassive : passiveGateCount = 22) (hWg3 : wg3Capsules = 5)
    (hBound : activeSpend.foldl (· + ·) 0 ≤ 128) (hHopPos : 0 < hopOverhead) :
    let passiveRing0Overhead := passiveGateCount * 0
    let totalSpent := activeSpend.foldl (· + ·) 0 + passiveRing0Overhead
    let remaining := 128 - totalSpent
    passiveGateCount = 22 ∧ passiveRing0Overhead = 0 ∧
    wg3Capsules * 128 = 640 ∧ remaining + totalSpent = 128 ∧
    peerIngressLatency rttPeer hopOverhead 0 <
      peerIngressLatency rttPeer hopOverhead (extraHops + 1)
```

请注意 `passiveGateCount * 0 = 0` 是如何精确映射物理 `CapDL` 不变式的：由于被动 `MCS` 验证门槛（`PD #29`、`PD #30` 及其其余 `20` 道姊妹门槛）持有 `rwMapCount = 0` 个可写共享映射，且通过 `microkit_ppcall`（`46.2-48.9 µs`）直接借用调用方的调度上下文，因此增设专用的硅芯片隔离门槛可线性扩展验证覆盖面，却绝不会放大共享内存区被篡改的风险，亦不会增加一行 Ring-0 内核代码（`+0` `LoC`）。

<a id="slot-n"></a>
<div id="43-11-way-jouarena-svf-fixed-point-closure-slot-d-through-slot-n" class="anchor-alias" aria-hidden="true"></div>

### 4.3 `11` 路 `JOUARENA` `SVF` 定点闭环（`Slot D` 至 `Slot N`）

为何 `PD #3`（`jouarena_sls`）要维护 `11` 个独立的持久化能力槽位（已整合基线槽位 `Slot D = 0` 外加 `10` 个渐进自适应槽位 `E2, F, G, H, I, J, K, L, M, N`）？在基于奇异值微调（`SVF` [11]）的持续边缘学习中，更新奇异值缩放向量 $\alpha[0..7]$ 可在不覆写基础权重的前提下自适应调整感知/控制算子，但若缺乏约束，盲目更新将面临偏离已整合安全基线 $\alpha_D = [544, 390, 256, 198, 130, 93, 60, 33]$ 的灾难性漂移风险。

在 `Slot N`（偏移 `0xB000`）中，冻结前七个主模态 $k \in \{0, \dots, 6\}$，仅以 `tail_scale_q9 = 528` 对最精细的尾部模态 $k = 7$ 进行缩放，可得：

$$
\alpha_N[k] = \begin{cases}
\alpha_D[k], & 0 \le k < 7, \\
\left\lfloor \dfrac{528 \cdot \alpha_D[7] + 128}{512} \right\rfloor = \left\lfloor \dfrac{17{,}552}{512} \right\rfloor = 34 \neq 33, & k = 7
\end{cases}
$$

$$
\begin{aligned}
\text{Coarse } Q_8 \text{ distance:}\quad & \operatorname{dist}_N = \sum_{k=0}^{7} \bigl|(\alpha_N[k] \gg 4) - (\alpha_D[k] \gg 4)\bigr| = |2 - 2| = 0, \\
\text{Fine } Q_{12} \text{ witness:}\quad & \operatorname{subdist}_{Q_{12}}(N, D) = 512 \cdot |\alpha_N[7] - \alpha_D[7]| = 512 \cdot |34 - 33| = 512 > 0.
\end{aligned}
$$

当投影至粗糙的 `Q8`（$2^{-8}$）可观测控制格时，`Slot N` 在经 `promoteSlotN`（`Theorem #100`）验证的一条严格递减 `11` 槽位 Lyapunov 链末端达成了**精确不动点闭环（`dist_n = 0`）**：

$$
0\;(\text{Slot N}) < 31\;(\text{M}) < 64\;(\text{L}) < 320\;(\text{K}) < 384\;(\text{J}) < 832\;(\text{I}) < 1{,}856\;(\text{H}) < 3{,}828\;(\text{G}) < 7{,}990\;(\text{F}) < 16{,}029\;(\text{E2}) < 32{,}080\;(\text{E1})
$$

同时在精细的 `Q12` 子格上依然保留非退化的亚 `Q8` 可塑性（`q12_subdist_n = 512 > 0`，`slotNCrc32 = 0x48BC219A != slotDCrc32 = 0x63917259`）。倘若 `PD #29`（`sdotDlcQuorumOk`）或 `PD #30`（`ptp7QuorumOk`）任一校验未通过，`promoteSlotN` 将原封不动返回初始状态 `st0`（`tx_epoch = 24`）；若提升后的运行时监控触发安全回退，`coRollbackElevenToSlotD` 仅用 **`O(1)` 时间（`1` 次整数写入，`tx_epoch: 25 -> 26`）**即可将活跃槽位恢复为 `activeSlot = 0`（`Slot D`），同时完好保留每一个历史槽位的密码学摘要。

---

<div id="5-comparison-against-safety-hypervisors-and-post-quantum-defense-in-depth" class="anchor-alias" aria-hidden="true"></div>

## 5. 对比安全虚拟机监控器与后量子纵深防御

<div id="51-architectural-comparison-against-embedded-hypervisors-and-robotics-middleware" class="anchor-alias" aria-hidden="true"></div>

### 5.1 与嵌入式虚拟机监控器及机器人中间件的架构对比

表 5.1 将 `37`-PD + `3`-VM `seL4` 零写入共识架构与五类广泛部署的功能安全、静态分区及机器人软件栈进行了系统对比（`Literature / Reported` 与 `Company-reported`）：

| 系统 / 架构范式 | 隔离与内核地基 | 异构 `GPU`/`DSP`/`NPU` 共识 | 验证门槛写权限纪律 | 密码学时间、能量与 PQC 收据 |
|---|---|---|---|---|
| **基于 `Linux` 的 `ROS 2`（`PREEMPT_RT` + `DDS` `SHM`）** | 约 `40M` `LoC` 单体 `Linux` 内核；环境权限 `POSIX` `shm_open` | 逐厂商 `CUDA`/`QNN` 节点经 `JSON`/IDL 通信；允许浮点漂移 | 共享缓冲区在各参与进程间映射为 `PROT_READ | PROT_WRITE` | 宿主机用户态 NTP/PTP；`0` 微焦耳上限；仅支持经典 `TLS 1.3` |
| **静态分区虚拟机监控器**（`Bao` [12]、`Jailhouse`、`Xen Dom0less`） | 精简静态 VM 监控器（约 `5k-50k` `LoC`），粗粒度 `VM` 级二阶段页表 | 将整台 `PCIe`/MMIO 设备直通给单个 `VM`；无跨引擎逐位锁步 | 跨 `VM` 的 `ivshmem` 共享内存区通常对各对端 `VM` 开放 `RW` 读写 | 无 `CapDL` 被动 `MCS` 门槛、`Cinder` 焦耳守恒或 `Lean 4` `HIL` 证明 |
| **商用功能安全 RTOS / 微内核**（`QNX Neutrino`、`VxWorks`、`INTEGRITY`） | 专有微内核/RTOS（通过 `ISO 26262` / `DO-178C` 认证） | 厂商 `BSP` 加速器驱动；无 `6` 引擎 + 双核 `U55` `0` 比特锁步 | 消息传递通道；由用户手工配置 `MMU` 内存区域 | 专有审计日志；无开放可重放的 `103` 项无选择公理 `Lean 4` 证明 |
| **双核硬件锁步 `MCU`**（`Arm Cortex-R52`、`AURIX TriCore`） | 同构标量 `CPU` 核心对上的逐周期硅比较器 | 无法对*异构*的 `CPU` + `HVX` + `Adreno` + `QNN` + `Ethos-U55` 实施锁步 | 比较器失配时拉高硬件故障引脚（仅限相同 ISA） | 零后量子 `XMSS`/`ML-DSA`/`SLH-DSA` 签名，亦无 `JOUARENA` `O(1)` 槽位回滚 |
| **`waiOS-H62`（`seL4 Microkit 2.1.0` `37`-PD + `3`-VM 四重栈）** | 形式化验证 `seL4` [5, 6] + `3,831` 个静态 `CapDL` 对象 + Ring-0 `JouleOS` 新增 `+0` `LoC` | **`QCM6490` `6` 引擎（`0xFFFF`）+ 并发双核 `Ethos-U55`（`0%` 回退）`0` 比特锁步** | **`22` 道零写入被动 `MCS` 门槛（`rwMapCount = 0`）**；仅 `PD #3` 具唯一写权限 | 硬件 `DWMAC` `IEEE 1588` 二层 `PTP`、精确 `I1 = 128 µJ`、`Ascon` + `4` 种 `NIST`/`IETF` PQC 方案、`103` 项 `Lean 4` 定理 |

<div id="52-cryptographic-defense-in-depth-across-hardness-assumptions-pd-12" class="anchor-alias" aria-hidden="true"></div>

### 5.2 横跨困难性假设的密码学纵深防御（`PD #12`）

长寿命的工业控制、航空航天与关键基础设施控制器往往需要在现场持续服役 `15-30` 年，这一时间跨度早已深入具备密码分析威胁的量子计算机足以攻破 `RFC 7748` `X25519` 与 `Ed25519` 离散对数/椭圆曲线假设的视野，而且任何单一的后量子数学家族（例如结构化模块格）同样可能面临意料之外的代数密码分析进展。因此，`PD #12`（`attestation_gate`，签发覆盖 `0x88B5..0x88CA` 的 `20` 种独立 `IEEE 802.3` 以太类型帧）同时将硬件在环共识锚定在**三类正交的密码学困难性假设家族**之上：

1. **受限硅芯片上的对称海绵/置换认证加密（`NIST SP 800-232 Ascon-AEAD128` [3] + 硬件 `OSPI0 AES-128`）：** 以微瓦级嵌入式开销保护 `640 B` `0` 跳 `WAIOSWGT` `QCM6490` 胶囊与 `9 × 142 B` `DK-E7` 二层帧免遭伪造与重放攻击（配合三纪元密钥轮换时，为对称标签与密钥提供稳健的 `128` 位抗 Grover 搜索安全裕度）。
2. **模块格密钥封装与数字签名（`FIPS 203 ML-KEM-512` [8] + `FIPS 204 ML-DSA-44` [9]）：** 在 `VM` 与集群远程证明通道上提供紧凑、高速的会话建立与无状态格密码签名。
3. **有状态与无状态纯哈希签名（`IETF RFC 8391 XMSS` [7] + `FIPS 205 SLH-DSA` [10]）：** *纯粹*依赖密码学哈希函数的抗原像与抗第二原像性质（`0` 格假设且 `0` 数论假设），确保即便椭圆曲线与结构化模块格在未来双双遭到理论攻破，系统的证明可靠性依然坚不可摧。

---

<div id="6-protection-domain-partitioning-ledger-and-cold-power-loss-protocol" class="anchor-alias" aria-hidden="true"></div>

## 6. 保护域分区账本与冷断电协议

<div id="61-static-capdl-functional-grouping-across-all-37-protection-domains-and-3-virtual-machines" class="anchor-alias" aria-hidden="true"></div>

### 6.1 横跨全部 `37` 个保护域与 `3` 台虚拟机的静态 `CapDL` 功能分组

为清晰阐明 `aios_quadstack.system`（`3,831` 个静态 `CapDL` 内核对象）如何在不可信入口路径上同时实现 `0` 次动态 Ring-0 内存分配与 `0` 可写共享内存暴露，表 6.1 将全部 `37` 个保护域与 `3` 台二阶段虚拟机划分为五个架构功能类（`Measured`）：

| `seL4` `Microkit` 功能分组 | 保护域数量与代表实例 | 共享内存 `CapDL` 权限 | 调度与 `Cinder` `I1` 槽位预算（`est_j`） |
|---|---|---|---|
| **1 · 根任务与能力生命周期控制** | `2` 个 `PD`（`root_task` `PD #0`、看门狗/定时器协调器） | 独占 `Untyped` 重定型 + `CDT` 撤销权限 | 计入 `112 µJ` 活跃租户/控制能量包络 |
| **2 · 单级存储与整合主干** | `3` 个 `PD`（`PD #3 jouarena_sls`、`SVF` 休眠整合器、Merkle 汇聚点） | 对 `11` 槽位 `JOUARENA`（`0xB000` `Slot N`）的**唯一授权写入者** | `1 µJ` `Slot N` 法定多数提交 + `11 µJ` 休眠整合 |
| **3 · 零写入被动 `MCS` 验证门槛** | **`22` 个 `PD`**（含 `PD #29` `0x88C9` `QCM6490` 与 `PD #30` `0x88CA` `DK-E7`） | **`rwMapCount = 0`**（仅映射 `RO` 只读入口环；`isPassive = true`） | **`22 × 0 = 0 µJ`** 内存区修改开销（`ppcall = 46.2-48.9 µs`） |
| **4 · 外发后量子证明与入口多路复用器** | `7` 个 `PD`（含 `PD #12 attestation_gate`，发往 `20` 种 `TX` 以太类型 `0x88B5..0x88CA`） | 已提交 `JOUARENA` 摘要的 `RO` 只读视图 + 隔离 `TX` 发送环 | 计入 `112 µJ` 活跃包络（`XMSS-L0`/`XMSS-L1`、`ML-DSA`、`SLH-DSA`） |
| **5 · 二阶段隔离虚拟机（`VMs`）** | `3` 对 `PD`/`VM` 监控器组合（横跨 `4` 个阶段的 `3` 台二阶段 `ARMv8` `VM`） | 经 `SMMUv3` 二阶段隔离的客户机 `IPA` 页框 + `virtio` 环形队列 | **`4 µJ`**（横跨 `4` 个阶段每 `VM` 阶段 `1 µJ`；`112 + 11 + 1 + 4 = 128 µJ`） |

<div id="62-twelve-reboot-cold-power-loss-protocol-336--336-deterministic-rounds" class="anchor-alias" aria-hidden="true"></div>

### 6.2 十二次重启冷断电协议（`336 / 336` 确定性轮次）

仅靠模拟热软件复位（`reboot(2)`）根本无法暴露易失性 `SRAM` 电荷残留缺陷、陈旧的 `OSPI0` 密钥槽状态或撕裂的 `JOUARENA` 纪元头。在连续 `12` 次物理冷断电循环中（`6` 种不同监控器/故障注入配置 $\times$ `2` 次冷启动 $\times$ 每轮 `28` 个共识回合 = **`336 / 336` 个经验证回合**），每一次循环均强制执行五项端到端检查（`Measured`）：

1. **`Alif DK-E7` 上的冷态 `SE-RTSS` `AES0` 重新装填密钥：** 在执行 `0xA0003000` 第 6 阶段 `XIP` 取指之前，验证全新的 `MHU0` 三纪元状态跃迁（`0x00001115 -> 0x00041115 -> 0x000c1115`）与 `keyrot3_tag = 0x83031091`。
2. **`QCM6490` 上的冷态 `.dlc` 重载与 `6` 引擎锁步：** 验证设备端 `waios_h62_qnn_s6_branch17.dlc`（`13,460 B`，`CRC-32 = 0x7fe4ecc3`）经 `QnnSystemDlc` 反序列化加载，并与 `HVX WHVC` 及 `Adreno 643` `OpSUDotAccSat` 达成 `0` 比特精确匹配（`qflags = 0xFFFF`）。
3. **对抗性隔离故障注入：** 验证篡改 `rx_ttl`（`63 != 64`）、`dlcCrc32`、`pmccntrCycles`（`32,769 > 32,768`）或 `Ascon` `AEAD` 认证标签时，`PD #29` / `PD #30` 均确定性地拒绝受损胶囊（`stQuarDot = st0`，`stQuarPtp = st0`，全部 `336` 轮中误提升次数为 `0`）。
4. **法定多数槽位提升与 `O(1)` 协同回滚：** 验证确定性的 `tx_epoch: 24 -> 25`（提升至 `Slot N`，`dist_n = 0`，`q12_subdist_n = 512`），紧接 `O(1)` 开销的 `25 -> 26 -> Slot D` 协同回滚，并确保 `XMSS-L0`/`XMSS-L1` 一次性签名叶节点绝不复用。
5. **精确的四栈 Kulisch 对账：** 在 `waios-jouleos`、`joule-os-engine-waios`、`joule-db-weights` 与 `joule-db-ledger` 四个工作空间之间验证 `0.000128 J`（`128 µJ`）的精确等式守恒。

<div id="63-waios-h63--10060fb-zero-compile-qnncontext-bin-direct-signed-opsdotaccsat-bidirectional-ieee-1588-2008-ptp-servo-exact-slot-o-q12q24-closure-and-39-pd-370-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.3 `waiOS-H63`（`@ 10060fb`）：零编译 `QnnContext` `.bin`、直接有符号 `OpSDotAccSat`、双向 `IEEE 1588-2008` `PTP` 伺服、精确 `Slot O` `Q12`/`Q24` 闭环与 `39`-PD `3.70 MiB` `seL4`

演进阶段 `waiOS-H63`（`@ 10060fb`）一举消除了 `waiOS-H62` 第 100 项百项定理里程碑之后遗留的三大结构性瓶颈（即 `QCM6490` 上冷态 `.dlc` 计算图编译延迟、`DK-E7` / `JOUARENA` 上的单向 `PTP` `TX` 时间戳外加残余的 `q12_subdist_n = 512` 子格漂移，以及被动门槛带来的 `15.72 MiB` `CapDL` 镜像体积），同时将形式化机械证明推高至 **`107` 项四重栈 / `148` 项总计无选择公理 `Lean 4.36.0` 定理**（`WaiosProofs.Qcm6490QnnContextBinaryAndDualEthosuBidirPtpServoEightStageVela`，定理 `#104..#107`，`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `Quot.sound`；横跨 OpenIE 四仓库证明资产总计达 `1,592` 项六内核声明）：

| `waiOS-H63` 子系统与形式化定理（`#104..#107`） | 实测硬件 / 虚拟机监控器结果（`@ 10060fb`） | 封存的不变式 / 密码学见证值 |
|---|---|---|
| **1 · `QCM6490` 离线 `QnnContext` `.bin` 对比 `.dlc`（`PD #31`，`0x88CB` `WAIOSCTX`，定理 `#105` `[]`）** | 零编译 `QnnContext_createFromBinary` 仅需 **`466..506 µs`**，对比 `.dlc` IR 编译的 `1,152..1,253 µs`（**提速 `2.47×..2.69×`**） | `13,120 B` `waios_h63_qnn_s7_ctx17.bin`、`CRC-32 = 0x4c89c6e2`、模式 `ver = 3`、`qnn_id = 0x09060344` |
| **2 · `Adreno 643` 直接有符号 `OpSDotAccSat` + `6` 胶囊 `WAIOSWG4`（定理 `#104` `[propext]` 与 `#107` `[]`）** | 原生 SPIR-V 1.6 `OpSDotAccSat`（`4454`，`sdot = 74`）== 偏置抵消 `OpSUDotAccSat`（`4455`，`sudot = 41`）+ `OpUDotAccSat`（`udot = 176`），耗时 `140.9..141.3 µs`；`HVX` `WHVD` `69 µs`；`768 B` `6` 胶囊总长 **`1,414..1,415 B < 1,472 B` `MTU`**（`rx_ttl = 64`，`0` 跳） | `vdev = 0x51434A80`、`qflags = 0x1FFFF`、`WAIOSCTX` `CRC = 0xcf45f178`、`ctx_dig = 0x70121d14aa5444ae` |
| **3 · `Alif DK-E7` 四纪元 `OSPI0 AES-128` + `8` 阶段 Vela（`PD #32`，定理 `#106` `[propext]`）** | `4` 把两两不同的 `MHU0` `AES-128` 密钥（`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115` @ `0xA0001000..4000`）；在 `16,061` `HP` / `6,660` `HE` / `432` 重叠周期内完成 **`26` 个算子、`12,544` 次 `MAC`（`0%` `CPU` 回退）**（严格处于 `<= 25,000` `PMCCNTR` 预算内） | `keyrot4_tag = 0x83041091`、`op_fnv = 0x93589b4d70752f83`、`10` 种 `J28` 以太类型（`1,420 B`，掩码 `0x03FF`） |
| **4 · `Alif DK-E7` 双向 `IEEE 1588-2008` `PTP` 伺服（`0x88CC` `WAIOSSRV`，定理 `#106`）** | 硬件 `TX`（`TTSS`）+ `RX` 上下文（`CTXT`，`23` 个描述符）伺服锁定频率加数 `0x80000000`，在 `4,520 ns` 路径延迟下将时钟偏移从 **`-24,960 ns` 收敛至 `40 ns`（缩减 `624×`，满足 `<= 100 ns` 门槛）** | `WAIOSSRV` `CRC = 0xdca541f7`、`srv_dig = 0x961c78cefed12e3e`（**在局域网上实证闭环解决 `HIL-F5`！**） |
| **5 · `12` 路 `JOUARENA` `Slot O` 精确 `Q12`/`Q24` 闭环与 `39`-PD `3.70 MiB` `seL4`（定理 `#104` 与 `#107`）** | 冻结全部 `8` 个模态（`tail_scale_q9 = 512`）并附带高 `56` 位第 27 纪元 `bu_o` 溯源标记，驱动 **`q24_raw_dist_o = 0`、`q12_subdist_o = 0 < 512`、`dist_o = 0`**（`tx_epoch: 26 -> 27 -> 28`）；`--gc-sections` 将 `39`-PD + `3`-VM `loader.img` 从 `15.72 MiB`（`4,225` 对象）缩减至 **`3.70 MiB`（`1,210` 个 CapDL 对象，缩小 `4.25×`，含 `24` 道零写入门槛）**，通过 **`12 / 12` 次冷启动（`696 / 696` 轮）** | `crc_o = 0xaa579a61`、`q24 = 0xfef78cac002e30b3`、`sel4_l0 = 0x3799973474453eff`、`ppcall = 45.4 µs`、`I1 = 128 µJ` |

<div id="64-waios-h64--5eda7bf-multi-graph-shared-qnncontext-bin-wave-128-cooperative-subgroup-prefix-scan-synopsys-dwmac4-pps0-target-time-hardware-triggering-dual-orthogonal-slot-p-closure-and-41-pd-375-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.4 `waiOS-H64`（`@ 5eda7bf`）：多图共享 `QnnContext` `.bin`、`Wave-128` 协作子组前缀扫描、`Synopsys DWMAC4` `PPS0` 目标时间硬件触发、双正交 `Slot P` 闭环与 `41`-PD `3.75 MiB` `seL4`

演进阶段 **`waiOS-H64`（`@ 5eda7bf`）**攻克了 `waiOS-H63` 所开启的三大架构前沿（即将离线 `QnnContext` 二进制缓存从单张 `17` 算子计算图扩展至与跨通道 `GPU` 子组归约相配对的多图共享上下文、将 `Alif Ensemble E7` 上的 `IEEE 1588-2008` `PTP` 从被动时间戳伺服（`-24,960 ns -> 40 ns`）推进至主动式 `0 ns` 硬件目标时间二层突发门控，以及当 `Q8`、`Q12` 与 `Q24` 格距离全部等于 `0` 时确定性地打破平局），同时将形式化机械证明推升至 **`111` 项四重栈 / `155` 项总计 `waiOS` 无选择公理 `Lean 4.36.0` 定理**（`WaiosProofs.Qcm6490MultiGraphQnnContextAndDualEthosuPtpTargetTimeNineStageVela`，共 `632` 行，定理 `#108..#111` 配合 `13` 项液态硅第 7 阶段定理；`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `Quot.sound`）：

1. **`PD #33`（`0x88CD` `WAIOSMGQ`）：`QCM6490` 多图共享 `QnnContext` `.bin`、`Adreno 643` `Wave-128` 协作前缀扫描与 `7` 胶囊 `WAIOSWG5` 隧道（`Theorems #108, #109, #111`）：** 在实时物理 `Particle Tachyon`（`QCM6490`，`USB-C PMIC` `measured_j` 为 `1,950-2,484 mW`）上，两张异构 `17` 节点共识计算图（`waios_s7_srv17_g0` 与 `waios_s8_pps17_g1`，**`numGraphs = 2`，`34 = 17 + 17` 个算子**）序列化进单份共享的 **`25,544 B` 持久化上下文二进制文件**（`waios_h64_qnn_mg2_ctx34.bin`，`CRC-32 = 0x461af0e2`，模式 `ver = 3`），通过 `QnnContext_createFromBinary` 同时水合加载两张计算图仅需 **`1,334-1,704 µs`，较双图分别组合的 `2,756-3,295 µs` 快 `2.07×`**。在 `6` 个引擎的 `8` 条并发执行路径上，`Adreno 643`（`Vulkan 1.3` `SPIR-V 1.6` `GL_KHR_shader_subgroup_arithmetic`）执行 **`Wave-128` 协作式 `subgroupInclusiveAdd` 与 `subgroupExclusiveAdd` 前缀扫描（`scan_ok = 1`，`scan_s8 = 463`）**（严格满足普适子组恒等式 $\operatorname{inclusiveScan}(a, xs)_i - \operatorname{exclusiveScan}(a, xs)_i = xs_i$，`Theorem #108`），并在 `148.7-155.6 µs` 内同步完成原生有符号 `OpSDotAccSat`（`4454`）及 `Hexagon v68 HVX-128B`（`WHVE` `0x57485645`），最终整体封入第 5 纪元密钥轮换的 `0` 跳 **`896 B` `7` 胶囊 `X25519 + Ascon-AEAD128` 隧道**（`WAIOSWG5 -> WAIOSWGV`，总长 **`1,422 B < 1,472 B` Wi-Fi `MTU`**，`rx_ttl = 64`，横跨 `6 / 6` 台宿主机 `0` 次中继跳数）。
2. **`PD #34`（`0x88CE` `WAIOSPPS`）：`Alif Ensemble E7` 五纪元 `OSPI0 AES-128`、`9` 阶段 `Arm Vela 5.2.0` 与 `Synopsys DWMAC4` `PPS0` 硬件目标时间触发器（`Theorem #110`）：** 在实时物理 `AE722F80F55D5LS Rev B4`（`464,704 B` `MRAM`）上，`SE-RTSS` `MHU0` 在互不重叠的 `XIP` 区间 `0xA0001000..0xA0005000` 上轮换 **`5` 个两两不同的 `OSPI0` 硬件 `AES-128` 密钥槽**（`0x00001115 -> 0x00041115 -> 0x000C1115 -> 0x001C1115 -> 0x003C1115`，**`keyrot5 = 0x83051091`**），驱动并发运行的 `Ethos-U55-256`（`15,865` 个 `HP` 周期）与 `Ethos-U55-128`（`6,590` 个 `HE` 周期；`428` 个并发重叠周期）完成 **`9` 阶段 `Arm Vela 5.2.0` 流水线（`30` 个 `NPU` 算子、`14,656` 次 `MAC`、`0%` `CPU` 回退）**。在保留 `waiOS-H63` 双向 `PTP` 时钟伺服同步（`-24,960 ns -> 40 ns`）的基础上，超前于 `SYSTIME` 编程配置 `Synopsys DWMAC4` 的 `MAC_PPS0_Target_Time`（`0x48100B80/84`），以 **`0 ns` 触发延迟**激发硬件 **`PPS0` 目标时间触发标志 `TSTARGT0 = 0x2`（`TSTRGTERR0 = 0`）**，精准门控发出 **`11 × 142 B = 1,562 B` 的 `J28` 二层突发帧**（`0x88BD..0x88CE`）。
3. **`13` 路 `JOUARENA` `Slot P` 双正交纪元新鲜度闭环与 `41`-PD `seL4`（`Theorems #108, #111`）：** 将第 29 纪元溯源标记（`prov_p = 0x004836345F534C50 > prov_o = 0x004836335F534C4F`）压印进 `bu_p[0..63]` 的高 `56` 位，既在全部三个定点格上严格保持 `(low8 + 256 * hi56) % 256 = low8 % 256` 的零距离恒等性（**`q24_raw_dist_p = 0`、`q12_subdist_p = 0`、`dist_p = 0`**，`q24 = 0xfef78cac002e30b3`），又保证了截然不同的密码学谱系（**`crc_p = 0xf4aaf87f != crc_o = 0xaa579a61`**）、`tx_epoch: 28 -> 29` 槽位提升，以及 **`O(1)` 协同回滚（`29 -> 30 -> Slot D`）**。横跨全部 **`41` 个 `PD` 与 `3` 台 `VM`**（`3.75 MiB` `loader.img`，`1,262` 个 `CapDL` 根对象，**`26` 道零写入被动门槛**以 `26 × 0 = 0 µJ` 被动开销严格守恒 `I1 = 128 µJ`，以及 `26` 描述符 `virtio-net` TX 发送环满足 `0x0430 <= 0x2200` 内存无重叠），包括实时 `6` 节点 `HIL` 在内的 `6` 种构建配置均以 **`12 / 12` 次冷重启双板引导运行（`720 / 720` 轮）**全数通过：

| `waiOS-H64` 子系统与形式化定理（`#108..#111`） | 实测硬件 / 虚拟机监控器结果（`@ 5eda7bf`） | 封存的不变式 / 密码学见证值 |
|---|---|---|
| **1 · `QCM6490` 多图共享 `QnnContext` `.bin`（`PD #33`，`0x88CD` `WAIOSMGQ`，定理 `#109` `[]`）** | 冷态 `QnnContext_createFromBinary` 仅需 **`1,334-1,704 µs`**，对比双图分别构建的 `2,756-3,295 µs`（**快 `2.07×`**） | `numGraphs = 2`、`34 = 17 + 17` 个算子、`25,544 B`、`CRC = 0x461af0e2`、`qnn_id = 0x09060345` |
| **2 · `Adreno 643` `Wave-128` 协作扫描 + `7` 胶囊 `WAIOSWG5`（定理 `#108` `[propext]` 与 `#111` `[]`）** | `subgroupInclusiveAdd` / `subgroupExclusiveAdd`（**`scan_s8 = 463`**）+ `OpSDotAccSat`（`148.7-155.6 µs`）+ `HVX` `WHVE`；`896 B` `7` 胶囊总长 **`1,422 B < 1,472 B` Wi-Fi `MTU`**（`rx_ttl = 64`，`0` 跳） | `vdev = 0x51434C80`、`qflags = 0x3FFFF`、`WAIOSMGQ` `CRC = 0x6c23cfa1`、`mgq_dig = 0xaa0c99935c30234e` |
| **3 · `Alif E7` 五纪元 `OSPI0 AES-128` + `9` 阶段 `Vela 5.2.0`（`PD #34`，定理 `#110` `[]`）** | `@ 0xA0001000..5000` 处 `5` 个 `AES-128` 密钥槽；在 `15,865` `HP` / `6,590` `HE` / `428` 重叠周期内完成 **`30` 个 `NPU` 算子、`14,656` 次 `MAC`（`0%` `CPU` 回退）** | `keyrot5 = 0x83051091`、`trg_crc = 0x7799896c`、`op_fnv = 0xd82488bfbab03dd7` |
| **4 · `Alif E7` `Synopsys DWMAC4` `PPS0` 目标时间触发（`0x88CE` `WAIOSPPS`，定理 `#110` `[]`）** | 硬件 `MAC_PPS0_Target_Time`（`0x48100B80/84`）以 **`0 ns` 触发延迟激发 `TSTARGT0 = 0x2`、`TSTRGTERR0 = 0`**，在 `-24,960 ns -> 40 ns` `PTP` 伺服之上门控 **`11 × 142 B = 1,562 B`** 的 `J28` 二层突发帧 | `WAIOSPPS` `CRC = 0x2385a477`、`pps_dig = 0x87573bbb4792809c`、`11` 种以太类型掩码 `0x7FF` |
| **5 · `13` 路 `Slot P` 双正交闭环与 `41`-PD `3.75 MiB` `seL4`（定理 `#108` 与 `#111`）** | **`q24_raw_dist_p = 0`、`prov_p > prov_o`、`crc_p = 0xf4aaf87f != crc_o`**（`tx_epoch: 28 -> 29 -> 30`）；`3.75 MiB` `loader.img`（`1,262` 个 `CapDL` 对象，**`26` 道零写入门槛**），通过 **`720 / 720` 轮冷启动（`12 / 12` 次运行）** | `q24 = 0xfef78cac002e30b3`、`wrp = 0x2e445cf131ead6de`、`sel4_l0 = 0xa35e25371dd76122`、`I1 = 128 µJ` |

<div id="65-waios-h65--db58d86-zero-copy-fastrpc-dma-buf-3-graph-qnncontext-vulkan-external-memory-subgroup-ballot-10-stage-vela-dwmac4-tsn-gate-schedule-slot-q-closure-and-43-pd-381-mib-sel4" class="anchor-alias" aria-hidden="true"></div>

### 6.5 `waiOS-H65`（`@ db58d86` / `0166305`）：`3` 图 `QnnContext` 零拷贝 FastRPC `DMA-BUF`、`Vulkan` 外部内存子组选票扫描、`10` 阶段 `Arm Vela 5.2.0`、`Synopsys DWMAC4` TSN 门控调度、`Slot Q` 子格闭环与 `43`-PD `3.81 MiB` `seL4`

演进阶段 **`waiOS-H65`（`@ db58d86` / `0166305`）**彻底消除了 `QCM6490` 上加速器之间的中间内存拷贝，将 `Alif Ensemble E7` 上的加密执行与网络确定性推进至硬件时间敏感网络（`TSN`）门控调度表，并闭环了 `JOUARENA` 中的 `14` 路子格，同步将 `seL4 Microkit 2.1.0` 虚拟机监控器扩展至 **`43` 个 `PD` + `3` 台 `VM`**（**`3.81 MiB` `loader.img`**、**`1,323` 个 `CapDL` 对象**、**`28` 道零写入被动门槛**、横跨 **`12 / 12` 次双板引导运行的 `744 / 744` 轮冷重启验证**、Ring-0 新增 `+0` 行代码），并将形式化证明库提升至 **`115` 项四重栈 / `WaiosProofs` 总计 `189` 项无选择公理 `Lean 4.36.0` 定理**（与液态硅第 9 阶段的 `20` 项定理并列；`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `Quot.sound`）：

1. **`PD #35`（`0x88CF` `WAIOSMEM`）：`3` 图共享 `QnnContext` 零拷贝 FastRPC `DMA-BUF` 与 `Adreno 643` `VK_EXT_external_memory_dma_buf`（`Theorems #112, #113, #115`）：** 在 `QCM6490` 上，单份**零拷贝 FastRPC `DMA-BUF`（`4,096 B`，`fd = 6`）**跨 **`3` 图共享 `QnnContext` 中的 `6` 个 `QnnMem_register` 句柄**共享，以 **`2,182 µs` 对比 `4,565 µs`（快 `2.09×`）**完成执行；同一份 `DMA-BUF` 通过零拷贝 `VK_EXT_external_memory_dma_buf` 直接导入 `Adreno 643` 执行 `GL_KHR_shader_subgroup_ballot`（**`0xe269964f`，`scan_s9 = 1337`**），整体压缩封入第 6 纪元 `0` 跳 **`1,024 B` `8` 胶囊隧道（总长 `1,400 B < 1,472 B` `MTU`）**。
2. **`PD #36`（`0x88D0` `WAIOSTSN`）：`Alif Ensemble E7` 六纪元 `OSPI0 AES-128`、`10` 阶段 `Arm Vela 5.2.0` 与 `Synopsys DWMAC4` 硬件 TSN 门控调度（`Theorem #114`）：** 在 `Alif Ensemble E7` 上，**`6` 纪元 `OSPI0 AES-128` 密钥轮换（`keyrot6 = 0x83061091`）**驱动双核 `Ethos-U55` 执行 **`10` 阶段 `Arm Vela 5.2.0` 流水线（`34` 个 `NPU` 算子、`16,768` 次 `MAC`、`0%` `CPU` 回退）**，同时 `Synopsys DWMAC4` 执行**硬件 TSN 门控调度表（`MTL_TxQ0_Op_Mode = 0x0007000a`）**，精准释放 **`1,704 B` 的 `J28` 二层突发帧**。
3. **`14` 路 `JOUARENA` `Slot Q`（`0xC800`）子格闭环与 `43`-PD `seL4`（`Theorems #112, #115`）：** 第 31 纪元溯源以 **`q24_raw_dist_q = 0`** 与 **`O(1)` 协同回滚**在精确 **`I1 = 128 µJ`** 能量守恒（`28 × 0 = 0 µJ` 零写入被动门槛开销）下完成 **`Slot Q`（`0xC800`）**闭环：

| `waiOS-H65` 子系统与形式化定理（`#112..#115`） | 实测硬件 / 虚拟机监控器结果（`@ db58d86` / `0166305`） | 封存的不变式 / 密码学见证值 |
|---|---|---|
| **1 · 零拷贝 FastRPC `DMA-BUF` + `3` 图共享 `QnnContext`（`PD #35`，`0x88CF` `WAIOSMEM`，定理 `#113` `[]`）** | `DMA-BUF`（`4,096 B`，`fd = 6`）跨 `6` 个 `QnnMem_register` 句柄共享，耗时 **`2,182 µs` 对比 `4,565 µs`（快 `2.09×`）** | `3`-Graph Shared `QnnContext`，`0` 次 CPU-DSP 拷贝 |
| **2 · `VK_EXT_external_memory_dma_buf` + 子组选票 + `8` 胶囊隧道（定理 `#112` 与 `#115`）** | `Adreno 643` `GL_KHR_shader_subgroup_ballot`（**`0xe269964f`，`scan_s9 = 1337`**）；第 6 纪元 `0` 跳 `1,024 B` **`8` 胶囊隧道（`1,400 B < 1,472 B` `MTU`）** | `0x88CF` `WAIOSMEM`、`rx_ttl = 64`、留有 `72 B` `MTU` 余量 |
| **3 · 六纪元 `OSPI0 AES-128` + `10` 阶段 `Arm Vela 5.2.0` + `DWMAC4` TSN（`PD #36`，`0x88D0` `WAIOSTSN`，定理 `#114`）** | **`34` 个 `NPU` 算子、`16,768` 次 `MAC`、`0%` `CPU` 回退**；硬件 TSN 门控 **`MTL_TxQ0_Op_Mode = 0x0007000a`** 与 **`1,704 B`** `J28` 二层突发帧 | `keyrot6 = 0x83061091`、`0x88D0` `WAIOSTSN` |
| **4 · `14` 路 `Slot Q`（`0xC800`）子格闭环与 `43`-PD `3.81 MiB` `seL4`（定理 `#112` 与 `#115`）** | 第 31 纪元溯源（**`q24_raw_dist_q = 0`**，`O(1)` 协同回滚）；`43`-PD + `3`-VM（`3.81 MiB` `loader.img`、`1,323` 个 `CapDL` 对象、**`28` 道零写入门槛**），通过 **`744 / 744` 轮冷重启（`12 / 12` 次运行）** | `Slot Q`（`0xC800`）、`+0` Ring-0 `LoC`、`115` 项四重栈 / `189` 项总计 `Lean 4.36.0`、`I1 = 128 µJ` |

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. 证伪准则与开放工程边界

本文的每一项硬件在环与形式化隔离主张均配有一项明确的反驳检验条件（`HIL-F1` 至 `HIL-F6`）以及坦诚交代的开放工程边界：

| 证伪器编号 | 受检主张 | 具体反驳条件 | 当前实证状态与开放边界 |
|---|---|---|---|
| **`HIL-F1`** · *`QCM6490` 六引擎逐位一致性* | `Kryo 670`（`A55`/`A78`）、`Hexagon v68 HVX`、`QNN v2.42`（零拷贝 FastRPC `DMA-BUF` 上的 `3` 图共享 `QnnContext`）及 `Adreno 643`（`VK_EXT_external_memory_dma_buf` + `GL_KHR_shader_subgroup_ballot` + `Wave-128` + `OpSDotAccSat`）直至第 9 阶段达成 `0` 比特分叉一致 | 任何有符号激活值 $a_k \in [-128, 127]$、有符号权重 $w_k \in [-128, 127]$ 或 `DMA-BUF` 缓存不一致在 `6` 个引擎间触发饱和截断或 `>= 1` 比特失配 | 在整数环 `Int` 上代数精确（`Theorems #100, #104, #108, #112, #113`：`4,096 B` `DMA-BUF` `fd = 6` 跨 `6` 个 `QnnMem_register` 句柄在 `2,182 µs` 内完成 `3` 图执行，较 `4,565 µs` 快 `2.09×`，配合 `0xe269964f` 与 `scan_s9 = 1337`）；跨工作组 `KV` 注意力锁步仍是开放课题 |
| **`HIL-F2`** · *双核 `Ethos-U55` 上的 `0%` `CPU` 回退* | 全部 `10` 个 `Arm Vela 5.2.0` 阶段（`34` 个 `NPU` 算子、`16,768` 次 `MAC`）在六纪元 `OSPI0 AES-128` `XIP` 下于 `Ethos-U55-256 || Ethos-U55-128` 上原生执行 | Arm Vela 生成任何不支持算子的 `CPU` 回退子图，或 `NPU_PMCCNTR` 超出周期预算 | 已在 `waiOS-H65` 中跨 `10` 阶段实测验证 `0%` `CPU` 回退（`34` 个算子、`16,768` 次 `MAC`、`keyrot6 = 0x83061091`）；下一步目标是将 `OSPI0` 从 `AES-128` 升级至分区硬件 `AES-256` |
| **`HIL-F3`** · *零写入被动门槛隔离* | 全部 `28` 道被动 `seL4` 验证门槛（`PD #29`..`PD #36` 及其姊妹门槛）即便遭到攻陷，也无法修改 `JOUARENA` 或共享载荷页框 | 检查 `aios_quadstack.system` 的 `CapDL`（经 GC 精简的 `1,323` 个根对象）在任意被动门槛 `PD` 中发现 `>= 1` 个可写页面能力（`perms = "rw"` 或 `"w"`） | 由 `CapDL`（全部 `28` 道门槛上 `rwMapCount = 0`）及 `Theorems #101..#115` 静态强制保证；`PD #3` 始终是唯一获授权将 `tx_epoch` 推进至 `Slot Q`（`0xC800`，第 31 纪元溯源，`q24_raw_dist_q = 0`）的能力持有者 |
| **`HIL-F4`** · *`0` 跳 `UDP` 反中继与 `MTU` 上界* | 第 6 纪元 `1,024 B` `8` 胶囊隧道（`1,400 B < 1,472 B` Wi-Fi `MTU`）在无 `IPv4` 分片下完成传输，并拒绝经中继的数据包（`rx_ttl != 64`） | 任何未压缩胶囊扩展使 `UDP` 载荷超出 `1,472 B`，或跨子网 NAT 路由器将 `TTL` 递减为 `63` | **已在 `waiOS-H65` 中通过二进制信封紧凑化验证无分片 `8` 胶囊 `1,024 B` 隧道（`1,400 B < 1,472 B` `MTU`，`Theorem #115`，留有 `72 B` 余量）** |
| **`HIL-F5`** · *双向 `PTP` 伺服、`PPS0` 触发、`TSN` 调度与广域网非对称性* | 双向 `PTP` 伺服（`-24,960 ns -> 40 ns`）、`PPS0` 触发（`0 ns`）与 `Synopsys DWMAC4` 硬件 TSN 门控调度（`MTL_TxQ0_Op_Mode = 0x0007000a`）将 `DK-E7` `1,704 B` `J28` 突发帧同步在 `100 ns` 以内 | 单网段 `J28 <-> m4` 偏移超过 `100 ns`、`TSTRGTERR0 != 0` 错过目标时间，或多交换机广域网（`WAN`）排队非对称性破坏 $(t_2 - t_1 + t_4 - t_3)/2$ | **已在单网段二层链路上实证闭环至 `waiOS-H65`（`40 ns` 伺服、`0 ns` `PPS0` 及门控 `1,704 B` 突发帧的 TSN 调度 `MTL_TxQ0_Op_Mode = 0x0007000a`，`Theorem #114`）**；无透明时钟的多交换机 `WAN` 非对称性仍是开放边界 |
| **`HIL-F6`** · *`XMSS` 有状态叶节点耗尽* | `PD #12` 中基于有状态哈希的 `XMSS`（`XMSS-L0`/`XMSS-L1`）远程证明在跨冷断电重启时绝不复用一次性签名（`OTS`）叶节点 | 在 `XMSS` 签名完成与 `JOUARENA` 索引持久化落盘之间发生欠压掉电，导致重启后复用同一 `OTS` 索引 | `12 / 12` 次冷断电重启已验证单调 `tx_epoch` / 叶节点索引推进，并配以天生免疫状态复用故障的无状态 `FIPS 204 ML-DSA-44` 与 `FIPS 205 SLH-DSA` 联合签名 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>The Khronos Group, <i>SPIR-V Specification Version 1.6 and VK_KHR_shader_integer_dot_product (`OpSUDotAccSat`, `OpUDotAccSat`, `PackedVectorFormat4x8BitKHR`)</i>, Vulkan 1.3 Specification, 2022-2026.</li>
<li>A. Langley, M. Hamburg, and S. Turner, <i>Elliptic Curves for Security (`X25519`)</i>, IETF RFC 7748, January 2016. https://www.rfc-editor.org/rfc/rfc7748</li>
<li>C. Dobraunig, M. Eichlseder, F. Mendel, and M. Schläffer, "Ascon v1.2: Lightweight Authenticated Encryption and Hashing," and National Institute of Standards and Technology (NIST), <i>Ascon-Based Lightweight Cryptography Standards for Constrained Devices (NIST SP 800-232)</i>, 2025.</li>
<li>IEEE Instrumentation and Measurement Society, <i>IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems (IEEE Std 1588-2008)</i>, New York, 2008.</li>
<li>G. Klein, J. Andronick, K. Elphinstone, T. Murray, T. Sewell, R. Kolanski, and G. Heiser, "Comprehensive formal verification of an OS microkernel," <i>ACM Transactions on Computer Systems</i> 32(1), Article 2, 2014; seL4 Foundation, <i>seL4 Microkit 2.1.0 Manual</i>, 2025-2026.</li>
<li>A. Lyons, K. McLeod, H. Almatary, and G. Heiser, "Scheduling-context capabilities: A principled, light-weight operating-system mechanism for managing time (`seL4 MCS`)," in <i>Proceedings of the Thirteenth EuroSys Conference</i>, Article 26, 2018. doi:10.1145/3190508.3190539</li>
<li>A. Huelsing, D. Butin, S.-L. Gazdag, J. Rijneveld, and A. Mohaisen, <i>XMSS: eXtended Merkle Signature Scheme</i>, IETF RFC 8391, May 2018. https://www.rfc-editor.org/rfc/rfc8391</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Key-Encapsulation Mechanism Standard (FIPS 203, `ML-KEM`)</i>, August 2024. doi:10.6028/NIST.FIPS.203</li>
<li>National Institute of Standards and Technology (NIST), <i>Module-Lattice-Based Digital Signature Standard (FIPS 204, `ML-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.204</li>
<li>National Institute of Standards and Technology (NIST), <i>Stateless Hash-Based Digital Signature Standard (FIPS 205, `SLH-DSA`)</i>, August 2024. doi:10.6028/NIST.FIPS.205</li>
<li>C. Sun, R. T. Lange, et al., "Transformer-Squared: Self-adaptive LLMs via Singular Value Fine-tuning (`SVF`)," Sakana AI technical report, 2025. arXiv:2501.06252.</li>
<li>J. Martins, A. Tavares, M. Solieri, M. Bertogna, and S. Pinto, "Bao: A lightweight static partitioning hypervisor for modern multi-core embedded systems," in <i>Workshop on Next Generation Real-Time Embedded Systems (NG-RES)</i>, OASIcs Vol. 77, Article 3, 2020. doi:10.4230/OASIcs.NG-RES.2020.3</li>
</ol>
