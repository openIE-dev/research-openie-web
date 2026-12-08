---
title: "反浮點教條與唯浮點教條何處雙雙失效：四範疇數值準則、脈動分塊精確性與 Kulisch 4,352 位能量賬本"
deck: "公開修正我們自身在大型機模擬器上的浮點診斷誤差，分離跨廠商數值漂移背後的四類編譯器與歸約根源，對亞位元查詢表與硬體浮點運算單元之間的物理快取駐留交叉點進行基準實測，並將九個精確代數環與 4,352 位 Kulisch 超級累加器融為一體。"
lang: "zh-Hant"
source: "numeric-regime-reconciliation"
complete: true
---

<div id="where-anti-float-and-pro-float-dogmas-fail-a-four-regime-numeric-discipline-systolic-tile-exactness-and-kulisch-4352-bit-energy-ledgers" class="anchor-alias" aria-hidden="true"></div>

*修訂版 e1f71e37，2026年12月1日。互動式橋接圖譜：[/hardware-constellation/](/hardware-constellation/)。資料與程式碼：[research.openie.dev/data/](/data/) · [指令集無關計算（Instruction-Set-Agnostic Computing）](/papers/isa-agnostic-computing/)。*

> **2026年12月8日更正。** 本文為 `Apple M3 Ultra` 給出的能耗數值，是作業系統對單一行程的中央處理器（CPU）能耗的估計，不包含其他任何部分。不能按此成立的數值已標為撤回。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

系統工程與機器學習界在數值格式選擇上往往分裂為兩種針鋒相對的教條。*唯浮點教條（pro-float dogma）*把未固定歸約順序的 16 位與 32 位浮點庫當作放之四海而皆準的預設選項，即便受記憶體頻寬限制的單流推理因動態隨機存取記憶體（`DRAM`）傳輸而嚴重停頓，或非結合的並行歸約在不同廠商晶片之間悄然分叉並汙染跨尺度能量賬本，也依然照用不誤。相反，*反浮點教條（anti-float dogma）*則由跨廠商歸約漂移過度外推，錯誤地斷言電氣和電子工程師協會第 754 號標準（`IEEE-754`）的 `binary32`（`f32`）與 `binary64`（`f64`）算術在本質上具有非確定性，或者相對於定點整數和基數 3 三值查詢表已經過時。

本文從矽電晶體門級物理、構造性形式化證明以及跨平臺硬體功率實測三個維度同時批駁這兩種極端觀點。我們首先做出一項坦誠的自我修正：此前在十一目標平臺 `waiOS-H32` 嚴苛測試中，於大端序 `s390x` 上觀測到的表面 `f32` 坍縮（`3.76 × 10^-6`），根源並非 `IEEE-754` 標準，而是 2020 年版 `qemu-s390x 5.1.0` 的一處向量暫存器別名缺陷；事實上，全部 `10 / 10` 個符合標準的物理與模擬架構均給出了完全一致的 16 位有效數字 `f32` 結果 `0.9999399566476458`，末位單位（`ULP`）誤差為 `0`。接著，我們證明為何單靠定點 `Q24`（`i64`）無法覆蓋 `616` 個十進位制數量級的動態範圍（它會將 `256 / 256` 個微小的 `AdamW` 二階矩更新 $g^2 \sim 10^{-15}$ 全部沖刷為零，且需要 `4,096` 個 Wallace 乘法器位門，而 `f32` 僅需 `576` 個），並精確測繪出 `0.461` 位元/權重（`BPW`）`Block64` 6 位查詢表（`LUT6`，`15.1` KB）核心與固定順序 `f32` 單指令多資料（`SIMD`）浮點運算單元（`FPU`，`1.05` MB）執行之間的硬體交叉點：在配備 `1` MB 二級快取的 `NVIDIA`（`Blackwell` 架構）`Jetson Thor` 上，當 `Batch = 1` 時，`LUT6` 在**速度上勝出 `1.22×`**，並在 **Texas Instruments（`TI`）電源軌分流器（`INA238`）`measured_j` 上勝出 `1.18×`**；然而只要權重能夠駐留於快取中，或者 `Batch = 64` 攤薄了記憶體取數開銷，縱向向量化的 `[f32; 8]` `SIMD` `FPU` 執行就會反過來在**速度上以 `1.66×-4.75×`**、在**焦耳能耗上以 `1.64×-4.65×`** 擊敗 `LUT6`，同時保持跨架構 `0` `ULP` 漂移（`BLAKE3 = 1407af321ff786af...`）。最後，我們建立了無選擇公理的 `Lean 4.36.0` 脈動分塊精確性上界（$K_{\text{tile}} \le 512 \implies 8{,}258{,}048 < 2^{24}$）、`106` 位免融合乘加（`FMA`）`Dot2` 無誤差變換、防止 `-1.0 J` 災難性相消幻覺的 Ulf Kulisch `4,352` 位（`[u64; 68]`）精確 `binary64` 超級累加器，以及超越基數 3 三值算術的九環代數圖譜（`R0` 至 `R8`）。

**通俗闡釋**

1. 因為不同晶片給出略有差異的浮點結果就怪罪標準 `float` 和 `double` 數字，實際上是把*編譯器捷徑與並行加法順序*同數字格式本身混為一談了：只要固定加法歸約順序，十種截然不同的處理器家族都會逐位精確地算出同一個 16 位 `f32` 答案（`0.9999399566476458`）；我們此前看到的唯一異常值源於舊版模擬器的一處缺陷，本文對此予以公開更正。
2. 無論是亞位元查詢表還是硬體浮點單元，都無法在所有場景下通吃：當 `Batch = 1` 且晶片的高速本地快取裝不下 `f32` 權重時，緊湊的 `LUT6` 查詢表佔優（在 `Jetson Thor` 上速度快 `1.22×`，板上分流器實測能耗低 `1.18×`）；而只要權重能裝進快取，或者一次批次處理 `64` 個輸入，專用 `f32` 浮點硬體就能反超 `1.66×` 至 `4.75×`，並且能讓定點 `Q24` `100%` 沖刷歸零的微小 `10^-15` 訓練梯度保持存活。
3. 透過將矩陣引擎分塊深度限制在 `512` 步以內（`8,258,048 < 16,777,216`，從而保證每一個 `32` 位浮點 `FP32` 張量核心部分和都是精確整數）、跨批次縱向向量化 `f32`（`0` `ULP` 漂移）、在 `4,352` 位精確 Kulisch 暫存器（`544` 位元組，橫跨 `10^-21 J` 至 `10^+120 J` 完全免疫 `-1.0 J` 相消誤差）中累加能量收據，並將九個代數環（`R0` 至 `R8`）精準匹配至原生矽執行單元，沒有任何加速器硬體會被閒置。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與證據標籤

<ul id="terms">
<li>IEEE, ALU, FPU, CPU, GPU, TPU, LPU, NPU, DPU, QPU, MCU, FPGA, CGRA, ASIC, PIM：電氣和電子工程師協會（`IEEE-754`）、算術邏輯單元、浮點運算單元、中央處理器、圖形處理器、張量處理器、語言處理器、神經網路處理器、資料處理器、量子處理器、微控制器單元、現場可程式設計門陣列、粗粒度可重構陣列、專用積體電路，以及存內計算（processing-in-memory）</li>
<li>ULP, RNE, FMA, FTZ, DAZ, NaN, DFP, BFP, OCP, MXFP, MXINT4, MXINT8, FP32, FP16, FP8, BF16, INT8, INT4, Q24：末位單位、向最近偶數舍入、融合乘加、沖刷為零（flush-to-zero）、非正規數視為零（denormals-are-zero）、非數值、十進位制浮點數、塊浮點數、開放計算專案（Open Compute Project）、微縮放浮點數、4 位與 8 位微縮放整數、32 位、16 位與 8 位二進位浮點數、Brain Floating Point 16、8 位與 4 位有符號整數，以及有符號 40.24 定點環</li>
<li>ISA, SIMD, AVX, SSE, NEON, SVE, SME, AMX, RVV, LSX, VSX, HVX, WMMA, MXU, DSP, DSP48E2, TCG：指令集架構、單指令多資料、高階向量擴充套件（`AVX2`、`AVX-512`）、流式 SIMD 擴充套件、Arm 高階 SIMD、可擴充套件向量擴充套件、可擴充套件矩陣擴充套件、高階矩陣擴充套件、RISC-V 向量擴充套件、龍芯 SIMD 擴充套件、向量標量擴充套件、Hexagon 向量擴充套件、波矩陣乘加、矩陣乘法單元（`TPU`）、數字訊號處理器、Xilinx UltraScale+ $27 \times 18$ 位乘法器切片（`DSP48E2`），以及微型程式碼生成器（`QEMU` Tiny Code Generator）</li>
<li>SRAM, DRAM, HBM, LLC, SLC, WRAM, MRAM, PCIe, WDM, TFLN, MZI, MEA：靜態隨機存取記憶體、動態隨機存取記憶體、高頻寬記憶體（`HBM3e`）、末級快取、系統級快取、工作 RAM（`UPMEM`）、磁阻式 RAM、高速外設元件互連標準、波長分波多工、薄膜鈮酸鋰、Mach-Zehnder 干涉儀，以及多電極陣列</li>
<li>GEMM, BLAS, FFT, FWHT, NTT, RNS, RRNS, VQ, MSE, PoT, APoT, CSD, LNS, PGA, TTFS, XNOR, QUBO, ZKP, FHE, TFHE, EBM, SSM, RoPE, PDE, CAD, FEA, SQL：通用矩陣乘法、基礎線性代數子程式、快速傅立葉變換、快速 Walsh-Hadamard 變換、數論變換、餘數系統（residue number system）、冗餘餘數系統、向量量化、均方誤差、2 的冪、加性 2 的冪、規範有符號數位、對數數系、射影幾何代數、首脈衝時間、同或門、二次無約束二值最佳化、零知識證明、全同態加密、環面全同態加密、基於能量的模型、狀態空間模型、旋轉位置編碼、偏微分方程、計算機輔助設計、有限元分析，以及結構化查詢語言</li>
<li>LUT, LUT6, LUT4, QAT, BPW, MAC, TOPS, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8：查詢表（`SIMD-LUT4`、`JouleBit-LUT6`、`BenesLUT6`）、量化感知訓練（`Block64-QAT`）、每權重位元數、乘累加、每秒萬億次運算、超維向量（`BinaryHV`），以及九個規範 `waiOS` 代數/物理環（`R0` 至 `R8`）</li>
<li>WAIOS, JSYN, BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, LE, BE, TF32, VPU, RDU, IMMA, BRAM, DPA, TCAM, DIMM, GPI2, CZ, LIF, TEE, CC, ZK, STARK, POPCNT, XOR, MMA, NUM：硬體不變作業系統基底（`waiOS`）、`JouleDB` 權重突觸格式（`JSYN-v1`）、`BLAKE3` 256 位密碼學雜湊、安全雜湊演算法（`SHA-256`）、macOS 混合核心（`XNU`）、Apple 活動監控單元能量計數器、執行平均功率限制片上能量計數器、Texas Instruments（`INA238` 電流/功率監測器）、直流電、小端序、大端序、TensorFloat-32（`19` 位縮減尾數）、向量/可驗證處理單元、可重構資料流單元、整數矩陣乘加、塊 RAM、資料路徑加速器、三態內容定址儲存器、雙列直插式儲存模組、離子阱雙量子位元/單量子位元門原語（`GPI2`、`CZ`）、漏電積分點火神經元（`CuBa-LIF`）、可信執行環境、機密計算、零知識可擴充套件透明知識論證（`ZK-STARK`）、置位計數、異或運算、矩陣乘輔助單元，以及數值調和研究證偽器字首（`NUM-F1` 至 `NUM-F6`）</li>
<li>AMD, NVIDIA, AGX, AWS, IBM, SK, IQM, RV64, RVA23, SVE2, VLIW, SIMT, CDNA, CDNA3, RDNA, XDNA, HMX, ANE, WSE, MN, RNGD, VU47P, XC7, OCTEON, CN101, CL1, ANT：Advanced Micro Devices、NVIDIA 加速計算、Jetson `AGX` 模組家族、Amazon Web Services（`Trainium`、`Nitro`）、International Business Machines（`IBM Z`、`IBM Heron`）、`SK Hynix`、`IQM` 超導量子處理器、64 位 RISC-V（`RVA23` 配置集）、可擴充套件向量擴充套件第 2 版、超長指令字、單指令多執行緒、AMD 計算/圖形架構（`CDNA`、`CDNA3`、`RDNA`、`XDNA`）、Hexagon 矩陣擴充套件、Apple 神經網路引擎、Cerebras 晶圓級引擎（`WSE-3`）、Preferred Networks `MN-Core 2`、FuriosaAI `RNGD`、Xilinx `Virtex VU47P` 與 `Artix-7`（`XC7`）、Marvell `OCTEON 10`、Normal Computing `CN101`、Cortical Labs `CL1`，以及 `Q.ANT` 光子處理器</li>
<li>KB, MB, GB, TB, DDR4, GDDR6, UMA, CMOS, CUDA, WGSL, SPIR, INT32, PTQ1, LUT16, GMAC, SNN, TDX, SEV, SNP, CORE, MATH：千位元組、兆位元組、吉位元組、太位元組、雙倍資料速率第 4 代 DRAM、圖形雙倍資料速率第 6 代（`GDDR6-AiM`）、統一記憶體架構、互補金氧半導體、統一計算裝置架構、WebGPU 著色語言、標準可移植中間表示（`SPIR-V`）、32 位有符號整數、1 位元訓練後量化（`PTQ1_0`）、16 項調色盤查詢表、每秒十億次乘累加、脈衝神經網路、Intel 可信域擴充套件、AMD 安全加密虛擬化-安全巢狀分頁（`SEV-SNP`），以及正確舍入數學庫 `CORE-MATH`</li>
</ul>

本文中的每一個定量數值均攜帶明確的來源認識論標籤，且每一個能量數值均歸屬於四類正交遙測等級之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`），絕不跨等級邊界相加：

| 標籤 | 認識論範圍 |
|---|---|
| **推演預測（Projection）** | 建立在明確陳述的硬體假設之上的前瞻性場景或解析縮放界 |
| **廠商報告（Company-reported）** | 由廠商宣告、未經獨立外部審計的矽晶片規格、裸片容量或吞吐量資料 |
| **監管備案（Filed）** | 公開監管檔案或法定備案中經審計披露的資料 |
| **文獻報告（Literature / Reported）** | 外部作者在同行評審數值分析、計算機算術或系統文獻中報告的研究結果 |
| **實測（Measured）** | 來自可復現 Open Interface Engineering 研究產物（`crates/waios-rings`、`proofs/WaiosProofs/KulischExactFloat.lean`；`Signed Provenance · Self-Checked`）的確定性數值輸出、週期/掛鐘計時或硬體功率讀數，嚴格區分 `measured_j`（NVIDIA Jetson AGX Thor 上的 `TI INA238` 外部物理直流軌分流器）、`reported_j`（Apple M3 Ultra 上的 `XNU AMU` 與 AMD Zen 5 上的 `Linux RAPL`）、`est_j`（解析門級/位元級模型）以及 `unmetered`（`board_metered: false` 下的逐位精確性、`ULP` 審計與 `Lean 4.36.0` 證明） |

---

<div id="1-candid-self-correction-and-the-true-sources-of-ieee-754-drift" class="anchor-alias" aria-hidden="true"></div>

## 1. 坦誠自我修正與 `IEEE-754` 漂移的真正根源

<div id="11-correcting-our-own-waios-h32-s390x-f32-diagnosis" class="anchor-alias" aria-hidden="true"></div>

### 1.1 修正我們自身在 `waiOS-H32` 中對 `s390x` `f32` 的診斷

在我們此前橫跨十一種架構的 `waiOS-H32` 交叉編譯研究（[`/papers/isa-agnostic-computing/`](/papers/isa-agnostic-computing/)）中，對一個確定性順序 `f32` 餘弦相似度核心求值時，`10` 種架構（`Apple M3 Ultra`、`AMD Zen 5`、`NVIDIA Jetson Thor`、`RISC-V RV64`、`LoongArch64`、`OpenPOWER LE`、`OpenPOWER BE`、`OpenSPARC V9 BE`、`x86 i686` 與 `ARMv7`）均算出了 `0.9999399566476458`，唯獨 `s390x-unknown-linux-gnu` 返回了 `3.76 × 10^-6`（`Measured` [1]）。我們當時將該單一目標平臺的差異歸咎於“`IEEE-754` 浮點非確定性”，這一診斷**在事實上是錯誤的**，在此我們完整記錄其真實根因修正：

1. **根源在於模擬器向量暫存器別名缺陷，而非 `IEEE-754` 矽晶片。** 對 `ghcr.io/cross-rs/s390x-unknown-linux-gnu` 容器的審計分離出了 2020 年釋出的 `qemu-s390x version 5.1.0` 與 2016 年釋出的 `gcc 5.4.0` 組合，其舊版微型程式碼生成器（`TCG`）在翻譯 `s390x` `z/Vector` 暫存器時發生了高低位向量浮點通道別名混疊。真實的物理 IBM Z（`z15`/`z16`/`z17`）大型機除了硬體十進位制浮點（`DFP`）外，還嚴格實現了符合標準的 `IEEE-754` `binary32`/`binary64` [2]。
2. **全部 `10 / 10` 個合規 ISA 實現精確 `0`-`ULP` 一致。** 橫跨全部十個合規的物理與模擬目標平臺（涵蓋 `32` 位與 `64` 位指標、小端序與大端序位元組序，以及六個截然不同的 `ISA` 家族），順序 Rust `f32` 與 `f64` 算術運算產出了**完全一致的 16 位有效數字結果 `0.9999399566476458`（`0` `ULP` 漂移）**。

<div id="12-the-four-actual-degrees-of-freedom-above-the-scalar-alu" class="anchor-alias" aria-hidden="true"></div>

### 1.2 標量 `ALU` 之上的四個真實自由度

在 `IEEE-754` 標準（`1985`、`2008` 與 `2019` 歷次修訂版 [2]）下，標量 `+`、`-`、`*`、`/`、`sqrt` 與 `fma` 都是**完全確定性的數學函式**：在預設的向最近偶數舍入（`RNE`）模式下，地球上每一顆合規處理器都必須返回距離無限精度實數結果最近的那個唯一可表示浮點數（誤差 `<= 0.5 ULP`）。跨廠商浮點分叉*唯獨*源於標量 `ALU` 之上的四項未固定的軟體與排程自由度：

1. **非結合的並行與 `SIMD` 歸約樹。** 由於 $\operatorname{fl}(\operatorname{fl}(a + b) + c) \neq \operatorname{fl}(a + \operatorname{fl}(b + c))$，橫向 `SIMD` 歸約將括號結合順序強繫結至暫存器通道寬度（`NEON`/`SSE` 為 `4` 通道，`AVX2` 為 `8` 通道，`AVX-512` 為 `16` 通道），而動態多執行緒原子累加還會在不同執行輪次間隨機打亂求和順序。
2. **隱式 `FMA` 收縮（`-ffp-contract=fast`）。** `fma(a, b, c)` 基於精確中間乘積僅舍入一次，而 `a * b + c` 則舍入兩次（先 `mul` 後 `add`）；當編譯器機會主義地收縮表示式時，兩者在中點邊界附近會產生最高 `1 ULP` 的分叉。
3. **未標準化的超越函式 `libm` 近似。** 與 `+` 和 `*` 不同，在 `CORE-MATH` [3] 等正確舍入至 `0.5 ULP` 的數學庫問世之前，初等函式（`exp`、`log`、`sin`、`cos`、`tanh`、`pow`）在 `glibc`、`musl`、`libSystem` 與 `ucrt` 之間長期存在 `0.5-3.0 ULP` 的歷史差異。
4. **次正規數 `FTZ`/`DAZ` 控制位與非規範 `NaN` 載荷。** 將次正規數（`f32` 中 $|x| < 2^{-126}$）直接沖刷為零的硬體快速數學模式，以及 `x86`、`Arm` 與 `RISC-V` 在靜默 `NaN` 符號位/載荷傳播規則上的差異，若不預先規範化，都會導致逐位雜湊分叉。

<div id="13-four-testable-hypotheses-h1-to-h4" class="anchor-alias" aria-hidden="true"></div>

### 1.3 四項可檢驗假設（`H1` 至 `H4`）

我們按遞進順序檢驗四項定量假設：

- **`H1`（動態範圍與矽乘法器物理假設）：** 定點 `Q24`（`i64`）在真實 `AdamW` 二階矩（$g^2 \sim 10^{-15}$）上遭遇 `100%` 的小梯度下溢，同時消耗比 `f32` 多 `7.11×` 的部分積乘法器門（$4{,}096$ 對比 $576$），從而從物理層面確立為何尺度與精度分離的浮點表示不可或缺。
- **`H2`（快取駐留與批大小交叉點假設）：** 無論是 `0.461 BPW` `LUT6` 還是 `f32` `SIMD` `FPU` 都無法在所有場景中普遍佔優：當 `Batch = 1` 且 `f32` 權重溢位單核二級快取時，`LUT6` 在延遲與 `measured_j` 上雙雙勝出；而當權重駐留在快取內或 `Batch >= 64` 攤薄了記憶體取數開銷時，縱向向量化的 `[f32; 8]` `SIMD` `FPU` 則以 `1.66×-4.75×` 勝出，同時實現跨 ISA `0` `ULP` 漂移。
- **`H3`（脈動 `FP32` 精確整數分塊假設）：** 將 `INT8 × INT8` 脈動陣列/張量核心累加分塊深度限制在 $K_{\text{tile}} \le 512$，可保證每一箇中間部分和均嚴格低於 `IEEE-754` `binary32` 的 `24` 位精確整數上限（$8{,}258{,}048 < 2^{24} = 16{,}777{,}216$），徹底消除跨 GPU 與 TPU 的脈動歸約順序漂移。
- **`H4`（Kulisch `4,352` 位賬本與超越三值環假設）：** 在 `4,352` 位（`[u64; 68]`）Kulisch 超級累加器內累加 `f64` 能量收據，能夠以嚴格結合律徹底消除橫跨 $10^{-21}\text{ J}$ 至 $10^{+120}\text{ J}$ 的災難性相消；與此同時，超越基數 3 三值算術擴充套件至九個代數環（`R0` 至 `R8`），可喚醒 `100%` 的硬化 `DSP`、張量核心、`PIM` 與物理取樣器矽面積。

---

<div id="2-why-fixed-point-alone-fails--dynamic-range-multiplier-gate-physics-and-the-cache-crossover" class="anchor-alias" aria-hidden="true"></div>

## 2. 為何單靠定點數必然失效：動態範圍、乘法器門物理與快取交叉點

<div id="21-constant-relative-error-across-616-decades-vs-fixed-point-q24-collapse-h1" class="anchor-alias" aria-hidden="true"></div>

### 2.1 跨越 `616` 個數量級的恆定相對誤差對比定點 `Q24` 坍縮（`H1`）

基於 `i64` 的有符號 `40.24` 定點數（`Q24`）具有**恆定的絕對間距** $\Delta_{\text{abs}}(\text{Q24}) = 2^{-24} \approx 5.96046 \times 10^{-8}$ 以及最大可表示幅值 $|x|_{\max} = 2^{39} - 2^{-24} \approx 5.49756 \times 10^{11}$。每當物理訊號或最佳化梯度縮小 $10^k$ 倍，`Q24` 就會喪失 $k$ 位十進位制有效相對精度，直到 $|x| < 2^{-25} \approx 2.98 \times 10^{-8}$ 時被徹底沖刷為 **`0`**。相反，`IEEE-754` `f64`（`1` 位符號 + `11` 位指數 + `52` 位顯式尾數）在跨越 **`616` 個數量級**（正規數範圍 $2.225 \times 10^{-308}$ 至 $1.798 \times 10^{+308}$，次正規數延伸至 $4.94 \times 10^{-324}$）內始終保持**恆定的相對精度** $\varepsilon_{\text{mach}} = 2^{-53} \approx 1.11 \times 10^{-16}$：

| 物理或機器學習量 | 真實量級 | 定點 `Q24`（`i64`）結果 | `IEEE-754` `f32`（`binary32`） | `IEEE-754` `f64`（`binary64`） |
|---|---|---|---|---|
| **室溫蘭道爾單位元擦除**（$k_B T \ln 2$） | $2.8709267 \times 10^{-21}\text{ J}$ | **`0`（`100%` 下溢）** | `2.8709266e-21`（`24b` 精確） | **`2.8709267e-21`（`53b` 精確）** |
| **`AdamW` 二階矩更新** $(1 - \beta_2)g^2$，$g = 10^{-6}$ | $1.0 \times 10^{-15}$ | **`0`（`256 / 256` 維全部失活）** | `1.0000000e-15`（`256 / 256` 存活） | **`1.000000000000000e-15`** |
| **行星級 / 多年期叢集總能量賬本** | $1.0 \times 10^{+20}\text{ J}$ | **溢位 `i64::MAX`（`5.5e11`）** | `1.0e20`（`24b` 精確） | **`1.0e20`（`53b` 精確）** |

在 `h33_float_double_reconciliation_bench.rs`（`Measured`）中，使用 `AdamW`（$\beta_2 = 0.999 \implies \Delta v = 10^{-3} g^2 \in [10^{-15}, 6.55 \times 10^{-11}]$）對 `256` 個真實的微小 Transformer 梯度 $g \in [10^{-6}, 2.56 \times 10^{-4}]$ 求值時，**`256 / 256`（`100.0%`）個 `Q24` 更新被沖刷為零**，導致自適應預處理完全停滯；而 `f32` 與 `f64` 則完整保留了全部 `256 / 256`（`100.0%`）個座標。

在電晶體層面，組合邏輯 Wallace/Dadda 陣列乘法器的門數隨有效尾數位寬 $W$ 按 $O(W^2)$ 二次方擴充套件 [4]：

$$
N_{\text{gates}}(\text{i64}) \propto 64^2 = 4{,}096, \quad N_{\text{gates}}(\text{f64}) \propto 53^2 = 2{,}809, \quad N_{\text{gates}}(\text{f32}) \propto 24^2 = 576, \quad N_{\text{gates}}(\text{BF16}) \propto 8^2 = 64
$$

浮點數將*尺度*（開銷低廉的 `8` 位或 `11` 位整數指數加法器）與*相對精度*（`f32` 中僅需 $24 \times 24 = 576$ 個部分積門，比 $64 \times 64$ 定點乘法器**小 `7.11×`**）解耦開來。事實上，就連窄整數神經網路格式（`OCP MXINT4`/`MXFP` [5]、`PTQ1_0` 以及 `waiOS` 的 `Block64-QAT`）在底層本質上也是**塊浮點數（`BFP`）**表示：由共享分組指數吸收重尾權重離群值（`kurtosis > 35`），而讓內層點積保持窄位寬。

<div id="22-empirical-cache-residency-and-batch-crossover-lut6-vs-f32-simd-fpu-h2" class="anchor-alias" aria-hidden="true"></div>

### 2.2 實證快取駐留與批大小交叉點（`LUT6` 對比 `f32` `SIMD` `FPU`，`H2`）

將一個 `256 × 1024` 投影矩陣壓縮為 `0.461 BPW` `Block64-QAT` `JouleBit-LUT6`，可將權重記憶體佔用縮小 **`69.41×`**（從 `1,048,576 B` `f32` 縮至 `15,108 B` `LUT6`），其實質是用查詢表預計算加 `6` 位索引提取與一級快取載入埠聚集（gather），去置換算術 `FMA` 運算。在三臺物理宿主機上結合硬體功率遙測對這兩個核心進行基準實測，清晰分離出了精確的物理優劣邊界（`Measured`，`Signed Provenance · Self-Checked`）：

| 矽宿主機、快取層級與功率計 | 工作負載範疇 | `Block64` `LUT6`（`15.1 KB`） | 固定順序 `[f32; 8]` `SIMD` `FPU`（`1.05 MB`） | 實證勝出方與物理機制 |
|---|---|---|---|---|
| **`NVIDIA Jetson Thor`**（每核 `1 MB` L2 快取，`TI INA238` **`measured_j`**） | **`Batch = 1`** | **`53.67 µs` · `1,677.4 µJ`** | `65.69 µs` · `1,978.4 µJ` | **`LUT6` 勝出（速度快 `1.22×`，`measured_j` 低 `1.18×`）**：`1.05 MB` `f32` 溢位 `1 MB` L2 快取 |
| **`NVIDIA Jetson Thor`**（`TI INA238` **`measured_j`**） | **`Batch = 64`** | `53.13 µs/tok` · `1,430.7 µJ` | **`32.00 µs/tok` · `874.5 µJ`** | **`f32` `FPU` 勝出（速度快 `1.66×`，`measured_j` 低 `1.64×`）**：權重取數被 `64×` 攤薄 |
| **`Apple M3 Ultra`**（效能核 `32 MB` L2 快取 + `192 MB` `SLC`，`XNU AMU` `reported_j`） | **`Batch = 1`** *（L2 熱駐留）* | `46.62 µs` · 能耗數值已撤回 | **`30.10 µs`** · 能耗數值已撤回 | **`f32` `FPU` 勝出（速度快 `1.55×`）**：`1.05 MB` 完整駐留於 `32 MB` L2 快取內 |
| **`Apple M3 Ultra`**（`XNU AMU` `reported_j`） | **`Batch = 64`** | `45.79 µs/tok` · 能耗數值已撤回 | **`17.79 µs/tok`** · 能耗數值已撤回 | **`f32` `FPU` 勝出（速度快 `2.57×`）**：縱向 `NEON` `FPU` 流水線跑滿 |
| **`AMD Zen 5`**（`1 MB` L2 快取 + `32 MB` L3 快取，`Linux RAPL` `reported_j`） | **`Batch = 1`** *（L3 熱駐留）* | `85.42 µs` · `9,049.4 µJ` | **`45.19 µs` · `4,501.1 µJ`** | **`f32` `FPU` 勝出（速度快 `1.89×`，`reported_j` 低 `2.01×`）**：`512b` `FPU` 擊敗標量聚集 |
| **`AMD Zen 5`**（`Linux RAPL` `reported_j`） | **`Batch = 64`** | `85.09 µs/tok` · `8,490.5 µJ` | **`17.91 µs/tok` · `1,825.9 µJ`** | **`f32` `FPU` 勝出（速度快 `4.75×`，`reported_j` 低 `4.65×`）**：計算受限下 `FPU` 全面佔優 |

![雙面板資料對比圖。左面板：15.1 KB Block64 LUT6 與 1.05 MB 縱向向量化 f32 SIMD FPU 在 NVIDIA Jetson Thor TI INA238 measured_j（1 MB L2 溢位且 Batch=1 時 LUT6 速度快 1.22x、焦耳省 1.18x；Batch=64 時 f32 反超 1.66x）、Apple M3 Ultra XNU AMU reported_j 與 AMD Zen 5 Linux RAPL reported_j（f32 速度最高快 4.75x、焦耳省 4.65x）上的實測延遲與焦耳交叉曲線。右面板：將頻寬受限冷解碼（範疇 I）、計算受限/快取熱駐留預填充（範疇 II）、跨尺度最佳化與物理模擬（範疇 III）以及 Kulisch 4,352 位熱力學賬本（範疇 IV）一一對映的四範疇數值選擇準則。](/figures/numeric-regime-reconciliation/four-regime-crossover.svg)

*圖 1. 左：跨 `Jetson Thor`（`TI INA238` `measured_j`）、`M3 Ultra`（`XNU AMU` `reported_j`）與 `Zen 5`（`Linux RAPL` `reported_j`）硬體實測的 `0.461 BPW` `Block64` `LUT6` 與縱向向量化 `[f32; 8]` `SIMD` `FPU` 效能交叉點。右：由此匯出的四範疇數值選擇準則。另提供 [PNG 副本](/figures/numeric-regime-reconciliation/four-regime-crossover.png)。*

---

<div id="3-exact-systolic-fp32-tiles-k_tile--512-and-ring-r8-reproducible-ieee-754" class="anchor-alias" aria-hidden="true"></div>

## 3. 精確脈動 `FP32` 分塊（`K_tile <= 512`）與 `Ring R8` 可復現 `IEEE-754`

<div id="31-choice-free-proof-of-systolic--tensor-core-exactness-kulischexactfloatlean-h3" class="anchor-alias" aria-hidden="true"></div>

### 3.1 脈動 / 張量核心精確性的無選擇公理證明（`KulischExactFloat.lean`，`H3`）

為何 `GPU` 張量核心（Tensor Cores）與 `TPU` `MXU` 脈動陣列（`BF16 -> FP32`）會跨廠商產生漂移？根源絕不在乘法本身，而僅僅發生在 `FP32` 累加器超過 $2^{24} = 16{,}777{,}216$ 之後：此時整數網格間距從 `ulp = 1` 展寬至 `ulp >= 2`。對於任何滿足 $|w_{ik}| \le 127$ 且 $|x_k| \le 127$ 的整數編碼權重與啟用（`Ternary` $\subset$ `Pentary` $\subset$ `INT4` $\subset$ `MXINT8`），只要將歸約深度 $K$ 劃分為滿足 $K_{\text{tile}} \le 512$ 的有界分塊，即可嚴格保證：

$$
\left|\sum_{k=1}^{K_{\text{tile}}} w_{ik} x_k\right| \le 512 \times 127^2 = 512 \times 16{,}129 = 8{,}258{,}048 < 2^{23} < 2^{24} = 16{,}777{,}216
$$

在 `proofs/WaiosProofs/KulischExactFloat.lean`（`Lean 4.36.0`，`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `ofReduceBool`，並已在 `6 / 6` 個獨立證明核心上重放透過 [6]）中，四條定理嚴格鎖定了這一上界及其精確失效邊界：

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

1. `kulisch_int8_product_bound`：藉助四個非負二項乘積 $(127 \pm w)(127 \pm x) \ge 0$ 證明 $\forall w, x \in [-127, 127],\; w \cdot x \in [-16{,}129, +16{,}129]$。
2. `kulisch_512_tile_step_and_significand_bound`：在每一步 $k < 512$ 上均有 $|\text{acc} + p| \le 8{,}258{,}048 < 16{,}777{,}216$，因此 `binary32RneGrid (acc + p) = acc + p`（每個抽頭處的舍入誤差均為 `0`）。
3. `kulisch_binary32_significand_tightness_witness`：區間 $[-16{,}777{,}216, +16{,}777{,}216]$ 內的每一個整數 $z$ 均恆等投影到 `binary32` 上；而在 $z = 2^{24} + 1 = 16{,}777{,}217$（`ulp = 2`）處，在 `RNE` 規則下有 `binary32RneGrid 16777217 = 16777216 != 16777217`。
4. `kulisch_systolic_tree_vs_sequential_invariance`：在 $[-2{,}064{,}512, +2{,}064{,}512]$ 子部分和範圍內（$4 \times 2{,}064{,}512 = 8{,}258{,}048 < 2^{24}$），順序左摺疊累加、平衡二叉樹脈動累加與轉置多工作執行緒歸約均求值為**完全相同的 `binary32` 位元模式（`0` `ULP` 漂移）**。

由於 $8{,}258{,}048$ 甚至低於 $2^{23} = 8{,}388{,}608$，距離 $2^{24}$ 留有 `2.03×` 的安全裕量，即便是非對稱 `INT8` 編碼（$[-128, +127]$，最壞情況乘積 $(-128)(-128) = 16{,}384$，$512 \times 16{,}384 = 8{,}388{,}608 = 2^{23} < 2^{24}$），在橫跨 `NVIDIA Blackwell`、`AMD CDNA`、`Apple AMX/Metal`、`Google Cloud TPU v4-v7`、`AWS Trainium` 與 `Groq LPU` 矽晶片的 `FP32` 張量核心及 `TPU` `MXU` 累加器內部也依然保持 `100%` 精確。

<div id="34-operational-decision-procedure-for-runtime-ring-dispatch" class="anchor-alias" aria-hidden="true"></div>

### 3.4 執行時代數環分發的工程判定過程

在運算元繫結時刻，`waiOS` 執行時透過對四條靜態 `I16` `joule.shape` 謂詞求值，無需人工調優即可自動選出最優確定性代數環：

$$
\operatorname{SelectRing}(W, B, \kappa, \text{role}) = \begin{cases}
R_8 \text{ (`ExactF64Superaccumulator`)}, & \text{if } \text{role} = \text{Ledger} \lor \text{role} = \text{AllReduce}, \\
R_8 \text{ (`f64` + `Dot2`)}, & \text{if } \text{role} = \text{Optimizer} \lor \kappa > 10^6, \\
R_3 \text{ ($K_{\text{tile}} \le 512$ Systolic)} \lor R_8 \text{ (`[f32; 8]`)}, & \text{if } B \ge 16 \lor |W|_{\text{bytes}} \le C_{\text{L2, L3}}, \\
R_0 \text{ (`LUT6`)} \lor R_1 \text{ ($E_8$)} \lor R_2 \text{ (`APoT`)}, & \text{otherwise (`Batch = 1..4` cold `DRAM` / edge `SRAM`).}
\end{cases}
$$

<div id="32-ring-r8-waios_ringsieee754_repro--zero-drift-f32-gemm-dot2-and-4352-bit-kulisch-ledgers-h4" class="anchor-alias" aria-hidden="true"></div>

### 3.2 `Ring R8`（`waios_rings::ieee754_repro`）：零漂移 `f32` GEMM、`Dot2` 與 `4,352` 位 Kulisch 賬本（`H4`）

`Ring R8` 以 `#![no_std]` `#![forbid(unsafe_code)]` Rust 實現（`BLAKE3 = 1407af321ff786afd4562df441d7feed151ec516c8ac9f2984591ad739d47a93`），提供了三項精確/可復現的 `IEEE-754` 原語：

1. **縱向向量化規範成對 `[f32; 8]` `GEMM`（`batched_pinned_f32_gemm`）。** 傳統 `BLAS` 沿歸約軸 $k$ 做*橫向*向量化，導致括號結合順序與 `NEON`（`4`）對比 `AVX-512`（`16`）的向量通道寬度強耦合。相反，`Ring R8` 固定一棵規範平衡二叉 $k$-樹（`PairwiseTreeAccF32`，堆分配為 `0` 位元組），並*跨 `8` 個批次詞元做縱向向量化*（`[f32; 8]`）。每一條 `SIMD` 通道各自獨立計算一個詞元，橫向混洗次數為零，在全部 `ISA` 上與單詞元 `pinned_pairwise_dot_f32` 達成 **`0` `ULP`** 完全匹配，同時在 `M3 Ultra` 與 `Zen 5` 上跑出 `17.79-17.91 µs/tok` 的高速吞吐。
2. **免 `FMA` 的 `106` 位無誤差變換（`Dot2`）。** 利用 Veltkamp 拆分（$c = (2^{27} + 1)a$）、Dekker `TwoProd` 與 Knuth `TwoSum`（即 Ogita、Rump 與 Oishi 提出的 `Dot2` 演算法 [7]），`dot2_compensated_f64` *無需依賴硬體是否存在 `FMA` 指令*，即可以暫存器 `FPU` 速度提供約 `106` 位（`quad-double`）工作精度；在樸素 `f64` 坍縮為 `0.0` 的病態測試式 $((10^9 + 1)(10^9 - 1)) + 3.25 + 0.25 - ((10^9 + 1)(10^9 - 1))$ 上，它精確恢復出 `3.5`（`0` `ULP`）。
3. **Ulf Kulisch 的 `4,352` 位（`[u64; 68]`，`544 B`）精確 `binary64` 超級累加器（`ExactF64Superaccumulator`）[8]。** 考察對以下五個跨越宇宙學/叢集總儲備直至單次蘭道爾位元擦除尺度的物理能量賬本條目求和：

$$
S = \bigl[+10^{120},\; +1.0,\; +2.8709267 \times 10^{-21},\; -10^{120},\; -1.0\bigr]\text{ J} = +2.8709267 \times 10^{-21}\text{ J}
$$

定點 `Q24` 發生非對稱鉗位並直接沖刷掉蘭道爾項，返回 **`-5.96046 × 10^-8 J`**（正負號錯誤，量級偏差達 $2 \times 10^{13}\times$）。樸素的從左至右 `f64` 求和先將 $+1.0$ 與 $+2.87 \times 10^{-21}$ 吞沒進 $+10^{120}$，隨後將 $10^{120} - 10^{120} \to 0.0$ 相消，最後加上 $-1.0$，返回 **`-1.0 J`，憑空幻覺出負的物理焦耳**。由於每一個有限 `f64` 都是精確的二進有理數 $(-1)^s \cdot m \cdot 2^e$（$0 \le m < 2^{53}$，$-1074 \le e \le 971$），且任意 `f64 * f64` 乘積均滿足 $-2148 \le e_x + e_y \le 1942$，Kulisch 的固定 `4,352` 位（`544 B`，僅 `8.5` 條快取行）二進位補碼暫存器能夠**按任意執行緒/節點置換順序累加任意數量的 `f64` 數值或乘積，且全程中間舍入次數為零**，僅在最終讀出時執行唯一一次舍入（`0.5 ULP` `RNE`，在 `100%` 的置換順序下均精確返回 `+2.8709267e-21 J`）。

<div id="33-bit-level-derivation-of-the-4352-bit-kulisch-register-and-fma-free-dot2" class="anchor-alias" aria-hidden="true"></div>

### 3.3 `4,352` 位 Kulisch 暫存器與免 `FMA` `Dot2` 的位元級推導

為便於獨立開發者在 `#![no_std]` 執行時中直接復現，我們在此完整記錄 `ExactF64Superaccumulator`（`crates/waios-rings/src/ieee754_repro.rs`）與 `dot2_compensated_f64` 的精確位元幾何佈局：

1. **精確二進乘積跨度（`4,196` 個有效數位位置 + 進位保護位）。** 每一個正規或次正規的有限 `IEEE-754` `binary64` 數值均可唯一寫作 $x = (-1)^s \cdot M \cdot 2^E$，其中 $M \in [0, 2^{53} - 1] \cap \mathbb{Z}$ 且 $E \in [-1074, 971] \cap \mathbb{Z}$（其中 $2^{-1074} = 2^{-1022 - 52}$ 代表最小次正規量子 $\approx 4.94 \times 10^{-324}$，而 $(2^{53}-1)\cdot 2^{971} \approx 1.79769 \times 10^{308}$ 代表最大有限 `f64`）。對於任意精確乘積 $p = x \cdot y$：

$$
p = (-1)^{s_x \oplus s_y} (M_x M_y) \cdot 2^{E_x + E_y}, \qquad 0 \le M_x M_y < 2^{106}, \qquad -2148 \le E_x + E_y \le 1942
$$

乘積 $p$ 的最低有效位處於權重 $2^{-2148}$ 處，而最大乘積 $(2^{53}-1)^2 \cdot 2^{1942} < 2^{2048}$ 的最高有效位處於權重 $2^{2047}$ 處，總跨度為 $2047 - (-2148) + 1 = 4{,}196$ 個位元位。分配 `68` 個二進位補碼 `u64` 字（`68 × 64 = 4,352` 位 = `544 B`），將第 `0` 字的第 `0` 位錨定在 $2^{-2148}$，將第 `67` 字的第 `63` 位錨定在 $2^{+2203}$（在 $2^{2047}$ 之上留出 `156` 個有符號進位/借位保護位，允許連續累加超過 $2^{155}$ 次最大 `f64 * f64` 乘積而不溢位）。由於二進位補碼整數加法 `acc.merge(&peer_acc)` 嚴格滿足結合律與交換律：

$$
\forall A, B, C \in \mathbb{Z}/2^{4352}\mathbb{Z}, \qquad (A \oplus B) \oplus C = A \oplus (B \oplus C), \qquad A \oplus B = B \oplus A
$$

跨任意執行緒排程或網路拓撲執行的分散式 `JouleDB` `LedgerEnergyReceipt` 歸約都會生成逐位完全一致的 `544 B` 超級累加器，並匯出逐位完全一致的最終 `0.5 ULP` `RNE` 讀數。

2. **免 `FMA` 的 `Dot2` 無誤差變換（約 `106` 位工作精度）。** 在無需為每個標量分配 `544 B` 的場景（如範疇 III 中的幾何 `PDE`/`CAD` 內層迴圈）中，Veltkamp 拆分利用 $c = (2^{27} + 1) \otimes a$ 將任意 `53` 位 `f64` 浮點數 $a$ 精確拆分為 `26` 位高位半部與 `27` 位低位半部 $(a_{\text{hi}}, a_{\text{lo}})$：

$$
a_{\text{hi}} = c \ominus (c \ominus a), \qquad a_{\text{lo}} = a \ominus a_{\text{hi}}, \qquad a = a_{\text{hi}} + a_{\text{lo}} \text{ (exact)}
$$

隨後 Dekker 的 `TwoProd` 僅用**純 `IEEE-754` 的 `+`、`-`、`*` 且零條 `FMA` 指令**即可精確算出滿足 $p + e = a \cdot b$ 的 $(p, e) = \operatorname{TwoProd}(a, b)$，在徹底消除 `x86`、`Arm` 與 `wasm32` 間 `FMA` 可用性漂移的同時，將有效尾數精度從 `53` 位翻倍至 `106` 位。

---

<div id="4-the-four-regime-numeric-discipline-and-the-nine-ring-atlas-r0-to-r8" class="anchor-alias" aria-hidden="true"></div>

## 4. 四範疇數值準則與九環代數圖譜（`R0` 至 `R8`）

<div id="41-four-regime-numeric-selection-discipline" class="anchor-alias" aria-hidden="true"></div>

### 4.1 四範疇數值選擇準則

| 數值範疇 | 工作負載與物理約束 | 規範 `waiOS` / `JouleDB` 基底 | 對立數值表示落敗的物理原因 |
|---|---|---|---|
| **範疇 I · 頻寬受限冷解碼與邊緣 `SRAM`** | 超出 `L2`/`L3` 快取（`> 32 MB`）的 `Batch = 1..4` 解碼，或 `MCU`/`FPGA`/`Tensix` 片上分塊 `SRAM` | `Block64-QAT` `JouleBit-LUT6` / `SIMD-LUT4`（`Q24` `i64` 環，`0.461-1.45 BPW`） | `f32` 每個詞元搬移多達 `69.41×` 的 `DRAM` 位元組；在 `Thor` `1 MB` L2 溢位場景下，`LUT6` 速度快 `1.22×`、`measured_j` 省 `1.18×` |
| **範疇 II · 計算受限預填充與快取熱駐留層** | `Batch >= 16-64` 預填充、批次 `SQL` 打分，或 `<= 32 MB` 的快取常駐專家層 | 縱向向量化 `[f32; 8]` `PinnedPairwiseF32`（`Ring R8`）或 $K_{\text{tile}} \le 512$ 脈動 `R3` | 專用 $24 \times 24$ / $8 \times 8$ 硬體 `FPU` 與張量核心在 `H_proc = 0` 下，速度擊敗 `LUT6` 聚集達 `1.66×-4.75×`，焦耳能耗省 `1.64×-4.65×` |
| **範疇 III · 跨尺度最佳化、物理模擬與幾何計算** | `AdamW` 動量矩（$g^2 \sim 10^{-15}$）、`RoPE`/softmax、`PDE`/`CAD`/機器人運動學（$\kappa \le 10^{30}$） | `IEEE-754` `f32`/`f64` + 免 `FMA` `Dot2`（約 `106` 位）+ `CORE-MATH` `0.5 ULP` [3] | `Q24` 將 `256 / 256` 個微小 `AdamW` 座標沖刷為 `0`；`Dot2` 在無 `FMA` 漂移的前提下提供 `106` 位補償精度 |
| **範疇 IV · 熱力學賬本與並行歸約** | `JouleDB` `LedgerEnergyReceipt` 求和（$10^{-21}\text{ J}$ 至 $10^{+120}\text{ J}$）、Merkle 結算、分散式全歸約 | `ExactF64Superaccumulator`（`4,352` 位 `[u64; 68]` Kulisch 超級累加器） | 樸素 `f64` 在災難性相消下幻覺出 `-1.0 J` 且隨執行緒順序變化；`Q24` 直接溢位；Kulisch 實現 `100%` 結合律與 `0.5 ULP` 精確度 |

<div id="42-why-radix-3-ternary-alone-leaves-80-of-silicon-dark--and-the-r0-to-r8-atlas" class="anchor-alias" aria-hidden="true"></div>

### 4.2 為何單靠基數 3 三值算術會讓 `80%+` 的矽面積閒置，以及 `R0` 至 `R8` 圖譜

教科書中支援三進位制算術的經典論證基於在 $r = e \approx 2.718 \implies 3$ 處最小化基數經濟度 $E(r, N) = r \cdot \lceil \log_r N \rceil$ [9]。然而在真實的物理矽晶片上，這一推導同時違背了四條相互獨立的物理前提：（i）`CMOS` `SRAM`、`DRAM` 與匯流排在物理上是雙穩態的（$r_{\text{phys}} = 2$），因此 $\log_2 3 \approx 1.585$ 位元/三進位制位（trit）要麼浪費 `2` 位元編碼中 `20.8%` 的狀態空間，要麼需要按每位元組 `5` 個三進位制位（`243 / 256`）執行昂貴的整數除法解包；（ii）單位幅值集合 $\{-1, 0, +1\}$ 針對重尾通道的組內動態範圍嚴格為零；（iii）在高維空間中，笛卡爾超立方體 $\{-1, 0, +1\}^d$ 相比 Viazovska 證明最優的 8 維 $E_8$ 格與 24 維 Leech 格 $\Lambda_{24}$ 球堆積存在顯著的成形與堆積損失 [10, 11]；（iv）將無乘法器三值網路綜合到一塊 `AMD Kria KV260`（`XCK26`）上時，竟然讓板上**全部 `1,248 / 1,248`（`100%`）個硬化 $27 \times 18$ 位 `DSP48E2` 乘法器徹底閒置**，正如標量三值解包會讓 `TPU` `MXU` 與 `GPU` 張量核心上 `80%+` 的裸片面積陷入停工一樣。

![雙面板技術架構圖。左面板：從 2^-2148 延伸至 2^+2203 的 Kulisch 4,352 位（68 x u64 = 544 B）binary64 超級累加器位元跨度，將 [+10^120, +1.0, +2.87e-21, -10^120, -1.0] J 精確解析為 +2.8709267e-21 J（而 Q24 返回 -5.96e-8 J、樸素 f64 返回 -1.0 J），並列展示 K_tile <= 512 精確 FP32 整數上限（8,258,048 < 16,777,216 對比 16,777,217 RNE 緊緻性見證）。右面板：將布林 LUT6、E8/Leech 格、二進 PoT/CSD、五值/MXINT8 脈動分塊、免進位 RNS/NTT、熱帶半環/AdderNet、整數 Clifford PGA、物理提議與認證 R7 以及可復現 IEEE-754 R8 一一對映至全球全部 14 大加速器家族的九環代數圖譜 R0 至 R8。](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.svg)

*圖 2. 左：精確 `4,352` 位 Kulisch `binary64` 超級累加器跨度對比樸素 `f64` 的 `-1.0 J` 相消幻覺，以及 $K_{\text{tile}} \le 512$ 張量核心整數精確性上限（`8,258,048 < 2^24`）。右：跨全球 `14` 大計算結構家族消除擱淺矽面積的九環代數圖譜（`R0` 至 `R8`，參見 [`/hardware-constellation/`](/hardware-constellation/)）。另提供 [PNG 副本](/figures/numeric-regime-reconciliation/kulisch-and-r0-r8-rings.png)。*

為了不讓任何硬體算力擱淺，`waiOS` 將九個代數與物理環（`R0` 至 `R8`）精準對映至全球 `14` 大計算結構家族的原生執行單元：

| 環編號 | 代數結構與表示形式 | 有效密度 | 優於標量三值 $\{-1, 0, +1\}$ 的核心場景 | 主要原生矽目標平臺 |
|---|---|---|---|---|
| **`R0`** | 亞位元布林邏輯 / `BenesLUT6`（$\mathbb{F}_2^k \to \mathbb{F}_2$） | `0.0-0.5 BPW` | 執行時 `MAC` 數為 `0`；將結晶後的技能直接編譯為 `64` 位 `LUT` 真值表或 `P4` 匹配-動作流水級 | `FPGA`（`XCK26`、`VU47P`、`XC7`、`iCE40`）、`CGRA`、`Pensando` `P4` `DPU` |
| **`R1`** | $E_8$ Gosset 格與 Leech 格 $\Lambda_{24}$ `VQ`（$D_8^+$，`QuIP#`/`QTip` [11]） | `1.5-2.0 BPW` | 最優 8 維/24 維球堆積 [10]；在 `< 2 BPW` 下透過精確奇偶校驗 `XOR + add` 取得更低量化 `MSE` | `CPU`、`GPU`、`LPU`、`UPMEM` `DRAM-PIM` 及 `UMA` 上的頻寬受限解碼 |
| **`R2`** | 二進 `PoT`、`APoT` / `CSD`（$\pm 2^{-a} \pm 2^{-b}$）與 `LNS` | `2.0-4.0 BPW` | 免乘法器的 `shift + add`，*同時*具備 `48-96 dB` 離群值動態範圍與 `100%` 基數 2 編碼密度（`0` 次基數 3 解包） | 零 `DSP` `FPGA`、裸機 `Cortex-M`/`RISC-V` `MCU`、`SSM`/注意力離群通道 |
| **`R3`** | 平衡五值 $\{-2..+2\}$ / `MXINT4` / `MXINT8`（$K_{\text{tile}} \le 512$） | `2.32-8.0 BPW` | 在 `H_proc = 0` 下點亮 `100%` 的硬化張量核心、`TPU` `MXU`、`DSP48E2`（`2× INT8` SIMD）、`XDNA 2` 與 `Hexagon HVX` | `TPU v4-v7`、`Blackwell`/`CDNA`、`Trainium`、`Groq LPU`、`Cerebras WSE-3`、`XCK26` |
| **`R4`** | 免進位 `RNS`（$\prod \mathbb{Z}/m_i\mathbb{Z}$）、`RRNS` 與有限域 `NTT`（$\mathbb{Z}_p$） | 精確模算術 | `100%` 免進位 `O(1)` 並行 `LUT` 通道；單趟宇宙射線翻轉自愈（`RRNS`）；精確 $O(N\log N)$ `SSM`/`FHE`/`ZKP` | `LUT6` `FPGA`、`UPMEM` `PIM`、`WDM` 光子 `NPU`、`Fabric` `VPU`、宇航級矽晶片 |
| **`R5`** | 熱帶半環 $(\mathbb{Z}, \max, +)$ 與 $L_1$ `AdderNet`（$-\|W - X\|_1$） | 精確 `i8`/`i16` | 利用 `ReLU`-熱帶同構實現 `0` 次乘法；單趟比較器樹即可求解 Viterbi/路由問題 | `BlueField`/`Pensando` `DPU`、`Hailo`/`Ethos-U55` 邊緣 `NPU`、`FPGA` 比較樹 |
| **`R6`** | 整數 Clifford `PGA` $\mathcal{G}(3,0,1)$ 與 Lipschitz 四元數 $\mathbb{H}_{\mathbb{Z}}$ | 精確旋量 | 以比 $3 \times 3$ 矩陣少 `4×-9×` 的引數量和 `0` 漂移實現精確 $SE(3)$ 剛體等變性 | 具身機器人、`MuJoCo` 數字孿生、`CAD`/`FEA`、生物分子幾何 |
| **`R7`** | 物理提議與認證（$\mathcal{O}_{\text{phys}} \to C(z^*) \in \{0,1\}$） | `1` 脈衝/`p-bit`/量子位元 | 藉助精確整數殘差/見證門檻，將含噪量子、光子（`TFLN`/`MZI`）、神經形態（`TTFS`）、`p-bit` 或類器官（`MEA`）取樣器轉化為 `H_res = 0` 引擎 | `IonQ`/`IBM`/`QuEra`/`D-Wave` `QPU`、`Q.ANT`、`Loihi 2`/`Xylo`、`Extropic`、`FinalSpark` |
| **`R8`** | 可復現與精確 `IEEE-754`（`[f32; 8]` 成對樹、`Dot2`、`4,352b` Kulisch） | `32-4,352 b` | `616` 個數量級相對精度、快取熱駐留/批次場景 `FPU` 勝出 `1.66×-4.75×`、`0` `ULP` 漂移、滿足結合律的精確焦耳賬本 | 全部 `IEEE-754` `CPU` `SIMD`（`AVX-512`、`NEON`、`SVE2`、`RVV`、`VSX`、`LSX`）與 `GPU` `FPU` |

---

<div id="5-eliminating-stranded-silicon-across-all-14-global-compute-fabric-families" class="anchor-alias" aria-hidden="true"></div>

## 5. 跨全球全部 `14` 大計算結構家族消除擱淺矽面積

單一格式執行時（無論是僅支援 `CUDA` 的 `BF16` 框架，還是僅面向 CPU 的三值查詢表執行時）的核心工程弊病在於*擱淺矽面積（stranded silicon）*：讓已經掏錢購置的硬體乘法器列、脈動陣列、向量引擎或存記憶體儲體處理器白白閒置。表 5 將九個 `waiOS` 代數環（`R0` 至 `R8`）對映至 [`/hardware-constellation/`](/hardware-constellation/) 中編目的**全球全部 `14` 大計算結構家族**（融合實驗室 `Measured` 狀態與 `Company-reported` / `Literature / Reported` 架構規格）：

| 全球計算結構家族 | 代表性矽晶片生態 | 原生硬體資料通路 | 分配的 `waiOS` 代數環與不變性契約 |
|---|---|---|---|
| **1 · 超大規模雲脈動 `TPU` 與張量 `ASIC`** | Google Cloud `TPU v4-v7`、`Coral Edge TPU`、AWS `Trainium`/`Inferentia2`、Azure `Maia`、Huawei `Ascend` | `128×128` / `256×256` `BF16 -> FP32` 及 `INT8 -> INT32` 脈動 `MXU` | **`R3`**（$K_{\text{tile}} \le 512$ 精確 `FP32` 內嵌整數 `MXU`，`H_proc = 0`）+ **`R8`**（`VPU` 歸約） |
| **2 · 確定性 `SRAM` `LPU`、晶圓級與資料流 `ASIC`** | Groq `LPU`（`230 MB` `SRAM`）、Cerebras `WSE-3`（`44 GB` `SRAM`）、SambaNova `RDU`、Tenstorrent `Tensix`、`MN-Core 2`、Furiosa `RNGD`、`Maverick-2` | 編譯器排程的 `VLIW` 資料流、`900k` 空間晶圓核心、`5` 核 RISC-V + `1.5 MB` `SRAM` `Tensix` 分塊 | **`R1`**（分塊 `SRAM` 內 `E8` `VQ`）、**`R3`**（`INT8`/`MXFP` 精確分塊）、**`R4`**（逐分塊 `RNS`） |
| **3 · `GPU` `SIMT` 與矩陣分塊結構** | NVIDIA `Blackwell`（`sm_110` `Jetson Thor`、`B200`）、AMD `CDNA3/4` 與 `RDNA 3.5`（`Radeon 8060S`）、Apple `Metal 4`、Intel `Xe`/`Gaudi`、Qualcomm `Adreno 643` | `IMMA` / `WMMA` / `simdgroup_matrix` 張量核心 + `WGSL` 工作組 `SRAM` + `SPIR-V` `OpSUDotAccSat` | **`R3`**（$K_{\text{tile}} \le 512$ 張量核心）、**`R0`/`R2`**（工作組 `SRAM` 蝶形網路）、**`R8`**（`[f32; 8]` 與 `Dot2`） |
| **4 · 客戶端與邊緣空間 `NPU`** | AMD `XDNA 2`（`AIE-ML v2`）、Qualcomm `Hexagon v68-v79`（`HVX`+`HMX`）、Apple `ANE`、`Hailo-8/10H` | `2D` `VLIW` 分塊網格、`1024b` `HVX`（實測 `103 GMAC/s` `Measured`）、調色盤化 `LUT16` 圖引擎 | **`R3`**（`INT8 -> INT32` 精確移位舍入）、**`R1`**（`lut16` 調色盤化）、**`R5`**（`Hailo` 空間 $L_1$ 範數） |
| **5 · `FPGA`、`CGRA` 與空間邏輯** | AMD `Kria XCK26`（`117k` `LUT6` + `1,248` `DSP48E2`）、`Virtex VU47P`（`9,024` `DSP48E2`）、`Artix-7`、`Versal`、Intel `Agilex 7`、Lattice `iCE40`、Efficient `E1` | `6` 輸入 `LUT` 邏輯陣列 + 硬化 $27 \times 18 \to 45$ 位 `DSP48E2` 乘法器列 + `BRAM`/`UltraRAM` | **`R0`**（`LUT` 陣列執行 `BenesLUT6`）**與 `R3` 併發協同**（在全部 `1,248` 個 `DSP48E2` 上執行 `2× INT8` 雙通道打包） |
| **6 · 網內 `DPU` 與硬體飛地** | NVIDIA `BlueField-3/4`（`256` 執行緒 `RISC-V` `DPA`）、AMD `Pensando`（`P4` `TCAM`+`SRAM`）、Marvell `OCTEON 10`、AWS `Nitro` | `400-800 Gbps` 線速資料包匹配-動作流水線與硬體飛地 | **`R0`**（`BenesLUT6` `1:1` 編譯至 `P4` 匹配-動作表）+ **`R5`**（熱帶半環線速路由） |
| **7 · 存內計算（`PIM`）** | `UPMEM` `DRAM-PIM`（`DDR4` `DIMM` 內建 `2,560` 個 `32b` `RISC` `DPU`，頻寬 `> 2 TB/s`）、SK Hynix `GDDR6-AiM`、Samsung `HBM-PIM` | 免乘法器 `RISC` 儲存體處理器（每體 `64 KB` `WRAM`）與儲存體級 `MAC` | **`R0`/`R1`/`R4`**（在 `DRAM` 儲存體內部直接執行免進位 `RNS` + `10,000` 位 `BinaryHV` `XOR+POPCNT`） |
| **8 · 量子處理單元（`QPU`）** | 離子阱（`IonQ`、`Quantinuum`）、超導（`IBM Heron`、`IQM`、`Rigetti`）、中性原子（`QuEra`、`Pasqal`）、光量子（`Quandela`）、`D-Wave` | 原生 `GPI2`/`CZ`/裡德堡阻塞/`QUBO` 量子取樣 | **`R7`**（量子提議 $z^* \to$ 精確整數數字見證門檻 $C(z^*) = 1$，`H_res = 0`） |
| **9 · 經典光子張量與光學 `NTT` 引擎** | `Q.ANT LENA`（`TFLN` 模擬光子 `NPU`）、Lightmatter `MZI`、Optalysys `Etile` 光學 `NTT` | 非線性光波混頻、$SU(N)$ Clements `MZI` 干涉網格、光學傅立葉/`NTT` | **`R7`**（光學提議 + 數字迭代殘差精化 $r = b - A\hat{x}$）與 **`R4`**（`WDM` 每波長對應 `1` 個模數） |
| **10 · 神經形態事件驅動矽晶片** | SynSense `Xylo Audio 3`、Intel `Loihi 2`（`Hala Point`）、`SpiNNaker2`、BrainChip `Akida` | 同步整數 `CuBa-LIF` 核心（`Xylo`）與非同步分級脈衝網格 | **`R3`**（`Xylo` `100%` 確定性整數 `SNN`）與 **`R7`**（`TTFS` 脈衝提議 + 數字門檻） |
| **11 · 熱力學 `p-bit` 矽晶片** | Extropic `X-0`/`Z-1`（`p-bit` 熱噪聲）、Normal Computing `CN101` | 亞閾值 $k_B T$ 玻爾茲曼/吉布斯弛豫與 Ornstein-Uhlenbeck 擴散 | **`R7`**（飛焦級吉布斯取樣提議，經精確整數能量/約束檢查門控） |
| **12 · 機密 `TEE` 與 `ZKP`/`FHE` `VPU`** | Intel `TDX`、AMD `SEV-SNP`、NVIDIA `CC`、Fabric `VPU`、Cornami `TruStream`、Ingonyama | 硬體記憶體加密 + `Goldilocks`/`BabyBear`/`Mersenne31` `NTT` 與 `TFHE` | **`R4`**（素域 `NTT` `ZK-STARK` 證明）與 **`R0`**（`BenesLUT6` $\equiv$ `TFHE` 可程式設計自舉） |
| **13 · 生物計算 / 溼件平臺** | FinalSpark `Neuroplatform`、Cortical Labs `CL1` | 生長在 `CMOS` 多電極陣列（`MEA`）上的活體皮層類器官 / 神經元培養物 | **`R7`**（生物脈衝序列儲層提議嚴格隔離在數字完成性謂詞 $C(z^*) = 1$ 門檻之後） |
| **14 · 全球 `CPU` 向量 `ISA` 與 `MCU`** | `x86_64`（`AMX`/`AVX-512`）、`ARMv9`（`SME2`/`SVE2`）、`RISC-V`（`RVA23` `RVV`）、`s390x`、`OpenPOWER`（`MMA`）、`LoongArch64`、`Cortex-M55` + `Ethos-U55` | `128-1024b` 向量/矩陣暫存器與確定性 `SRAM`/`MRAM` `MCU` | **`R0`-`R6` + `R8`**（`11` 目標平臺逐位精確 `840d67d0...` 與 `Ring R8` `1407af32...`，`0` `ULP`） |

<div id="51-end-to-end-multi-regime-forward-backward-and-ledger-execution-flow" class="anchor-alias" aria-hidden="true"></div>

### 5.1 端到端多範疇前向、反向與賬本結算執行流

在一個同時包含連續提示預填充、單使用者自迴歸詞元解碼、線上持續權重更新與密碼學能量結算的真實混合負載自主系統中，強行在全部四個階段採用單一數字格式，必然招致嚴重的延遲、能耗或數值穩定性懲罰。在四範疇數值選擇準則下，單次前向-反向-結算週期可以在不同數值表示之間平滑切換，且全程絕不喪失跨廠商逐位可復現性：

1. **預填充階段（`Batch = 64`，範疇 II $\to$ `Ring R8` / `R3`）：** 輸入上下文塊在縱向向量化的 `[f32; 8]` `SIMD` `FPU` 歸約樹（`17.79-32.00 µs/tok`，比 `LUT6` 快 `1.66×-4.75×`）或 $K_{\text{tile}} \le 512$ 脈動 `INT8 -> FP32` 張量核心（`8,258,048 < 2^24`，舍入誤差為 `0`）上高速執行。
2. **解碼階段（`Batch = 1` 冷 `DRAM` / `1 MB` L2 溢位，範疇 I $\to$ `R0`/`R1`/`Q24`）：** 自迴歸單詞元生成自動切換至壓縮達 `69.41×` 的 `Block64-QAT` `JouleBit-LUT6`（`15,108 B` 對比 `1,048,576 B` `f32`）或 `E8` 格碼本，徹底規避 `DRAM` 頻寬停頓（在 `Jetson Thor` 上速度快 `1.22×`，`TI INA238` `measured_j` 低 `1.18×`）。
3. **最佳化與運動學反饋階段（範疇 III $\to$ `Ring R8` `f32`/`f64` + `Dot2`）：** 反向傳播的微小梯度（$g \in [10^{-6}, 10^{-4}]$）在 `IEEE-754` `f32`/`f64` 中更新 `AdamW` 二階矩 $v_t = \beta_2 v_{t-1} + (1 - \beta_2)g_t^2 \sim 10^{-15}$（`256 / 256` 個座標全部存活，對比 `Q24` 中的 `0 / 256`），同時高條件數幾何殘差透過免 `FMA` 的 `106` 位 `Dot2` 精確求值。
4. **熱力學賬本結算階段（範疇 IV $\to$ `ExactF64Superaccumulator`）：** 來自每一階段的硬體能量讀數按遙測等級（`measured_j`、`reported_j` 與 `est_j`）嚴格分倉隔離，各自摺疊進對應等級專屬的 `4,352` 位 `[u64; 68]` Kulisch 超級累加器（`sum_receipt_joules_exact_kulisch`），確保跨任意分散式工作節點置換順序達成精確 `0.5 ULP` 的 Merkle 根一致。

<div id="52-summary-comparison-against-ideological-single-format-stacks" class="anchor-alias" aria-hidden="true"></div>

### 5.2 與意識形態化單一格式技術棧的綜合對比

| 評估維度 | 純 `FP16`/`BF16` 未固定順序 `BLAS` 棧 | 純定點 `Q24` + 標量三值棧 | `waiOS` 四範疇 + 九環（`R0`-`R8`）調和棧 |
|---|---|---|---|
| **跨 ISA `f32`/`f64` `ULP` 漂移** | 跨 `AVX-512`、`NEON` 與執行緒排程產生 `1-10+ ULP` 漂移 | 靠徹底禁用硬體 `FPU` 來規避 `f32` | 透過 `[f32; 8]` 縱向樹與 `Dot2`，在 `10 / 10` 個合規 `ISA` 上實現 **`0` `ULP` 漂移（`1407af32...`）** |
| **微小梯度 `AdamW` 存活率（$g = 10^{-6}$）** | 未縮放 `FP16` 中為 `0%`（`< 6e-8`）；`FP32` 主權重中為 `100%` | **`0 / 256`（在 `Q24` 中 `100%` 下溢歸零）** | 在範疇 III `f32`/`f64` 中實現 **`256 / 256`（`100%` 存活）** |
| **`Batch = 1` `1 MB` 快取溢位效率（`Thor`）** | 溢位 `1 MB` 二級快取（`65.69 µs`，`1,978.4 µJ` `INA238` `measured_j`） | **`53.67 µs`，`1,677.4 µJ` `INA238` `measured_j`（勝出 `1.22×` / `1.18×`）** | 自動路由至範疇 I `Block64` `LUT6`（`1,677.4 µJ` `measured_j`） |
| **`Batch = 64` / 快取熱駐留預填充（`Zen 5`）** | 速度快（約 `18 µs/tok`），但橫向 `SIMD` 不具確定性 | 緩慢（`85.09 µs/tok`，`8,490.5 µJ` `RAPL` `reported_j`） | 在 `0` `ULP` 下實現 **`17.91 µs/tok`，`1,825.9 µJ` `RAPL` `reported_j`（勝出 `4.75×` / `4.65×`）** |
| **硬化 `DSP48E2` / 張量核心利用率** | 使用張量核心，但在 `K > 512` 時伴隨非結合 `FP32` 漂移 | **`0 / 1,248`（`0%`）個 `DSP48E2` 被使用**（`100%` 矽算力擱淺） | 在 `H_proc = 0` 下點亮 **`100%` `DSP48E2`（`2× INT8`）與張量核心（`K_tile <= 512`）** |
| **跨尺度焦耳賬本（`10^-21` 至 `10^+120 J`）** | 在災難性相消下幻覺出 **`-1.0 J`** | 鉗位/下溢（返回 `-5.96e-8 J`，符號與量級皆錯） | **精確輸出 `+2.8709267e-21 J`**（`0.5 ULP` `RNE`，`100%` 滿足結合律的 `544 B` Kulisch） |

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 證偽準則與開放工程邊界

本研究中的每一項數學與微架構主張均配有一項具體的反駁檢驗（`NUM-F1` 至 `NUM-F6`）及明確的開放工程邊界：

| 證偽器編號 | 受檢主張 | 具體反駁條件 | 當前實證狀態與開放邊界 |
|---|---|---|---|
| **`NUM-F1`** · *物理 IBM Z `s390x` `Ring R8` 一致性* | 我們在 `waiOS-H32` 中看到的 `s390x` `f32` 差異（`3.76e-6`）源於 `qemu-s390x 5.1.0` 的 `TCG` 缺陷，物理 `z15`/`z16`/`z17` 矽晶片與 `0.9999399566476458` 及 `Ring R8` `1407af32...` 逐位匹配 | 在原生 IBM `LinuxONE`（`z16`/`z17`）硬體上執行 `h33_float_double_reconciliation_bench` 時，與其餘 `10` 種 `ISA` 產生 `>= 1 ULP` 的分叉 | 模擬器 `TCG` 缺陷已定位隔離；整數摘要 `840d67d0...` 已在 `s390x` 上匹配透過；原生 `LinuxONE` 硬體 `Ring R8` 收據已列入測試計劃 |
| **`NUM-F2`** · *`LUT6` 對比 `f32` 快取交叉點漂移* | 在 CPU 上，僅當低批大小（`Batch = 1..4`）下 `f32` 權重溢位本地快取時，`LUT6` 才會擊敗 `f32` `FPU` | 在冷 `DRAM` 流式傳輸的 `7B-70B` 大模型（`4-140 GB` >> `192 MB` `SLC`）上，當 `Batch = 1` 時，`f32` 在延遲或焦耳上反超 `Block64` `LUT6` | 已在 `1.05 MB` 單投影尺度上驗證該交叉點（`Thor` `1 MB` L2 溢位對比 `M3 Ultra` `32 MB` L2 熱駐留）；完整的 `70B` 多層 `INA238` 交叉曲線仍待實測 |
| **`NUM-F3`** · *脈動 $K_{\text{tile}} \le 512$ 次正規數 / `BF16` 輸入守衛* | 當 $|w|, |x| \le 127$ 且 $K_{\text{tile}} \le 512$ 時，`BF16` 承載的 `INT8 -> FP32` 脈動分塊在一切內部樹歸約順序下均保持精確（`0` 舍入誤差） | 任何廠商張量核心或 `TPU` `MXU` 將中間 `FP32` 尾數截斷至低於 `24` 位（例如未公開的類似 `TF32` 的 `19` 位累加器截斷） | `24` 位 `FP32` 累加器精確性已在 `KulischExactFloat.lean` 中形式化證畢；硬體執行時自檢會在啟動時注入 `16,777,216` 對比 `16,777,217` 見證以偵測縮減尾數模式 |
| **`NUM-F4`** · *Kulisch `4,352` 位溢位包絡* | `ExactF64Superaccumulator`（`[u64; 68]`）可無中間舍入地累加數百萬個有限 `f64` 數值或乘積 | 超過 $2^{55}$ 個最大有限 `f64` 項（$\pm 1.798 \times 10^{308}$）同號相加，撐爆 $2^{2147}$ 之上的 `57` 個進位保護位 | `[u64; 68]` 在最高有效位之上提供了 `4,352 - 4,291 = 61` 個高位保護/符號位（發生進位溢位前可承受 `> 10^18` 次最大 `10^308` 累加）；非有限的 `NaN`/`Inf` 輸入會被顯式標記並拒絕 |
| **`NUM-F5`** · *超越函式 `CORE-MATH` 整合* | `Ring R8` 的跨 `ISA` 逐位可復現性從有理/點積核心（`+`、`-`、`*`、`/`、`sqrt`、`Dot2`）延伸至 `Softmax`/`RoPE` 超越函式 | 直接呼叫平臺 `std` 的 `f32::exp` 或 `f32::sin` 會在 `glibc` 與 `libSystem` 之間引入 `0.5-2.0 ULP` 漂移 | `Ring R8` 的有理/GEMM/`Dot2`/Kulisch 原語已實現零平臺 `libm` 呼叫；面向 `exp`/`sincos` 的完整 `#![no_std]` `0.5 ULP` `CORE-MATH` 多項式移植正在整合中 |
| **`NUM-F6`** · *`R7` 物理取樣器拒絕率開銷* | `R7` 提議與認證機制藉助數字檢查 $C(z^*) = 1$ 將含噪量子/光子/熱力學硬體轉化為 `H_res = 0` 引擎 | 當物理器件噪聲導致接受機率 $\Pr[C(z^*) = 1] \to 0$ 時，反覆提議消耗的總能量反超直接數字 `R0`-`R4` 求解 | 受 `Cinder` 微焦耳上限嚴格約束：若 `R7` 物理預言機提議在預算內未能滿足 $C(z^*) = 1$，執行流將確定性地回退至精確數字環 `R3`/`R4` |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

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
