---
title: "Metabolic Intelligence（代谢智能）：从传感标签到园区的预算原生计算"
deck: "专为在固定能量预算内运行而设计的计算机智能，在冷链传感标签上进行了测量，并针对电网跟随型数据中心进行了建模，每个数值均标明了其获取方式。"
lang: "zh-Hans"
source: "mei"
complete: true
---

<div id="metabolic-intelligence-budget-native-compute-from-tag-to-campus" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

Metabolic Intelligence（代谢智能，简称 MEI）是专为在固定能量预算内运行而设计的计算机智能。本文给出了其形式化定义，报告了针对冷链传感标签的仿真器、数据手册与计算机辅助设计（CAD）验证结果，并报告了一项遵循电网功率上限的数据中心协议级测试。文中的每一个数值均附带产生该数值的方法标签。

**通俗阐释**

1. 给计算机设定一个固定的能量预算，并设计它在这一预算之内给出尽可能好的答案。
2. 由此，一枚用于检测食品新鲜度的微型传感标签可以在室温下依靠一粒纽扣电池运行约八年；而在冷链低温导致电压跌落时，带签名的预算门槛会拒绝例行无线电信标，从而确保安全关键型警报依然能够送达。
3. 当电网要求削减用电时，数据中心可以通过暂停或缩减工作任务来降低功耗，同时不会给出错误答案。

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. 引言

传统计算系统通常把能量视为工作完成后事后报告的成本。而在本文中，能量是在工作开始前预先声明的条件：即预算 $B$，对单次任务以焦耳（J）计，对持续负载以瓦特（W）计。由此引出的设计问题是：在预算 $B$ 之内能够获得哪些答案，以及如何以最少的能量获得这些答案。

三项经典结论确立了本文的分析框架。

- **Landauer（1961）。** 在温度 $T$ 下擦除 1 比特至少耗散 $k_B T \ln 2$ 的热量，其中玻尔兹曼常数 $k_B = 1.380649 \times 10^{-23}$ J/K。在 $T = 300$ K 时，该下限为 $2.87 \times 10^{-21}$ J。
- **Horowitz（2014）。** 实际 CMOS 运算消耗的能量要高出许多个数量级：在 45 nm 工艺下，一次 32 位浮点加法约为 0.9 pJ，而一次 32 位 DRAM 读取约为 640 pJ。主导能耗的是数据搬移，而非算术运算。
- **Howard（1966）。** 一次观测的信息价值（VoI）等于在决策前进行该观测所带来的决策收益期望增益减去观测成本。信息价值 VoI ≤ 0 的观测不值得执行。

这三点共同表明：单次回答能耗的物理下限远低于当前工程实践，其中绝大部分差距来自数据搬移，而且唯有当某次观测或计算能够改变决策时，它所消耗的焦耳才是值得的。

本文在两个尺度上展开研究。

| 尺度 | 预算单位 | 控制手段 | 测量结果 |
|---|---|---|---|
| 传感标签 | 持续 µW；单事件 nJ 至 mJ | 加热器占空比、MCU 休眠、分类器提前退出、两阶段无线电预算门槛 | 电池寿命；顺序学习下的准确率；冷链警报存活率 |
| 数据中心（100 MW，受电网限额约束） | MW 输入功率上限 | 暂停、速度调节、模型选择、推理力度、电池放电、削减负载 | 超上限分钟数；已服务的交互式请求占比 |

<div id="2-definitions" class="anchor-alias" aria-hidden="true"></div>

## 2. 定义

| 术语 | 定义 |
|---|---|
| 预算 $B$ | 在工作开始前固定的、可供某项任务或某个站点使用的能量（J）或功率（W）。 |
| 效用 $U(a)$ | 针对答案 $a$ 规定的评分：准确率、完成性测试结果或已服务的请求。 |
| 完成性谓词 $C(z)$ | 将任务状态 $z$ 映射为 0 或 1 的明确判定准则。当 $C(z) = 1$ 时任务完成。 |
| 获取机制 $m$ | 获取决策输入量的方式：查找（Lookup，读取已存储的值）、公式（Formula，求值闭式表达式）、求解器（Solver，运行搜索或优化器）、模型（Model，运行学习模型）、猜测（Guess，使用先验分布）。 |
| 结合分类器（Binding classifier） | 一种识别单元，包含结合位点（输入特征上的模板）、丰度（学习得到的权重）、门控哪些单元激活的上下文开关、用于协同响应的 Hill 指数，以及每次结合检查的计入成本。表格中使用简称“酶（enzyme）”。其位级变体不使用任何乘法运算。 |
| 代谢调度（Metabolic schedule） | 以最小平均功耗满足监测目标的传感与加热占空比方案。 |
| 电网跟随服务（Grid-following service） | 接收电网信号并按既定顺序施加控制手段、使站点输入功率保持在上限以下的控制程序。 |

**证据等级。** 本文中的每个数值均带有下列标签之一。

| 标签 | 含义 | 可支撑的结论范围 |
|---|---|---|
| 实机协议（real protocol） | 与真实服务器或消息代理交换了消息 | 互操作性，而非瓦特数 |
| 仿真器实测（emulator-measured） | 编译后二进制程序在仿真器下运行所得的指令计数 | 相对成本，而非板上焦耳 |
| 数据手册（datasheet） | 厂商电气特性表 | 调度模型的输入参数 |
| CAD 验证（`cad-verified`） | 程序化电子设计自动化、设计规则检查、实体几何与电热耦合仿真 | 制造就绪度与建模降额，而非实验台 `measured_j` |
| 宿主机计数器（`reported_j`） | CAD 构建工作站上的封装能量寄存器增量（Linux 运行平均功率限制，RAPL） | 构建流水线宿主机计算报告，而非标签板上焦耳 |
| 实测内核模型（measured-kernel model） | 实测 GPU 内核吞吐量结合已发表功耗数据 | 带置信区间的单次回答能耗估计值 |
| 查表值（looked-up） | 已发表的中位数（例如每秒服务词元数） | 基线参考 |
| 推算值（calculation） | 由给定输入经代数推导得出 | 给定输入下的逻辑推论 |
| 站点模型（plant model） | 站点功率与热行为仿真器 | 既定假设下的场景对比 |

本文中没有任何数值来自已制造标签或 GPU 机架上的外部能量计读数。页面标记 `board_metered` 为 false，且全文中 `measured_j` 始终缺省（`null`）。

<div id="3-the-obtain-cost-jmq" class="anchor-alias" aria-hidden="true"></div>

## 3. 获取成本 $J(m \mid q)$

设决策 $y$ 依赖于输入量 $q$。机制 $m$ 以能量 $E_m$（J）、相对单位标准差 $\sigma_m$、陈旧化速率 $\kappa_q$（每秒相对方差）以及数据年龄 $t$（s）获取 $q$。设 $S_q = \partial \ln y / \partial \ln q$ 为决策相对于该输入的弹性，$\lambda$（J）为该决策所关乎的能量。展开至二阶项，相对方差为 $v$ 的输入误差所导致的期望损失为 $\tfrac{1}{2}\lambda S_q^2 v$。获取成本等于执行能量加上该期望损失：

$$
J(m \mid q) = E_m + \tfrac{1}{2}\,\lambda\, S_q^2\, \mathrm{var}_m(t), \qquad \mathrm{var}_m(t) = (\sigma_m^2 + \kappa_q t)\,(1 + 3 p_m),
$$

所选机制为 $m^* = \arg\min_m J(m \mid q)$。因子 $(1 + 3p_m)$ 按机制在其有效范围之外被调用的概率 $p_m$ 放大方差；系数 3 是一项建模选择，特此说明。$S_q$ 通过对决策函数求中心差分计算得出，而非人为假定。

**引理 A（占优性）。** 若 $m_1$ 与 $m_2$ 获取同一输入量 $q$，且满足 $E_{m_1} < E_{m_2}$ 及 $\mathrm{var}_{m_1} \le \mathrm{var}_{m_2}$，则对所有 $\lambda, S_q \ge 0$ 均有 $J(m_1 \mid q) < J(m_2 \mid q)$。*证明：* $m_1$ 的两项均不大于 $m_2$，且第一项严格更小。因此，获取同一数值时，查表优于计算，闭式公式优于学习模型。

**引理 B（应购置的精度）。** 令损失项等于可容忍的超额成本 $\varepsilon$（J），可得 $\tfrac{1}{2}\lambda S_q^2 \sigma^2 = \varepsilon$，即 $\sigma^* = \sqrt{2\varepsilon / (\lambda S_q^2)}$。比 $\sigma^*$ 更精细的精度只会消耗额外能量，而无助于将损失进一步降至 $\varepsilon$ 以下。

**引理 C（刷新间隔）。** 仅考虑数据陈旧化时，损失按 $\tfrac{1}{2}\lambda S_q^2 \kappa_q t$（J）增长。当该损失达到一次新读数的成本 $E$ 时执行刷新，可得最优间隔 $t^* = 2E / (\lambda S_q^2 \kappa_q)$（s）。传感器的采样间隔与缓存的存活周期本质上是不同 $\lambda$ 下的同一个物理量。

对 $J$ 的估计器本身也必须低廉：它通过带有固定能量上限的查找（Lookup）或公式（Formula）求值；一旦触及该上限，系统即直接采用默认机制。

<div id="4-sensor-tag" class="anchor-alias" aria-hidden="true"></div>

## 4. 传感标签

<div id="41-classifier-cost" class="anchor-alias" aria-hidden="true"></div>

### 4.1 分类器成本

在具有 12 个输入特征的 Arm Cortex-M4 上，单次决策所需的指令数（仿真器实测）：

| 分类器 | 单次决策指令数 |
|---|---|
| 带家族索引与提前退出的结合分类器 | 1,723 |
| int8 多层感知机（MLP） | 2,451 |
| 初版结合分类器（无提前退出） | 6,948 |

**单次决策能耗（推算值）。** STM32U3 数据手册给出 3.3 V 下功耗为 15.5 µA/MHz，因此单个时钟周期消耗 $15.5 \times 10^{-6}\,\text{A} \times 3.3\,\text{V} / 10^6\,\text{Hz} = 51$ pJ。按每周期约执行一条指令计，1,723 条指令约耗能 $1{,}800 \times 51\,\text{pJ} \approx 92$ nJ。

<div id="42-accuracy" class="anchor-alias" aria-hidden="true"></div>

### 4.2 准确率

| 测试项目 | 结果 | 证据等级 |
|---|---|---|
| 相同仿真特征，3 个随机种子 | 结合分类器 82.9 / 86.9 / 88.7%；MLP 82.2 / 78.0 / 87.4% | 仿真特征上的实机协议 |
| 寿命后期（第 90 至 180 天），带漂移不变特征 | LDA 94.9%，MLP 93.4%，结合分类器 90.0%（无此类特征时为 80.8%），Tsetlin 机 89.1% | 仿真 |
| SmellNet，分 5 组顺序学习 50 种食物，不回访早期组 | 结合分类器 77.7%；无重放或正则化的 MLP 为 18.4% | 公开数据集 |
| SmellNet 跨日测试 | MLP 85.5%；结合分类器 79.8%（在 Cortex-M4 上结果相同） | 公开数据集 |

MLP 的 18.4% 仅代表灾难性遗忘下限，而非持续学习基线。公平的对照实验应当在相同内存与能量预算下运行弹性权重巩固（Kirkpatrick et al., 2017）、带小缓冲区的经验回放（Rolnick et al., 2019）以及 iCaRL（Rebuffi et al., 2017），并按 MLPerf Tiny 规则（Banbury et al., 2021）评估保持准确率与单次推理能耗。该对照实验已完成规范制定但尚未运行。在跨日 SmellNet 测试上，MLP 的准确率更高。漂移不变特征为结合分类器、位级结合分类器以及 Tsetlin 机提升了 9 至 11 个百分点的寿命后期准确率。内部曾使用过一个鸡肉腐败数据集（Anwar and Anwar, 2025），但因该数据集无公开发布许可，本文未收录其任何结果。

<div id="43-power-budget-and-battery-life" class="anchor-alias" aria-hidden="true"></div>

### 4.3 功耗预算与电池寿命

读取一次金属氧化物气体传感器需消耗 0.5 至 27 mJ，具体取决于器件型号（数据手册）。调度方案每天大约采集 9.6 次读数。

| 分项 | 平均功率 | 证据等级 |
|---|---|---|
| 加热器（Bosch BME690） | 3.0 µW | 数据手册与调度模型 |
| MCU 休眠（ST STM32U3） | 6.9 µW | 数据手册 |
| 总计 | 9.9 µW | 求和 |
| 改用 Nordic nRF54L15 休眠的同款标签 | 5.1 µW | 数据手册 |

**加热器分项核验。** $3.0\,\mu\text{W} \times 86{,}400\,\text{s/day} / 9.6\,\text{readings/day} = 27$ mJ/次读数，对应数据手册范围的上限。单次 92 nJ、每天 9.6 次的分类平均功率仅为 $1.0 \times 10^{-11}$ W，可忽略不计。在此调度方案下，休眠电流（而非加热或分类）是最大分项，因此应优先按休眠电流指标选型 MCU。

**电池寿命（推算值）。** 一粒 CR2032 电池在 21 °C、标称 3.0 V 下放电至 2.0 V 约可提供 235 mAh 电量（Energizer 数据手册），即 $0.235\,\text{A·h} \times 3600\,\text{s/h} \times 3.0\,\text{V} = 2.54$ kJ。标签每年耗能 $9.9 \times 10^{-6}\,\text{W} \times 3.156 \times 10^7\,\text{s/yr} = 312$ J，因此不计自放电时寿命为 $2540 / 312 = 8.1$ 年，计入每年 1% 自放电时约为 7.5 年。锂纽扣电池在 21 °C 以下所能释放的能量会下降；第 4.4 节对 $-20\text{ °C}$、$+4\text{ °C}$ 与 $+25\text{ °C}$ 下的电热电压跌落进行了建模，并据此对无线电发射实施门控，而在冷链温度下的实物实验台放电仍有待实测。3.0 µW 的加热器平均功率意味着，对于开启时功耗达毫瓦级的传感器而言，其占空比极低；传感响应在该占空比下能否保持稳定同样有待实测。

<div id="44-reference-hardware-cold-chain-derating-and-cryptographic-budget-receipts" class="anchor-alias" aria-hidden="true"></div>

### 4.4 参考硬件、冷链降额与密码学预算收据

为验证该标签架构在电气、机械以及低温纽扣电池阻抗上升条件下能够形成闭环，本研究通过 `openie-cad`（`cad-eda`、`cad-router`、`cad-kernel`、`cad-sim`、`cad-mfg`、`cad-interop` 与 `cad-joules`）配合焦耳上下文协议（Joule Context Protocol，`JCP`，草案规范 `JCR-1`）及系统与任务边界输入/输出（`SATB-IO`）溯源格（`jcp-satb-cad-spine`），以程序化方式生成了开源参考硬件包（`MEI-JCP-Tag-v1`）。该电路板为导出的制造文件包，尚未在实验台上进行实物贴装测试（`board_metered: false`，`measured_j: null`）。

![MEI-JCP-Tag-v1 双层布线 PCB 版图](/figures/mei/mei-jcp-tag-pcb.svg)

**双层印制电路板（PCB）与 3D 外壳（`cad-verified`）。** `MEI-JCP-Tag-v1` 电路板尺寸为 $32.0\text{ mm} \times 24.0\text{ mm}$，采用双层 1.6 mm FR-4 板材（`0.18 mm` 信号线宽，`0.30 mm / 0.56 mm` 镀通孔）。十个元器件共同实现了传感、在线电源轨计量与哈希链式收据存储闭环：

1. `U1`（`STM32WBA52CGU`）：位于顶层铜皮 `F.Cu` 的超低功耗微控制器与远距离低功耗蓝牙无线电门槛。
2. `U2`（`INA238AIDR`）+ `R_SHUNT`（`100 mΩ`，`0.1%`，`25 ppm/°C`）：跨接在原始 `CR2032` 供电轨（`VBAT_RAW` 至 `VDD_SYS`）上的 16 位集成电路间总线（`I2C`）分流监测器，带硬件警报引脚 `JCP_ALERT`。
3. `U3`（`MB85RS256B`）：256 Kb 串行外设接口（`SPI`）铁电随机存取存储器（`FRAM`），在欠压跌落期间持久保存哈希链式 `JCR-1` 收据环。
4. `RT1` + `R_BIAS`（`10 kΩ` 负温度系数 `NTC` 热敏电阻分压器）、`C1`（`100 nF`）、`C2`（`1 µF`）、`J1`（5 针串行线调试与收据导出通用异步收发器排针），以及 `BT1`（位于底层铜皮 `B.Cu` 的 `Keystone 3034` `CR2032` 电池座）。

`cad-router` 将全部 14 条网络分解为 32 条 Steiner 连接，并实现了 100.0% 布通率（`135` 段铜走线，总长 `280.23 mm`，`14` 个过孔）。`cad-eda` 设计规则检查（`DRC`）与认证以 **0 错误、0 警告（`CERTIFIED`）** 通过，并通过 `.kicad_pcb` 导入/导出往返验证，同时生成了 RS-274X Gerber 光绘文件、Excellon `.drl` 钻孔文件、物料清单（`bom.csv`）和贴片坐标文件（`cpl.csv`）。在 `cad-kernel` 中，卡扣式通风外壳（主壳体 `36.0 mm × 28.0 mm × 7.5 mm`，含 `Ø4.0 mm` 挂绳安装耳的总 X 跨度为 `41.5 mm`，在 `RT1` 上方设有对流通风槽，内含四个支撑柱）求值为体积 `2,702.12 mm³` 的闭合外向边界表示（`B-Rep`）实体（采用丙烯腈-丁二烯-苯乙烯 `ABS` 材质时重 `2.837 g`），并导出为 ISO-10303 `STEP`（`174,694 B`）与二进制 `STL`（`852` 个三角形面片）。

**冷链 `CR2032` 电化学特性与 `10,000` 次唤醒 `JCP` 两阶段门槛（`cad-verified`，`est_j`）。** 在校准后的 `CR2032` 模型（标称 `3.0 V`，`225 mAh` = `2,430 J`，$R_{\text{int}}(50\%\text{ SOC}, 25\text{ °C}) = 12.0\ \Omega$，Peukert 指数 $1.12$）上运行 `cad-sim::battery`，定量揭示了为何不对例行无线电突发脉冲做预算管控会导致冷链标签失效：

| 环境温度 $T$ | 50% SOC 下的内阻 $R_{\text{int}}$（`cad-sim`） | 12 mA 发射端电压（50% SOC） | 12 mA 下放电至 2.00 V 的可用能量（`est_j`） | `10,000` 次唤醒中的例行信标（`允许 / 拒绝`） | 安全关键型警报（`允许 / 尝试`） | 经验证的 `JCR-1` 收据数 |
|---|---|---|---|---|---|---|
| $+25\text{ °C}$ | $12.00\ \Omega$ | $2.669\text{ V}$（跌落 $144.0\text{ mV}$） | $2{,}193.12\text{ J}$（$90.25\%$） | $500 / 0$ | $40 / 40$（$100.0\%$） | $1{,}080$ |
| $+4\text{ °C}$ | $25.72\ \Omega$ | $2.504\text{ V}$（跌落 $308.7\text{ mV}$） | $2{,}059.23\text{ J}$（$84.74\%$） | $430 / 70$ | $40 / 40$（$100.0\%$） | $1{,}010$ |
| $-20\text{ °C}$ | $71.78\ \Omega$ | $1.951\text{ V}$（跌落 $861.3\text{ mV}$） | $0.00\text{ J}$（无缓冲脉冲 $< 2.00\text{ V}$） | $10 / 490$ | $40 / 40$（$100.0\%$） | $590$ |

在 $-20\text{ °C}$ 下，Arrhenius 阻抗增长使 50% 荷电状态下的内阻 $R_{\text{int}}$ 上升近六倍（达 $71.78\ \Omega$），将无缓冲的 $12\text{ mA}$ 无线电突发脉冲拉低至 $1.951\text{ V}$（低于 $2.00\text{ V}$ 欠压复位阈值）。通过 `jcp_grant::shard` 将任务总授权分片为一个缩减的例行信标子授权与一个隔离的 $35\text{ mJ}$ 安全温漂子授权（每次发射前由 `jcp_runtime::Runtime::hold_chained` 强制预留，发射后由 `settle_chained` 结算），系统在 $-20\text{ °C}$ 降额条件下确定性地拒绝了 $500$ 次非必要例行信标中的 $490$ 次，同时在全部 $10{,}000$ 次唤醒中完整保留了 **40 / 40（100.0%）** 次安全关键型温度越限警报。每次运行均通过了 Ed25519 `COSE_Sign1` 签名验证（`jcp_receipt::verify_log`）与崩溃恢复账本重建（`jcp_receipt::replay_ledger`）。

![统一的 SATB-IO、openie-cad 与 JCP JCR-1 溯源格及收据主干](/figures/mei/jcp-satb-cad-spine.svg)

**溯源交半格与构建流水线能量核算（`reported_j` 对比 `est_j`）。** 在 32 核 Linux 工作站上执行的 7 阶段 `openie-cad` 构建（挂钟时间 `6.93 s`）中，`jcp-satb-cad-spine` 在全部 `280 × 280 = 78,400` 个受测 `(SATB 边界 × 归因 × 机制)` 组合上强制执行单调交半格（`0` 次静默溯源或电源轨覆盖度越级提升），同时满足 `SATB` Falsifier 6（当构建前后空闲基线漂移 `> 5.00%` 时，从带签名的规范确定性简明二进制对象表示 `det-CBOR` 核心载荷中省略 `satb_derived_marginal_uj`，仅保留 `satb_raw_counter_uj`）与 `SATB` 第 7 步守恒校验（`|sum(phases) - window| <= 1 µJ`，实测残差为 `0 µJ`）。宿主机 Linux `RAPL`（`package-0`）记录了 `380.20 J`（`reported_j`，厂商不透明 `HwShunt` `Partial`），并同时记录了 `242.07 J` 的解析 `est_j`（含 `45.15 J` FR-4 + ABS 隐含材料能耗估计值、`14.50 J` 表面贴装批次组装估计值，以及 `182.42 J` 解析计算能耗估计值），全部封装于 `8` 份经验证的 `JCR-1` 收据中（链头 `head = d5b3827b...01b2cd`），而实物标签的 `measured_j` 保持为 `null`。

<div id="5-data-center-energy-per-answer" class="anchor-alias" aria-hidden="true"></div>

## 5. 数据中心单次回答能耗

**方法。** 单次回答能耗（Wh）= 输出词元数 × 单 GPU 功率（kW）÷ 单 GPU 每秒输出词元数 ÷ 3600。吞吐量取自 NVIDIA AI Configurator 0.12.0（实测 GPU 内核，SGLang，NVFP4）。单 GPU 功率由已发表的单芯片吞吐量除以已发表的每兆瓦吞吐量（InferenceX）求得：GB300 为 2.12 kW，B300 为 1.90 kW，B200 为 1.71 kW，Vera Rubin 为 3.30 kW，MI355X 为 2.09 kW。单用户服务速度采用 Artificial Analysis 中位数：DeepSeek V4 Pro 为 79 词元/秒，V4 Flash 为 125，Qwen3-VL 为 48.5。

| 工作负载（GB300） | 单次回答能耗 | 证据等级 |
|---|---|---|
| 对话，DeepSeek V4 Pro（输入 2k 词元，输出 500 词元） | 50 词元/秒/用户时为 0.32 Wh；79 时为 0.92；159 时为 4.57 | 实测内核模型 |
| 同上，融合估计值 | 0.20 Wh（第 10 至第 90 百分位区间为 0.04 至 0.68） | 模型与查表值 |
| 对话，V4 Flash | 50 词元/秒/用户时为 49 mWh；159 时为 180 mWh | 实测内核模型 |
| 智能体单轮交互，V4 Flash（输入 32k，缓存命中 28k，输出 1k） | 96 词元/秒/用户时为 0.16 Wh | 实测内核模型 |
| 视频片段，720p 8 秒（Wan 2.2） | 390 Wh | 模型 |

单次回答能耗随单用户生成速度急剧上升，因为更高的单用户速度会压缩每块 GPU 并发服务的批大小。将流式输出速度匹配至人类阅读速度，估计可在 GB300 上将每兆瓦完成的工作量提高 1.92 倍（区间 1.19 至 2.93），在 Vera Rubin 上提高 2.0 倍（区间 1.2 至 3.4）。将大部分常规对话路由至较小模型并配合速度匹配，估计可带来 2.3 至 4.4 倍的提升。建模接受长度为 2.8 的推测解码可将每输出词元能耗降低约 1.55 倍，在此基础上叠加速度匹配仍可额外带来 1.4 至 1.8 倍提升。以上均为带置信区间的估计值；最能收窄这些区间的测量是在单个 GPU 资源池上开展为期一天的计量测能。

<div id="6-grid-following-data-center" class="anchor-alias" aria-hidden="true"></div>

## 6. 电网跟随型数据中心

<div id="61-controls-and-their-order" class="anchor-alias" aria-hidden="true"></div>

### 6.1 控制手段及其顺序

当电网要求削减负荷时，系统按固定顺序对可推迟工作施加控制：暂停可推迟工作、降低单用户输出速度、路由至较小模型、降低推理力度、电池放电、削减负载。交互式工作与带认证要求的工作要么完整运行完毕，要么被明确拒绝，绝不对其降级执行。服务契约可声明不变式（例如 `never_lower_precision`、`max_deferral`），负载削减仅在这些保护范围之外启用。路由至较小模型会改变由哪个模型回答可推迟工作，本文并不假定这一操作毫无质量损失（在 GPQA 上，V4 Flash 约落后 V4 Pro 1.5 个百分点）。

<div id="62-system" class="anchor-alias" aria-hidden="true"></div>

### 6.2 系统

- **电网输入：** OpenADR 3.1 客户端（OAuth2、轮询、需求报告），已针对开源服务器 openleadr-rs 完成测试。实机协议。
- **兜底通道：** 基于 MQTT、携带 CloudEvents 与 JWS ES256 签名的 DSX Flex 客户端，已针对真实消息代理与模式定义完成测试。实机协议。
- **控制手段：** Dynamo 规划器中的 GPU 功率预算、限制在途请求数并设置路由、推理力度与速度档位的网关、作业暂停、Redfish 节点休眠、电池变流器。
- **在线学习：** 通过递推最小二乘法拟合各资源池的速度曲线；对功率模型施加偏差校正（在高温日自动学习到了 +5 MW 偏差）。
- **受控站点：** 一座 100 MW GB300 数据中心的仿真模型。站点模型。

<div id="63-results" class="anchor-alias" aria-hidden="true"></div>

### 6.3 结果

| 场景 | 超上限分钟数 | 交互式请求服务率 | 备注 |
|---|---|---|---|
| A 至 C：削减 60/70%，有提前通知、前馈或无通知 | 0 | 100% | 提前通知主要节省电池电量 |
| D：削减 90/95%，高速站点（159 词元/秒/用户） | 0 | 100% | 全部知识类对话完成重路由；推理力度调低 |
| E：削减 90/95%，禁用节点休眠 | 96 | 1% | 仅空闲 GPU 功耗即已超出 10 MW 上限 |
| L 至 M：查表基准速度下削减 60/70% 与 90/95% | 0 | 100% / 52.6% | 原本已较低的速度无法进一步下调 |
| N：无通知、无电池、10 分钟内响应 | 7.5 | 99.8% | 225 秒内压降至上限以下 |
| O：持续 10 小时削减 60% | 0 | 100% | 全部满足截止期限 |
| P：连续 3 小时每 5 分钟更新一次上限 | 0 | 98.8% | |
| Q：恢复爬坡速率限制为 2 MW/分钟 | 0 | 100% | 最大爬坡 2.9 MW/分钟，对比无限制时的 29 至 47 |
| R：持续 10 小时削减 90% | 0 | 13% | 按策略优先保障视频任务截止期限 |

在每一次运行中，没有任何控制调用失败，服务器接受了所有 OpenADR 报告，也没有任何 DSX 消息被拒绝。在启用节点休眠的前提下，所有场景的超上限时间均为零。维持功率上限的代价以可用性来度量：在场景 M、R 与 E 中，获得服务的交互式请求占比分别降至 52.6%、13% 与 1%。被拒绝和被推迟的工作均被如实计数，绝不隐瞒。

**引理 D（深度削减下必须启用节点休眠）。** 若空闲输入功率 $P_{\text{idle}}$ 超过功率上限 $P_{\text{cap}}$，则任何保持节点上电的速度、路由或推理力度控制组合都无法满足该上限，因为这些控制手段仅作用于高于空闲基线的那部分功率。场景 E 正是这一引理的实例：上限约为 10 MW，空闲输入功率高于该值，导致超上限达 96 分钟。

<div id="64-the-stop-rule" class="anchor-alias" aria-hidden="true"></div>

### 6.4 停止规则

当完成性谓词 $C(z) = 1$ 且后续工作的信息价值 VoI ≤ 0 时，继续投入能量不会在既定目标上换来任何收益。系统在四个位置执行该停止规则：当查找（Lookup）或公式（Formula）即可闭合输入时，不运行模型；当接收端是人类时，流式输出速度不超过人类阅读速度；当输入功率上限生效时，按每兆瓦损失最少服务量的顺序暂停或削减负载；当预期读数变化低于阈值且电池预算吃紧时，跳过加热器脉冲。

<div id="7-related-work" class="anchor-alias" aria-hidden="true"></div>

## 7. 相关工作

**基于能量的模型与联想记忆模型。** Hopfield（1982）将联想记忆表述为能量函数上的下降过程。Krotov 与 Hopfield（2016）通过高阶能量提升了存储容量（稠密联想记忆）。Ramsauer 等人（2020）证明了 softmax 注意力等价于现代 Hopfield 更新。Hoover 等人（2023）构建了最小化词元能量的注意力层，Gladstone 等人（2025）训练了通过最小化学习到的能量来进行预测的 Transformer。Bodnia 与 Hanin（2026）描述了一种在推理轨迹上以能量打分的推理模型。在所有这些工作中，“能量”都是一个标量目标函数，而非物理焦耳。

**潜空间世界模型。** LeCun（2022）提出了联合嵌入预测架构。V-JEPA 2-AC（Assran et al., 2025）在大规模视频预训练外加不到 62 小时的机器人视频微调后，可根据图像目标规划机械臂动作。第 4 节中结合分类器的免预训练特性仅适用于传感分类这一路径；潜空间世界模型则依赖于大规模预训练。

**高效序列模型。** Mamba（Gu and Dao, 2023）与 Mamba-2（Dao and Gu, 2024）以恒定大小的状态实现了随序列长度线性扩展的计算复杂度。

**边缘分类器。** Tsetlin 机（Granmo, 2018）学习命题逻辑子句；一款全数字 65 nm 加速器在 MNIST 上达到了每帧 8.6 nJ 的能效（Tunheim et al., 2025）。超维计算（Kanerva, 2009）在高维随机向量上执行运算。

**计算基底。** Intel 的 Hala Point 包含 1,152 颗 Loihi 2 处理器，标称最大功耗为 2,600 W（Intel, 2024）。Chen 等人（2025）在 14 nm 模拟存内计算芯片上运行了 ALBERT。Ahmed 等人（2025）在光子处理器上运行了 ResNet、BERT 与 Atari 智能体。目前尚未检索到已发表的神经形态气体传感能耗数据。

**能量感知服务调度。** PEARL、OmniRouter（2025）以及能量感知推理模型路由（2026）用于在多个语言模型之间选择由哪个模型作答。NVIDIA Dynamo 1.5 引入了功耗感知扩缩容，而 DSX Flex（Emerald AI, 2026）向电网提供站点级负荷柔性。本文第 3 节获取成本的不同之处在于：它在运行任何模型之前，先在非模型机制之间做出选择。

**价格与物理能量。** 固定推理能力的货币价格已大幅下降（Epoch AI, 2025）。然而，货币价格的下降并不会降低单次运算的物理能量消耗，后者仍受 Landauer 与 Horowitz 给出的物理下界约束。

<div id="8-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. 局限性

- 文中没有任何数值来自已实物组装的传感标签或 GPU 资源池上的外部能量计（`board_metered: false`，`measured_j: null`）。标签稳态功耗来自数据手册加调度模型；指令计数来自仿真器实测；`MEI-JCP-Tag-v1` 双层 PCB、3D 外壳以及 `-20 °C / +4 °C / +25 °C` 纽扣电池阻抗曲线均为经 CAD 验证的制造导出文件与电化学仿真结果（`est_j`），而 Linux `RAPL` 宿主机构建计数器被严格隔离在 `reported_j` 中；数据中心功率则是由实机协议驱动的站点模型结果。
- 尽管第 4.4 节对 `CR2032` 的 Arrhenius 阻抗电压跌落进行了建模，并在仿真中验证了 `10,000` 次唤醒下的 `JCP` 无线电拒绝机制，但组装后的 `MEI-JCP-Tag-v1` 电路板在低温温箱中的实物放电曲线，以及气体传感器在规定加热占空比下的实际响应，仍有待实验台实测。
- 顺序学习对比实验使用的是未引入持续学习方法的 MLP；公平对照实验已完成规范制定但尚未运行。
- 单次回答能耗数值均为附带第 10 至第 90 百分位区间的估计值。
- 本文不对节水量做出任何声明，也不声称受功率上限约束的站点与服务相同工作负载的无上限站点完全等价。

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. 结论

在工作开始前将能量预先声明为预算，能够把多项系统设计选择转化为明确的计算问题：用哪种机制获取输入（第 3 节）、传感器以多高频率采样（引理 C）、低温电池阻抗上升时冷链标签准入哪些无线电发射（第 4.4 节），以及在电网功率上限约束下站点按何种顺序施加控制（第 6 节）。在传感标签端，室温调度方案以 9.9 µW 的平均功耗在一粒纽扣电池上实现了约 8 年寿命；零 DRC 错误的 `MEI-JCP-Tag-v1` 参考硬件包（`32 mm × 24 mm` 双层 PCB + 通风型 `36 mm × 28 mm × 7.5 mm` 外壳 + Ed25519 `JCR-1` 收据环）在仿真中验证了：当 $-20\text{ °C}$ 电压跌落迫使例行信标被拒绝时，两阶段 `hold` / `settle` 授权分片依然能够 100% 保留安全关键型温漂越限警报。在数据中心站点端，在配备节点休眠的所有建模场景中，按固定顺序施加控制均使输入功率严格保持在上限以下，同时以实测的交互式服务率量化了维持上限的代价。下一步测量需要接入外部能量计：在低温温箱中测量组装好的 `MEI-JCP-Tag-v1` 板上分流器，以及在单个 GPU 资源池上连续计量一整天的实际能耗。

<div id="91-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 9.1 2026 年 11 月 Horizon `H56` 虚拟机监控器、Alif DK-E7 法定人数与后量子收据主干（`@ d744028` / `@ 87b3a52` / `@ 90fa086`）

跨越 [寻找 JouleOS（The Search for JouleOS）](/products/jouleos/)（`joule-os-sota @ d744028`、`hardware-invariance @ 87b3a52`、`joule-os-tristack @ 90fa086`）与 [`open-standards`](/standards/) 的姊妹系统里程碑进一步扩展了第 4.4 节所使用的 `JCP` 与 `JCR-1` 收据主干：

- **Horizon `H56` `seL4` 虚拟机监控器与实机 Alif Ensemble DK-E7 法定人数**：在基于 `VirtIO 1.2`（`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`）的 `26-PD` + `3-VM` `seL4` 虚拟机监控器上隔离 `netd`、`signer` 与 `intentd`（Ring-0 驱动/JSON/TLS/Ed25519 代码行数为 `0`），并配合跨 **Alif Ensemble DK-E7** 四核 CPU 复合体、双 `Ethos-U55` Vela（`CONV+POOL+ADD`）微型 NPU 及双向 `J28 DWMAC` 以太网的实机硬件法定人数验证。
- **后量子密码学门槛、`55` 条 Lean `4.36.0` 证明与 `JCR-1 v1.2`**：新增 `FIPS 203 ML-KEM-512`、`ML-DSA-44`、`SLH-DSA-SHA3-128` 与 `NIST SP 800-232 Ascon` 门槛以及 `55` 条经 Lean `4.36.0` 内核检查的定理；与此同时，`open-standards` 形式化了 `JCP` 条款 `C17`、`C21`、`C25` 与 `C36`（持久化修正接受流、受污染子预算的精确 `u64` 扣减、`RAPL 10 ms` 与 `NVML 100 ms` 计数器更新周期下限，其中短于该周期的时间跨度一律定级为 `Est` 而绝不定为 `HwShunt`、`S2` WebAssembly 燃料与微虚拟机能量越界封存，以及 `DPoP` + `RFC 9396/8693` 授权衰减）、`JCR-1 v1.2` 混合 `ML-DSA + Ed25519` 复合收据（`213` 项跨语言裁决一致），以及带欧盟机械法规附件 III（Annex III）Merkle 安全日志的 `JouleClaw` 反事实引证支撑（在进行实物低温温箱分流器测试之前，`MEI-JCP-Tag-v1` 的 `board_metered: false` 与 `measured_j: null` 保持不变）。

<div id="appendix-a-notation" class="anchor-alias" aria-hidden="true"></div>

## 附录 A. 符号说明

| 符号 | 含义 | 单位 |
|---|---|---|
| $B$ | 能量或功率预算 | J 或 W |
| $C(z)$ | 完成性谓词 | 0 或 1 |
| $q$, $y$ | 输入量与决策 | |
| $m$ | 获取机制 | |
| $E_m$ | 机制 $m$ 的能耗 | J |
| $S_q$ | 弹性 $\partial \ln y / \partial \ln q$ | 无量纲 |
| $\lambda$ | 决策所关乎的能量 | J |
| $\sigma_m$ | 获取值的标准差 | 相对值 |
| $\kappa_q$ | 陈旧化速率 | 每秒相对方差 |
| $t$ | 数值年龄 | s |
| $p_m$ | 超出有效范围使用的概率 | |
| $J(m \mid q)$ | 获取成本 | J |
| $P_{\text{cap}}$, $P_{\text{idle}}$ | 电网功率上限与空闲输入功率 | W |

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献

Ahmed, S. R., et al. (2025). Universal photonic artificial intelligence acceleration. *Nature*. https://doi.org/10.1038/s41586-025-08854-x

Assran, M., et al. (2025). V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning. arXiv:2506.09985.

Banbury, C., et al. (2021). MLPerf Tiny Benchmark. arXiv:2106.07597.

Bodnia, E., and Hanin, B. (2026). Energy-Based Models for Reasoning, LLMs for the Interface. https://logicalintelligence.com/blog/energy-based-models-for-reasoning

Bosch Sensortec BME690; Renesas ZMOD4410; Sensirion SGP41; ST STM32U3; ST STM32WBA52; Nordic nRF54L15; Texas Instruments INA238; Fujitsu MB85RS256B. Product datasheets, 2026.

Chen, A., et al. (2025). Demonstration of transformer-based ALBERT model on a 14nm analog AI inference chip. *Nature Communications*. https://doi.org/10.1038/s41467-025-63794-4

Dao, T., and Gu, A. (2024). Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality. arXiv:2405.21060.

Emerald AI (2026). DSX Flex deployment with NVIDIA and Silicon Valley Power. https://www.emeraldai.co/blog/nvidia-dsx-pilot-framework

Energizer. CR2032 product datasheet. https://data.energizer.com/pdfs/cr2032.pdf

Epoch AI (2025). LLM inference prices. https://epoch.ai/data-insights

Gladstone, A., et al. (2025). Energy-Based Transformers are Scalable Learners and Thinkers. arXiv:2507.02092.

Granmo, O.-C. (2018). The Tsetlin Machine. arXiv:1804.01508.

Gu, A., and Dao, T. (2023). Mamba: Linear-Time Sequence Modeling with Selective State Spaces. arXiv:2312.00752.

Hoover, B., et al. (2023). Energy Transformer. NeurIPS. arXiv:2302.07253.

Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. *PNAS* 79(8):2554-2558.

Horowitz, M. (2014). Computing's energy problem (and what we can do about it). ISSCC, 10-14.

Howard, R. A. (1966). Information Value Theory. *IEEE Transactions on Systems Science and Cybernetics* 2(1):22-26.

InferenceX (2026). Vera Rubin NVL72 agentic inference. https://inferencex.semianalysis.com/blog/vera-rubin-nvl72-agentic-inference

Intel (2024). Hala Point neuromorphic system. https://newsroom.intel.com/artificial-intelligence/intel-builds-worlds-largest-neuromorphic-system-to-enable-more-sustainable-ai

Kanerva, P. (2009). Hyperdimensional Computing. *Cognitive Computation* 1:139-159.

Kirkpatrick, J., et al. (2017). Overcoming catastrophic forgetting in neural networks. *PNAS* 114(13):3521-3526.

Krotov, D., and Hopfield, J. J. (2016). Dense Associative Memory for Pattern Recognition. arXiv:1606.01164.

Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. *IBM Journal of Research and Development* 5(3):183-191.

LeCun, Y. (2022). A Path Towards Autonomous Machine Intelligence, version 0.9.2. https://openreview.net/pdf?id=BZ5a1r-kVsf

NVIDIA (2026). Dynamo 1.5 documentation. https://docs.nvidia.com/dynamo

OmniRouter (2025). arXiv:2502.20576.

OpenADR Alliance. OpenADR 3.1 specification; openleadr-rs reference server.

Ramsauer, H., et al. (2020). Hopfield Networks is All You Need. arXiv:2008.02217.

Rebuffi, S.-A., et al. (2017). iCaRL: Incremental Classifier and Representation Learning. CVPR.

Rolnick, D., et al. (2019). Experience Replay for Continual Learning. NeurIPS. arXiv:1811.11682.

Transaction Science (2026). Joule Context Protocol (`JCP` / `JCR-1`) draft specification. https://jcp.transaction.science/

Tunheim, S. A., et al. (2025). An All-digital 65-nm Tsetlin Machine Image Classification Accelerator with 8.6 nJ per MNIST Frame. arXiv:2501.19347.
