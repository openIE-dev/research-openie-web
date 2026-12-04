---
title: "超越感觉通道坍缩：完备 7×4 生物物理输入图谱、指称三角定理与液态语言中的多通道意图"
deck: "推导出横跨 7 类能量/场载体与 4 层因果转导深度的 28 格生物至硅基输入通道空间，审计当代脑机接口（BCI）转文本流水线平均 86.3% 的容量损失，形式化指称三角与可选 @joule 运行时分离，并在 64 字节液态语言二进制线格式第 1 版（LIQB1）帧中验证 120/120 多通道意图试验。"
source: sensory-channel-collapse-bci-intent
lang: zh-Hans
complete: true
---

<div id="beyond-sensory-channel-collapse-a-complete-74-biophysical-input-atlas-the-referent-triangle-theorem-and-multi-channel-intent-in-liquid-language" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="已定义的缩略语与缩写">
  <li>AAC: 辅助与替代沟通（Augmentative and Alternative Communication）</li>
  <li>ACh: 乙酰胆碱神经调质（Acetylcholine）</li>
  <li>ACM: 美国计算机学会（Association for Computing Machinery）</li>
  <li>AI: 人工智能（Artificial Intelligence）</li>
  <li>ALS: 肌萎缩侧索硬化症（Amyotrophic Lateral Sclerosis）</li>
  <li>ASAP: 专用系统、架构与处理器会议</li>
  <li>ASCII: 美国信息交换标准代码</li>
  <li>ASHA: 美国言语-语言-听力协会</li>
  <li>BCG: 心冲击描记法机械心脏反冲传感（Ballistocardiography）</li>
  <li>BCI: 脑机接口（Brain-Computer Interface）</li>
  <li>BLAKE3: 用于 16 字节 LIQB1 因果帧完整性校验的密码学哈希函数</li>
  <li>BMI: 脑机接口（Brain-Machine Interface）</li>
  <li>BOLD: 血氧水平依赖磁共振对比度</li>
  <li>BPE: 字节对编码（Byte Pair Encoding）</li>
  <li>CACM: 《美国计算机学会通讯》（Communications of the ACM）</li>
  <li>CER: 字符错误率（Character Error Rate）</li>
  <li>CMOS: 互补金属氧化物半导体</li>
  <li>CO2: 二氧化碳</li>
  <li>CODATA: 国际科学理事会数据委员会</li>
  <li>CONFLICT: 次协调双轨 (1,1) 同时肯定与反驳冲突态</li>
  <li>CPU: 中央处理器</li>
  <li>CTRL: 控制神经肌肉研究实验室前缀（CTRL-labs）</li>
  <li>DA: 多巴胺神经调质（Dopamine）</li>
  <li>DOF: 自由度（Degrees of Freedom）</li>
  <li>DOI: 数字对象标识符（Digital Object Identifier）</li>
  <li>DVS: 动态视觉传感器异步事件相机（Dynamic Vision Sensor）</li>
  <li>ECG: 心电图（Electrocardiography）</li>
  <li>ECoG: 皮层脑电图硬膜下皮层表面记录（Electrocorticography）</li>
  <li>EDA: 皮电活动（Electrodermal Activity）</li>
  <li>EEG: 脑电图（Electroencephalography）</li>
  <li>EGG: 胃电图肠神经慢波记录（Electrogastrography）</li>
  <li>EMG: 肌电图（Electromyography）</li>
  <li>EOG: 眼电图角膜-视网膜偶极传感（Electrooculography）</li>
  <li>ERN: 错误相关负波前额中央冲突电位（Error-Related Negativity）</li>
  <li>FAIR: Meta 基础人工智能研究院（Fundamental AI Research）</li>
  <li>FSCV: 快速扫描循环伏安法（Fast-Scan Cyclic Voltammetry）</li>
  <li>GEVI: 基因编码电压指示剂（Genetically Encoded Voltage Indicator）</li>
  <li>GPT: 生成式预训练 Transformer 模型</li>
  <li>HbO2: 氧合血红蛋白</li>
  <li>HbR: 脱氧血红蛋白</li>
  <li>HCI: 人机交互（Human-Computer Interaction）</li>
  <li>HRV: 心率变异性（Heart Rate Variability）</li>
  <li>HTML: 超文本标记语言</li>
  <li>IEEE: 电气与电子工程师协会</li>
  <li>INF: IEEE-754 浮点无穷大异常状态</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LC: 脑干去甲肾上腺素能蓝斑核（Locus Coeruleus）</li>
  <li>LFP: 局部场电位（Local Field Potential）</li>
  <li>LIQB: 液态语言二进制魔数文件头前缀</li>
  <li>LIQB1: 液态语言二进制线格式第 1 版（64 字节帧）</li>
  <li>LLM: 大语言模型（Large Language Model）</li>
  <li>LM: 语言模型（Language Model）</li>
  <li>LUT6: 六输入查找表</li>
  <li>MAE: 平均绝对误差（Mean Absolute Error）</li>
  <li>MAP: 双值标注次协调逻辑（Paraconsistent Annotated Logic with Annotation of Two Values）</li>
  <li>MCG: 心磁图（Magnetocardiography）</li>
  <li>MEA: 微电极阵列（Microelectrode Array）</li>
  <li>MEG: 脑磁图（Magnetoencephalography）</li>
  <li>MLP: 多层感知机神经网络（Multi-Layer Perceptron）</li>
  <li>MMG: 肌音图横向肌肉压力传感（Mechanomyography）</li>
  <li>MUAP: 运动单元动作电位（Motor-Unit Action Potential）</li>
  <li>MUX: 多路复用器</li>
  <li>NAN: 非数值（Not-a-Number）IEEE-754 浮点异常状态</li>
  <li>NCL: 空约定逻辑（Null Convention Logic）无时钟双轨硬件系列</li>
  <li>NE: 去甲肾上腺素（Norepinephrine）</li>
  <li>NEJM: 《新英格兰医学杂志》（New England Journal of Medicine）</li>
  <li>NULL: 双轨 (0,0) 证据不足等待间隔态</li>
  <li>NV: 金刚石氮-空位量子自旋缺陷（Nitrogen-Vacancy）</li>
  <li>NWB: 神经数据无边界标准容器模式（Neurodata Without Borders）</li>
  <li>OD: 光密度（Optical Density）</li>
  <li>OPM: 光泵磁力计（Optically Pumped Magnetometer）</li>
  <li>P300: 约 300 ms 处的顶叶正相事件相关电位</li>
  <li>PASS: 预注册证伪器校验通过</li>
  <li>PNAS: 《美国国家科学院院刊》</li>
  <li>RAPL: 运行平均功率限制片上能量计数器接口</li>
  <li>REFUTED: 双轨 (0,1) 负向否决或反驳状态</li>
  <li>REPLAY: 确定性逐位精确校验前缀</li>
  <li>REST: 表述性状态转移（Representational State Transfer）</li>
  <li>RNN: 循环神经网络（Recurrent Neural Network）</li>
  <li>ROI: 感兴趣区域（Region of Interest）</li>
  <li>ROLE: 代数 Kanerva 超维角色向量前缀</li>
  <li>SCBI: 感觉通道坍缩与 BCI 意图证伪器系列</li>
  <li>SCR: 皮肤电导反应（Skin Conductance Response）</li>
  <li>SHA: 安全哈希算法</li>
  <li>SI: 国际单位制</li>
  <li>SIGGRAPH: 计算机图形与交互技术专业组年会</li>
  <li>SONIC: 超声高速神经接口架构</li>
  <li>SQUID: 超导量子干涉仪（Superconducting Quantum Interference Device）</li>
  <li>SSVEP: 稳态视觉诱发电位（Steady-State Visually Evoked Potential）</li>
  <li>TH22: 二进二空约定逻辑迟滞门</li>
  <li>TPAMI: IEEE 模式分析与机器智能汇刊</li>
  <li>TTS: 文本转语音合成（Text-to-Speech）</li>
  <li>UCB: 通用编码基底（Universal Coding Basis）</li>
  <li>ULEEN: 超低能耗边缘无权重神经网络</li>
  <li>URL: 统一资源定位符</li>
  <li>US: 超声机械成像（Ultrasound）</li>
  <li>VOC: 挥发性有机化合物（Volatile Organic Compound）</li>
  <li>VSA: 向量符号架构（Vector Symbolic Architecture）</li>
  <li>WNN: 基于查找表的无权重神经网络（Weightless Neural Network）</li>
  <li>XOR: 可逆按位异或绑定算子</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  交互模拟器：<a href="/living/liquid-channels/">/living/liquid-channels/</a> · 确定性回执（<code>10 / 10</code> 个文件，经 <code>--verify-replay</code> 完成 SHA-256 校验）：<a href="/data/sensory-channels/manifest.json">/data/sensory-channels/manifest.json</a>（<code>sha256: 9fe1e5f9883d7e24...</code>） · 28 格输入图谱：<a href="/data/sensory-channels/theoretical-input-channel-atlas.json">/data/sensory-channels/theoretical-input-channel-atlas.json</a> · 已核验引文（<code>53</code> 项 DOI + <code>2</code> 项存档 URL）：<a href="/data/sensory-channels/citation-registry-verified.json">/data/sensory-channels/citation-registry-verified.json</a>
</p>

> **核心结论：停止将多通道人类与神经意图坍缩为一维键盘字符串。** 几乎所有当代 `BCI`、神经运动腕带与多模态 `AI` 流水线都先解码出丰富的时空生理信号（`3D` 注视与指向射线、连续腕部 `sEMG` 运动单元脉冲序列、皮层 `ECoG`/`MEA` 动态，以及 `150 ms` 以内的前额中央 `ERN` 冲突电位），却在最后将其强行塞入一维字符序列（在 `9` 套旗舰系统中造成 `72.5%-98.1%` 的容量损失）。本研究不再临时枚举各种外设，而是推导出**完备的 `7 × 4 = 28` 格生物至硅基输入通道物理与神经生物学空间**，证明意图驻留在**指称三角** $\mathcal{I} = \Phi(c_{\text{sense}}, o \in \mathcal{S}_t, \mathcal{G}_t)$ 之中（因此口渴时指向紧闭的碗柜会确定性地解析为 `Retrieve(ceramic_cup, via=Open(cupboard))`，而孤立名词要么丢失容器路径、要么丢失目标对象），确立能量元数据（`@joule`）严格属于 `Option<JouleEnvelope>` 而非语言门禁，并在 `64` 字节 `LIQB1` 帧中验证了 **`120 / 120`（`100.0%`）** 的意图重构率，对比一维文本的 **`4 / 120`（`3.33%`）**。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

从 Bolt 于 1980 年提出的 *“Put-That-There”* 媒体室 [1]、婴儿前语言期指示行为 [2]，到 Oviatt 的多模态交互原则 [3]，人类沟通始终将低熵物理姿态绑定到共享空间场景 $\mathcal{S}_t$ 与语用共识背景 $\mathcal{G}_t$ 之上 [4, 5]。然而现代神经与神经运动接口，横跨腕部运动单元 `sEMG` [17]、硬膜下言语 `ECoG` [22, 23, 38]、皮层内 `MEA` 手写与言语解码器 [25, 26]、可穿戴 `OPM`-`MEG` 打字（`Brain2Qwerty`）[28, 30]、`P300`+`LLM` 拼写器（`ChatBCI`）[39] 以及 `fMRI` 语义重构 [32]，却无一例外地终止于**一维文本序列化**。将多通道生理信号坍缩为字符会丢弃连续握力阻抗、抹除 `0` 词空间消歧能力，并忽略在有意识口头说出“停”之前数百毫秒便触发的自动 `80-150 ms` `ERN` 生物错误否决电位 [20, 21]。

为以第一性原理物理基础取代外设清单与一维词元瓶颈，第 1 节推导了**完备的 `7 × 4` 生物至硅基输入通道矩阵**（`7` 类物理能量/场载体 × `4` 层因果转导深度 = 覆盖 `34` 种模态的 `28 / 28` 已填充生物物理单元格），并验证其分区不变地饱和投影至姊妹研究[液态语言（`/papers/liquid-language/`）](/papers/liquid-language/)的核心语义层（`@root`、`@flux`、`@epist`、`@tempo`）。第 2 节量化了每类载体的空间分辨率、延迟、原始生理带宽（`bits/s`）与侵入性等级（`T0-ambient` 至 `T3-intracortical`）[6-37]。第 3 节审计了**感觉通道坍缩**（`9` 套旗舰系统平均 `86.26%` 容量损失），综合 LeCun 的表征批判 [43] 与 `AAC` 临床证据 [5, 44]，证明**指称三角定理**，并建立**语言与运行时分离准则**（`Option<JouleEnvelope>`）。第 4 节定义了 `@sense` -> `LIQB1` `64` 字节线格式降阶。第 5 节在四套文本坍缩失效基准上评估了确定性 **`120` 次“指向加语境 + 多通道”基准测试**（液态系统 `120 / 120`，对比一维文本 `4 / 120` 与带 `LLM` 先验文本 `35 / 120`）。第 6 节报告八项预注册证伪器（`SCBI-F1`-`SCBI-F8`，全部 `PASS`）及内容寻址回执（`sha256: 0249f0c24adb7694...`），第 7 节则阐明临床与物理适用边界。

---

<div id="1-first-principles-physical-derivation-of-organism-to-silicon-input-channels" class="anchor-alias" aria-hidden="true"></div>

## 1. 生物至硅基输入通道的第一性原理物理推导

枚举商业输入设备（*鼠标、麦克风、眼动仪、`EEG` 帽、腕带*）将暂时的工业封装混同于物理能力。意图从生物有机体向硅基接收端的任何因果传递，都必须通过**物理能量或场载体**跨越空间与组织进行耦合，并在明确的**因果转导深度**切入生物体的行动-感知闭环。

将生物温度（`300 K`，非电离区）下可达的**七类基本物理能量与场载体**与**四层因果转导深度**交叉，即可得到一个封闭的 `7 × 4 = 28` 格物理空间：

- **七类物理能量与场载体（`C1`-`C7`）：**
  1. **`C1` 机械、运动学与粘弹性声学：** 应力张量 $\sigma_{ij}$、骨骼位移 $\mathbf{u}(t)$、切向/滑移力，以及声带/肌肉压力波 $\Delta p(t)$。
  2. **`C2` 光学、光子与辐射度量：** 环境/主动光子辐射亮度 $L_\lambda(\mathbf{r}, \boldsymbol{\omega}, t)$、血流动力学光密度 $\Delta\text{OD}$，以及电压/$\text{Ca}^{2+}$ 荧光 $\Delta F / F$。
  3. **`C3` 生物电与电生理：** 跨膜动作电位、α-运动单元脉冲序列、自主神经偶极，以及容积传导的颅骨/皮层电位 $\Phi(\mathbf{r}, t)$。
  4. **`C4` 磁生理与量子自旋：** 树突/轴突初级胞内磁感应强度 $\mathbf{B}(\mathbf{r}, t)$（`fT`-`pT` 级 `OPM`/`SQUID`/`NV`-金刚石）与核自旋磁化强度 $\mathbf{M}(t)$（`fMRI` `BOLD`）。
  5. **`C5` 超声与深脑声学：** 毫米至 `100 µm` 弹性波背向散射、超材料模态分离，以及微血管能量多普勒频移 $\Delta f_D$。
  6. **`C6` 生化、代谢与内感受：** 化学势 $\mu_i$、汗液/间质液分析物浓度 $c_i(t)$、挥发性气羽、呼吸相位，以及 `0.05 Hz` 肠胃慢波。
  7. **`C7` 共享世界空间与语用语境（$\mathcal{S}_t \times \mathcal{G}_t$）：** 度量三维场景包含拓扑（`inside(o, c)`）、近体空间关系、稳态/昼夜节律先验，以及内容寻址的共识背景。
- **四层因果转导深度（`D1`-`D4`）：**
  - **`D1` 外感受 / 环境层：** 在环境场景、光波前或接触表面边界耦合的信号。
  - **`D2` 躯体 / 显性运动层：** 自主骨骼肌运动学、双眼眼动射线与声道构音运动。
  - **`D3` 自主神经 / 内脏 / 生化层：** 非自主交感/迷走神经、瞳孔 `LC`-`NE`、血管、呼吸与代谢调节。
  - **`D4` 外周神经肌肉与颅脑 / 皮层内神经层：** 脊髓 α-运动池（`sEMG`/`MMG`）、颅脑电/磁/超声场，以及硬膜下/皮层内神经集群。

侵入性维度正交地划分为四个临床层级：**`T0-ambient`**（非侵入式可穿戴、光学或环境传感器）、**`T1-epidural`**（真皮间质贴片或颅窗/硬膜外超声耦合，不穿透硬脑膜）、**`T2-subdural`**（经血管静脉支架电极或硬膜下皮层表面网格，不进入脑实质），以及 **`T3-intracortical`**（穿透性脑实质微电极、光学 `GEVI` 或神经化学微探针）。

评估 [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) 证实，全部 **`28 / 28` 个载体-深度单元格**均对应物理上已实现且经同行评审的转导通道（共计 `34` 种独立模态）。此外，将研究 #36（`lean/UCB/Liquid.lean` 中的 `Theorem L1` 与 `Theorem L2`）的通用液态通道投影分别应用于全局汇总（`K = 1`）、按转导深度分组（`K = 4`）、按物理载体分组（`K = 7`）或按单个单元格分组（`K = 28`）时，均导出**完全相同的四轴核心语义基底** `{@root, @flux, @epist, @tempo}`，并配以可选的运行时能量元数据 `Option<@joule>`。

![图 1：完备的 7×4 物理能量载体乘以因果转导深度输入图谱](/figures/sensory-channel-collapse/seven-carrier-transduction-atlas.svg)

---

<div id="2-biophysical-master-survey-across-all-seven-energy-and-field-carriers" class="anchor-alias" aria-hidden="true"></div>

## 2. 横跨全部七类能量与场载体的生物物理总览

每一类载体都具有独特的时间-空间-带宽物理特性，而一维文本序列化会系统性地摧毁这些特性：

1. **`C1` 机械、运动学与粘弹性声学（`C1_D1`-`C1_D4`）：** 手部/手指指示射线（`0.8°-1.5°` 角精度、`8-25 ms` 延迟、`45-160 bits/s`）可在 `0` 个口语词内锚定多对象指称 [1, 2]。指尖机械感受器在 `5-15 ms` 内调节法向/切向握力（`60-240 bits/s`）以防止初发滑动或压碎易碎品 [6]，而 `8-12 Hz` 生理微震颤则追踪中枢运动环路增益 [7]。人类口语在词汇吞吐量上收敛于 `~39 bits/s` 附近 [8]，同时承载于 `15-45 bits/s` 的非词汇 $F_0$ 基频轮廓、频谱倾斜、咂嘴音与呼吸线索之上（或无声舌部超声运动学，`25-60 ms` [9]）；而横向肌肉 `MMG`（`10-30 ms`、`20-80 bits/s`）则可不受皮肤-电极阻抗漂移影响地捕获机械肌纤维募集 [10]。
2. **`C2` 光学、光子与辐射度量（`C2_D1`-`C2_D4`）：** 异步事件驱动 `DVS` 视网膜以微秒级时间分辨率（`20 µs-1 ms`）在 `250-4,000 bits/s` 下捕获运动边缘且无帧模糊 [15]。双眼 `3D` 注视与辐辏深度（`0.3°-0.8°`、`2-15 ms`、`35-120 bits/s`）加上固视微扫视 [12]，在发声之前便暴露出中央凹共同注意焦点。瞳孔直径（`200-800 ms`、`2-10 bits/s`）在皮肤 `rPPG` 脉搏 [13] 旁指示相位性脑干 `LC`-`NE` 惊奇度与认知负荷 [11]，而皮层 `fNIRS` 追踪 $\text{HbO}_2/\text{HbR}$ 工作负荷（`T0-ambient`）[14]，化学遗传学 `GEVI` 指示剂则可解析单胞体毫秒级电压轨迹（`T3-intracortical`）[16]。
3. **`C3` 生物电与电生理（`C3_D1`-`C3_D4`）：** 除近场电容预触觉、`EOG`、心脏 `ECG` `HRV` [18] 与相位性 `EDA` `SCR` [19] 外，`C3_D4` 涵盖四个神经/神经肌肉层级：
   - *外周运动单元（`T0-ambient`）：* 高密度腕部 `sEMG`（`Kaifosh et al. / CTRL-labs`, *Nature* 2025 [17]）在手指运动*提前* `15-45 ms` 解析脊髓 α-运动单元脉冲序列（`80-300 bits/s` 连续 `6` 自由度力/刚度流形）。
   - *非侵入式颅脑（`T0-ambient`）：* 头皮/耳部 `EEG` 承载 `SSVEP`/`P300` 选择信号，以及**前额中央 `ERN`（错误相关负波，`80-150 ms`）**，这是一种在背侧前扣带皮层产生的自动冲突电位，在动作失误或 `BCI` 误选的瞬间立即触发，比有意识的口头纠正提前 `250-500 ms` [20, 21]。
   - *硬膜下与血管内（`T2-subdural`）：* 高密度言语/运动/声调 `ECoG`（`1-3 mm`、`10-40 ms` 高 $\gamma$ 波段、`50-260 bits/s`）[22, 23, 38] 与静脉 `Stentrode` 支架电极阵列 [24]。
   - *皮层内（`T3-intracortical`）：* 穿透式 `MEA` 单神经元脉冲 + `LFP`（`0.05-0.4 mm`、`1-15 ms`、`200-1,500 bits/s`）[25, 26, 27]。
4. **`C4` 磁生理与量子自旋（`C4_D1`-`C4_D4`）：** 磁场穿透颅骨与组织时几乎不发生电导模糊，涵盖无遮挡 `6` 自由度手指线圈、非接触式肌肉/心脏 `OPM`、可穿戴室温 `OPM`-`MEG`（`3-8 mm`、`5-30 ms`、`15-80 bits/s`）[28, 29, 30]、`NV`-金刚石单轴突量子磁强测量（`0.5-2 ms`）[31]，以及全脑 `fMRI` `BOLD` 语义流形（`1.5 mm`、`4-10 s` 滞后）[32]。
5. **`C5` 超声与深脑声学（`C5_D1`-`C5_D4`）：** 机载/空中相控阵声纳与**硬件编码机械超材料模态分离**（`Kim, Avila et al., Rice University`, *Science Advances* [34]）在 `2-25 ms` 内被动分解法向压力、剪切力与振动模态（`T0-ambient`），而**功能超声（`fUS`）**（`Norman, Maresca, Shapiro & Andersen`, *Neuron* 2021 [33]）在不穿透硬脑膜或皮层的情况下实现 **`100 µm` 深层组织微血管分辨率**（`100-400 ms`），解码单次试验的运动前伸手与眼跳意图（`T1-epidural`）。
6. **`C6` 生化、代谢与内感受（`C6_D1`-`C6_D4`）：** 环境 `VOC` 危险气羽、边缘系统同步的鼻呼吸相位（`0.15-0.35 Hz`）[36]、多路复用汗液电化学生物传感器（`乳酸`、`葡萄糖`、`皮质醇`）[35]、`0.05 Hz` 肠胃 `EGG` 节律 [37] 以及亚秒级 `FSCV` 神经调质（`DA`/`ACh`）瞬态共同调节稳态先验与有符号奖赏预测误差。
7. **`C7` 共享世界空间与语用语境（`C7_D1`-`C7_D4`）：** 场景包含图 $\mathcal{S}_t$（`inside(cup, cupboard)`）、近体空间可达性、餐前/补水稳态先验以及 `BLAKE3` 索引的情景共识背景 $\mathcal{G}_t$ [4, 5]，提供了使极简生物信号成为无歧义指令的关系环境。

| 载体（各 `4` 层深度） | 空间界限 | 延迟（`ms`） | 原始速率（`bits/s`） | 侵入性 | 被一维文本瓶颈抹除的信息 | 在液态语言（`@sense` -> `LIQB1`）中保留的信息 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`C1` 机械与声学** [1,2,6-10] | `0.01-15 mm` / `0.8°` | `1 - 180` | `4 - 600` | `T0-ambient` | `3D` 指向射线、握力牛顿值、滑移相位、$F_0$ 韵律 | `@root` 目标 + `@flux` 力/$F_0$ + `@tempo` 笔画节拍 |
| **`C2` 光学与光子** [11-16] | `1 µm - 20 mm` / `0.3°` | `0.02 - 2,500` | `2 - 4,000` | `T0-ambient`..`T3-intracortical` | `3D` 辐辏平面、`DVS` 运动脉冲、`LC`-`NE` 惊奇度 | `@root` 中央凹 ID + `@flux` 深度 + `@epist` 惊奇度 |
| **`C3` 生物电（`sEMG`/`ERN`/`MEA`）** [17-27] | `0.05 - 40 mm` | `1 - 2,500` | `1 - 1,500` | `T0-ambient`..`T3-intracortical` | 腕部 `6` 自由度刚度、`80-150 ms` `ERN` 否决、神经元群体流形 | `@flux` 牛顿值 + `@epist` `(1,1)` `ERN` 否决 + `@root` |
| **`C4` 磁与自旋（`MEG`/`NV`/`fMRI`）** [28-32] | `0.02 - 25 mm` | `1 - 6,000` | `2 - 180` | `T0-ambient`..`T1-epidural` | 被遮挡手指姿态、精确空间坐标、`MEG` 相位 | `@root` + `@flux` 轨迹 + `@epist` `(μ, λ)` 置信度 |
| **`C5` 超声（`fUS` 与超材料）** [33,34] | `0.1 - 8 mm`（`100 µm` `fUS`） | `2 - 400` | `2 - 160` | `T0-ambient`..`T1-epidural` | 硬件切向/法向本征模态与运动前伸手向量 | `@root` 模态 ID + 液态 `C(z)=0` 中的 `@flux` 伸手向量 |
| **`C6` 生化与内感受** [35-37] | `0.01 - 500 mm` | `50 - 25,000` | `0.05 - 40` | `T0-ambient`..`T3-intracortical` | 补水/血糖状态、吸气相位、`DA` 误差符号 | `@tempo` 慢时域 + `@epist` 有符号误差 + $\mathcal{G}_t$ 先验 |
| **`C7` 空间与共识背景** [1,4,5] | `1 - 50 mm` / `O(1)` 哈希 | `0.01 - 1,000` | `0.2 - 1,000` | `T0-ambient` | `inside(cup, cupboard)` 路径、`0` 词孪生对象身份、历史 | `64 B` `LIQB1` 中 `0` 擦除 `XOR` `(Container ⊕ G_t)` |

---

<div id="3-critique-of-sensory-channel-collapse-across-contemporary-bci-and-ai" class="anchor-alias" aria-hidden="true"></div>

## 3. 当代 BCI 与 AI 中感觉通道坍缩的批判

<div id="31-quantitative-audit-of-nine-flagship-bci-to-text-pipelines" class="anchor-alias" aria-hidden="true"></div>

### 3.1 九套旗舰 BCI 转文本流水线的定量审计

在 [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) 中，每一个主流当代 `BCI` 与神经运动基础模型都将一维文本词元视为通用目标表征，在底层生理通道容量中丢弃了 **`72.50%` 至 `98.08%`（均值 `86.26%`）**：

- **非侵入式磁/电生理 -> 按键与词元：** `Meta` `FAIR` 的 `Brain2Qwerty`（`Lévy et al.`, *Nature Neuroscience* 2026 [30]；基于 `Défossez et al.` [29]）直接将非侵入式 `MEG`/`EEG` 解码为 `Qwerty` 字符串（`MEG` `CER` 约 `29%-32%`），将约 `65 bits/s` 的感觉运动/语义场活动坍缩为约 `11.5 bits/s` 的一维文本（`-82.3%`）。类似地，`ChatBCI`（`Hong et al.` [39]）将 `P300` 头皮 `EEG` 输入 `LLM` 句子自动补全（`-72.5%`，且缺少神经否决轨时 `LLM` 先验常覆写少数派用户意图）；`BrainMosaic`（`Li et al.` [40]）将 `EEG` 语义图压入离散词元（`-80.9%`）；而 `Tang et al.` [32] 通过 `GPT` 束搜索投影 `fMRI` `BOLD` 轨迹（`-80.0%`），丢失了精确的空间指称与亚秒级时序。
- **外周运动单元 `sEMG` -> `21 wpm` 文本：** `CTRL-labs at Reality Labs`（`Kaifosh et al.`, *Nature* 2025 [17]）展示了里程碑式的非侵入 `16` 通道腕部神经运动接口。然而，一旦将腕部运动单元脉冲序列（涵盖 `6` 自由度手指力、协同收缩刚度以及 `15-45 ms` 运动前导的约 `240 bits/s`）序列化为离散手写字符（`20.9 wpm` $\approx$ `11.6 bits/s`）以喂给纯文本 `LLM` 智能体，**`95.17%`** 的连续机械控制（`@flux`）即告消失。
- **侵入式 `ECoG`、`MEA` 与深层 `fUS` -> 字符流：** 皮层内手写（`Willett et al.` 2021 [25]，从约 `650 bits/s` `MEA` 脉冲中以 `90 char/min` $\approx$ `12.5 bits/s` 输出，`-98.08%`）、言语神经假体（`Moses et al.` [22]；`Willett et al.` 2023 [26]，`62 wpm`），以及`华山医院 / StairMed` 双阵列普通话声调/构音 `ECoG` 系统（`Liu et al.` [38]，在 `256` 通道 `ECoG` 上实现 `>90%` 想象言语准确率、约 `110 char/min`，`-89.09%`）取得了卓越的临床言语恢复成果；然而正如 `Metzger et al.`（*Nature* 2023 [23]）通过在 `78 wpm` 文本旁增设并行非文本面部化身驱动层所证明的那样，**仅靠文本会丢失具身韵律、面部姿态与空间指示**。同样，`Norman et al.` 的 `100 µm` `fUS` 解码器 [33] 原生提取连续运动前伸手向量，而一维文本标签却毫无必要地将其离散化（`-88.57%`）。
- **行为节奏、皮层通信能耗与 `SONIC` / `NWB` 互操作性：** 定量神经行为学解释了为何 `10 bits/s` 是*有意识序列输出*的上限而非物理输入界限：Zheng 与 Meister（`arXiv:2408.10234` [45]）记录了尽管有 `10^8-10^9 bits/s` 进入外周光感受器，人类有意识行为吞吐量仍约为 `~10 bits/s`，而 Levy 与 Calvert（`PNAS` 2021 [46]）表明皮层通信能耗是局部计算的 `35×`。高速接口如 `SONIC`（`Perkins et al.` 2025 [47]，`>200 bits/s @ 56 ms` 与 `>100 bits/s @ 11 ms`，对比 `Willett et al.` 2023 [26] 的 `5.2-7.8 bits/s`）以及 `NWB` 容器模式（`Rübel et al.` [48]）可顺畅桥接至定长 `64 B` `LIQB1` 槽位（`56 ms` 下为 `8,000.0 bits/s`，`11 ms` 下跨 `448` 个动态语义比特为 `40,727.3 bits/s`，见 [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json)）。

<div id="32-world-observation-vs-linguistic-articulation" class="anchor-alias" aria-hidden="true"></div>

### 3.2 世界观察对比语言表达

这一实证瓶颈在 AI 理论、人机交互与临床康复实践中高度一致：
1. **感知世界模型对比近似语言压缩：** 在 *Lex Fridman Podcast #416*（2024 年 3 月 7 日）[43] 中，Yann LeCun 原话指出：*“语言是对感知和/或心智模型的一种非常近似的表征”*（*"Language is a very approximate representation of percepts and/or mental models"*），并且*“我们所学的绝大多数东西以及绝大多数知识，都来自对真实世界的观察与交互，而非通过语言。”*（*"most of what we learn and most of our knowledge is through our observation and interaction with the real world, not through language."*）*（方法学注：流行格言“语言是表达，而非智能”是对该区分的概念转述，而非原话引述。）* 将序列化文本视为人机智能的内部总线，是把有损广播编解码器误当作底层的感知-运动状态。
2. **多模态互补性（`Oviatt 1999`）与 `AAC` 临床实践（`ASHA`）：** Oviatt 对多模态迷思的经典实证反驳 [3] 确立了言语与手势是**互补而非冗余**的：人类会自发通过指示传递空间位置/身份，同时仅说出或发声表达手势无法呈现的内容，从而大幅减少指称错误与认知负荷。在 Light 与 McNaughton [5] 及 `ASHA` Practice Portal [44] 记录的临床 `AAC` 实践中，当 `3D` 注视、皱眉/畏缩 `sEMG`、呼吸相位与共享房间语境已经足以指定所指对象时，仍强迫 `ALS`、脑干卒中或脑瘫患者进行一维逐字母拼写，会造成严重的疲劳与沟通排斥。

<div id="33-the-referent-triangle-theorem" class="anchor-alias" aria-hidden="true"></div>

### 3.3 指称三角定理

设 $c_{\text{sense}} \in \mathcal{C}$ 表示一个多通道非文本感觉帧，$\mathcal{S}_t = (V_t, E_{\text{contain}}, A_t)$ 表示带有有向包含边 $(o_i, c_j) \in E_{\text{contain}}$（`inside(o_i, c_j)`）与可供性谓词 $A_t$ 的物理或虚拟场景图，$\mathcal{G}_t$ 表示共享语用语境（当前任务/稳态体制与先验承诺）[4]。

**定理 1（指称三角不可分解性）。** *意图解析是一个不可约的三元算子*
$$\mathcal{I}^* = \Phi(c_{\text{sense}},\, o \in \mathcal{S}_t,\, \mathcal{G}_t)$$
*使得任何缺少容器边 $E_{\text{contain}} \subset \mathcal{S}_t$ 或活动共识背景 $\mathcal{G}_t$ 的一维词汇投影 $\pi_{\text{1D}}(c_{\text{sense}}) \in \Sigma^*$，在物理上不同的行动方案上都不可能是单射的。*

*构造性见证（封闭碗柜包含指示）：* 假设厨房场景 $\mathcal{S}_t$ 包含两个不透明的紧闭碗柜（`cupboard_oak` 内含 `{ceramic_cup, espresso_demitasse, dinner_plate}`，而 `pantry_left` 内含 `{electrolyte_bottle, coffee_tin, napkin}`），同时用户处于稳态体制 $\mathcal{G}_t = \text{hydration\_thirst}$，并向 `cupboard_oak` 投出一条 `0` 词 `3D` 注视 + 指向射线 $\mathbf{r}(t)$：
- **孤立一维容器名词（`"cupboard"`）：** 识别出 `Open(cupboard_oak)`，但使内部被遮挡的三个对象 `{ceramic_cup, espresso_demitasse, dinner_plate}` 无法区分（`1 / 3` 歧义）。
- **孤立一维目标名词（`"cup"` 或 `"drink"`）：** 点名了一个被遮挡的目标类别，却未指明必须先打开哪一个紧闭的不透明容器（`cupboard_oak` 还是 `pantry_left`）。
- **液态指称三角（`LIQB1`）：** 射线 $\mathbf{r}(t)$ 在 `@root` 中绑定 `cupboard_oak`；可逆零擦除 Kanerva `XOR` 复合（研究 #36 文献 [29]）计算 $Q = (\text{rotl}(\text{cupboard\_oak}, 5) \oplus \text{ROLE\_CONTAINER}) \oplus (\text{rotl}(\text{hydration\_thirst}, 13) \oplus \text{ROLE\_CONTEXT})$，在 `1 × 64 B` 帧中唯一匹配 `Retrieve(target=ceramic_cup, via=Open(cupboard_oak), context=hydration_thirst)`（`0` 个口语词，提交前擦除 `0` 比特）。

<div id="34-language-vs-runtime-separation-rule-optionjouleenvelope" class="anchor-alias" aria-hidden="true"></div>

### 3.4 语言与运行时分离准则（`Option<JouleEnvelope>`）

一种常见的架构误解将液态语言的五层规范等同于要求每个边缘传感器都强制配备硬件功率测量。我们在此明确划定精确边界：

> **准则 1（`@joule` 的语言与运行时分离）。** 在液态语言与 `LIQB1` 中，四个语义与因果层级（`@root`、`@flux`、`@epist` 与 `@tempo`）承载了 `100%` 的多通道意图重构、次协调冲突保留以及 `BLAKE3` 因果重放。能量核算（`@joule`）是类型为 `Option<JouleEnvelope>` 的**可选运行时元数据**（缺省时 `header.has_joule_flag = 0`，`meter_class = unmetered`）。不具备检流电阻或 `RAPL`/`IOReport` 计数器的消费级头显、浏览器、临床 `AAC` 平板与 `BCI` 装置，都能以 **`0` 比特漂移与 `0` 语义退化**执行、校验并重放 `LIQB1` 多通道意图。当运行时*确实*附加 `Some(JouleEnvelope)` 时，`Theorem L7_meter_lattice_non_promotion` 严格禁止将解析估值（`est_j`）或片上计数器（`reported_j`）提升为板上检流遥测（`measured_j`）[41]。

![图 2：现代 BCI 转文本系统中的感觉通道坍缩对比液态指称三角](/figures/sensory-channel-collapse/sensory-collapse-vs-referent-triangle.svg)

---

<div id="4-point-and-context-and-multi-channel-intent-architecture-in-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 4. LIQB1 中的指向加语境与多通道意图架构

将多通道 `@sense` 观测降阶为单个 `64` 字节（`512` 位）高速缓存行 `LIQB1` 帧，可在无需变长 `JSON` 解析或浮点 `NAN`/`INF` 风险的情况下映射全部 `7` 类物理载体：

| 字节偏移 | 宽度 | `LIQB1` 字段 | 多通道 `@sense` 降阶映射 |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | `magic_flags` | `"LIQB\x01"` + `has_joule_flag (0\|1)` + `7` 位 `carrier_mask (C1..C7)` + `2` 位 `meter_code` |
| `8..16` | `8 B` | `@root` | 可逆 `XOR` 绑定的动作操作码 $\oplus$ 指向/注视对象 ID $\oplus$ 容器边 $\oplus$ $\mathcal{G}_t$ |
| `16..24` | `8 B` | `@flux` | `64` 位 Bresenham 扩散随机密度字（`1/64` 步进）：`sEMG` 握力牛顿值、射线裕度或 $F_0$ |
| `24..32` | `8 B` | `@epist` ($\mu$) | 正向肯定证据位掩码（注视锁定 + 运动意图起始） |
| `32..40` | `8 B` | `@epist` ($\lambda$) | 负向反驳 / 否决位掩码（由前额中央 `ERN` 或畏缩/滑移在 `86-142 ms` 内置位） |
| `40..48` | `8 B` | `@tempo` + `Option<@joule>` | 低 `32 b`：因果相位索引与载体掩码；高 `32 b`：`0`（`unmetered`）或隔离的 `JouleEnvelope` |
| `48..64` | `16 B` | `blake3_prefix` | `BLAKE3(bytes[0..48])[0..16]`（`100%` 单比特损坏检出率，内容寻址重放键） |

无时钟双轨 `NCL` 结晶（`Fant & Brandt` [42]；`lean/UCB/Liquid.lean` 中的 `Theorem L5` 与 `Theorem L6`）当且仅当 $C(z) = (\mu \neq \lambda) \land (\mu = 1)$ 时才转发执行器指令。每当 `ERN` 脉冲将 $(\mu, \lambda)$ 驱动至 `(1, 1)`（`CONFLICT`）或 `(0, 1)`（`REFUTED`）时，$C(z) = 0$ 会在物理执行前将帧保持在可逆的液态悬浮状态。

---

<div id="5-evaluation-120-trial-multi-channel-benchmark-across-four-text-collapse-regimes" class="anchor-alias" aria-hidden="true"></div>

## 5. 评估：横跨四类文本坍缩制度的 120 次多通道基准测试

我们在 `scripts/sensory-channels/run_channel_survey_and_intent_prototype.py` 中实现并存档于 [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json)，跨四条流水线评估 **`120` 次确定性参数化试验**（`4` 套基准 × `30` 次试验）：(1) **裸一维文本**、(2) **一维文本 + 无锚定 `LLM` 先验**、(3) **液态多通道（`unmetered`，`@joule = None`）**，以及 (4) **液态多通道（`+ 可选 @joule`）**：

| 基准套件（每套 `30` 次试验） | 裸一维文本 | 一维文本 + `LLM` 先验 | 液态（`unmetered`） | 液态（`+ @joule`） | 关键物理诊断 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Suite A` · 容器 / 遮挡指示** | `0 / 30`（`0.00%`） | `4 / 30`（`13.33%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `XOR` `(Container ⊕ G_t)` 解析被遮挡物品与开门路径 |
| **`Suite B` · 孪生对象消歧** | `0 / 30`（`0.00%`） | `9 / 30`（`30.00%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `0` 个额外词（`64 B`），对比 `2.711×` 冗余坐标文本 |
| **`Suite C` · 连续 `sEMG` 握力 `@flux`** | `4 / 30`（`13.33%`） | `22 / 30`（`73.33%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `0.3-22.0 N` 全程 `MAE = 0.0968 N`（`0` 压碎，`0` 滑落） |
| **`Suite D` · `150 ms` 以内 `ERN` 否决 `@epist`** | `0 / 30`（`0.00%`） | `0 / 30`（`0.00%`） | **`30 / 30`（`100.0%`）** | **`30 / 30`（`100.0%`）** | `86-142 ms` `ERN` 平均领先 `220 ms` 提交 `105.85 ms` |
| **总计（`120` 次确定性试验）** | **`4 / 120`（`3.33%`）** | **`35 / 120`（`29.17%`）** | **`120 / 120`（`100.0%`）** | **`120 / 120`（`100.0%`）** | **`0` 语义分歧（`unmetered` == `+ @joule`）** |

- **指称通过（`120 / 120` 对比 `4 / 120`）：** 裸一维文本仅在 `Suite C` 的 `4 / 30` 次陶瓷马克杯试验中成功，因为未调制的 `5.0 N` 默认握力恰好落在 `[4.4, 8.6] N` 安全区间内。加入无锚定 `LLM` 先验后，`Suite C` 的静态类别猜测提升至 `22 / 30`（`73.33%`，但在潮湿或重心偏移载荷的 `8 / 30` 次试验中仍压碎或滑落），并在 `Suite A`（`4 / 30`）与 `Suite B`（`9 / 30`）中猜中 `0` 号槽位或默认家居先验，而在 `Suite D` 中 `0 / 30` 失败，因为口头“停！”或退格文本在 `395-609 ms` 才到达，远晚于 `220 ms` 执行器视界。
- **重放通过（`120 / 120` 逐位一致）：** 每次试验的 `64` 字节 `LIQB1` 帧（`BLAKE3` `16 B` 后缀）及仓库中全部 `6` 个 JSON 回执均可通过 `--verify-replay` 以 `0` 比特 `SHA-256` 漂移复现，且在全部 `120` 次试验中，`unmetered` 帧与附加 `@joule` 的帧在字节 `8..40`（`@root`、`@flux`、`@epist`）上逐比特完全一致。
- **延迟通过（`< 0.15 ms` 对比 `1.0 ms` 门槛）：** 单线程 Python `LIQB1` 打包 + `BLAKE3` 校验在 Apple M5 Max 参考主机上的中位耗时为 **`~0.054 ms`（`p99` 约 `~0.145 ms`）**每帧（在 `M3 Ultra` 上实时中位数为 `55.71 µs`，比 `1.0 ms` 实时环路预算快 **`> 6.8×`**，在原生 Rust/硅基实现中则达亚微秒级延迟）。
- **Aikhenvald 传信范畴、外部 `Bolt`/`Oviatt`/`AAC` 与确定性 `LUT6` 边缘分类：** 将第 5 节扩展至独立外部基准测试集，验证了 `5 / 5` 种 Aikhenvald 语法传信范畴 [49]（`5 × 4` Belnap 矩阵的全部 `20 / 20` 个单元格在 `@epist` 中无损保留，而一维 ASCII 中为 `0 / 5`，[`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json)），并在经典 Bolt（*“Put-That-There”*）、Oviatt 与 Light & McNaughton `AAC` + `ERN` 中止案例中实现 `12 / 12`（`100.0%`）消歧（一维文本为 `0 / 12`，[`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json)）。在合成 `4` 类 `6` 频带 `EEG`/`EMG` 分类基准（`800` 训练 / `400` 测试）上，确定性 `LUT6` `WNN` 分类器以 **`0` 次 `MAC`**、`60` 个 `LUT6` 原语（`480 B` 占用）和 **`7.4 pJ/inf`（`0.0000074 µJ`，`45 nm` `est_j` 模型）** 达到 `100.0%` 测试准确率，对比 `INT8` `6 -> 16 -> 4` `MLP` 的 `160` 次 `MAC`（`236.8 pJ/inf` `est_j`，高出 `32.0×`），并与已发表的 `[S]` 硬件实测数据严格并列比较，包括`清华大学` `CICC 2024` `0.2 µJ/class` `MUX`-`NN` `BMI` `SoC` [50]、`ULEEN` [51]、`BTHOWeN` [52]、`LUT`-`DNN` 综述 [53]、`Loihi 2` [54] 与 `NeuroBench` [55]（[`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json)）。

![图 3：120 次多通道意图基准测试与 150ms 以内 ERN 生物否决时间线](/figures/sensory-channel-collapse/point-context-ern-benchmark.svg)

---

<div id="6-pre-registered-falsifiers-scbi-f1scbi-f8-and-bit-exact-artifact-manifest" class="anchor-alias" aria-hidden="true"></div>

## 6. 预注册证伪器（SCBI-F1-SCBI-F8）与逐位精确产物清单

[`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) 中的全部八项预注册证伪器均确定性重放（`python3 scripts/sensory-channels/run_channel_survey_and_intent_prototype.py --verify-replay`）：

| 证伪器 | 待检验假设 | 实测结果 | 裁定 |
| :--- | :--- | :--- | :--- |
| **`SCBI-F1`** | `7 × 4` 物理载体 × 深度图谱填充全部 `28 / 28` 格（`34` 模态）并分区不变地投影至 `{@root, @flux, @epist, @tempo}` | `28 / 28` 格均已填充；跨 `K ∈ {1, 4, 7, 28}` 获得完全一致的 `4` 轴语义基底 | `PASS` |
| **`SCBI-F2`** | 旗舰 `BCI`/神经运动转文本流水线（`9` 套已审计系统）在一维文本瓶颈处丢弃 `>= 70%` 的原始生理容量 | 丢弃容量 `72.50%` 至 `98.08%`（均值 `86.26%`） | `PASS` |
| **`SCBI-F3`** | 容器/遮挡指示（`Suite A`，`30` 次试验）：指称三角解析 `30 / 30`，对比一维文本 / `LLM` 先验的 `<= 10 / 30` | `30 / 30`（`100.0%`）对比一维 `0 / 30`（`0.00%`）与 `LLM` 先验 `4 / 30`（`13.33%`） | `PASS` |
| **`SCBI-F4`** | 孪生对象空间消歧（`Suite B`，`30` 次试验）：`3D` 射线以 `0` 个额外词解析 `30 / 30`，对比严格一维文本的 `0 / 30` | `30 / 30`（`100.0%`，`64 B`）对比严格文本 `0 / 30`（槽位-`0` 猜测 `9 / 30`）；消除 `2.711×` 文本膨胀 | `PASS` |
| **`SCBI-F5`** | 连续 `sEMG` 握力 `@flux`（`Suite C`，`30` 次试验）：`64` 位随机位平面实现 `30 / 30` 安全抓取（`0` 压碎，`0` 滑落） | `30 / 30`（`100.0%`，`MAE = 0.0968 N`）对比一维 `4 / 30`（`13.33%`）与静态 `LLM` `22 / 30`（`73.33%`） | `PASS` |
| **`SCBI-F6`** | `150 ms` 以内 `ERN` 否决（`Suite D`，`30` 次试验）：前额中央 `ERN`（`86-142 ms`）在 `220 ms` 提交前中止 `30 / 30` 失误 | `30 / 30`（`100.0%`，平均提前 `105.85 ms`）对比 `395-609 ms` 口头“停！”的 `0 / 30` | `PASS` |
| **`SCBI-F7`** | 语言与运行时分离：省略 `@joule`（`unmetered`）对比附加 `Some(JouleEnvelope)` 产生 `0` 语义分歧 | `120 / 120` 逐比特相同的语义切片（`bytes 8..40`）与行动结果（`0` 处分歧） | `PASS` |
| **`SCBI-F8`** | 跨 `120 / 120` 帧逐位精确的 `BLAKE3` + `SHA-256` 重放，且每帧重构延迟 `< 1.0 ms` | `120 / 120` 逐位一致（`REPLAY_OK: 6/6`）；每帧中位耗时 `~0.054 ms`（`p99` `~0.145 ms`） | `PASS` |

<div id="complete-verified-artifact-manifest-datasensory-channels--livingliquid-channels" class="anchor-alias" aria-hidden="true"></div>

### 完整已核验产物清单（`/data/sensory-channels/` 与 `/living/liquid-channels/`）

`/data/sensory-channels/` 下的全部 `10` 个 JSON 产物均逐位一致校验通过（`manifest.json` `sha256: 9fe1e5f9883d7e24b7303e3a10d8dc5967c4fe22ff4cdc16a191418cd46b17df`），并配以 [`/living/liquid-channels/`](/living/liquid-channels/) 处的实时浏览器模拟器：

| 产物路径 | 大小（B） | SHA-256 前缀 | 科学内容 |
| :--- | :--- | :--- | :--- |
| [`/data/sensory-channels/theoretical-input-channel-atlas.json`](/data/sensory-channels/theoretical-input-channel-atlas.json) | `33,463` | `12db7ae0548d0e57...` | 完备 `7 × 4 = 28` 格（`34` 模态）生物物理输入图谱与分区不变性 |
| [`/data/sensory-channels/bci-channel-collapse-survey.json`](/data/sensory-channels/bci-channel-collapse-survey.json) | `7,753` | `e7c60525dd31c295...` | 横跨 `9` 套旗舰 `BCI`/神经运动转文本系统的定量容量损失审计 |
| [`/data/sensory-channels/point-and-context-benchmark.json`](/data/sensory-channels/point-and-context-benchmark.json) | `91,724` | `44c1daa79b499175...` | 全部 `120` 次确定性试验、`LIQB1` `BLAKE3` 摘要、延迟画像与压力探针 |
| [`/data/sensory-channels/external-literature-benchmarks.json`](/data/sensory-channels/external-literature-benchmarks.json) | - | 已登记于清单 | `SONIC`、`Willett 2023`、`Zheng & Meister` 与 `Levy & Calvert` 容量与 `bits/s` 对齐 |
| [`/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json`](/data/sensory-channels/aikhenvald-evidentiality-roundtrip.json) | - | 已登记于清单 | `5 / 5` Aikhenvald 传信范畴（`20 / 20` Belnap 矩阵）`@epist` 往返（一维 `0 / 5`） |
| [`/data/sensory-channels/bolt-oviatt-aac-disambiguation.json`](/data/sensory-channels/bolt-oviatt-aac-disambiguation.json) | - | 已登记于清单 | `12 / 12` Bolt/Oviatt/AAC + `ERN` 否决消歧（一维转录 `0 / 12`） |
| [`/data/sensory-channels/lut6-eeg-sota-comparison.json`](/data/sensory-channels/lut6-eeg-sota-comparison.json) | - | 已登记于清单 | 确定性 `LUT6` `WNN`（`7.4 pJ/inf` `est_j`，`0` `MAC`）对比 `INT8` `MLP` 与 `[S]` `SoC`/`SNN` SOTA |
| [`/data/sensory-channels/citation-registry-verified.json`](/data/sensory-channels/citation-registry-verified.json) | - | 已登记于清单 | 实时 `200 OK` Handle/Crossref/DataCite 注册表（`53` 项 `DOI` + `2` 项存档 URL） |
| [`/data/sensory-channels/falsifier-report-scbi.json`](/data/sensory-channels/falsifier-report-scbi.json) | `2,858` | `8b7d3e4a9f310e99...` | `SCBI-F1`-`SCBI-F8` 确定性评估（`8 / 8 PASS`） |
| [`/data/sensory-channels/manifest.json`](/data/sensory-channels/manifest.json) | - | `9fe1e5f9883d7e24...` | 覆盖全部 `9` 个主数据产物的内容寻址 `SHA-256` 账本 |

---

<div id="7-scope-boundaries-clinical-honesty-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 7. 适用边界、临床诚实性与测量正交性

1. **生物物理参数化对比人类受试者实时临床声明：** `point-and-context-benchmark.json` 中的 `120` 次基准试验与 [`/living/liquid-channels/`](/living/liquid-channels/) 中的浏览器观测台评估的是基于同行评审测量数据的确定性闭式物理与生理包络（`0.3°-1.5°` 注视/指向离散度 [1, 12]、`0.3-22.0 N` 抓握顺应窗口 [6, 17]，以及 `86-142 ms` 前额中央 `ERN` 延迟对比 `395-609 ms` 口头反应时间 [20, 21]）；它们不作为新开展的人体患者侵入式临床试验记录呈报。在走动环境中，单次试验头皮 `ERN` 检测具有有限信噪比（`Chavarriaga et al.` [21] 报告单次试验准确率约 `70%-85%`），这正是为何应将 `ERN` 与眼动微扫视/面部畏缩及腕部 `sEMG` 减速融合在同一条 `@epist` $\lambda$ 轨上，而非依赖单个含噪头皮电极。
2. **亚阈值空间分辨率诚实性（`NULL_WAIT`）：** 当两个相同物体之间的角间距小于融合光学/指向不确定度时（已在 `boundary_stress_probe` 中评估：`2.0 m` 处 `0.25°` 针脚间距面对 `0.45°` 注视抖动），液态语言**不会**静默猜测；`@epist` 保持为 `(0, 0)`（`NULL_WAIT`），暂缓结晶并请求光学变焦或进一步靠近（`0` 次误提交）。
3. **可选能量正交性（`board_metered: false`）：** 本文报告的全部软件执行默认携带 `meter_class = unmetered`（`Option<JouleEnvelope> = None`），并伴随精确的解析 `CODATA 2022` `300 K` 兰道尔下界（每次 `448` 位终端坍缩为 `1,286.198592 zJ` [41]）。任何解析常数或仿真计数器都绝不会与板上检流遥测（`measured_j`）混同。

---

<div id="references-53-live-verified-dois-and-2-primary-archival-sources" class="anchor-alias" aria-hidden="true"></div>
<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 参考文献（53 项实时核验 DOI 与 2 项主要存档文献）

<ol data-refs="1">
  <li>R. A. Bolt, "&ldquo;Put-that-there&rdquo;: Voice and gesture at the graphics interface," in <i>Proceedings of the 7th Annual Conference on Computer Graphics and Interactive Techniques (SIGGRAPH '80)</i>, pp. 262-270, 1980. doi:<a href="https://doi.org/10.1145/800250.807503">10.1145/800250.807503</a></li>
  <li>M. Tomasello, M. Carpenter, and U. Liszkowski, "A New Look at Infant Pointing," <i>Child Development</i>, vol. 78, no. 3, pp. 705-722, 2007. doi:<a href="https://doi.org/10.1111/j.1467-8624.2007.01025.x">10.1111/j.1467-8624.2007.01025.x</a></li>
  <li>S. Oviatt, "Ten myths of multimodal interaction," <i>Communications of the ACM</i>, vol. 42, no. 11, pp. 74-81, 1999. doi:<a href="https://doi.org/10.1145/319382.319398">10.1145/319382.319398</a></li>
  <li>H. H. Clark, <i>Using Language</i>, Cambridge University Press, 1996. doi:<a href="https://doi.org/10.1017/CBO9780511620539">10.1017/CBO9780511620539</a></li>
  <li>J. Light and D. McNaughton, "Communicative Competence for Individuals who require Augmentative and Alternative Communication: A New Definition for a New Era of Communication?," <i>Augmentative and Alternative Communication</i>, vol. 30, no. 1, pp. 1-18, 2014. doi:<a href="https://doi.org/10.3109/07434618.2014.885080">10.3109/07434618.2014.885080</a></li>
  <li>R. S. Johansson and J. R. Flanagan, "Coding and use of tactile signals from the fingertips in object manipulation tasks," <i>Nature Reviews Neuroscience</i>, vol. 10, no. 5, pp. 345-359, 2009. doi:<a href="https://doi.org/10.1038/nrn2621">10.1038/nrn2621</a></li>
  <li>J. H. McAuley and C. D. Marsden, "Physiological and pathological tremors and rhythmic central motor control," <i>Brain</i>, vol. 123, no. 8, pp. 1545-1567, 2000. doi:<a href="https://doi.org/10.1093/brain/123.8.1545">10.1093/brain/123.8.1545</a></li>
  <li>C. Coup&eacute;, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>B. Denby, T. Schultz, K. Honda, T. Hueber, J. M. Gilbert, and J. S. Brumberg, "Silent speech interfaces," <i>Speech Communication</i>, vol. 52, no. 4, pp. 270-287, 2010. doi:<a href="https://doi.org/10.1016/j.specom.2009.08.002">10.1016/j.specom.2009.08.002</a></li>
  <li>M. O. Ibitoye, N. A. Hamzaid, J. M. Zuniga, and N. Hasnan, "Mechanomyographic Parameter Extraction Methods: An Appraisal for Clinical Applications," <i>Sensors</i>, vol. 14, no. 12, pp. 22940-22970, 2014. doi:<a href="https://doi.org/10.3390/s141222940">10.3390/s141222940</a></li>
  <li>S. Joshi, Y. Li, R. M. Kalwani, and J. I. Gold, "Relationships between Pupil Diameter and Neuronal Activity in the Locus Coeruleus, Colliculi, and Cingulate Cortex," <i>Neuron</i>, vol. 89, no. 1, pp. 221-234, 2016. doi:<a href="https://doi.org/10.1016/j.neuron.2015.11.028">10.1016/j.neuron.2015.11.028</a></li>
  <li>S. Martinez-Conde, S. L. Macknik, and D. H. Hubel, "The role of fixational eye movements in visual perception," <i>Nature Reviews Neuroscience</i>, vol. 5, no. 3, pp. 229-240, 2004. doi:<a href="https://doi.org/10.1038/nrn1348">10.1038/nrn1348</a></li>
  <li>W. Verkruysse, L. O. Svaasand, and J. S. Nelson, "Remote plethysmographic imaging using ambient light," <i>Optics Express</i>, vol. 16, no. 26, pp. 21434-21445, 2008. doi:<a href="https://doi.org/10.1364/OE.16.021434">10.1364/OE.16.021434</a></li>
  <li>M. Ferrari and V. Quaresima, "A brief review on the history of human functional near-infrared spectroscopy (fNIRS) development and fields of application," <i>NeuroImage</i>, vol. 63, no. 2, pp. 921-935, 2012. doi:<a href="https://doi.org/10.1016/j.neuroimage.2012.03.049">10.1016/j.neuroimage.2012.03.049</a></li>
  <li>G. Gallego et al., "Event-Based Vision: A Survey," <i>IEEE Transactions on Pattern Analysis and Machine Intelligence</i>, vol. 44, no. 1, pp. 154-180, 2022. doi:<a href="https://doi.org/10.1109/TPAMI.2020.3008413">10.1109/TPAMI.2020.3008413</a></li>
  <li>A. S. Abdelfattah et al., "Bright and photostable chemigenetic indicators for extended in vivo voltage imaging," <i>Science</i>, vol. 365, no. 6454, pp. 699-704, 2019. doi:<a href="https://doi.org/10.1126/science.aav6416">10.1126/science.aav6416</a></li>
  <li>P. Kaifosh, T. R. Reardon, D. Sussillo, and CTRL-labs at Reality Labs, "A generic non-invasive neuromotor interface for human-computer interaction," <i>Nature</i>, vol. 645, pp. 702-711, 2025. doi:<a href="https://doi.org/10.1038/s41586-025-09255-w">10.1038/s41586-025-09255-w</a></li>
  <li>F. Shaffer and J. P. Ginsberg, "An Overview of Heart Rate Variability Metrics and Norms," <i>Frontiers in Public Health</i>, vol. 5, 258, 2017. doi:<a href="https://doi.org/10.3389/fpubh.2017.00258">10.3389/fpubh.2017.00258</a></li>
  <li>W. Boucsein, <i>Electrodermal Activity</i>, 2nd ed., Springer, 2012. doi:<a href="https://doi.org/10.1007/978-1-4614-1126-0">10.1007/978-1-4614-1126-0</a></li>
  <li>W. J. Gehring, B. Goss, M. G. H. Coles, D. E. Meyer, and E. Donchin, "A Neural System for Error Detection and Compensation," <i>Psychological Science</i>, vol. 4, no. 6, pp. 385-390, 1993. doi:<a href="https://doi.org/10.1111/j.1467-9280.1993.tb00586.x">10.1111/j.1467-9280.1993.tb00586.x</a></li>
  <li>R. Chavarriaga, A. Sobolewski, and J. del R. Mill&aacute;n, "Errare machinale est: the use of error-related potentials in brain-machine interfaces," <i>Frontiers in Neuroscience</i>, vol. 8, 208, 2014. doi:<a href="https://doi.org/10.3389/fnins.2014.00208">10.3389/fnins.2014.00208</a></li>
  <li>D. A. Moses et al., "Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria," <i>New England Journal of Medicine</i>, vol. 385, no. 3, pp. 217-227, 2021. doi:<a href="https://doi.org/10.1056/NEJMoa2027540">10.1056/NEJMoa2027540</a></li>
  <li>S. L. Metzger et al., "A high-performance neuroprosthesis for speech decoding and avatar control," <i>Nature</i>, vol. 620, pp. 1037-1046, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06443-4">10.1038/s41586-023-06443-4</a></li>
  <li>T. J. Oxley et al., "Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity," <i>Nature Biotechnology</i>, vol. 34, no. 3, pp. 320-327, 2016. doi:<a href="https://doi.org/10.1038/nbt.3428">10.1038/nbt.3428</a></li>
  <li>F. R. Willett, D. T. Avansino, L. R. Hochberg, J. M. Henderson, and K. V. Shenoy, "High-performance brain-to-text communication via handwriting," <i>Nature</i>, vol. 593, pp. 249-254, 2021. doi:<a href="https://doi.org/10.1038/s41586-021-03506-2">10.1038/s41586-021-03506-2</a></li>
  <li>F. R. Willett et al., "A high-performance speech neuroprosthesis," <i>Nature</i>, vol. 620, pp. 1031-1036, 2023. doi:<a href="https://doi.org/10.1038/s41586-023-06377-x">10.1038/s41586-023-06377-x</a></li>
  <li>K. Sahasrabuddhe et al., "The Argo: a high channel count recording system for neural recording in vivo," <i>Journal of Neural Engineering</i>, vol. 18, no. 1, 015002, 2021. doi:<a href="https://doi.org/10.1088/1741-2552/abd0ce">10.1088/1741-2552/abd0ce</a></li>
  <li>E. Boto et al., "Moving magnetoencephalography towards real-world applications with a wearable system," <i>Nature</i>, vol. 555, pp. 657-661, 2018. doi:<a href="https://doi.org/10.1038/nature26147">10.1038/nature26147</a></li>
  <li>A. D&eacute;fossez, C. Caucheteux, J. Rapin, O. Kabeli, and J.-R. King, "Decoding speech perception from non-invasive brain recordings," <i>Nature Machine Intelligence</i>, vol. 5, pp. 1097-1107, 2023. doi:<a href="https://doi.org/10.1038/s42256-023-00714-5">10.1038/s42256-023-00714-5</a></li>
  <li>J. L&eacute;vy, M. Zhang, S. Pinet, J. Rapin, H. Banville, S. d'Ascoli, and J.-R. King, "Noninvasive decoding of typed sentences from human brain activity," <i>Nature Neuroscience</i>, vol. 29, pp. 2438-2444, 2026. doi:<a href="https://doi.org/10.1038/s41593-026-02303-2">10.1038/s41593-026-02303-2</a></li>
  <li>J. F. Barry et al., "Optical magnetic detection of single-neuron action potentials using quantum defects in diamond," <i>Proceedings of the National Academy of Sciences</i>, vol. 113, no. 49, pp. 14133-14138, 2016. doi:<a href="https://doi.org/10.1073/pnas.1601513113">10.1073/pnas.1601513113</a></li>
  <li>J. Tang, A. LeBel, S. Jain, and A. G. Huth, "Semantic reconstruction of continuous language from non-invasive brain recordings," <i>Nature Neuroscience</i>, vol. 26, pp. 858-866, 2023. doi:<a href="https://doi.org/10.1038/s41593-023-01304-9">10.1038/s41593-023-01304-9</a></li>
  <li>S. L. Norman, D. Maresca, V. N. Christopoulos, M. G. Shapiro, and R. A. Andersen, "Single-trial decoding of movement intentions using functional ultrasound neuroimaging," <i>Neuron</i>, vol. 109, no. 9, pp. 1554-1566, 2021. doi:<a href="https://doi.org/10.1016/j.neuron.2021.03.003">10.1016/j.neuron.2021.03.003</a></li>
  <li>W. Kim, R. Avila, et al., "Hardware-encoded modality separation for multimodal sensing and artificial perception," <i>Science Advances</i>, 2026. doi:<a href="https://doi.org/10.1126/sciadv.aek1093">10.1126/sciadv.aek1093</a></li>
  <li>W. Gao et al., "Fully integrated wearable sensor arrays for multiplexed in situ perspiration analysis," <i>Nature</i>, vol. 529, pp. 509-514, 2016. doi:<a href="https://doi.org/10.1038/nature16521">10.1038/nature16521</a></li>
  <li>C. Zelano et al., "Nasal Respiration Entrains Human Limbic Oscillations and Modulates Cognitive Function," <i>Journal of Neuroscience</i>, vol. 36, no. 49, pp. 12448-12467, 2016. doi:<a href="https://doi.org/10.1523/JNEUROSCI.2586-16.2016">10.1523/JNEUROSCI.2586-16.2016</a></li>
  <li>N. Wolpert, I. Rebollo, and C. Tallon-Baudry, "Electrogastrography for psychophysiological research: Practical considerations, analysis pipeline, and normative data in a large sample," <i>Psychophysiology</i>, vol. 57, no. 9, e13599, 2020. doi:<a href="https://doi.org/10.1111/psyp.13599">10.1111/psyp.13599</a></li>
  <li>Y. Liu et al., "Decoding and synthesizing tonal language speech from brain activity," <i>Science Advances</i>, vol. 9, no. 23, eadh0478, 2023. doi:<a href="https://doi.org/10.1126/sciadv.adh0478">10.1126/sciadv.adh0478</a></li>
  <li>J. Hong, W. Wang, and L. Najafizadeh, "ChatBCI: A P300 Speller BCI Leveraging Large Language Models for Improved Sentence Composition in Realistic Scenarios," <i>arXiv</i>:2411.15395, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2411.15395">10.48550/arXiv.2411.15395</a></li>
  <li>J. Li, J. Chen, F. Shen, et al., "Assembling the Mind's Mosaic: Towards EEG Semantic Intent Decoding," <i>arXiv</i>:2601.20447, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2601.20447">10.48550/arXiv.2601.20447</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261-273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>Y. LeCun and L. Fridman, "Lex Fridman Podcast #416: Yann LeCun &mdash; Meta AI, Open Source, Limits of LLMs, AGI &amp; the Future of AI," 7 March 2024. Transcript: <a href="https://lexfridman.com/yann-lecun-3-transcript/">https://lexfridman.com/yann-lecun-3-transcript/</a></li>
  <li>American Speech-Language-Hearing Association (ASHA), "Augmentative and Alternative Communication (AAC) Practice Portal," accessed 2026. <a href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/</a></li>
  <li>J. Zheng and M. Meister, "The Unbearable Slowness of Being: Why do we live at 10 bits/s?," <i>arXiv</i>:2408.10234, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2408.10234">10.48550/arXiv.2408.10234</a></li>
  <li>W. B. Levy and V. G. Calvert, "Communication consumes 35 times more energy than computation in the human cortex, but both costs are needed to predict synapse number," <i>PNAS</i>, vol. 118, no. 18, e2008173118, 2021. doi:<a href="https://doi.org/10.1073/pnas.2008173118">10.1073/pnas.2008173118</a></li>
  <li>L. Perkins et al., "SONIC: A high-bandwidth ultrasonic brain-computer interface," <i>bioRxiv</i>, 2025. doi:<a href="https://doi.org/10.1101/2025.09.30.679683">10.1101/2025.09.30.679683</a></li>
  <li>O. R&uuml;bel et al., "The Neurodata Without Borders ecosystem for neurophysiological data science," <i>eLife</i>, vol. 11, e78362, 2022. doi:<a href="https://doi.org/10.7554/eLife.78362">10.7554/eLife.78362</a></li>
  <li>A. Y. Aikhenvald, <i>Evidentiality</i>, Oxford University Press, 2004. doi:<a href="https://doi.org/10.1093/oso/9780199263882.001.0001">10.1093/oso/9780199263882.001.0001</a></li>
  <li>Y. Zhang et al., "A Closed-loop Brain-Machine Interface SoC Featuring a 0.2 &mu;J/class Multiplexer Based Neural Network," <i>arXiv</i>:2401.03396, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2401.03396">10.48550/arXiv.2401.03396</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, B. Bacellar, L. K. John, et al., "ULEEN: A Novel Architecture for Ultra Low-Energy Edge Neural Networks," <i>arXiv</i>:2304.10618, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2304.10618">10.48550/arXiv.2304.10618</a></li>
  <li>Z. Susskind, A. Arora, I. D. Miranda, L. A. Q. Villon, R. F. Katopodis, L. S. de Ara&uacute;jo, D. S. Carvalho, P. M. C. Fran&ccedil;a, L. K. John, and M. Breternitz, "Weightless Neural Networks for Efficient Edge Inference," <i>arXiv</i>:2203.01479, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2203.01479">10.48550/arXiv.2203.01479</a></li>
  <li>J. Guo, "A Survey on LUT-based Deep Neural Networks Implemented in FPGAs," <i>arXiv</i>:2506.07367, 2025. doi:<a href="https://doi.org/10.48550/arXiv.2506.07367">10.48550/arXiv.2506.07367</a></li>
  <li>S. B. Shrestha, J. Timcheck, P. Frady, L. Campos-Macias, and M. Davies, "Efficient Video and Audio processing with Loihi 2," <i>arXiv</i>:2310.03251, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2310.03251">10.48550/arXiv.2310.03251</a></li>
  <li>J. Yik et al., "The neurobench framework for benchmarking neuromorphic computing algorithms and systems," <i>Nature Communications</i>, vol. 16, 1545, 2025. doi:<a href="https://doi.org/10.1038/s41467-025-56739-4">10.1038/s41467-025-56739-4</a></li>
</ol>
