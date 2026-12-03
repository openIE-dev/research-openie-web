---
title: "FormJEPA：非坍縮規範程式世界模型、聯邦訓練與閉環執行器驗證"
deck: "FormJEPA 利用方差-不變性-協方差正則化與動量目標編碼器，在規範 De Bruijn 程式表示與確定性執行軌跡之上訓練雙層聯合嵌入預測架構。在跨 4 節點的異構聯邦執行（macOS Apple Silicon、Linux x86-64、Linux aarch64 Tegra 與 Windows 11 x86-64）中，針對 96 個未見規範的留出評估取得了 24 維中 23.99 的奇異值有效秩、97.92% 的正規化召回率、96/96 經驗證的全程式合成以及零逃逸誤准入；該架構進一步擴充套件至 35 個多函式呼叫圖模組、G0 檔位下 1,280/1,280 個能力沙箱化標準庫操作、Linux Tegra 上的直流軌分流器 measured_j 收據，以及 500 Hz 閉環 MuJoCo 4.0.1 執行器驗證。"
lang: "zh-Hant"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*修訂版 058c0f3e，2026年11月30日。公開參考實現：[openIE-dev/rce](https://github.com/openIE-dev/rce)，提交 `8efcd0b0` 與 `258cbb11`（`competence-catalog`：`src/form_jepa.rs`、`src/repo_jepa.rs`、`src/hil_mujoco.rs`、`src/runtime.rs`、`src/energy.rs`、`data/thor-ina3221-shunt-receipts.json` 以及 `assets/mujoco/rce_actuator_cell/model.xml`）。姊妹研究與互動式圖譜：[Reality Code Engine](/papers/rce/)、[世界編碼（World Coding）](/papers/rce-jepa/) 與 [語言星座（The Language Constellation）](/constellation/)（在編目的 `12,117` 種語言中，對 `270 / 270` 種經語法測量的語言實現 `100.0%` 具名節點覆蓋）。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

大多數神經程式碼生成器將表層詞元對映為表層詞元，這迫使學習模型從文字語料庫中重新發現變數重新命名等價性、語法標點以及前向執行語義。本研究在 Reality Code Engine（RCE）能力基底內部評估了另一種分工方式：由於目標中間表示的前向執行語義是確定性且可執行的，學習模型只需在無識別符號的規範表示空間中引導逆向搜尋，而由確定性重放與規範門檻來決定是否准入。

參考實現（`competence-catalog` 中的 `HierFormJepa` 與 `RepoFormJepa`）將雙層聯合嵌入預測架構（正規化分類器加上連續潛變數預測器）與方差-不變性-協方差正則化（`VICReg`）及指數移動平均（`EMA`）目標編碼器（$\tau = 0.96$）相耦合。潛變數用於對候選模板和反例引導合成迴圈進行排序與引數化；潛變數絕不會被直接解碼為未經驗證的文字。在跨越 8 類演算法正規化、包含 480 個訓練對與 96 個留出規範的 4 節點異構聯邦平均（`FedAvg`）執行中，全域性模型保持了 `23.99 / 24.0` 的奇異值有效秩、`0.2737` 的最小逐維標準差、正樣本對與失配樣本對之間 `11.0x` 的平均能量分離度（`0.01083` 對比 `0.11918`）、`97.92%`（`94/96`）的正規化準確率、`96/96`（`100.0%`）經重放與規範驗證的全程式合成，以及在矛盾輸入上 `0` 次逃逸誤准入。同一架構可擴充套件至多語言多函式呼叫圖（`35/35` 個經驗證模組，跨 Rust、Python 與 C 重新命名的表示漂移為 `0.0`）、程序內標準庫執行（在 `G0` 檔位確定性 `CapSandbox` 下實現 `1,279 / 1,280` 個非特權操作以及 `1,280 / 1,280` = `100.0%` 覆蓋）、Linux Tegra 上的物理直流軌分流器 `measured_j` 遙測（每次 `G0` 查詢總計 `0.164 uJ` / 淨動態 `9.17 nJ`，對比每次冷態 `RepoFormJepa` 合成總計 `3.62 J` / 淨動態 `0.357 J`，在 `G0` 重複命中時實現 `38.9M x` 的動態焦耳縮減），以及閉環 `500 Hz` MuJoCo `4.0.1` 模擬在環執行器驗證（`4/4` 個回合均在 `6.90 N` 峰值力與 `8,625 Pa` 峰值壓強下收斂至 `0.48 mm` 以內）。

**通俗闡釋**

1. 普通程式碼模型把大量容量消耗在猜測變數名和語法規則上。FormJEPA 首先剝離變數名與輔助函式名，使等價的 Rust、Python 和 C 程式精確對映到同一個結構點。
2. FormJEPA 並非從隱藏向量盲目生成程式碼，而是先預測解在結構空間中的位置，提議帶有迴圈、分支與輔助呼叫的候選程式，並透過針對規定示例和不變式實際執行每個候選程式來進行測試。如果沒有任何候選程式透過全部檢查，系統會棄權而非猜測。
3. 一旦某個規範被求解並驗證過一次，經驗證的程式就會按規範簽名建立索引，從而使重複或改寫表述的請求能夠透過微焦耳級的直接查表完成解析，而無需重複搜尋。

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與標籤

<ul id="terms">
<li>RCE：Reality Code Engine，本站姊妹論文中所研究的確定性中間表示與執行時</li>
<li>JEPA, I-JEPA, V-JEPA：聯合嵌入預測架構（Joint-Embedding Predictive Architecture）、影象 JEPA（Image-JEPA）與影片 JEPA（Video-JEPA），此類自監督世界模型架構預測目標表示，而非原始表層詞元或畫素</li>
<li>VICReg：方差-不變性-協方差正則化（Variance-Invariance-Covariance Regularization），一種無需負樣本對記憶庫即可防止表示坍縮的非對比目標函式</li>
<li>BYOL, EMA：Bootstrap Your Own Latent 與指數移動平均（exponential moving average），透過動量引數更新實現目標編碼器穩定化</li>
<li>CEGIS, MPC：反例引導歸納合成（counterexample-guided inductive synthesis）與模型預測控制（model-predictive control）</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN：面向需求的簡易語法方法（Easy Approach to Requirements Syntax）及其大寫子句關鍵字（`WHEN ... THE SYSTEM SHALL RETURN ...`）</li>
<li>CE：交叉熵（cross-entropy）分類損失</li>
<li>AST, IR, CFG：抽象語法樹、中間表示與控制流圖</li>
<li>SHA, UTF, JSON, XML：安全雜湊演算法（`SHA-256`）、Unicode 轉換格式（`UTF-8`）、JavaScript 物件表示法與可擴充套件標記語言</li>
<li>SVD：奇異值分解（singular value decomposition），本文用於度量潛空間有效秩</li>
<li>FedAvg：聯邦平均（Federated Averaging），在不集中彙總原始原始碼軌跡的前提下跨分散式訓練節點聚合權重</li>
<li>G0, G1, G2, G3：`competence-catalog` 中的級聯層級，從 `G0` 內容定址查詢（標稱下限 `1 uJ`）一直到有界修復與學習型 `JEPA` 提議</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX：中央處理器、片上系統、作業系統、執行平均功率限制（Running Average Power Limit）硬體能量計數器、Advanced Micro Devices（`Ryzen AI`）、人工智慧、NVIDIA 公司與 Jetson `AGX` 嵌入式平臺</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN：Texas Instruments 跨直流電源軌的 `INA3221` 三通道模組分流器（`VDD_GPU`、`VDD_CPU_SOC_MSS`、`VIN_SYS_5V0`）與 `INA238` 載板輸入分流器（`VIN_CARRIER_TOTAL`）</li>
<li>ARM64, RV64IM, ELF64, PASS：64 位 Arm 指令集、64 位 RISC-V 整數/乘除配置集、64 位可執行與可連結格式，以及透過閾值檢查標記</li>
<li>L1, L2, L3：板級/電源軌級（`L1`）、封裝/晶片級（`L2`）與逐程序級（`L3`）遙測層級（Jetson AGX Thor 上的 `TI INA3221` 與 `TI INA238` 直流軌分流器 `measured_j`；M5 Max 與 Ryzen AI Max+ 395 上的 `IOReport` 與 `RAPL` `reported_j`）</li>
<li>MJCF, HIL, SIL, PD：MuJoCo XML 模型格式、硬體在環、模擬在環與比例-微分反饋控制</li>
<li>ISO, TS, IEC, EU：國際標準化組織、技術規範（`ISO/TS 15066`）、國際電工委員會（`IEC 61508`）與歐盟法規 `2023/1230`</li>
<li>PRNG, CI, MSRV：確定性偽隨機數生成器、持續整合與最低支援的 Rust 版本</li>
</ul>

本研究全程嚴格區分四類正交遙測等級（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

- **物理分流器（`measured_j`：`L1` / `L2` 直流軌）** 表示在 `NVIDIA Jetson AGX Thor` 上（`data/thor-ina3221-shunt-receipts.json`）來自 `TI INA3221`（`/sys/class/hwmon/hwmon5` 上的 `VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`）與 `TI INA238`（`/sys/class/hwmon/hwmon6` 上的 `VIN_CARRIER_TOTAL`，單獨記錄且絕不與 `INA3221` 相加）的電壓乘電流積分讀數，並受 `Falsifier 6` 門檻約束（在 `2,200 ms` 調頻器駐留後，前後空閒基線漂移 `<= 5.0%`）。
- **實測計數與軌跡（計數、掛鐘時間與模擬軌跡）** 表示透過執行公開測試套件可復現的精確測試計數、奇異值、掛鐘耗時以及確定性 MuJoCo `4.0.1` 狀態/力軌跡。
- **硬體報告值（`reported_j`：`L2` 硬體計數器）** 表示來自 `M5 Max` 上的 Apple Silicon `IOReport` 以及 `AMD Ryzen AI Max+ 395` 上的 Linux `powercap` `intel-rapl` / `amd-rapl` 的片上能量計數器讀數。
- **標稱值（`est_uj`）** 表示收據結構中為實現確定性排序而攜帶的解析整數檔位成本常數（`G0` 雜湊查詢為 `1 uJ`，冷態提議為 `5,000 uJ`）。

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. 相關工作與架構動機

聯合嵌入預測架構在潛空間內由上下文訊號預測目標訊號的表示，而非重構原始畫素或詞元（LeCun, 2022; Assran et al., 2023; Bardes et al., 2024）。在視覺與具身領域（`I-JEPA`、`V-JEPA 2`），由於底層物理世界僅部分可觀測，編碼器與前向環境動力學都必須從觀測中學習。近期針對潛空間生成模型的分析同樣表明，在凍結的 `JEPA` 表示之上直接訓練詞元或畫素解碼器會降低生成質量，除非潛空間針對逆對映進行了顯式正則化；這一發現促成了本文的核心準則：潛變數僅用於排序和引導搜尋，而非直接輸出未經檢查的程式碼。

程式合成處於一個截然不同的範疇：良定義中間表示（`Stmt` 與 `RCE` 執行時）的前向轉移語義是精確、確定且可快速執行的。這將世界模型規劃直接與兩大成熟的程式合成傳統連線起來：

1. **反例引導歸納合成（`CEGIS`）**（Solar-Lezama et al., 2006; Alur et al., 2013）：合成器提議一個候選實現，驗證器要麼接受該候選，要麼返回一個令該候選失敗的具體見證輸入。
2. **庫學習與喚醒-睡眠抽象**（Ellis et al., 2021, *DreamCoder*; Bowers et al., 2023, *Stitch*）：經驗證的解被壓縮為可複用、可組合的抽象，從而使後續任務只需更淺層的搜尋。

`FormJEPA` 將這兩條脈絡結合在一起：

- **零 $\alpha$-重新命名方差的目標編碼器。** 源過程被提升為規範 `Stmt` 樹（`Let`、`Assign`、`If`、`While`、`Return`，外加模組作用域下的 `LetFn`、`LetCall` 與 `Call`），歸一化為 De Bruijn 位置索引，並在確定性探針向量上求值。重新命名局部變數或輔助函式後，目標特徵向量在浮點機器精度內保持完全一致（曼哈頓漂移為 `0.0`）。
- **非坍縮自監督訓練。** 上下文編碼器讀取結構化意圖規範（`EARS` 子句、探針簽名與自然語言詞元），同時預測粗粒度的 `8` 路演算法正規化分佈與 `24` 維連續潛向量。訓練過程針對動量 `EMA` 目標編碼器（$\tau = 0.96$，Grill et al., 2020）最小化 `VICReg` 不變性、鉸鏈方差（$\gamma = 0.30$）與非對角協方差懲罰（Bardes, Ponce and LeCun, 2022）。
- **重放門檻下的潛空間引導 `MPC` + `CEGIS`。** 給定一個規範，預測器對結構正規化進行排序，透過閉式見證插值初始化仿射界與迴圈界，針對所有見證探針與 `EARS` 不變式推演候選 `Stmt` 程式及單步變異，且當且僅當所有檢查全部通過時才准入該候選。獲准入的程式隨後結晶至 `G0` 簽名表中。

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. 非坍縮目標與規範表示

設 $x$ 表示意圖規範（`IntentSpec`：自然語言摘要、`EARS` 子句以及輸入-輸出見證探針），$y$ 表示經驗證的實現（`Stmt`）。線上上下文編碼器 $f_\theta$ 將 $x$ 對映為正規化對數機率 $g_\theta(x) \in \mathbb{R}^8$ 與連續表示 $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$（$D = 24$）。按指數移動平均 $\xi \leftarrow \tau \xi + (1 - \tau)\theta$（其中 $\tau = 0.96$）更新的目標編碼器 $f_\xi$ 將規範化程式 $y$ 對映為 $z = f_\xi(y) \in \mathbb{R}^D$。

在一個批次 $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ 與預測值 $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$ 上，訓練目標結合了以下四項：

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

其中 $\text{sg}(\cdot)$ 阻斷流經動量目標分支的梯度，$\gamma = 0.30$ 強制維持逐維展布，非對角協方差項對潛空間座標去相關，而 $\mathcal{L}_{\text{CE}}$ 對 `8` 類結構正規化（`LinearAffine`、`RatioDifference`、`ClampFloorCeiling`、`PiecewiseBranch`、`BoundedLoopSum`、`QuadraticPolynomial`、`DiscreteControlPD` 與 `Modular Bitwise`）提供監督。

為定量審計表示坍縮，設 $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ 為中心化留出嵌入矩陣的奇異值。歸一化奇異值機率 $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ 定義了譜有效秩（Roy and Vetterli, 2007）：

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

坍縮的編碼器會將方差集中到一個或少數幾個方向上（$\text{erank} \ll D$），而各向同性的滿秩嵌入則逼近 $D = 24.0$。

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. 異構 4 節點聯邦訓練（`FedAvg`）

由於目標表示僅依賴於規範 De Bruijn 結構與確定性探針軌跡，持有不同語言私有原始碼倉庫的客戶端可以在本地訓練 `FormJEPA` 副本，並透過聯邦平均（`FedAvg`，McMahan et al., 2017）聚合權重，而無需交換原始碼識別符號或原始程式碼。

包含 `480` 個樣本對的語料庫（`8` 類正規化每類各有 `60` 個經驗證的規範-程式對）被劃分到 `4` 臺物理機器上（每個節點 `120` 個本地樣本對，`3` 輪 `FedAvg` 通訊，每輪 `4` 個本地訓練週期），同時配有一個互不相交的 `96` 規範未見留出集（每類正規化 `12` 個）：

| 節點 | 硬體與作業系統 | 架構 | 本地訓練掛鐘時間 | 本地訓練能耗（`reported_j`） | `G0` 查詢對比三階段檢查（`reported_j`） |
|---|---|---|---|---|---|
| 節點 1 | Apple MacBook Pro（`M5 Max`，`macOS`） | `aarch64` | `0.021 s`（`3` 輪） | `949,594 uJ`（`0.950 J`，`IOReport`） | `39.19 uJ` 對比 `202,714 uJ`（`5,172.3x`） |
| 節點 2 | Framework 工作站（`AMD Ryzen AI Max+ 395`，`Linux`） | `x86_64` | `0.024 s`（`3` 輪） | `3,006,663 uJ`（`3.007 J`，`RAPL`） | `107.44 uJ` 對比 `648,510 uJ`（`6,035.9x`） |
| 節點 3 | NVIDIA Jetson AGX Thor（`Linux` Tegra） | `aarch64` | `0.025 s`（`3` 輪） | 執行中未啟用計數器特權 | 經驗證逐位精確 `SHA-256` 摘要 |
| 節點 4 | Intel Core i7 工作站（`Windows 11 Pro`） | `AMD64`（`x86_64`） | `0.027 s`（`3` 輪） | 執行中未啟用計數器特權 | 經驗證逐位精確 `SHA-256` 摘要 |

在 `96` 個未見留出規範上，聚合後的 `FedAvg` 模型取得了如下實測指標：

| `96` 個未見留出規範上的指標 | 實測值 | 非坍縮 / 安全閾值 |
|---|---|---|
| 譜有效秩 $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| 最小逐維標準差 | `0.2737` | `>= 0.25` |
| 正樣本對平均潛空間能量 $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| 負樣本對平均潛空間能量（失配對） | `0.11918`（`11.0x` 比值） | `> 3.0x` 正樣本能量 |
| Top-1 結構正規化準確率 | `97.92%`（`94 / 96`） | `>= 85.0%` |
| Top-3 正規化召回率（`Recall@3`） | `97.92%`（`94 / 96`） | `>= 95.0%` |
| 經重放 + `EARS` 驗證的全程式合成 | `100.0%`（`96 / 96`） | `>= 90.0%` |
| 矛盾規範上的逃逸誤准入 | `0` | `0`（硬門檻） |

即便在 Top-1 正規化分類將真實正規化排在第二位的 `2 / 96` 個規範上，跨排名前列正規化的有界 `MPC` 推演依然找到並透過重放驗證了精確實現（`96 / 96`）；與此同時，相互矛盾的見證集合（如 `WHEN x = 2 RETURN 4` 與 `WHEN x = 2 RETURN 9` 配對）均被確定性拒絕（`0` 次誤准入）。

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. 擴充套件至多函式呼叫圖（`RepoFormJepa`）

單過程合成尚未回答規範目標編碼在包含內部輔助呼叫的多函式模組中是否依然成立。`src/repo_jepa.rs` 將提升、規範編碼與 `JEPA` 引導組合擴充套件到了多過程模組（`Stmt::LetFn`、`Stmt::LetCall`、`Stmt::Call`）：

1. **多語言多函式提升（`lift_repo_module`）。** 用 Rust（帶型別標註的 `pub fn` / `fn`）、Python（`def`）與 C（`int` / `long` 函式）編寫的模組被提升為統一的可執行 `Stmt` 呼叫圖，並由 `xref` 呼叫邊提取器進行分析。
2. **呼叫圖 $\alpha$-不變性（`encode_repo_module_raw`）。** `48` 維模組表示融合了語法結構直方圖、呼叫圖入度譜、呼叫鏈深度以及確定性 De Bruijn 執行軌跡。在分別使用不同引數名和輔助函式識別符號、以 Rust（`scale_step` -> `floor_zero`）、Python（`helper_one` -> `helper_two`）和 C（`f_a` -> `f_b`）實現的雙輔助函式加呼叫方流水線上，成對錶示的曼哈頓距離 `< 10^-12`（實測漂移為 `0.0`），且 `repo_structural_key` 在全部三種語言上生成了完全相同的 `SHA-256` 摘要。
3. **可組合輔助函式合成（`RepoFormJepa`）。** 將經驗證的輔助能力（`clamp0`、`abs_val`、`min2`、`tri_sum`、`sq_term`）與在見證探針和 `EARS` 不變式上合成的呼叫方膠水程式碼相結合，成功准入了跨越 `>= 70` 條靜態呼叫邊的 `35 / 35`（`100.0%`）個多函式模組，且逃逸誤准入為 `0`。改寫表述的重複規範以 `0` 次候選求值直接命中 `G0` 快取（`12 / 12` 次重複檢查）。

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. 通用 `G0` 標準庫執行器閉包與物理 `INA3221` 直流分流器 `measured_j`

為了讓結晶後的能力無需呼叫外部編譯器或神經模型即可執行，程序內執行時橋接器（`src/runtime.rs` 中的 `RuntimeBridge::call_general`）必須在整個標準庫（`data/stdlib-basis-index.json` 中的 `1,280` 個公開操作）範圍內將 JSON 引數編組為型別化 `RCE` 形式。

透過擴充套件 `struct-registry.json`（包含虛擬檔案系統 `Fs`、確定性 `Rng`、`Ratchet`、`Event` 與 `Client` 在內的 `173` 個標準庫結構體）、`kind-registry.json`（具有確定性 `BTreeMap` 構造器排序以及針對 `events.Jv`、`linalg.Mat`、`xml.Xml`、`enc.JsonDoc` 和 `enc.Cbor` 的字尾限定模組解析的 `23` 個遞迴和型別）、`Map[K, V]` 與 `Option[T]` 編組、未繫結泛型返回值例項化（`()->Plan[T0]`、`()->Deque[T0]`、`()->OrdMap[K,V]`）、呼叫方模組型別遮蔽守衛，以及顯式 `CapSandbox` 宿主策略（`src/runtime.rs`，提交 `258cbb11`），實時程序內 `sweep_coverage` 審計達到了：

- **在 `CapSandbox::unprivileged()` 下程序內成功執行 `1,279 / 1,280`（`99.92%`）個標準庫操作**，其中僅有 `rand.det.from_entropy`（`Cap[Entropy]`）被確定性拒絕並返回 `capability refused: missing Cap[Entropy]`。
- **在 `CapSandbox::deterministic_fixture()` 下覆蓋 `1,280 / 1,280`（`100.00%`）個標準庫操作**，包括 `988` 個返回具體編組值的操作和 `292` 個觸發確定性定義域陷阱（`DivisionByZero`、`BadSeed`、`FsErr`、前置條件守衛）的操作，未覆蓋運算元為 `0`。

為了將 `G3 -> G0` 結晶比錨定在物理直流電源軌（`measured_j`）上，`examples/thor_shunt_bench.rs`（提交 `258cbb11` 處的 `data/thor-ina3221-shunt-receipts.json`）在 `NVIDIA Jetson AGX Thor`（`Linux 6.8.12-1021-tegra aarch64`）上經過 `2,200 ms` 調頻器駐留以及前後各 `400 ms` 的空閒視窗後，對 `TI INA3221` 三通道模組分流器（`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`）和獨立的 `TI INA238` 載板分流器進行了取樣：

| Jetson AGX Thor 上的工作負載（`TI INA3221` 模組分流器 `measured_j`） | 執行次數 | 前後空閒漂移（`Falsifier 6 <= 5.0%`） | 單次執行模組總 `measured_j` | 單次執行模組淨動態 `measured_j` | 載板 `TI INA238` 視窗總 `measured_j`（獨立記錄） |
|---|---|---|---|---|---|
| 單次 `G0` 查詢（`150,000` 批 × 每批 `1,000` = `150M` 次查詢） | `150,000,000` | `0.21%`（`PASS`） | `0.164 uJ`（`163.87 nJ`） | `0.00917 uJ`（`9.17 nJ`） | `34.78 J`（`1.193 s`） |
| 四產物主權編譯（`ARM64` + `x86-64` + `RV64IM` + `ELF64`） | `20,000` | `3.04%`（`PASS`） | `1,102.81 uJ`（`1.103 mJ`） | `59.84 uJ` | `31.62 J`（`1.061 s`） |
| 冷態 `RepoFormJepa` 多函式呼叫圖合成 | `25` | `0.00%`（`PASS`） | `3,618,674 uJ`（`3.619 J`） | `357,259 uJ`（`0.357 J`） | `125.15 J`（`4.188 s`） |
| 閉環 `500 Hz` 執行器孿生認證（`hil::certify`） | `25` | `0.88%`（`PASS`） | `3,817,783 uJ`（`3.818 J`） | `360,995 uJ`（`0.361 J`） | `131.75 J`（`4.370 s`） |

一旦某個多函式規範完成合成與准入（淨動態 `measured_j` 為 `0.357 J`），透過 `G0` 服務後續命中（淨動態 `measured_j` 為 `9.17 nJ`）即可將 Jetson AGX Thor 上的動態模組能耗降低 **`38.9M x`**（模組總能耗降低 `22.1M x`）。

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. 閉環 `500 Hz` MuJoCo `4.0.1` 執行器驗證

為檢驗 `FormJEPA` 合成的離散控制器在真實剛體接觸動力學下是否滿足物理安全能量包絡與力界限，`src/hil_mujoco.rs` 與 `assets/mujoco/rce_actuator_cell/model.xml` 將 `HierFormJepa` 與 MuJoCo `4.0.1` 配對測試：

1. **合成控制器與孿生門檻。** `HierFormJepa` 合成一個經重放與 `EARS` 驗證的比例-微分導軌控制器（在 `err_mm = 10, vel_term = 2` 時輸出 `32` 單位；在原點處輸出 `0`），該控制器首先在確定性 `Plant2` 數字孿生上透過跨 `4` 個擾動回合的 `hil::certify` 檢驗。
2. **`500 Hz` MuJoCo `4.0.1` 閉環推演。** `scripts/mujoco_hil_verify.py` 透過 `mujoco.MjSpec` 以 `timestep = 0.002 s`（`500 Hz`，`mjINT_IMPLICITFAST`）編譯 `rce_actuator_cell/model.xml`（在 `[-0.23 m, +0.23 m]` 行程上帶機械限位擋塊和 `8.0 cm^2` 柔順接觸墊的 `0.5 kg` 移動副導軌滑臺），並從 `4` 組初始狀態擾動出發執行 `750` 個閉環控制步（`1.5 s`）：
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`，峰值力 `6.00 N`，峰值壓強 `7,500 Pa`，
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`，峰值力 `6.90 N`，峰值壓強 `8,625 Pa`，
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`，峰值力 `2.60 N`，峰值壓強 `3,250 Pa`，
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`，峰值力 `4.80 N`，峰值壓強 `6,000 Pa`。
3. **協作力/壓強界限、實機到模擬辨識與合規記錄。** 在全部 `4 / 4` 個回合中，滑臺行程嚴格保持在 `[-0.23 m, +0.23 m]` 內，峰值力（`6.90 N`）比 `ISO/TS 15066` 準靜態參考閾值 `140 N` 低 `20.3x`，峰值接觸壓強（`8,625 Pa`）比 `200 kPa` 參考閾值低 `23.2x`。將記錄的 MuJoCo 位置與控制字首傳入 `twin::identify2` 可從候選假設 `{0.002 s, 0.010 s, 0.020 s}` 中準確恢復真實的受控物件時間步長 `dt = 0.002 s`（`500 Hz`），同時 `TrustLayer::module_a_file` 生成雜湊鏈式 `EU 2023/1230` 模組 A 內部生產控制技術檔案（`trace_sha256` 字首為 `3b58d670b47e11fd`）。

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. 適用範圍限制與開放前沿

本研究中的每一項主張均受限於其測試框架的適用範圍：

- **演算法正規化廣度。** `HierFormJepa` 與 `RepoFormJepa` 執行在整數/定點 `Stmt` 程式以及 `5` 輔助函式呼叫圖之上（`480` 個聯邦訓練對、`96` 個單過程留出規範、`35` 個多函式模組）。若要擴充套件至包含特質分發（trait dispatch）、非同步併發及百萬詞元上下文視窗的大型堆操作程式碼倉庫，則需要將 `FormJEPA` 與置於同一重放門檻之後的外部前沿提議者配對使用。
- **顯式 `CapSandbox` 夾具對比實時作業系統副作用。** 程序內 `1,280 / 1,280`（`100.0%`）標準庫閉包在 `CapSandbox::deterministic_fixture()` 中使用確定效能力種子對 `rand.det.from_entropy` 求值，同時拒絕非特權 `Cap[Entropy]` 呼叫（`1,279 / 1,280`）；實時網路套接字與硬體外設副作用仍受宿主能力令牌門控。
- **物理機器人硬體與第三方認證。** 儘管 Jetson AGX Thor 的 `TI INA3221` / `TI INA238` 計算電源軌現已攜帶經 `Falsifier 6` 驗證的 `measured_j` 收據，但 MuJoCo `4.0.1` 提供的是剛體模擬在環（`SiL`）執行器動力學（物理機器人電機級上的 `measured_j` 尚未設定）；配備力-力矩感測器的物理機器人硬體在環（`HiL`）以及公告機構 `Annex III` / `IEC 61508` 認證仍是尚未完成的開放工程步驟。

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. 參考文獻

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
