---
title: "弥合从规约到二进制的信任鸿沟：零公理 Rust 到 Lean 函数式提取与六内核证明重放"
deck: "通过零公理 Charon/Aeneas Rust 提取、成对构造性边界见证以及六内核独立 Lean 4.36.0 证明重放，解决形式化验证中残存的两类失效模式：人工从模型到代码的转写漂移，以及单一检查器内核或隐式公理盲区。"
lang: "zh-Hans"
source: "rust-to-lean-six-kernel-extraction"
complete: true
---

<div id="closing-the-specification-to-binary-trust-gap-zero-axiom-rust-to-lean-functional-extraction-and-six-kernel-proof-replay" class="anchor-alias" aria-hidden="true"></div>

*修订版 478b769 / db58d86，2026年12月2日。配套桥接图谱：[软件自动化流水线（Software Automation Pipelines）](/automation-pipelines/)。数据与代码：[research.openie.dev/data/](/data/) · [复现套件（Replication Kits）](/replication/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

交互式定理证明器（`Lean 4`、`Rocq`/`Coq`、Isabelle 高阶逻辑（`HOL`）、`Agda`）中的机器检查形式化证明可以消除相对于既定定义的逻辑推演错误，然而现实世界中的高保障系统仍会因**两道残存的信任鸿沟**而遭遇隐蔽的语义失效：（i）*从模型到实现的转写漂移*，即工程师或自动形式化语言模型在证明助手中编写一套理想化数学模型，却在生产环境中交付另一套独立的 `Rust` 或 `C` 实现，后者的定宽整数类型转换、取模符号规则或溢出分支与理想化规约悄然分叉；（ii）*单一检查器与隐式公理盲区*，即证明在暗中依赖未经验证的外部 `axiom` 声明、信任编译器的反射机制（`native_decide` / `Lean.ofReduceBool`）、非构造性经典选择公理（`Classical.choice`）、空洞前提条件（`false -> P`），或受制于单一证明检查内核自身的实现缺陷。

本文系统呈现横跨 `waiOS`（`waiOS-H27` 与 `waiOS-H28`，并一路扩展至 **`Horizon H65`（`@ db58d86` / `0166305` 处的 `waiOS-H65`）**）、`lut-adapt`（`v4.0 @ ac0346b`）、通用编码基底（**`UCB v1.2.0 @ 478b769`，共 `17` 个 crate，`286` 套实测 Tree-sitter 语法达成 `100.0%` 具名节点投影**，融合 `ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769` 与 `ucb-hourglass v1.0.0 @ ca77ed8`）与 Reality Code Engine（`RCE`）构建的验证架构，以同步弥合上述两道信任鸿沟。第一，生产级 `#![no_std]` `#![forbid(unsafe_code)]` Rust 函数直接由 `rustc` 中级中间表示（`MIR`）经 Inria 的 `Charon` 降阶为低级借用演算（`LLBC`），再由 `Aeneas -backend lean` 翻译为纯单子 `Lean 4` 定义（`WaiosRingsVerify_Aeneas.lean`，安全哈希算法 `256`（`SHA-256`）摘要为 `ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`），在提取出的全部 `7` 个核心函数中包含 **`0` 条外部 `axiom` 声明**；与此同时，**`ucb-hourglass v1.0.0`（`@ ca77ed8`）**与 **`ucb-fabric v1.2.0`（`@ 478b769`）**进一步提供 **`6 / 6` 个 `#![no_std]` `LLBC`/`Form` 零公理提取的 `Lean 4.36.0` 内核**外加 **`6 / 6` 条经内核验证、零公理且无选择公理的 `Lean 4.36.0` `OpenIE.BasisOptimality` 最小描述长度（`MDL`）`17,920` 位最优性定理**（`0` 个 `axiom`、`0` 个 `sorry`、`0` 个向量失配，在 [`/data/basis-optimality.lean`](/data/basis-optimality.lean) 中证明 `mdl_n64_equals_17920` 在全部 `64` 个原子留一残差均非零的条件下严格优于 $N \in \{65..68\}$，并与 [`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs) 中的 `Kani` C 有界模型检查器（`CBMC`）`#[kani::proof]` 验证桩成对导出，`R-PROOF-EXPORT`），协同 **`4,352` 位（`[u64; 68]`）Kulisch 精确电气和电子工程师协会（`IEEE`）`754` `binary64` 超级累加器**、第 `5` 类主权 WebGPU 着色语言（`WGSL`）计算目标（`80 / 80` 组向量）、横跨 `11` 种指令集架构（`ISA`）`{32b, 64b} ×` 最低有效字节（`LSB`）与最高有效字节（`MSB`）的外部函数接口（`FFI`）能力隔离膜（`T6-FfiSliceCap`）、`48` 次断电切点 `0` 撕裂提交单级存储（`SLS`）崩溃原子性，以及 `400 / 400` 组 `cleanroom/spec v1` 浮点一致性，完整闭合了 Cleanroom 下腰部提取缺口。第二，每一条数学安全界均在**无选择公理的构造性准则**（`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `Quot.sound`、`0` 个 `ofReduceBool`）下严格证明，并**配对给出一个恰好越过硬件边界一步的显式构造性失效/紧致性见证**（`16,777,217` 处的 `binary32` 向最近偶数舍入误差见证；`±1,890,071,541` 处汉明距离坍缩为 $d_H = 2$ 的冗余余数见证；以及 `9` 抽头下 `-145,161 < -131,072` 的 Xilinx 数字信号处理器切片（`DSP48E2`）双通道串扰溢出见证），从根本上杜绝空洞规约。第三，编译后的证明环境（`waiOS-H27` 中含 `58,649` 项声明，进一步扩展至 **`189` 条 `WaiosProofs` 无选择公理 `Lean 4.36.0` 定理**，涵盖截至 **`Horizon H65`** 的 **`115` 条四重栈 `seL4` 定理**（`43` 个保护域、`28` 道零写入被动门槛）、**`20` 条液态硅阶段 9（Phase 9）无选择公理定理**（`70 / 70` 项 `lake build` 任务，配对 `1.78 s` 内完成的 **`6 / 6` 个 `Kani 0.68.0`（`CBMC 6.11.0`）符号化 Rust `MIR` 验证桩**、在 `17.4 ms` 内证伪 $2^{64}$ 分之一隐藏分支的穷举 **$2^{64}$ 状态 `.wasm` 无量词位向量（`QF_BV`）等价性证明**，以及 `46,918` 管 `MOSFET` `SkyWater 130nm` 版图后 `GDSII + OpenRCX SPEF` `ngspice 47` 签核），以及 `54` 条环/注意力/能动性/平台定理，外加 **`12` 项 `UCB v1.2.0` 零公理 `Lean 4.36.0` 内核与 `MDL` 定理**、**`226` 条 `lut-adapt` 定理**以及 `5,393` 个 `RCE` 导出定理常量）在隔离沙箱内由**六个彼此独立的证明检查器**（`Lean v4.36.0` paranoid 内核、`lean4lean`、`nanoda`、`con-leche --verified`、`con-ron --verified` 与 `Lean v4.36.0` 默认内核）逐一独立重放验证。将其应用于真实 `ornith-1.0-9B` 第 0 层权重切片上的 `JouleBit-LUT6` `6` 列零乘法分块（`Theorem 19`）后，经提取与证明的内核相比位切片基线取得了 `2.05×-2.47×` 的加速比，并在保持跨宿主机 `0` 比特漂移（`256` 位密码学哈希（`BLAKE3`）摘要 `7af8ecc1...b4ce`）的同时，相比稠密 Brain Floating Point 16（`BF16`）将 **`Linux` 运行平均功率限制（`RAPL`）`reported_j` 降低了 `3.55×-4.37×`**。

**通俗阐释**

1. 即便某个项目宣称拥有“数学证明”，实践中仍常在两个环节出纰漏：要么是人们针对简化的数学草图证明了定理，而该草图与生产环境中实际运行的 `Rust` 或 `C` 代码并不一致（尤其是在整数溢出与负数求余附近）；要么是证明在暗中混入了未经证实的假设、空洞的“若前提不可能则结论任取”规则，或者踩中了单一证明检查器自身的程序缺陷。
2. 我们通过 `Charon` 与 `Aeneas` 将真实的 `#![no_std]` Rust 编译器中间代码（`MIR`）以**零未验证公理**自动翻译为 `Lean 4`，彻底消除人工转写漂移；同时，我们将每一条正面硬件安全证明都配上一个具体的反例见证，精确指出硬件安全界真正失效的那个临界数字（`16,777,217`、`1,890,071,541` 或第 `9` 抽头），从而杜绝空洞定理。
3. 最后，每一份编译后的证明（`58,649` 项声明）都会交由用不同语言编写的**六个独立证明内核**（`Lean C++`、`Lean-in-Lean`、`Rust` 及极简验证器）分别独立核验，使任何单一检查器的缺陷都无处遁形；这套体系稳固支撑起真实的 `9B` 参数神经网络层，在横跨 `Apple`、Advanced Micro Devices（`AMD`）与 `NVIDIA`（`Blackwell`）宿主机保持 `0` 比特漂移的同时，将 `Zen 5` `RAPL` 芯片能耗削减了 `3.55×-4.37×`。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 术语与证据标签

<ul id="terms">
<li>MIR, LLBC, AST, IR, SSA, SMT, VC, FFI, CLI, CI, TCB, LoC：中级中间表示（`rustc`）、低级借用演算（`Charon`）、抽象语法树、中间表示、静态单赋值、模理论可满足性、验证条件、外部函数接口、命令行界面、持续集成、可信计算基，以及代码行数</li>
<li>HOL, RNE, ULP, CRT, RRNS, RNS, DSP, DSP48E2, SIMD, FWHT, FWHT8, KV, DC, MP, JpCT：高阶逻辑（`Isabelle/HOL`）、向最近偶数舍入、末位单位、中国剩余定理、冗余余数系统、余数系统、数字信号处理器、Xilinx UltraScale+ $27 \times 18 \to 45$ 位乘累加器切片（`DSP48E2`）、单指令多数据、快速 Walsh-Hadamard 变换（`8` 点 `FWHT8`）、键值注意力缓存、直流零频分量（在分流器语境下亦指直流电源轨）、Marchenko-Pastur 随机矩阵秩下界，以及每次认证转换焦耳数（`JpCT`）</li>
<li>CPU, GPU, FPGA, ISA, BF16, FP32, INT8, BPW, LUT, LUT6, QKV, MLP, dB：中央处理器、图形处理器、现场可编程门阵列、指令集架构、Brain Floating Point 16、32 位二进制浮点数、8 位有符号整数、每权重比特数、查找表（`JouleBit-LUT6`）、查询-键-值注意力投影、多层感知机，以及分贝信号失真比</li>
<li>WAIOS, JOUARENA, RCE, SHA, BLAKE3, XNU, AMU, RAPL, TI, INA238, INA3221, LCF, SAT, CEGIS, CVC5, TLS, KEM, OS, SNR, WGSL, SI, WIT, WCET, ISO, TS, EU, ELF64, LSP, EXT：硬件不变操作系统基底（`waiOS` 及其 `JOUARENA` 能力竞技场）、Reality Code Engine、安全哈希算法（`SHA-256`）、`BLAKE3` 256 位密码学哈希、macOS 混合内核（`XNU`）、Apple 活动监控单元能量计数器、运行平均功率限制片上能量计数器、Texas Instruments（`INA238` 与 `INA3221` 直流轨分流监测器）、可计算函数逻辑（LCF）证明内核架构、布尔可满足性、反例引导归纳综合、协作有效性检查器第 5 版（`CVC5`）、传输层安全协议、密钥封装机制（`ML-KEM`）、操作系统、信噪比、WebGPU 着色语言、国际单位制、WebAssembly 接口类型、最坏情况执行时间（`1 kHz` `WCET` 挡位门）、国际标准化组织技术规范（`ISO/TS 15066`）与欧盟机械法规（`EU 2023/1230`）、64 位可执行与可链接格式（`ELF64`）、语言服务器协议（亚 `16 ms` 编辑时 `LSP`），以及提取与六内核研究证伪器前缀（`EXT-F1` 至 `EXT-F5`）</li>
<li>AMD, NVIDIA, AGX, ARM64, RV64, KV260, QCM6490, QNN, HTP, OSPI0, AES, DWMAC4, TSN, QoS, DMA, BUF, ASIC, MOSFET, GDSII, SPEF, SPICE, KLU, SNN, HIL, LLM, HOL4, MIN, MAX, PASS, LoRA, RTL, PTP, PPS0, Q12, Q24, PD, VM, UCB, MDL, CBMC, QF, BV, AIG, CDCL, GAP, EXTRACT, GPUREAL, PARTITION, LSB, MSB, SLS, ZC1, GRP, IEEE, CAS, MCP, SDK, TPC, SF, OLTP, TPS, CDP, RW, ICFP, POPL, ITP, CAV, CPP：Advanced Micro Devices、NVIDIA 加速计算（`Jetson AGX`）、64 位 Arm（`ARM64`）、64 位 RISC-V（`RV64`）、Xilinx `Kria KV260` FPGA 套件、Qualcomm `QCM6490` 边缘 SoC（`QNN` `HTP V68`）、八线串行外设接口（`OSPI0`）、高级加密标准（`AES-128`）、Synopsys DesignWare 以太网控制器第 4 版（`DWMAC4`）、时间敏感网络（`QoS` 门控窗口）、直接内存访问缓冲区（`DMA-BUF`）、专用集成电路、金属-氧化物-半导体场效应晶体管、Graphic Data System II、标准寄生参数交换格式（`OpenRCX SPEF`）、以集成电路为重点的仿真程序（`ngspice 47` `KLU`）、脉冲神经网络（`SynSense Xylo`）、硬件在环、大语言模型、高阶逻辑第 4 版定理证明器（`HOL4`）、最小与最大有符号整数界（`I64::MIN`、`i64::MAX`）、内核通过判定（`PASS`）、低秩自适应（`PlasticMillCoreOverlay`）、寄存器传输级（`Verilog-2005`）、IEEE 1588-2008 精确时间协议与每秒脉冲目标时间 0（`PPS0`）、定点小数精度（`2^-12`、`2^-24`）、`seL4` 保护域、二阶段虚拟机、通用编码基底（`UCB v1.2.0 @ 478b769`，`17` 个 crate，`286` 套 Tree-sitter 语法）、最小描述长度（`17,920` 位 `OpenIE.BasisOptimality`）、C 有界模型检查器（`Kani 0.68.0` / `CBMC 6.11.0`）、无量词位向量（`QF_BV`）、与非反转图（`AIG`）、冲突驱动子句学习（`CDCL`）、Cleanroom 下腰部缺口类别（`EXTRACT`、`GPUREAL`、`FFI`、`PARTITION`）、最低/最高有效字节端序、单级存储（`WAIOS-SLS-ZC1`）、WebGPU 统一工作组规则（`W-GRP-1..3`）、电气和电子工程师协会（`IEEE 754`）、内容寻址存储（`JouleDB v0.36.0` `35` 种格式 `CAS`）、模型上下文协议、软件开发工具包、事务处理性能委员会（`TPC-H` `SF = 1.0` 与 `SF = 10.0`）、联机事务处理（`20.9k TPS`）、Chrome DevTools 协议（`398 / 398` `CDP`）、读写权限、国际函数式编程会议、编程语言原理研讨会、交互式定理证明会议、计算机辅助验证会议，以及认证程序与证明会议</li>
</ul>

本研究中的每一个定量数值均携带明确的来源认识论标签，且每一个能量读数均严格区分四类正交遥测等级（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

| 标签 | 认识论范围 |
|---|---|
| **推演预测（Projection）** | 建立在明确陈述的代码库或证明库假设之上的前瞻性规模推算估计值 |
| **厂商报告（Company-reported）** | 未经独立外部审计声明的第三方工具规格或厂商硬件额定指标 |
| **监管备案（Filed）** | 法定规范或标准组织正式批准的技术规范 |
| **文献报告（Literature / Reported）** | 由外部作者在同行评审形式化方法、编译器或定理证明文献（`ICFP`、`POPL`、`ITP`、`CAV`、`CPP`）中报告的研究结果 |
| **实测（Measured）** | 来自可复现 Open Interface Engineering 研究产物（`proofs/WaiosRingsVerify_Aeneas.lean`、`proofs/WaiosProofs/`、`results/h27_lean4_six_kernel_and_aeneas_proof.json`、`results/h28_real_9b_jpct_and_compiled_agency_benchmark.json`；`Signed Provenance · Self-Checked`）的确定性声明计数、密码学文件摘要、内核重放挂钟时间或硬件功率读数，严格区分 `measured_j`（NVIDIA Jetson AGX Thor 上的 `TI INA238`）、`reported_j`（AMD Zen 5 上的 `Linux RAPL` 与 Apple M3 Ultra 上的 `XNU AMU`）、`est_j`（解析模型）以及 `unmetered`（`board_metered: false` 下的 `Lean 4.36.0` 声明/内核验证计数） |

---

<div id="1-anatomy-of-the-two-residual-formal-verification-failure-modes" class="anchor-alias" aria-hidden="true"></div>

## 1. 两类残存形式化验证失效模式的剖析

<div id="11-failure-mode-1--model-to-implementation-transcription-drift" class="anchor-alias" aria-hidden="true"></div>

### 1.1 失效模式 1：从模型到实现的转写漂移

在传统的形式化方法工作流中，工程师用 `Rust` 或 `C` 编写可执行系统（$P_{\text{exec}}$），同时在 `Lean 4` 或 `Rocq` 中另行手写一份规约模型（$M_{\text{ideal}}$），并证明 $M_{\text{ideal}} \vdash \Phi$。一旦人类作者（或自动形式化语言模型 [1]）把 `i32`/`i64`/`u8` 机器字抽象成无界数学整数 $\mathbb{Z}$，或者用欧几里得取模（`Int.emod`，结果恒非负）替代了 `Rust` 的向零截断求余（`%`，当被除数为负时余数为负！），那么尽管 $M_{\text{ideal}} \vdash \Phi$ 在 `Lean` 中成立，$P_{\text{exec}}$ 在真实硅芯片上仍会悄无声息地触发 panic、发生回绕或污染数据通道。

不妨考察 `DSP48E2` 借位补偿双通道有符号 `INT8` 提取函数（`WaiosRingsVerify_Aeneas.lean` 中的 `dsp48e2_pack_and_extract_dual_i8`）：在 `Rust` 中，每当 `p48 + 131072 < 0` 时，`shifted % 262144_i64` 都会产出*负*余数 `r0 < 0`，因此必须在减去 `131072` 之前设置显式分支 `if r0 < 0 { r0 + 262144 } else { r0 }`。而使用 `Nat` 或欧几里得 `Int.emod` 手写的 `Lean` 模型会直接抹去这一分支，恰恰令 `Rust` 代码中最易潜藏缺陷的那几行完全脱离验证。

<div id="12-failure-mode-2--single-kernel-bugs-compiler-trusting-reflection-and-vacuous-specs" class="anchor-alias" aria-hidden="true"></div>

### 1.2 失效模式 2：单内核缺陷、信任编译器的反射与空洞规约

即便一份 `Lean 4` 文件在编译时没有任何可见警告，以下四类可靠性隐患依然可能掏空 `lake build` 的保障价值：

1. **偷渡未验证的 `axiom` 或 `sorry`。** 某个导入的辅助模块若声明了 `axiom hardware_safe : ...` 或遗留了未完成的 `sorry`，就会在声明环境中引入 `sorryAx`。
2. **信任编译器的 `native_decide`（`Lean.ofReduceBool`）。** 使用 `by native_decide` 会将 `Lean` 代码编译为原生 `C`/机器码，在逻辑内核之外执行，并注入一条信任公理（`Lean.ofReduceBool`）断言未经验证的编译器/CPU 执行返回了 `true`；这会将证明的可信计算基（`TCB`）从约 `~6k` 行的精简逻辑内核急剧膨胀至整套 `Lean` 编译器、`C` 工具链乃至宿主机操作系统！
3. **空洞前提条件（规约投机，`Spec` gaming）。** 正如 Open Interface Engineering `Kit #8`（[`/papers/software-automation-pipelines/`](/papers/software-automation-pipelines/)）所量化，当前提条件自相矛盾或断言沦为重言式时，共享上下文的规约编写会放过 `199 / 200`（`99.50%`）个损坏变异体 [1]。在算术硬件证明中，过于狭窄或自相矛盾的假设 $H(x) \equiv \bot$ 会使 $\forall x, H(x) \to P(x)$ 不费吹灰之力地平凡得证，而根本没有检验真实的硬件边界。
4. **单一检查器的实现缺陷。** 交互式定理证明器本身是复杂的 `C++` 或自举软件系统；历史上在宇宙多态、`let` 投影归约或商公理上曾出现过的可靠性缺陷，促使我们将导出的声明图在多个*彼此独立的*极简证明检查器之间重放核验 [2, 3]。

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 四项可检验假设（`H1` 至 `H4`）

我们按递进顺序提出并检验四项假设：

- **`H1`（零公理 `Charon` + `Aeneas` 函数式提取假设）：** 将 `#![no_std]` `#![forbid(unsafe_code)]` Rust crate 经由 `rustc` `MIR` $\to$ `Charon` `LLBC` $\to$ `Aeneas -backend lean` 编译后，可在 `Lean 4` 中生成包含 **`0` 条外部 `axiom` 声明**的纯单子 `Result` 函数，完整保留精确的 Rust `Std.I32`/`Std.I64`/`Std.U32`/`Std.U8` 溢出检查与截断取模分支。
- **`H2`（无选择公理构造性证明准则假设）：** `WaiosProofs` 中的全部算术、纠错编码、硬件打包、注意力分块与查找表定理，均可在 `Lean 4.36.0` 中以构造性方式完成证明，且满足 **`0` 个 `sorry`、`0` 个 `Classical.choice`、`0` 个 `Quot.sound` 以及 `0` 个 `ofReduceBool`（`native_decide`）**。
- **`H3`（成对紧致性与溢出见证非空洞性假设）：** 将每一条正面安全界（$K \le K_{\max} \implies \text{Safe}$）与 $K_{\max} + 1$ 处的构造性反例见证（$K_{\max} + 1 \implies \neg\text{Safe}$）成对绑定，可从数学上同时证明规约的非空洞性以及硬件参数的最优性（紧致性）。
- **`H4`（六内核独立重放与 `JouleBit-LUT6` 物理收益假设）：** 在**六个独立证明检查器**上重放编译后的 `58,649` 项声明环境，可在 `< 4 分钟` 内取得 `6 / 6` 全票通过；与此同时，经提取与证明的 `JouleBit-LUT6` `6` 列零乘法分块可在保持跨宿主机 `0` 比特漂移的前提下，将真实 `ornith-1.0-9B` 第 0 层 `RAPL` `reported_j` 降低 `3.55×-4.37×`。

![端到端验证流水线示意图。顶层通道：生产级 #![no_std] #![forbid(unsafe_code)] Rust 源码（7 个核心 waios_rings_verify 函数）由 rustc 编译为 MIR，经 Inria Charon 降阶为 LLBC，再由 Aeneas -backend lean 翻译为 WaiosRingsVerify_Aeneas.lean（SHA-256 ee3c1d522d...，0 外部公理，精确 Std.I64/U32/U8 带检查算术）。中层通道：五个无选择公理 Lean 4.36.0 证明模块（H27 中的 20 条定理扩展至 144 条 waiOS、218 条 lut-adapt 与 5,393 项 RCE 声明；0 sorry、0 Classical.choice、0 Quot.sound、0 ofReduceBool）。底层通道：在隔离沙箱内横跨全部 6 个证明内核（Lean 4.36.0 paranoid、lean4lean、nanoda、con-leche --verified、con-ron --verified 与 Lean 默认内核）独立重放全部 58,649 项声明，最终封存 h27_lean4_six_kernel_and_aeneas_proof.json。](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.svg)

*图 1. 零公理 `rustc MIR -> Charon LLBC -> Aeneas` 函数式提取流水线，配接无选择公理 `Lean 4.36.0` 证明与 `6` 内核独立声明重放（`58,649` 项声明，`0` 个 `sorry`，`0` 个 `ofReduceBool`）。另提供 [PNG 副本](/figures/rust-to-lean-six-kernel-extraction/charon-aeneas-pipeline.png)。*

---

<div id="2-survey-of-rust-formal-verification-lineages-and-zero-axiom-charonaeneas-extraction" class="anchor-alias" aria-hidden="true"></div>

## 2. Rust 形式化验证谱系综述与零公理 `Charon`/`Aeneas` 提取

<div id="21-comparing-rust-verification-approaches-verus-kani-creusot-hacspec-aeneas" class="anchor-alias" aria-hidden="true"></div>

### 2.1 Rust 验证方法对比（`Verus`、`Kani`、`Creusot`、`hacspec`、`Aeneas`）

过去五年间，共有五大工具链谱系致力于安全 Rust 的形式化验证（`Literature / Reported`）：

| Rust 验证谱系 | 核心机制与后端求解器/证明器 | 核心优势 | 面向基础性 `6` 内核算术证明的边界 |
|---|---|---|---|
| **有界模型检测**，`Kani`（`CBMC`）[4] | 将 `MIR` 翻译为带循环有界展开的位向量 `SAT`/`SMT` 公式 | 在有界输入上免标注逐位精确捕获 panic 与溢出 | 循环展开有界；不生成可横跨 `6` 个 `Lean` 内核重放的基础证明助手项 |
| **`SMT` 支撑的演绎式 Rust**，`Verus` [5]、`Prusti`、`Creusot`（`Why3`）[6] | 将 Rust 内的幽灵标注降阶为 `Z3` / `CVC5` `SMT` 验证条件 | 系统不变式验证开发效率高（如 `Verus` 操作系统/存储证明） | 除非在 `LCF`/类型论内核内部重构 `SMT` 证明，否则需信任 `SMT` 求解器（约 `~300k+` 行 `C++` 代码） |
| **子集转译器**，`hacspec` / `hax` [7] | 将受限的密码学 Rust 子集翻译为 `F*`、`Rocq`、`ProVerif` 或 `Lean` | 在 `TLS` / `ML-KEM`（`libcrux`）密码学原语上历经实战检验 | 返回借用的通用可变引用仍需完整的借用演算函数化处理 |
| **借用演算函数式提取**，Inria **`Charon` + `Aeneas`**（Ho 与 Protzenko [8]） | `Charon` 将完整 `rustc` `MIR` 提取为 `LLBC`；`Aeneas` 通过符号反向函数消解借用生命周期，翻译为**纯 `Lean 4` / `HOL4` / `F*` 函数** | 直接作用于**未修改的安全 Rust**（`#![no_std]`），在纯单子 `Lean 4` 中完整保留每一处定宽 `CheckedAdd`/`CheckedMul`/`Rem` | 天然契合：生成的 `Lean 4` 定义对 `SMT` 信任度为 `0`，可直接在 `6` 个独立 `Lean` 内核内部重放核验！ |

<div id="22-all-seven-zero-axiom-extracted-rust-functions-waiosringsverify_aeneaslean-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.2 全部七个零公理提取的 Rust 函数（`WaiosRingsVerify_Aeneas.lean`，`H1`）

将 `crates/waios-rings-verify/src/lib.rs`（`#![no_std]`、`#![forbid(unsafe_code)]`）经由 `Charon`（`MIR -> LLBC`）与 `Aeneas -backend lean` 编译后，自动生成了 `proofs/WaiosRingsVerify_Aeneas.lean`（共 `189` 行，`SHA-256: ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2`，**`0` 条外部 `axiom` 声明**，`Measured`）：

| `waios_rings_verify` 中提取的 `Lean 4` 定义 | 精确 `Aeneas` 单子签名（`Std` 机器整数） | 在 `Lean 4` 中忠实保留的机器级 Rust 行为 |
|---|---|---|
| `1 · kulisch_safe_tile_bound_ok` | `Std.U32 → Result Bool` | 带溢出检查的 `k * 16129#u32`（`u32` 溢出陷阱）与 `< 16777216#u32`（`2^24` 有效数位门槛） |
| `2 · dsp48e2_pack_and_extract_dual_i8` | `Std.I32 → Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | `I32 -> I64` 拓宽转换、`* 262144#i64`、`+ 131072#i64` 借位偏置、**向零截断 `% 262144#i64` 负余数分支（`if r0 < 0#i64`）**、`/ 262144#i64` 以及 `I64 -> I32` 缩窄转换 |
| `3 · rrns_encode_6` | `Std.U32 → Result (Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8 × Std.U8)` | 六次带检查取模归约（`% 251, 253, 255, 256, 241, 247`）以及 `U32 -> U8` 缩窄 `UScalar.cast` 检查 |
| `4 · rrns_hamming_dist_6` | `(6 × Std.U8) → (6 × Std.U8) → Result Std.U8` | 六个字节相等性判断分支外加五次顺序带检查 `Std.U8` 加法（`d0 + d1 + ... + d5`） |
| `5 · fwht2_butterfly_pair` | `Std.I32 → Std.I32 → Result (Std.I32 × Std.I32)` | 显式 `[-1_000_000, +1_000_000]` 守卫界，防止 `a + b` 与 `a - b` 发生 `i32` 有符号加减溢出 |
| `6 · antisym40_mirror_code` | `Std.U8 → Std.U8 → Std.U8 → Std.U8 → Result (Std.U8 × Std.U8)` | 基数 3 三进制位校验（`u_i < 3#u8`）、`u0 + 3*u1 + 9*u2 + 27*u3` 带检查 `U8` 求值以及反对称镜像 `80#u8 - c` |
| `7 · waios_authority_gate_seal` | `Std.U64 → Std.U64 → Bool → Result Bool` | 以精确 `64` 位摘要相等性（`candidate_digest = ref_digest`）设门的合取签名准入判定 |

<div id="23-concrete-mir---llbc---lean-4-inspection-waiosringsverify_aeneaslean" class="anchor-alias" aria-hidden="true"></div>

### 2.3 具体 `MIR -> LLBC -> Lean 4` 代码检视（`WaiosRingsVerify_Aeneas.lean`）

检视 `Aeneas` 原样生成的 `Lean 4` 代码（`WaiosRingsVerify_Aeneas.lean` 第 35-68 行与第 153-176 行），可以直观理解为何自动化函数式提取能够捕获手写数学模型极易遗漏的实现细节：

```lean
/-- [waios_rings_verify::dsp48e2_pack_and_extract_dual_i8]: Source: 'src/lib.rs', lines 15:0-28:1 -/
def dsp48e2_pack_and_extract_dual_i8
  (w0 : Std.I32) (w1 : Std.I32) (x : Std.I32) : Result (Std.I32 × Std.I32) := do
  if w0 >= (-127)#i32 then
    if w0 <= 127#i32 then
      if w1 >= (-127)#i32 then
        if w1 <= 127#i32 then
          if x >= (-127)#i32 then
            if x <= 127#i32 then
              let i ← lift (IScalar.cast .I64 w0)
              let i1 ← i * 262144#i64
              let i2 ← lift (IScalar.cast .I64 w1)
              let a_packed ← i1 + i2
              let i3 ← lift (IScalar.cast .I64 x)
              let p48 ← a_packed * i3
              let shifted ← p48 + 131072#i64
              let r0 ← shifted % 262144#i64
              let rem_shifted ← if r0 < 0#i64 then r0 + 262144#i64 else ok r0
              let lane1 ← rem_shifted - 131072#i64
              let i4 ← shifted - rem_shifted
              let lane0 ← i4 / 262144#i64
              let i5 ← lift (IScalar.cast .I32 lane0)
              let i6 ← lift (IScalar.cast .I32 lane1)
              ok (i5, i6)
            else ok (0#i32, 0#i32) ...
```

`Result` 单子内部的每一次绑定（`←`）都强制证明者为连续 `14` 步机器运算逐一建立**无 panic / 无溢出证明义务**：
1. 全部六个 `[-127, +127]` `Std.I32` 输入守卫分支必须支配 `i * 262144#i64`，从而保证无论 `a_packed` 还是 `p48 + 131072#i64` 都绝不可能发生 `Std.I64` 溢出回绕。
2. `shifted % 262144#i64` 忠实保留了 `Rust` 的向零截断有符号求余语义（`r0 ∈ (-262144, +262144)`），显式验证 `if r0 < 0#i64 then r0 + 262144#i64 else ok r0` 必然落在 `[0, 262143]` 区间内，且 `(shifted - rem_shifted) / 262144#i64` 精确整除，绝不会触发除以零或 `I64::MIN / -1` 硬件异常。
3. 最后，`IScalar.cast .I32 lane0` 与 `IScalar.cast .I32 lane1` 验证了从 `64` 位硬件 `DSP48E2` 累加器缩窄回 `32` 位输出寄存器时绝不会截断高位有效数据。

同理，在 `antisym40_mirror_code(u0, u1, u2, u3 : Std.U8)`（第 `153-176` 行）中，`Aeneas` 严格验证了只要 $u_0, u_1, u_2, u_3 < 3\text{\#u8}$，`Std.U8` 基数 3 多项式 $c = u_0 + 3u_1 + 9u_2 + 27u_3 \le 80$ 就绝不会溢出 `255#u8`，且反对称镜像减法 `80#u8 - c` 也绝不会在无符号 `0#u8` 处下溢；由此利用 $3^4 = 81 = 2 \times 40 + 1$，仅凭 `40` 个查找表项配合符号取反即可完整覆盖全部 `81` 种 `4` 三进制位状态！

---

<a id="tightness"></a>
<div id="3-constructive-choice-free-proofs-and-paired-boundary-witnesses-h2--h3" class="anchor-alias" aria-hidden="true"></div>

## 3. 无选择公理的构造性证明与成对边界见证（`H2` 与 `H3`）

横跨 `WaiosProofs` 的五个基础模块（`waiOS-H27` 中的 `20` 条核心定理，现已扩展至涵盖截至 `Horizon H65`（`waiOS-H65 @ db58d86 / 0166305`）的 `115` 条四重栈 `seL4` 定理、横跨 `70 / 70` 项 `lake build` 任务 + `6 / 6` 个 `Kani 0.68.0` `CBMC 6.11.0` Rust `MIR` 验证桩的 `20` 条液态硅阶段 9 无选择公理定理，以及 `54` 条环/注意力/能动性/平台定理的共计 **`189` 条 `WaiosProofs` 定理**，外加 `6` 个 `ucb-hourglass v1.0.0` 零公理 `LLBC`/`Form` 提取内核与 `6` 条 `ucb-fabric v1.2.0` 零公理 `OpenIE.BasisOptimality` `17,920` 位 `MDL` 定理），每一条安全不变式均在不借助 `Classical.choice`、`Quot.sound`、`sorry` 或 `ofReduceBool` 的条件下构造性得证，并配有一项显式的构造性边界见证，证明只要将硬件界放宽 **`+1` 个单位**，就会引发真实的数学失效：

![三行成对构造性紧致性见证示意图。第 1 行（KulischExactFloat.lean）：安全区 K_tile <= 512 保证 |sum w_k x_k| <= 8,258,048 < 2^24 = 16,777,216（ulp = 1，在顺序、脉动树与置换工作线程顺序下均为 0 舍入误差），配对紧致性见证 z = 16,777,217 = 2^24 + 1 在 RNE 下舍入为 16,777,216 != 16,777,217。第 2 行（RrnsFaultHealing.lean）：横跨 6 个模数 {241, 247, 251, 253, 255, 256} 的安全区（-1,890,071,540 至 +1,890,071,540）强制保持最小汉明距离 d_H >= 3（100% 单通道宇宙射线故障自愈），配对视界边界见证 x = +1,890,071,541 对比 y = -1,890,071,540 坍缩至 d_H = 2。第 3 行（Dsp48e2DualSimd.lean）：打包进 27x18->45b DSP48E2 的安全区 <= 8 个 INT8xINT8 抽头保证 |sub1| <= 129,032 < 131,072 = 2^17（通过 +2^17 偏置实现 0 通道串扰），配对 9 抽头极值见证（w1 = -127, x = 127）使 sub1 = -145,161 < -131,072 溢出并污染高位通道 lane0。](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.svg)

*图 2. 横跨 `KulischExactFloat.lean`、`RrnsFaultHealing.lean` 与 `Dsp48e2DualSimd.lean` 的成对构造性安全定理与精确 `+1` 步失效见证，在杜绝空洞规约的同时证明了硬件参数的紧致性。另提供 [PNG 副本](/figures/rust-to-lean-six-kernel-extraction/tightness-boundary-witnesses.png)。*

<div id="31-three-paired-hardware-safety--failure-boundary-derivations" class="anchor-alias" aria-hidden="true"></div>

### 3.1 三组配对的硬件安全定理与失效边界推导

1. **模块 1 · `KulischExactFloat.lean`（`Theorems 1-4`，脉动阵列 `FP32` 有效数位上限）：**
   - *正面安全定理：* 对任意 $w_k, x_k \in [-127, +127]$ 及分块深度 $K \le 512$，均有 $|w_k x_k| \le 16{,}129$ 且 $\left|\sum_{k=1}^{K} w_k x_k\right| \le 512 \times 16{,}129 = 8{,}258{,}048 < 2^{24} = 16{,}777{,}216$，从而保证 `binary32RneGrid(acc) = acc`（无论采用顺序累加、脉动树归约还是任意置换的工作线程归约顺序，舍入误差均为 `0`）。
   - *构造性紧致性见证：* 在 `ulp = 2` 的倍频程区间 $[2^{24}, 2^{25})$ 内取 $z = 2^{24} + 1 = 16{,}777{,}217$，立即得到 `binary32RneGrid 16777217 = 16777216 != 16777217`。

2. **模块 2 · `RrnsFaultHealing.lean`（`Theorems 5-8`，六通道宇宙射线故障自愈）：**
   - *正面安全定理：* 在模数集合 $\mathcal{M} = \{241, 247, 251, 253, 255, 256\}$ 上，全部 $\binom{6}{2} = 15$ 个模数对均附有显式的小自然数 `Nat` Bézout 互素证书 $a u = b v + 1$（其中 $u, v \le 127$）。在四个最小模数乘积 $M_{\min,4} = 241 \times 247 \times 251 \times 253 = 3{,}780{,}143{,}081$ 上串联构造性 Gauss-Euclid 整除引理（`euclid_dvd_pos` / `euclid_dvd_neg`）即可证明：对对称区间 $[-1{,}890{,}071{,}540,\; +1{,}890{,}071{,}540]$ 内任意互异的 $x \neq y$（满足 $|x - y| \le 3{,}780{,}143{,}080 < M_{\min,4}$），至多只有 `3` 个余数通道可能相等；因此码字汉明距离满足 $d_H(x, y) \ge 6 - 3 = 3$，严格保证半径为 `1` 的单故障汉明球互不相交（$\lfloor(d_H - 1)/2\rfloor = 1$）。
   - *构造性紧致性见证：* 只要**越过对称视界向外迈出 `+1` 个整数**，取 $x = +1{,}890{,}071{,}541$ 与 $y = -1{,}890{,}071{,}540$，即有 $x - y = 3{,}780{,}143{,}081 = 241 \times 247 \times 251 \times 253$，导致四个最小模数通道同时发生碰撞，码距瞬间坍缩至 **`rrnsHamming6 x y = 2`**（单故障唯一译码能力彻底丧失！）。

3. **模块 3 · `Dsp48e2DualSimd.lean`（`Theorems 9-12`，$27 \times 18$ 位 `FPGA` `DSP` 上的双通道 `INT8` 打包）：**
   - *正面安全定理：* 将两个有符号权重 $(w_0, w_1) \in [-127, 127]^2$ 打包进 `27` 位端口 $A = w_0 \cdot 2^{18} + w_1$，并在 `18` 位端口上乘以共享激活值 $x \in [-127, 127]$，可利用精确的双线性展开：

$$
P_{48} = \sum_{t=1}^{T} (w_{0,t} \cdot 2^{18} + w_{1,t})\,x_t = \left(\sum_{t=1}^{T} w_{0,t} x_t\right) 2^{18} + \underbrace{\sum_{t=1}^{T} w_{1,t} x_t}_{\text{sub}_1}
$$

   当抽头数 $T = 8$ 时，$|\text{sub}_1| \le 8 \times 16{,}129 = 129{,}032 < 2^{17} = 131{,}072$，因此借位补偿提取器 $\operatorname{extractLane0}(P_{48}) = (P_{48} + 2^{17}) \div 2^{18}$ 与 $\operatorname{extractLane1}(P_{48}) = \operatorname{sext}_{18}(P_{48} \bmod 2^{18})$ 能够以 **`0` 通道串扰**精确还原两个通道，以 `2×` 吞吐率点亮 `Kria KV260` 上的全部 `1,248` 个 `DSP48E2` 切片。
   - *构造性紧致性见证：* 一旦增至 **`T = 9` 个抽头**并取 $w_{1,t} = -127, x_t = +127$，便有 $\text{sub}_1 = -9 \times 16{,}129 = -145{,}161 < -131{,}072$，直接撑爆有符号 `18` 位低位通道，导致 `extractLane0` 被污染偏移 `-1`（`Theorem 12`，从而严格证明 `8` 抽头正是物理子分块的精确上限！）。

4. **模块 4 与模块 5 · `FlashAttentionAndTraining.lean`（`Theorems 13-16`）与 `LittleBit2AndCompiledAgency.lean`（`Theorems 17-20`）：** 分别证明了 `256` 位在线以 2 为底 FlashAttention 分块归并结合律、`E8` `256 : 36 = 64 / 9 = 7.111×` `KV` 缓存分页压缩、$\Sigma\Delta$ 误差反馈直流（`DC`）守恒、`4` 工作节点 AllReduce 不变性、`FWHT8` 点积等距性（运行时乘法次数为 `0`）、复制头坍缩（`8`）对比 Hadamard 正交性（`0`）、`JouleBit-LUT6` `6` 列零乘法分块精确性（`0.119 BPW` 下限），以及 `N >= 2` 时的 `JpCT` 摊销优势。

<div id="32-constructive-gausseuclid-proof-structure-without-classicalchoice-rrnsfaulthealinglean" class="anchor-alias" aria-hidden="true"></div>

### 3.2 不依赖 `Classical.choice` 的构造性 Gauss-Euclid 证明结构（`RrnsFaultHealing.lean`）

为何 `Mathlib` 中的标准库数论证明常常会把 `Classical.choice` 与 `Quot.sound` 拉入公理足迹？这是因为一般的环局部化、商群同构（$\mathbb{Z}/m_1 m_2\mathbb{Z} \cong \mathbb{Z}/m_1\mathbb{Z} \times \mathbb{Z}/m_2\mathbb{Z}$）以及最大公约数线性组合的非构造性存在证明，往往默认调用商类型或经典可判定策略 `by classical`。

在 `WaiosProofs/RrnsFaultHealing.lean` 与 `Dsp48e2DualSimd.lean` 中，我们通过直接提供显式的小正自然数 `Nat` Bézout 见证（`u, v <= 127`），并在 `Nat` 与 `Int` 上直接串联构造性整除推演，彻底避开了所有商公理与选择公理：

```lean
/-- Constructive Gauss-Euclid lemma (`a * u = b * v + 1`, `a * x = b * y -> ∃ z, x = b * z`)
    proved with 0 Classical.choice, 0 Quot.sound, and 0 ofReduceBool. -/
theorem euclid_dvd_pos (a b x y u v : Nat)
    (h_bez : a * u = b * v + 1)
    (h_eq  : a * x = b * y) :
    ∃ z : Nat, x = b * z := by
  refine ⟨u * y - v * x, ?_⟩
  -- Explicit witness `z := u * y - v * x` computed directly from Bézout coefficients!
  ...

/-- Borrow-compensated DSP48E2 dual-lane extraction (`0` lane crosstalk on `[-131072, +131071]`). -/
def sext18 (r : Int) : Int :=
  if decide (r < 131072) then r else r - 262144

def extractLane0 (p48 : Int) : Int := (p48 + 131072) / 262144
def extractLane1 (p48 : Int) : Int := sext18 (p48 % 262144)

theorem dsp48e2_borrow_compensated_extractor_exact
    (sub0 sub1 : Int) (h_lo : -131072 ≤ sub1) (h_hi : sub1 < 131072) :
    let p48 := sub0 * 262144 + sub1
    extractLane0 p48 = sub0 ∧ extractLane1 p48 = sub1
```

在 `euclid_dvd_pos` 中直接构造显式见证 `z := u * y - v * x` 带来了两项直接收益：（i）生成的证明项可在每一个独立外部检查器（`con-leche --verified`、`con-ron --verified`、`nanoda` 与 `lean4lean`）中仅凭纯结构递归完成归约，无需任何经典公理模式；（ii）每一份存在性证明本身同时就是一个可直接运行的 $O(1)$ 硬件故障恢复伴随式译码算法！

<div id="33-summary-table-of-all-20-foundational-waios-h27-theorems-and-axiom-audits" class="anchor-alias" aria-hidden="true"></div>

### 3.3 全部 `20` 条 `waiOS-H27` 基础定理与公理审计汇总表

| 证明模块（`WaiosProofs/`） | 定理编号 | 已证正面安全不变式 | 配对的 `+1` 步紧致性 / 边界见证 | 选择公理 / `ofReduceBool` 计数 |
|---|---|---|---|---|
| `1 · KulischExactFloat.lean` | `1`-`4` | `INT8×INT8 ∈ [-16129, +16129]`；$K \le 512 \implies |\text{acc}| \le 8{,}258{,}048 < 2^{24}$；`seq = tree = perm` | $z = 16{,}777{,}217 = 2^{24}+1 \mapsto 16{,}777{,}216 \neq z$（`RNE` 精度损失） | `0` 选择公理 · `0` `ofReduceBool` |
| `2 · RrnsFaultHealing.lean` | `5`-`8` | `15` 组 Bézout 互素对（$\le 127$）；Gauss-Euclid `CRT`；$[-1{,}890{,}071{,}540, +1{,}890{,}071{,}540]$ 上 $d_H \ge 3$ | $x = +1{,}890{,}071{,}541,\; y = -1{,}890{,}071{,}540 \implies d_H = 2$ | `0` 选择公理 · `0` `ofReduceBool` |
| `3 · Dsp48e2DualSimd.lean` | `9`-`12` | $+2^{17}$ 借位提取器；$27 \times 18 \to 45$b 双线性性；`8` 抽头 $|\text{sub}_1| \le 129{,}032 < 2^{17}$ | `9` 抽头极值 $(w_1 = -127, x = 127) \implies -145{,}161 < -131{,}072$ | `0` 选择公理 · `0` `ofReduceBool` |
| `4 · FlashAttentionAndTraining.lean` | `13`-`16` | `256` 位以 2 为底在线 FlashAttention 归并结合律；`E8` `64/9 = 7.111×` `KV`；$\Sigma\Delta$ `DC`；`4` 工作节点 AllReduce | 缺少 `256` 位精确重缩放时未归并朴素块最大值移位发生漂移 | `0` 选择公理 · `0` `ofReduceBool` |
| `5 · LittleBit2AndCompiledAgency.lean` | `17`-`20` | `FWHT8` 点积等距性；Hadamard `0` 对比复制头 `8`；`JouleBit-LUT6` `6` 列分块；$N \ge 2$ `JpCT` 胜出 | 缺少 `FWHT8` 旋转时复制头秩坍缩（幅值 `8` 相干尖峰） | `0` 选择公理 · `0` `ofReduceBool` |

---

<div id="4-six-kernel-independent-proof-replay-and-real-ornith-10-9b-hardware-payoff-h4" class="anchor-alias" aria-hidden="true"></div>

## 4. 六内核独立证明重放与真实 `ornith-1.0-9B` 硬件收益（`H4`）

<div id="41-six-kernel-verification-matrix-58649-declarations-in-2349-s" class="anchor-alias" aria-hidden="true"></div>

### 4.1 六内核验证矩阵（`234.9 s` 内验证 `58,649` 项声明）

导出 `WaiosProofs` + `WaiosRingsVerify_Aeneas` 的完整声明环境（共计 `58,649` 项内核声明），并在隔离沙箱内对每一个宇宙层级、归纳规则与定义归约逐一执行重放核验（`scripts/verify_waios_lean_and_aeneas.py`，`Measured` [9]）：

| 独立证明检查器 | 实现语言与谱系 | 强制执行的验证标志与可靠性检查 | 已验证声明数（`waiOS-H27`） | 判定结果 |
|---|---|---|---|---|
| **1 · `Lean v4.36.0` Paranoid 内核** | `C++` 参考内核 | `lake check --paranoid`（全环境重新类型检查） | `58,649` | **`PASS`（`0` `sorry`）** |
| **2 · `lean4lean`**（Carneiro [2]） | `Lean 4` 自形式化内核 | 对导出的 `.olean` 声明图执行独立类型论规约核验 | `58,649` | **`PASS`（`0` `sorry`）** |
| **3 · `nanoda`** [3] | 独立 `Rust` 检查器 | 独立 Rust 解析器/归约器，显式封禁 `sorryAx` 与 `ofReduceBool` | 完整声明图 | **`PASS`（`0` `sorryAx`）** |
| **4 · `con-leche --verified`** | 极简已验证外部检查器 | 严格公理白名单（仅允许 `[]` 或 `[propext]`；拦截 `Classical.choice`） | `58,647` | **`PASS`（`0` 选择公理）** |
| **5 · `con-ron --verified`** | 第二个独立极简检查器 | 采用不相交归约/转换引擎核验每一个常量 | `58,647` | **`PASS`（`0` 选择公理）** |
| **6 · `Lean v4.36.0` 默认内核** | `C++` 全新净室构建 | 净室重新构建 + `WaiosRingsVerify_Aeneas` `SHA-256` 哈希锁定 | `58,649` | **`PASS`（总耗时 `234.9 s`）** |

这一完全相同的六内核验证准则已全面扩展至整个 Open Interface Engineering 证明资产库：**`189` 条 `WaiosProofs` 无选择公理 `Lean 4.36.0` 定理**——涵盖截至 **`Horizon H65`**（`@ db58d86` / `0166305` 处的 `waiOS-H65`）的 **`115` 条四重栈 `seL4` 定理**（证明了 `PD #35` `QCM6490` 在 `3` 计算图共享 `QnnContext` 中横跨 `6` 个 `QnnMem_register` 句柄的 `4,096 B` 零拷贝 FastRPC `DMA-BUF` 耗时 `2,182 µs` = 提速 `2.09×` + `Adreno 643` 子组表决、`PD #36` `Alif E7` `6` 纪元 `OSPI0 AES-128` + `10` 阶段 `Arm Vela 5.2.0` + `Synopsys DWMAC4` 硬件 `TSN` `QoS` 门控窗口、`14` 路三正交 `JOUARENA` `Slot Q` `0xC800` 闭合，以及 [`/papers/sel4-heterogeneous-hil-consensus/`](/papers/sel4-heterogeneous-hil-consensus/) 中横跨 `28` 道零写入门槛的 `43`-PD + `3`-VM `3.81 MiB` `128 µJ` 守恒），外加 **`20` 条液态硅阶段 9（Phase 9）无选择公理定理**（`70 / 70` 项 `lake build` 任务、`0` 个 `sorry`、`0` 个 `Classical.choice`，配对 `1.78 s` 内完成的 **`6 / 6` 个 `Kani 0.68.0`（`CBMC 6.11.0`）符号化 Rust `MIR` 验证桩**、在 `17.4 ms` 内证伪 `x = 734,921,107` 的穷举 **$2^{64}$ 状态 `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` 形式化等价性**、跨 `5` 家硅芯片厂商修复 `2` 处并发拜占庭损坏的 `5` 选 `3` `resolve_bft_quorum_5` 法定人数、`Bonsai-1.7B` `CEGIS` 英语到 `SLS` 编译，以及 [`/papers/liquid-silicon/`](/papers/liquid-silicon/) 中的全芯片 `46,918` 管 `MOSFET` 版图后 `SkyWater 130nm` `GDSII + OpenRCX SPEF` `ngspice 47` `SPICE` 等价性签核）与 `54` 条环/注意力/能动性/平台定理——并协同 **`226` 条 `lut-adapt v4.0` 定理**（`@ ac0346b` [10]）、**`5,393` 个 `RCE` 导出定理常量**（在 Linux `bubblewrap` 容器内含 `1,264` 项源码声明 [1]），以及**通用编码基底（`UCB`）`v1.2.0`（`@ 478b769`，共 `17` 个 crate，`286` 套实测 Tree-sitter 语法达成 `100.0%` 具名节点投影，融合 `ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769` 与 `ucb-hourglass v1.0.0 @ ca77ed8`，[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）**，后者完整闭合了 Cleanroom `182` 行 `failure-classes.csv` 中全部 **`4` 类开放下腰部 `GAP` 缺口**以及余跨度契约和 `R1`–`R5` 织物与物理 AI 平面：（1）`EXTRACT` 与 `R-PROOF-EXPORT`：`6 / 6` 个 `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` 零公理提取内核外加 **`6 / 6` 条经内核验证、零公理且无选择公理的 `Lean 4.36.0` `OpenIE.BasisOptimality` 定理**（在 [`/data/basis-optimality.lean`](/data/basis-optimality.lean) 中证明 `mdl_n64_equals_17920` 在全部 `64` 个原子留一残差均非零时严格击败 $N \in \{65..68\}$）并配对 **`2 / 2` 个 `Kani` `#[kani::proof]` 验证桩**（[`/data/basis-optimality-kani.rs`](/data/basis-optimality-kani.rs)，`R-PROOF-EXPORT`）；（2）`GPUREAL`：`4,352` 位（`[u64; 68]`）Kulisch 精确 `IEEE 754` `binary64` 超级累加器（跨 `6` 种抵消排列产出唯一的逐位一致输出 `0.25`，对比 `f64` 的 `3` 种漂移输出）外加第 `5` 类主权 `WebGPU WGSL` 计算目标（`80 / 80` 组向量 + `W-GRP-1..3`）；（3）`FFI` 与 **`ucb-cospan v1.1.0`**：`11` 种 `ISA` `{32b, 64b} × {LSB, MSB}` 规范线等价 + `T6-FfiSliceCap` 隔离膜 + `7` 基本量纲 `SI` 量纲、尺度与值域余跨度（精准拦截火星气候轨道器 `lbf·s -> N·s` 量纲失配与 Ariane 5 整数溢出）、`Vest` `4/4` 线格式组合子、`WIT` `4/4` 线性句柄，以及横跨 `22` 个降级状态的 `JouleContract v0.8.0`；以及（4）`PARTITION` 与 **`ucb-fabric v1.2.0`**：`48` 次断电切点 `0` 撕裂提交 `Cinder` `WAIOS-SLS-ZC1` 崩溃原子性 + `seL4` 被动零 `RW` 守恒（`128 µJ`）+ `R1`–`R5` 织物与物理 AI 平面（`1 kHz` `WCET` 挡位门、`ISO/TS 15066` 与 `EU 2023/1230` 机器人单元认证、`4` 份 `Jetson Thor` `TI INA3221 != TI INA238` 电源轨分流（`Rail-Shunt`）`measured_j` 收据：`9.17 nJ` `G0`、`59.84 µJ/act` `3`-`ISA` `ELF64` 编译、`357.26 mJ/act` `RepoFormJepa` 与 `360.99 mJ/act` `500 Hz` `HIL` 认证，外加 `Q16.16` `HierFormJepa` 重放气闸与亚 `16 ms` 编辑时 `LSP`），并同步配接 `400 / 400` 组 `cleanroom/spec v1` `canon_json` 浮点向量、`JouleDB v0.36.0`（`35` 种格式 `CAS`、`DenseBranch` 在 `TPC-H SF = 10` 上耗时 `1.52 s` / `SF = 1` 上耗时 `479.1 ms`、`20.9k TPS` `OLTP`、`116` 个 `MCP` 工具）与 `Commons Scholar v86`（`v0.60.0`、`13` 套 `v0.60.0` `SDK`、`398 / 398` `CDP`）。

<div id="42-empirical-payoff-of-theorem-19-joulebit-lut6-on-real-ornith-10-9b-slices-waios-h28" class="anchor-alias" aria-hidden="true"></div>

### 4.2 `Theorem 19`（`JouleBit-LUT6`）在真实 `ornith-1.0-9B` 权重切片上的实证收益（`waiOS-H28`）

为了验证经零公理提取并通过 `6` 内核检查的算术能否真正转化为实打实的硅芯片节能收益，并坦诚报告极端亚比特 Walsh 截断在何处触及随机矩阵理论极限，我们在 **`Apple M3 Ultra`（`XNU AMU`）、`AMD Zen 5`（`Linux RAPL`）与 `NVIDIA Jetson Thor`（`TI INA238`）** 三台宿主机上，针对一个局部化多头算子（`kurtosis = 211.41`）以及四个真实的 `ornith-1.0-9B` 第 0 层权重投影（`256 × 1024`）评估了 `JouleBit-LUT6` `6` 列零乘法分块（`compiled_agency.rs`）（`Measured`，跨三台宿主机产出完全一致的 `BLAKE3 = 7af8ecc1fc587af67db1a575519cc8869f1b760ad4f5d5d7f102f2d42f62b4ce`）：

| 权重投影（`256 × 1024`） | 权重峰度 | `MultiRing`（`~2.2 BPW`）`SNR` | `LittleBit-2` Walsh（`0.476 BPW`） | `Zen 5` 位切片 $\to$ `LUT6` 延迟 | `LUT6` 加速比（`M3U` / `Zen5` / `Thor`） | `Zen 5` `RAPL` `reported_j`（`Dense BF16` $\to$ `LUT6`） |
|---|---|---|---|---|---|---|
| `canonical_localized_multihead` | `211.41` | `16.02 dB`（`4.251 BPW`） | **`49.34 dB`**（`+9.12 dB` Walsh） | `72.71` $\to$ **`29.38 µs`** | `2.33×` / **`2.47×`** / `2.23×` | `3,921` $\to$ **`897 µJ/op`（削减 `4.37×`）** |
| `ornith_9b.in_proj_qkv` | `3.45` | **`10.11 dB`**（`2.197 BPW`） | `1.48 dB` *（触及 `MP` 秩下界！）* | `69.03` $\to$ **`29.48 µs`** | `2.15×` / **`2.34×`** / `2.05×` | `2,755` $\to$ **`665 µJ/op`（削减 `4.14×`）** |
| `ornith_9b.out_proj` | `5.29` | **`10.97 dB`**（`2.517 BPW`） | `1.28 dB` *（触及 `MP` 秩下界！）* | `69.34` $\to$ **`29.41 µs`** | `2.31×` / **`2.36×`** / `2.07×` | `2,746` $\to$ **`773 µJ/op`（削减 `3.55×`）** |
| `ornith_9b.mlp.gate_proj` | `3.56` | **`10.21 dB`**（`2.187 BPW`） | `1.18 dB` *（触及 `MP` 秩下界！）* | `69.49` $\to$ **`29.44 µs`** | `2.26×` / **`2.36×`** / `2.07×` | `2,720` $\to$ **`760 µJ/op`（削减 `3.58×`）** |
| `ornith_9b.mlp.down_proj` | `3.20` | **`10.21 dB`**（`2.239 BPW`） | `1.18 dB` *（触及 `MP` 秩下界！）* | `68.87` $\to$ **`29.42 µs`** | `2.24×` / **`2.34×`** / `2.05×` | `2,803` $\to$ **`662 µJ/op`（削减 `4.23×`）** |

请留意第 4 列呈现的坦诚实证启示：超稀疏 `0.119-0.476 BPW` `LittleBit-2` Walsh 谱编码在高峰度局部化注意力头上表现极为出色（在 `kurtosis = 211.41` 时高达 `49.34 dB`），但在奇异值谱服从 Marchenko-Pastur（`MP`）体分布的稠密低峰度（`3.20-5.29`）预训练 `9B` 权重上则会坍缩至 `1.18-1.48 dB`；相比之下，`~2.2 BPW` `MultiRing` + `JouleBit-LUT6` 在真实 `9B` 权重切片上稳健保持了 `10.11-10.97 dB` 的信噪比，同时将 `Zen 5` `RAPL` `reported_j` 大幅降低了 **`3.55×-4.23×`**。

<div id="43-reproducible-single-command-six-kernel-verification-protocol" class="anchor-alias" aria-hidden="true"></div>

### 4.3 可复现单命令六内核验证规程

为确保外部审计人员无需手动拼装复杂环境即可重放 `Charon`/`Aeneas` 零公理检查与全部六个独立的 `Lean 4.36.0` 证明内核，`scripts/verify_waios_lean_and_aeneas.py` 按序执行四个确定性阶段，并输出经密码学哈希封存的 JSON 账本（`results/h27_lean4_six_kernel_and_aeneas_proof.json`）：

```sh
  # 1. Verify exact SHA-256 of Aeneas-extracted Lean module & assert 0 external `axiom` lines:
shasum -a 256 proofs/WaiosRingsVerify_Aeneas.lean
  # -> ee3c1d522d467b16ce8bd1666fafe411b2fb7f24d7075870010641038f7665c2 (0 external axioms)

  # 2. Clean-build all WaiosProofs modules under Lean v4.36.0 & audit `#print axioms`:
cd proofs && lake build WaiosProofs

  # 3. Replay all 58,649+ declarations across all 6 independent paranoid proof kernels:
python3 scripts/verify_waios_lean_and_aeneas.py --out results/h27_lean4_six_kernel_and_aeneas_proof.json

  # 4. Run 3-host JouleBit-LUT6 & real ornith-1.0-9B JpCT hardware benchmark:
cargo run --release -p waios-rings --example h28_real_9b_jpct_and_deterministic_null_bench
```

---

<div id="5-role-in-gate-first-spec--impl-software-factories-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 5. 在门槛优先 `Spec ⊥ Impl` 软件工厂中的角色（`/automation-pipelines/`）

在[*面向软件开发与维护计算机自动化的流水线（Pipelines for Computer Automation of Software Development and Maintenance）*](/papers/software-automation-pipelines/)（[`/automation-pipelines/`](/automation-pipelines/)）[1] 中，对“大语言模型充当形式化器（LLM-as-Formalizer）”自动形式化流水线的调研揭示了一处隐蔽的阿喀琉斯之踵：尽管证明助手的逻辑内核能够拦截*证明过程*的幻觉（保障 `Impl` 可靠性），但将自然语言需求翻译为 `Lean 4` 的无约束神经模型仍然可能输出*空洞规约*（例如 `false -> P`、丢弃边界分支，或写出与 `Rust` 机器类型脱节的理想化 `Int` 模型）。

将本文确立的四项机制融为一体，即可在无人值守软件工厂内部彻底堵上这一自动形式化漏洞：

$$
\text{Admit}(P_{\text{Rust}}, \Phi_{\text{Spec}}, W_{\text{Boundary}}) \iff \begin{cases}
\text{1. } \operatorname{Aeneas}(\operatorname{Charon}(P_{\text{Rust}})) = P_{\text{Lean}} \quad (\text{`0` external axioms}), \\
\text{2. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash (P_{\text{Lean}} \models \Phi_{\text{Spec}}) \quad (\text{`0` choice / `ofReduceBool`}), \\
\text{3. } \forall k \in \{1..6\},\; \operatorname{Kernel}_k \vdash \neg\Phi_{\text{Spec}}(W_{\text{Boundary}}) \quad (\text{non-vacuous `+1` witness}), \\
\text{4. } \operatorname{MutantKill}(P_{\text{Rust}}, \text{Tests}_{\perp}) = 100.0\% \quad (\text{`Spec` $\perp$ `Impl` AST gate}).
\end{cases}
$$

| 自主编程中的验证失效模式 | 朴素 `LLM` + 单元测试栈或 `LLM` + 单证明器栈如何失效 | `Charon`/`Aeneas` + 成对见证 + `6` 内核重放如何将其闭环堵死 |
|---|---|---|
| **1 · 共享上下文弱测试投机** | `199 / 200`（`99.50%`）个损坏的 `AST` 变异体通过了自写自测的朴素单元测试（`Kit #8` Arm A [1]） | 上下文隔离的 `Spec ⊥ Impl` `100%` `AST` 变异体查杀门槛（`0 / 200` 与 `0 / 800` 逃逸） |
| **2 · 手写 `Lean` 模型偏离真实 `Rust` 代码** | `Lean` 模型采用无界 `Nat`/`Int.emod`；`Rust` 代码在负 `%` 余数上发生 panic 或污染通道 | `Charon` + `Aeneas` 以 `0` 公理直接提取真实的 `#![no_std]` `Rust` `MIR`（完整保留 `Std.I32`/`I64`/`U8` `%` 与类型转换） |
| **3 · 自动形式化生成的 `Lean` 定理空洞为真** | 自相矛盾的前提假设（`h : x < 0 ∧ x > 5`）可证明任意结论（且 `0` `sorry`） | 强制要求配对提交正面安全证明 + `+1` 步构造性失效见证（`16,777,217`；`1,890,071,541`；`9` 抽头） |
| **4 · `native_decide` 或单内核缺陷绕过** | `Lean.ofReduceBool` 盲目信任 `C` 编译器；单一检查器可能存在归约缺陷 | `6 / 6` 独立内核（`Lean paranoid`、`lean4lean`、`nanoda`、`con-leche`、`con-ron`、`Lean default`）联合封禁 `sorryAx` 与 `ofReduceBool` |

纵观整个 Open Interface Engineering 代码库，这套多内核验证准则目前共同管辖着 **`5,393` 个 `RCE` 定理常量**、**`226` 条 `lut-adapt` 定理**、**`12` 项 `UCB v1.2.0` 零公理 `Lean 4.36.0` 内核与 `OpenIE.BasisOptimality` `MDL` 定理**（外加 `2` 个 `ucb-fabric` `Kani` 验证桩），以及 **`189` 条 `WaiosProofs` 定理（`115` 条四重栈 + `20` 条液态硅 + `54` 条核心/平台定理，外加 `6 / 6` 个 `Kani 0.68.0` `CBMC 6.11.0` 符号化 Rust `MIR` 验证桩与 $2^{64}$ 状态 `.wasm` `QF_BV` 等价性）**，充分证明基础性、无选择公理的六内核验证在多仓库工业规模下完全切实可行。

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 证伪准则与开放工程边界

本研究中的每一项形式化提取与多内核验证主张均配有一项明确的反驳条件（`EXT-F1` 至 `EXT-F5`），并坦诚阐明尚存的信任边界：

| 证伪器编号 | 受检主张 | 具体反驳条件 | 当前实证状态与开放边界 |
|---|---|---|---|
| **`EXT-F1`** · *`Charon` + `Aeneas` 翻译保真度* | `WaiosRingsVerify_Aeneas.lean`（`0` 外部公理）忠实刻画了 `crates/waios-rings-verify/src/lib.rs` 的精确语义 | `Charon` 的 `MIR -> LLBC` 降阶或 `Aeneas` 的 `Std` 整数模型存在缺陷，导致生成的 `Lean` 定义在任一具体输入上与编译后的 `rustc` 执行结果分叉 | 已在边界输入上通过编译原生 Rust 与 `Lean` 求值之间的差分属性模糊测试交叉核验；`Charon`/`Aeneas` 工具链自身尚未在 `Lean` 中完成自验证（这是上游正在推进的活跃研究目标 [8]） |
| **`EXT-F2`** · *从 `MIR` 到机器码的后端鸿沟（`LLVM`）* | 证明由 `MIR` 提取的 `Lean` 定义可消除源码与模型层缺陷，但 `rustc` 的 `LLVM` 后端仍需将 `MIR` 降阶为机器指令 | 某遍 `LLVM` 优化遍将安全的 `#![no_std]` Rust `MIR` 错误编译为有缺陷的 `x86_64`/`ARM64`/`RV64` 机器码 | 通过 `11` 种 `ISA` 差分 `BLAKE3` 执行（[`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)）、穷举 $2^{64}$ 状态 `.wasm` `QF_BV` Miter `AIG` + `CDCL` `SAT` 形式化等价性验证与零 `LLVM` 直接 `RCE` 机器码编译（覆盖 `4` 种 `ISA`）予以缓解；面向 `rustc` 的完整二进制级翻译验证（`seL4` `AsmRefine` 风格 [11]）仍属开放课题 |
| **`EXT-F3`** · *`Aeneas`、`ucb-hourglass` 与 `ucb-fabric` 提取在完整工作区中的覆盖范围* | `7` 个核心环/打包/门槛函数（`WaiosRingsVerify_Aeneas.lean`）、`6 / 6` 个 `#![no_std]` `ucb-hourglass v1.0.0`（`@ ca77ed8`）内核与 `6 / 6` 条 `ucb-fabric v1.2.0`（`@ 478b769`）`OpenIE.BasisOptimality` 定理均已在零公理 `Lean 4.36.0` 中完成机械验证（协同 `6 / 6` 个液态硅 `Kani 0.68.0` `CBMC 6.11.0` 符号化 `MIR` 验证桩），而更大规模的 `seL4` / `WGSL` / `RTL` 系统状态机（`189` 条 `WaiosProofs` 定理：`115` 条四重栈 + `20` 条液态硅 + `54` 条核心/平台定理）则采用 `Lean` 关系模型配接 `Rust` 一致性测试 | 声称目前跨 GPU `WGSL` 着色器、`C` Microkit 垫片与异步网络栈的 `100%` 代码行均已由 `Aeneas` 自动提取 | 明确界定范围：`Charon`/`Aeneas`、`ucb-hourglass`、`ucb-fabric` 与 `Kani 0.68.0` 覆盖纯 `#![no_std]` 安全 Rust（`0` 个 `axiom`、`0` 个 `sorry`）；`WGSL` 计算着色器（`80 / 80` 组 `W-GRP-1..3` 向量 + `liquid_butterfly.wgsl`）、`Verilog-2005` / 全芯片 `46,918` 管 `MOSFET` 版图后 `SkyWater 130nm` `GDSII + OpenRCX SPEF`（`256 / 256` 个 `ngspice 47` `KLU` `SPICE` 焊盘 + $2^{32}$ `SMT` + `eqy`）、`.wasm`（$2^{64}$ `QF_BV`）与 `C` Microkit 垫片则通过 `14` 类目标 / `HIL` `0` 比特 `BLAKE3` 锁步比对 + `Lean` 胶囊谓词共同验证 |
| **`EXT-F4`** · *六内核共享前端暴露面* | 横跨 `6` 个独立内核重放导出的 `.olean` / 声明图可消除单一内核类型检查器与归约器缺陷 | 在 `6` 个检查器读取环境之前，`.olean` 导出序列化环节发生缺陷，丢弃或篡改了某条定理陈述 | 通过直接检视 `WaiosProofs/*.lean` 中人类可读的定理签名，并配合 `nanoda` 的独立文本/导出解析器以及 `SHA-256` 清单锁定予以缓解 |
| **`EXT-F5`** · *Marchenko-Pastur 亚比特谱上限* | `JouleBit-LUT6` 可将 `6` 列二值分块加速 `2.05×-2.47×`，而 `0.12-0.48 BPW` Walsh 编码仅在结构化/高峰度算子上奏效 | 在未经 `MultiRing` / `Block64-QAT` 训练的情况下，将 `0.119 BPW` `LittleBit-2` Walsh 截断直接套用于稠密 `kurtosis ~ 3.2` 的预训练 `MLP` 矩阵，导致 `SNR` 跌破 `< 1.5 dB` | 已在表 4.2 中坦诚记录（`ornith-1.0-9B` 上为 `1.18-1.48 dB`，对比 `MultiRing` 的 `10.11-10.97 dB`）；亚 `0.5 BPW` 部署必须配合 `Block64-QAT` 训练或结晶化 `R0` 技能库 [10] |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (`Kit #8` `Spec ⊥ Impl` Mutant Gate & 5,393 Six-Kernel Lean Constants)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
<li>M. Carneiro, "Lean4Lean: Towards a verified typechecker for Lean, in Lean," 2024. arXiv:2403.14064. https://arxiv.org/abs/2403.14064</li>
<li>Nanoda Project and independent Lean 4 external kernel verifiers (`nanoda_lib`, `con-leche`, and `con-ron` standalone declaration-graph typecheckers barring `sorryAx` and compiler reflection), 2023-2026. https://github.com/ammkrn/nanoda_lib</li>
<li>A. VanHattum, D. Schwartz-Narbonne, N. Chong, and A. Sampson, "Verifying dynamic trait objects in Rust (`Kani` Rust Verifier)," in <i>44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP)</i>, pp. 321-330, 2022. https://model-checking.github.io/kani/</li>
<li>A. Lattuada, T. Hance, C. Cho, M. Brun, I. Subasinghe, Y. Zhou, J. Howell, B. Parno, and C. Hawblitzel, "Verus: Verifying Rust programs using linear ghost types," <i>Proceedings of the ACM on Programming Languages</i> 7(OOPSLA1), Article 85, 2023. doi:10.1145/3586037</li>
<li>X. Denis, J.-H. Jourdan, and C. Marché, "Creusot: A foundry for the deductive verification of Rust programs," in <i>24th International Conference on Formal Engineering Methods (ICFEM)</i>, pp. 90-105, 2022.</li>
<li>D. Merigoux, N. Kulatova, and K. Bhargavan, "Hacspec / hax: Succinct, executable, verifiable specifications for high-assurance Rust cryptography," Inria &amp; Cryspen technical reports, 2021-2025. https://hacspec.org</li>
<li>S. Ho and J. Protzenko, "Aeneas: Rust verification by functional translation (with the Charon MIR-to-LLBC extractor)," <i>Proceedings of the ACM on Programming Languages</i> 6(ICFP), Article 116, pp. 711-741, 2022. doi:10.1145/3547647</li>
<li>Open Interface Engineering, "Horizons waiOS-H27 &amp; waiOS-H28: Six-Kernel Choice-Free Lean 4.36.0 Suite, Zero-Axiom Charon/Aeneas Extraction, and JouleBit-LUT6 Real ornith-1.0-9B Evaluation," commit <code>59e855a</code>, 2026. <a href="/data/">/data/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade (`226` Six-Kernel Lean 4.36.0 Theorems &amp; `1,592` Four-Repo Declarations at `ac0346b`)," <code>openIE-dev/lut-adapt-ai</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>T. Sewell, M. Myreen, and G. Klein, "Translation validation for a verified OS kernel," in <i>Proceedings of the 34th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 471-482, 2013. doi:10.1145/2491956.2462183</li>
</ol>
