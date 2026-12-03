---
title: "面向軟體開發與維護的計算機自動化流水線"
deck: "揭示為何以面向人類的詞元迴圈介面（“AI 程式設計”）來命名軟體自動化會犯下範疇謬誤：對比基於完全已知指令集架構（ISA）的開普勒式函式形式與第谷式語料觀測表，並將 64 元 Universal Coding Basis（UCB）、亞毫秒級 Lux 設計門檻、暗燈軟體工廠與殘餘計算基底利用率融為一體。"
lang: "zh-Hant"
source: "software-automation-pipelines"
complete: true
---

<div id="pipelines-for-computer-automation-of-software-development-and-maintenance" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。互動式橋接：[/automation-pipelines/](/automation-pipelines/)。配套研究：[Universal Coding Basis（`UCB v2.0.0 @ 26f9f2a`）](/papers/universal-coding-basis/) · [理想語言推導（`Study #35`，`candidate L*_φ`）](/papers/ideal-language-derivation/) · [《三體解決方案》](/papers/three-body-solution/) · [殘餘計算基底利用率（Residual Fabric Utilization）](/papers/residual-fabric-utilization/) · [公式化精通與程式碼加模擬夢境推演（`Study #33`）](/papers/formulaic-mastery-dreaming/) · [語言星圖（The Language Constellation）](/constellation/) · [引導式實驗 #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [復現套件 #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93`（`/threebody`）](https://scholar.askdavidc.ai/threebody)。資料與程式碼：[research.openie.dev/data/](/data/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

當代討論往往將自動化軟體工程稱為“AI 程式設計（AI coding）”，以一種面向人類的互動*介面*（自迴歸詞元生成迴圈）來命名整門學科，而非以真正的工程*目標*（實現軟體建立與多年期軟體維護的自動化）來命名。這一框架犯下了根本性的範疇謬誤。不同於人類自然語言以及生物大腦（一種內部指令架構尚未完全明確的未知基底），每一門程式語言最終都會下降（lower）到**完全已知、低熵且由人類工程設計的指令集架構（`ISA`：`x86`、`Arm`、`RISC-V` 及其可列舉的執行模式）**之上。表面語言只是由歷史偶然因素塑造成形的、通往同一間已知房間的不同門戶；在軟體系統的整個生命週期中，將第 `2` 次直至第 $n$ 次變更反覆送入統計詞元取樣器，讓其從語料共現統計中重新推導 `for` 迴圈與狀態轉移語義，無異於把第谷·布拉赫（Tycho Brahe）愈發稠密的星體觀測表誤當作約翰內斯·開普勒（Johannes Kepler）的橢圓函式方程。一旦規範的函式形式（`P = (S, E, \delta, D, \lambda)`）得以確立，新增的語料克隆只用於微調先驗引數，而已解決的工作則直接在硬體查詢能耗下限處執行，從而讓高階生成式搜尋（`FormJEPA` 與前沿提議者）在真正開放的非語言前沿上證明其焦耳開銷的價值：**如何利用物理計算基底**（排程、並行化、共享記憶體併發冒險、快取一致性、跨時鐘/時間域互動，以及全新的演算法/資料流架構，測繪於 [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。

透過綜合外部文獻實證測量與經過自檢的 Open Interface Engineering 參考實現（提交 `258cbb11` 處的 `openIE-dev/rce`、[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) 與 [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/)（`candidate L*_φ`）中**提交 `26f9f2a` 處的 `openIE-dev/universal-coding-basis` `UCB` / `N64 v2.0.0`（`24` 個 `#![no_std]` `#![forbid(unsafe_code)]` crate、`350` 門實測語法且 `0` 個 `SemanticGenerator` 殘差，以及 `24 / 24` 項開放標準閉環：`ucb-hourglass v1.0.0`、`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、`ucb-standards v1.3.0 @ c8c3f22`、`ucb-substrate v1.4.0 @ ab428fa`、`ucb-silicon v1.5.0 @ 1531882`、`ucb-quantum v1.6.0 @ 09e0b85`、`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` `BondWord(u32)` 與附帶 `/data/threebody-v2-0-conformance.json` 及 `/data/landauer-v3-40.jsonl` Fleming-Wallace `selected23` 的 `ucb-threebody v2.0.0 @ 26f9f2a`）**、**`cleanroom/spec v1`**、`Lux` `lux-gate`、**`JouleDB v0.40.0`（`@ 0ecbd2c`）**、**`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 個模型上下文協議（`MCP`）工具，[`/threebody`](https://scholar.askdavidc.ai/threebody)）**、**`MathGround v82.0.0`（`@ 741afa4`，人機介面（`HMI`）`10.6`，`512` 個 `MCP` 工具、`1,032` 個支柱、`356` 輪波次、`81` 道門檻、`570` 項六核心 `Lean 4.36.0` 證明）**、**`Wateringhole v0.91.0`（`@ 320bea83`，`221` 個工具 / `204` 個 `MCP` 工具 / `102` 個應用）**、**`Pattern-Lang` Wave 9（每位元組 `1.8377` 位元）**，以及 `openIE-dev/openie-research-experiments` 套件 `#1` 至 `#25` [51, 52]），我們記錄了主導自迴歸流水線中一種鮮明的飽和不對稱性：前沿詞元迴圈在有提示、由人類定位的缺陷基準測試上接近 `70%` 高段至 `90%` 高段的解決率，但在無提示的全程式碼庫隱藏缺陷掃描中僅能恢復約 `4.7%`，同時消耗相當於單輪對話 `1,000` 至 `1,200` 倍的詞元量，其中約 `85%` 的會話流量耗費在反覆重讀靜態程式碼庫上下文上。縱觀完整的八階段軟體生命週期，從 `64` 元最小基底核（**`UCB v2.0.0 @ 26f9f2a`**，`24` 個 crate：`512 / 512` 上下文隔離語義變異體擊殺、`0` 大語言模型（`LLM`）詞元下跨 `20` 個工作區的無提示軟體工程（`SWE`）全倉掃描（`SWE-sweep`）`100%` 自動修復、`6` 條零公理 `Lean 4.36.0` 最小描述長度（`MDL`）`17,920` 位最優性定理、`350` 門 `#![no_std]` 實測 Tree-sitter 語法且 `0` 個 `SemanticGenerator` 殘差、透過 `6 / 6` 個 `#![no_std]` 低階借用演算（`LLBC`）/`Form` $\to$ `Lean 4.36.0` 零公理提取核心實現 Cleanroom `182` 行 `failure-classes.csv` 中全部 `4` 類下腰部缺口閉環的 **`ucb-hourglass`**、`4,352` 位 `[u64; 68]` Kulisch 精確電氣與電子工程師協會（`IEEE`）`754` `binary64` 超累加器、在 `ARM64`（`64` 位 Arm）、`x86-64`、64 位精簡指令集計算機（`RISC`-V）整數/乘法（`RV64IM`）與 `Wasm32` 之外新增 WebGPU 著色語言（`WGSL`，`80 / 80` 組向量）的 `5` 目標下降編譯、`11`-`ISA` `{32b, 64b} ×` 最低有效位元組（`LSB`）與最高有效位元組（`MSB`）線格式對等一致 + `T6-FfiSliceCap`、`48` 斷點單級儲存（`SLS`）`0` 撕裂提交崩潰原子性 + `seL4` `128 µJ` 零寫入守恆、**`ucb-cospan v1.1.0`** 的國際單位制（`SI`）餘跨度契約 + `Vest` 線編解碼器 + WebAssembly 介面型別（`WIT`）線性控制代碼 + `JouleContract v0.8.0`、**`ucb-fabric v1.2.0`** 的 `R1`-`R5` 物理計算基底認證 + 亞 `16 ms` 編輯期語言伺服器協議（`LSP`）+ `R-PRICE-1` 純軌分流器門檻、**`ucb-standards v1.3.0` + `ucb-substrate v1.4.0`** 的 `24 / 24` 項開放標準閉環 + `11` 表面 `JouleTable` 繫結、**`ucb-silicon v1.5.0`** 的 `fpos` `HardwareGraph` + 第 6 階段 `Liquid Silicon` `9 / 9` 零位元漂移目標 + 16 通道手錶儲存體（`VAULT16`）`64` 千位元組（`KB`）六輸入查詢表（`LUT6`）靜態隨機存取記憶體（`SRAM`）、**`ucb-quantum v1.6.0`** 的量子故障距離證明校驗 + 後佈局 `46,918` 電晶體模擬波形簽核 + `64` 位針尖木馬反駁（`x == 734_921_107`）+ `300` 開爾文 Landauer 倍數效能（$E / (b \cdot k_B T \ln 2)$）及 `8` 層鍵合律（`strata_mask(composed) == strata_mask(a) | strata_mask(b)`）、**`ucb-dreaming v1.7.0 @ d1e96a2` + `v1.8.0 @ 37af56b` + `ucb-arrive v1.9.0 @ ee516a5`**（`256 B` 緊湊打包 `BondWord(u32)` 埠-效應介面字、`144 / 144` 成鍵變異體擊殺、`270 / 270` 語言星圖到達閉環、`144 / 144` 份 `Landed(m, L)` 往返收據、`4` 個零公理 Lean `4.36.0` 成鍵/到達模組）+ **`ucb-threebody v2.0.0 @ 26f9f2a`**（與表 4 `21` 門 `selected21` 並列的 Fleming-Wallace 幾何平均 Landauer `v3` `selected23`、Felleisen 宏可表達性核心、跨越 `265/34/232` 週期棧的三體解決方案（`TBS`）-`F1..F6`、`apm:128` $d=6$ 置換碼、`Pelagos` 三路 McNemar 及整數 `picture-dct/2` 驗證）、`400 / 400` 個 `cleanroom/spec v1` `canon_json` 浮點向量，以及 `16 / 16` 個遺留通用商業導向語言（`COBOL`）/`Fortran`/`C89`/過程語言結構化查詢語言（`PL-SQL`）重放提升器）和 `~309 µs/螢幕` 的零模型 `Lux` 使用者介面（`UI`）設計門檻（`94.3%` 確定性自動修復），到 **`JouleDB v0.40.0`（`@ 0ecbd2c`，`67` 種格式通用二進位內容定址儲存（`CAS`）、`FastLanes-1024`、簡潔範圍過濾器（`SURF` / `SuRF`）、`RoaringBitmap32`（提速 `20.62×`）、`3` 表變更資料捕獲（`CDC`）資料庫流處理器（`DBSP`）連線同步、`DenseBranch` 在事務處理效能委員會（`TPC`）-H 比例因子 `1.0` 下僅 `298.9 ms`（幾何均值 `1.50×`，`8` 項直接勝出）且在比例因子 `10.0` 下達幾何均值 `1.34×`（`DenseBranch` `1.52 s`，斬獲 `Q18: 0.91×` 勝出）、`20.9k` 每秒事務數（`TPS`）下 `8 / 8` PostgreSQL 18（`PG18`）聯機事務處理（`OLTP`）全勝，以及 `132` 個 `MCP` 工具）**與 **`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 個 `MCP` 工具，[`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric) 與 [`cospan`](https://scholar.askdavidc.ai/cospan) 觀測臺、`13` 套軟體開發工具包、`398 / 398` 項 Chrome DevTools Protocol（`CDP`）校驗）**，同一條不變數同時支配著語義可靠性與總擁有成本：*我們不是在建造一張更大的第谷觀測表，而是在將已驗證的狀態轉移結晶為規範形式與納焦耳級查詢，並將生成式搜尋嚴格限定在真正的殘餘空白處*。

**通俗闡釋**

1. **開普勒橢圓對比第谷星表：** 用更多引數和更多 GitHub 檔案不斷放大程式碼生成神經網路，就像第谷·布拉赫在沒有軌道方程的情況下記錄越來越密集的行星點位表。由於每一門程式語言最終都執行在 **`100%` 已知、由人類設計的計算機晶片（`x86`、`Arm`、`RISC-V`）** 上，在第 `#2` 次直至第 `#1,000` 次修改時仍用統計猜詞去重新猜測迴圈或賬本檢查的含義，屬於典型的範疇謬誤：把整門學科按聊天介面（“AI 程式設計”）而非工程目標來命名。
2. 當前的詞元迴圈助手在人類缺陷報告已經指明故障檔案時表現出色，但在無提示情況下會漏掉超過九成的程式碼庫隱藏缺陷（召回率約 `~4.7%`），讓 `99.5%` 的注入邏輯錯誤溜過共享上下文測試，在 `36%` 的生成介面上破壞團隊 `UI` 設計系統，並且在佔據軟體總成本 `60%-80%+` 的維護階段每次編輯都從零開始。
3. 將 `12,117` 門編目語言（[`/constellation/`](/constellation/) 與[`研究 #35` `candidate L*_φ`](/papers/ideal-language-derivation/) 中 `855 / 855` 活躍 Linguist 閉環、`350` 門實測語法）與 `64` 元 **Universal Coding Basis（`@ 26f9f2a` 處的 `UCB / N64 v2.0.0`，`24` 個 `#![no_std]` crate、`24 / 24` 項開放標準、`BondWord(u32)` 埠-效應成鍵，以及 `ucb-threebody` `300` 開爾文 Landauer `v3` `selected23`）**、`~309 µs/螢幕` 的 **Lux** 確定性設計門檻（`94.3%` 自動修復）、**`cleanroom/spec v1`** 硬體分流器收據（`400 / 400` 個規範浮點向量）、**`Scholar v93`（`v0.67.0 @ 3ac6b9b`，`78` 個 `MCP` 工具，[`/threebody`](https://scholar.askdavidc.ai/threebody)）+ `JouleDB v0.40.0`**（`@ 0ecbd2c`，`67` 格式 `CAS`、`FastLanes-1024`、`SuRF`、`RoaringBitmap32` 提速 `20.62×`、`TPC`-H 比例因子 `1.0` `298.9 ms` 及比例因子 `10.0` `1.34×`、`8 / 8` `PG18` `OLTP` 全勝、`132` 個 `MCP` 工具）形態搜尋、**`MathGround v82.0.0`**（`@ 741afa4`，`HMI` `10.6`，`512` 個 `MCP` 工具、`1,032` 個支柱、`356` 輪波次、`81` 道門檻、`570` 項六核心 `Lean 4.36.0` 證明）+ **`Wateringhole v0.91.0`**（`@ 320bea83`，`221` 個工具 / `204` 個 `MCP` 工具 / `102` 個應用）+ **`Pattern-Lang` Wave 9**（每位元組 `1.8377` 位元）以及 Reality Code Engine（`RCE`）`6` 檔位級聯結合起來，可將第 `2..n` 次修改轉化為 `9.17 nJ` 的查詢，從而把學習型世界模型（`FormJEPA`）與公式化程式碼加模擬夢境推演（[`Study #33`](/papers/formulaic-mastery-dreaming/)、[`Lab #19`](/tutorials/?lab=lab-19-formulaic-dreaming-lut)、[`Lab #22`](/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding)、[`Lab #23`](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)、[`Kit #25`](/replication/#ucb-v2-0-threebody-arrive-lstar) 及 Cleanroom [`/physical/`](https://cleanroom.openie.dev/physical/) 已驗證機器人心智 + [`flowRS`](https://cleanroom.openie.dev/flowrs/) 硬體門檻）留給真正開放的硬體排程、併發與物理控制前沿（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與證據標籤

<ul id="terms">
<li>AI, LLM, SFT, RL：人工智慧、大語言模型、監督微調與強化學習</li>
<li>GRPO, DAPO, GSPO：群組相對策略最佳化（Group Relative Policy Optimization）、解耦裁剪與動態取樣策略最佳化（Decoupled Clip and Dynamic Sampling Policy Optimization）與群組序列策略最佳化（Group Sequence Policy Optimization），均為面向多步程式碼與推理軌跡的結果驅動後訓練演算法</li>
<li>JEPA, VICReg, EMA, MPC, FedAvg：聯合嵌入預測架構（Joint-Embedding Predictive Architecture）、方差-不變性-協方差正則化、指數移動平均目標編碼、模型預測控制與聯邦平均（Federated Averaging）</li>
<li>SMT, SAT, CEGIS, SyGuS, DRAT：可滿足性模理論、布林可滿足性、反例引導歸納綜合、語法引導綜合，以及刪除歸結非對稱重言式（Delete Resolution Asymmetric Tautology）子句證明證書</li>
<li>AST, LST, CFG, IR, SSA, HLDS：抽象語法樹、無損語義語法樹、上下文無關文法（或在註明處指控制流圖）、中間表示、靜態單賦值，以及高階資料結構（Mercury 編譯器中間表示）</li>
<li>RCE, EARS, VSA, PPD, RAG：Reality Code Engine、需求語法簡易方法（Easy Approach to Requirements Syntax）、向量符號架構、按區分計價收據協議（`scholar-jouledb-ppd/1`）與檢索增強生成</li>
<li>LSP, DAP, IDE, CLI, API, JSON, XML, UTF, CRUD, CoW：Language Server Protocol、除錯介面卡協議（Debug Adapter Protocol）、整合開發環境、命令列介面、應用程式程式設計介面、JavaScript 物件表示法、可擴充套件標記語言、Unicode 轉換格式（`UTF-8`）、增刪改查有狀態操作與寫時複製（copy-on-write）</li>
<li>WASI, LLVM, MLIR, CIRCT, RTL, LUT, FPGA, SRAM, DRAM, HBM, NVMe, EDA：WebAssembly 系統介面、底層虛擬機器編譯器基礎設施（LLVM）、多級中間表示、電路中間表示編譯器與工具、暫存器傳輸級、查詢表（`LUT6`）、現場可程式設計門陣列、靜態隨機存取記憶體、動態隨機存取記憶體、高頻寬記憶體、非易失性記憶體主機控制器介面規範與電子設計自動化</li>
<li>ISA, ARM64, RV64IM, ELF64, SIMD, GPU, CPU, NPU, MCU：指令集架構、64 位 Arm 架構、64 位 RISC-V 整數/乘法配置集、64 位可執行與可連結格式、單指令多資料、圖形處理器、中央處理器、神經網路處理器與微控制器單元</li>
<li>RAPL, TI, DC, VDD, MSS, SYS, VIN, PASS：執行平均功率限制片上能量計數器、Texas Instruments（`INA3221`、`INA238` 與 `INA260` 電流分流監測器）、直流電、供電軌（`VDD_GPU`、`VDD_CPU_SOC_MSS`、`VIN_SYS_5V0`、`VIN`），以及漂移門檻透過狀態</li>
<li>IETF, RFC, COSE, OTLP, SHA, BLAKE, JCR, ML-DSA：網際網路工程任務組、請求評議文件（`RFC 9052`）、CBOR 物件簽名與加密（`COSE_Sign1`）、OpenTelemetry 協議、安全雜湊演算法（`SHA-256`）、`BLAKE3` 密碼學雜湊、焦耳密碼學收據（`JCR-1 v1.2`），以及基於模格的數字簽名標準（`FIPS 204 ML-DSA-44`）</li>
<li>ISO, IEC, GAO, CISQ, O&amp;M, SPC, TCO, IP：國際標準化組織、國際電工委員會（`ISO/IEC 14764`）、美國政府問責署、資訊與軟體質量聯盟、執行與維護（運維）、統計過程控制、總擁有成本與智慧財產權</li>
<li>IEA, TWh, MW, kW, Wh, FAIR, METR, RCT, SWE, ARC, AGI, LTCB, BM25, FP32, INT8, Q16, Q32, PD, VM, LoC, PR, CI, CD, OS：國際能源署、太瓦時、兆瓦、千瓦、瓦時、基礎 AI 研究團隊（FAIR）、模型評估與威脅研究機構（METR）、隨機對照試驗、軟體工程基準（`SWE-bench`、`SWE-sweep`）、抽象與推理語料庫（`ARC-AGI-3`）、通用人工智慧、大型文字壓縮基準、Best Matching 25 詞法檢索、32 位浮點數、8 位整數、定點格式（`Q16.16`、`Q32.32`）、保護域、虛擬機器、程式碼行數、拉取請求、持續整合、持續交付與作業系統</li>
<li>UCB, UCB1, N64, BOND, TBS, SURF, HMI, PEC, ZNE, DICE, TMR, EM, IOMMU, OTOC, IDCT, DCT, JPEG, BP, CAUGHT, PARI, GP, FORM, MDL, WIT, WCET, SDF, CDC, SI, AP2, SD, JWT, SPRT, TSN, QoS, DMA, BUF, GAP, EXTRACT, GPUREAL, FFI, PARTITION, LLBC, MIR, CBMC, WGSL, GRP, LSB, MSB, WAIOS, SLS, ZC1, RW, OFPN, VOPR, RLS, SQL, PG18, PL, CAS, LOTUS, DBSP, JOIN, SYNC, TPC, SF, OLTP, TPS, CDP, MCP, SDK, UI, W3C, DTCG, WCAG, EAA, EU, A2UI, OASIS, SARIF, SCIP, SOC2, COBOL, FORTRAN, ANSI, JCL, KB, LUT6, VAULT16, CBOR, JCP, UEFI, MMIO, SKY130A, LRAT, RUP, RAT, DEM, CNF, QIR, PPM, MOSFET, BSIM4, SPICE, SPEF, GDSII, KLU, BFT, HVX, QCM6490, QF, BV, PRNG, CUBA, LIF, SYNS65302, MIH, HTTP, PLZ22, CAD, CBF, FDM, SAP-F1：Universal Coding Basis（`@ 26f9f2a` 處的 `UCB / N64 v2.0.0`，`24` 個 `#![no_std]` crate、`350` 門實測語法及 `24 / 24` 項開放標準：`ucb-hourglass v1.0.0`、`ucb-cospan v1.1.0 @ a443296`、`ucb-fabric v1.2.0 @ 478b769`、`ucb-standards v1.3.0 @ c8c3f22`、`ucb-substrate v1.4.0 @ ab428fa`、`ucb-silicon v1.5.0 @ 1531882`、`ucb-quantum v1.6.0 @ 09e0b85`、`ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` 與 `ucb-threebody v2.0.0 @ 26f9f2a`）、其 `128 B` 二進位法定人數信封、`64` 元最小基底核、`BondWord(u32)` 組合式介面證偽器家族（`BOND-F1..F5`）、三體解決方案證偽器家族（`TBS-F1..F6`）、簡潔範圍過濾器（`SuRF`）、人機介面（`HMI 10.6`）、機率誤差抵消（`PEC`）、零噪聲外推（`ZNE`）、雙互鎖儲存單元（`12T DICE`）、三模冗餘（`TMR`）、電遷移（`10-Yr EM`）、輸入輸出記憶體管理單元（`IOMMU`）、亂序關聯子（`OTOC`）、離散餘弦逆變換（`IDCT`）、離散餘弦變換（`DCT`）、聯合影象專家組（`JPEG`）、置信傳播（`Relay-BP`）、已捕獲證偽狀態（`CAUGHT`）、PARI/GP 數論代數系統、符號演算系統 `FORM`、最小描述長度（`17,920` 位 `OpenIE.BasisOptimality`）、WebAssembly 介面型別（`own<R>`/`borrow<R>`）、最壞情況執行時間、Lee-Messerschmitt 同步資料流、跨時鐘域轉換與變更資料捕獲、國際單位制、智慧體支付協議（`AP2`）與選擇性披露 JSON Web Token（`SD-JWT`）、Wald 序貫機率比檢驗、時間敏感網路（`QoS` 門控視窗）、直接記憶體訪問緩衝區（`DMA-BUF`）、Cleanroom 下腰部缺口類別（`EXTRACT`、`GPUREAL`、`FFI`、`PARTITION`）、低階借用演算、Rust 中級中間表示、C 有界模型檢驗器（`Kani`）、WebGPU 著色語言（`W-GRP-1..3`）、最低/最高有效位元組端序、單級儲存（`WAIOS-SLS-ZC1`）、讀寫許可權、每節點單一形式 Prolly-Merkle 版本控制系統、檢視戳操作複製（Viewstamped Operation Replication）叢集模擬器、行級安全、結構化查詢語言、PostgreSQL 18（`PG18`）與過程語言（`PL/SQL`）、通用二進位內容定址儲存（`67` 格式 `JouleDB v0.40.0`）、語義關係級聯運算元（`LOTUS SEM_CASCADE`）、資料庫流處理器增量連線同步（`DBSP_JOIN_SYNC`）、事務處理效能委員會（`TPC-H` 比例因子 `SF = 1.0` 與 `SF = 10.0`）、聯機事務處理（`20.9k TPS`）、Chrome DevTools 協議（`398 / 398` `CDP`）、模型上下文協議、軟體開發工具包、使用者介面、全球資訊網聯盟、設計詞元社群組、Web 內容無障礙指南（`WCAG 2.2`）、歐洲無障礙法案與歐盟機械法規（`EU 2023/1230`）、Google Agent-to-UI（`A2UI 1.0`）、結構化資訊標準促進組織、靜態分析結果交換格式（`SARIF 2.1.0`）、Sourcegraph 程式碼智慧協議、系統與組織控制 2 型認證、通用商業導向語言、公式翻譯語言、美國國家標準學會（`ANSI C89`）、作業控制語言、千位元組、六輸入查詢表（`VAULT16` `64 KB` 手錶 `SRAM`）、簡明二進位物件表示、焦耳上下文協議、統一可擴充套件韌體介面、記憶體對映輸入/輸出、SkyWater `130 nm` 代工 PDK（`SKY130A`）、線性消解非對稱重言式（`LRAT`）、反向單位傳播（`RUP`）、消解非對稱重言式（`RAT`）、探測器誤差模型（`DEM`）、合取正規化（`CNF`）、量子中間表示（`QIR`）、泡利乘積測量（`PPM`）、金氧半導體場效應電晶體（`BSIM4` `SPICE` 瞬態模型）、標準寄生引數交換格式（`OpenRCX SPEF`）、Graphic Data System II 光掩模（`GDSII`）、Clark Kent LU 稀疏求解器（`KLU`）、拜占庭容錯（`BFT`）、Qualcomm `QCM6490` Hexagon 向量擴充套件（`HVX`）、無量詞定長位向量邏輯（`QF_BV`）、偽隨機數發生器（`PRNG`）、基於電流的漏電積分發放（`SynSense Xylo SYNS65302` 上的 `CUBA-LIF`）、多索引雜湊（`MIH`）、超文字傳輸協議（`HTTP`）、Pattern-Lang Wave 9 無損編解碼器（`PLZ22` `1.8377 bpb`）、計算機輔助設計（`openIE CAD`）、控制屏障函式、公式化夢境推演精通（`Study #33`），以及軟體自動化流水線證偽器字首（`SAP-F1` 至 `SAP-F11`）</li>
</ul>

本文中的每一個內外部定量數值均攜帶來源認識論標籤，且凡陳述能量之處，均嚴格歸入四類彼此正交、絕不跨邊界相加的遙測等級之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

| 標籤 | 認識論範圍 |
|---|---|
| **推演預測（Projection）** | 建立在明確陳述的增長或採納假設之上的前瞻性預測或情景推演 |
| **廠商報告（Company-reported）** | 由廠商宣告、未經獨立外部審計的運營指標、基準測試得分、定價表或容量資料 |
| **監管備案（Filed）** | 公開監管檔案（如 Form 10-Q 或 Form 10-K）中經審計或法定的披露資料 |
| **文獻報告（Literature / Reported）** | 外部研究者在其自身基準測試平臺上報告的同行評審或預印本實證發現 |
| **實測（Measured）** | 來自可復現公開研究產物（OpenIE 程式碼倉庫收據標為 `Signed Provenance · Self-Checked`）的確定性計數、計時或能量讀數。能量數值嚴格區分 `measured_j`（在滿足 `Falsifier 6 <= 5.0%` 空閒漂移約束下的外部物理直流軌分流器，如 NVIDIA Jetson AGX Thor 上的 `TI INA3221` 或 AMD Kria KV260 上的 `TI INA260`）、`reported_j`（片上/作業系統硬體能量計數器，如 Linux `powercap` `RAPL` 或 Apple Silicon `IOReport`）、`est_j`（解析單位成本常數，如 `~1 µJ` 查詢對比 `~5,000,000 µJ` 冷提議）以及 `unmetered`（標記為 `board_metered: false` 的計數或形式化證明） |

---

<div id="1-goal-reframing--automation-first-intelligence-as-means" class="anchor-alias" aria-hidden="true"></div>

## 1. 目標重構：自動化優先，智慧作為手段

軟體開發與軟體維護本質上是結構化產物上的狀態轉移問題。在步驟 $t$，程式碼倉庫 $R_t$ 面臨一項工程義務 $\Sigma_t$：實現新規範、修復迴歸缺陷、跨依賴項遷移介面，或者在執行時故障發生之前揭示潛伏的不變數違例。一條自動化流水線將 $(R_t, \Sigma_t)$ 對映為受准入謂詞 $C(R_{t+1}, \Sigma_t) \in \{0, 1\}$ 門控的候選狀態轉移 $R_{t+1}$，期間消耗能量 $J_t$，並承擔逃逸缺陷風險 $\epsilon_{\text{esc}} = \Pr[\text{semantic fault}(R_{t+1}) \mid C(R_{t+1}, \Sigma_t) = 1]$。

當產業界與學術界基準測試將這門學科框定為“AI 程式設計”時，它們把*工程目標*（對 $(R_t, \Sigma_t) \mapsto R_{t+1}$ 實現可靠、低能耗的自動化）坍縮成了某一種特定的*實現機制*（從自迴歸條件分佈 $p_\theta(w_k \mid w_{<k}, R_t, \Sigma_t)$ 中取樣表面語言詞元 $w_1, \dots, w_T$）。在這一框架之下：

1. **一切非生成式機制看起來都像是圍繞模型打的補丁。** 型別系統、`SMT` 求解器、語法掩碼、`e-graph` 重寫以及內容定址技能快取，被當作清理詞元幻覺的臨時腳手架，而不是一等計算引擎。
2. **重複性工作反覆支付首次探索成本。** 儘管針對公開軟體語料庫的實證研究表明，GitHub 上約 `70%` 的檔案是既有檔案的克隆或近似克隆（`Literature / Reported`，Lopes 等人 [1]），無狀態詞元迴圈在處理第 $10,000$ 個任務時，依然像處理第 $1$ 個任務那樣從原始文字重新推導語法、變數繫結與控制流。
3. **語法熵偽裝成推理難度。** 同一個演算法用 Rust、Python、C++、COBOL 或 Verilog 表達時，迫使表面詞元生成器去掌握數以百計不攜帶任何額外狀態轉移資訊的標點、關鍵字與庫約定。

將目標重構為**軟體開發與軟體維護的計算機自動化**，能夠恢復架構上的對稱性。計算機智慧由此成為跨越六類候選基底的模組化設計變數：

- **自迴歸表面詞元模型**（採用 `SFT` 與基於結果的 `RL` 訓練的稠密及混合專家 Transformer），
- **規範隱空間世界模型**（在 $\alpha$ 不變 De Bruijn 程式結構上執行的非生成式 `JEPA` 預測器，如 `FormJEPA` [18]），
- **演繹與約束綜合器**（`SyGuS`、`CEGIS`、`SMT`/`Z3` 以及等式飽和 `e-graph` [9, 10, 11]），
- **有界神經符號混合系統**（語法掩碼提議者、求解器剪枝搜尋、語義 `LST` 重構配方 [15, 16, 17]），
- **帶多語言表面投影的確定性狀態機 `Form`（形式）**（`RCE` $P = (S, E, \delta, D, \lambda)$、`/constellation/`、[`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/)，以及 `@ 26f9f2a` 處橫跨 `24` 個 `#![no_std]` crate、`350` 門實測語法、`ucb-threebody` `selected23` 與 `24 / 24` 項開放標準的 `64` 元 `Universal Coding Basis` `UCB / N64 v2.0.0` [19, 20, 51]），以及
- **向下編譯的查詢級聯與公式化程式碼加模擬夢境推演**（`Mixture of Limits` / `lut-adapt`、`Pattern-Lang` Wave 9 `PLZ22` `1.8377 bpb`、`MathGround v82.0.0` `@ 741afa4` `HMI 10.6` `512` 個 `MCP` 工具 / `1,032` 個支柱 / `356` 輪波次 / `81` 道門檻 / `570` 項六核心 `Lean` 證明、`Wateringhole v0.91.0` `@ 320bea83` `221` 個工具 / `204` 個 `MCP` / `102` 個應用、9 級 `Avalanche`，以及橫跨 Cleanroom [`/physical/`](https://cleanroom.openie.dev/physical/) 已驗證機器人心智 + [`flowRS`](https://cleanroom.openie.dev/flowrs/) 硬體門檻的 `Study #33` `LLM < World Model < Formula < Compute < Searchable World < LUT` [21, 22, 52]）。

<div id="11-the-kepler-vs-tycho-approach-difference-the-known-destination-category-error-and-where-generative-capacity-earns-its-cost" class="anchor-alias" aria-hidden="true"></div>

### 1.1 開普勒與第谷的方法論差異、“已知終點”範疇謬誤，以及生成式能力在何處值得其能量代價

三項基礎性澄清將本研究計劃與“更好的提示詞 / 更大的程式設計模型”工程路線區分開來：

1. **方法論差異（開普勒的函式橢圓對比第谷的觀測表）。** 我們不是在建造一張更稠密的第谷·布拉赫觀測表，而是在尋找函式橢圓。向 `LLM` 增加引數量、上下文長度或合成軌跡，只會造出一張更稠密的第谷表：在訓練語料凸包內部實現更高精度的插值，但在稀疏區域依然會觸發自信的幻覺，因為權重*本身就是*分佈。相比之下，將 `350` 門（經 `ucb-fabric`、`ucb-quantum`、`ucb-dreaming`、`ucb-arrive` 與 `ucb-threebody` 由 `270 -> 286 -> 302 -> 318 -> 334 -> 350`）實測 Tree-sitter 語法（`855 / 855` 活躍 Linguist 雙向閉環，`270 / 270` 語言星圖到達閉環）提升（lift）穿過 `census v1` 的 `131` 個表層語法名稱（[`/constellation/`](/constellation/) 中間對映表，與 [`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/) 明確區分）直抵 `64` 個正交計算生成元（`UCB / N64 v2.0.0 @ 26f9f2a`，已在 `10` 條 `Lean 4.36.0` 零公理定理 + `4` 個 `UCB` `Lean 4` 模組中證明為 `17,920` 位 `MDL` 極小，[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)），追求的是規範的函式關係：**一旦經過驗證的函式 `Form` 覆蓋了某類工程義務，新增的語料克隆便幾乎不再提供增量價值（僅用於微調成本先驗），且永遠無需重新學習**。
2. **“AI 程式設計”的範疇謬誤（已知的工程 `ISA` 對比未知的生物大腦）。** 將這門學科命名為“AI 程式設計”，是把面向人類的互動方式（自迴歸詞元迴圈）誤當成了被自動化的物件本身。人類自然語言對接的是人類大腦，那是一種內部指令架構尚未被完全形式化的未知生物基底。程式語言則截然相反：**每一門程式語言的終點都是一臺 `100%` 已知、低熵、由人類工程設計的指令集機器（`x86`、`ARM64`、`RISC-V`、`Wasm32` 及其可列舉的架構模式）**，它只能執行規範明確定義的指令。多達 `12,117` 門的表面語言之所以存在，源於偶然的歷史、組織與人機工程學因素（1950 年代沒有 `C#` 是出於歷史原因，而不是因為雙穩態矽電晶體需要如此）：它們只是通往同一間已知房間的不同門戶。既然終點 `ISA` 可列舉且路徑焦耳數可測量，在軟體第 `2` 次至第 $n$ 次變更時每次編輯都讓模型從詞元共現中統計式地重新推導 `for` 迴圈與整數語義，就是典型的範疇謬誤。
3. **什麼仍然真正開放：殘餘計算基底利用率（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。** 認為“表面語言向已知 `ISA` 的下降編譯”在原理上已經閉合，絕*不是*聲稱整個軟體工程已被完全解決；恰恰相反，它精準分離出了更高檔位（`G3` `FormJEPA`、`G4` 本地搜尋與 `G5` 前沿/人類升級）真正值得其能量開銷的非語言前沿：**物理計算基底究竟如何被使用**。跨異構核心排程、並行分塊分解、共享記憶體競態條件、快取一致性流量、跨時鐘/頻率/時間域互動，以及尚未被列舉的新型演算法或資料流架構，橫跨了無法靠暴力窮舉覆蓋的組合空間。在我們的級聯中，學習模型從不猜測表面標點符號；它們提議*已知*原語的新穎排程與組合，由確定性重放及競態/不變數門檻裁決准入（`0` 逃逸誤准入），且每一項通過驗證的排程都會永久結晶進 `G0`（[`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/)）。

每一條流水線均在相同的四個物理與形式化維度上接受評估：(i) 語義可靠性（$\epsilon_{\text{esc}}$），(ii) 跨整個程式碼庫的無提示缺陷發現能力，(iii) 需要人類工程師提供的殘餘規範熵，以及 (iv) 在長任務跨度上每次獲准狀態轉移所消耗的能量 $J$（`measured_j`、`reported_j` 或明確標註的 `est_j`）。

![對比四類軟體自動化流水線架構在輸入上下文、隨機表面積、驗證門檻及重複任務焦耳縮放上的示意圖：自迴歸詞元迴圈、純符號綜合、有界神經符號混合，以及確定性形式加語言星圖 6 檔位級聯。](/figures/software-automation-pipelines/pipeline-taxonomy.svg)

*圖 1. 四類軟體自動化流水線的架構對比。能夠在長期維護中存續擴充套件的流水線，都會在確定性准入門檻與規範查詢複用之後極力壓縮無約束隨機生成的執行時表面積。另提供 [PNG 副本](/figures/software-automation-pipelines/pipeline-taxonomy.png)。*

---

<div id="2-operational-anatomy-and-saturation-asymmetry-of-the-dominant-autoregressive-pipeline" class="anchor-alias" aria-hidden="true"></div>

## 2. 主導自迴歸流水線的執行解剖與飽和不對稱性

<div id="21-four-operational-layers-of-autoregressive-code-automation" class="anchor-alias" aria-hidden="true"></div>

### 2.1 自迴歸程式碼自動化的四個執行層

當前主流的“AI 程式設計”技術棧作為一套四層工業流水線執行，其訓練與推理階段始終與浮點資料中心吞吐量緊密耦合：

| 執行層 | 2025-2026 年主導機制 | 經驗縮放或成本訊號 | 認識論標籤與來源 |
|---|---|---|---|
| **1. 資料集** | 公開原始碼倉庫（約 `70%` 檔案級克隆重複）、教師到學生合成軌跡，以及容器化單元測試執行沙箱 | GitHub 每年合併 `518.7M` 個拉取請求；由容器退出碼過濾的合成獎勵軌跡 | `Literature / Reported` [1]；`Company-reported` [23] |
| **2. 訓練序列** | 自迴歸預訓練 $\to$ 指令/差異補丁 `SFT` $\to$ 針對測試框架的基於結果與多輪智慧體 `RL`（`GRPO`、`DAPO`、`GSPO`） | 後訓練將算力重心從靜態下一詞元交叉熵轉移到百萬次軌跡取樣（rollout）的沙箱容器執行 | `Literature / Reported` [24, 25] |
| **3. 受功率約束的算力** | 受散熱與電網併網約束的超大規模 GPU/加速器叢集 | 前沿訓練算力需求每年增長約 `4-5×`，最大單次訓練支出每年增長約 `2.4×`；全球資料中心用電量從 `~415 TWh`（2024 年）$\to$ `~945-950 TWh`（2030 年） | `Literature / Reported` [2]；`Projection`（IEA [3, 4]） |
| **4. 執行時詞元迴圈** | 執行迭代式“讀取-提議-測試-重試”迴圈的 IDE 外掛、CLI 外殼與後臺雲智慧體 | 智慧體程式設計消耗單輪對話約 `~1,000-1,200×` 的詞元量（不同執行間波動高達 `30×`）；會話中約 `~85%` 的詞元耗費在重讀輸入上下文上；簡單文字提示中位能耗為 `0.24 Wh`（`864 J`），而智慧體推理消耗高出數百至數千倍 | `Measured`（`8` 個模型，SWE-bench Verified，Bai 等人 [5]）；運營商 `Measured` / `Projection` [4, 26] |

第 4 層直接衍生出兩項結構性瓶頸：

1. **二次方至線性的上下文重讀膨脹。** 由於自迴歸迴圈跨會話不保有任何持久化的規範程式狀態，每一次工具呼叫（`grep`、檔案讀取、測試回溯棧、重試差異補丁）都會把原始 UTF-8 文字重新追加進提示詞視窗。Bai、Huang 與 Wang [5]（在 `SWE-bench Verified` 上跨八個前沿及開放權重模型的 `Measured` 結果）表明，智慧體程式設計消耗的詞元數約為程式碼對話的 `1,000` 至 `1,200` 倍，約 `~85%` 的會話成本耗費在反覆預填充（prefill）輸入上下文而非發出補丁詞元上，而且燃燒更多詞元並不會單調提升補丁準確率。
2. **與算力繫結的執行時運營成本。** 2025 年年中至 2026 年年中之間的公開監管備案與廠商定價轉型，無需援引投機性市場預測便已記錄了無狀態推理迴圈的運營後果：獨立編輯器外殼從固定席位訂閱制改價為透傳式 API 詞元計費（`Company-reported` [6, 7]），超大規模雲運營商在報告每月超過 `>3.2 quadrillion`（$3.2 \times 10^{15}$）詞元吞吐量的同時披露了數十億美元的季度權益法算力虧損（`Filed` 與 `Company-reported` [8, 27]），而獨立的智慧體程式設計執行框架則接連併入擁有自有算力的模型實驗室或雲運營商，以獲取受補貼的推理容量。只要第 $N$ 個任務依然燃燒與第 $1$ 個任務相同的預填充與解碼焦耳數，執行時軟體維護就會永遠受制於加速器的瓦時消耗。

<div id="22-prompted-saturation-vs-unprompted-repository-discovery-asymmetry" class="anchor-alias" aria-hidden="true"></div>

### 2.2 有提示飽和與無提示程式碼庫發現之間的不對稱性

僅在已局部化、由人類提供提示的缺陷基準測試上評估自迴歸流水線，會掩蓋*有提示修復*與*無提示維護髮現*之間一道嚴峻的能力斷崖：

| 基準測試範疇 | 提供給系統的定位資訊 | 2026 年代表性恢復率 | 結構性瓶頸 | 標籤與來源 |
|---|---|---|---|---|
| **有提示單問題修復**（`SWE-bench Verified` / 精選子集） | 由人類撰寫的缺陷報告，點明故障症狀、呼叫棧回溯或目標模組 | 頂尖多輪執行框架處於 `70%` 高段至 `90%` 高段區間 | 窄條件搜尋 $H(\Delta R \mid \text{issue})$；當 `Spec` 與 `Impl` 共享上下文時極易對弱測試過擬合 | `Company-reported` 與 `Literature / Reported` [5, 28] |
| **共享上下文自證補丁**（`Kit #8` Arm A 樸素規範門檻） | 同一 LLM 上下文同時編寫或挑選測試斷言與候選補丁 | `199 / 200`（`99.50%`）個 AST 語義變異體被錯誤准入（變異體擊殺率僅 `0.50%`） | 古德哈特規範博弈（Goodhart, 1975 [29]）：空洞或重言式檢查放行了損壞的候選程式碼 | `Measured`（`Signed Provenance · Self-Checked`，`@ d036b64`） |
| **無提示全程式碼庫缺陷發現**（Meta FAIR `SWE-sweep` 級全倉審計） | 零問題提示；系統必須獨立審計整個多檔案程式碼庫並找出真實隱藏缺陷，且不能引發誤報洪泛 | 個位數 `~4.7%` 隱藏缺陷恢復率 | 上下文視窗碎片化、二次方級跨檔案互動空間，以及缺乏規範的跨模組不變數 | `Literature / Reported` [30] |
| **資深維護者在熟悉倉庫上的隨機對照試驗**（METR 開源開發者試驗） | 成熟程式碼倉庫上的真實維護任務（`n = 246` 項任務，`16` 名開發者） | 使用 AI 助手後任務完成速度變慢 `19%`（`2026` 年後續佇列被作者標記為受混雜因素影響/不可靠訊號） | 人工審查、提示詞引導與微妙缺陷清理耗時超過了原始草稿生成速度收益 | `Literature / Reported`（Becker 等人 [31, 32]） |

從形式化角度看，一份人類問題提示相當於提供了外部預言機線索，將搜尋空間從 $O(|R|^2)$ 級別的跨模組互動坍縮到了僅包含少數幾個檔案的鄰域 $B_\varepsilon(r_0) \subset R$。而當尚無人類察覺或定位該缺陷時（這恰恰是主導生產環境軟體維護、安全審計與依賴演進的真實常態），在滑動文字視窗上進行無狀態詞元取樣便會同時遭遇召回率崩塌（`~4.7%`）與誤報膨脹。

![雙面板資料圖。左面板：基準飽和不對稱性，展示有提示局部化 SWE-bench 修復處於 75% 至 95% 區間，對比無提示全程式碼庫 SWE-sweep 缺陷發現僅 4.7%，以及樸素共享上下文變異體存活率高達 99.5%。右面板：跨 1 至 50,000 次重複任務的雙對數累積能量軌跡，對比無狀態自迴歸詞元迴圈與經 G0 查詢攤薄的一次性重放門控綜合（基於 Jetson AGX Thor INA3221 measured_j 與 Linux RAPL reported_j）。](/figures/software-automation-pipelines/amortization-and-gap.svg)

*圖 2. 左圖：有提示問題解決與無提示全程式碼庫缺陷發現之間的不對稱性，以及共享上下文對比 `Spec ⊥ Impl` 的變異體逃逸率。右圖：跨任務跨度 $N$ 的累積動態能量縮放（`@ 258cbb11` 處 Jetson AGX Thor `TI INA3221` 上的 `measured_j` 與解析 `est_j` 參考曲線，繪製於互不相加的獨立座標軸上）。另提供 [PNG 副本](/figures/software-automation-pipelines/amortization-and-gap.png)。*

---

<div id="3-survey-of-alternative-automation-pipelines" class="anchor-alias" aria-hidden="true"></div>

## 3. 替代性自動化流水線綜述

在引入規範 `Form` 級聯之前，第 3 節先綜述程式語言、形式化方法與神經符號系統研究中發展起來的五條替代性軟體自動化技術譜系。

<div id="31-five-non-monolithic-pipeline-families" class="anchor-alias" aria-hidden="true"></div>

### 3.1 五大非單體流水線家族

1. **純演繹與歸納綜合（`SyGuS`、`CEGIS` 與等式飽和）。**
   經典程式綜合從形式化規範機械地推導出具體實現：演繹精化透過保持語義等價的規則變換規範；`CEGIS`（Solar-Lezama 等人 [10]）在候選生成器與有界 `SAT`/`SMT` 反例預言機（`Z3`，de Moura 與 Bjørner [33]）之間交替迭代；`SyGuS` 將候選程式限制在顯式語法之內 [9]；等式飽和（`egg`，Willsey 等人 [11]）則在 `e-graph` 內部緊湊表示指數級數量的代數重寫，隨後提取最小代價項。
   - *優勢*：`0%` 語法或型別幻覺；在可判定片段內具備精確可靠性。
   - *邊界*：缺乏學習得到的結構先驗時，一旦超過數十個 AST 節點便會發生組合爆炸，且需要人類在前期投入高昂精力編寫完整的形式化規範。

2. **主動式神經符號混合系統（將神經提議者降級置於符號結構之後）。**
   近期的混合架構將神經網路嚴格限制在符號宿主內部提議緊湊選項：
   - *求解器剪枝搜尋（`Gordian` 類架構）*將約束傳播與死分支剪枝委託給確定性求解器，而非依賴自迴歸思維鏈展開，在結構化綜合與推理工作負載上實現了 **`91%-96%` 的詞元削減**（`Literature / Reported` [15]）。
   - *自動機與模式約束解碼（`SchemaGuard` / `Outlines` / `llguidance`）*將上下文無關文法或 JSON/型別模式編譯為確定性有限狀態機或下推自動機詞元掩碼，在生成期間直接施加於對數機率（logits），將結構有效性提升至 **`100.0%`，而無約束 JSON 模式提示的結構/模式失敗率約為 `~23%`**（`Literature / Reported` [16]；本地復現的 `Kit #8` Arm D 同樣將浪費的語法/型別詞元從 `298,175` 降至 `0`，並將 Zen 5 `RAPL` `reported_j` 降低 `45.22×`）。
   - *構建期編譯型 AI（Build-phase Compiled AI）*嚴格在構建/編譯期離線呼叫神經綜合，生成確定性解析器、資料對映器或策略表，經一次性靜態驗證後，在執行時以零模型呼叫執行。
   - *確定性無損語義樹（`LST`）重構（`Moderne` / `OpenRewrite`）* [17] 將跨多倉庫程式碼庫表示為附帶型別屬性且保留格式的語法圖；確定性配方（recipes）在數百萬行程式碼上執行確定性的框架遷移與安全補丁，僅使用小型有界模型來挑選配方或填寫引數。

3. **海量生成加過濾（`AlphaCode` 譜系）。**
   `AlphaCode`（Li 等人 [12]）透過對每道賽題取樣 $10^4$ 至 $10^6$ 個候選程式、利用編譯與示例執行進行過濾並對行為等價類聚類，展示了競賽級程式設計綜合能力。由於在部署期取樣數百萬個全長詞元補全每解決一題都要耗費兆焦耳級能量，獨立的推理期過濾如今已大體被吸收進訓練期 `RL`（`GRPO`/`DAPO`）之中，由執行過濾器在離線階段為取樣軌跡打分。

4. **純符號執行與有界模型檢測（`KLEE`、`CBMC`）。**
   符號執行引擎（Cadar 等人 [13]）用符號位向量替換具體輸入，並沿著由 `SMT` 求解的可行分支條件分叉執行狀態。儘管它在有界迴圈內部的無提示局部崩潰與斷言發現上頗具成效，但純符號執行在面對重度堆分配或浮點程式碼庫時，仍會遭遇指數級路徑爆炸（關於分支深度 $b$ 呈 $O(2^b)$ 增長）、環境系統呼叫建模缺口以及求解器超時。

5. **以大語言模型充當形式化器（面向證明助手的自動形式化）。**
   自動形式化流水線提示神經模型將自然語言文件字串或遺留原始碼翻譯為 `Lean 4`、`Rocq`/`Coq`、`Dafny` 或 `Verus` 證明義務，並藉助證明核心拒絕無效證明（Cunha [14]）。核心檢查徹底消除了*證明*幻覺（保證 `Impl` 可靠性），但卻將失效表面完全轉移到了*規範*翻譯之上：一旦形式化器發出了空洞為真的前置條件（`false -> P`）或遺漏了邊界子句，證明核心所核准的定理便會偏離使用者的真實意圖。

<div id="32-comparative-summary-and-empirical-design-invariant" class="anchor-alias" aria-hidden="true"></div>

### 3.2 對比總結與經驗設計不變數

| 流水線家族 | 隨機執行時表面 | 語義可靠性保障 | 無提示發現能力 | 重複任務成本軌跡 |
|---|---|---|---|---|
| **自迴歸詞元迴圈** | 上下文讀取、定位、差異補丁生成與測試編寫 `100%` 隨機 | 無內生保障；依賴既有單元測試（`Kit #8` 共享上下文樸素規範下變異體逃逸率達 `99.5%`） | 低（無提示全倉 `SWE-sweep` 上約為 `~4.7%` [30]） | 每次執行均承受平坦的 $O(T_{\text{ctx}})$ 詞元預填充 + 解碼開銷 |
| **海量生成加過濾** | 單任務並行生成 $K \gg 1$ 個隨機補全 | 僅靠示例測試等價類聚類 | 無（依賴問題提示詞 + 示例輸入輸出） | 除非摺疊進離線 `RL`，否則執行時焦耳開銷惡化 $K \times$ 倍 |
| **純符號 / 演繹**（`SyGuS`、`KLEE`、`egg`） | `0%`（確定性求解器 / `e-graph` / 符號狀態分叉） | 在已建模語義上可靠；受限於迴圈展開深度或可判定理論 | 在局部斷言/崩潰路徑上高；受困於 $2^b$ 路徑爆炸 | 除非規範化為重寫表，否則每次編輯均需重新求解 |
| **有界神經符號混合**（`Gordian`、`SchemaGuard`、`Moderne` `LST`） | 大幅收窄（求解器剪枝下僅餘 `4%-9%` 殘餘詞元；`LST` 中僅用於配方選擇） | `100%` 語法/模式有效性；確定性 AST 配方語義 | 中等（跨 `LST` 程式碼庫的規則目錄模式掃描） | 較原始詞元迴圈低 `10×-25×`；一旦編譯為配方即完全確定 |
| **大語言模型充當形式化器**（`Lean 4` / `Verus` / `Dafny` 自動形式化） | 規範 + 證明指令碼的詞元生成 | *相對於所宣告規範*具備 `100%` 證明核心可靠性；易受規範空洞性影響 [14] | 低（除非配以全程式碼庫不變數挖掘） | 證明檢查按模組攤薄；規範翻譯仍受限於模型開銷 |

縱觀全部五條譜系，同一條**經驗設計不變數**同時支配著可靠性與能效：

> **隨機表面最小化不變數（Stochastic Surface Minimization Invariant）。** *凡能在軟體維護中可靠擴充套件的流水線，均極力壓縮無約束隨機生成的執行時表面積：將學習模型嚴格限定在上下文隔離確定性門檻之後的冷啟動提議或隱空間搜尋引導上，並將獲准的狀態轉移結晶為規範的確定性表示。*

---

<div id="4-inverting-the-premise--constellation-rce-standards-bridge-and-morphic-memory" class="anchor-alias" aria-hidden="true"></div>

## 4. 反轉前提：語言星圖、RCE、標準橋接與形態記憶

Open Interface Engineering 架構沒有把自迴歸文字生成器放在軟體維護的中心再圍繞其輸出強行修補靜態檢查，而是將整個技術棧徹底反轉：**規範的確定性結構居於中心**，表面程式語言成為雙向投影，獨立的門檻在產生副作用之前強制裁決准入，而學習型世界模型（`FormJEPA` 與前沿提議者）僅在尚未覆蓋的冷啟動殘餘部分上執行。

<div id="41-the-language-constellation-constellation--surface-diversity-as-projection" class="anchor-alias" aria-hidden="true"></div>

### 4.1 語言星圖（`/constellation/`）：作為投影的表面多樣性

自迴歸程式碼模型把 `12,000+` 門人類程式設計、查詢、硬體描述與配置語言當作彼此獨立的詞元分佈。而[語言星圖（The Language Constellation）](/constellation/)（提交 `258cbb11` 處的 `openIE-dev/rce/competence-catalog`）從實證上檢驗了截然相反的假說：

- **編目 `12,117` 門語言（實時互動圖譜中渲染 `12,067` 個節點）**，合併自八大公開整理登錄檔（`PLDB`、`GitHub Linguist`、`Pygments`、`Wikipedia`、`Esolangs`、`Hyperpolyglot`、`Rosetta Code` 與 `Wikidata`），並嚴格遵守顯式誠實契約：尚未完成語法解析攝入的語言絕不捏造任何虛構的熵值或覆蓋率數值。
- **以 `100.0%` 具名節點覆蓋率與 `0` 個 `SemanticGenerator` 殘差實測 `350` 個（經 `ucb-fabric`、`ucb-quantum`、`ucb-dreaming`、`ucb-arrive` 與 `ucb-threebody v2.0.0 @ 26f9f2a` 由 `270 -> 286 -> 302 -> 318 -> 334 -> 350`）Tree-sitter 與領域語法前端**，投影穿過 **`census v1` 的 `131` 種表層構造名稱**（`structure::CONSTRUCTS`，涵蓋表示式、結構化控制流、模組、代數型別、併發原語以及按位/序列化操作，並在 [`Study #35`](/papers/ideal-language-derivation/) 中與 `64` 個 `N64` 編譯器生成元及推導核心 `candidate L*_φ` 明確區分）。實測的語法表面與核心構造之比（$N/C$）量化了在推理開始之前規範歸一化剝離了多少語法糖：Go `1.75`、Python `1.77`、TypeScript `2.44`、Rust `2.56`、C++ `3.38` 以及 Lean `4.15`（`Measured`，`Signed Provenance · Self-Checked`）。
- **零漂移多語言留出驗證（`24 / 24` 段逐字原樣 Rosetta Code 程式碼片段）。** 在提交 `258cbb11`（`src/rosetta.rs`）處，`24 / 24` 段第三方 Python、Rust 與 C 實現全部確定性地提升為規範 `Stmt` 形式；為 `10` 個演算法各准入一份規範實現後，即可透過無名稱行為鍵在 `G0` 直接解決全部 `20 / 20` 種跨語言拼寫變體，同時誠實地將 `4 / 4` 個留出演算法（`collatz_steps`、`digit_sum`）標記為未覆蓋的新穎缺失（`0` 次誤命中）。
- **由硬體能力直接匯出的指令下降（`RISC-V`）。** 直接從形式化 `RISC-V` 位向量語義列舉指令序列，並透過窮舉 `XLEN` `4/8` 驗證加有界取樣匹配行為，可將 `popcount` 從基線 `clang -O2` 的 `28` 條指令坍縮為 `1` 條，將 `ctz`（統計末尾零個數）從 `12` 條指令坍縮為 `1` 條，把編譯器目標標誌轉化為確定性的硬體能力查詢。

<div id="42-reality-code-engine-rce-and-the-6-gear-thermodynamic-cascade" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Reality Code Engine（`RCE`）與 6 檔位熱力學級聯

在表面投影之下，[Reality Code Engine](/papers/rce/) 將每一項獲准的計算表示為確定性狀態機**形式（Form）**：

$$
P = (S, E, \delta, D, \lambda)
$$

其中 $S$ 是顯式帶型別的狀態空間，$E$ 是輸入事件字母表，$\delta: S \times E \to S$ 是純函式、全定義且確定性的狀態轉移函式，$D$ 是僅追加的 `SHA-256` 雜湊鏈式持久化事件日誌，$\lambda$ 則是輸出投影。由於當前狀態正是 $\delta$ 在 $D$ 上的精確摺疊（fold），跨 `10,500` 條事件流與 `6` 類執行目標的重放呈現出 `0` 次狀態或輸出分歧（`Measured` [19]）。

`competence-catalog`（`@ 258cbb11`）沒有把每一次請求都發往十億級引數模型，而是透過嚴格按能量成本排序的 **6 檔位熱力學級聯**來解析輸入的規範：

| 級聯檔位 | 核心機制 | 經審計的準確率 / 覆蓋率（`@ 258cbb11` / `@ f87d6af2`） | 物理分流器 `measured_j`（Jetson AGX Thor `INA3221`） | 片上計數器 `reported_j` | 解析模型 `est_j` |
|---|---|---|---|---|---|
| **`G0` · 規範查詢** | 無識別符號 De Bruijn `SHA-256` / `BLAKE3` 簽名與 `DNULLMM1` mmap 查詢 + `CapSandbox` 執行時 | `CapSandbox` 中 `1,280 / 1,280`（`100.0%`）標準庫運算元（無特權下 `1,279 / 1,280`）；`0 / 500` 次 $\alpha$ 重新命名碰撞 | **`9.17 nJ` 淨動態** / `0.164 µJ` 總計（`150M` 次查詢，`0.21%` 漂移 `PASS`） | `1.77 µJ`（`DNULLMM1`）至 `39.19 µJ`（M5 Max `IOReport`）/ `107.44 µJ`（Zen 5 `RAPL`） | `1 µJ`（`est_uj` 收據下限） |
| **`G1` · 確定性重寫** | 代數正規化規則、`RCE-VC` 項切分與 `split_workspace` 跨檔案依賴閉包 | `52 / 52` 項 `RCE-VC v0.2.0` 測試（`@ d05887df`）；在 `0` 次模型呼叫下閉環 `111 / 151`（`73.5%`）項修復階梯任務 | 未設定（`RCE-VC` 測試臺標為 `board_metered: false`） | 每 `100k` 單元准入 `317-365 µJ`（`69.7-73.6 µs`，M5 Max `L3`） | `10-100 µJ`（`est_j`） |
| **`G2` · 求解器與 E-Graph** | 等式飽和（`e-graph`）、`CEGIS` 見證插值與 4 片段可判定等價性 | 在多項式、有理函式、指數/對數與 $\tan(\theta/2)$ 三角函式片段上精確成立；`50 / 50` 項 `DRAT` 3-SAT 見證檢查 | 每次 4 產物主權編譯 `59.84 µJ` 淨動態 / `1,102.81 µJ` 總計（`3.04%` 漂移 `PASS`） | 每次完整 `rce check` 為 `49.04 mJ`（M5 Max）；連結 `librce_rt.rlib` 的 `rustc -O3` 為 `2.81 J`（削減 `20.07×`，Zen 5 `RAPL`） | `10^3-10^5 µJ`（`est_j`） |
| **`G3` · 規範世界模型** | 4 節點聯邦 `HierFormJepa` + `RepoFormJepa`（`VICReg` + `EMA` $\tau = 0.96$）在重放門檻下引導 `MPC` + `CEGIS` | 有效秩 `23.99 / 24.0`；`96 / 96`（`100.0%`）未見留出綜合；`35 / 35` 個多語言呼叫圖模組；`0` 次誤准入 | 每次冷啟動 `RepoFormJepa` 綜合 **`0.357 J` 淨動態** / `3.619 J` 總計（`0.00%` 漂移 `PASS`；較 `G0` 淨動態高出 **`38.9M×`**） | `FormJEPA-v1` 為 `474.8 mJ`（$k=16$，`RAPL` 核心）；`FormEBM-v2` 為 `47.09 mJ` | `500,000 µJ`（`0.5 J` `est_j`） |
| **`G4` · 本地量化 / 三值模型** | 重放門檻之後的緊湊整數 / `LUT6` 輔助本地 `0.5B-35B` 模型（`AirMoL`、`Ternary-Bonsai-2-27B`、`Qwen 3.6 35B-A3B`） | 單次嘗試 `H15` 達 `27 / 40`；`BigCodeBench v0.1.3` 達 `90.62%`（`0.0%` 損壞提交） | 跨 `300` 次查詢 `Zipf(0.85)` 流總耗能 `13.27 J`（較冷 `Inkling-2-Mini` 的 `396.27 J` 低 `29.86×`，Thor `@ 6a22dee`） | 本地 `35B` 冷修復提議為 `84.25 J`（M5 Max `IOReport`） | `5,000,000 µJ`（`5 J` `est_uj` 參考常數） |
| **`G5` · 前沿升級** | 多輪檢查器引導的前沿提議者（`H15-Iterative`，`max_turns = 5`），嚴格僅在未覆蓋缺失時呼叫，隨後結晶入 `G0` | `40 / 40`（`100.0%`）殘餘閉環（`Claude Opus 5.5` 與 `Sonnet 5.5`，`0` 矛盾）；`Zipf(0.85)` 前沿呼叫削減 `16.67×` | 遠端雲牆面未計量（`measured_j = null`） | 僅含本地框架計數器；遠端資料中心為 `unmetered` | 簡單提示 `864 J` [26] 至智慧體會話 `10^4-10^5 J`（`est_j` [4, 5]） |

這一級聯的結構基礎經過了 **`5,393` 個 Lean `4.36.0` 定理常量**的機器檢查（提交 `f87d6af2` 處的 `openIE-dev/rce` 中跨 `T1` 至 `T63` 共 `1,264` 項原始碼宣告，在隔離的 Linux `bubblewrap` 容器內獲全部 **`6 / 6` 個獨立證明核心**一致接受：`lean4lean`、`nanoda`、`con-leche --verified`、`con-ron --verified`、`leanchecker --paranoid` 與 `Lean v4.36.0`，且 `0` `sorry`、`0` `opaque`、`0` 失敗），配合 **`2,221 / 2,236` 項透過的一致性測試**（`0` 失敗），以及零 LLVM 依賴的 **4-ISA 主權編譯器後端**，直接生成原生 `x86-64`、`aarch64`、獨立靜態 Linux `RV64IM` `ELF64`（在 `qemu-riscv64` 下 `20 / 20` 逐位元組精確）與 `wasm32` 二進位檔案 [18, 19, 34]。

<div id="43-four-structural-leverage-points-where-the-engineering-dent-lives" class="anchor-alias" aria-hidden="true"></div>

### 4.3 四個結構性槓桿點（“工程突破口所在之處”）

對照第 2、3、4 節，可以提煉出四個具體的工程槓桿點，每一個槓桿點如今既可在潔淨室 `RCE` 棧中復現，也可透過 Apache-2.0 [標準橋接（Standards Bridge）](/standards/)（套件 `Kits #8`、`#9` 與 `#10` [35]）在主流 `Rust`、`Python`、`TypeScript`、`Wasmtime` 與 `OpenTelemetry` 程式碼倉庫上直接復現：

1. **准入前故障檢測與提前中止（`Kit #8` 與 `Kit #9`）。**
   當自迴歸智慧體自行編寫單元測試或與單元測試共享同一上下文時，古德哈特規範博弈 [29] 會產生空洞檢查，放行 `199 / 200`（`99.50%`）個損壞的 AST 語義變異體（`Kit #8` Arm A `@ d036b64`，`Signed Provenance · Self-Checked`）。強制執行**上下文隔離（`Spec ⊥ Impl`）外加 `100%` AST 變異體擊殺門檻**（`Arm C`，透過 `SPEC_VACUOUS_REFUSED` 拒絕弱規範），可將逃逸誤接受率直接壓至 **`0 / 200`（`0.00%`，精確 95% Clopper-Pearson 置信區間 `[0.0000, 0.0183]`）**。將該門檻與迴圈內上下文無關文法及型別詞元掩碼（`Arm D`）配對，可消除 **`100.0%` 的語法/型別浪費詞元（`298,175 -> 0`）**，將語義誤接受率保持在 `0 / 800`，使驗證提速 **`44.19×`**（`570.5 µs -> 12.9 µs`），並將 AMD Zen 5 Linux `RAPL` `reported_j` 削減 **`45.22×`**（`55,337 µJ -> 1,223.7 µJ`）。在執行邊界處，`Kit #9`（`wasm_gate_m3`，一個 `1,882 B`、`#![no_std]`、零 `WASI` 的 `Wasmtime 50.0.1` 切片隔離門檻）在 **`1.04 µs` 熱態時間（`777.8 µJ` `RAPL` `reported_j`）** 內完成提交前檢查，同時證明兩個消耗完全相同的 `330,000,004` 單位 Wasm 燃料的核心在**物理 DRAM `RAPL` `reported_j` 上相差 `10.36×`**（`1.35 J` 對比 `14.00 J`），從而有力說明了為何除指令燃料之外還必須引入硬體分流器與能量計數器。

2. **結構記憶與形態記憶對比輸入詞元膨脹（`De Bruijn` + `Scholar × JouleDB`）。**
   為徹底消除耗費在重讀靜態原始檔上的約 `~85%` 會話詞元稅 [5]，程式碼庫記憶必須索引*規範行為與帶型別主張*，而非原始識別符號字串：
   - *程式碼層（`E5-Scale` [34]）*：跨 `245` 個基礎程式與 `500` 個經執行驗證的語義變異體，無名稱 De Bruijn 位置雜湊實現了 **`0 / 500` 次 $\alpha$ 重新命名快取誤命中**（而樸素 AST 識別符號剝離會產生 `150 / 500` = `30.0%` 的誤命中），避免了高出 **`167.8×`（`clang -O3`）至 `448.5×`（`rustc -O3`）** 的熱快取重編譯 `reported_j`。
   - *規範與設計依據層（`Kit #10`，`Scholar v93 × JouleDB v0.40.0`，`Signed Provenance · Self-Checked`）*：`10,240` 位五軸角色正交向量符號**形態主張吸引域（Morphic Claim Basins）**（`scholar-jouledb-ppd/1`）以 **`74.90 µJ / 區分` 的 Linux `RAPL` `reported_j`** 索引架構斷言、不變數與對立工程立場（在 $N = 2,048$ 時比 `BM25 + 384-d FP32` 向量掃描快 `13.30×` 且 `reported_j` 低 `12.89×`），將 `40,960 B` 吸引域全息圖加 `61,374 B` 碼本壓縮至比 `3.82 MB` 多重索引**小 `37.29×` 的記憶體佔用**；與此同時，**`JouleDB v0.40.0`（`@ 0ecbd2c`）**統一了 **`67` 種格式通用二進位內容定址儲存（`CAS`）**、**`FastLanes-1024`**、**`SuRF`（`SURF`）**、**`RoaringBitmap32`（提速 `20.62×`）**、**`3` 表 `CDC` `DBSP`（`DBSP_JOIN_SYNC`）**、`LOTUS SEM_CASCADE` 語義關係運算元、`Extended RaBitQ` 量化向量搜尋、**`TPC-H` `SF = 1.0` 僅耗時 `298.9 ms`（`DenseBranch` 幾何均值 `1.50×`，`8` 項直接勝出）及 `SF = 10.0` 幾何均值 `1.34×`（`DenseBranch` `1.52 s`，`16 / 22 < 2.0×`，`Q18: 0.91×` 勝出）**、**`8 / 8` `PG18` `OLTP` 全勝（`20.9k TPS`）**以及 **`132` 個 `MCP` 工具**（支援 `visionOS` + `.mcpb` + `7` 套 `SDK`），並與 **`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`）**（**`78` 個 `MCP` 工具**、實時 [`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric) 與 [`cospan`](https://scholar.askdavidc.ai/cospan) 觀測臺、**`13` 套多語言 `SDK`** 及 **`398 / 398` 項 `CDP` 校驗**）以及 **`Wateringhole v0.91.0`（`@ 320bea83`）**（**`221` 個工具 / `204` 個 `MCP` 工具 / `102` 個應用**）協同工作。

3. **無提示差異浮現、`UCB / N64 v2.0.0`（`24` 個 Crate、`350` 門語法與 `24/24` 開放標準）全面閉環與亞毫秒級 `Lux` 設計門檻（`cleanroom/spec v1`）。**
   無提示缺陷發現之所以在詞元迴圈中慘敗，是因為隱藏錯誤往往潛伏在未成文假設相互碰撞的跨模組與設計到程式碼交接處 [36]。四項確定性機制可在*無需等待人類缺陷提示*的情況下主動浮現差異：
   - *最小基底核、`24` Crate `ucb-hourglass` / `ucb-cospan` / `ucb-fabric` / `ucb-standards` / `ucb-substrate` / `ucb-silicon` / `ucb-quantum` / `ucb-dreaming` / `ucb-arrive` / `ucb-threebody` 閉環與零詞元 `SWE-sweep`（`UCB v2.0.0 @ 26f9f2a`，`24` 個 `#![no_std]` crate，[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）* [51]：將軟體跨 `64` 個正交生成元分解（`8 × 8` `u64` 位掩碼，覆蓋 `0xffffffffffffffff` 的 `24` 個規範分子，並由 `6` 條零公理 `Lean 4.36.0` `OpenIE.BasisOptimality` 定理 + `2` 個 `Kani` 套件證明相比 $N \in \{65..68\}$ 具有 `17,920` 位 `MDL` 極小性）並與上下文隔離的 `EARS` 嚴苛測試配對，可擊殺 **`512 / 512`（`100.0%`）**個語義 `AST` 變異體（拒絕全部 `64 / 64` 份空洞規範），在 **`959 µs` 內跨 `20` 個多檔案工作區實現 `100.0%` 精確率與召回率**（以 `0` `LLM` 詞元完成 `12 / 12` 項 `CoW` 自動修復），透過 `OFPN` Prolly-Merkle 樹消除全部 `12 / 12` 個 Git `diff3` 假陽性衝突（`48 B` `FastCDC` 複用率達 `96.0%`），驗證 `512` 個 `VOPR` 第 30 天故障種子 + `384 / 384` 個 `Cedar` 策略點，**閉環 Cleanroom `182` 行 `failure-classes.csv` 中的全部 `4` 類開放下腰部 `GAP` 缺口**（`EXTRACT`：`6 / 6` 個 `#![no_std]` `LLBC`/`Form` $\to$ `Lean 4.36.0` 零公理核心；`GPUREAL`：`4,352` 位 `[u64; 68]` Kulisch 精確 `IEEE 754` `binary64` 超累加器 + 第 `5` 主權目標 `WebGPU WGSL` 的 `80 / 80` 組向量 + `W-GRP-1..3`；`FFI`：`11`-`ISA` `{32b, 64b} × {LSB, MSB}` 線格式對等一致 + `T6-FfiSliceCap`；以及 `PARTITION`：`Cinder` `WAIOS-SLS-ZC1` `48` 斷點 `0` 撕裂提交崩潰原子性 + `seL4` `128 µJ` 零 `RW`），**在 `ucb-cospan v1.1.0`（`@ a443296`）中校驗跨元件餘跨度契約**（在連結期攔截火星氣候軌道器 `lbf·s -> N·s` 與阿麗亞娜 5 型溢位的 `7` 基本單位 `SI` 量綱/比例/包絡餘跨度、`Vest` 線編解碼器攔截 `4 / 4` 類夾帶、`WIT` 線性 `own<R>`/`borrow<R>` 控制代碼捕獲 `4 / 4` 類缺陷、跨 `22` 個降級狀態的 `JouleContract v0.8.0`、`wca.commit.v1` + Simon-Kadane + `AP2 SD-JWT` / `x402 v2`），**在 `ucb-fabric v1.2.0`（`@ 478b769`）中認證 `R1`-`R5` 計算基底平面**（Liu-Layland 向下取整 `ppb` + `Zephyr`/`seL4` + `1 kHz` `WCET` 提議者拒絕 `R1`、屏障紀元競態證明器 `R2`、`64 B`/`128 B` 偽共享與 `SRAM` 儲存體衝突分析器 `R3`、格雷碼 `CDC` + `ISO/TS 15066` 與 `EU 2023/1230` 機器人單元認證 `R4`、Lee-Messerschmitt `SDF` + `22` 基底佈局 + `4` 份 `Thor` `TI INA3221 != TI INA238` 分流收據 `R5`、`Q16.16` `HierFormJepa` `R-PROPOSER` 氣閘、亞 `16 ms` 編輯期 `LSP`、`R-PRICE-1` / `R-BUDGET` / `R-DEPS` 純軌分流器門檻），**在 `ucb-standards v1.3.0`（`@ c8c3f22`）+ `ucb-substrate v1.4.0`（`@ ab428fa`）中完成全部 `24 / 24`（`100%`）項 Transaction Science 開放標準閉環**（`7 / 7` 組無浮點/布林/空值的 `JCR-1` `CBOR` 向量、`JouleSpec v0.3`、`JCP v0.3`、`JoulePlan v0.1`、`11` 表面 `JouleTable` 繫結、Cleanroom `Plant2`），**將驗證推進至 `ucb-silicon v1.5.0`（`@ 1531882`）**（`fpos` `UEFI`/`seL4` `HardwareGraph`、第 6 階段 `Liquid Silicon` `9 / 9` 零位元漂移目標、`VAULT16` `64 KB` `14` 儲存體 `7,168` 槽位 `LUT6` 手錶 `SRAM`、`SKY130A`/`UCIe 2.0`/`RaBitQ` 安全，以及 `400 / 400` 個 `cleanroom/spec v1` `canon_json` 浮點向量），**在 `ucb-quantum v1.6.0`（`@ 09e0b85`）中封存量子、後佈局 `SPICE` 與 Landauer 層級鍵合門檻**（`wai-quantum` `DEM` 奇偶校驗 `wai:fault-cnf/1` + 跨 `surface:3/z/3` $d = 3$ [`1,335` 步推導]、`bb:72/z/6` $d = 6$ [`4.7M`] 與 `bb:72/x/6` $d = 6$ [`4.1M`] 拒絕 `RAT` 步驟的 `#![no_std]` `RUP` `LRAT` 故障距離證書 + `QIR` `6` 算符 `PPM` 讀取器；後佈局 `46,918` 個 `MOSFET` `SkyWater 130 nm` `GDSII` + `OpenRCX SPEF` [`2,296` 條網路] `BSIM4` `ngspice-47 KLU` `SPICE` [`9,061 ps` 裕量，`43 pJ/vec` `est_j`]、`QCM6490` `HVX` `4×128 B` `DMA-BUF`、`5` 廠商 $f = 2$ `BFT` 法定人數 [`waiOS-H65` `43`-`PD` `seL4`，`20` 項 `Lean` + `6` 項 `Kani`] 與 `Bonsai-1.7B` `CEGIS`；`10,000` 樣本 `PRNG` 模糊測試誤放行的 `64` 位 `QF_BV` 針尖木馬反駁 [`x == 734_921_107`] + `SynSense Xylo SYNS65302` `CUBA-LIF`；`joule-moq` `2×` 實時 `HTTP` 出口視窗、`MIH` `13` 表 `256` 位路由、`300` 開爾文 Landauer 倍數效能 $E / (b \cdot k_B T \ln 2)$ [$E \ge 0.5 \land F \ge 0.25 \implies 21$ 門表 4 `selected21`]、`8` 層鍵合律 `strata_mask(composed) == strata_mask(a) | strata_mask(b)` 與 $O(1)$ 增量到達重評分），並**橫跨 `ucb-dreaming v1.7.0 @ d1e96a2`、`v1.8.0 @ 37af56b`、`ucb-arrive v1.9.0 @ ee516a5` 與 `ucb-threebody v2.0.0 @ 26f9f2a` 完成 Wave-15 全面閉環**（`FDM-6TIER-v1`、動態 `PEC`/`ZNE`、抗輻射 `12T DICE` + `TMR` + `10-Yr EM`、裸機 `DMA`/`IOMMU`、`300` 圖分片 [`/data/dreaming-v1-7-conformance.json`](/data/dreaming-v1-7-conformance.json)；`11` 種分類上 `256 B` 緊湊打包 `BondWord(u32)`、`144 / 144` `BOND-F3` 變異體擊殺、跨越 `Austral`/`Ezhil`/`Nadeshiko`/`Alusus`/`PARI/GP`/`FORM`/`Cadabra` 的 `270 / 270` 語言星圖到達閉環、`144 / 144` 份 `Landed(m, L)` 往返收據、`4` 個零公理 Lean `4.36.0` 模組、`D410-D412` `bb:144` `Relay-BP` + `26 / 26` 個 `CAUGHT` `wai/falsify` 補丁 [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)；以及 `350` 門實測語法、Fleming-Wallace 幾何平均 Landauer `v3` `selected23` [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)、Felleisen 宏可表達性核心、`TBS-F1..TBS-F6`、`apm:128` $d=6$ 置換碼、`Pelagos` 三路 McNemar、qudit 稀疏 Weyl + 一維 `OTOC` + Glynn 玻色取樣，以及 `D424` `picture-dct/2` 整數 `JPEG` `IDCT` [`252 / 253` top-1，`0 / 47` 假匹配] [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json)）。
   - *中立確定性設計控制平面（`Lux` `lux-gate`，`5` 個 Rust crate，`185 / 185` 項測試 + `ucb-surface v0.8.0`）* [51, 52]：針對提示生介面（prompt-to-screen）生成器中高達 `36%` 的 `AI` `UI` 設計系統違例率，`lux-gate` 在 **`~309 µs / 螢幕`、`0` 次 `LLM` 呼叫**下校驗 `W3C DTCG` `JSON`、`DESIGN.md`、Figma、Penpot 與 `Google A2UI 1.0`（`zeroArbitraryHtml: true` + `95%` Wilson / Wald `SPRT`）輸出，在乾淨基準介面上實現 **`0 / 50` 誤攔截**，對缺陷介面實現 **`50 / 50` 全數捕獲**、**`94.3%` 確定性自動修復**、跨 `7` 種視口的 `WCAG 2.2 AA/AAA` 與 `EAA` 對比度合規、`64 / 64` 項 `RLS` 本地優先同步探測，以及 `OASIS SARIF 2.1.0` `PR` 門檻。
   - *編輯期重放門控（`/constellation/` 中的 `src/editor_loop.rs`、`ucb-fabric` 編輯期 `LSP`）與靜態跨模組檢查（`GE-H6` [37]）*：在 `52` 次編輯的 Rust 原型軌跡與 `ucb-fabric` 亞 `16 ms` 編輯期 `LSP` 套件（`lsp_edit_time_zero_escaped_errors_verified = true`）中，缺陷編輯在編輯期即被當場攔截，`51` 次編輯透過 `G0` 查詢解析（平均解析 `est_j` 為 `20.2 µJ`），**逃逸執行時錯誤為 `0`**；同時，校驗顯式 `Form` 清單可捕獲 `130` 個注入跨模組介面故障中的 **`98.46%`**（$F_1 = 0.9922$，而單純語法解析僅為 $0.1159$）。
   - *非仲裁者矛盾保留（`JouleDB` `non_arbiter = true`）*：形態吸引域完整保留全部 `128 / 128` 對對立立場（聯合可分性達 `+61.18σ`，觸發 `5` 枚 `truth.lock` 矛盾標誌，簽入 `579 B` `IETF RFC 9052 COSE_Sign1` 收據），使相互衝突的程式碼庫不變數即刻浮出水面以供裁決。

4. **帶不斷萎縮神經殘餘的確定性主幹（`lut-adapt v4.0 @ ac0346b`、`JouleOS waiOS-H65 @ db58d86 / 0166305`）。**
   在包含 $N$ 個任務的程式碼庫任務流上，隨著獲准解不斷結晶進入 `G0`-`G2` 層級，設 $f(n) \in [0, 1)$ 表示第 $n$ 個任務被此前已准入能力所覆蓋的機率（在 Zipf($s$) 工作負載分佈下，$f(n)$ 隨庫規模單調增長）。第 $n$ 步的期望能耗為：

$$
\mathbb{E}[J_n] = f(n)\,\bigl(J_{G0} + J_{\text{gate}}\bigr) + \bigl(1 - f(n)\bigr)\,\bigl(J_{\text{propose}} + J_{\text{gate}}\bigr)
$$

   嚴格保持各遙測等級正交分離（`TI INA3221 != TI INA238`，絕不跨不同分流晶片混加）：在 Jetson AGX Thor 物理 `TI INA3221` 直流分流器（`@ 258cbb11` 與 `ucb-fabric @ 478b769` 處的 `measured_j`）上，冷啟動 `RepoFormJepa` 綜合的 $J_{\text{propose}}$ 為 `0.357 J` 淨動態（`357.26 mJ/act`，`3.619 J` 總計），而 $J_{G0}$ 僅為 `9.17 nJ` 淨動態（`0.164 µJ` 總計），一旦獲准結晶即可帶來 **`38.9M×` 的動態 `measured_j` 驟降**。進一步向下編譯後，`lut-adapt v4.0`（`openIE-dev/lut-adapt-ai @ ac0346b` [21]）在 `16` 體（bank）`64.00 KB` `VAULT16` `Beneš-LUT6` `SRAM` 金庫內演示了 `183 / 183` 公開開發集切分與 `1,464 / 1,464` 多重擾動結晶 `ARC-AGI-3` 重放（`0` 原始碼窺探），在全部五個 `LTCB` 檔位上奪得無失真壓縮 `#1` 並在 `1.00 GB` `enwik9` 上突破 `< 159 MB` 大關（`MoL-LTCB-CM11` 達 **`158.85 MB` = `1.2708 bpb`**），實現逐位精確的 **`36` 基底 `waiOS` 一致性**以及 **`226` 條 `lut-adapt` 六核心 `Lean 4.36.0` 定理**；與此同時，`JouleOS` **`waiOS-H65`（`@ db58d86` / `0166305`** [38]）在垃圾回收最小化的 **`3.81 MiB` `seL4` 映象**內隔離了 **`43` 個保護域與 `3` 臺虛擬機器**（`1,323` 個 CapDL 物件、**`28` 道零寫入被動門檻**、**跨 `12 / 12` 次雙系統引導共 `744 / 744` 輪冷重啟透過**、`0` 行 Ring-0 驅動/TLS/JSON/Ed25519 `LoC`、`QCM6490` 零複製 `DMA-BUF` `3` 圖 `QnnContext` `2.09×` 加速 + `Alif E7` `10` 級 `Vela` + 硬體 `TSN` `QoS` 視窗，以及 **`115` 條 Quad-Stack / 共 `189` 條 `WaiosProofs` 無選擇公理 `Lean 4.36.0` 證明**）。

---

<div id="5-the-software-factory-ai-to-ai-co-work-dark-long-working-agents-and-the-researchsearchcoding-triad" class="anchor-alias" aria-hidden="true"></div>

## 5. 軟體工廠、AI 對 AI 協同工作、暗燈長時執行智慧體與“研究-搜尋-編碼”三元組

將自動化從單次互動式編輯器建議擴充套件到工業級軟體工程，會暴露出單輪基準測試所忽略的四個系統級執行範疇：(i) 多工位**軟體工廠**，(ii) 跨專業智慧體的 **AI 對 AI 協同工作**，(iii) 無人值守的**暗燈長時執行自主與編碼智慧體**，以及 (iv) **研究、搜尋與編碼**之間的閉環反饋。

![主權門檻優先軟體工廠的架構示意圖：展示研究、搜尋與 AI 對 AI 二進位協同工作三元組如何驅動橫跨 286 門語言星圖語法、6 檔位級聯、零 LLVM 4-ISA 下降以及暗燈無人值守 G0 結晶的八階段生命週期流水線，並與雲端自迴歸詞元工廠形成對照。](/figures/software-automation-pipelines/factory-lifecycle-sovereignty.svg)

*圖 3. 橫跨完整八階段軟體生命週期的主權門檻優先軟體工廠系統架構，將“研究-搜尋-編碼”三元組、帶型別二進位 AI 對 AI 協同工作、遺留語法提升與無人值守長跨度結晶融為一體。另提供 [PNG 副本](/figures/software-automation-pipelines/factory-lifecycle-sovereignty.png)。*

<div id="51-from-industrial-software-factories-to-lights-out-gate-first-production" class="anchor-alias" aria-hidden="true"></div>

### 5.1 從工業軟體工廠到暗燈門檻優先生產

**軟體工廠**（憑藉標準化工具鏈、可複用的已驗證子元件以及嚴格的檢驗工位將規範轉化為可用軟體）的工程願景，最早可追溯至 1968 年北約（NATO）軟體工程會議上的 Bemer 與 McIlroy [41]、日立軟體工廠（Hitachi Software Works，1969 年）以及 Cusumano 對工業軟體工廠的比較研究 [42]。2025-2026 年間，圍繞自主 LLM 流水線再度興起了“暗燈（dark）”或“熄燈（lights-out）”軟體工廠概念，試圖在一端接收自然語言工單，並在另一端無需人工程式碼審查直接合並拉取請求。

統計過程控制（`SPC`）清楚解釋了為何*無門控的自迴歸詞元工廠*會隨著流水線深度增加而迅速退化。假設一座工廠串聯了 $K$ 個順序工位（需求分解、模式遷移、後端綜合、API 接線、測試生成、部署指令碼編寫），且每個無約束隨機工位各自獨立地以機率 $\epsilon_1 = 1 - p > 0$ 引入一處微妙的語義缺陷。如果在每個工位邊界處都缺乏獨立的高檢出力准入謂詞，端到端無缺陷良率便會呈指數衰減：

$$
Y_{\text{ungated}}(K) = \prod_{i=1}^{K} (1 - \epsilon_i) \approx (1 - \epsilon_1)^K
$$

即便單工位可靠性樂觀地達到 $1 - \epsilon_1 = 0.98$，一條包含 $K = 100$ 個工位的自主構建流水線也僅能產出 $0.98^{100} \approx 13.26\%$ 的無缺陷成品；而一旦工廠的單元測試也在同一模型上下文中協同編寫（如 `Kit #8` Arm A 中高達 `99.50%` 的變異體逃逸率），損壞的子元件就會毫無察覺地一路流向下游。反之，**門檻優先確定性軟體工廠（Gate-First Deterministic Software Factory）** 在*每一個*工位邊界處插入上下文隔離准入（`Spec ⊥ Impl` + `100%` AST 變異體擊殺門檻，在 `Kit #8` Arms C/D 中實現 `0 / 200` 與 `0 / 800` 逃逸變異體，並配以 `Kit #9` 中 `1,882 B`、`1.04 µs` 的 `wasm_gate_m3` 切片門檻），同時將獲准的子元件結晶為內容定址的 `G0` 模組（`@ 258cbb11` 處 `1,280 / 1,280` `CapSandbox` 標準庫閉環）。缺陷在微秒之內即於第 $i$ 工位局部中止，絕不跨下游 $K$ 個階段累積放大，且重複使用的工廠子元件直接在 `9.17 nJ`（`INA3221` 淨動態 `measured_j`）的 `G0` 能耗下限處執行。

<div id="52-ai-to-ai-co-work--transcript-chatter-vs-thresholded-binary-quorum" class="anchor-alias" aria-hidden="true"></div>

### 5.2 AI 對 AI 協同工作：對話記錄閒聊對比閾值化二進位法定人數

現代程式設計執行框架越來越多地將工作拆解給多智慧體團隊（規劃者、檢索者、編碼者、測試編寫者、安全審查者）。在傳統框架中，**AI 對 AI 協同工作**直接採用人類可讀的 `UTF-8` Markdown 或 `JSON` 聊天記錄作為智慧體間線上傳輸協議。這一設計帶來了兩項沉重的隱性稅負：

1. **序列化與重複分詞阻抗。** 正如 [*“AI”閱讀人類語言*](/papers/ai-reads-human/) 跨 `34` 個工作負載與 `170` 個測量視窗所量化的那樣（`Measured`，Apple Silicon `L2`/`L3` `reported_j` [43]），在每一次智慧體跳轉時把帶型別的機器狀態序列化為冗長的 `UTF-8` 文字、再解析並重新分詞，相比零複製二進位幀要多耗費數個數量級的處理器時間與 `reported_j`，同時在 $M$ 個協作智慧體之間成倍放大 `$O(M \cdot T_{\text{ctx}})$` 的上下文預填充膨脹。
2. **相關幻覺與古德哈特串謀。** 當協作智慧體共享無約束的自然語言推理論證時，提議者富有說服力的思維鏈散文極易誘導下游評審智慧體接受存在缺陷的前提假設。

反轉 AI 對 AI 協同工作正規化，需要用**閾值訊號外部化與帶型別二進位信封**取代聊天記錄（[*通訊工具雪崩*](/papers/communication-avalanche/) [22] 與 `Kit #9` [35]）：

- **零複製帶型別線上傳輸信封**：智慧體在 `FlatBuffers`（`161.0 B`，`0.65 µs` 無簽名零複製讀取）、`WAI1`（`128.0 B`，`76.8 µs`）或 `IETF RFC 9052 COSE_Sign1` 收據（`144.7 B`，較 `371.6 B` `JSON` 削減 `-61.1%` 線上位元組數，Zen 5 `RAPL` `reported_j` 降低 `-5.1%`）內部交換規範 De Bruijn 雜湊、反例見證與帶型別狀態差異。
- **事件驅動法定人數棘輪（`CTA-T1..T45` 與 `DES-10`）**：經跨 `45` 條六核心 Lean `4.36.0` 定理（`0` `sorry`）與 `5` 臺硬體宿主機（`CTA-E4`）驗證，閾值化事件驅動交接在 **Jetson AGX Thor `VDD_CPU_SOC_MSS`（`TI INA3221` `measured_j`）上以 `927.30 µJ / 邊`** 執行，且實現 **`0` 次空輪詢喚醒**。在包含 `10` 個專業陣營的 `DES-10` 綜合基準測試（`CTA-E5`）上，結構化多智慧體協同工作取得了 **`98 / 100` 的驗證通過率，而任何單一專業陣營均不超過 `<= 49 / 100`**，相比無閾值廣播迴圈實現了高出 **`9.26×` 至 `26.87×` 的 Thor `measured_j` 每焦耳相干性（Coherence-per-Joule）**，並將 **`measured_j` 交接開銷降低了 `75,374×`**（`Measured`，`Signed Provenance · Self-Checked` [22]）。
- **嚴格角色正交性（`Proposer ⊥ Specifier ⊥ Gatekeeper ⊥ Memory`）**：協同工作的智慧體絕不在共享散文中給自己的輸出打分；提議者發出候選 `Form` 或補丁，獨立的規範制定者發出經變異體檢驗的義務，確定性門檻返回二值裁決與極小反例，而形態記憶則忠實保留分歧（`non_arbiter = true`）。

<div id="53-dark-long-working-autonomous-agents-and-coding-agents" class="anchor-alias" aria-hidden="true"></div>

### 5.3 暗燈長時執行自主智慧體與編碼智慧體

無人值守的**暗燈自主編碼智慧體**（承擔數小時乃至數天跨度的程式碼庫遷移、持續模糊測試與自動修復戰役或通宵功能實現的後臺工作程序）之所以在無狀態詞元迴圈中屢屢潰敗，源於三重疊加原因：

1. **上下文視窗腐化與字首投毒。** 隨著工具輸出、棧回溯與失敗補丁在數百輪互動中不斷堆積，注意力訊雜比急劇惡化。在受控雙峰流壓力測試（`lut-adapt` `LA-36` [21]）中，小型自迴歸模型（`uLM-28M` 至 `Qwen3-0.6B`）遭遇了 **`93.75%` 的字首投毒準確率崩塌**，而僅佔 `5,984 B` 的確定性 `Wearable-MoL` 查詢主幹則表現出 **`0.00%` 字首投毒**，因為其狀態轉移是由規範結構鍵而非滑動提示詞歷史索引的。
2. **實時工作區與資料庫汙染。** 執行有狀態 shell 與 `CRUD` 工具呼叫的長時執行智慧體，一旦在軌跡中途某一步失敗，往往會留下應用了一半的編輯或損壞的測試狀態。在 `24` 個三輪有狀態 `MCPMark` `CRUD` 工作流（`lut-adapt` `LA-73` [21]）中，無防護的智慧體執行造成了 **`75.00%` 的實時沙箱狀態汙染**；而將確定性寫時複製（`CoW`）事務回滾與第 2 波冪等 `LUT6` 去重（`576` 次去重操作，`18` 次乾淨 `CoW` 回滾）配對後，則實現了 **`0.00%` 實時狀態汙染**，同時降低了 Jetson Thor `INA238` `VIN` `measured_j`（`1.3840 J -> 1.0858 J`）。
3. **重試風暴導致的功率失控。** 正如[*目標保持型智慧體的熱力學界限與最優節奏*](/papers/agency/) [44] 所推導的那樣，將自主迴圈推過其最優驗證節奏，只會在未經驗證的盲目重試上白白燃燒失控的能量，而無法推進目標完成。

持久可靠的暗燈編碼智慧體用四項確定性機制取代提示詞歷史狀態：(i) **僅追加 `SHA-256` 事件日誌檢查點 $D$**（`RCE` `Form`），(ii) **Merkle 化的跨檔案工作區快照**（`RCE-VC v0.2.0 @ d05887df`，在 `317-365 µJ` M5 Max `L3` `reported_j` 內完成 `split_workspace` `G1` 依賴閉包），(iii) **顯式的單回合 `Wasmtime` 燃料與硬體焦耳預算**，以及 (iv) **向 `G0` / `LUT6` 金庫的持續線上向下結晶**。在長跨度基準測試上，該架構在 **`Vending-BALROG` 上跨越 `1,000` 步（`16,000` 次狀態轉移，`0` 次不變數違例）保持 `100.0%` 存活率**，其中 `99.82%` 的步驟直接由 `LUT6` 服務（比 `Z3` 快 `128.61×`，Thor `INA3221` `measured_j` 為 `8.75 µJ/op`，`LA-62`），並在 **`256` 步多物理場跨度上實現 `100.0%` 存活率**（`LUT6` 佔比 `99.22%`，比未編譯 `Z3` 快 `1,332.6×`，`LA-48`）[21]。

<div id="54-the-epistemic-triad--interplay-of-research-search-and-coding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 認識論三元組：研究、搜尋與編碼的相互作用

真實的軟體工程絕不是孤立的程式碼吐出過程，而是橫跨**研究（Research）**、**搜尋（Search）**與**編碼（Coding）**的閉合認識論迴路：

| 認識論支柱 | 軟體生命週期中的角色 | 純詞元技術棧中的失效模式 | 確定性與形態化實現（`Signed Provenance · Self-Checked`） |
|---|---|---|---|
| **1 · 研究**（*什麼是已知且可靠的？*） | 在設計之前調研演算法、定理、標準（`RFC`）、既有失敗案例與複雜度界限 | 模型依賴凍結在訓練截止日期的引數化記憶或嘈雜的網頁片段；悄然重新發明已證偽的錯誤模式 | **`Commons Scholar v93`（`v0.67.0 @ 3ac6b9b`）**（跨 `31,300+` 條錄製資料與 `227,408+` 篇開放獲取文獻索引 `272,400+` 條逐字原句主張，**`78` 個 `MCP` 工具**、實時 [`threebody`](https://scholar.askdavidc.ai/threebody)、[`quantum`](https://scholar.askdavidc.ai/quantum)、[`standards`](https://scholar.askdavidc.ai/standards)、[`substrate`](https://scholar.askdavidc.ai/substrate)、[`silicon`](https://scholar.askdavidc.ai/silicon)、[`fabric`](https://scholar.askdavidc.ai/fabric) 與 [`cospan`](https://scholar.askdavidc.ai/cospan) 觀測臺、**`13` 套 `SDK`**、**`398 / 398` 項 `CDP` 校驗**）+ **`MathGround v82.0.0`（`@ 741afa4`，`HMI` `10.6`，`512` 個 `MCP` 工具、`1,032` 個支柱、`356` 輪波次、`81` 道門檻、`570` 項六核心 `Lean` 證明）** + **`Wateringhole v0.91.0`（`@ 320bea83`，`221` 個工具 / `204` 個 `MCP` / `102` 個應用）**執行自動化 §6 現有技術預檢，配合 `5,393` 條 `RCE`、`189` 條 `WaiosProofs`、`226` 條 `lut-adapt` 與 `16` 個 `Universal Coding Basis v2.0.0` `Lean 4.36.0` 模組/證明 |
| **2 · 搜尋**（*當前倉庫與領域內已存在什麼？*） | 定位精確的行為等價實現、呼叫圖依賴、架構約束與相互衝突的規範 | 詞法 `grep` 漏掉重新命名克隆；`BM25 + FP32` 餘弦 RAG 模糊否定語義、平均抹平矛盾，並將約 `~85%` 的靜態檔案傾倒進上下文 | **結構 + 形態雙重索引**：(a) De Bruijn 無名稱程式碼雜湊（`0 / 500` 重新命名碰撞，`E5-Scale`）+ **`Pattern-Lang` Wave 9（`PLZ22` `1.8377 bpb`）**不變數發現；(b) **`JouleDB v0.40.0`（`@ 0ecbd2c`）**（**`67` 格式通用二進位 `CAS`**、**`FastLanes-1024`**、**`SuRF`（`SURF`）**、**`RoaringBitmap32`（提速 `20.62×`）**、**`3` 表 `CDC` `DBSP`（`DBSP_JOIN_SYNC`）**、`LOTUS SEM_CASCADE`、`Extended RaBitQ`、**`TPC-H` `SF = 1.0` `298.9 ms`（`DenseBranch` 幾何均值 `1.50×`，`8` 項勝出）與 `SF = 10.0` 幾何均值 `1.34×`（`DenseBranch` `1.52 s`，`Q18: 0.91×` 勝出）**、**`8 / 8` `PG18` `OLTP`（`20.9k TPS`）**、**`132` 個 `MCP` 工具**）+ `10,240` 位形態主張吸引域（`74.90 µJ / 區分` `RAPL` `reported_j`，保留 `128 / 128` 處矛盾，`non_arbiter = true`） |
| **3 · 編碼**（*綜合、門控與下降*） | 將規範 + 檢索到的不變數轉化為跨目標硬體的已驗證可執行狀態轉移 | 每次編輯逐詞元重新生成表面語法；`199 / 200` 共享上下文變異體逃逸；`36%` `AI` `UI` 設計漂移 | **`/constellation/`（`855/855` Linguist，`350` 門語法）+ [`Study #35` `candidate L*_φ`](/papers/ideal-language-derivation/) + `UCB / N64 v2.0.0 @ 26f9f2a`（`512/512` 變異體擊殺、`144/144` `BOND-F3`、`24` 個 `#![no_std]` crate、`24/24` 開放標準、`ucb-threebody` Landauer `v3` `selected23` 與 `BondWord(u32)` 成鍵）+ `Lux`（`~309 µs/螢幕`，`94.3%` 自動修復）+ Cleanroom 精通套件（[`Study #33`](/papers/formulaic-mastery-dreaming/)、[`Lab #19`](/tutorials/?lab=lab-19-formulaic-dreaming-lut)、[`Lab #22`](/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding)、[`Lab #23`](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar)、[`/physical/`](https://cleanroom.openie.dev/physical/) 機器人心智 + [`flowRS`](https://cleanroom.openie.dev/flowrs/) 門檻、`Kits #20-#25` [51, 52]）**：對殘餘缺失僅綜合一次，下降至 `5` 個目標 + `11` 種 `ISA` + `14` 個 `Liquid Silicon` 目標，並將 `cleanroom/spec v1` / `COSE_Sign1` 收據回寫至搜尋與研究庫 |

當研究、搜尋與編碼共享內容定址的 `BLAKE3` / De Bruijn 識別符號與 `scholar-jouledb-ppd/1` `COSE_Sign1` 收據時，每一個已修復缺陷或陰性證偽結果都會即刻升級程式碼庫搜尋與機構研究底座，把軟體維護從無記憶的成本黑洞轉變為持續積累的能力棘輪。

---

<div id="6-global-enterprise-legacy-maintenance-and-sovereign-code-governance" class="anchor-alias" aria-hidden="true"></div>

## 6. 全球企業遺留系統維護與主權程式碼治理

<div id="61-the-global-enterprise-legacy-maintenance-ledger" class="anchor-alias" aria-hidden="true"></div>

### 6.1 全球企業遺留系統維護賬本

若僅僅在從零新建的玩具級應用（greenfield toy apps）上評估自動化流水線，就會完全忽視全球工程人力與企業 IT 預算的真正去向。縱觀五十年來的實證軟體工程研究與政府審計報告，釋出後的軟體維護與演進始終佔據全生命週期成本的大頭：

- **全生命週期總支出的 `60%` 至 `80%+` 發生在維護階段。** 工業軟體演進領域的奠基性縱向研究（Lehman [45]；Erlikh [46]；涵蓋糾錯性、適應性、完善性與預防性維護的 `ISO/IEC 14764` 標準 [47]）一致表明，初始開發僅佔系統全壽命週期成本的 `20%-40%`，而跨數十年的大型企業系統往往將 `80%-90%` 的全週期精力耗費在適應硬體更迭、監管新規、依賴升級與安全威脅上（`Literature / Reported`）。
- **政府與關鍵任務遺留系統運維（運維佔比 `>75%-80%`）。** 美國政府問責署（`GAO-19-471` [48]，`Filed` 政府審計報告）在對聯邦資訊科技投資進行審計時記錄道，各聯邦機構每年在規模逾 `~\$90B+`（900 億美元以上）的聯邦 IT 預算中，有超過 **`75%-80%`** 用於老舊系統的執行與維護（`O&M`），其中包括採用 `COBOL`、`Fortran`、`PL/I`、`Ada`、`Assembler` 與 `RPG` 編寫、沉澱了 `30` 至 `60` 年領域業務規則的稅務、社保福利、航空管制、銀行清算與國防關鍵任務資產。
- **開發者每週工時與技術債拖累（維護佔比約 `~42%`）。** 覆蓋數千名工程師的產業調查（*The Developer Coefficient*，Stripe / Harris Poll [49]，`Company-reported` 調查）顯示，開發者在平均每週 `41.1` 小時的工作時間中，約有 **`17.3` 小時（`~42%`）**耗費在日常維護、除錯劣質程式碼（`3.8` 小時）與償還技術債（`13.5` 小時）上；與此同時，資訊與軟體質量聯盟（`CISQ`，Krasner [50]，`Literature / Reported` 經濟模型）估計美國每年因低劣軟體質量付出的經濟代價高達 **`\$2.41 萬億美元`（`2.41 trillion` 美元）**，累計積壓的技術債本金亦高達 **`\$1.52 萬億美元`（`1.52 trillion` 美元）**。

自迴歸詞元迴圈之所以在企業遺留系統現代化改造中表現不佳，有其深刻的結構性原因：遺留語言（`COBOL`、`PL/I`、`RPG`、`VHDL`、`Fortran`、方言化嵌入式 `C`）在網頁預訓練語料庫中嚴重代表性不足；核心業務不變數隱含在定點十進位制算術語義（如 `COMP-3` 壓縮十進位制）與跨程式批處理狀態之中，而非寫在文件字串裡；況且在金融清結算或安全關鍵型控制系統中，哪怕只有 `0.01%` 的靜默翻譯幻覺也是絕對不可接受的。

語言星圖（Constellation）+ `RCE` 流水線從結構層面而非統計層面解決遺留系統維護難題：
1. **一等公民級遺留語法攝入**：`/constellation/`（`@ 258cbb11`）專門攝入並實測探測了真實遺留基礎設施語言的語法（`COBOL`、`Fortran`、`Pascal`、`Ada`、`Erlang`、`Prolog`、`Verilog`、`VHDL`，外加 `Mercury` `6 / 6` 的編譯器預言機 `HLDS` 提升），將它們對映到與 `Rust`、`Python`、`TypeScript` 和 `Go` **完全相同的 `131` 種通用計算構造**之上。
2. **行為等價與可判定等價門控**：遺留程式碼翻譯（`COBOL` 或 `C` $\to$ 規範 `Form` $\to$ `Rust` 或原生 `ELF64`）並非由詞元看似通順與否來把關，而是由捕獲自生產環境的真實事件日誌 $D$ 上的重放等價性、提升後規範上的 `100%` AST 變異體擊殺率，以及可判定算術片段上的精確代數等價性來嚴格門控（`SAP-F3`）。

<div id="62-keeping-proprietary-code-sovereign-zero-exfiltration-governance" class="anchor-alias" aria-hidden="true"></div>

### 6.2 保持專有程式碼主權（零外洩治理）

對於晶片設計、航空航天與國防、量化金融、電信通訊、醫療健康以及工業機器人領域的企業而言，原始碼倉庫就是企業最核心的智慧財產權皇冠明珠。託管在雲端的自迴歸程式設計流水線要求將專有原始檔、內部 API、呼叫棧回溯與安全漏洞源源不斷地跨外部網路邊界流式傳輸至多租戶雲廠商叢集，這會引發嚴峻的**程式碼主權風險**：(i) 提示詞與 KV 快取在外部駐留以及潛在的跨租戶洩露風險，(ii) 無法在涉密網、物理氣隙隔離（air-gapped）環境或艦載/工廠車間環境中執行，以及 (iii) 在核心運營上受制於外部 API 漲價、速率限制與模型廢棄下線。

保持專有程式碼 **`100%` 主權可控**，必須在四個層面上將軟體自動化與外部雲端推理解耦：

1. **物理氣隙隔離的本地 `G0-G4` 智慧與零原始碼聯邦學習。** `G0` De Bruijn mmap 儲存、`G1` `RCE-VC` 工作區切分器、`G2` `Z3`/`e-graph` 求解器、`G3` `FormJEPA` / `RepoFormJepa` 規範世界模型（`8.42M` 引數，Thor `INA3221` 淨動態 `measured_j` 為 `0.357 J`）以及 `G4` 本地緊湊整數/三值 `0.5B-35B` 模型，全部可在本地工作站或本地機房伺服器上獨立執行，**外部網路套接字為零**。當企業內部多個業務部門協同改進 `FormJEPA` 時，`4` 節點異構 `FedAvg`（`@ 258cbb11`，跨 macOS ARM64、Linux Zen 5、Jetson Thor 與 Windows 11 x86-64 有效秩達 `23.99 / 24.0`）僅交換緊湊的權重增量，*從不共享任何原始原始檔或識別符號*。
2. **主權零 LLVM 編譯與免許可證矽片下降。** `openIE-dev/rce` 無需外部編譯器雲依賴，直接將規範 `Form` 編譯為原生 `x86-64`、`aarch64`、靜態 Linux `RV64IM` `ELF64`（`20 / 20` 逐位元組精確）與 `wasm32` 二進位檔案；同時，`lut-adapt` 透過 `LLVM MLIR / CIRCT` 與免許可證開源工具鏈 `openXC7`（`nextpnr-xilinx` + Project X-Ray，向外部回連通訊的商業 `EDA` 許可證伺服器數量為 `0`）將熱路徑決策金庫直接下降至硬體。
3. **微核心與能力沙箱隔離遏制。** 不可信或新綜合生成的補丁嚴格限制在 `CapSandbox`（`1,280 / 1,280` 標準庫覆蓋）、`1,882 B` `#![no_std]` 零 `WASI` 的 `wasm_gate_m3` 切片沙箱（熱態 `1.04 µs`）或 `JouleOS Horizon H56`（`seL4` 虛擬機器監控器隔離 `26` 個保護域與 `3` 臺虛擬機器，Ring-0 驅動/網路/JSON 程式碼行數為 `0` [38]）內部執行，從根本上阻止自主編碼智慧體外洩機密或篡改宿主機憑據。
4. **對原始碼零知識的密碼學可審計性。** 藉助 `100%` Apache-2.0 許可的 `IETF RFC 9052 COSE_Sign1` 以及後量子混合 `JCR-1 v1.2`（`FIPS 204 ML-DSA-44 + Ed25519`）收據，企業可以向外部監管機構或客戶數學證明二進位摘要 $H_{\text{bin}}$ 已透過 `Spec ⊥ Impl` `100%` 變異體門檻、`6` 核心 Lean `4.36.0` 檢查以及硬體焦耳上限，**而無需披露哪怕一行專有原始碼**。

---

<div id="7-pathway-infrastructure-requirements-and-the-full-eight-stage-lifecycle" class="anchor-alias" aria-hidden="true"></div>

## 7. 各路徑基礎設施需求與完整八階段生命週期

<div id="71-infrastructure-requirements-across-four-automation-pathways" class="anchor-alias" aria-hidden="true"></div>

### 7.1 四條自動化路徑的基礎設施需求

選擇哪一條軟體自動化流水線，意味著組織同時承諾了相應的物理算力、記憶體、網路、電力與治理足跡：

| 基礎設施維度 | 路徑 A · 雲端自迴歸詞元工廠 | 路徑 B · 本地部署稠密 / MoE GPU 叢集 | 路徑 C · 經典符號與確定性重構農場 | 路徑 D · 主權確定性工廠 + 6 檔位級聯（OpenIE + Apache-2.0 標準橋接） |
|---|---|---|---|---|
| **計算矽片** | 多租戶超大規模 `H100`/`B200`/加速器叢集（`MW` 級資料中心配額） | 專用本地機房 `8×-64×` 企業級 GPU 機櫃（`FP8`/`BF16`/`INT4` 張量核心） | 多核 `x86-64` / `ARM64` CPU 構建與 `SMT`/`LST` 工作節點 | 普通開發者筆記本 / `1-4` 節點本地 CPU+NPU 伺服器（`G0-G4`）+ 可選 MCU / `FPGA`（`KV260` / `XC7A200T`）邊緣端 |
| **記憶體與工作集足跡** | 每節點數百 `GB` `HBM3e`，用於支撐併發智慧體迴圈的長上下文（`128k-1M` 詞元）`KV` 快取 | `58 GB-640 GB` `VRAM` / 統一記憶體（`120B-552B` MoE 權重 + 單智慧體 `KV` 狀態） | `16-128 GB` `DRAM`，用於存放 `SMT` 子句庫、`KLEE` 符號狀態或跨多倉 `LST` 語法圖 | **`64.00 KB` `SRAM`**（`VAULT16` `LUT6`）、**`102.3 KB`**（`JouleDB` `2,048` 主張形態吸引域 + 碼本）、`mmap` `DNULLMM1`，外加用於冷啟動 `G3`/`G4` 的 `4-24 GB` 記憶體 |
| **網路與程式碼主權** | 專有原始碼、差異補丁與工具日誌持續透過出站 `TLS` 流式外發；駐留於雲廠商叢集 | 主權本地區域網，但跨 GPU `NVLink`/`RDMA` 互連網路造價高昂 | 主權本地區域網 / 支援物理氣隙隔離 | **`100%` 支援物理氣隙隔離**（原始碼出站流量 `0 B`）；AI 對 AI 協同工作採用 `128-579 B` 帶型別二進位幀（`WAI1` / `FlatBuffers` / `COSE_Sign1`） |
| **供電與散熱包絡** | 每個液冷機櫃 `40-120+ kW`；每次會話消耗約 `~1,000-1,200×` 對話詞元 | 每臺本地伺服器機箱 `3-15 kW` + 專用冷凍水 / 暖通空調（HVAC） | `200 W-2 kW` 標準風冷伺服器 / 工作站 | **`< 1 W` 無風扇被動邊緣端**（`0.86 est_W` M.2，`55.2 est_C`）至 **`15-120 W` 工作站**；重複任務驟降至 `9.17 nJ`（`INA3221` `measured_j`）/ `74.90 µJ`（`RAPL` `reported_j`） |
| **工具鏈與廠商獨立性** | 鎖定於專有模型權重、隱藏系統提示詞及按量計費的 API 詞元階梯 | 開放權重模型（`Apache-2.0` / 社群許可），但與廠商 GPU 核心軟體棧深度繫結 | 開源 `SMT`（`Z3`）/ `LLVM` / `OpenRewrite`（`Apache-2.0` / `MIT`），但人工編寫規範開銷較高 | **`100%` 開放標準與主權二進位產物**：`Apache-2.0` `Wasmtime`、`MLIR/CIRCT`、`OTel`、`COSE_Sign1` + 零 LLVM `4`-ISA 與 `openXC7` 位元流 |

<div id="72-end-to-end-eight-stage-software-lifecycle-coverage" class="anchor-alias" aria-hidden="true"></div>

### 7.2 端到端八階段軟體生命週期覆蓋

軟體工程橫跨從最初探索發現到數十年維護演進、直至最終制度化結晶的連續八個階段。下表對映了無約束自迴歸流水線與主權確定性級聯如何分別執行每一個階段：

| 生命週期階段 | 無約束自迴歸流水線（“AI 程式設計”） | 主權門檻優先工廠（`Constellation` + `RCE` + `JouleDB` + `Standards Bridge`） | 經審計的收據 / 指標 |
|---|---|---|---|
| **1 · 研究與現有技術** | 依賴引數化記憶召回或臨時網頁搜尋；頻繁重新發明次優設計 | `Commons Scholar v93` §6 現有技術掃描 + 六核心 Lean `4.36.0` 數學庫核驗 | `272,400+` 條原句主張；`5,393` 個六核心 Lean 常量（`0` `sorry`） |
| **2 · 需求與規範** | 散文提示詞與編碼者混在同一上下文中；邊界情況含糊不清 | 在 `Spec ⊥ Impl` 下隔離 `EARS` / 形式化前置條件 + `JouleDB` 形態不變數檢查 | `SPEC_VACUOUS_REFUSED` 攔截 `31/40` 與 `40/40` 份弱規範（`Kit #8`） |
| **3 · 綜合與 AI 對 AI 協同** | 冗長的 `UTF-8` 聊天迴圈重讀約 `~85%` 靜態檔案；$O(N \cdot T_{\text{ctx}})$ 詞元燃燒 | `6` 檔位級聯（`G0 -> G5`）+ `CFG` 詞元掩碼 + 帶型別二進位法定人數（`DES-10`） | `98/100` 對比單打獨鬥 `<=49/100`；`measured_j` 交接能耗降低 `75,374×` [22] |
| **4 · 提交前驗證** | 共享上下文單元測試（`Kit #8` Arm A 中 `199/200` 個 AST 變異體逃逸） | `100%` AST 變異體擊殺門檻 + `wasm_gate_m3` 切片門檻 + `500 Hz` `MuJoCo 4.0.1` 數字孿生 | `0/200` 與 `0/800` 誤接受；熱態 `1.04 µs`（`777.8 µJ` `RAPL`） |
| **5 · 構建與矽片下降** | 按語言分別執行 `rustc`/`clang` 重編譯（樸素 AST 重新命名快取未命中率達 `30%`） | De Bruijn 無名稱快取 + 零 LLVM `4`-ISA（`x86-64`、`ARM64`、`RV64IM`、`wasm32`）+ `CIRCT` | `0/500` 重新命名碰撞；`librce_rt` 編譯 `reported_j` 削減 `20.07×` |
| **6 · 主權執行時與計量** | 未計量的容器/宿主機程序，擁有寬泛的系統呼叫許可權 | `seL4` `43`-PD `JouleOS waiOS-H65`（`28` 道零寫入被動門檻）+ `CapSandbox`（`1,280/1,280`）+ `OTel` / `R-PRICE-1` 正交性守衛 | Ring-0 驅動/TLS 程式碼行數 `0`；攔截 `3/3` 次跨等級能量非法相加（`TI INA3221 != TI INA238`） |
| **7 · 暗燈維護與遺留系統** | 無提示 `SWE-sweep` 召回率僅約 `~4.7%`；無防護 `MCPMark` 狀態汙染率達 `75.0%` | `350` 門語法提升（`COBOL`/`Fortran`/`C`/`Rust`/`QIR`/`SPICE`）+ `CoW` 回滾 + 清單故障檢查 | `0.00%` `MCPMark` 汙染；介面故障召回率 `98.46%`（`GE-H6`） |
| **8 · 制度化結晶** | 無狀態重置：聊天會話一關閉，積累的知識即刻蒸發 | 獲准 `Form` 雜湊存入 `G0` / `64 KB` `VAULT16` + `579 B` `COSE_Sign1` `PPD` 收據 | `9.17 nJ` 對比 `0.357 J`（Thor `INA3221` 動態 `measured_j` 驟降 `38.9M×`） |

---

<div id="8-five-layer-pipeline-taxonomy-falsification-criteria-and-open-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 8. 五層流水線分類法、證偽準則與開放邊界

<div id="81-five-layer-pipeline-comparison-matrix" class="anchor-alias" aria-hidden="true"></div>

### 8.1 五層流水線對比矩陣

| 架構維度 | 1 · 自迴歸詞元迴圈 | 2 · 純符號 / 演繹綜合 | 3 · 有界神經符號混合 | 4 · 確定性形式 + 語言星圖 6 檔位級聯（及 Apache-2.0 標準橋接） |
|---|---|---|---|---|
| **工程目標** | 基於聊天/缺陷文字生成看似合理的表面程式碼差異補丁 | 從形式邏輯規範推導出構造即正確的程式 | 將神經生成約束在求解器剪枝或 AST 配方軌道之內 | 以 `0` 逃逸准入、主權本地駐留與最小焦耳開銷，實現全生命週期軟體建立與遺留維護自動化 |
| **核心智慧基底** | 每輪均呼叫的稠密 / 稀疏自迴歸 LLM（`SFT` + `GRPO`/`DAPO` `RL`） | `SMT`（`Z3`）、`SyGuS`/`CEGIS`、`e-graph` 等式飽和、符號執行 | LLM 提議者 + `CFG`/模式詞元掩碼（`SchemaGuard`）、求解器剪枝（`Gordian`）、`LST` 配方（`Moderne`） | `6` 檔位層級：`G0` De Bruijn 查詢 + `JouleDB` 形態吸引域 $\to$ `G1` 重寫 $\to$ `G2` `e-graph`/`SMT` $\to$ `G3` `FormJEPA` 世界模型 $\to$ `G4/G5` 殘餘 LLM |
| **驗證主幹** | 往往在共享上下文中協同編寫的事後單元測試（`Kit #8` Arm A 中 `199/200` 變異體逃逸） | 演繹規則、`SMT` 不可滿足核心（unsat cores）、有界迴圈展開 | `100%` 語法/型別有效性 + 確定性 `LST` 變換 | `Spec ⊥ Impl` + `100%` AST 變異體擊殺門檻（`0/200` 逃逸）+ `1.04 µs` `Wasmtime` `M3` 門檻 + `5,393` 條六核心 Lean `4.36.0` 證明 + `500 Hz` `MuJoCo 4.0.1` 執行器孿生 |
| **熱力學成本結構** | 無狀態 $O(N \cdot T_{\text{ctx}})$：約 `~1,000-1,200×` 對話詞元，約 `~85%` 輸入重讀；邊際焦耳永遠平坦居高不下 | 零神經詞元；但超出小規模 AST/分支界限後求解器 CPU 焦耳呈指數增長 | 削減 `91%-96%` 詞元（`Gordian`）及削減 `45.22×` `RAPL` `reported_j` 門檻能耗（`Kit #8` Arm D） | 冷綜合僅支付一次（`0.357 J` 淨 `INA3221` `measured_j`）；重複任務攤薄至 `9.17 nJ` 淨 `G0`（`measured_j` 削減 `38.9M×`；`300` 次查詢 `Zipf(0.85)` 流削減 `29.86×`） |
| **表面、主權與工廠模型** | 雲端詞元 API、`UTF-8` 聊天記錄、原始碼外傳出境、按語言碎片化的封裝外殼 | 單一語言形式化 DSL（`SyGuS-IF`、`SMT-LIB`），僅限本地 CPU | 透過各生態專屬 AST/語法外掛支援主流語言 | 涵蓋 `COBOL`/`Fortran`/`Rust`/`Python`/`OpenQASM`/`SPICE` 的 `350` 門已驗證語法（`/constellation/` + `UCB v2.0.0 @ 26f9f2a`）+ `100%` 氣隙主權 `G0-G4` + 帶型別二進位 AI 對 AI 協同 + `Apache-2.0` `Wasmtime`/`OTel`/`COSE_Sign1` |

<div id="82-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

### 8.2 證偽準則與開放工程邊界

本文提出的每一項架構主張均配有一項具體的實驗證偽器，並坦誠列明當前尚未解決的工程邊界：

| 證偽器編號 | 受檢主張 | 具體反駁（證偽）條件 | 當前實證狀態與開放邊界 |
|---|---|---|---|
| **`SAP-F1`** · *外部分流器攤薄交叉點* | 在有限任務跨度 $N^*$ 之後，每個已解決程式碼庫任務的累積能量會下穿並低於無狀態自迴歸迴圈 | 獨立外部實驗室在校準後的物理直流軌分流器（`measured_j`，滿足 `Falsifier 6 <= 5.0%` 空閒漂移）下執行兩條流水線，在真實的 `Zipf` 分佈維護任務流上未觀測到交叉點 $N^*$ | 內部已在 `300` 次查詢 `Zipf(0.85)` 流上得到支撐（`@ 6a22dee` 處 Thor `INA3221`/`INA238` 降低 `29.86×`，KV260 `INA260` `measured_j` 降低 `21.61×`，且 `TI INA3221 != TI INA238` 絕不混加）；第三方外部實驗室分流器收據仍保持開放（[`/replication/`](/replication/)） |
| **`SAP-F2`** · *無提示跨多檔案缺陷發現* | 規範 `Form` 提升 + 跨模組清單檢查 + `JouleDB` 非仲裁者吸引域可將無提示全倉缺陷恢復率顯著拉昇至 `~4.7%` 之上 | 在無問題提示的留出數千檔案級開原始碼倉庫上，在同等焦耳能耗下，無提示 `Form`/契約差異浮現的精確率-召回率未能擊敗無狀態滑動視窗 LLM 掃描 | 已在 `130` 個注入介面故障上演示 `98.46%` 召回率（`F1 = 0.9922`，`GE-H6`）並在 `52` 次編輯 Rust 迴圈上實現 `0` 逃逸錯誤；在外部百萬行級（million-LoC）倉庫上的大規模無提示 `SWE-sweep` 評估仍處於開放狀態 |
| **`SAP-F3`** · *不可判定等價性邊界* | 主權編譯與跨語言提升絕不在可判定數學片段之外聲稱全輸入普遍等價 | 任何已簽發收據在四個可判定片段之外的一般圖靈完備迴圈、指標或超越函式表示式上聲稱全輸入等價（`forall inputs`） | 由萊斯定理（Rice's theorem [39]）與理查森定理（Richardson's theorem [40]）嚴格約束：僅在多項式、有理函式、指數/對數及 $\tan(\theta/2)$ 片段上證明全輸入等價；一般程式一律攜帶顯式的有限有界取樣標籤 |
| **`SAP-F4`** · *實時多語言編輯器沉浸體驗* | 由重放准入 `G0` 能力支撐的生成式 `LSP`/`DAP`/tree-sitter 介面卡可跨多語言維持互動式編輯響應（按鍵預算 `<= 16 ms`） | 將 `editor_loop.rs` 與 `ucb-fabric` 編輯期 `LSP` 從同步過程擴充套件至橫跨全部 `350` 門實測語法（`UCB v2.0.0 @ 26f9f2a`）的堆分配、非同步多 crate 工作區時，突破幀時間預算或漏出執行時錯誤 | 已在 `52` 次編輯 Rust 迴圈（`0` 逃逸執行時錯誤）、支援 `14` 款編輯器的 `rce-lsp` 打包及 `ucb-fabric v1.2.0`（`@ 478b769`）亞 `16 ms` 零逃逸錯誤編輯期 `LSP`（`lsp_edit_time_zero_escaped_errors_verified = true`）上完成驗證；橫跨全部 `350` 門語法的百萬行級非同步多 crate 實時 IDE 評估仍保持開放 |
| **`SAP-F5`** · *自動形式化下的規範空洞性* | `Spec ⊥ Impl` 隔離 + `100%` AST 變異體擊殺門檻可有效阻斷古德哈特規範博弈 | 某自動規範形式化器透過了 `SPEC_VACUOUS_REFUSED` 並擊殺了 `100%` 的語法 AST 變異體，但在留出預言機測試上仍放行了 $> 2.0\%$ 的域外語義錯誤 | `Kit #8` 中實現 `0 / 200`（`Arm C`）與 `0 / 800`（`Arm D`）誤接受；`rce repair` 第 `f` 級在弱規範上觀測到 `3 / 119`（`2.5% > 2.0%`），因此按規則嚴格保留在觀察模式而非自動晉升 |
| **`SAP-F6`** · *AI 對 AI 帶型別二進位對比聊天記錄協同* | 滿足 `Proposer ⊥ Specifier ⊥ Gatekeeper` 的閾值化二進位交接（`WAI1` / `FlatBuffers` / `COSE_Sign1`）比 `UTF-8` 聊天叢集實現更高的每焦耳驗證通過率 | 多智慧體 `UTF-8` 聊天記錄叢集在無需上下文隔離門檻的情況下，以更低的物理 `measured_j` 或 `RAPL` `reported_j` 追平或超越 `DES-10` 驗證通過率 | 達到 `98 / 100` 對比單打獨鬥 `<= 49 / 100`，Thor `measured_j` 每焦耳相干性高出 `9.26×-26.87×`，`measured_j` 交接開銷降低 `75,374×`（`CTA-E5`）；在異構企業單體大倉（monorepos）上擴充套件至超過 `10` 個專業陣營仍保持開放 |
| **`SAP-F7`** · *暗燈長跨度有狀態完整性* | 寫時複製工作區快照 + 僅追加事件日誌 $D$ + `LUT6`/`G0` 結晶可在 `> 1,000` 步暗燈執行中杜絕無人值守狀態汙染 | 任何無人值守的數千步維護戰役在某步被拒絕時汙染了實時倉庫/資料庫狀態，或在已結晶的 `G0` 任務上遭遇字首投毒退化 | 在 `24` 個 `MCPMark` 有狀態 `CRUD` 工作流上實現 `0.00%` 實時汙染（`LA-73`）、`0.00%` 字首投毒（`LA-36`）以及 `1,000` 步 `Vending-BALROG` `100.0%` 存活（`LA-62`）；在生產級 `CI/CD` 叢集上開展跨數週的無人值守戰役仍保持開放 |
| **`SAP-F8`** · *遺留資產提升與主權氣隙等價* | 經由 `/constellation/` 與 `ucb-legacy` 提升的遺留 `COBOL`/`Fortran`/`PL/I`/`C` 工作負載可在 `0` 出站流量的氣隙工廠內完整保留十進位制/狀態語義 | 提升後的遺留批處理/事務模組在生產重放日誌上出現分歧（例如 `COMP-3` 十進位制舍入或隱式 `COMMON` 塊別名），或在 `G0-G4` 綜合期間需要發起外部網路呼叫 | **`UCB / N64 v2.0.0`（`@ 26f9f2a`，`24` 個 crate）中全部 `16 / 16` 個遺留 `COBOL-85 COMP-3`、`FORTRAN 77/90`、`ANSI C89` 與 `PL/SQL` 模組跨 `128 / 128` 個重放事件完成驗證（`0` 分歧，`64 / 64` 個翻譯變異體被擊殺，原始碼出站 `0 B`）**（[`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)）；完整大型機 `JCL`/CICS 資產仍是持續推進的工程擴充套件方向 |
| **`SAP-F9`** · *開普勒語料飽和對比第谷縮放* | 一旦規範函式 `Form`（`ucb-form` / `ucb-hourglass` / `ucb-fabric` / `ucb-silicon` / `ucb-quantum` / `ucb-arrive` / `ucb-threebody v2.0.0` / `RCE`）覆蓋了某義務域，繼續喂入重複或改寫的表面程式碼克隆對驗證解質量或執行焦耳幾乎不產生實質變化 | 為已覆蓋的 `N64` 生成元增加 `10×-100×` 的表面語法克隆會實質改變 `G0` 輸出準確率，或是防止已解決形式發生退化所必需的條件 | 已在 `384` 個多語言投影（`6.0×` 坍縮至 `64` 個 `N64` 形式，`0 / 640` 重新命名漂移）、`6` 條零公理 `Lean 4.36.0` `OpenIE.BasisOptimality` `17,920` 位 `MDL` 定理、`BondWord(u32)` `8` 層鍵合（`strata_mask(composed) == strata_mask(a) | strata_mask(b)`，`144 / 144` `Landed(m, L)`）及 `1,000` 步 `Zipf(0.85)` 戰役（`64` 個唯一義務後 `Good-Turing` 未見機率質量 $\hat{u} = 0.0$）上得到支撐；外部跨領域遷移飽和曲線持續追蹤於 [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) 與 [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) |
| **`SAP-F10`** · *真實工作負載 `60%-80%` `G0/G1` 覆蓋率閾值* | 在目標工程領域（Web 服務、嵌入式控制、金融/業務邏輯）的真實多檔案生產程式碼庫中，經一次性結構化後，`>= 60%-80%` 的常規維護狀態轉移可對映至規範 `Form` 並在無需人工干預下於 `G0`/`G1` 解決 | 經審計的真實世界維護提交流在 `G0`/`G1` 解決的常規狀態轉移不足 `< 60%`，或將常規語法/樣板程式碼編輯洩漏至 `G3`-`G5` 模型呼叫 | 在 `1,000` 步 `Zipf(0.85)` 工廠流上觀測到 `93.18%` 的 `G0` 命中率（`N* = 4`），Rust 編輯器軌跡達 `51 / 52`（`98.1%`），結構化後 `Kit #18` 領域模擬達 `245 / 300`（`81.7%`）；反之，依據**命題 E4（`Kit #19` `@ fab4cf5`）**在**未結構化冷啟動公開存量（brownfield）GitHub 倉庫（`C_struct = 0`，禁用 `G2..G5`，`32` 個倉庫 × `12` 個已合併 `FAIL_TO_PASS` PR = `384`，`N_raw = 4,432`）**上，`G0`/`G1` 僅閉環 **`3 / 384 = 0.78%`（`95%` Wilson 置信區間 `[0.27%, 2.27%]`；單語句 PR 為 `3 / 37 = 8.11%` `[2.80%, 21.30%]`；多語句/多檔案 PR 為 `0 / 347`；`Jetson AGX Thor` 上 `TI INA3221` 淨動態 `measured_j` 為 `6.671 J`）**，從實證上證明前置規範 `Form` 結構化代價 $C_{\text{struct}}(L) > 0$ 是結構上不可或缺的前提，不能將結構化後 `81.7%` 的模擬覆蓋率樸素地冷遷移至原始程式碼庫，並將*結構化後*的跨倉庫企業提交流留作開放實證門檻 |
| **`SAP-F11`** · *全系統總擁有成本（`TCO`）盈虧平衡對比受補貼詞元* | 在程式碼庫維護生命週期的第 `2..n` 次變更上，全口徑基底 `TCO`（含一次性結構化、門檻編寫與 `G0` 索引維護）低於持續支付外部補貼的前沿 API 詞元支出 | 在真實團隊變更頻率下，填充與維護規範 `Form` 所需的人工/算力結構化開銷超過了累積的受補貼詞元 + PR 審查 + 逃逸缺陷補救總成本 | `cleanroom/spec v1` 絞殺者模式（strangler adoption）在 `3` 次執行內即達到 `CI` 盈虧平衡（在 `src/ledger.rs` 灘頭陣地上模型化詞元支出削減約 `~93.2%`，採用 `$1 / MJ` 整數 `cleanroom-ledger/1`、`400 / 400` 個 `canon_json` 浮點向量）；跨不同倉庫規模與變更節奏的實證 `TCO` 盈虧平衡曲線將持續接受顯式審計，且絕不將受補貼的 API 價格與物理焦耳混為一談 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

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
