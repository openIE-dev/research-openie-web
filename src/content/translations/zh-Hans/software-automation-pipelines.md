---
title: "面向软件开发与维护的计算机自动化流水线"
deck: "揭示为何以面向人类的词元循环接口（“AI 编程”）来命名软件自动化会犯下范畴谬误：对比基于完全已知指令集架构（ISA）的开普勒式函数形式与第谷式语料观测表，并将 64 元 Universal Coding Basis（UCB）、亚毫秒级 Lux 设计门槛、暗灯软件工厂与残余计算基底利用率融为一体。"
lang: "zh-Hans"
source: "software-automation-pipelines"
complete: true
---

<div id="pipelines-for-computer-automation-of-software-development-and-maintenance" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。交互式桥接：[/automation-pipelines/](/automation-pipelines/)。配套研究：[Universal Coding Basis（`UCB v2.0.0 @ 26f9f2a`）](/papers/universal-coding-basis/) · [理想语言推导（`Study #35`，`candidate L*_φ`）](/papers/ideal-language-derivation/) · [《三体解决方案》](/papers/three-body-solution/) · [残余计算基底利用率（Residual Fabric Utilization）](/papers/residual-fabric-utilization/) · [公式化精通与代码加仿真梦境推演（`Study #33`）](/papers/formulaic-mastery-dreaming/) · [语言星图（The Language Constellation）](/constellation/) · [引导式实验 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [复现套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93`（`/threebody`）](https://scholar.askdavidc.ai/threebody)。数据与代码：[research.openie.dev/data/](/data/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

当代讨论往往将自动化软件工程称为“AI 编程（AI coding）”，以一种面向人类的交互*接口*（自回归词元生成循环）来命名整门学科，而非以真正的工程*目标*（实现软件创建与多年期软件维护的自动化）来命名。这一框架犯下了根本性的范畴谬误。不同于人类自然语言以及生物大脑（一种内部指令架构尚未完全明确的未知基底），每一门编程语言最终都会下降（lower）到**完全已知、低熵且由人类工程设计的指令集架构（`ISA`：`x86`、`Arm`、`RISC-V` 及其可枚举的运行模式）**之上。表面语言只是由历史偶然因素塑造成形的、通往同一间已知房间的不同门户；在软件系统的整个生命周期中，将第 `2` 次直至第 $n$ 次变更反复送入统计词元采样器，让其从语料共现统计中重新推导 `for` 循环与状态转移语义，无异于把第谷·布拉赫（Tycho Brahe）愈发稠密的星体观测表误当作约翰内斯·开普勒（Johannes Kepler）的椭圆函数方程。一旦规范的函数形式（`P = (S, E, \delta, D, \lambda)`）得以确立，新增的语料克隆只用于微调先验参数，而已解决的工作则直接在硬件查找能耗下限处执行，从而让高阶生成式搜索（`FormJEPA` 与前沿提议者）在真正开放的非语言前沿上证明其焦耳开销的价值：**如何利用物理计算基底**（调度、并行化、共享内存并发冒险、缓存一致性、跨时钟/时间域交互，以及全新的算法/数据流架构，测绘于 [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。

通过综合外部文献实证测量与经过自检的 Open Interface Engineering 参考实现（提交 `258cbb11` 处的 `openIE-dev/rce`、[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) 与 [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/)（`candidate L*_φ`）中**提交 `26f9f2a` 处的 `openIE-dev/universal-coding-basis` `UCB` / `N64 v2.0.0`（`24` 个 `#![no_std]` `#![forbid(unsafe_code)]` crate、`350` 门实测语法且 `0` 个 `SemanticGenerator` 残差，以及 `24 / 24` 项开放标准闭环：`ucb-hourglass v1.0.0`、`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、`ucb-standards v1.3.0 @ c8c3f22`、`ucb-substrate v1.4.0 @ ab428fa`、`ucb-silicon v1.5.0 @ 1531882`、`ucb-quantum v1.6.0 @ 09e0b85`、`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` `BondWord(u32)` 与附带 `/data/threebody-v2-0-conformance.json` 及 `/data/landauer-v3-40.jsonl` Fleming-Wallace `selected23` 的 `ucb-threebody v2.0.0 @ 26f9f2a`）**、**`cleanroom/spec v1`**、`Lux` `lux-gate`、**`JouleDB v0.40.0`（`@ 0ecbd2c`）**、**`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 个模型上下文协议（`MCP`）工具，[`/threebody`](https://scholar.askdavidc.ai/threebody)）**、**`MathGround v82.0.0`（`@ 741afa4`，人机界面（`HMI`）`10.6`，`512` 个 `MCP` 工具、`1,032` 个支柱、`356` 轮波次、`81` 道门槛、`570` 项六内核 `Lean 4.36.0` 证明）**、**`Wateringhole v0.91.0`（`@ 320bea83`，`221` 个工具 / `204` 个 `MCP` 工具 / `102` 个应用）**、**`Pattern-Lang` Wave 9（每字节 `1.8377` 比特）**，以及 `openIE-dev/openie-research-experiments` 套件 `#1` 至 `#25` [51, 52]），我们记录了主导自回归流水线中一种鲜明的饱和不对称性：前沿词元循环在有提示、由人类定位的缺陷基准测试上接近 `70%` 高段至 `90%` 高段的解决率，但在无提示的全代码库隐藏缺陷扫描中仅能恢复约 `4.7%`，同时消耗相当于单轮对话 `1,000` 至 `1,200` 倍的词元量，其中约 `85%` 的会话流量耗费在反复重读静态代码库上下文上。纵观完整的八阶段软件生命周期，从 `64` 元最小基底核（**`UCB v2.0.0 @ 26f9f2a`**，`24` 个 crate：`512 / 512` 上下文隔离语义变异体击杀、`0` 大语言模型（`LLM`）词元下跨 `20` 个工作区的无提示软件工程（`SWE`）全仓扫描（`SWE-sweep`）`100%` 自动修复、`6` 条零公理 `Lean 4.36.0` 最小描述长度（`MDL`）`17,920` 位最优性定理、`350` 门 `#![no_std]` 实测 Tree-sitter 语法且 `0` 个 `SemanticGenerator` 残差、通过 `6 / 6` 个 `#![no_std]` 低级借用演算（`LLBC`）/`Form` $\to$ `Lean 4.36.0` 零公理提取内核实现 Cleanroom `182` 行 `failure-classes.csv` 中全部 `4` 类下腰部缺口闭环的 **`ucb-hourglass`**、`4,352` 位 `[u64; 68]` Kulisch 精确电气与电子工程师协会（`IEEE`）`754` `binary64` 超累加器、在 `ARM64`（`64` 位 Arm）、`x86-64`、64 位精简指令集计算机（`RISC`-V）整数/乘法（`RV64IM`）与 `Wasm32` 之外新增 WebGPU 着色语言（`WGSL`，`80 / 80` 组向量）的 `5` 目标下降编译、`11`-`ISA` `{32b, 64b} ×` 最低有效字节（`LSB`）与最高有效字节（`MSB`）线格式对等一致 + `T6-FfiSliceCap`、`48` 断点单级存储（`SLS`）`0` 撕裂提交崩溃原子性 + `seL4` `128 µJ` 零写入守恒、**`ucb-cospan v1.1.0`** 的国际单位制（`SI`）余跨度契约 + `Vest` 线编解码器 + WebAssembly 接口类型（`WIT`）线性句柄 + `JouleContract v0.8.0`、**`ucb-fabric v1.2.0`** 的 `R1`-`R5` 物理计算基底认证 + 亚 `16 ms` 编辑期语言服务器协议（`LSP`）+ `R-PRICE-1` 纯轨分流器门槛、**`ucb-standards v1.3.0` + `ucb-substrate v1.4.0`** 的 `24 / 24` 项开放标准闭环 + `11` 表面 `JouleTable` 绑定、**`ucb-silicon v1.5.0`** 的 `fpos` `HardwareGraph` + 第 6 阶段 `Liquid Silicon` `9 / 9` 零比特漂移目标 + 16 通道手表存储体（`VAULT16`）`64` 千字节（`KB`）六输入查找表（`LUT6`）静态随机存取存储器（`SRAM`）、**`ucb-quantum v1.6.0`** 的量子故障距离证明校验 + 后布局 `46,918` 晶体管模拟波形签核 + `64` 位针尖木马反驳（`x == 734_921_107`）+ `300` 开尔文 Landauer 倍数效能（$E / (b \cdot k_B T \ln 2)$）及 `8` 层键合律（`strata_mask(composed) == strata_mask(a) | strata_mask(b)`）、**`ucb-dreaming v1.7.0 @ d1e96a2` + `v1.8.0 @ 37af56b` + `ucb-arrive v1.9.0 @ ee516a5`**（`256 B` 紧凑打包 `BondWord(u32)` 端口-效应接口字、`144 / 144` 成键变异体击杀、`270 / 270` 语言星图到达闭环、`144 / 144` 份 `Landed(m, L)` 往返收据、`4` 个零公理 Lean `4.36.0` 成键/到达模块）+ **`ucb-threebody v2.0.0 @ 26f9f2a`**（与表 4 `21` 门 `selected21` 并列的 Fleming-Wallace 几何平均 Landauer `v3` `selected23`、Felleisen 宏可表达性核心、跨越 `265/34/232` 周期栈的三体解决方案（`TBS`）-`F1..F6`、`apm:128` $d=6$ 置换码、`Pelagos` 三路 McNemar 及整数 `picture-dct/2` 验证）、`400 / 400` 个 `cleanroom/spec v1` `canon_json` 浮点向量，以及 `16 / 16` 个遗留通用商业导向语言（`COBOL`）/`Fortran`/`C89`/过程语言结构化查询语言（`PL-SQL`）重放提升器）和 `~309 µs/屏幕` 的零模型 `Lux` 用户界面（`UI`）设计门槛（`94.3%` 确定性自动修复），到 **`JouleDB v0.40.0`（`@ 0ecbd2c`，`67` 种格式通用二进制内容寻址存储（`CAS`）、`FastLanes-1024`、简洁范围过滤器（`SURF` / `SuRF`）、`RoaringBitmap32`（提速 `20.62×`）、`3` 表变更数据捕获（`CDC`）数据库流处理器（`DBSP`）连接同步、`DenseBranch` 在事务处理性能委员会（`TPC`）-H 比例因子 `1.0` 下仅 `298.9 ms`（几何均值 `1.50×`，`8` 项直接胜出）且在比例因子 `10.0` 下达几何均值 `1.34×`（`DenseBranch` `1.52 s`，斩获 `Q18: 0.91×` 胜出）、`20.9k` 每秒事务数（`TPS`）下 `8 / 8` PostgreSQL 18（`PG18`）联机事务处理（`OLTP`）全胜，以及 `132` 个 `MCP` 工具）**与 **`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 个 `MCP` 工具，[`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric) 与 [`cospan`](https://scholar.askdavidc.ai/cospan) 观测台、`13` 套软件开发工具包、`398 / 398` 项 Chrome DevTools Protocol（`CDP`）校验）**，同一条不变量同时支配着语义可靠性与总拥有成本：*我们不是在建造一张更大的第谷观测表，而是在将已验证的状态转移结晶为规范形式与纳焦耳级查找，并将生成式搜索严格限定在真正的残余空白处*。

**通俗阐释**

1. **开普勒椭圆对比第谷星表：** 用更多参数和更多 GitHub 文件不断放大代码生成神经网络，就像第谷·布拉赫在没有轨道方程的情况下记录越来越密集的行星点位表。由于每一门编程语言最终都运行在 **`100%` 已知、由人类设计的计算机芯片（`x86`、`Arm`、`RISC-V`）** 上，在第 `#2` 次直至第 `#1,000` 次修改时仍用统计猜词去重新猜测循环或账本检查的含义，属于典型的范畴谬误：把整门学科按聊天界面（“AI 编程”）而非工程目标来命名。
2. 当前的词元循环助手在人类缺陷报告已经指明故障文件时表现出色，但在无提示情况下会漏掉超过九成的代码库隐藏缺陷（召回率约 `~4.7%`），让 `99.5%` 的注入逻辑错误溜过共享上下文测试，在 `36%` 的生成界面上破坏团队 `UI` 设计系统，并且在占据软件总成本 `60%-80%+` 的维护阶段每次编辑都从零开始。
3. 将 `12,117` 门编目语言（[`/constellation/`](/constellation/) 与[`研究 #35` `candidate L*_φ`](/papers/ideal-language-derivation/) 中 `855 / 855` 活跃 Linguist 闭环、`350` 门实测语法）与 `64` 元 **Universal Coding Basis（`@ 26f9f2a` 处的 `UCB / N64 v2.0.0`，`24` 个 `#![no_std]` crate、`24 / 24` 项开放标准、`BondWord(u32)` 端口-效应成键，以及 `ucb-threebody` `300` 开尔文 Landauer `v3` `selected23`）**、`~309 µs/屏幕` 的 **Lux** 确定性设计门槛（`94.3%` 自动修复）、**`cleanroom/spec v1`** 硬件分流器收据（`400 / 400` 个规范浮点向量）、**`Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 个 `MCP` 工具，[`/threebody`](https://scholar.askdavidc.ai/threebody)）+ `JouleDB v0.40.0`**（`@ 0ecbd2c`，`67` 格式 `CAS`、`FastLanes-1024`、`SuRF`、`RoaringBitmap32` 提速 `20.62×`、`TPC`-H 比例因子 `1.0` `298.9 ms` 及比例因子 `10.0` `1.34×`、`8 / 8` `PG18` `OLTP` 全胜、`132` 个 `MCP` 工具）形态搜索、**`MathGround v82.0.0`**（`@ 741afa4`，`HMI` `10.6`，`512` 个 `MCP` 工具、`1,032` 个支柱、`356` 轮波次、`81` 道门槛、`570` 项六内核 `Lean 4.36.0` 证明）+ **`Wateringhole v0.91.0`**（`@ 320bea83`，`221` 个工具 / `204` 个 `MCP` 工具 / `102` 个应用）+ **`Pattern-Lang` Wave 9**（每字节 `1.8377` 比特）以及 Reality Code Engine（`RCE`）`6` 档位级联结合起来，可将第 `2..n` 次修改转化为 `9.17 nJ` 的查找，从而把学习型世界模型（`FormJEPA`）与公式化代码加仿真梦境推演（[`Study #33`](/papers/formulaic-mastery-dreaming/)、[`Lab #19`](/tutorials/?lab=lab-19-formulaic-dreaming-lut)、[`Lab #22`](/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding)、[`Lab #23`](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)、[`Kit #25`](/replication/#ucb-v2-0-threebody-arrive-lstar) 及 Cleanroom [`/physical/`](https://cleanroom.openie.dev/physical/) 已验证机器人心智 + [`flowRS`](https://cleanroom.openie.dev/flowrs/) 硬件门槛）留给真正开放的硬件调度、并发与物理控制前沿（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 术语与证据标签

<ul id="terms">
<li>AI, LLM, SFT, RL：人工智能、大语言模型、监督微调与强化学习</li>
<li>GRPO, DAPO, GSPO：群组相对策略优化（Group Relative Policy Optimization）、解耦裁剪与动态采样策略优化（Decoupled Clip and Dynamic Sampling Policy Optimization）与群组序列策略优化（Group Sequence Policy Optimization），均为面向多步代码与推理轨迹的结果驱动后训练算法</li>
<li>JEPA, VICReg, EMA, MPC, FedAvg：联合嵌入预测架构（Joint-Embedding Predictive Architecture）、方差-不变性-协方差正则化、指数移动平均目标编码、模型预测控制与联邦平均（Federated Averaging）</li>
<li>SMT, SAT, CEGIS, SyGuS, DRAT：可满足性模理论、布尔可满足性、反例引导归纳综合、语法引导综合，以及删除归结非对称重言式（Delete Resolution Asymmetric Tautology）子句证明证书</li>
<li>AST, LST, CFG, IR, SSA, HLDS：抽象语法树、无损语义语法树、上下文无关文法（或在注明处指控制流图）、中间表示、静态单赋值，以及高级数据结构（Mercury 编译器中间表示）</li>
<li>RCE, EARS, VSA, PPD, RAG：Reality Code Engine、需求语法简易方法（Easy Approach to Requirements Syntax）、向量符号架构、按区分计价收据协议（`scholar-jouledb-ppd/1`）与检索增强生成</li>
<li>LSP, DAP, IDE, CLI, API, JSON, XML, UTF, CRUD, CoW：Language Server Protocol、调试适配器协议（Debug Adapter Protocol）、集成开发环境、命令行界面、应用程序编程接口、JavaScript 对象表示法、可扩展标记语言、Unicode 转换格式（`UTF-8`）、增删改查有状态操作与写时复制（copy-on-write）</li>
<li>WASI, LLVM, MLIR, CIRCT, RTL, LUT, FPGA, SRAM, DRAM, HBM, NVMe, EDA：WebAssembly 系统接口、底层虚拟机编译器基础设施（LLVM）、多级中间表示、电路中间表示编译器与工具、寄存器传输级、查找表（`LUT6`）、现场可编程门阵列、静态随机存取存储器、动态随机存取存储器、高带宽内存、非易失性内存主机控制器接口规范与电子设计自动化</li>
<li>ISA, ARM64, RV64IM, ELF64, SIMD, GPU, CPU, NPU, MCU：指令集架构、64 位 Arm 架构、64 位 RISC-V 整数/乘法配置集、64 位可执行与可链接格式、单指令多数据、图形处理器、中央处理器、神经网络处理器与微控制器单元</li>
<li>RAPL, TI, DC, VDD, MSS, SYS, VIN, PASS：运行平均功率限制片上能量计数器、Texas Instruments（`INA3221`、`INA238` 与 `INA260` 电流分流监测器）、直流电、供电轨（`VDD_GPU`、`VDD_CPU_SOC_MSS`、`VIN_SYS_5V0`、`VIN`），以及漂移门槛通过状态</li>
<li>IETF, RFC, COSE, OTLP, SHA, BLAKE, JCR, ML-DSA：互联网工程任务组、请求评议文档（`RFC 9052`）、CBOR 对象签名与加密（`COSE_Sign1`）、OpenTelemetry 协议、安全哈希算法（`SHA-256`）、`BLAKE3` 密码学哈希、焦耳密码学收据（`JCR-1 v1.2`），以及基于模格的数字签名标准（`FIPS 204 ML-DSA-44`）</li>
<li>ISO, IEC, GAO, CISQ, O&amp;M, SPC, TCO, IP：国际标准化组织、国际电工委员会（`ISO/IEC 14764`）、美国政府问责署、信息与软件质量联盟、运行与维护（运维）、统计过程控制、总拥有成本与知识产权</li>
<li>IEA, TWh, MW, kW, Wh, FAIR, METR, RCT, SWE, ARC, AGI, LTCB, BM25, FP32, INT8, Q16, Q32, PD, VM, LoC, PR, CI, CD, OS：国际能源署、太瓦时、兆瓦、千瓦、瓦时、基础 AI 研究团队（FAIR）、模型评估与威胁研究机构（METR）、随机对照试验、软件工程基准（`SWE-bench`、`SWE-sweep`）、抽象与推理语料库（`ARC-AGI-3`）、通用人工智能、大型文本压缩基准、Best Matching 25 词法检索、32 位浮点数、8 位整数、定点格式（`Q16.16`、`Q32.32`）、保护域、虚拟机、代码行数、拉取请求、持续集成、持续交付与操作系统</li>
<li>UCB, UCB1, N64, BOND, TBS, SURF, HMI, PEC, ZNE, DICE, TMR, EM, IOMMU, OTOC, IDCT, DCT, JPEG, BP, CAUGHT, PARI, GP, FORM, MDL, WIT, WCET, SDF, CDC, SI, AP2, SD, JWT, SPRT, TSN, QoS, DMA, BUF, GAP, EXTRACT, GPUREAL, FFI, PARTITION, LLBC, MIR, CBMC, WGSL, GRP, LSB, MSB, WAIOS, SLS, ZC1, RW, OFPN, VOPR, RLS, SQL, PG18, PL, CAS, LOTUS, DBSP, JOIN, SYNC, TPC, SF, OLTP, TPS, CDP, MCP, SDK, UI, W3C, DTCG, WCAG, EAA, EU, A2UI, OASIS, SARIF, SCIP, SOC2, COBOL, FORTRAN, ANSI, JCL, KB, LUT6, VAULT16, CBOR, JCP, UEFI, MMIO, SKY130A, LRAT, RUP, RAT, DEM, CNF, QIR, PPM, MOSFET, BSIM4, SPICE, SPEF, GDSII, KLU, BFT, HVX, QCM6490, QF, BV, PRNG, CUBA, LIF, SYNS65302, MIH, HTTP, PLZ22, CAD, CBF, FDM, SAP-F1：Universal Coding Basis（`@ 26f9f2a` 处的 `UCB / N64 v2.0.0`，`24` 个 `#![no_std]` crate、`350` 门实测语法及 `24 / 24` 项开放标准：`ucb-hourglass v1.0.0`、`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、`ucb-standards v1.3.0 @ c8c3f22`、`ucb-substrate v1.4.0 @ ab428fa`、`ucb-silicon v1.5.0 @ 1531882`、`ucb-quantum v1.6.0 @ 09e0b85`、`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` 与 `ucb-threebody v2.0.0 @ 26f9f2a`）、其 `128 B` 二进制法定人数信封、`64` 元最小基底核、`BondWord(u32)` 组合式接口证伪器家族（`BOND-F1..F5`）、三体解决方案证伪器家族（`TBS-F1..F6`）、简洁范围过滤器（`SuRF`）、人机界面（`HMI 10.6`）、概率误差抵消（`PEC`）、零噪声外推（`ZNE`）、双互锁存储单元（`12T DICE`）、三模冗余（`TMR`）、电迁移（`10-Yr EM`）、输入输出内存管理单元（`IOMMU`）、乱序关联子（`OTOC`）、离散余弦逆变换（`IDCT`）、离散余弦变换（`DCT`）、联合图像专家组（`JPEG`）、置信传播（`Relay-BP`）、已捕获证伪状态（`CAUGHT`）、PARI/GP 数论代数系统、符号演算系统 `FORM`、最小描述长度（`17,920` 位 `OpenIE.BasisOptimality`）、WebAssembly 接口类型（`own<R>`/`borrow<R>`）、最坏情况执行时间、Lee-Messerschmitt 同步数据流、跨时钟域转换与变更数据捕获、国际单位制、智能体支付协议（`AP2`）与选择性披露 JSON Web Token（`SD-JWT`）、Wald 序贯概率比检验、时间敏感网络（`QoS` 门控窗口）、直接内存访问缓冲区（`DMA-BUF`）、Cleanroom 下腰部缺口类别（`EXTRACT`、`GPUREAL`、`FFI`、`PARTITION`）、低级借用演算、Rust 中级中间表示、C 有界模型检验器（`Kani`）、WebGPU 着色语言（`W-GRP-1..3`）、最低/最高有效字节端序、单级存储（`WAIOS-SLS-ZC1`）、读写权限、每节点单一形式 Prolly-Merkle 版本控制系统、视图戳操作复制（Viewstamped Operation Replication）集群仿真器、行级安全、结构化查询语言、PostgreSQL 18（`PG18`）与过程语言（`PL/SQL`）、通用二进制内容寻址存储（`67` 格式 `JouleDB v0.40.0`）、语义关系级联算子（`LOTUS SEM_CASCADE`）、数据库流处理器增量连接同步（`DBSP_JOIN_SYNC`）、事务处理性能委员会（`TPC-H` 比例因子 `SF = 1.0` 与 `SF = 10.0`）、联机事务处理（`20.9k TPS`）、Chrome DevTools 协议（`398 / 398` `CDP`）、模型上下文协议、软件开发工具包、用户界面、万维网联盟、设计词元社区组、Web 内容无障碍指南（`WCAG 2.2`）、欧洲无障碍法案与欧盟机械法规（`EU 2023/1230`）、Google Agent-to-UI（`A2UI 1.0`）、结构化信息标准促进组织、静态分析结果交换格式（`SARIF 2.1.0`）、Sourcegraph 代码智能协议、系统与组织控制 2 型认证、通用商业导向语言、公式翻译语言、美国国家标准学会（`ANSI C89`）、作业控制语言、千字节、六输入查找表（`VAULT16` `64 KB` 手表 `SRAM`）、简明二进制对象表示、焦耳上下文协议、统一可扩展固件接口、内存映射输入/输出、SkyWater `130 nm` 代工 PDK（`SKY130A`）、线性消解非对称重言式（`LRAT`）、反向单位传播（`RUP`）、消解非对称重言式（`RAT`）、探测器误差模型（`DEM`）、合取范式（`CNF`）、量子中间表示（`QIR`）、泡利乘积测量（`PPM`）、金属氧化物半导体场效应晶体管（`BSIM4` `SPICE` 瞬态模型）、标准寄生参数交换格式（`OpenRCX SPEF`）、Graphic Data System II 光掩模（`GDSII`）、Clark Kent LU 稀疏求解器（`KLU`）、拜占庭容错（`BFT`）、Qualcomm `QCM6490` Hexagon 向量扩展（`HVX`）、无量词定长位向量逻辑（`QF_BV`）、伪随机数发生器（`PRNG`）、基于电流的漏电积分发放（`SynSense Xylo SYNS65302` 上的 `CUBA-LIF`）、多索引哈希（`MIH`）、超文本传输协议（`HTTP`）、Pattern-Lang Wave 9 无损编解码器（`PLZ22` `1.8377 bpb`）、计算机辅助设计（`openIE CAD`）、控制屏障函数、公式化梦境推演精通（`Study #33`），以及软件自动化流水线证伪器前缀（`SAP-F1` 至 `SAP-F11`）</li>
</ul>

本文中的每一个内外部定量数值均携带来源认识论标签，且凡陈述能量之处，均严格归入四类彼此正交、绝不跨边界相加的遥测等级之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

| 标签 | 认识论范围 |
|---|---|
| **推演预测（Projection）** | 建立在明确陈述的增长或采纳假设之上的前瞻性预测或情景推演 |
| **厂商报告（Company-reported）** | 由厂商声明、未经独立外部审计的运营指标、基准测试得分、定价表或容量数据 |
| **监管备案（Filed）** | 公开监管文件（如 Form 10-Q 或 Form 10-K）中经审计或法定的披露数据 |
| **文献报告（Literature / Reported）** | 外部研究者在其自身基准测试平台上报告的同行评审或预印本实证发现 |
| **实测（Measured）** | 来自可复现公开研究产物（OpenIE 代码仓库收据标为 `Signed Provenance · Self-Checked`）的确定性计数、计时或能量读数。能量数值严格区分 `measured_j`（在满足 `Falsifier 6 <= 5.0%` 空闲漂移约束下的外部物理直流轨分流器，如 NVIDIA Jetson AGX Thor 上的 `TI INA3221` 或 AMD Kria KV260 上的 `TI INA260`）、`reported_j`（片上/操作系统硬件能量计数器，如 Linux `powercap` `RAPL` 或 Apple Silicon `IOReport`）、`est_j`（解析单位成本常数，如 `~1 µJ` 查找对比 `~5,000,000 µJ` 冷提议）以及 `unmetered`（标记为 `board_metered: false` 的计数或形式化证明） |

---

<div id="1-goal-reframing--automation-first-intelligence-as-means" class="anchor-alias" aria-hidden="true"></div>

## 1. 目标重构：自动化优先，智能作为手段

软件开发与软件维护本质上是结构化产物上的状态转移问题。在步骤 $t$，代码仓库 $R_t$ 面临一项工程义务 $\Sigma_t$：实现新规范、修复回归缺陷、跨依赖项迁移接口，或者在运行时故障发生之前揭示潜伏的不变量违例。一条自动化流水线将 $(R_t, \Sigma_t)$ 映射为受准入谓词 $C(R_{t+1}, \Sigma_t) \in \{0, 1\}$ 门控的候选状态转移 $R_{t+1}$，期间消耗能量 $J_t$，并承担逃逸缺陷风险 $\epsilon_{\text{esc}} = \Pr[\text{semantic fault}(R_{t+1}) \mid C(R_{t+1}, \Sigma_t) = 1]$。

当产业界与学术界基准测试将这门学科框定为“AI 编程”时，它们把*工程目标*（对 $(R_t, \Sigma_t) \mapsto R_{t+1}$ 实现可靠、低能耗的自动化）坍缩成了某一种特定的*实现机制*（从自回归条件分布 $p_\theta(w_k \mid w_{<k}, R_t, \Sigma_t)$ 中采样表面语言词元 $w_1, \dots, w_T$）。在这一框架之下：

1. **一切非生成式机制看起来都像是围绕模型打的补丁。** 类型系统、`SMT` 求解器、语法掩码、`e-graph` 重写以及内容寻址技能缓存，被当作清理词元幻觉的临时脚手架，而不是一等计算引擎。
2. **重复性工作反复支付首次探索成本。** 尽管针对公开软件语料库的实证研究表明，GitHub 上约 `70%` 的文件是既有文件的克隆或近似克隆（`Literature / Reported`，Lopes 等人 [1]），无状态词元循环在处理第 $10,000$ 个任务时，依然像处理第 $1$ 个任务那样从原始文本重新推导语法、变量绑定与控制流。
3. **语法熵伪装成推理难度。** 同一个算法用 Rust、Python、C++、COBOL 或 Verilog 表达时，迫使表面词元生成器去掌握数以百计不携带任何额外状态转移信息的标点、关键字与库约定。

将目标重构为**软件开发与软件维护的计算机自动化**，能够恢复架构上的对称性。计算机智能由此成为跨越六类候选基底的模块化设计变量：

- **自回归表面词元模型**（采用 `SFT` 与基于结果的 `RL` 训练的稠密及混合专家 Transformer），
- **规范隐空间世界模型**（在 $\alpha$ 不变 De Bruijn 程序结构上运行的非生成式 `JEPA` 预测器，如 `FormJEPA` [18]），
- **演绎与约束综合器**（`SyGuS`、`CEGIS`、`SMT`/`Z3` 以及等式饱和 `e-graph` [9, 10, 11]），
- **有界神经符号混合系统**（语法掩码提议者、求解器剪枝搜索、语义 `LST` 重构配方 [15, 16, 17]），
- **带多语言表面投影的确定性状态机 `Form`（形式）**（`RCE` $P = (S, E, \delta, D, \lambda)$、`/constellation/`、[`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/)，以及 `@ 26f9f2a` 处横跨 `24` 个 `#![no_std]` crate、`350` 门实测语法、`ucb-threebody` `selected23` 与 `24 / 24` 项开放标准的 `64` 元 `Universal Coding Basis` `UCB / N64 v2.0.0` [19, 20, 51]），以及
- **向下编译的查找级联与公式化代码加仿真梦境推演**（`Mixture of Limits` / `lut-adapt`、`Pattern-Lang` Wave 9 `PLZ22` `1.8377 bpb`、`MathGround v82.0.0` `@ 741afa4` `HMI 10.6` `512` 个 `MCP` 工具 / `1,032` 个支柱 / `356` 轮波次 / `81` 道门槛 / `570` 项六内核 `Lean` 证明、`Wateringhole v0.91.0` `@ 320bea83` `221` 个工具 / `204` 个 `MCP` / `102` 个应用、9 级 `Avalanche`，以及横跨 Cleanroom [`/physical/`](https://cleanroom.openie.dev/physical/) 已验证机器人心智 + [`flowRS`](https://cleanroom.openie.dev/flowrs/) 硬件门槛的 `Study #33` `LLM < World Model < Formula < Compute < Searchable World < LUT` [21, 22, 52]）。

<div id="11-the-kepler-vs-tycho-approach-difference-the-known-destination-category-error-and-where-generative-capacity-earns-its-cost" class="anchor-alias" aria-hidden="true"></div>

### 1.1 开普勒与第谷的方法论差异、“已知终点”范畴谬误，以及生成式能力在何处值得其能量代价

三项基础性澄清将本研究计划与“更好的提示词 / 更大的编程模型”工程路线区分开来：

1. **方法论差异（开普勒的函数椭圆对比第谷的观测表）。** 我们不是在建造一张更稠密的第谷·布拉赫观测表，而是在寻找函数椭圆。向 `LLM` 增加参数量、上下文长度或合成轨迹，只会造出一张更稠密的第谷表：在训练语料凸包内部实现更高精度的插值，但在稀疏区域依然会触发自信的幻觉，因为权重*本身就是*分布。相比之下，将 `350` 门（经 `ucb-fabric`、`ucb-quantum`、`ucb-dreaming`、`ucb-arrive` 与 `ucb-threebody` 由 `270 -> 286 -> 302 -> 318 -> 334 -> 350`）实测 Tree-sitter 语法（`855 / 855` 活跃 Linguist 双向闭环，`270 / 270` 语言星图到达闭环）提升（lift）穿过 `census v1` 的 `131` 个表层语法名称（[`/constellation/`](/constellation/) 中间映射表，与 [`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/) 明确区分）直抵 `64` 个正交计算生成元（`UCB / N64 v2.0.0 @ 26f9f2a`，已在 `10` 条 `Lean 4.36.0` 零公理定理 + `4` 个 `UCB` `Lean 4` 模块中证明为 `17,920` 位 `MDL` 极小，[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)），追求的是规范的函数关系：**一旦经过验证的函数 `Form` 覆盖了某类工程义务，新增的语料克隆便几乎不再提供增量价值（仅用于微调成本先验），且永远无需重新学习**。
2. **“AI 编程”的范畴谬误（已知的工程 `ISA` 对比未知的生物大脑）。** 将这门学科命名为“AI 编程”，是把面向人类的交互方式（自回归词元循环）误当成了被自动化的对象本身。人类自然语言对接的是人类大脑，那是一种内部指令架构尚未被完全形式化的未知生物基底。编程语言则截然相反：**每一门编程语言的终点都是一台 `100%` 已知、低熵、由人类工程设计的指令集机器（`x86`、`ARM64`、`RISC-V`、`Wasm32` 及其可枚举的架构模式）**，它只能执行规范明确定义的指令。多达 `12,117` 门的表面语言之所以存在，源于偶然的历史、组织与人机工程学因素（1950 年代没有 `C#` 是出于历史原因，而不是因为双稳态硅晶体管需要如此）：它们只是通往同一间已知房间的不同门户。既然终点 `ISA` 可枚举且路径焦耳数可测量，在软件第 `2` 次至第 $n$ 次变更时每次编辑都让模型从词元共现中统计式地重新推导 `for` 循环与整数语义，就是典型的范畴谬误。
3. **什么仍然真正开放：残余计算基底利用率（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。** 认为“表面语言向已知 `ISA` 的下降编译”在原理上已经闭合，绝*不是*声称整个软件工程已被完全解决；恰恰相反，它精准分离出了更高档位（`G3` `FormJEPA`、`G4` 本地搜索与 `G5` 前沿/人类升级）真正值得其能量开销的非语言前沿：**物理计算基底究竟如何被使用**。跨异构核心调度、并行分块分解、共享内存竞态条件、缓存一致性流量、跨时钟/频率/时间域交互，以及尚未被枚举的新型算法或数据流架构，横跨了无法靠暴力穷举覆盖的组合空间。在我们的级联中，学习模型从不猜测表面标点符号；它们提议*已知*原语的新颖调度与组合，由确定性重放及竞态/不变量门槛裁决准入（`0` 逃逸误准入），且每一项通过验证的调度都会永久结晶进 `G0`（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。

每一条流水线均在相同的四个物理与形式化维度上接受评估：(i) 语义可靠性（$\epsilon_{\text{esc}}$），(ii) 跨整个代码库的无提示缺陷发现能力，(iii) 需要人类工程师提供的残余规范熵，以及 (iv) 在长任务跨度上每次获准状态转移所消耗的能量 $J$（`measured_j`、`reported_j` 或明确标注的 `est_j`）。

![对比四类软件自动化流水线架构在输入上下文、随机表面积、验证门槛及重复任务焦耳缩放上的示意图：自回归词元循环、纯符号综合、有界神经符号混合，以及确定性形式加语言星图 6 档位级联。](/figures/software-automation-pipelines/pipeline-taxonomy.svg)

*图 1. 四类软件自动化流水线的架构对比。能够在长期维护中存续扩展的流水线，都会在确定性准入门槛与规范查找复用之后极力压缩无约束随机生成的运行时表面积。另提供 [PNG 副本](/figures/software-automation-pipelines/pipeline-taxonomy.png)。*

---

<div id="2-operational-anatomy-and-saturation-asymmetry-of-the-dominant-autoregressive-pipeline" class="anchor-alias" aria-hidden="true"></div>

## 2. 主导自回归流水线的运行解剖与饱和不对称性

<div id="21-four-operational-layers-of-autoregressive-code-automation" class="anchor-alias" aria-hidden="true"></div>

### 2.1 自回归代码自动化的四个运行层

当前主流的“AI 编程”技术栈作为一套四层工业流水线运行，其训练与推理阶段始终与浮点数据中心吞吐量紧密耦合：

| 运行层 | 2025-2026 年主导机制 | 经验缩放或成本信号 | 认识论标签与来源 |
|---|---|---|---|
| **1. 数据集** | 公开源代码仓库（约 `70%` 文件级克隆重复）、教师到学生合成轨迹，以及容器化单元测试执行沙箱 | GitHub 每年合并 `518.7M` 个拉取请求；由容器退出码过滤的合成奖励轨迹 | `Literature / Reported` [1]；`Company-reported` [23] |
| **2. 训练序列** | 自回归预训练 $\to$ 指令/差异补丁 `SFT` $\to$ 针对测试框架的基于结果与多轮智能体 `RL`（`GRPO`、`DAPO`、`GSPO`） | 后训练将算力重心从静态下一词元交叉熵转移到百万次轨迹采样（rollout）的沙箱容器执行 | `Literature / Reported` [24, 25] |
| **3. 受功率约束的算力** | 受散热与电网并网约束的超大规模 GPU/加速器集群 | 前沿训练算力需求每年增长约 `4-5×`，最大单次训练支出每年增长约 `2.4×`；全球数据中心用电量从 `~415 TWh`（2024 年）$\to$ `~945-950 TWh`（2030 年） | `Literature / Reported` [2]；`Projection`（IEA [3, 4]） |
| **4. 运行时词元循环** | 运行迭代式“读取-提议-测试-重试”循环的 IDE 插件、CLI 外壳与后台云智能体 | 智能体编程消耗单轮对话约 `~1,000-1,200×` 的词元量（不同运行间波动高达 `30×`）；会话中约 `~85%` 的词元耗费在重读输入上下文上；简单文本提示中位能耗为 `0.24 Wh`（`864 J`），而智能体推理消耗高出数百至数千倍 | `Measured`（`8` 个模型，SWE-bench Verified，Bai 等人 [5]）；运营商 `Measured` / `Projection` [4, 26] |

第 4 层直接衍生出两项结构性瓶颈：

1. **二次方至线性的上下文重读膨胀。** 由于自回归循环跨会话不保有任何持久化的规范程序状态，每一次工具调用（`grep`、文件读取、测试回溯栈、重试差异补丁）都会把原始 UTF-8 文本重新追加进提示词窗口。Bai、Huang 与 Wang [5]（在 `SWE-bench Verified` 上跨八个前沿及开放权重模型的 `Measured` 结果）表明，智能体编程消耗的词元数约为代码对话的 `1,000` 至 `1,200` 倍，约 `~85%` 的会话成本耗费在反复预填充（prefill）输入上下文而非发出补丁词元上，而且燃烧更多词元并不会单调提升补丁准确率。
2. **与算力绑定的运行时运营成本。** 2025 年年中至 2026 年年中之间的公开监管备案与厂商定价转型，无需援引投机性市场预测便已记录了无状态推理循环的运营后果：独立编辑器外壳从固定席位订阅制改价为透传式 API 词元计费（`Company-reported` [6, 7]），超大规模云运营商在报告每月超过 `>3.2 quadrillion`（$3.2 \times 10^{15}$）词元吞吐量的同时披露了数十亿美元的季度权益法算力亏损（`Filed` 与 `Company-reported` [8, 27]），而独立的智能体编程运行框架则接连并入拥有自有算力的模型实验室或云运营商，以获取受补贴的推理容量。只要第 $N$ 个任务依然燃烧与第 $1$ 个任务相同的预填充与解码焦耳数，运行时软件维护就会永远受制于加速器的瓦时消耗。

<div id="22-prompted-saturation-vs-unprompted-repository-discovery-asymmetry" class="anchor-alias" aria-hidden="true"></div>

### 2.2 有提示饱和与无提示代码库发现之间的不对称性

仅在已局部化、由人类提供提示的缺陷基准测试上评估自回归流水线，会掩盖*有提示修复*与*无提示维护发现*之间一道严峻的能力断崖：

| 基准测试范畴 | 提供给系统的定位信息 | 2026 年代表性恢复率 | 结构性瓶颈 | 标签与来源 |
|---|---|---|---|---|
| **有提示单问题修复**（`SWE-bench Verified` / 精选子集） | 由人类撰写的缺陷报告，点明故障症状、调用栈回溯或目标模块 | 顶尖多轮运行框架处于 `70%` 高段至 `90%` 高段区间 | 窄条件搜索 $H(\Delta R \mid \text{issue})$；当 `Spec` 与 `Impl` 共享上下文时极易对弱测试过拟合 | `Company-reported` 与 `Literature / Reported` [5, 28] |
| **共享上下文自证补丁**（`Kit #8` Arm A 朴素规范门槛） | 同一 LLM 上下文同时编写或挑选测试断言与候选补丁 | `199 / 200`（`99.50%`）个 AST 语义变异体被错误准入（变异体击杀率仅 `0.50%`） | 古德哈特规范博弈（Goodhart, 1975 [29]）：空洞或重言式检查放行了损坏的候选代码 | `Measured`（`Signed Provenance · Self-Checked`，`@ d036b64`） |
| **无提示全代码库缺陷发现**（Meta FAIR `SWE-sweep` 级全仓审计） | 零问题提示；系统必须独立审计整个多文件代码库并找出真实隐藏缺陷，且不能引发误报洪泛 | 个位数 `~4.7%` 隐藏缺陷恢复率 | 上下文窗口碎片化、二次方级跨文件交互空间，以及缺乏规范的跨模块不变量 | `Literature / Reported` [30] |
| **资深维护者在熟悉仓库上的随机对照试验**（METR 开源开发者试验） | 成熟代码仓库上的真实维护任务（`n = 246` 项任务，`16` 名开发者） | 使用 AI 助手后任务完成速度变慢 `19%`（`2026` 年后续队列被作者标记为受混杂因素影响/不可靠信号） | 人工审查、提示词引导与微妙缺陷清理耗时超过了原始草稿生成速度收益 | `Literature / Reported`（Becker 等人 [31, 32]） |

从形式化角度看，一份人类问题提示相当于提供了外部预言机线索，将搜索空间从 $O(|R|^2)$ 级别的跨模块交互坍缩到了仅包含少数几个文件的邻域 $B_\varepsilon(r_0) \subset R$。而当尚无人类察觉或定位该缺陷时（这恰恰是主导生产环境软件维护、安全审计与依赖演进的真实常态），在滑动文本窗口上进行无状态词元采样便会同时遭遇召回率崩塌（`~4.7%`）与误报膨胀。

![双面板数据图。左面板：基准饱和不对称性，展示有提示局部化 SWE-bench 修复处于 75% 至 95% 区间，对比无提示全代码库 SWE-sweep 缺陷发现仅 4.7%，以及朴素共享上下文变异体存活率高达 99.5%。右面板：跨 1 至 50,000 次重复任务的双对数累积能量轨迹，对比无状态自回归词元循环与经 G0 查找摊薄的一次性重放门控综合（基于 Jetson AGX Thor INA3221 measured_j 与 Linux RAPL reported_j）。](/figures/software-automation-pipelines/amortization-and-gap.svg)

*图 2. 左图：有提示问题解决与无提示全代码库缺陷发现之间的不对称性，以及共享上下文对比 `Spec ⊥ Impl` 的变异体逃逸率。右图：跨任务跨度 $N$ 的累积动态能量缩放（`@ 258cbb11` 处 Jetson AGX Thor `TI INA3221` 上的 `measured_j` 与解析 `est_j` 参考曲线，绘制于互不相加的独立坐标轴上）。另提供 [PNG 副本](/figures/software-automation-pipelines/amortization-and-gap.png)。*

---

<div id="3-survey-of-alternative-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 3. 替代性自动化流水线综述

在引入规范 `Form` 级联之前，第 3 节先综述编程语言、形式化方法与神经符号系统研究中发展起来的五条替代性软件自动化技术谱系。

<div id="31-five-non-monolithic-pipeline-families" class="anchor-alias" aria-hidden="true"></div>

### 3.1 五大非单体流水线家族

1. **纯演绎与归纳综合（`SyGuS`、`CEGIS` 与等式饱和）。**
   经典程序综合从形式化规范机械地推导出具体实现：演绎精化通过保持语义等价的规则变换规范；`CEGIS`（Solar-Lezama 等人 [10]）在候选生成器与有界 `SAT`/`SMT` 反例预言机（`Z3`，de Moura 与 Bjørner [33]）之间交替迭代；`SyGuS` 将候选程序限制在显式语法之内 [9]；等式饱和（`egg`，Willsey 等人 [11]）则在 `e-graph` 内部紧凑表示指数级数量的代数重写，随后提取最小代价项。
   - *优势*：`0%` 语法或类型幻觉；在可判定片段内具备精确可靠性。
   - *边界*：缺乏学习得到的结构先验时，一旦超过数十个 AST 节点便会发生组合爆炸，且需要人类在前期投入高昂精力编写完整的形式化规范。

2. **主动式神经符号混合系统（将神经提议者降级置于符号结构之后）。**
   近期的混合架构将神经网络严格限制在符号宿主内部提议紧凑选项：
   - *求解器剪枝搜索（`Gordian` 类架构）*将约束传播与死分支剪枝委托给确定性求解器，而非依赖自回归思维链展开，在结构化综合与推理工作负载上实现了 **`91%-96%` 的词元削减**（`Literature / Reported` [15]）。
   - *自动机与模式约束解码（`SchemaGuard` / `Outlines` / `llguidance`）*将上下文无关文法或 JSON/类型模式编译为确定性有限状态机或下推自动机词元掩码，在生成期间直接施加于对数几率（logits），将结构有效性提升至 **`100.0%`，而无约束 JSON 模式提示的结构/模式失败率约为 `~23%`**（`Literature / Reported` [16]；本地复现的 `Kit #8` Arm D 同样将浪费的语法/类型词元从 `298,175` 降至 `0`，并将 Zen 5 `RAPL` `reported_j` 降低 `45.22×`）。
   - *构建期编译型 AI（Build-phase Compiled AI）*严格在构建/编译期离线调用神经综合，生成确定性解析器、数据映射器或策略表，经一次性静态验证后，在运行时以零模型调用执行。
   - *确定性无损语义树（`LST`）重构（`Moderne` / `OpenRewrite`）* [17] 将跨多仓库代码库表示为附带类型属性且保留格式的语法图；确定性配方（recipes）在数百万行代码上执行确定性的框架迁移与安全补丁，仅使用小型有界模型来挑选配方或填写参数。

3. **海量生成加过滤（`AlphaCode` 谱系）。**
   `AlphaCode`（Li 等人 [12]）通过对每道赛题采样 $10^4$ 至 $10^6$ 个候选程序、利用编译与示例执行进行过滤并对行为等价类聚类，展示了竞赛级编程综合能力。由于在部署期采样数百万个全长词元补全每解决一题都要耗费兆焦耳级能量，独立的推理期过滤如今已大体被吸收进训练期 `RL`（`GRPO`/`DAPO`）之中，由执行过滤器在离线阶段为采样轨迹打分。

4. **纯符号执行与有界模型检测（`KLEE`、`CBMC`）。**
   符号执行引擎（Cadar 等人 [13]）用符号位向量替换具体输入，并沿着由 `SMT` 求解的可行分支条件分叉执行状态。尽管它在有界循环内部的无提示局部崩溃与断言发现上颇具成效，但纯符号执行在面对重度堆分配或浮点代码库时，仍会遭遇指数级路径爆炸（关于分支深度 $b$ 呈 $O(2^b)$ 增长）、环境系统调用建模缺口以及求解器超时。

5. **以大语言模型充当形式化器（面向证明助手的自动形式化）。**
   自动形式化流水线提示神经模型将自然语言文档字符串或遗留源代码翻译为 `Lean 4`、`Rocq`/`Coq`、`Dafny` 或 `Verus` 证明义务，并借助证明内核拒绝无效证明（Cunha [14]）。内核检查彻底消除了*证明*幻觉（保证 `Impl` 可靠性），但却将失效表面完全转移到了*规范*翻译之上：一旦形式化器发出了空洞为真的前置条件（`false -> P`）或遗漏了边界子句，证明内核所核准的定理便会偏离用户的真实意图。

<div id="32-comparative-summary-and-empirical-design-invariant" class="anchor-alias" aria-hidden="true"></div>

### 3.2 对比总结与经验设计不变量

| 流水线家族 | 随机运行时表面 | 语义可靠性保障 | 无提示发现能力 | 重复任务成本轨迹 |
|---|---|---|---|---|
| **自回归词元循环** | 上下文读取、定位、差异补丁生成与测试编写 `100%` 随机 | 无内生保障；依赖既有单元测试（`Kit #8` 共享上下文朴素规范下变异体逃逸率达 `99.5%`） | 低（无提示全仓 `SWE-sweep` 上约为 `~4.7%` [30]） | 每次运行均承受平坦的 $O(T_{\text{ctx}})$ 词元预填充 + 解码开销 |
| **海量生成加过滤** | 单任务并行生成 $K \gg 1$ 个随机补全 | 仅靠示例测试等价类聚类 | 无（依赖问题提示词 + 示例输入输出） | 除非折叠进离线 `RL`，否则运行时焦耳开销恶化 $K \times$ 倍 |
| **纯符号 / 演绎**（`SyGuS`、`KLEE`、`egg`） | `0%`（确定性求解器 / `e-graph` / 符号状态分叉） | 在已建模语义上可靠；受限于循环展开深度或可判定理论 | 在局部断言/崩溃路径上高；受困于 $2^b$ 路径爆炸 | 除非规范化为重写表，否则每次编辑均需重新求解 |
| **有界神经符号混合**（`Gordian`、`SchemaGuard`、`Moderne` `LST`） | 大幅收窄（求解器剪枝下仅余 `4%-9%` 残余词元；`LST` 中仅用于配方选择） | `100%` 语法/模式有效性；确定性 AST 配方语义 | 中等（跨 `LST` 代码库的规则目录模式扫描） | 较原始词元循环低 `10×-25×`；一旦编译为配方即完全确定 |
| **大语言模型充当形式化器**（`Lean 4` / `Verus` / `Dafny` 自动形式化） | 规范 + 证明脚本的词元生成 | *相对于所声明规范*具备 `100%` 证明内核可靠性；易受规范空洞性影响 [14] | 低（除非配以全代码库不变量挖掘） | 证明检查按模块摊薄；规范翻译仍受限于模型开销 |

纵观全部五条谱系，同一条**经验设计不变量**同时支配着可靠性与能效：

> **随机表面最小化不变量（Stochastic Surface Minimization Invariant）。** *凡能在软件维护中可靠扩展的流水线，均极力压缩无约束随机生成的运行时表面积：将学习模型严格限定在上下文隔离确定性门槛之后的冷启动提议或隐空间搜索引导上，并将获准的状态转移结晶为规范的确定性表示。*

---

<div id="4-inverting-the-premise--constellation-rce-standards-bridge-and-morphic-memory" class="anchor-alias" aria-hidden="true"></div>

## 4. 反转前提：语言星图、RCE、标准桥接与形态记忆

Open Interface Engineering 架构没有把自回归文本生成器放在软件维护的中心再围绕其输出强行修补静态检查，而是将整个技术栈彻底反转：**规范的确定性结构居于中心**，表面编程语言成为双向投影，独立的门槛在产生副作用之前强制裁决准入，而学习型世界模型（`FormJEPA` 与前沿提议者）仅在尚未覆盖的冷启动残余部分上运行。

<div id="41-the-language-constellation-constellation--surface-diversity-as-projection" class="anchor-alias" aria-hidden="true"></div>

### 4.1 语言星图（`/constellation/`）：作为投影的表面多样性

自回归代码模型把 `12,000+` 门人类编程、查询、硬件描述与配置语言当作彼此独立的词元分布。而[语言星图（The Language Constellation）](/constellation/)（提交 `258cbb11` 处的 `openIE-dev/rce/competence-catalog`）从实证上检验了截然相反的假说：

- **编目 `12,117` 门语言（实时交互图谱中渲染 `12,067` 个节点）**，合并自八大公开整理注册表（`PLDB`、`GitHub Linguist`、`Pygments`、`Wikipedia`、`Esolangs`、`Hyperpolyglot`、`Rosetta Code` 与 `Wikidata`），并严格遵守显式诚实契约：尚未完成语法解析摄入的语言绝不捏造任何虚构的熵值或覆盖率数值。
- **以 `100.0%` 具名节点覆盖率与 `0` 个 `SemanticGenerator` 残差实测 `350` 个（经 `ucb-fabric`、`ucb-quantum`、`ucb-dreaming`、`ucb-arrive` 与 `ucb-threebody v2.0.0 @ 26f9f2a` 由 `270 -> 286 -> 302 -> 318 -> 334 -> 350`）Tree-sitter 与领域语法前端**，投影穿过 **`census v1` 的 `131` 种表层构造名称**（`structure::CONSTRUCTS`，涵盖表达式、结构化控制流、模块、代数类型、并发原语以及按位/序列化操作，并在 [`Study #35`](/papers/ideal-language-derivation/) 中与 `64` 个 `N64` 编译器生成元及推导核心 `candidate L*_φ` 明确区分）。实测的语法表面与核心构造之比（$N/C$）量化了在推理开始之前规范归一化剥离了多少语法糖：Go `1.75`、Python `1.77`、TypeScript `2.44`、Rust `2.56`、C++ `3.38` 以及 Lean `4.15`（`Measured`，`Signed Provenance · Self-Checked`）。
- **零漂移多语言留出验证（`24 / 24` 段逐字原样 Rosetta Code 代码片段）。** 在提交 `258cbb11`（`src/rosetta.rs`）处，`24 / 24` 段第三方 Python、Rust 与 C 实现全部确定性地提升为规范 `Stmt` 形式；为 `10` 个算法各准入一份规范实现后，即可通过无名称行为键在 `G0` 直接解决全部 `20 / 20` 种跨语言拼写变体，同时诚实地将 `4 / 4` 个留出算法（`collatz_steps`、`digit_sum`）标记为未覆盖的新颖缺失（`0` 次误命中）。
- **由硬件能力直接导出的指令下降（`RISC-V`）。** 直接从形式化 `RISC-V` 位向量语义枚举指令序列，并通过穷举 `XLEN` `4/8` 验证加有界采样匹配行为，可将 `popcount` 从基线 `clang -O2` 的 `28` 条指令坍缩为 `1` 条，将 `ctz`（统计末尾零个数）从 `12` 条指令坍缩为 `1` 条，把编译器目标标志转化为确定性的硬件能力查找。

<div id="42-reality-code-engine-rce-and-the-6-gear-thermodynamic-cascade" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Reality Code Engine（`RCE`）与 6 档位热力学级联

在表面投影之下，[Reality Code Engine](/papers/rce/) 将每一项获准的计算表示为确定性状态机**形式（Form）**：

$$
P = (S, E, \delta, D, \lambda)
$$

其中 $S$ 是显式带类型的状态空间，$E$ 是输入事件字母表，$\delta: S \times E \to S$ 是纯函数、全定义且确定性的状态转移函数，$D$ 是仅追加的 `SHA-256` 哈希链式持久化事件日志，$\lambda$ 则是输出投影。由于当前状态正是 $\delta$ 在 $D$ 上的精确折叠（fold），跨 `10,500` 条事件流与 `6` 类执行目标的重放呈现出 `0` 次状态或输出分歧（`Measured` [19]）。

`competence-catalog`（`@ 258cbb11`）没有把每一次请求都发往十亿级参数模型，而是通过严格按能量成本排序的 **6 档位热力学级联**来解析输入的规范：

| 级联档位 | 核心机制 | 经审计的准确率 / 覆盖率（`@ 258cbb11` / `@ f87d6af2`） | 物理分流器 `measured_j`（Jetson AGX Thor `INA3221`） | 片上计数器 `reported_j` | 解析模型 `est_j` |
|---|---|---|---|---|---|
| **`G0` · 规范查找** | 无标识符 De Bruijn `SHA-256` / `BLAKE3` 签名与 `DNULLMM1` mmap 查找 + `CapSandbox` 运行时 | `CapSandbox` 中 `1,280 / 1,280`（`100.0%`）标准库算子（无特权下 `1,279 / 1,280`）；`0 / 500` 次 $\alpha$ 重命名碰撞 | **`9.17 nJ` 净动态** / `0.164 µJ` 总计（`150M` 次查找，`0.21%` 漂移 `PASS`） | `1.77 µJ`（`DNULLMM1`）至 `39.19 µJ`（M5 Max `IOReport`）/ `107.44 µJ`（Zen 5 `RAPL`） | `1 µJ`（`est_uj` 收据下限） |
| **`G1` · 确定性重写** | 代数范式规则、`RCE-VC` 项切分与 `split_workspace` 跨文件依赖闭包 | `52 / 52` 项 `RCE-VC v0.2.0` 测试（`@ d05887df`）；在 `0` 次模型调用下闭环 `111 / 151`（`73.5%`）项修复阶梯任务 | 未设置（`RCE-VC` 测试台标为 `board_metered: false`） | 每 `100k` 单元准入 `317-365 µJ`（`69.7-73.6 µs`，M5 Max `L3`） | `10-100 µJ`（`est_j`） |
| **`G2` · 求解器与 E-Graph** | 等式饱和（`e-graph`）、`CEGIS` 见证插值与 4 片段可判定等价性 | 在多项式、有理函数、指数/对数与 $\tan(\theta/2)$ 三角函数片段上精确成立；`50 / 50` 项 `DRAT` 3-SAT 见证检查 | 每次 4 产物主权编译 `59.84 µJ` 净动态 / `1,102.81 µJ` 总计（`3.04%` 漂移 `PASS`） | 每次完整 `rce check` 为 `49.04 mJ`（M5 Max）；链接 `librce_rt.rlib` 的 `rustc -O3` 为 `2.81 J`（削减 `20.07×`，Zen 5 `RAPL`） | `10^3-10^5 µJ`（`est_j`） |
| **`G3` · 规范世界模型** | 4 节点联邦 `HierFormJepa` + `RepoFormJepa`（`VICReg` + `EMA` $\tau = 0.96$）在重放门槛下引导 `MPC` + `CEGIS` | 有效秩 `23.99 / 24.0`；`96 / 96`（`100.0%`）未见留出综合；`35 / 35` 个多语言调用图模块；`0` 次误准入 | 每次冷启动 `RepoFormJepa` 综合 **`0.357 J` 净动态** / `3.619 J` 总计（`0.00%` 漂移 `PASS`；较 `G0` 净动态高出 **`38.9M×`**） | `FormJEPA-v1` 为 `474.8 mJ`（$k=16$，`RAPL` 核心）；`FormEBM-v2` 为 `47.09 mJ` | `500,000 µJ`（`0.5 J` `est_j`） |
| **`G4` · 本地量化 / 三值模型** | 重放门槛之后的紧凑整数 / `LUT6` 辅助本地 `0.5B-35B` 模型（`AirMoL`、`Ternary-Bonsai-2-27B`、`Qwen 3.6 35B-A3B`） | 单次尝试 `H15` 达 `27 / 40`；`BigCodeBench v0.1.3` 达 `90.62%`（`0.0%` 损坏提交） | 跨 `300` 次查询 `Zipf(0.85)` 流总耗能 `13.27 J`（较冷 `Inkling-2-Mini` 的 `396.27 J` 低 `29.86×`，Thor `@ 6a22dee`） | 本地 `35B` 冷修复提议为 `84.25 J`（M5 Max `IOReport`） | `5,000,000 µJ`（`5 J` `est_uj` 参考常数） |
| **`G5` · 前沿升级** | 多轮检查器引导的前沿提议者（`H15-Iterative`，`max_turns = 5`），严格仅在未覆盖缺失时调用，随后结晶入 `G0` | `40 / 40`（`100.0%`）残余闭环（`Claude Opus 5.5` 与 `Sonnet 5.5`，`0` 矛盾）；`Zipf(0.85)` 前沿调用削减 `16.67×` | 远端云墙面未计量（`measured_j = null`） | 仅含本地框架计数器；远端数据中心为 `unmetered` | 简单提示 `864 J` [26] 至智能体会话 `10^4-10^5 J`（`est_j` [4, 5]） |

这一级联的结构基础经过了 **`5,393` 个 Lean `4.36.0` 定理常量**的机器检查（提交 `f87d6af2` 处的 `openIE-dev/rce` 中跨 `T1` 至 `T63` 共 `1,264` 项源码声明，在隔离的 Linux `bubblewrap` 容器内获全部 **`6 / 6` 个独立证明内核**一致接受：`lean4lean`、`nanoda`、`con-leche --verified`、`con-ron --verified`、`leanchecker --paranoid` 与 `Lean v4.36.0`，且 `0` `sorry`、`0` `opaque`、`0` 失败），配合 **`2,221 / 2,236` 项通过的一致性测试**（`0` 失败），以及零 LLVM 依赖的 **4-ISA 主权编译器后端**，直接生成原生 `x86-64`、`aarch64`、独立静态 Linux `RV64IM` `ELF64`（在 `qemu-riscv64` 下 `20 / 20` 逐字节精确）与 `wasm32` 二进制文件 [18, 19, 34]。

<div id="43-four-structural-leverage-points-where-the-engineering-dent-lives" class="anchor-alias" aria-hidden="true"></div>

### 4.3 四个结构性杠杆点（“工程突破口所在之处”）

对照第 2、3、4 节，可以提炼出四个具体的工程杠杆点，每一个杠杆点如今既可在洁净室 `RCE` 栈中复现，也可通过 Apache-2.0 [标准桥接（Standards Bridge）](/standards/)（套件 `Kits #8`、`#9` 与 `#10` [35]）在主流 `Rust`、`Python`、`TypeScript`、`Wasmtime` 与 `OpenTelemetry` 代码仓库上直接复现：

1. **准入前故障检测与提前中止（`Kit #8` 与 `Kit #9`）。**
   当自回归智能体自行编写单元测试或与单元测试共享同一上下文时，古德哈特规范博弈 [29] 会产生空洞检查，放行 `199 / 200`（`99.50%`）个损坏的 AST 语义变异体（`Kit #8` Arm A `@ d036b64`，`Signed Provenance · Self-Checked`）。强制执行**上下文隔离（`Spec ⊥ Impl`）外加 `100%` AST 变异体击杀门槛**（`Arm C`，通过 `SPEC_VACUOUS_REFUSED` 拒绝弱规范），可将逃逸误接受率直接压至 **`0 / 200`（`0.00%`，精确 95% Clopper-Pearson 置信区间 `[0.0000, 0.0183]`）**。将该门槛与循环内上下文无关文法及类型词元掩码（`Arm D`）配对，可消除 **`100.0%` 的语法/类型浪费词元（`298,175 -> 0`）**，将语义误接受率保持在 `0 / 800`，使验证提速 **`44.19×`**（`570.5 µs -> 12.9 µs`），并将 AMD Zen 5 Linux `RAPL` `reported_j` 削减 **`45.22×`**（`55,337 µJ -> 1,223.7 µJ`）。在执行边界处，`Kit #9`（`wasm_gate_m3`，一个 `1,882 B`、`#![no_std]`、零 `WASI` 的 `Wasmtime 50.0.1` 切片隔离门槛）在 **`1.04 µs` 热态时间（`777.8 µJ` `RAPL` `reported_j`）** 内完成提交前检查，同时证明两个消耗完全相同的 `330,000,004` 单位 Wasm 燃料的内核在**物理 DRAM `RAPL` `reported_j` 上相差 `10.36×`**（`1.35 J` 对比 `14.00 J`），从而有力说明了为何除指令燃料之外还必须引入硬件分流器与能量计数器。

2. **结构记忆与形态记忆对比输入词元膨胀（`De Bruijn` + `Scholar × JouleDB`）。**
   为彻底消除耗费在重读静态源文件上的约 `~85%` 会话词元税 [5]，代码库记忆必须索引*规范行为与带类型主张*，而非原始标识符字符串：
   - *代码层（`E5-Scale` [34]）*：跨 `245` 个基础程序与 `500` 个经执行验证的语义变异体，无名称 De Bruijn 位置哈希实现了 **`0 / 500` 次 $\alpha$ 重命名缓存误命中**（而朴素 AST 标识符剥离会产生 `150 / 500` = `30.0%` 的误命中），避免了高出 **`167.8×`（`clang -O3`）至 `448.5×`（`rustc -O3`）** 的热缓存重编译 `reported_j`。
   - *规范与设计依据层（`Kit #10`，`Scholar v93 × JouleDB v0.40.0`，`Signed Provenance · Self-Checked`）*：`10,240` 位五轴角色正交向量符号**形态主张吸引域（Morphic Claim Basins）**（`scholar-jouledb-ppd/1`）以 **`74.90 µJ / 区分` 的 Linux `RAPL` `reported_j`** 索引架构断言、不变量与对立工程立场（在 $N = 2,048$ 时比 `BM25 + 384-d FP32` 向量扫描快 `13.30×` 且 `reported_j` 低 `12.89×`），将 `40,960 B` 吸引域全息图加 `61,374 B` 码本压缩至比 `3.82 MB` 多重索引**小 `37.29×` 的内存占用**；与此同时，**`JouleDB v0.40.0`（`@ 0ecbd2c`）**统一了 **`67` 种格式通用二进制内容寻址存储（`CAS`）**、**`FastLanes-1024`**、**`SuRF`（`SURF`）**、**`RoaringBitmap32`（提速 `20.62×`）**、**`3` 表 `CDC` `DBSP`（`DBSP_JOIN_SYNC`）**、`LOTUS SEM_CASCADE` 语义关系算子、`Extended RaBitQ` 量化向量搜索、**`TPC-H` `SF = 1.0` 仅耗时 `298.9 ms`（`DenseBranch` 几何均值 `1.50×`，`8` 项直接胜出）及 `SF = 10.0` 几何均值 `1.34×`（`DenseBranch` `1.52 s`，`16 / 22 < 2.0×`，`Q18: 0.91×` 胜出）**、**`8 / 8` `PG18` `OLTP` 全胜（`20.9k TPS`）**以及 **`132` 个 `MCP` 工具**（支持 `visionOS` + `.mcpb` + `7` 套 `SDK`），并与 **`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`）**（**`78` 个 `MCP` 工具**、实时 [`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric) 与 [`cospan`](https://scholar.askdavidc.ai/cospan) 观测台、**`13` 套多语言 `SDK`** 及 **`398 / 398` 项 `CDP` 校验**）以及 **`Wateringhole v0.91.0`（`@ 320bea83`）**（**`221` 个工具 / `204` 个 `MCP` 工具 / `102` 个应用**）协同工作。

3. **无提示差异浮现、`UCB / N64 v2.0.0`（`24` 个 Crate、`350` 门语法与 `24/24` 开放标准）全面闭环与亚毫秒级 `Lux` 设计门槛（`cleanroom/spec v1`）。**
   无提示缺陷发现之所以在词元循环中惨败，是因为隐藏错误往往潜伏在未成文假设相互碰撞的跨模块与设计到代码交接处 [36]。四项确定性机制可在*无需等待人类缺陷提示*的情况下主动浮现差异：
   - *最小基底核、`24` Crate `ucb-hourglass` / `ucb-cospan` / `ucb-fabric` / `ucb-standards` / `ucb-substrate` / `ucb-silicon` / `ucb-quantum` / `ucb-dreaming` / `ucb-arrive` / `ucb-threebody` 闭环与零词元 `SWE-sweep`（`UCB v2.0.0 @ 26f9f2a`，`24` 个 `#![no_std]` crate，[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）* [51]：将软件跨 `64` 个正交生成元分解（`8 × 8` `u64` 位掩码，覆盖 `0xffffffffffffffff` 的 `24` 个规范分子，并由 `6` 条零公理 `Lean 4.36.0` `OpenIE.BasisOptimality` 定理 + `2` 个 `Kani` 套件证明相比 $N \in \{65..68\}$ 具有 `17,920` 位 `MDL` 极小性）并与上下文隔离的 `EARS` 严苛测试配对，可击杀 **`512 / 512`（`100.0%`）**个语义 `AST` 变异体（拒绝全部 `64 / 64` 份空洞规范），在 **`959 µs` 内跨 `20` 个多文件工作区实现 `100.0%` 精确率与召回率**（以 `0` `LLM` 词元完成 `12 / 12` 项 `CoW` 自动修复），通过 `OFPN` Prolly-Merkle 树消除全部 `12 / 12` 个 Git `diff3` 假阳性冲突（`48 B` `FastCDC` 复用率达 `96.0%`），验证 `512` 个 `VOPR` 第 30 天故障种子 + `384 / 384` 个 `Cedar` 策略点，**闭环 Cleanroom `182` 行 `failure-classes.csv` 中的全部 `4` 类开放下腰部 `GAP` 缺口**（`EXTRACT`：`6 / 6` 个 `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` 零公理内核；`GPUREAL`：`4,352` 位 `[u64; 68]` Kulisch 精确 `IEEE 754` `binary64` 超累加器 + 第 `5` 主权目标 `WebGPU WGSL` 的 `80 / 80` 组向量 + `W-GRP-1..3`；`FFI`：`11`-`ISA` `{32b, 64b} × {LSB, MSB}` 线格式对等一致 + `T6-FfiSliceCap`；以及 `PARTITION`：`Cinder` `WAIOS-SLS-ZC1` `48` 断点 `0` 撕裂提交崩溃原子性 + `seL4` `128 µJ` 零 `RW`），**在 `ucb-cospan v1.1.0`（`@ a443296`）中校验跨组件余跨度契约**（在链接期拦截火星气候轨道器 `lbf·s -> N·s` 与阿丽亚娜 5 型溢出的 `7` 基本单位 `SI` 量纲/比例/包络余跨度、`Vest` 线编解码器拦截 `4 / 4` 类夹带、`WIT` 线性 `own<R>`/`borrow<R>` 句柄捕获 `4 / 4` 类缺陷、跨 `22` 个降级状态的 `JouleContract v0.8.0`、`wca.commit.v1` + Simon-Kadane + `AP2 SD-JWT` / `x402 v2`），**在 `ucb-fabric v1.2.0`（`@ 478b769`）中认证 `R1`-`R5` 计算基底平面**（Liu-Layland 向下取整 `ppb` + `Zephyr`/`seL4` + `1 kHz` `WCET` 提议者拒绝 `R1`、屏障纪元竞态证明器 `R2`、`64 B`/`128 B` 伪共享与 `SRAM` 存储体冲突分析器 `R3`、格雷码 `CDC` + `ISO/TS 15066` 与 `EU 2023/1230` 机器人单元认证 `R4`、Lee-Messerschmitt `SDF` + `22` 基底布局 + `4` 份 `Thor` `TI INA3221 != TI INA238` 分流收据 `R5`、`Q16.16` `HierFormJepa` `R-PROPOSER` 气闸、亚 `16 ms` 编辑期 `LSP`、`R-PRICE-1` / `R-BUDGET` / `R-DEPS` 纯轨分流器门槛），**在 `ucb-standards v1.3.0`（`@ c8c3f22`）+ `ucb-substrate v1.4.0`（`@ ab428fa`）中完成全部 `24 / 24`（`100%`）项 Transaction Science 开放标准闭环**（`7 / 7` 组无浮点/布尔/空值的 `JCR-1` `CBOR` 向量、`JouleSpec v0.3`、`JCP v0.3`、`JoulePlan v0.1`、`11` 表面 `JouleTable` 绑定、Cleanroom `Plant2`），**将验证推进至 `ucb-silicon v1.5.0`（`@ 1531882`）**（`fpos` `UEFI`/`seL4` `HardwareGraph`、第 6 阶段 `Liquid Silicon` `9 / 9` 零比特漂移目标、`VAULT16` `64 KB` `14` 存储体 `7,168` 槽位 `LUT6` 手表 `SRAM`、`SKY130A`/`UCIe 2.0`/`RaBitQ` 安全，以及 `400 / 400` 个 `cleanroom/spec v1` `canon_json` 浮点向量），**在 `ucb-quantum v1.6.0`（`@ 09e0b85`）中封存量子、后布局 `SPICE` 与 Landauer 层级键合门槛**（`wai-quantum` `DEM` 奇偶校验 `wai:fault-cnf/1` + 跨 `surface:3/z/3` $d = 3$ [`1,335` 步推导]、`bb:72/z/6` $d = 6$ [`4.7M`] 与 `bb:72/x/6` $d = 6$ [`4.1M`] 拒绝 `RAT` 步骤的 `#![no_std]` `RUP` `LRAT` 故障距离证书 + `QIR` `6` 算符 `PPM` 读取器；后布局 `46,918` 个 `MOSFET` `SkyWater 130 nm` `GDSII` + `OpenRCX SPEF` [`2,296` 条网络] `BSIM4` `ngspice-47 KLU` `SPICE` [`9,061 ps` 裕量，`43 pJ/vec` `est_j`]、`QCM6490` `HVX` `4×128 B` `DMA-BUF`、`5` 厂商 $f = 2$ `BFT` 法定人数 [`waiOS-H65` `43`-`PD` `seL4`，`20` 项 `Lean` + `6` 项 `Kani`] 与 `Bonsai-1.7B` `CEGIS`；`10,000` 样本 `PRNG` 模糊测试误放行的 `64` 位 `QF_BV` 针尖木马反驳 [`x == 734_921_107`] + `SynSense Xylo SYNS65302` `CUBA-LIF`；`joule-moq` `2×` 实时 `HTTP` 出口窗口、`MIH` `13` 表 `256` 位路由、`300` 开尔文 Landauer 倍数效能 $E / (b \cdot k_B T \ln 2)$ [$E \ge 0.5 \land F \ge 0.25 \implies 21$ 门表 4 `selected21`]、`8` 层键合律 `strata_mask(composed) == strata_mask(a) | strata_mask(b)` 与 $O(1)$ 增量到达重评分），并**横跨 `ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` 与 `ucb-threebody v2.0.0 @ 26f9f2a` 完成 Wave-15 全面闭环**（`FDM-6TIER-v1`、动态 `PEC`/`ZNE`、抗辐射 `12T DICE` + `TMR` + `10-Yr EM`、裸机 `DMA`/`IOMMU`、`300` 图分片 [`/data/dreaming-v1-7-conformance.json`](/data/dreaming-v1-7-conformance.json)；`11` 种分类上 `256 B` 紧凑打包 `BondWord(u32)`、`144 / 144` `BOND-F3` 变异体击杀、跨越 `Austral`/`Ezhil`/`Nadeshiko`/`Alusus`/`PARI/GP`/`FORM`/`Cadabra` 的 `270 / 270` 语言星图到达闭环、`144 / 144` 份 `Landed(m, L)` 往返收据、`4` 个零公理 Lean `4.36.0` 模块、`D410-D412` `bb:144` `Relay-BP` + `26 / 26` 个 `CAUGHT` `wai/falsify` 补丁 [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)；以及 `350` 门实测语法、Fleming-Wallace 几何平均 Landauer `v3` `selected23` [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)、Felleisen 宏可表达性核心、`TBS-F1..TBS-F6`、`apm:128` $d=6$ 置换码、`Pelagos` 三路 McNemar、qudit 稀疏 Weyl + 一维 `OTOC` + Glynn 玻色采样，以及 `D424` `picture-dct/2` 整数 `JPEG` `IDCT` [`252 / 253` top-1，`0 / 47` 假匹配] [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json)）。
   - *中立确定性设计控制平面（`Lux` `lux-gate`，`5` 个 Rust crate，`185 / 185` 项测试 + `ucb-surface v0.8.0`）* [51, 52]：针对提示生界面（prompt-to-screen）生成器中高达 `36%` 的 `AI` `UI` 设计系统违例率，`lux-gate` 在 **`~309 µs / 屏幕`、`0` 次 `LLM` 调用**下校验 `W3C DTCG` `JSON`、`DESIGN.md`、Figma、Penpot 与 `Google A2UI 1.0`（`zeroArbitraryHtml: true` + `95%` Wilson / Wald `SPRT`）输出，在干净基准界面上实现 **`0 / 50` 误拦截**，对缺陷界面实现 **`50 / 50` 全数捕获**、**`94.3%` 确定性自动修复**、跨 `7` 种视口的 `WCAG 2.2 AA/AAA` 与 `EAA` 对比度合规、`64 / 64` 项 `RLS` 本地优先同步探测，以及 `OASIS SARIF 2.1.0` `PR` 门槛。
   - *编辑期重放门控（`/constellation/` 中的 `src/editor_loop.rs`、`ucb-fabric` 编辑期 `LSP`）与静态跨模块检查（`GE-H6` [37]）*：在 `52` 次编辑的 Rust 原型轨迹与 `ucb-fabric` 亚 `16 ms` 编辑期 `LSP` 套件（`lsp_edit_time_zero_escaped_errors_verified = true`）中，缺陷编辑在编辑期即被当场拦截，`51` 次编辑通过 `G0` 查找解析（平均解析 `est_j` 为 `20.2 µJ`），**逃逸运行时错误为 `0`**；同时，校验显式 `Form` 清单可捕获 `130` 个注入跨模块接口故障中的 **`98.46%`**（$F_1 = 0.9922$，而单纯语法解析仅为 $0.1159$）。
   - *非仲裁者矛盾保留（`JouleDB` `non_arbiter = true`）*：形态吸引域完整保留全部 `128 / 128` 对对立立场（联合可分性达 `+61.18σ`，触发 `5` 枚 `truth.lock` 矛盾标志，签入 `579 B` `IETF RFC 9052 COSE_Sign1` 收据），使相互冲突的代码库不变量即刻浮出水面以供裁决。

4. **带不断萎缩神经残余的确定性主干（`lut-adapt v4.0 @ ac0346b`、`JouleOS waiOS-H65 @ db58d86 / 0166305`）。**
   在包含 $N$ 个任务的代码库任务流上，随着获准解不断结晶进入 `G0`-`G2` 层级，设 $f(n) \in [0, 1)$ 表示第 $n$ 个任务被此前已准入能力所覆盖的概率（在 Zipf($s$) 工作负载分布下，$f(n)$ 随库规模单调增长）。第 $n$ 步的期望能耗为：

$$
\mathbb{E}[J_n] = f(n)\,\bigl(J_{G0} + J_{\text{gate}}\bigr) + \bigl(1 - f(n)\bigr)\,\bigl(J_{\text{propose}} + J_{\text{gate}}\bigr)
$$

   严格保持各遥测等级正交分离（`TI INA3221 != TI INA238`，绝不跨不同分流芯片混加）：在 Jetson AGX Thor 物理 `TI INA3221` 直流分流器（`@ 258cbb11` 与 `ucb-fabric @ 478b769` 处的 `measured_j`）上，冷启动 `RepoFormJepa` 综合的 $J_{\text{propose}}$ 为 `0.357 J` 净动态（`357.26 mJ/act`，`3.619 J` 总计），而 $J_{G0}$ 仅为 `9.17 nJ` 净动态（`0.164 µJ` 总计），一旦获准结晶即可带来 **`38.9M×` 的动态 `measured_j` 骤降**。进一步向下编译后，`lut-adapt v4.0`（`openIE-dev/lut-adapt-ai @ ac0346b` [21]）在 `16` 体（bank）`64.00 KB` `VAULT16` `Beneš-LUT6` `SRAM` 金库内演示了 `183 / 183` 公开开发集切分与 `1,464 / 1,464` 多重扰动结晶 `ARC-AGI-3` 重放（`0` 源码窥探），在全部五个 `LTCB` 档位上夺得无损压缩 `#1` 并在 `1.00 GB` `enwik9` 上突破 `< 159 MB` 大关（`MoL-LTCB-CM11` 达 **`158.85 MB` = `1.2708 bpb`**），实现逐位精确的 **`36` 基底 `waiOS` 一致性**以及 **`226` 条 `lut-adapt` 六内核 `Lean 4.36.0` 定理**；与此同时，`JouleOS` **`waiOS-H65`（`@ db58d86` / `0166305`** [38]）在垃圾回收最小化的 **`3.81 MiB` `seL4` 镜像**内隔离了 **`43` 个保护域与 `3` 台虚拟机**（`1,323` 个 CapDL 对象、**`28` 道零写入被动门槛**、**跨 `12 / 12` 次双系统引导共 `744 / 744` 轮冷重启通过**、`0` 行 Ring-0 驱动/TLS/JSON/Ed25519 `LoC`、`QCM6490` 零拷贝 `DMA-BUF` `3` 图 `QnnContext` `2.09×` 加速 + `Alif E7` `10` 级 `Vela` + 硬件 `TSN` `QoS` 窗口，以及 **`115` 条 Quad-Stack / 共 `189` 条 `WaiosProofs` 无选择公理 `Lean 4.36.0` 证明**）。

---

<div id="5-the-software-factory-ai-to-ai-co-work-dark-long-working-agents-and-the-researchsearchcoding-triad" class="anchor-alias" aria-hidden="true"></div>

## 5. 软件工厂、AI 对 AI 协同工作、暗灯长时运行智能体与“研究-搜索-编码”三元组

将自动化从单次交互式编辑器建议扩展到工业级软件工程，会暴露出单轮基准测试所忽略的四个系统级运行范畴：(i) 多工位**软件工厂**，(ii) 跨专业智能体的 **AI 对 AI 协同工作**，(iii) 无人值守的**暗灯长时运行自主与编码智能体**，以及 (iv) **研究、搜索与编码**之间的闭环反馈。

![主权门槛优先软件工厂的架构示意图：展示研究、搜索与 AI 对 AI 二进制协同工作三元组如何驱动横跨 286 门语言星图语法、6 档位级联、零 LLVM 4-ISA 下降以及暗灯无人值守 G0 结晶的八阶段生命周期流水线，并与云端自回归词元工厂形成对照。](/figures/software-automation-pipelines/factory-lifecycle-sovereignty.svg)

*图 3. 横跨完整八阶段软件生命周期的主权门槛优先软件工厂系统架构，将“研究-搜索-编码”三元组、带类型二进制 AI 对 AI 协同工作、遗留语法提升与无人值守长跨度结晶融为一体。另提供 [PNG 副本](/figures/software-automation-pipelines/factory-lifecycle-sovereignty.png)。*

<div id="51-from-industrial-software-factories-to-lights-out-gate-first-production" class="anchor-alias" aria-hidden="true"></div>

### 5.1 从工业软件工厂到暗灯门槛优先生产

**软件工厂**（凭借标准化工具链、可复用的已验证子组件以及严格的检验工位将规范转化为可用软件）的工程愿景，最早可追溯至 1968 年北约（NATO）软件工程会议上的 Bemer 与 McIlroy [41]、日立软件工厂（Hitachi Software Works，1969 年）以及 Cusumano 对工业软件工厂的比较研究 [42]。2025-2026 年间，围绕自主 LLM 流水线再度兴起了“暗灯（dark）”或“熄灯（lights-out）”软件工厂概念，试图在一端接收自然语言工单，并在另一端无需人工代码审查直接合并拉取请求。

统计过程控制（`SPC`）清楚解释了为何*无门控的自回归词元工厂*会随着流水线深度增加而迅速退化。假设一座工厂串联了 $K$ 个顺序工位（需求分解、模式迁移、后端综合、API 接线、测试生成、部署脚本编写），且每个无约束随机工位各自独立地以概率 $\epsilon_1 = 1 - p > 0$ 引入一处微妙的语义缺陷。如果在每个工位边界处都缺乏独立的高检出力准入谓词，端到端无缺陷良率便会呈指数衰减：

$$
Y_{\text{ungated}}(K) = \prod_{i=1}^{K} (1 - \epsilon_i) \approx (1 - \epsilon_1)^K
$$

即便单工位可靠性乐观地达到 $1 - \epsilon_1 = 0.98$，一条包含 $K = 100$ 个工位的自主构建流水线也仅能产出 $0.98^{100} \approx 13.26\%$ 的无缺陷成品；而一旦工厂的单元测试也在同一模型上下文中协同编写（如 `Kit #8` Arm A 中高达 `99.50%` 的变异体逃逸率），损坏的子组件就会毫无察觉地一路流向下游。反之，**门槛优先确定性软件工厂（Gate-First Deterministic Software Factory）** 在*每一个*工位边界处插入上下文隔离准入（`Spec ⊥ Impl` + `100%` AST 变异体击杀门槛，在 `Kit #8` Arms C/D 中实现 `0 / 200` 与 `0 / 800` 逃逸变异体，并配以 `Kit #9` 中 `1,882 B`、`1.04 µs` 的 `wasm_gate_m3` 切片门槛），同时将获准的子组件结晶为内容寻址的 `G0` 模块（`@ 258cbb11` 处 `1,280 / 1,280` `CapSandbox` 标准库闭环）。缺陷在微秒之内即于第 $i$ 工位局部中止，绝不跨下游 $K$ 个阶段累积放大，且重复使用的工厂子组件直接在 `9.17 nJ`（`INA3221` 净动态 `measured_j`）的 `G0` 能耗下限处执行。

<div id="52-ai-to-ai-co-work--transcript-chatter-vs-thresholded-binary-quorum" class="anchor-alias" aria-hidden="true"></div>

### 5.2 AI 对 AI 协同工作：对话记录闲聊对比阈值化二进制法定人数

现代编程运行框架越来越多地将工作拆解给多智能体团队（规划者、检索者、编码者、测试编写者、安全审查者）。在传统框架中，**AI 对 AI 协同工作**直接采用人类可读的 `UTF-8` Markdown 或 `JSON` 聊天记录作为智能体间线上传输协议。这一设计带来了两项沉重的隐性税负：

1. **序列化与重复分词阻抗。** 正如 [*“AI”阅读人类语言*](/papers/ai-reads-human/) 跨 `34` 个工作负载与 `170` 个测量窗口所量化的那样（`Measured`，Apple Silicon `L2`/`L3` `reported_j` [43]），在每一次智能体跳转时把带类型的机器状态序列化为冗长的 `UTF-8` 文本、再解析并重新分词，相比零拷贝二进制帧要多耗费数个数量级的处理器时间与 `reported_j`，同时在 $M$ 个协作智能体之间成倍放大 `$O(M \cdot T_{\text{ctx}})$` 的上下文预填充膨胀。
2. **相关幻觉与古德哈特串谋。** 当协作智能体共享无约束的自然语言推理论证时，提议者富有说服力的思维链散文极易诱导下游评审智能体接受存在缺陷的前提假设。

反转 AI 对 AI 协同工作范式，需要用**阈值信号外部化与带类型二进制信封**取代聊天记录（[*通信工具雪崩*](/papers/communication-avalanche/) [22] 与 `Kit #9` [35]）：

- **零拷贝带类型线上传输信封**：智能体在 `FlatBuffers`（`161.0 B`，`0.65 µs` 无签名零拷贝读取）、`WAI1`（`128.0 B`，`76.8 µs`）或 `IETF RFC 9052 COSE_Sign1` 收据（`144.7 B`，较 `371.6 B` `JSON` 削减 `-61.1%` 线上字节数，Zen 5 `RAPL` `reported_j` 降低 `-5.1%`）内部交换规范 De Bruijn 哈希、反例见证与带类型状态差异。
- **事件驱动法定人数棘轮（`CTA-T1..T45` 与 `DES-10`）**：经跨 `45` 条六内核 Lean `4.36.0` 定理（`0` `sorry`）与 `5` 台硬件宿主机（`CTA-E4`）验证，阈值化事件驱动交接在 **Jetson AGX Thor `VDD_CPU_SOC_MSS`（`TI INA3221` `measured_j`）上以 `927.30 µJ / 边`** 执行，且实现 **`0` 次空轮询唤醒**。在包含 `10` 个专业阵营的 `DES-10` 综合基准测试（`CTA-E5`）上，结构化多智能体协同工作取得了 **`98 / 100` 的验证通过率，而任何单一专业阵营均不超过 `<= 49 / 100`**，相比无阈值广播循环实现了高出 **`9.26×` 至 `26.87×` 的 Thor `measured_j` 每焦耳相干性（Coherence-per-Joule）**，并将 **`measured_j` 交接开销降低了 `75,374×`**（`Measured`，`Signed Provenance · Self-Checked` [22]）。
- **严格角色正交性（`Proposer ⊥ Specifier ⊥ Gatekeeper ⊥ Memory`）**：协同工作的智能体绝不在共享散文中给自己的输出打分；提议者发出候选 `Form` 或补丁，独立的规范制定者发出经变异体检验的义务，确定性门槛返回二值裁决与极小反例，而形态记忆则忠实保留分歧（`non_arbiter = true`）。

<div id="53-dark-long-working-autonomous-agents-and-coding-agents" class="anchor-alias" aria-hidden="true"></div>

### 5.3 暗灯长时运行自主智能体与编码智能体

无人值守的**暗灯自主编码智能体**（承担数小时乃至数天跨度的代码库迁移、持续模糊测试与自动修复战役或通宵功能实现的后台工作进程）之所以在无状态词元循环中屡屡溃败，源于三重叠加原因：

1. **上下文窗口腐化与前缀投毒。** 随着工具输出、栈回溯与失败补丁在数百轮交互中不断堆积，注意力信噪比急剧恶化。在受控双峰流压力测试（`lut-adapt` `LA-36` [21]）中，小型自回归模型（`uLM-28M` 至 `Qwen3-0.6B`）遭遇了 **`93.75%` 的前缀投毒准确率崩塌**，而仅占 `5,984 B` 的确定性 `Wearable-MoL` 查找主干则表现出 **`0.00%` 前缀投毒**，因为其状态转移是由规范结构键而非滑动提示词历史索引的。
2. **实时工作区与数据库污染。** 执行有状态 shell 与 `CRUD` 工具调用的长时运行智能体，一旦在轨迹中途某一步失败，往往会留下应用了一半的编辑或损坏的测试状态。在 `24` 个三轮有状态 `MCPMark` `CRUD` 工作流（`lut-adapt` `LA-73` [21]）中，无防护的智能体执行造成了 **`75.00%` 的实时沙箱状态污染**；而将确定性写时复制（`CoW`）事务回滚与第 2 波幂等 `LUT6` 去重（`576` 次去重操作，`18` 次干净 `CoW` 回滚）配对后，则实现了 **`0.00%` 实时状态污染**，同时降低了 Jetson Thor `INA238` `VIN` `measured_j`（`1.3840 J -> 1.0858 J`）。
3. **重试风暴导致的功率失控。** 正如[*目标保持型智能体的热力学界限与最优节奏*](/papers/agency/) [44] 所推导的那样，将自主循环推过其最优验证节奏，只会在未经验证的盲目重试上白白燃烧失控的能量，而无法推进目标完成。

持久可靠的暗灯编码智能体用四项确定性机制取代提示词历史状态：(i) **仅追加 `SHA-256` 事件日志检查点 $D$**（`RCE` `Form`），(ii) **Merkle 化的跨文件工作区快照**（`RCE-VC v0.2.0 @ d05887df`，在 `317-365 µJ` M5 Max `L3` `reported_j` 内完成 `split_workspace` `G1` 依赖闭包），(iii) **显式的单回合 `Wasmtime` 燃料与硬件焦耳预算**，以及 (iv) **向 `G0` / `LUT6` 金库的持续在线向下结晶**。在长跨度基准测试上，该架构在 **`Vending-BALROG` 上跨越 `1,000` 步（`16,000` 次状态转移，`0` 次不变量违例）保持 `100.0%` 存活率**，其中 `99.82%` 的步骤直接由 `LUT6` 服务（比 `Z3` 快 `128.61×`，Thor `INA3221` `measured_j` 为 `8.75 µJ/op`，`LA-62`），并在 **`256` 步多物理场跨度上实现 `100.0%` 存活率**（`LUT6` 占比 `99.22%`，比未编译 `Z3` 快 `1,332.6×`，`LA-48`）[21]。

<div id="54-the-epistemic-triad--interplay-of-research-search-and-coding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 认识论三元组：研究、搜索与编码的相互作用

真实的软件工程绝不是孤立的代码吐出过程，而是横跨**研究（Research）**、**搜索（Search）**与**编码（Coding）**的闭合认识论回路：

| 认识论支柱 | 软件生命周期中的角色 | 纯词元技术栈中的失效模式 | 确定性与形态化实现（`Signed Provenance · Self-Checked`） |
|---|---|---|---|
| **1 · 研究**（*什么是已知且可靠的？*） | 在设计之前调研算法、定理、标准（`RFC`）、既有失败案例与复杂度界限 | 模型依赖冻结在训练截止日期的参数化记忆或嘈杂的网页片段；悄然重新发明已证伪的错误模式 | **`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`）**（跨 `31,300+` 条录制资料与 `227,408+` 篇开放获取文献索引 `272,400+` 条逐字原句主张，**`78` 个 `MCP` 工具**、实时 [`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric) 与 [`cospan`](https://scholar.askdavidc.ai/cospan) 观测台、**`13` 套 `SDK`**、**`398 / 398` 项 `CDP` 校验**）+ **`MathGround v82.0.0`（`@ 741afa4`，`HMI` `10.6`，`512` 个 `MCP` 工具、`1,032` 个支柱、`356` 轮波次、`81` 道门槛、`570` 项六内核 `Lean` 证明）** + **`Wateringhole v0.91.0`（`@ 320bea83`，`221` 个工具 / `204` 个 `MCP` / `102` 个应用）**执行自动化 §6 现有技术预检，配合 `5,393` 条 `RCE`、`189` 条 `WaiosProofs`、`226` 条 `lut-adapt` 与 `16` 个 `Universal Coding Basis v2.0.0` `Lean 4.36.0` 模块/证明 |
| **2 · 搜索**（*当前仓库与领域内已存在什么？*） | 定位精确的行为等价实现、调用图依赖、架构约束与相互冲突的规范 | 词法 `grep` 漏掉重命名克隆；`BM25 + FP32` 余弦 RAG 模糊否定语义、平均抹平矛盾，并将约 `~85%` 的静态文件倾倒进上下文 | **结构 + 形态双重索引**：(a) De Bruijn 无名称代码哈希（`0 / 500` 重命名碰撞，`E5-Scale`）+ **`Pattern-Lang` Wave 9（`PLZ22` `1.8377 bpb`）**不变量发现；(b) **`JouleDB v0.40.0`（`@ 0ecbd2c`）**（**`67` 格式通用二进制 `CAS`**、**`FastLanes-1024`**、**`SuRF`（`SURF`）**、**`RoaringBitmap32`（提速 `20.62×`）**、**`3` 表 `CDC` `DBSP`（`DBSP_JOIN_SYNC`）**、`LOTUS SEM_CASCADE`、`Extended RaBitQ`、**`TPC-H` `SF = 1.0` `298.9 ms`（`DenseBranch` 几何均值 `1.50×`，`8` 项胜出）与 `SF = 10.0` 几何均值 `1.34×`（`DenseBranch` `1.52 s`，`Q18: 0.91×` 胜出）**、**`8 / 8` `PG18` `OLTP`（`20.9k TPS`）**、**`132` 个 `MCP` 工具**）+ `10,240` 位形态主张吸引域（`74.90 µJ / 区分` `RAPL` `reported_j`，保留 `128 / 128` 处矛盾，`non_arbiter = true`） |
| **3 · 编码**（*综合、门控与下降*） | 将规范 + 检索到的不变量转化为跨目标硬件的已验证可执行状态转移 | 每次编辑逐词元重新生成表面语法；`199 / 200` 共享上下文变异体逃逸；`36%` `AI` `UI` 设计漂移 | **`/constellation/`（`855/855` Linguist，`350` 门语法）+ [`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/) + `UCB / N64 v2.0.0 @ 26f9f2a`（`512/512` 变异体击杀、`144/144` `BOND-F3`、`24` 个 `#![no_std]` crate、`24/24` 开放标准、`ucb-threebody` Landauer `v3` `selected23` 与 `BondWord(u32)` 成键）+ `Lux`（`~309 µs/屏幕`，`94.3%` 自动修复）+ Cleanroom 精通套件（[`Study #33`](/papers/formulaic-mastery-dreaming/)、[`Lab #19`](/tutorials/?lab=lab-19-formulaic-dreaming-lut)、[`Lab #22`](/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding)、[`Lab #23`](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)、[`/physical/`](https://cleanroom.openie.dev/physical/) 机器人心智 + [`flowRS`](https://cleanroom.openie.dev/flowrs/) 门槛、`Kits #20-#25` [51, 52]）**：对残余缺失仅综合一次，下降至 `5` 个目标 + `11` 种 `ISA` + `14` 个 `Liquid Silicon` 目标，并将 `cleanroom/spec v1` / `COSE_Sign1` 收据回写至搜索与研究库 |

当研究、搜索与编码共享内容寻址的 `BLAKE3` / De Bruijn 标识符与 `scholar-jouledb-ppd/1` `COSE_Sign1` 收据时，每一个已修复缺陷或阴性证伪结果都会即刻升级代码库搜索与机构研究底座，把软件维护从无记忆的成本黑洞转变为持续积累的能力棘轮。

---

<div id="6-global-enterprise-legacy-maintenance-and-sovereign-code-governance" class="anchor-alias" aria-hidden="true"></div>

## 6. 全球企业遗留系统维护与主权代码治理

<div id="61-the-global-enterprise-legacy-maintenance-ledger" class="anchor-alias" aria-hidden="true"></div>

### 6.1 全球企业遗留系统维护账本

若仅仅在从零新建的玩具级应用（greenfield toy apps）上评估自动化流水线，就会完全忽视全球工程人力与企业 IT 预算的真正去向。纵观五十年来的实证软件工程研究与政府审计报告，发布后的软件维护与演进始终占据全生命周期成本的大头：

- **全生命周期总支出的 `60%` 至 `80%+` 发生在维护阶段。** 工业软件演进领域的奠基性纵向研究（Lehman [45]；Erlikh [46]；涵盖纠错性、适应性、完善性与预防性维护的 `ISO/IEC 14764` 标准 [47]）一致表明，初始开发仅占系统全寿命周期成本的 `20%-40%`，而跨数十年的大型企业系统往往将 `80%-90%` 的全周期精力耗费在适应硬件更迭、监管新规、依赖升级与安全威胁上（`Literature / Reported`）。
- **政府与关键任务遗留系统运维（运维占比 `>75%-80%`）。** 美国政府问责署（`GAO-19-471` [48]，`Filed` 政府审计报告）在对联邦信息技术投资进行审计时记录道，各联邦机构每年在规模逾 `~\$90B+`（900 亿美元以上）的联邦 IT 预算中，有超过 **`75%-80%`** 用于老旧系统的运行与维护（`O&M`），其中包括采用 `COBOL`、`Fortran`、`PL/I`、`Ada`、`Assembler` 与 `RPG` 编写、沉淀了 `30` 至 `60` 年领域业务规则的税务、社保福利、航空管制、银行清算与国防关键任务资产。
- **开发者每周工时与技术债拖累（维护占比约 `~42%`）。** 覆盖数千名工程师的产业调查（*The Developer Coefficient*，Stripe / Harris Poll [49]，`Company-reported` 调查）显示，开发者在平均每周 `41.1` 小时的工作时间中，约有 **`17.3` 小时（`~42%`）**耗费在日常维护、调试劣质代码（`3.8` 小时）与偿还技术债（`13.5` 小时）上；与此同时，信息与软件质量联盟（`CISQ`，Krasner [50]，`Literature / Reported` 经济模型）估计美国每年因低劣软件质量付出的经济代价高达 **`\$2.41 万亿美元`（`2.41 trillion` 美元）**，累计积压的技术债本金亦高达 **`\$1.52 万亿美元`（`1.52 trillion` 美元）**。

自回归词元循环之所以在企业遗留系统现代化改造中表现不佳，有其深刻的结构性原因：遗留语言（`COBOL`、`PL/I`、`RPG`、`VHDL`、`Fortran`、方言化嵌入式 `C`）在网页预训练语料库中严重代表性不足；核心业务不变量隐含在定点十进制算术语义（如 `COMP-3` 压缩十进制）与跨程序批处理状态之中，而非写在文档字符串里；况且在金融清结算或安全关键型控制系统中，哪怕只有 `0.01%` 的静默翻译幻觉也是绝对不可接受的。

语言星图（Constellation）+ `RCE` 流水线从结构层面而非统计层面解决遗留系统维护难题：
1. **一等公民级遗留语法摄入**：`/constellation/`（`@ 258cbb11`）专门摄入并实测探测了真实遗留基础设施语言的语法（`COBOL`、`Fortran`、`Pascal`、`Ada`、`Erlang`、`Prolog`、`Verilog`、`VHDL`，外加 `Mercury` `6 / 6` 的编译器预言机 `HLDS` 提升），将它们映射到与 `Rust`、`Python`、`TypeScript` 和 `Go` **完全相同的 `131` 种通用计算构造**之上。
2. **行为等价与可判定等价门控**：遗留代码翻译（`COBOL` 或 `C` $\to$ 规范 `Form` $\to$ `Rust` 或原生 `ELF64`）并非由词元看似通顺与否来把关，而是由捕获自生产环境的真实事件日志 $D$ 上的重放等价性、提升后规范上的 `100%` AST 变异体击杀率，以及可判定算术片段上的精确代数等价性来严格门控（`SAP-F3`）。

<div id="62-keeping-proprietary-code-sovereign-zero-exfiltration-governance" class="anchor-alias" aria-hidden="true"></div>

### 6.2 保持专有代码主权（零外泄治理）

对于芯片设计、航空航天与国防、量化金融、电信通信、医疗健康以及工业机器人领域的企业而言，源代码仓库就是企业最核心的知识产权皇冠明珠。托管在云端的自回归编程流水线要求将专有源文件、内部 API、调用栈回溯与安全漏洞源源不断地跨外部网络边界流式传输至多租户云厂商集群，这会引发严峻的**代码主权风险**：(i) 提示词与 KV 缓存在外部驻留以及潜在的跨租户泄露风险，(ii) 无法在涉密网、物理气隙隔离（air-gapped）环境或舰载/工厂车间环境中运行，以及 (iii) 在核心运营上受制于外部 API 涨价、速率限制与模型废弃下线。

保持专有代码 **`100%` 主权可控**，必须在四个层面上将软件自动化与外部云端推理解耦：

1. **物理气隙隔离的本地 `G0-G4` 智能与零源码联邦学习。** `G0` De Bruijn mmap 存储、`G1` `RCE-VC` 工作区切分器、`G2` `Z3`/`e-graph` 求解器、`G3` `FormJEPA` / `RepoFormJepa` 规范世界模型（`8.42M` 参数，Thor `INA3221` 净动态 `measured_j` 为 `0.357 J`）以及 `G4` 本地紧凑整数/三值 `0.5B-35B` 模型，全部可在本地工作站或本地机房服务器上独立运行，**外部网络套接字为零**。当企业内部多个业务部门协同改进 `FormJEPA` 时，`4` 节点异构 `FedAvg`（`@ 258cbb11`，跨 macOS ARM64、Linux Zen 5、Jetson Thor 与 Windows 11 x86-64 有效秩达 `23.99 / 24.0`）仅交换紧凑的权重增量，*从不共享任何原始源文件或标识符*。
2. **主权零 LLVM 编译与免许可证硅片下降。** `openIE-dev/rce` 无需外部编译器云依赖，直接将规范 `Form` 编译为原生 `x86-64`、`aarch64`、静态 Linux `RV64IM` `ELF64`（`20 / 20` 逐字节精确）与 `wasm32` 二进制文件；同时，`lut-adapt` 通过 `LLVM MLIR / CIRCT` 与免许可证开源工具链 `openXC7`（`nextpnr-xilinx` + Project X-Ray，向外部回连通信的商业 `EDA` 许可证服务器数量为 `0`）将热路径决策金库直接下降至硬件。
3. **微内核与能力沙箱隔离遏制。** 不可信或新综合生成的补丁严格限制在 `CapSandbox`（`1,280 / 1,280` 标准库覆盖）、`1,882 B` `#![no_std]` 零 `WASI` 的 `wasm_gate_m3` 切片沙箱（热态 `1.04 µs`）或 `JouleOS Horizon H56`（`seL4` 虚拟机监控器隔离 `26` 个保护域与 `3` 台虚拟机，Ring-0 驱动/网络/JSON 代码行数为 `0` [38]）内部执行，从根本上阻止自主编码智能体外泄机密或篡改宿主机凭据。
4. **对源码零知识的密码学可审计性。** 借助 `100%` Apache-2.0 许可的 `IETF RFC 9052 COSE_Sign1` 以及后量子混合 `JCR-1 v1.2`（`FIPS 204 ML-DSA-44 + Ed25519`）收据，企业可以向外部监管机构或客户数学证明二进制摘要 $H_{\text{bin}}$ 已通过 `Spec ⊥ Impl` `100%` 变异体门槛、`6` 内核 Lean `4.36.0` 检查以及硬件焦耳上限，**而无需披露哪怕一行专有源代码**。

---

<div id="7-pathway-infrastructure-requirements-and-the-full-eight-stage-lifecycle" class="anchor-alias" aria-hidden="true"></div>

## 7. 各路径基础设施需求与完整八阶段生命周期

<div id="71-infrastructure-requirements-across-four-automation-pathways" class="anchor-alias" aria-hidden="true"></div>

### 7.1 四条自动化路径的基础设施需求

选择哪一条软件自动化流水线，意味着组织同时承诺了相应的物理算力、内存、网络、电力与治理足迹：

| 基础设施维度 | 路径 A · 云端自回归词元工厂 | 路径 B · 本地部署稠密 / MoE GPU 集群 | 路径 C · 经典符号与确定性重构农场 | 路径 D · 主权确定性工厂 + 6 档位级联（OpenIE + Apache-2.0 标准桥接） |
|---|---|---|---|---|
| **计算硅片** | 多租户超大规模 `H100`/`B200`/加速器集群（`MW` 级数据中心配额） | 专用本地机房 `8×-64×` 企业级 GPU 机柜（`FP8`/`BF16`/`INT4` 张量核心） | 多核 `x86-64` / `ARM64` CPU 构建与 `SMT`/`LST` 工作节点 | 普通开发者笔记本 / `1-4` 节点本地 CPU+NPU 服务器（`G0-G4`）+ 可选 MCU / `FPGA`（`KV260` / `XC7A200T`）边缘端 |
| **内存与工作集足迹** | 每节点数百 `GB` `HBM3e`，用于支撑并发智能体循环的长上下文（`128k-1M` 词元）`KV` 缓存 | `58 GB-640 GB` `VRAM` / 统一内存（`120B-552B` MoE 权重 + 单智能体 `KV` 状态） | `16-128 GB` `DRAM`，用于存放 `SMT` 子句库、`KLEE` 符号状态或跨多仓 `LST` 语法图 | **`64.00 KB` `SRAM`**（`VAULT16` `LUT6`）、**`102.3 KB`**（`JouleDB` `2,048` 主张形态吸引域 + 码本）、`mmap` `DNULLMM1`，外加用于冷启动 `G3`/`G4` 的 `4-24 GB` 内存 |
| **网络与代码主权** | 专有源码、差异补丁与工具日志持续通过出站 `TLS` 流式外发；驻留于云厂商集群 | 主权本地局域网，但跨 GPU `NVLink`/`RDMA` 互连网络造价高昂 | 主权本地局域网 / 支持物理气隙隔离 | **`100%` 支持物理气隙隔离**（源码出站流量 `0 B`）；AI 对 AI 协同工作采用 `128-579 B` 带类型二进制帧（`WAI1` / `FlatBuffers` / `COSE_Sign1`） |
| **供电与散热包络** | 每个液冷机柜 `40-120+ kW`；每次会话消耗约 `~1,000-1,200×` 对话词元 | 每台本地服务器机箱 `3-15 kW` + 专用冷冻水 / 暖通空调（HVAC） | `200 W-2 kW` 标准风冷服务器 / 工作站 | **`< 1 W` 无风扇被动边缘端**（`0.86 est_W` M.2，`55.2 est_C`）至 **`15-120 W` 工作站**；重复任务骤降至 `9.17 nJ`（`INA3221` `measured_j`）/ `74.90 µJ`（`RAPL` `reported_j`） |
| **工具链与厂商独立性** | 锁定于专有模型权重、隐藏系统提示词及按量计费的 API 词元阶梯 | 开放权重模型（`Apache-2.0` / 社区许可），但与厂商 GPU 内核软件栈深度绑定 | 开源 `SMT`（`Z3`）/ `LLVM` / `OpenRewrite`（`Apache-2.0` / `MIT`），但人工编写规范开销较高 | **`100%` 开放标准与主权二进制产物**：`Apache-2.0` `Wasmtime`、`MLIR/CIRCT`、`OTel`、`COSE_Sign1` + 零 LLVM `4`-ISA 与 `openXC7` 比特流 |

<div id="72-end-to-end-eight-stage-software-lifecycle-coverage" class="anchor-alias" aria-hidden="true"></div>

### 7.2 端到端八阶段软件生命周期覆盖

软件工程横跨从最初探索发现到数十年维护演进、直至最终制度化结晶的连续八个阶段。下表映射了无约束自回归流水线与主权确定性级联如何分别执行每一个阶段：

| 生命周期阶段 | 无约束自回归流水线（“AI 编程”） | 主权门槛优先工厂（`Constellation` + `RCE` + `JouleDB` + `Standards Bridge`） | 经审计的收据 / 指标 |
|---|---|---|---|
| **1 · 研究与现有技术** | 依赖参数化记忆召回或临时网页搜索；频繁重新发明次优设计 | `Commons Scholar v93` §6 现有技术扫描 + 六内核 Lean `4.36.0` 数学库核验 | `272,400+` 条原句主张；`5,393` 个六内核 Lean 常量（`0` `sorry`） |
| **2 · 需求与规范** | 散文提示词与编码者混在同一上下文中；边界情况含糊不清 | 在 `Spec ⊥ Impl` 下隔离 `EARS` / 形式化前置条件 + `JouleDB` 形态不变量检查 | `SPEC_VACUOUS_REFUSED` 拦截 `31/40` 与 `40/40` 份弱规范（`Kit #8`） |
| **3 · 综合与 AI 对 AI 协同** | 冗长的 `UTF-8` 聊天循环重读约 `~85%` 静态文件；$O(N \cdot T_{\text{ctx}})$ 词元燃烧 | `6` 档位级联（`G0 -> G5`）+ `CFG` 词元掩码 + 带类型二进制法定人数（`DES-10`） | `98/100` 对比单打独斗 `<=49/100`；`measured_j` 交接能耗降低 `75,374×` [22] |
| **4 · 提交前验证** | 共享上下文单元测试（`Kit #8` Arm A 中 `199/200` 个 AST 变异体逃逸） | `100%` AST 变异体击杀门槛 + `wasm_gate_m3` 切片门槛 + `500 Hz` `MuJoCo 4.0.1` 数字孪生 | `0/200` 与 `0/800` 误接受；热态 `1.04 µs`（`777.8 µJ` `RAPL`） |
| **5 · 构建与硅片下降** | 按语言分别运行 `rustc`/`clang` 重编译（朴素 AST 重命名缓存未命中率达 `30%`） | De Bruijn 无名称缓存 + 零 LLVM `4`-ISA（`x86-64`、`ARM64`、`RV64IM`、`wasm32`）+ `CIRCT` | `0/500` 重命名碰撞；`librce_rt` 编译 `reported_j` 削减 `20.07×` |
| **6 · 主权运行时与计量** | 未计量的容器/宿主机进程，拥有宽泛的系统调用权限 | `seL4` `43`-PD `JouleOS waiOS-H65`（`28` 道零写入被动门槛）+ `CapSandbox`（`1,280/1,280`）+ `OTel` / `R-PRICE-1` 正交性守卫 | Ring-0 驱动/TLS 代码行数 `0`；拦截 `3/3` 次跨等级能量非法相加（`TI INA3221 != TI INA238`） |
| **7 · 暗灯维护与遗留系统** | 无提示 `SWE-sweep` 召回率仅约 `~4.7%`；无防护 `MCPMark` 状态污染率达 `75.0%` | `350` 门语法提升（`COBOL`/`Fortran`/`C`/`Rust`/`QIR`/`SPICE`）+ `CoW` 回滚 + 清单故障检查 | `0.00%` `MCPMark` 污染；接口故障召回率 `98.46%`（`GE-H6`） |
| **8 · 制度化结晶** | 无状态重置：聊天会话一关闭，积累的知识即刻蒸发 | 获准 `Form` 哈希存入 `G0` / `64 KB` `VAULT16` + `579 B` `COSE_Sign1` `PPD` 收据 | `9.17 nJ` 对比 `0.357 J`（Thor `INA3221` 动态 `measured_j` 骤降 `38.9M×`） |

---

<div id="8-five-layer-pipeline-taxonomy-falsification-criteria-and-open-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 8. 五层流水线分类法、证伪准则与开放边界

<div id="81-five-layer-pipeline-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 8.1 五层流水线对比矩阵

| 架构维度 | 1 · 自回归词元循环 | 2 · 纯符号 / 演绎综合 | 3 · 有界神经符号混合 | 4 · 确定性形式 + 语言星图 6 档位级联（及 Apache-2.0 标准桥接） |
|---|---|---|---|---|
| **工程目标** | 基于聊天/缺陷文本生成看似合理的表面代码差异补丁 | 从形式逻辑规范推导出构造即正确的程序 | 将神经生成约束在求解器剪枝或 AST 配方轨道之内 | 以 `0` 逃逸准入、主权本地驻留与最小焦耳开销，实现全生命周期软件创建与遗留维护自动化 |
| **核心智能基底** | 每轮均调用的稠密 / 稀疏自回归 LLM（`SFT` + `GRPO`/`DAPO` `RL`） | `SMT`（`Z3`）、`SyGuS`/`CEGIS`、`e-graph` 等式饱和、符号执行 | LLM 提议者 + `CFG`/模式词元掩码（`SchemaGuard`）、求解器剪枝（`Gordian`）、`LST` 配方（`Moderne`） | `6` 档位层级：`G0` De Bruijn 查找 + `JouleDB` 形态吸引域 $\to$ `G1` 重写 $\to$ `G2` `e-graph`/`SMT` $\to$ `G3` `FormJEPA` 世界模型 $\to$ `G4/G5` 残余 LLM |
| **验证主干** | 往往在共享上下文中协同编写的事后单元测试（`Kit #8` Arm A 中 `199/200` 变异体逃逸） | 演绎规则、`SMT` 不可满足核心（unsat cores）、有界循环展开 | `100%` 语法/类型有效性 + 确定性 `LST` 变换 | `Spec ⊥ Impl` + `100%` AST 变异体击杀门槛（`0/200` 逃逸）+ `1.04 µs` `Wasmtime` `M3` 门槛 + `5,393` 条六内核 Lean `4.36.0` 证明 + `500 Hz` `MuJoCo 4.0.1` 执行器孪生 |
| **热力学成本结构** | 无状态 $O(N \cdot T_{\text{ctx}})$：约 `~1,000-1,200×` 对话词元，约 `~85%` 输入重读；边际焦耳永远平坦居高不下 | 零神经词元；但超出小规模 AST/分支界限后求解器 CPU 焦耳呈指数增长 | 削减 `91%-96%` 词元（`Gordian`）及削减 `45.22×` `RAPL` `reported_j` 门槛能耗（`Kit #8` Arm D） | 冷综合仅支付一次（`0.357 J` 净 `INA3221` `measured_j`）；重复任务摊薄至 `9.17 nJ` 净 `G0`（`measured_j` 削减 `38.9M×`；`300` 次查询 `Zipf(0.85)` 流削减 `29.86×`） |
| **表面、主权与工厂模型** | 云端词元 API、`UTF-8` 聊天记录、源码外传出境、按语言碎片化的封装外壳 | 单一语言形式化 DSL（`SyGuS-IF`、`SMT-LIB`），仅限本地 CPU | 通过各生态专属 AST/语法插件支持主流语言 | 涵盖 `COBOL`/`Fortran`/`Rust`/`Python`/`OpenQASM`/`SPICE` 的 `350` 门已验证语法（`/constellation/` + `UCB v2.0.0 @ 26f9f2a`）+ `100%` 气隙主权 `G0-G4` + 带类型二进制 AI 对 AI 协同 + `Apache-2.0` `Wasmtime`/`OTel`/`COSE_Sign1` |

<div id="82-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

### 8.2 证伪准则与开放工程边界

本文提出的每一项架构主张均配有一项具体的实验证伪器，并坦诚列明当前尚未解决的工程边界：

| 证伪器编号 | 受检主张 | 具体反驳（证伪）条件 | 当前实证状态与开放边界 |
|---|---|---|---|
| **`SAP-F1`** · *外部分流器摊薄交叉点* | 在有限任务跨度 $N^*$ 之后，每个已解决代码库任务的累积能量会下穿并低于无状态自回归循环 | 独立外部实验室在校准后的物理直流轨分流器（`measured_j`，满足 `Falsifier 6 <= 5.0%` 空闲漂移）下运行两条流水线，在真实的 `Zipf` 分布维护任务流上未观测到交叉点 $N^*$ | 内部已在 `300` 次查询 `Zipf(0.85)` 流上得到支撑（`@ 6a22dee` 处 Thor `INA3221`/`INA238` 降低 `29.86×`，KV260 `INA260` `measured_j` 降低 `21.61×`，且 `TI INA3221 != TI INA238` 绝不混加）；第三方外部实验室分流器收据仍保持开放（[`/replication/`](/replication/)） |
| **`SAP-F2`** · *无提示跨多文件缺陷发现* | 规范 `Form` 提升 + 跨模块清单检查 + `JouleDB` 非仲裁者吸引域可将无提示全仓缺陷恢复率显著拉升至 `~4.7%` 之上 | 在无问题提示的留出数千文件级开源代码仓库上，在同等焦耳能耗下，无提示 `Form`/契约差异浮现的精确率-召回率未能击败无状态滑动窗口 LLM 扫描 | 已在 `130` 个注入接口故障上演示 `98.46%` 召回率（`F1 = 0.9922`，`GE-H6`）并在 `52` 次编辑 Rust 循环上实现 `0` 逃逸错误；在外部百万行级（million-LoC）仓库上的大规模无提示 `SWE-sweep` 评估仍处于开放状态 |
| **`SAP-F3`** · *不可判定等价性边界* | 主权编译与跨语言提升绝不在可判定数学片段之外声称全输入普遍等价 | 任何已签发收据在四个可判定片段之外的一般图灵完备循环、指针或超越函数表达式上声称全输入等价（`forall inputs`） | 由莱斯定理（Rice's theorem [39]）与理查森定理（Richardson's theorem [40]）严格约束：仅在多项式、有理函数、指数/对数及 $\tan(\theta/2)$ 片段上证明全输入等价；一般程序一律携带显式的有限有界采样标签 |
| **`SAP-F4`** · *实时多语言编辑器沉浸体验* | 由重放准入 `G0` 能力支撑的生成式 `LSP`/`DAP`/tree-sitter 适配器可跨多语言维持交互式编辑响应（按键预算 `<= 16 ms`） | 将 `editor_loop.rs` 与 `ucb-fabric` 编辑期 `LSP` 从同步过程扩展至横跨全部 `350` 门实测语法（`UCB v2.0.0 @ 26f9f2a`）的堆分配、异步多 crate 工作区时，突破帧时间预算或漏出运行时错误 | 已在 `52` 次编辑 Rust 循环（`0` 逃逸运行时错误）、支持 `14` 款编辑器的 `rce-lsp` 打包及 `ucb-fabric v1.2.0`（`@ 478b769`）亚 `16 ms` 零逃逸错误编辑期 `LSP`（`lsp_edit_time_zero_escaped_errors_verified = true`）上完成验证；横跨全部 `350` 门语法的百万行级异步多 crate 实时 IDE 评估仍保持开放 |
| **`SAP-F5`** · *自动形式化下的规范空洞性* | `Spec ⊥ Impl` 隔离 + `100%` AST 变异体击杀门槛可有效阻断古德哈特规范博弈 | 某自动规范形式化器通过了 `SPEC_VACUOUS_REFUSED` 并击杀了 `100%` 的语法 AST 变异体，但在留出预言机测试上仍放行了 $> 2.0\%$ 的域外语义错误 | `Kit #8` 中实现 `0 / 200`（`Arm C`）与 `0 / 800`（`Arm D`）误接受；`rce repair` 第 `f` 级在弱规范上观测到 `3 / 119`（`2.5% > 2.0%`），因此按规则严格保留在观察模式而非自动晋升 |
| **`SAP-F6`** · *AI 对 AI 带类型二进制对比聊天记录协同* | 满足 `Proposer ⊥ Specifier ⊥ Gatekeeper` 的阈值化二进制交接（`WAI1` / `FlatBuffers` / `COSE_Sign1`）比 `UTF-8` 聊天集群实现更高的每焦耳验证通过率 | 多智能体 `UTF-8` 聊天记录集群在无需上下文隔离门槛的情况下，以更低的物理 `measured_j` 或 `RAPL` `reported_j` 追平或超越 `DES-10` 验证通过率 | 达到 `98 / 100` 对比单打独斗 `<= 49 / 100`，Thor `measured_j` 每焦耳相干性高出 `9.26×-26.87×`，`measured_j` 交接开销降低 `75,374×`（`CTA-E5`）；在异构企业单体大仓（monorepos）上扩展至超过 `10` 个专业阵营仍保持开放 |
| **`SAP-F7`** · *暗灯长跨度有状态完整性* | 写时复制工作区快照 + 仅追加事件日志 $D$ + `LUT6`/`G0` 结晶可在 `> 1,000` 步暗灯运行中杜绝无人值守状态污染 | 任何无人值守的数千步维护战役在某步被拒绝时污染了实时仓库/数据库状态，或在已结晶的 `G0` 任务上遭遇前缀投毒退化 | 在 `24` 个 `MCPMark` 有状态 `CRUD` 工作流上实现 `0.00%` 实时污染（`LA-73`）、`0.00%` 前缀投毒（`LA-36`）以及 `1,000` 步 `Vending-BALROG` `100.0%` 存活（`LA-62`）；在生产级 `CI/CD` 集群上开展跨数周的无人值守战役仍保持开放 |
| **`SAP-F8`** · *遗留资产提升与主权气隙等价* | 经由 `/constellation/` 与 `ucb-legacy` 提升的遗留 `COBOL`/`Fortran`/`PL/I`/`C` 工作负载可在 `0` 出站流量的气隙工厂内完整保留十进制/状态语义 | 提升后的遗留批处理/事务模块在生产重放日志上出现分歧（例如 `COMP-3` 十进制舍入或隐式 `COMMON` 块别名），或在 `G0-G4` 综合期间需要发起外部网络调用 | **`UCB / N64 v2.0.0`（`@ 26f9f2a`，`24` 个 crate）中全部 `16 / 16` 个遗留 `COBOL-85 COMP-3`、`FORTRAN 77/90`、`ANSI C89` 与 `PL/SQL` 模块跨 `128 / 128` 个重放事件完成验证（`0` 分歧，`64 / 64` 个翻译变异体被击杀，源码出站 `0 B`）**（[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）；完整大型机 `JCL`/CICS 资产仍是持续推进的工程扩展方向 |
| **`SAP-F9`** · *开普勒语料饱和对比第谷缩放* | 一旦规范函数 `Form`（`ucb-form` / `ucb-hourglass` / `ucb-fabric` / `ucb-silicon` / `ucb-quantum` / `ucb-arrive` / `ucb-threebody v2.0.0` / `RCE`）覆盖了某义务域，继续喂入重复或改写的表面代码克隆对验证解质量或执行焦耳几乎不产生实质变化 | 为已覆盖的 `N64` 生成元增加 `10×-100×` 的表面语法克隆会实质改变 `G0` 输出准确率，或是防止已解决形式发生退化所必需的条件 | 已在 `384` 个多语言投影（`6.0×` 坍缩至 `64` 个 `N64` 形式，`0 / 640` 重命名漂移）、`6` 条零公理 `Lean 4.36.0` `OpenIE.BasisOptimality` `17,920` 位 `MDL` 定理、`BondWord(u32)` `8` 层键合（`strata_mask(composed) == strata_mask(a) | strata_mask(b)`，`144 / 144` `Landed(m, L)`）及 `1,000` 步 `Zipf(0.85)` 战役（`64` 个唯一义务后 `Good-Turing` 未见概率质量 $\hat{u} = 0.0$）上得到支撑；外部跨领域迁移饱和曲线持续追踪于 [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) 与 [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) |
| **`SAP-F10`** · *真实工作负载 `60%-80%` `G0/G1` 覆盖率阈值* | 在目标工程领域（Web 服务、嵌入式控制、金融/业务逻辑）的真实多文件生产代码库中，经一次性结构化后，`>= 60%-80%` 的常规维护状态转移可映射至规范 `Form` 并在无需人工干预下于 `G0`/`G1` 解决 | 经审计的真实世界维护提交流在 `G0`/`G1` 解决的常规状态转移不足 `< 60%`，或将常规语法/样板代码编辑泄漏至 `G3`-`G5` 模型调用 | 在 `1,000` 步 `Zipf(0.85)` 工厂流上观测到 `93.18%` 的 `G0` 命中率（`N* = 4`），Rust 编辑器轨迹达 `51 / 52`（`98.1%`），结构化后 `Kit #18` 领域仿真达 `245 / 300`（`81.7%`）；反之，依据**命题 E4（`Kit #19` `@ fab4cf5`）**在**未结构化冷启动公开存量（brownfield）GitHub 仓库（`C_struct = 0`，禁用 `G2..G5`，`32` 个仓库 × `12` 个已合并 `FAIL_TO_PASS` PR = `384`，`N_raw = 4,432`）**上，`G0`/`G1` 仅闭环 **`3 / 384 = 0.78%`（`95%` Wilson 置信区间 `[0.27%, 2.27%]`；单语句 PR 为 `3 / 37 = 8.11%` `[2.80%, 21.30%]`；多语句/多文件 PR 为 `0 / 347`；`Jetson AGX Thor` 上 `TI INA3221` 净动态 `measured_j` 为 `6.671 J`）**，从实证上证明前置规范 `Form` 结构化代价 $C_{\text{struct}}(L) > 0$ 是结构上不可或缺的前提，不能将结构化后 `81.7%` 的仿真覆盖率朴素地冷迁移至原始代码库，并将*结构化后*的跨仓库企业提交流留作开放实证门槛 |
| **`SAP-F11`** · *全系统总拥有成本（`TCO`）盈亏平衡对比受补贴词元* | 在代码库维护生命周期的第 `2..n` 次变更上，全口径基底 `TCO`（含一次性结构化、门槛编写与 `G0` 索引维护）低于持续支付外部补贴的前沿 API 词元支出 | 在真实团队变更频率下，填充与维护规范 `Form` 所需的人工/算力结构化开销超过了累积的受补贴词元 + PR 审查 + 逃逸缺陷补救总成本 | `cleanroom/spec v1` 绞杀者模式（strangler adoption）在 `3` 次运行内即达到 `CI` 盈亏平衡（在 `src/ledger.rs` 滩头阵地上模型化词元支出削减约 `~93.2%`，采用 `$1 / MJ` 整数 `cleanroom-ledger/1`、`400 / 400` 个 `canon_json` 浮点向量）；跨不同仓库规模与变更节奏的实证 `TCO` 盈亏平衡曲线将持续接受显式审计，且绝不将受补贴的 API 价格与物理焦耳混为一谈 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

<ol data-refs>
<li>C. V. Lopes, P. Maj, P. Martins, V. Saini, D. Yang, J. Zitny, H. Sajnani, and J. Vitek, "DéjàVu: A map of code duplicates on GitHub," <i>Proceedings of the ACM on Programming Languages</i> 1(OOPSLA), Article 84, 2017. doi:10.1145/3133908</li>
<li>Epoch AI, "Trends in AI training compute, hardware spend, and inference price series," technical reports and data insights, 2025-2026. https://epoch.ai/trends</li>
<li>International Energy Agency (IEA), <i>Energy and AI</i>, Executive Summary, April 2025. https://www.iea.org/reports/energy-and-ai/executive-summary</li>
<li>International Energy Agency (IEA), <i>Key Questions on Energy and AI</i>, Executive Summary, 2026. https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary</li>
<li>L. Bai, Z. Huang, and X. Wang, "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks," 2026. arXiv:2604.22750. https://arxiv.org/abs/2604.22750</li>
<li>Cursor, "Clarifying our pricing," June 2025. https://cursor.com/blog/june-2025-pricing</li>
<li>GitHub, "GitHub Copilot individual plan flex allotments and usage-based billing update," May 2026. https://github.blog/jp/2026-05-15-github-copilot-individual-plans-introducing-flex-allotments-in-pro-and-pro-and-a-new-max-plan/</li>
<li>Microsoft Corporation, Form 10-Q for the quarterly period ended 30 September 2025, Note 3 and Item 2. https://www.sec.gov/Archives/edgar/data/789019/000119312525256321/msft-20250930.htm</li>
<li>R. Alur, R. Bodik, G. Juniwal, M. M. K. Martin, M. Raghothaman, S. A. Seshia, R. Singh, A. Solar-Lezama, E. Torlak, and A. Udupa, "Syntax-guided synthesis," in <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pp. 1-8, 2013.</li>
<li>A. Solar-Lezama, L. Tancau, R. Bodik, S. Seshia, and V. Saraswat, "Combinatorial sketching for finite programs," in <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pp. 404-415, 2006.</li>
<li>M. Willsey, C. Nandi, Y. R. Wang, O. Flatt, Z. Tatlock, and P. Panchekha, "egg: Fast and extensible equality saturation," <i>Proceedings of the ACM on Programming Languages</i> 5(POPL), Article 23, 2021. doi:10.1145/3434304</li>
<li>Y. Li, D. Choi, J. Chung, N. Kushman, J. Schrittwieser, R. Leblond, T. Eccles, J. Keeling, F. Gimeno, A. Dal Lago et al., "Competition-level code generation with AlphaCode," <i>Science</i> 378(6624), pp. 1092-1097, 2022. doi:10.1126/science.abq1158</li>
<li>C. Cadar, D. Dunbar, and D. Engler, "KLEE: Unassisted and automatic generation of high-coverage tests for complex systems programs," in <i>8th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 209-224, 2008.</li>
<li>A. Cunha, "Verified LLM-Driven Synthesis for Concept Design," 2026. arXiv:2607.15718. https://arxiv.org/abs/2607.15718</li>
<li>Solver-pruned neuro-symbolic search literature (Gordian-class constraint-guided branch pruning vs. unconstrained chain-of-thought token rollouts, reporting 91%-96% token reductions on bounded combinatorial and program-synthesis benchmarks), 2025-2026; see also OpenIE <code>Kit #2</code> Unique 3-SAT <code>O(m)</code> DRAT feedback benchmark (<a href="/papers/deterministic-null/">/papers/deterministic-null/</a>).</li>
<li>Grammar- and schema-constrained decoding benchmarks (SchemaGuard, Outlines, and <code>llguidance</code> context-free token masking reporting 100% schema/grammar validity vs. ~23% unconstrained JSON-mode structural failures), R. Louf and B. Willard, "Efficient Guided Generation for Large Language Models," arXiv:2307.09702, and 2025-2026 schema-compliance evaluations; reproduced locally in OpenIE <code>Kit #8</code> Arm D (<a href="/standards/#layer-3-spec-fidelity">/standards/</a>).</li>
<li>Moderne and OpenRewrite Project, "Lossless Semantic Trees (LST) for large-scale deterministic automated refactoring," technical documentation, 2024-2026. https://docs.openrewrite.org/concepts-and-explanations/lossless-semantic-trees</li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "The Reality Code Engine: One Lossless Form for Native, Verified, Low-Energy Programming," <code>openIE-dev/rce</code> commit <code>f87d6af2</code>, 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 350 Measured Grammars Projected Through 131 Census-v1 Surface Names Toward Derived Core <code>candidate L*_φ</code>," interactive dataset and reference (<code>openIE-dev/rce @ 258cbb11</code>, <code>ucb-fabric v1.2.0 @ 478b769</code>, <code>ucb-quantum v1.6.0 @ 09e0b85</code>, <code>ucb-arrive v1.9.0 @ ee516a5</code>, and <code>ucb-threebody v2.0.0 @ 26f9f2a</code>), 2026. <a href="/constellation/">/constellation/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a></li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade," <code>openIE-dev/lut-adapt-ai</code> v4.0 commit <code>ac0346b</code> (<code>MoL-LTCB-CM11</code> <code>158.85 MB</code> <code>enwik9</code>, <code>36</code>-fabric <code>waiOS</code>, <code>226 / 1,592</code> six-kernel <code>Lean 4.36.0</code> proofs), 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Thresholded Signal Externalization, Event-Driven Orchestration, and Coherence per Joule," 2026. <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>GitHub, "Octoverse: A new developer joins GitHub every second as AI leads TypeScript to #1," 2025. https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/</li>
<li>Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, X. Bi, H. Zhang, M. Zhang, Y. K. Li, Y. Wu, and D. Guo, "DeepSeekMath: Pushing the limits of mathematical reasoning in open language models (GRPO)," 2024. arXiv:2402.03300. https://arxiv.org/abs/2402.03300</li>
<li>Q. Yu et al., "DAPO: An open-source LLM reinforcement learning system at scale," 2025. arXiv:2503.14476. https://arxiv.org/abs/2503.14476</li>
<li>C. Elsworth et al., "Measuring the environmental impact of delivering AI at Google Scale," 2025. arXiv:2508.15734. https://arxiv.org/abs/2508.15734</li>
<li>S. Pichai, "I/O 2026: Welcome to the agentic Gemini era," Google Blog, 19 May 2026. https://blog.google/innovation-and-ai/sundar-pichai-io-2026/</li>
<li>C. E. Jimenez, J. Yang, A. Wettig, S. Yao, K. Pei, O. Press, and K. R. Narasimhan, "SWE-bench: Can language models resolve real-world GitHub issues?" in <i>ICLR</i>, 2024. arXiv:2310.06770.</li>
<li>C. A. E. Goodhart, "Problems of Monetary Management: The U.K. Experience," in <i>Papers in Monetary Economics</i>, Reserve Bank of Australia, 1975; M. Strathern, "'Improving ratings': Audit in the British University system," <i>European Review</i> 5(3), pp. 305-321, 1997.</li>
<li>Meta Fundamental AI Research (FAIR) and repository-scale unprompted bug-discovery evaluations (SWE-sweep-class whole-repository hidden-defect benchmarks contrasting single-digit ~4.7% unprompted repository defect recovery against localized issue-repair leaderboards), 2025-2026.</li>
<li>J. Becker, N. Rush, E. Barnes, and D. Rein, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity," METR, 2025. arXiv:2507.09089. https://arxiv.org/abs/2507.09089</li>
<li>METR, "Developer productivity randomized controlled trial cohort update," 24 February 2026. https://metr.org/blog/2026-02-24-uplift-update/</li>
<li>L. de Moura and N. Bjørner, "Z3: An efficient SMT solver," in <i>Tools and Algorithms for the Construction and Analysis of Systems (TACAS)</i>, pp. 337-340, 2008.</li>
<li>Open Interface Engineering, <i>RCE Compile</i> (compiler normal-form and nameless De Bruijn cache study), <code>openIE-dev/rce</code> commits <code>258cbb11</code> and <code>f87d6af2</code>, 2026. <a href="/papers/rce-compile/">/papers/rce-compile/</a></li>
<li>Open Interface Engineering, "Clean-Room Core vs. Drop-In Standards Bridge" and standalone Apache-2.0 Replication Kits <code>#8</code> (<code>kits/spec-fidelity-barrier</code> @ <code>d036b64</code>), <code>#9</code> (<code>kits/standards-bridge</code> @ <code>d036b64</code>), and <code>#10</code> (<code>kits/scholar-jouledb-price-per-distinction</code> @ <code>8a05945</code>), 2026. <a href="/standards/">/standards/</a> · <a href="/replication/">/replication/</a></li>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Open Interface Engineering, "Writing a Game Once and Running It Everywhere: Where Exact Replay Ends and Tolerance Begins," falsifier suite <code>GE-H6</code>, 2026. <a href="/papers/game-engines/">/papers/game-engines/</a></li>
<li>Open Interface Engineering, "The Search for JouleOS" and "Zero-Write Hardware-in-the-Loop Consensus Under seL4," Horizons <code>H56</code> (<code>joule-os-sota @ d744028</code>), <code>waiOS-H63</code> (<code>@ 10060fb</code>), <code>waiOS-H64</code> (<code>@ 5eda7bf</code>), and <code>waiOS-H65</code> (<code>hardware-invariance @ db58d86</code> / <code>joule-os-sota @ 0166305</code>, <code>43-PD</code> <code>3.81 MiB</code> <code>seL4</code>, <code>28</code> zero-write gates, <code>115 / 189</code> <code>Lean 4.36.0</code> theorems), 2026. <a href="/products/jouleos/">/products/jouleos/</a> · <a href="/papers/sel4-heterogeneous-hil-consensus/">/papers/sel4-heterogeneous-hil-consensus/</a></li>
<li>H. G. Rice, "Classes of recursively enumerable sets and their decision problems," <i>Transactions of the American Mathematical Society</i> 74(2), pp. 358-366, 1953.</li>
<li>D. Richardson, "Some undecidable problems involving elementary functions of a real variable," <i>Journal of Symbolic Logic</i> 33(4), pp. 514-520, 1968.</li>
<li>M. D. McIlroy, "Mass produced software components," and R. W. Bemer, "Economics of program production," in <i>Software Engineering: Report on a Conference Sponsored by the NATO Science Committee</i>, Garmisch, Germany, October 1968, pp. 138-155.</li>
<li>M. A. Cusumano, "The software factory: A historical interpretation," <i>IEEE Software</i> 6(2), pp. 23-30, March 1989; <i>Japan's Software Factories: A Challenge to U.S. Management</i>, Oxford University Press, 1991.</li>
<li>Open Interface Engineering, "'AI' Reads Human: Human Language Encoding at Machine Speed and the Energy Cost," 34-workload wire and tokenization benchmark, 2026. <a href="/papers/ai-reads-human/">/papers/ai-reads-human/</a></li>
<li>Open Interface Engineering, "Thermodynamic Bounds and an Optimal Tempo for Goal-Holding Agents," 2026. <a href="/papers/agency/">/papers/agency/</a></li>
<li>M. M. Lehman, "Programs, life cycles, and principles of software evolution," <i>Proceedings of the IEEE</i> 68(9), pp. 1060-1076, September 1980. doi:10.1109/PROC.1980.11805</li>
<li>L. Erlikh, "Leveraging legacy system dollars for e-business," <i>IT Professional</i> 2(3), pp. 17-23, May/June 2000. doi:10.1109/6294.846201</li>
<li>ISO/IEC, <i>ISO/IEC 14764:2006 - Software Engineering - Software Life Cycle Processes - Maintenance</i>, International Organization for Standardization, Geneva, 2006.</li>
<li>U.S. Government Accountability Office (GAO), <i>Information Technology: Agencies Need to Develop Modernization Plans for Critical Legacy Systems</i>, Report GAO-19-471, June 2019. https://www.gao.gov/products/gao-19-471</li>
<li>Stripe and Harris Poll, <i>The Developer Coefficient: Software Engineering Efficiency and Technical Debt Global Report</i>, 2018. https://stripe.com/files/reports/the-developer-coefficient.pdf</li>
<li>H. Krasner, <i>The Cost of Poor Software Quality in the US: A 2022 Report</i>, Consortium for Information &amp; Software Quality (CISQ), 2022. https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/</li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB / N64 v2.0.0 @ 26f9f2a</code>, <code>24</code> crates, <code>350</code> measured grammars &amp; <code>24/24</code> Open Standards: <code>ucb-hourglass v1.0.0</code>, <code>ucb-cospan v1.1.0</code>, <code>ucb-fabric v1.2.0</code>, <code>ucb-standards v1.3.0</code>, <code>ucb-substrate v1.4.0</code>, <code>ucb-silicon v1.5.0</code>, <code>ucb-quantum v1.6.0</code>, <code>ucb-dreaming v1.7.0</code>, <code>v1.8.0</code>, <code>ucb-arrive v1.9.0</code> <code>BondWord(u32)</code>, and <code>ucb-threebody v2.0.0</code> <code>selected23</code> / <code>threebody-v2-0-conformance.json</code> / <code>landauer-v3-40.jsonl</code>, <code>Lux</code> <code>lux-gate</code>, <code>cleanroom/spec v1</code>, <code>JouleDB v0.40.0</code>, and <code>Commons Scholar v93</code>)," and companion studies "Ideal Language Derivation (<code>Study #35</code>, <code>candidate L*_φ</code>)" and "Residual Fabric Utilization," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a> · <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula (<code>Study #33</code>, <code>Kits #20-#25</code>, <code>Lab #19</code> &amp; <code>Lab #23</code>, Cleanroom <code>/physical/</code> Robot Mind + <code>flowRS</code> Gate, <code>MathGround v82.0.0</code> [<code>512</code> MCP], <code>Wateringhole v0.91.0</code> [<code>221</code> tools], and <code>Pattern-Lang Wave 9</code>)," December 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a> · <a href="/tutorials/?lab=lab-19-formulaic-dreaming-lut">/tutorials/?lab=lab-19-formulaic-dreaming-lut</a> · <a href="https://cleanroom.openie.dev/physical/">https://cleanroom.openie.dev/physical/</a></li>
</ol>
