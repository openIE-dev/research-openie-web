---
title: "FormJEPA：非坍缩规范程序世界模型、联邦训练与闭环执行器验证"
deck: "FormJEPA 利用方差-不变性-协方差正则化与动量目标编码器，在规范 De Bruijn 程序表示与确定性执行轨迹之上训练双层联合嵌入预测架构。在跨 4 节点的异构联邦运行（macOS Apple Silicon、Linux x86-64、Linux aarch64 Tegra 与 Windows 11 x86-64）中，针对 96 个未见规范的留出评估取得了 24 维中 23.99 的奇异值有效秩、97.92% 的范式召回率、96/96 经验证的全程序合成以及零逃逸误准入；该架构进一步扩展至 35 个多函数调用图模块、G0 档位下 1,280/1,280 个能力沙箱化标准库操作、Linux Tegra 上的直流轨分流器 measured_j 收据，以及 500 Hz 闭环 MuJoCo 4.0.1 执行器验证。"
lang: "zh-Hans"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*修订版 058c0f3e，2026年11月30日。公开参考实现：[openIE-dev/rce](https://github.com/openIE-dev/rce)，提交 `8efcd0b0` 与 `258cbb11`（`competence-catalog`：`src/form_jepa.rs`、`src/repo_jepa.rs`、`src/hil_mujoco.rs`、`src/runtime.rs`、`src/energy.rs`、`data/thor-ina3221-shunt-receipts.json` 以及 `assets/mujoco/rce_actuator_cell/model.xml`）。姊妹研究与交互式图谱：[Reality Code Engine](/papers/rce/)、[世界编码（World Coding）](/papers/rce-jepa/) 与 [语言星座（The Language Constellation）](/constellation/)（在编目的 `12,117` 种语言中，对 `270 / 270` 种经语法测量的语言实现 `100.0%` 具名节点覆盖）。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

大多数神经代码生成器将表层词元映射为表层词元，这迫使学习模型从文本语料库中重新发现变量重命名等价性、语法标点以及前向执行语义。本研究在 Reality Code Engine（RCE）能力基底内部评估了另一种分工方式：由于目标中间表示的前向执行语义是确定性且可执行的，学习模型只需在无标识符的规范表示空间中引导逆向搜索，而由确定性重放与规范门槛来决定是否准入。

参考实现（`competence-catalog` 中的 `HierFormJepa` 与 `RepoFormJepa`）将双层联合嵌入预测架构（范式分类器加上连续潜变量预测器）与方差-不变性-协方差正则化（`VICReg`）及指数移动平均（`EMA`）目标编码器（$\tau = 0.96$）相耦合。潜变量用于对候选模板和反例引导合成循环进行排序与参数化；潜变量绝不会被直接解码为未经验证的文本。在跨越 8 类算法范式、包含 480 个训练对与 96 个留出规范的 4 节点异构联邦平均（`FedAvg`）运行中，全局模型保持了 `23.99 / 24.0` 的奇异值有效秩、`0.2737` 的最小逐维标准差、正样本对与失配样本对之间 `11.0x` 的平均能量分离度（`0.01083` 对比 `0.11918`）、`97.92%`（`94/96`）的范式准确率、`96/96`（`100.0%`）经重放与规范验证的全程序合成，以及在矛盾输入上 `0` 次逃逸误准入。同一架构可扩展至多语言多函数调用图（`35/35` 个经验证模块，跨 Rust、Python 与 C 重命名的表示漂移为 `0.0`）、进程内标准库执行（在 `G0` 档位确定性 `CapSandbox` 下实现 `1,279 / 1,280` 个非特权操作以及 `1,280 / 1,280` = `100.0%` 覆盖）、Linux Tegra 上的物理直流轨分流器 `measured_j` 遥测（每次 `G0` 查找总计 `0.164 uJ` / 净动态 `9.17 nJ`，对比每次冷态 `RepoFormJepa` 合成总计 `3.62 J` / 净动态 `0.357 J`，在 `G0` 重复命中时实现 `38.9M x` 的动态焦耳缩减），以及闭环 `500 Hz` MuJoCo `4.0.1` 仿真在环执行器验证（`4/4` 个回合均在 `6.90 N` 峰值力与 `8,625 Pa` 峰值压强下收敛至 `0.48 mm` 以内）。

**通俗阐释**

1. 普通代码模型把大量容量消耗在猜测变量名和语法规则上。FormJEPA 首先剥离变量名与辅助函数名，使等价的 Rust、Python 和 C 程序精确映射到同一个结构点。
2. FormJEPA 并非从隐藏向量盲目生成代码，而是先预测解在结构空间中的位置，提议带有循环、分支与辅助调用的候选程序，并通过针对规定示例和不变式实际运行每个候选程序来进行测试。如果没有任何候选程序通过全部检查，系统会弃权而非猜测。
3. 一旦某个规范被求解并验证过一次，经验证的程序就会按规范签名建立索引，从而使重复或改写表述的请求能够通过微焦耳级的直接查表完成解析，而无需重复搜索。

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## 术语与标签

<ul id="terms">
<li>RCE：Reality Code Engine，本站姊妹论文中所研究的确定性中间表示与运行时</li>
<li>JEPA, I-JEPA, V-JEPA：联合嵌入预测架构（Joint-Embedding Predictive Architecture）、图像 JEPA（Image-JEPA）与视频 JEPA（Video-JEPA），此类自监督世界模型架构预测目标表示，而非原始表层词元或像素</li>
<li>VICReg：方差-不变性-协方差正则化（Variance-Invariance-Covariance Regularization），一种无需负样本对记忆库即可防止表示坍缩的非对比目标函数</li>
<li>BYOL, EMA：Bootstrap Your Own Latent 与指数移动平均（exponential moving average），通过动量参数更新实现目标编码器稳定化</li>
<li>CEGIS, MPC：反例引导归纳合成（counterexample-guided inductive synthesis）与模型预测控制（model-predictive control）</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN：面向需求的简易语法方法（Easy Approach to Requirements Syntax）及其大写子句关键字（`WHEN ... THE SYSTEM SHALL RETURN ...`）</li>
<li>CE：交叉熵（cross-entropy）分类损失</li>
<li>AST, IR, CFG：抽象语法树、中间表示与控制流图</li>
<li>SHA, UTF, JSON, XML：安全哈希算法（`SHA-256`）、Unicode 转换格式（`UTF-8`）、JavaScript 对象表示法与可扩展标记语言</li>
<li>SVD：奇异值分解（singular value decomposition），本文用于度量潜空间有效秩</li>
<li>FedAvg：联邦平均（Federated Averaging），在不集中汇总原始源码轨迹的前提下跨分布式训练节点聚合权重</li>
<li>G0, G1, G2, G3：`competence-catalog` 中的级联层级，从 `G0` 内容寻址查找（标称下限 `1 uJ`）一直到有界修复与学习型 `JEPA` 提议</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX：中央处理器、片上系统、操作系统、运行平均功率限制（Running Average Power Limit）硬件能量计数器、Advanced Micro Devices（`Ryzen AI`）、人工智能、NVIDIA 公司与 Jetson `AGX` 嵌入式平台</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN：Texas Instruments 跨直流电源轨的 `INA3221` 三通道模块分流器（`VDD_GPU`、`VDD_CPU_SOC_MSS`、`VIN_SYS_5V0`）与 `INA238` 载板输入分流器（`VIN_CARRIER_TOTAL`）</li>
<li>ARM64, RV64IM, ELF64, PASS：64 位 Arm 指令集、64 位 RISC-V 整数/乘除配置集、64 位可执行与可链接格式，以及通过阈值检查标记</li>
<li>L1, L2, L3：板级/电源轨级（`L1`）、封装/芯片级（`L2`）与逐进程级（`L3`）遥测层级（Jetson AGX Thor 上的 `TI INA3221` 与 `TI INA238` 直流轨分流器 `measured_j`；M5 Max 与 Ryzen AI Max+ 395 上的 `IOReport` 与 `RAPL` `reported_j`）</li>
<li>MJCF, HIL, SIL, PD：MuJoCo XML 模型格式、硬件在环、仿真在环与比例-微分反馈控制</li>
<li>ISO, TS, IEC, EU：国际标准化组织、技术规范（`ISO/TS 15066`）、国际电工委员会（`IEC 61508`）与欧盟法规 `2023/1230`</li>
<li>PRNG, CI, MSRV：确定性伪随机数生成器、持续集成与最低支持的 Rust 版本</li>
</ul>

本研究全程严格区分四类正交遥测等级（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

- **物理分流器（`measured_j`：`L1` / `L2` 直流轨）** 表示在 `NVIDIA Jetson AGX Thor` 上（`data/thor-ina3221-shunt-receipts.json`）来自 `TI INA3221`（`/sys/class/hwmon/hwmon5` 上的 `VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`）与 `TI INA238`（`/sys/class/hwmon/hwmon6` 上的 `VIN_CARRIER_TOTAL`，单独记录且绝不与 `INA3221` 相加）的电压乘电流积分读数，并受 `Falsifier 6` 门槛约束（在 `2,200 ms` 调频器驻留后，前后空闲基线漂移 `<= 5.0%`）。
- **实测计数与轨迹（计数、挂钟时间与仿真轨迹）** 表示通过运行公开测试套件可复现的精确测试计数、奇异值、挂钟耗时以及确定性 MuJoCo `4.0.1` 状态/力轨迹。
- **硬件报告值（`reported_j`：`L2` 硬件计数器）** 表示来自 `M5 Max` 上的 Apple Silicon `IOReport` 以及 `AMD Ryzen AI Max+ 395` 上的 Linux `powercap` `intel-rapl` / `amd-rapl` 的片上能量计数器读数。
- **标称值（`est_uj`）** 表示收据结构中为实现确定性排序而携带的解析整数档位成本常数（`G0` 哈希查找为 `1 uJ`，冷态提议为 `5,000 uJ`）。

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. 相关工作与架构动机

联合嵌入预测架构在潜空间内由上下文信号预测目标信号的表示，而非重构原始像素或词元（LeCun, 2022; Assran et al., 2023; Bardes et al., 2024）。在视觉与具身领域（`I-JEPA`、`V-JEPA 2`），由于底层物理世界仅部分可观测，编码器与前向环境动力学都必须从观测中学习。近期针对潜空间生成模型的分析同样表明，在冻结的 `JEPA` 表示之上直接训练词元或像素解码器会降低生成质量，除非潜空间针对逆映射进行了显式正则化；这一发现促成了本文的核心准则：潜变量仅用于排序和引导搜索，而非直接输出未经检查的代码。

程序合成处于一个截然不同的范畴：良定义中间表示（`Stmt` 与 `RCE` 运行时）的前向转移语义是精确、确定且可快速执行的。这将世界模型规划直接与两大成熟的程序合成传统连接起来：

1. **反例引导归纳合成（`CEGIS`）**（Solar-Lezama et al., 2006; Alur et al., 2013）：合成器提议一个候选实现，验证器要么接受该候选，要么返回一个令该候选失败的具体见证输入。
2. **库学习与唤醒-睡眠抽象**（Ellis et al., 2021, *DreamCoder*; Bowers et al., 2023, *Stitch*）：经验证的解被压缩为可复用、可组合的抽象，从而使后续任务只需更浅层的搜索。

`FormJEPA` 将这两条脉络结合在一起：

- **零 $\alpha$-重命名方差的目标编码器。** 源过程被提升为规范 `Stmt` 树（`Let`、`Assign`、`If`、`While`、`Return`，外加模块作用域下的 `LetFn`、`LetCall` 与 `Call`），归一化为 De Bruijn 位置索引，并在确定性探针向量上求值。重命名局部变量或辅助函数后，目标特征向量在浮点机器精度内保持完全一致（曼哈顿漂移为 `0.0`）。
- **非坍缩自监督训练。** 上下文编码器读取结构化意图规范（`EARS` 子句、探针签名与自然语言词元），同时预测粗粒度的 `8` 路算法范式分布与 `24` 维连续潜向量。训练过程针对动量 `EMA` 目标编码器（$\tau = 0.96$，Grill et al., 2020）最小化 `VICReg` 不变性、铰链方差（$\gamma = 0.30$）与非对角协方差惩罚（Bardes, Ponce and LeCun, 2022）。
- **重放门槛下的潜空间引导 `MPC` + `CEGIS`。** 给定一个规范，预测器对结构范式进行排序，通过闭式见证插值初始化仿射界与循环界，针对所有见证探针与 `EARS` 不变式推演候选 `Stmt` 程序及单步变异，且当且仅当所有检查全部通过时才准入该候选。获准入的程序随后结晶至 `G0` 签名表中。

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. 非坍缩目标与规范表示

设 $x$ 表示意图规范（`IntentSpec`：自然语言摘要、`EARS` 子句以及输入-输出见证探针），$y$ 表示经验证的实现（`Stmt`）。在线上下文编码器 $f_\theta$ 将 $x$ 映射为范式对数几率 $g_\theta(x) \in \mathbb{R}^8$ 与连续表示 $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$（$D = 24$）。按指数移动平均 $\xi \leftarrow \tau \xi + (1 - \tau)\theta$（其中 $\tau = 0.96$）更新的目标编码器 $f_\xi$ 将规范化程序 $y$ 映射为 $z = f_\xi(y) \in \mathbb{R}^D$。

在一个批次 $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ 与预测值 $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$ 上，训练目标结合了以下四项：

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

其中 $\text{sg}(\cdot)$ 阻断流经动量目标分支的梯度，$\gamma = 0.30$ 强制维持逐维展布，非对角协方差项对潜空间坐标去相关，而 $\mathcal{L}_{\text{CE}}$ 对 `8` 类结构范式（`LinearAffine`、`RatioDifference`、`ClampFloorCeiling`、`PiecewiseBranch`、`BoundedLoopSum`、`QuadraticPolynomial`、`DiscreteControlPD` 与 `Modular Bitwise`）提供监督。

为定量审计表示坍缩，设 $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ 为中心化留出嵌入矩阵的奇异值。归一化奇异值概率 $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ 定义了谱有效秩（Roy and Vetterli, 2007）：

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

坍缩的编码器会将方差集中到一个或少数几个方向上（$\text{erank} \ll D$），而各向同性的满秩嵌入则逼近 $D = 24.0$。

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. 异构 4 节点联邦训练（`FedAvg`）

由于目标表示仅依赖于规范 De Bruijn 结构与确定性探针轨迹，持有不同语言私有源码仓库的客户端可以在本地训练 `FormJEPA` 副本，并通过联邦平均（`FedAvg`，McMahan et al., 2017）聚合权重，而无需交换源码标识符或原始代码。

包含 `480` 个样本对的语料库（`8` 类范式每类各有 `60` 个经验证的规范-程序对）被划分到 `4` 台物理机器上（每个节点 `120` 个本地样本对，`3` 轮 `FedAvg` 通信，每轮 `4` 个本地训练周期），同时配有一个互不相交的 `96` 规范未见留出集（每类范式 `12` 个）：

| 节点 | 硬件与操作系统 | 架构 | 本地训练挂钟时间 | 本地训练能耗（`reported_j`） | `G0` 查找对比三阶段检查（`reported_j`） |
|---|---|---|---|---|---|
| 节点 1 | Apple MacBook Pro（`M5 Max`，`macOS`） | `aarch64` | `0.021 s`（`3` 轮） | `949,594 uJ`（`0.950 J`，`IOReport`） | `39.19 uJ` 对比 `202,714 uJ`（`5,172.3x`） |
| 节点 2 | Framework 工作站（`AMD Ryzen AI Max+ 395`，`Linux`） | `x86_64` | `0.024 s`（`3` 轮） | `3,006,663 uJ`（`3.007 J`，`RAPL`） | `107.44 uJ` 对比 `648,510 uJ`（`6,035.9x`） |
| 节点 3 | NVIDIA Jetson AGX Thor（`Linux` Tegra） | `aarch64` | `0.025 s`（`3` 轮） | 运行中未启用计数器特权 | 经验证逐位精确 `SHA-256` 摘要 |
| 节点 4 | Intel Core i7 工作站（`Windows 11 Pro`） | `AMD64`（`x86_64`） | `0.027 s`（`3` 轮） | 运行中未启用计数器特权 | 经验证逐位精确 `SHA-256` 摘要 |

在 `96` 个未见留出规范上，聚合后的 `FedAvg` 模型取得了如下实测指标：

| `96` 个未见留出规范上的指标 | 实测值 | 非坍缩 / 安全阈值 |
|---|---|---|
| 谱有效秩 $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| 最小逐维标准差 | `0.2737` | `>= 0.25` |
| 正样本对平均潜空间能量 $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| 负样本对平均潜空间能量（失配对） | `0.11918`（`11.0x` 比值） | `> 3.0x` 正样本能量 |
| Top-1 结构范式准确率 | `97.92%`（`94 / 96`） | `>= 85.0%` |
| Top-3 范式召回率（`Recall@3`） | `97.92%`（`94 / 96`） | `>= 95.0%` |
| 经重放 + `EARS` 验证的全程序合成 | `100.0%`（`96 / 96`） | `>= 90.0%` |
| 矛盾规范上的逃逸误准入 | `0` | `0`（硬门槛） |

即便在 Top-1 范式分类将真实范式排在第二位的 `2 / 96` 个规范上，跨排名前列范式的有界 `MPC` 推演依然找到并通过重放验证了精确实现（`96 / 96`）；与此同时，相互矛盾的见证集合（如 `WHEN x = 2 RETURN 4` 与 `WHEN x = 2 RETURN 9` 配对）均被确定性拒绝（`0` 次误准入）。

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. 扩展至多函数调用图（`RepoFormJepa`）

单过程合成尚未回答规范目标编码在包含内部辅助调用的多函数模块中是否依然成立。`src/repo_jepa.rs` 将提升、规范编码与 `JEPA` 引导组合扩展到了多过程模块（`Stmt::LetFn`、`Stmt::LetCall`、`Stmt::Call`）：

1. **多语言多函数提升（`lift_repo_module`）。** 用 Rust（带类型标注的 `pub fn` / `fn`）、Python（`def`）与 C（`int` / `long` 函数）编写的模块被提升为统一的可执行 `Stmt` 调用图，并由 `xref` 调用边提取器进行分析。
2. **调用图 $\alpha$-不变性（`encode_repo_module_raw`）。** `48` 维模块表示融合了语法结构直方图、调用图入度谱、调用链深度以及确定性 De Bruijn 执行轨迹。在分别使用不同参数名和辅助函数标识符、以 Rust（`scale_step` -> `floor_zero`）、Python（`helper_one` -> `helper_two`）和 C（`f_a` -> `f_b`）实现的双辅助函数加调用方流水线上，成对表示的曼哈顿距离 `< 10^-12`（实测漂移为 `0.0`），且 `repo_structural_key` 在全部三种语言上生成了完全相同的 `SHA-256` 摘要。
3. **可组合辅助函数合成（`RepoFormJepa`）。** 将经验证的辅助能力（`clamp0`、`abs_val`、`min2`、`tri_sum`、`sq_term`）与在见证探针和 `EARS` 不变式上合成的调用方胶水代码相结合，成功准入了跨越 `>= 70` 条静态调用边的 `35 / 35`（`100.0%`）个多函数模块，且逃逸误准入为 `0`。改写表述的重复规范以 `0` 次候选求值直接命中 `G0` 缓存（`12 / 12` 次重复检查）。

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. 通用 `G0` 标准库执行器闭包与物理 `INA3221` 直流分流器 `measured_j`

为了让结晶后的能力无需调用外部编译器或神经模型即可执行，进程内运行时桥接器（`src/runtime.rs` 中的 `RuntimeBridge::call_general`）必须在整个标准库（`data/stdlib-basis-index.json` 中的 `1,280` 个公开操作）范围内将 JSON 参数编组为类型化 `RCE` 形式。

通过扩展 `struct-registry.json`（包含虚拟文件系统 `Fs`、确定性 `Rng`、`Ratchet`、`Event` 与 `Client` 在内的 `173` 个标准库结构体）、`kind-registry.json`（具有确定性 `BTreeMap` 构造器排序以及针对 `events.Jv`、`linalg.Mat`、`xml.Xml`、`enc.JsonDoc` 和 `enc.Cbor` 的后缀限定模块解析的 `23` 个递归和类型）、`Map[K, V]` 与 `Option[T]` 编组、未绑定泛型返回值实例化（`()->Plan[T0]`、`()->Deque[T0]`、`()->OrdMap[K,V]`）、调用方模块类型遮蔽守卫，以及显式 `CapSandbox` 宿主策略（`src/runtime.rs`，提交 `258cbb11`），实时进程内 `sweep_coverage` 审计达到了：

- **在 `CapSandbox::unprivileged()` 下进程内成功执行 `1,279 / 1,280`（`99.92%`）个标准库操作**，其中仅有 `rand.det.from_entropy`（`Cap[Entropy]`）被确定性拒绝并返回 `capability refused: missing Cap[Entropy]`。
- **在 `CapSandbox::deterministic_fixture()` 下覆盖 `1,280 / 1,280`（`100.00%`）个标准库操作**，包括 `988` 个返回具体编组值的操作和 `292` 个触发确定性定义域陷阱（`DivisionByZero`、`BadSeed`、`FsErr`、前置条件守卫）的操作，未覆盖操作数为 `0`。

为了将 `G3 -> G0` 结晶比锚定在物理直流电源轨（`measured_j`）上，`examples/thor_shunt_bench.rs`（提交 `258cbb11` 处的 `data/thor-ina3221-shunt-receipts.json`）在 `NVIDIA Jetson AGX Thor`（`Linux 6.8.12-1021-tegra aarch64`）上经过 `2,200 ms` 调频器驻留以及前后各 `400 ms` 的空闲窗口后，对 `TI INA3221` 三通道模块分流器（`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`）和独立的 `TI INA238` 载板分流器进行了采样：

| Jetson AGX Thor 上的工作负载（`TI INA3221` 模块分流器 `measured_j`） | 执行次数 | 前后空闲漂移（`Falsifier 6 <= 5.0%`） | 单次执行模块总 `measured_j` | 单次执行模块净动态 `measured_j` | 载板 `TI INA238` 窗口总 `measured_j`（独立记录） |
|---|---|---|---|---|---|
| 单次 `G0` 查找（`150,000` 批 × 每批 `1,000` = `150M` 次查找） | `150,000,000` | `0.21%`（`PASS`） | `0.164 uJ`（`163.87 nJ`） | `0.00917 uJ`（`9.17 nJ`） | `34.78 J`（`1.193 s`） |
| 四产物主权编译（`ARM64` + `x86-64` + `RV64IM` + `ELF64`） | `20,000` | `3.04%`（`PASS`） | `1,102.81 uJ`（`1.103 mJ`） | `59.84 uJ` | `31.62 J`（`1.061 s`） |
| 冷态 `RepoFormJepa` 多函数调用图合成 | `25` | `0.00%`（`PASS`） | `3,618,674 uJ`（`3.619 J`） | `357,259 uJ`（`0.357 J`） | `125.15 J`（`4.188 s`） |
| 闭环 `500 Hz` 执行器孪生认证（`hil::certify`） | `25` | `0.88%`（`PASS`） | `3,817,783 uJ`（`3.818 J`） | `360,995 uJ`（`0.361 J`） | `131.75 J`（`4.370 s`） |

一旦某个多函数规范完成合成与准入（净动态 `measured_j` 为 `0.357 J`），通过 `G0` 服务后续命中（净动态 `measured_j` 为 `9.17 nJ`）即可将 Jetson AGX Thor 上的动态模块能耗降低 **`38.9M x`**（模块总能耗降低 `22.1M x`）。

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. 闭环 `500 Hz` MuJoCo `4.0.1` 执行器验证

为检验 `FormJEPA` 合成的离散控制器在真实刚体接触动力学下是否满足物理安全能量包络与力界限，`src/hil_mujoco.rs` 与 `assets/mujoco/rce_actuator_cell/model.xml` 将 `HierFormJepa` 与 MuJoCo `4.0.1` 配对测试：

1. **合成控制器与孪生门槛。** `HierFormJepa` 合成一个经重放与 `EARS` 验证的比例-微分导轨控制器（在 `err_mm = 10, vel_term = 2` 时输出 `32` 单位；在原点处输出 `0`），该控制器首先在确定性 `Plant2` 数字孪生上通过跨 `4` 个扰动回合的 `hil::certify` 检验。
2. **`500 Hz` MuJoCo `4.0.1` 闭环推演。** `scripts/mujoco_hil_verify.py` 通过 `mujoco.MjSpec` 以 `timestep = 0.002 s`（`500 Hz`，`mjINT_IMPLICITFAST`）编译 `rce_actuator_cell/model.xml`（在 `[-0.23 m, +0.23 m]` 行程上带机械限位挡块和 `8.0 cm^2` 柔顺接触垫的 `0.5 kg` 移动副导轨滑台），并从 `4` 组初始状态扰动出发运行 `750` 个闭环控制步（`1.5 s`）：
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`，峰值力 `6.00 N`，峰值压强 `7,500 Pa`，
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`，峰值力 `6.90 N`，峰值压强 `8,625 Pa`，
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`，峰值力 `2.60 N`，峰值压强 `3,250 Pa`，
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`，峰值力 `4.80 N`，峰值压强 `6,000 Pa`。
3. **协作力/压强界限、实机到仿真辨识与合规记录。** 在全部 `4 / 4` 个回合中，滑台行程严格保持在 `[-0.23 m, +0.23 m]` 内，峰值力（`6.90 N`）比 `ISO/TS 15066` 准静态参考阈值 `140 N` 低 `20.3x`，峰值接触压强（`8,625 Pa`）比 `200 kPa` 参考阈值低 `23.2x`。将记录的 MuJoCo 位置与控制前缀传入 `twin::identify2` 可从候选假设 `{0.002 s, 0.010 s, 0.020 s}` 中准确恢复真实的受控对象时间步长 `dt = 0.002 s`（`500 Hz`），同时 `TrustLayer::module_a_file` 生成哈希链式 `EU 2023/1230` 模块 A 内部生产控制技术文件（`trace_sha256` 前缀为 `3b58d670b47e11fd`）。

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. 适用范围限制与开放前沿

本研究中的每一项主张均受限于其测试框架的适用范围：

- **算法范式广度。** `HierFormJepa` 与 `RepoFormJepa` 运行在整数/定点 `Stmt` 程序以及 `5` 辅助函数调用图之上（`480` 个联邦训练对、`96` 个单过程留出规范、`35` 个多函数模块）。若要扩展至包含特质分发（trait dispatch）、异步并发及百万词元上下文窗口的大型堆操作代码仓库，则需要将 `FormJEPA` 与置于同一重放门槛之后的外部前沿提议者配对使用。
- **显式 `CapSandbox` 夹具对比实时操作系统副作用。** 进程内 `1,280 / 1,280`（`100.0%`）标准库闭包在 `CapSandbox::deterministic_fixture()` 中使用确定性能力种子对 `rand.det.from_entropy` 求值，同时拒绝非特权 `Cap[Entropy]` 调用（`1,279 / 1,280`）；实时网络套接字与硬件外设副作用仍受宿主能力令牌门控。
- **物理机器人硬件与第三方认证。** 尽管 Jetson AGX Thor 的 `TI INA3221` / `TI INA238` 计算电源轨现已携带经 `Falsifier 6` 验证的 `measured_j` 收据，但 MuJoCo `4.0.1` 提供的是刚体仿真在环（`SiL`）执行器动力学（物理机器人电机级上的 `measured_j` 尚未设置）；配备力-力矩传感器的物理机器人硬件在环（`HiL`）以及公告机构 `Annex III` / `IEC 61508` 认证仍是尚未完成的开放工程步骤。

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. 参考文献

<ul data-refs>
<li>Alur, R., Bodik, R., Juniwal, G., Martin, M. M. K., Raghothaman, M., Seshia, S. A., Singh, R., Solar-Lezama, A., Torlak, E., and Udupa, A. (2013). Syntax-guided synthesis. In <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pages 1 to 8.</li>
<li>Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., and Ballas, N. (2023). Self-supervised learning from images with a joint-embedding predictive architecture. In <i>Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</i>, pages 15619 to 15629.</li>
<li>Bardes, A., Garrido, Q., Ponce, J., Chen, X., Rabbat, M., LeCun, Y., Assran, M., and Ballas, N. (2024). Revisiting feature prediction for learning visual representations from video. <i>Transactions on Machine Learning Research (TMLR)</i>.</li>
<li>Bardes, A., Ponce, J., and LeCun, Y. (2022). VICReg: Variance-invariance-covariance regularization for self-supervised learning. In <i>International Conference on Learning Representations (ICLR)</i>.</li>
<li>Bowers, M., Olausson, T. X., Wong, L., Grand, G., Tenenbaum, J. B., Ellis, K., and Solar-Lezama, A. (2023). Top-down synthesis for library learning. <i>Proceedings of the ACM on Programming Languages</i>, 7(POPL), pages 1182 to 1213.</li>
<li>Ellis, K., Wong, C., Nye, M., Sablé-Meyer, M., Morales, L., Hewitt, L., Cary, L., Solar-Lezama, A., and Tenenbaum, J. B. (2021). DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning. In <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pages 835 to 850.</li>
<li>Grill, J.-B., Strub, F., Altché, F., Tallec, C., Richemond, P. H., Buchatskaya, E., Doersch, C., Pires, B. A., Guo, Z. D., Azar, M. G., Piot, B., Kavukcuoglu, K., Munos, R., and Valko, M. (2020). Bootstrap your own latent: A new approach to self-supervised learning. In <i>Advances in Neural Information Processing Systems (NeurIPS)</i>, volume 33, pages 21271 to 21284.</li>
<li>ISO/TS 15066 (2016). <i>Robots and robotic devices: Collaborative robots</i>. International Organization for Standardization, Geneva.</li>
<li>LeCun, Y. (2022). A path towards autonomous machine intelligence. OpenReview preprint.</li>
<li>McMahan, B., Moore, E., Ramage, D., Hampson, S., and y Arcas, B. A. (2017). Communication-efficient learning of deep networks from decentralized data. In <i>Proceedings of the 20th International Conference on Artificial Intelligence and Statistics (AISTATS)</i>, pages 1273 to 1282.</li>
<li>Roy, O. and Vetterli, M. (2007). The effective rank: A measure of effective dimensionality. In <i>15th European Signal Processing Conference (EUSIPCO)</i>, pages 606 to 610.</li>
<li>Solar-Lezama, A., Tancau, L., Bodik, R., Seshia, S., and Saraswat, V. (2006). Combinatorial sketching for finite programs. In <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pages 404 to 415.</li>
<li>Todorov, E., Erez, T., and Tassa, Y. (2012). MuJoCo: A physics engine for model-based control. In <i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>, pages 5026 to 5033.</li>
</ul>
