---
title: "從虛擬矽到液態矽：合流態射、實時磨核固化與“未來之現在”因果投機"
deck: "追溯計算架構從固定晶片位元組流操作基底與協調器路由虛擬加速器向橫跨五家矽晶片廠商的合流計算態射的演進躍遷：融匯零複製單級儲存、片上工作組蝶形巨核心、執行時磨核固化、經 CEGIS 修復以 337 ns/查詢執行的 Bonsai-1.7B-Q1_0 真實英語編譯、達 50,201 tok/s 的第 12 基底 Qualcomm Dragonwing QCM6490 FastRPC DMA-BUF + QNN HTP V68、自愈兩路併發損壞的五廠商拜占庭法定多數、窮盡 2^64 狀態 WebAssembly 形式化等價性證明，以及橫跨 46,918 個 MOSFET 與 2,296 條 SPEF 寄生網路的 SkyWater 130 nm 版圖後 ngspice 47 KLU 模擬瞬態簽核（由 20 項 Lean 4.36.0 定理與 6 個 Kani 0.68.0 符號線束支撐）。"
lang: "zh-Hant"
source: "liquid-silicon"
complete: true
---

<div id="from-virtual-silicon-to-liquid-silicon-confluent-morphisms-live-mill-core-solidification-and-future-present-causal-speculation" class="anchor-alias" aria-hidden="true"></div>

*修訂版 Wave-12，2026年12月2日。互動式橋接頁：[/liquid-silicon/](/liquid-silicon/)。資料與程式碼：[research.openie.dev/data/](/data/) · [硬體星座（Hardware Constellation）](/hardware-constellation/)。*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

加速計算的軟體基礎設施在歷史上一直搖擺於兩種脆弱的正規化之間：其一是*“過去之過去”（Past-Past）*正規化（`1970-2015`），將硬體視為固定取指的晶片，並將持久狀態視為序列化位元組流；其二是*“過去之現在”（Past-Present）*正規化（`2020-2026`），將傳統作業系統套接字與網路管道包裹在由協調器排程的虛擬加速器之內。對早期第 1 階段虛擬矽模擬（`vSilicon`）的系統審計揭示了為何在標準網路之上模仿硬體晶片會在稠密線性代數上遭遇失敗：儘管稀疏態向量與事件驅動策略在所評估的負載中贏下了 `2 / 9` 項（`vQPU` 在結構化低糾纏線路上快 `79,365×`，`vSNN` 快 `1.1×`），但稠密矩陣策略卻落後於單片專用積體電路（`ASIC`）達 `3.4×` 至 `40×`，原因在於跨越 `20 µs` 的傳輸控制協議（`TCP`）跳數與核心反序列化佇列來路由細粒度脈動陣列依賴關係，直接觸犯了通訊規避（communication-avoiding）延遲下界。

本文提出*“未來之現在”（Future-Present）*的**液態矽（Liquid Silicon，`waios-liquid`）**執行架構：在該架構下，計算不再模仿任何靜態晶片拓撲，而是作為一種合流的、逐位精確的數學態射（`H_proc = 0`）自由流動，圍繞實時工作負載動態重塑異構處理器、記憶體層次結構與代數表示。圍繞六大物理槓桿（`2.92-5.07 ns` 的零複製單級儲存繫結、在維度 `4,096` 下削減 `> 227×` 算術運算的亞位元查詢與精確畢達哥拉斯 Givens 蝶形運算元變形、帶來 `33.1×-53.0×` 延遲提速與 `33.3×-50.1×` 能耗降幅並延伸至真實訓練 `Qwen3-8B` 與 `Bonsai-1.7B` 權重、在第 8 階段透過 `CEGIS` 第 2 趟修復捕獲第 1 趟常量幻覺並以 **`337 ns/查詢`**（`Apple M3 Ultra`，快 `86,997,466×`）及 **`1,259 ns/查詢`**（`NVIDIA Jetson AGX Thor`，`815.0 mJ` 對比 `20.51 kJ` = 快 `161,647,890×` 且 **`TI INA238` 電源軌分流器 `measured_j` 低 `4,999.8×`**，`5ac0c10d…`）執行 `10,000` 條未見真實英語查詢的證偽器把關 `1`-bit `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` 編譯器，以及線上 `Titans` 整數低秩自適應（`LoRA`）可塑性的實時執行時**液態磨核（Liquid Mill Core）**固化、有效提交僅 `2.998-4.61 µs` 的能力受限 $K = 4$ 因果投機（外加將 `NVIDIA`（`Blackwell`）`Jetson Thor` 解碼延遲壓縮 **`2.76×`** 至 **`740.4 µs/tok`** 且物理分流器 `measured_j` 降低 **`2.62×`** 至 **`2.160 J`**、將 `Apple M3 Ultra` 上 `Qwen3-8B` 延遲壓縮 **`2.55×`** 至 **`305.2 µs/tok`** 的自適應投機多詞元坍縮）、實現 `4.00×` 宿主機密度的六維正交資源疊加，以及跨物理機理基底合成），我們直至**第 8 與第 9 階段**在**五家矽晶片廠商及十餘種逐位精確的物理、神經形態、形式化與晶圓代工基底**上全面評估了液態矽：五廠商拜占庭法定多數（`Apple M3 Ultra` `Metal`、`AMD` `Zen 5` `Radeon 8060S` Vulkan + `Radeon Pro Vega 64` `Metal 3`、`NVIDIA` `Blackwell` `Jetson Thor`、`Qualcomm Dragonwing QCM6490` `Adreno 643` Vulkan + **第 12 執行基底** FastRPC `DMA-BUF` + `QNN v2.42.0 HTP V68` + `Hexagon v68` 達 **`19.92 µs/tok` = `50,201 tok/s`** 與 `65.15 µJ/tok` `reported_j` `48536faf…`，以及**第 5 家矽晶片廠商** `Intel Xeon W-2150B AVX-512` 達 `2.998 µs` 投機提交，其中 `resolve_bft_quorum_5` 可自愈 **`2` 路併發拜占庭矽損壞**）；裸機 `seL4 Microkit 2.1.0`（`Arm Cortex-M55`）；經**窮盡 $2^{64}$ 狀態 `.wasm` `QF_BV` 形式化等價性**（在 `17.4 ms` 內反駁隱藏分支 `x = 734,921,107` 的 `UNSAT` Miter AIG）證明的 `wasm32-wasip1` 及跨位元組序（`s390x`、`powerpc64`、`riscv64gc`、`armv7`、`riscv32imac`）膠囊；`SynSense Xylo SYNS65302` `CuBa-LIF` 脈衝神經網路（`SNN`，`b7ab533d…`）；`0` `DSP` 雙廠商 `FPGA` 位元流（**`177.71 MHz`** `Artix-7` 與 **`133.51 MHz`** `iCE40HX8K`）及窮盡 $2^{32}$ `SMT` `BMC`；以及在 **`SkyWater 130 nm`** `GDSII`（`sky130_fd_sc_hd`，`DRC = 0`，`LVS = 0`）外加 `100%`（`2,296 / 2,296`）`OpenRCX SPEF` 寄生網路（`6,583 fF`，`139,085 Ω`）上完成的**全晶片 `46,918` 個 MOSFET 版圖後 `ngspice 47` `BSIM4v4.5` `KLU` 連續時間模擬瞬態簽核**，嚴格證明 **`256 / 256` 個版圖後模擬輸出焊盤取樣值**與 `#![no_std]` Rust 逐位元一致（`498eb273…`，`NM_min = 539 mV`，`819 ps` `clk->out_valid`，`43 pJ/vec`，拓展了第 8 階段的 `38` 個單元與 `48 / 48` 個模擬位元 `57e064b2…`）。全部 **`20` 項無選擇公理 `Lean 4.36.0` 定理**（`0` 個 `sorry`，`0` 個 `Classical.choice`）與 **`6 / 6` 個 `Kani 0.68.0` 符號 Rust `MIR` 線束**均已完成機器檢驗。

**通俗闡釋**

1. 試圖透過緩慢的作業系統網路管道讓一群普通計算機偽裝成單顆硬連線矩陣晶片會慘敗（慢 `3.4×-40×`），因為跨越作業系統邊界複製和解包訊息所花的時間比數學計算本身還要長。
2. 液態矽不再模仿凍結的晶片版圖，而是直接改變數學運算元的形態並徹底消除作業系統的複製稅：新任務會自動編譯並自檢為微小的超高速核心（“液態磨核”）；在第 8 階段，由證偽器把關的 `1`-bit `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` 編譯器透過 `CEGIS` 第 2 趟修復攔截第 1 趟常量幻覺，並以 **`337 ns/查詢`**（`Apple M3 Ultra`，快 `86,997,466×`）和 **`1,259 ns/查詢`**（`NVIDIA Jetson AGX Thor`，**`TI INA238` 電源軌分流器 `measured_j` 降低 `4,999.8×`**）回答 `10,000` 條未見英語查詢，同時 `Titans` `LoRA` 在 `86.6-106.2 µs` 內線上自適應，`Qualcomm Dragonwing QCM6490` 透過 FastRPC `DMA-BUF` + `QNN HTP V68` + `Hexagon v68` 達到 **`50,201 tok/s`**（`19.92 µs/tok`）。
3. 在直至**第 8 與第 9 階段**橫跨**五家競爭矽晶片廠商**（`Apple`、`AMD`、`NVIDIA`、`Qualcomm` 與 `Intel Xeon W-2150B AVX-512`，配合 `resolve_bft_quorum_5` 自愈 `2` 路併發拜占庭損壞）、裸機 `seL4`、經全部 **$2^{64}$ 個狀態**證明的 `.wasm` 膠囊（`UNSAT` Miter AIG）、`SynSense Xylo SYNS65302` 脈衝神經形態晶片、雙廠商 `FPGA` 位元流，以及**包含 `46,918` 個 MOSFET 與 `2,296 / 2,296` 條 `OpenRCX SPEF` 寄生網路的 `SkyWater 130 nm` 全晶片版圖後 `ngspice 47` `KLU` 模擬瞬態簽核**（`256 / 256` 個輸出焊盤模擬取樣與 Rust 逐位元一致，`NM_min = 539 mV`，`819 ps`，`43 pJ/vec`）的實測中，所有基底均輸出完全相同的 `BLAKE3` 摘要（`0` 位元漂移），並由 **`20` 項無選擇公理 `Lean 4.36.0` 定理**與 **`6 / 6` 個 `Kani 0.68.0` 符號線束**背書。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與證據標籤

<ul id="terms">
<li>ASIC, CPU, GPU, NPU, TPU, LPU, RDU, IPU, DPU, QPU, SNN, MCU, FPGA, CGRA, SoC：專用積體電路、中央處理器、圖形處理器、神經網路處理器、張量處理器、語言處理器、可重構資料流單元、智慧處理器、資料處理器、量子處理器、脈衝神經網路、微控制器單元、現場可程式設計門陣列、粗粒度可重構陣列，以及片上系統</li>
<li>POSIX, VFS, TCP, UDP, HTTP, IP, WAN, LAN, RPC, IPC, ABI, API, CLI, UI, HTML, JSON：可移植作業系統介面、虛擬檔案系統、傳輸控制協議、使用者資料包協議、超文字傳輸協議、網際協議、廣域網、區域網、遠端過程呼叫、程序間通訊、應用程式二進位介面、應用程式程式設計介面、命令列介面、使用者介面、超文字標記語言，以及 JavaScript 物件表示法</li>
<li>ISA, ARM64, SIMD, SIMT, VLIW, MIMD, BSP, NoC, DMA, IOMMU, SMMU, VT, PMIC：指令集架構、64 位 Arm 架構、單指令多資料、單指令多執行緒、超長指令字、多指令多資料、整體同步並行、片上網路、直接記憶體訪問、輸入輸出記憶體管理單元、Arm 系統記憶體管理單元（`SMMUv3`）、面向定向 I/O 的虛擬化技術（`VT-d`），以及電源管理積體電路</li>
<li>SRAM, DRAM, HBM, UMA, DDR, LPDDR, ROM, XIP, CXL, RDMA, PCIe, OAM, NVSHMEM：靜態隨機存取記憶體、動態隨機存取記憶體、高頻寬儲存器（`HBM3e`）、統一記憶體架構、雙倍資料速率儲存器（`DDR5`、`LPDDR5`）、只讀儲存器、片內原地執行、計算快速鏈路（Compute Express Link）、遠端直接記憶體訪問、高速外設元件互連標準、開放加速器模組，以及 NVIDIA OpenSHMEM 通訊庫</li>
<li>CMOS, ReRAM, TCAM, DIMC, CPO, OFDMA, ICA, MPK, DSL, ILP, DP, GEMM, FLOPS, TOPS, ECC, SDC：互補金氧半導體、阻變隨機存取記憶體（`L-Si`）、三態內容定址儲存器、數字存內計算、共封裝光學、正交分頻多重進接、智慧計算架構（Intelligent Compute Architecture）、Mirage 持久核心（Mirage Persistent Kernel）、領域特定語言、整數線性規劃、動態規劃、通用矩陣乘法、每秒浮點運算次數、每秒萬億次運算、糾錯碼記憶體，以及靜默資料損壞</li>
<li>LLM, AI, HPC, FHE, KV, MLA, MoE, ONNX, MCP, WASM, WGSL, RADV, SPIR：大語言模型、人工智慧、高效能運算、全同態加密、鍵值注意力快取、多頭潛在注意力、混合專家模型、開放神經網路交換格式、模型上下文協議、WebAssembly、WebGPU 著色語言、Mesa Radeon Vulkan 驅動程式，以及標準可移植中間表示（`SPIR-V`）</li>
<li>WAIOS, SLS, ZC1, JOUARENA, CALM, ACI, CRDT, BFT, RRNS, LUT, LUT4, LUT6, BPW, MAC, T-MAC, HV, DAG：硬體不變作業系統基底（`waiOS`）、單級儲存、零複製第 1 版區段格式（`WAIOS-SLS-ZC1`，魔數 `WSLSZC01`）、崩潰原子能力記憶體區、邏輯單調性即一致性、結合律-交換律-冪等律半格性質、無衝突複製資料型別、拜占庭容錯、冗餘餘數系統、查詢表（`SIMD-LUT4`、`JouleBit-LUT6`）、每權重位元數、乘累加運算、三值查詢表乘累加、超維向量（`BinaryHV`），以及有向無環圖</li>
<li>PD, TCB, CDT, MCS, CapDL, EL0, CNTPCT, WLIQP2P1, WLIQCLU1, WLIQKV01, WAIOSZM1：保護域、可信計算基（或在 `seL4` 物件重定型語境下指執行緒控制塊）、能力派生樹、混合關鍵性排程、能力分佈語言、異常級別 0、Arm 物理計數器定時器暫存器（`CNTPCT_EL0`）、點對點零複製網格線格式魔數、四廠商叢集線格式魔數、解耦整數 `KV` 快取線格式魔數，以及零複製網格幀魔數</li>
<li>RTL, DFF, DSP, DSP48, DSP48E1, SB, MAC16, IDCODE, SLICE, LUTX, FFX, GDSII, PVT, STA, WNS, DRC, LVS, PDK, SMT, BMC, QF, BV, BTOR2, VCD, SBY, EQY, LSB, MSB, GGUF, LoRA, SLA, WASM32, RO, M55：暫存器傳輸級（`Verilog-2005`）、D 型觸發器、數字訊號處理器、Xilinx `DSP48`/`DSP48E1` 乘法器切片、Lattice `SB_MAC16` 硬核乘法器模組、聯合測試行動組（JTAG）矽識別碼、Xilinx Artix-7 邏輯資源（`SLICE_LUTX`、`SLICE_FFX`）、圖形資料系統 II 晶圓光掩模格式、工藝-電壓-溫度工業角包絡、靜態時序分析（`OpenSTA 2.7.0`）、最壞負裕量、設計規則檢查、版圖與原理圖一致性檢查、工藝設計套件（`sky130_fd_sc_hd`）、可滿足性模理論、有界模型檢驗、無量詞定寬位向量邏輯（`QF_BV`）、`BTOR2` 字級模型檢驗格式、值變化轉儲波形反例見證、SymbiYosys（`sby`）、基於 Yosys 的等價性檢驗（`eqy`）、最低有效位元組與最高有效位元組端序、GPT 生成統一格式量化權重容器（`Q4_K_M`、`Q1_0`）、低秩自適應（`PlasticMillCoreOverlay`）、服務級別協議、32 位 WebAssembly（`wasm32-wasip1`）、只讀記憶體許可權，以及 Arm `Cortex-M55` 微控制器核心</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, RTT, TTFT, QCM6490, FP32, FP16, FP8, BF16, FPU, Q24, ULP, SM, PASS, LIQ：`BLAKE3` 256 位密碼學雜湊、安全雜湊演算法（`SHA-256`）、macOS 混合核心（`XNU`）、Apple 活動監控單元能量計數器、執行平均功率限制片上能量計數器、Texas Instruments（`INA238` 精密數字功率監測器）、直流電、往返時延、首詞元延遲、Qualcomm `QCM6490` 邊緣 SoC、32 位/16 位/8 位浮點數、Brain Floating Point 16、浮點運算單元、有符號 40.24 定點環、末位單元精度、流式多處理器、驗證透過狀態，以及液態矽證偽器字首（`LIQ-F1` 至 `LIQ-F6`）</li>
<li>AMD, NVIDIA, AGX, WSE, HC1, CMU, CUDA, ROCm, HVM, ACF, UTF, POST, GET, KB, MB, GB, TB：Advanced Micro Devices、NVIDIA 加速計算、Jetson `AGX` 模組家族、Cerebras 晶圓級引擎（Wafer-Scale Engine）、Taalas `HC1` 掩模 ROM 推理晶片、卡內基梅隆大學、統一計算裝置架構、Radeon 開放計算平臺、高階虛擬機器（`HVM2`）、Enfabrica 加速計算織網（`ACF-S`）、Unicode 轉換格式（`UTF-8`）、HTTP `POST` 與 `GET` 方法、千位元組、兆位元組、吉位元組與太位元組</li>
</ul>

本研究中的每一項定量資料均攜帶明確的來源認識論標籤，且每一項能量資料均歸屬於四類嚴格正交的遙測等級之一（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`），絕不跨等級邊界相加：

| 標籤 | 認識論範圍 |
|---|---|
| **推演預測（Projection）** | 建立在明確陳述的擴充套件假設之上的前瞻性場景或解析界限 |
| **廠商報告（Company-reported）** | 由硬體或雲廠商宣告、未經獨立外部審計的吞吐量、能效或架構指標 |
| **監管備案（Filed）** | 經審計的公開監管或政府採購記錄中的法定披露資料 |
| **文獻報告（Literature / Reported）** | 外部研究者在其自身評估框架上發表的同行評審或預印本測量結果 |
| **實測（Measured）** | 來自可復現 Open Interface Engineering 產物（`Signed Provenance · Self-Checked`）的確定性執行軌跡、掛鐘計時或能量讀數。能量遙測嚴格區分 `measured_j`（外部物理電源軌分流器或板級功率感測器，例如 NVIDIA Jetson AGX Thor 上的 `TI INA238` 或 Qualcomm `QCM6490` 上的 `qcom-battmgr` `PMIC` 遙測）、`reported_j`（片上硬體能量計數器，例如 AMD Zen 5 上的 Linux `RAPL` + `amdgpu hwmon` 或 Apple Silicon 上的 `XNU AMU`）、`est_j`（顯式解析單位成本模型）以及 `unmetered`（`board_metered: false` 下的逐位精確性、週期計數或形式化核心證明） |

---

<div id="1-temporal-diagnosis--why-chip-imitation-over-legacy-operating-pipes-fails" class="anchor-alias" aria-hidden="true"></div>

## 1. 時態診斷：為何在傳統作業系統管道上模仿晶片註定失敗

過去五十年間的計算架構，按照其耦合數學意圖、作業系統狀態與矽晶片執行的方式，可劃分為三個截然不同的時態正規化 [1, 2]：

| 時態正規化 | 核心架構假設 | 代表性基底（`1970-2026`） | 結構性瓶頸 |
|---|---|---|---|
| **1 · 過去之過去（Past-Past）**（`1970-2015`） | 硬體是固定取指的“名詞”；持久狀態是扁平位元組檔案 | 馮·諾依曼指令取指、`POSIX` `VFS` 位元組流、單體 `C` 核心、廠商鎖定的 `ISA` 與 `GPU` 庫 | `90%-99%` 的矽晶片能量耗費在指令取指、暫存器/HBM 資料搬運以及高達 `22,029×-31,532×` 的 `POSIX` 冷反序列化稅上（`85.34-111.73 µs` 對比 `2.92-5.07 ns` 零複製繫結；`Measured` [2]） |
| **2 · 過去之現在（Past-Present）**（`2020-2026`） | 將傳統 `POSIX` 程序與 `TCP` 套接字包裹進分散式排程器或虛擬晶片模擬器 | 容器編排器、`GPU`-over-`IP` 墊片、多程序推理伺服器，以及第 1 階段協調器路由 `vSilicon` | 跨越 `20 µs` 的 `TCP` 套接字與宿主機 `JSON`/`RPC` 封幀去模仿片上脈動陣列連線，直接撞上通訊規避延遲下界，在稠密數學計算上落後原生 `ASIC` 矽晶片達 `3.4×-40×`（`Measured`） |
| **3 · 未來之現在（Future-Present）**（`Liquid Silicon`） | 計算是合流態射（`H_proc = 0`）；硬體專用化只是毫秒級的執行時躍遷 | `WAIOS-SLS-ZC1` 零複製區段、跨織網持久巨核心、執行時**液態磨核**、`seL4` 能力隔離，以及 $K = 4$ 因果投機 | 徹底消除傳統軟體序列化與核心啟動摩擦；僅受限於物理導線傳播速度、記憶體頻寬以及 Landauer / Margolus-Levitin 物理極限 [3, 4] |

<div id="11-candid-post-mortem-of-phase-1-virtual-silicon-2--9-wins-vs-3440-dense-deficit" class="anchor-alias" aria-hidden="true"></div>

### 1.1 第 1 階段虛擬矽的坦誠覆盤（`2 / 9` 勝出對比 `3.4×-40×` 稠密運算元劣勢）

Open Interface Engineering 虛擬矽研究的第 1 階段提出了一個典型的*“過去之現在”*問題：*由通用伺服器組成的叢集能否透過標準網路模仿十三類專用固態加速器（`TPU`、`LPU`、`WSE`、`RDU`、`QPU`、`SNN` 及相關架構）？*橫跨九個策略家族的實證基準測試給出了一個尖銳而富於啟示的分化結果（`Measured`）：

1. **第 1 階段 `vSilicon` 勝出之處（`2 / 9` 項策略）。** 在低糾纏量子線路模擬（`vQPU`）與稀疏事件驅動脈衝圖（`vSNN`）上，軟體定義的代數路由分別以 **`79,365×`**（`vQPU` 張量網路/態向量壓縮對比樸素稠密矩陣演化）和 **`1.1×`**（`vSNN` 事件跳過）擊敗了通用執行基線，原因在於演算法級稀疏性直接繞過了指數級冗餘或靜默神經元計算。
2. **第 1 階段 `vSilicon` 落敗之處（`7 / 9` 項稠密策略，落後 `3.4×-40×`）。** 每當第 1 階段試圖跨越協調器路由的 `TCP` 工作節點，在稠密 $O(N^2)$ 浮點矩陣乘法上模擬單片脈動陣列 `TPU` 或流式 `LPU` 時，其每瓦吞吐量與尾延遲便落後於原生矽晶片達 `3.4×` 至 `40×`。

這一失效機制受控於 Ballard、Demmel、Holtz 與 Schwartz [5] 建立的通訊規避下界。將維度為 $N$ 的分散式稠密通用矩陣乘法（`GEMM`）切分到各自持有容量為 $M$ 的本地高速儲存器的 $P$ 個處理器上，所需的最小頻寬字數 $W_{\text{min}}$ 與最小同步訊息數 $S_{\text{min}}$ 滿足：

$$
W_{\text{min}} = \Omega\!\left(\frac{N^3}{P\sqrt{M}}\right), \qquad S_{\text{min}} = \Omega\!\left(\frac{N^3}{P M^{3/2}}\right)
$$

在單片 `ASIC` 上，相鄰脈動單元之間的片上導線延遲處於亞納秒級（約 `0.1-0.5 ns`），每位元能耗僅為飛焦耳（femtojoule）量級。而在*“過去之現在”*的協調器路由 `POSIX` + `TCP` 迴圈上，每一條同步訊息都要承受約 `20 µs` 的核心套接字穿越延遲（導線延遲慢了 `40,000×`）、中心化協調器轉發、全域性 `BarrierSync` 停頓以及 `UTF-8`/`JSON` 或堆緩衝區複製。在緩慢的軟體管道之上模仿固定的稠密電路，絕無可能擊敗固定的稠密電路。

<div id="12-four-testable-hypotheses-for-the-phase-transition-to-liquid-silicon" class="anchor-alias" aria-hidden="true"></div>

### 1.2 邁向液態矽相變的四項可檢驗假設

**液態矽（Liquid Silicon）**將問題徹底反轉：它不再模仿凍結的晶片，而是將計算表達為一種無指令取指、逐位精確的態射（`H_proc = 0`），精準攻克固定矽晶片配搭傳統軟體時白白浪費 `90%-99.9%` 掛鐘延遲與能量的根源表面。我們在本文中按遞進順序檢驗四項可證偽假設（`H1` 至 `H4`）：

- **`H1`（零阻抗持久巨核心假設）：** 在持久駐留的 CPU/GPU SRAM 巨核心內部消除 `POSIX` 反序列化（`WAIOS-SLS-ZC1`）、CPU 到 GPU 啟動佇列以及中間 `HBM` 往返，可在保持跨廠商輸出 `0` 位元分叉（`H_proc = 0`）的同時，實現 `> 50×` 的端到端多正規化延遲提速。
- **`H2`（實時液態磨核固化假設）：** 在執行時將冷態神經或稠密軌跡蒸餾為經證偽器校驗的亞位元 `SIMD-LUT4` + 精確畢達哥拉斯蝶形**液態磨核**，無需重新流片即可在後續呼叫上實現 `> 30×` 的延遲與焦耳消耗雙降。
- **`H3`（“未來之現在”因果投機假設）：** 在上游輸入到達期間，於能力隔離的 `Cinder` 微焦耳子儲備內預先求值 $K = 4$ 條合流延續分支，可將有效提交延遲壓縮至 `5 µs` 以下，同時在 `WorldCommit` 回收時嚴格保持 `I1` 整數微焦耳守恆。
- **`H4`（合流四廠商法定多數與 6D 疊加假設）：** 將 Demmel `2.5D` 記憶體複製（訊息數削減 $c^{3/2}$ 倍）、`CALM` 並半格點對點狀態收斂（`0` 全域性屏障）與六維 `OFDMA` 資源放置相結合，可在 `0` 位元漂移下統一四家競爭晶片廠商（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`）與裸機 `seL4` 保護域，並在零重試下自愈任意單節點拜占庭故障。

![三時代架構對比示意圖：對比“過去之過去”的固定矽晶片與 POSIX 位元組流反序列化、“過去之現在”撞上 Demmel 延遲牆的 TCP 協調器晶片封裝層，以及融合 WAIOS-SLS-ZC1 2.92 ns 零複製區段、持久 SRAM 蝶形巨核心、實時液態磨核與 K=4 因果投機的“未來之現在”液態矽。](/figures/liquid-silicon/temporal-phase-transition.svg)

*圖 1. 從“過去之過去”（`POSIX` 位元組檔案 + 固定 `ISA`）與“過去之現在”（`TCP` 協調器晶片封裝層）向“未來之現在”液態矽（`waios-liquid`）演進的架構相變。另提供 [PNG 副本](/figures/liquid-silicon/temporal-phase-transition.png)。*

---

<div id="2-global-survey-of-adjacent-pioneers-and-structural-gaps" class="anchor-alias" aria-hidden="true"></div>

## 2. 鄰近先驅系統的全域性綜述與結構性缺口

在 2025 至 2026 年間，六個獨立的學術與工業譜系各自展示了與液態矽相關的單項物理要素，但每一條路線最終都止步於專有硬體一體機孤島、特殊晶圓製造工藝門檻或浮點數值漂移邊界：

| 技術譜系與代表性系統 | 已展示的能力（`Literature / Reported` 或 `Company-reported`） | 相對於液態矽的結構性邊界 |
|---|---|---|
| **執行時變形資料流矽晶片** - NextSilicon `Maverick-2`（`5 nm` `ICA`）[6] | 監控標準 C++/Python/HPC 二進位程式的實時執行遙測，並將熱點迴圈動態編譯為片上空間**磨核（Mill Cores）**，報告在 `< 50%` 功耗下實現最高 `6×-10×` 的 GPU 加速（`Company-reported`） | 侷限於單顆專有 `PCIe`/`OAM` 加速器裸片；無法橫跨異構 `Apple`/`AMD`/`NVIDIA`/`Qualcomm`/`MCU` 叢集執行，亦無法簽發經 `seL4` 能力認證的焦耳收據 |
| **無指令空間計算織網** - Efficient Computer `Electron E1` [7] | 將 C/C++ 編譯為生產者到消費者的空間資料流陣列塊，消除程式計數器與指令取指，報告相比標量嵌入式 CPU 降低 `100×-350×` 能耗（`Company-reported`） | 面向單顆靜態嵌入式空間晶片，而非在現有異構伺服器與邊緣 SoC 之上實施實時執行時固化 |
| **器件級“液態矽”** - Zha 與 Li（`L-Si` / `Meltrix` / `Re-Meltrix`）[8] | 在後 `CMOS` 器件層首次提出 *Liquid Silicon* 概念，利用單片三維 $\text{HfO}_2$ `ReRAM` 陣列使儲存單元在邏輯、儲存、佈線與 `TCAM` 之間原地變形（`Literature / Reported`） | 需要專門的 `ReRAM` 晶圓代工製造，無法作為軟體定義的虛擬織網直接執行在市售商用矽晶片之上 |
| **時分流水線虛擬化與硬連線 `ROM`** - `PipeRench` [9] 與 Taalas `HC1` [10] | `PipeRench` 透過逐週期條帶重配置虛擬化深度硬體流水線（`Literature / Reported`）；Taalas `HC1` 將 `Llama-3.1-8B` 權重蝕刻進掩模 `ROM` 矽片以實現約 `17,000 tok/s` 吞吐（`Company-reported`） | Taalas `HC1` 以**零流動性**（更換模型必須重新制作掩模流片）為代價展示了零取指專用化的物理上限；`PipeRench` 則侷限於單晶片 `CGRA` 條帶切換 |
| **持久 GPU 巨核心與分塊 DSL** - CMU `Mirage MPK` [11] 與 Stanford `ThunderKittens 2.0` [12] | `MPK` 利用裝置記憶體訊號量將多 GPU LLM 推理編譯為單個持久 GPU 巨核心（在同構 GPU 上比 `vLLM`/`SGLang` 快 `1.2×-6.0×`）；`ThunderKittens` 融合了 `16×16` SRAM 分塊運算元（`Literature / Reported`） | 侷限於資料中心 `CUDA`/`ROCm` 浮點軟體棧，缺乏跨廠商逐位精確性（`H_proc = 0`）、`seL4` DMA 隔離以及亞位元 `LUT` 固化能力 |
| **非對稱叢集編譯器與合流網路** - `Pathways` [13]、`Alpa` [14]、Lafont [15]、Taelin `HVM`/`Bend` [16] | `Alpa` 沿頻寬懸崖切分運算元內與運算元間並行；Lafont 的互動組合子（`1997`）與 `HVM` 建立了強 Church-Rosser 合流性（`0` 鎖、`0` 屏障）（`Literature / Reported`） | 缺乏零複製 `WAIOS-SLS-ZC1` 能力儲存、硬體分流器/計數器微焦耳守恆（`Cinder`），以及經驗證的四廠商 GPU/MCU 逐位一致性 |

<div id="21-rack-scale-optical-disaggregation-memory-fabrics-and-confluent-reduction" class="anchor-alias" aria-hidden="true"></div>

### 2.1 機架級光互連解耦、記憶體織網與合流歸約

除計算核心外，2025 至 2026 年間的三項基礎設施變革正在重塑軟體定義虛擬裸片跨物理機架所能定址的邊界：

1. **光中介層與共封裝光學（`CPO`）。** 諸如 Celestial AI 的 *Photonic Fabric* 與 Lightmatter 的 `Passage` 三維光中介層（聚合對分頻寬 `> 200 Tbps`，`Company-reported`）等系統拉平了機架級記憶體訪問延遲，使計算裸片得以與同封裝的 `HBM` 堆疊解耦。
2. **直接記憶體語義網路與以 `KV` 為中心的解耦架構。** `CXL.mem` 到乙太網橋接器（如報告在無頭 `DRAM` 池上將 `TTFT` 降低 `89.6%` 的 `Enfabrica ACF-S` `3.2 Tbps` 記憶體織網，`Company-reported`）、`KV` 快取解耦推理服務（`Mooncake` [17]），以及基於 `Thunderbolt` 的點對點異構 `RDMA` 叢集（`Exo` 級本地網格）共同表明：記憶體容量（`$/GB`）與矩陣算力吞吐（`$/TOPS`）無需再按僵化的單封裝固定比例捆綁採購。
3. **以強合流性徹底消除分散式鎖。** 在 Lafont 的互動組合子（Interaction Combinators）[15] 中，任何可計算函式均可歸約為三類節點（*構造子 Constructor*、*複製子 Duplicator* 與 *擦除子 Eraser*）上的局部重寫，並滿足**強 Church-Rosser 性質**：若狀態 $G$ 在一步內歸約為 $G_1$，同時在另一獨立步驟中歸約為 $G_2$，則兩條路徑至多再經一步即可重新匯合。當運算元圖被嚴格約束在精確整數環（`H_proc = 0`）與單調並半格狀態合併之上時，歸約順序絕不可能改變最終的 `BLAKE3` 摘要，從而允許分佈在 `Apple`、`AMD`、`NVIDIA` 與 `Qualcomm` 節點上的獨立計算分塊在零分散式鎖條件下併發求值。

綜合上述技術譜系，即可精準定位液態矽所填補的核心空白：在市售量產的 `Apple`、`AMD`、`NVIDIA`、`Qualcomm` 與 `Arm` 裸機矽晶片之上，以 `0` 位元確定性一致為前提，同時達成 *Taalas 式的零取指核心專用化*、*NextSilicon 式的實時執行時熱點固化*、*Mirage/ThunderKittens 式的零啟動開銷 SRAM 常駐*，以及 *Lafont/CALM 式的無鎖合流執行*。

---

<div id="3-six-physical-levers-of-the-liquid-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

## 3. 液態矽架構的六大物理槓桿

<div id="31-lever-1--collapsing-the-31532-deserialization-and-kernel-launch-tax" class="anchor-alias" aria-hidden="true"></div>

### 3.1 槓桿 1：擊穿 `31,532×` 反序列化與核心啟動稅

即便是一臺功耗高達數千瓦、執行傳統 `Linux + Python` 推理棧的加速器，在 `batch = 1` 場景下仍會將絕大部分掛鐘延遲消耗在宿主機到裝置的啟動佇列、`ioctl` 態切換、`POSIX` 檔案讀取以及中間 `HBM` 往返搬運上。液態矽將運算元直接作為經 `BLAKE3` 封存的不可變區段掛載於 `WAIOS-SLS-ZC1` 單級儲存（`WSLSZC01`）內部，在 Apple Silicon 上將 `41,824 B` 張量的冷繫結延遲從 `91.98 µs` 驟降至 **`2.92 ns`（提速 `31,532×`，堆記憶體分配為 `0` 位元組）**（`Measured` [2]）。分佈在 CPU 核心、`Metal`/`Vulkan` `WGSL` 工作組與 `seL4` 保護域上的持久分塊工作執行緒始終常駐於鎖頁環形緩衝區上，以亞微秒級的快取行或門鈴（doorbell）通知徹底取代核心啟動系統呼叫。

<div id="32-lever-2--algebraic-operator-morphing-simd-lut4--exact-pythagorean-givens-butterfly" class="anchor-alias" aria-hidden="true"></div>

### 3.2 槓桿 2：代數運算元變形（`SIMD-LUT4` + 精確畢達哥拉斯 Givens 蝶形變換）

液態矽並非在每一次稠密投影中暴力執行 $2N^2$ 次浮點乘累加運算，而是同時重塑運算元的代數複雜度及其位寬表示：

$$
G_{\text{alg}}(N) = \underbrace{\frac{2N^2}{3N\log_2 N}}_{\text{Butterfly vs. Dense } (227.56\times \text{ at } N = 4096)} \times \underbrace{\frac{16\text{ bits}}{0.461\text{ BPW}}}_{\text{WAIOS SIMD-LUT4 } (34.71\times \text{ bandwidth})} \times \underbrace{\frac{O(N)}{O(1)}}_{\text{BinaryHV Associative Recall}}
$$

為了在 `Metal`、`RADV Vulkan`、`NVIDIA Vulkan`、`Turnip Adreno Vulkan` 與裸機 `no_std` CPU 之間嚴格保證**跨廠商 `0` 位元漂移（`H_proc = 0`）**，徹底杜絕超越三角函式（`sin`/`cos` 的 `ULP` 舍入差異）引發的數值分叉，`ExactButterflyOperator` 將結構化正交混合嚴格限定在滿足 $a^2 + b^2 = c^2$ 的**八組規範整數畢達哥拉斯 Givens 三元組** $(a, b, c) \in \{(3,4,5), (4,3,5), (5,12,13), (12,5,13), (8,15,17), (7,24,25), (20,21,29), (9,40,41)\}$ 之上。對於任意整數對 $(x, y) \in \mathbb{Z}^2$，未縮放 Givens 對映 $(u, v) = (ax - by,\; bx + ay)$ 在整數環 $\mathbb{Z}$ 上嚴格滿足精確的二次 $L_2$ 範數保持：

$$
u^2 + v^2 = (ax - by)^2 + (bx + ay)^2 = (a^2 + b^2)(x^2 + y^2) = c^2(x^2 + y^2)
$$

在 `liquid_butterfly.wgsl` 內部，一個 `512 × 512` 的三值 `T-MAC` 投影與全部 $\log_2(512) = 9$ 層畢達哥拉斯 Givens 蝶形變換被融合進單次 GPU 計算派發中，全程在片上工作組 `SRAM`（`var<workgroup> smem: array<i32, 512>`）內部完成運算，實現了 **`0` 次中間 `HBM` 或 `DRAM` 往返**。

<div id="33-lever-3--live-runtime-solidification-into-liquid-mill-cores" class="anchor-alias" aria-hidden="true"></div>

### 3.3 槓桿 3：向“液態磨核”的實時執行時固化

透過將執行時熱點專用化與確定性向下編譯（`waios-compile` + `ib_vsilicon::Composer`）融為一體，冷態或新穎任務僅在高容量稠密路徑上執行一次（能耗為 $E_{\text{cold}}$）；隨後執行時自動提取確定性運算元軌跡，編譯出緊湊的 `SIMD-LUT4` + `ExactButterflyOperator` **液態磨核**（蒸餾能耗為 $E_{\text{distill}}$），對照留出見證樣本（held-out witnesses）驗證行為後置條件證偽器，並以原子方式掛載生成的 `WAIOS-SLS-ZC1` 區段。在 $N \ge 2$ 次呼叫（$N = n_{\text{tail}} + 2$）上，只要滿足下式，累積能耗便嚴格優於靜態稠密執行：

$$
E_{\text{cold}} + E_{\text{distill}} + (N - 1)\,E_{\text{mill}} < N \cdot E_{\text{cold}} \iff E_{\text{distill}} + (N - 1)\,E_{\text{mill}} < (N - 1)\,E_{\text{cold}}
$$

<div id="34-lever-4--future-present-causal-speculation-and-demmel-25d-confluence" class="anchor-alias" aria-hidden="true"></div>

### 3.4 槓桿 4：“未來之現在”因果投機與 Demmel `2.5D` 合流

物理電磁波傳播遵循 $v \approx 2 \times 10^8\text{ m/s}$（在光纖中約為 `5 µs/km`），這使得遠端雲端 `ASIC` 呼叫不可避免地揹負 `40-250 ms` 的廣域往返延遲。液態矽透過**“未來之現在”因果投機**在本地徹底掩蔽上游到達延遲：

1. **能力受限的 $K = 4$ 分支預求值。** 當部分詞元、感測器幀或 `/v1/liquid/prefill` 上下文流位元組仍在流式傳輸途中時，執行時將根 `Cinder` 微焦耳儲備 $R_0$ 細分至 $K = 4$ 個隔離的投機沙箱（$4g \le R_0$），預先求值機率最高的前 $K$ 條合流延續分支（實際消耗 $s_0, s_1, s_2, s_3 \le g$）。
2. **`WorldCommit` 指標交換與精確 `I1` 回收。** 當最終觸發訊號到達時，若延續分支 $k^*$ 命中，提交操作便簡化為納秒級的 `WAIOS-SLS-ZC1` 能力控制代碼交換（端到端提交僅需 `1.58-4.61 µs`）；與此同時，未被選中的投機記憶體區執行清零擦洗（`zero_and_free`），未消耗的微焦耳全額退回根儲備：

$$
R_{\text{final}} + \sum_{k=0}^{3} s_k = \left(R_0 - 4g + \sum_{k=0}^{3}(g - s_k)\right) + \sum_{k=0}^{3} s_k = R_0
$$

3. **Demmel `2.5D` 複製 + `CALM` 半格網格。** 在多節點叢集上，將內容按 `BLAKE3` 定址的不可變 `SLS` 區段複製到 $c$ 個富記憶體節點上，可將同步訊息數量削減 $c^{3/2}$ 倍（$c = 4 \implies 8\times$ 訊息縮減 [5]），同時點對點 `WLIQP2P1` 狀態更新透過滿足結合律、交換律與冪等律（`ACI`）的 `CALM` 半格（`calmMax` [18]）合併，全程實現 **`0` 次協調器跳數與 `0` 道全域性屏障**。

<div id="35-levers-5--6--six-dimensional-ofdma-superimposition-virtual-foundry-and-cross-physics-composition" class="anchor-alias" aria-hidden="true"></div>

### 3.5 槓桿 5 與 6：六維 `OFDMA` 疊加、虛擬晶圓廠與跨物理基底合成

獨佔式整卡 GPU 分配在記憶體頻寬受限階段會讓多達 `80%` 的計算單元處於閒置擱淺狀態。液態矽將每一個工作負載 $w$ 與每一臺物理宿主機 $h$ 建模為六維非負資源向量：

$$
\mathbf{r}(w) = \bigl(r_{\text{comp}},\, r_{\text{bw}},\, r_{\text{cap}},\, r_{\text{net}},\, r_{\text{joule}},\, r_{\text{therm}}\bigr) \in \mathbb{R}_{\ge 0}^6
$$

每當互補的虛擬分塊佔據正交的資源子空間時（例如將計算密集的 `ExactButterflyOperator` 分塊、記憶體容量受限的 `10,000` 位 `BinaryHV` 聯想召回分片與網路受限的 `WLIQP2P1` 流水線協同排程），`OFDMA` 放置引擎即可在嚴格遵守單機熱包絡與微焦耳能量包絡的前提下，將 `24` 個虛擬加速器分塊緊密裝入 `6` 臺物理宿主機（實現 **`4.00×` 宿主機密度**）：

$$
\forall h \in \{1, \dots, 6\}, \quad \sum_{w \in \mathcal{A}(h)} \mathbf{r}(w) \preceq \mathbf{C}(h)
$$

系統架構師還可直接呼叫**虛擬晶圓廠（Virtual Foundry，`Composer::search`）**，在 `397-803 µs` 內掃描 `33,600` 組候選 `(Operator, PrecisionRing, BridgeLevel)` 三元組，並在 **`1.08-2.80 µs`** 內“流片”生成一顆複合虛擬裸片（`IS-Hyperion-X1-Liquid`，有效算力達 `17,152` `TOPS`，融合亞位元 `LUT` 核心、畢達哥拉斯蝶形單元、聯想 `BinaryHV` 記憶體池、`vQPU` 態向量切片與 `seL4` 能力門檻）。沒有任何一家實體半導體晶圓廠能夠把 `0 pJ` 形式化能力門檻、`1 TB` 一致性聯想 `UMA` 記憶體池、`0.461 BPW` `SIMD-LUT4` 權重庫、融合 `WGSL` 工作組著色器與硬體簽名的 Kulisch 微焦耳賬本單片光刻在同一塊物理掩模版（reticle）上；而液態矽則將它們合成為同一顆無指令虛擬裸片。

<div id="36-zero-retry-fault-healing-rrns-six-moduli-code--3-of-4-byzantine-quorum" class="anchor-alias" aria-hidden="true"></div>

### 3.6 零重試故障自愈（`RRNS` 六模數編碼 + `3-of-4` 拜占庭法定多數）

要在缺乏資料中心級糾錯碼記憶體（`ECC`）的異構消費級、邊緣端與工作站節點上可靠執行，必須同時對單通道 `SRAM` 位元翻轉與節點靜默資料損壞（`SDC`）提供確定性防護：

1. **節點內 `RRNS` 單週期故障定位。** 標量累加器與控制標籤採用六組兩兩互素的模數 $\mathcal{M} = \{251, 253, 255, 256\} \cup \{241, 247\}$ 進行編碼，在覆蓋四通道動態範圍 $M_{\text{data}} = 251 \times 253 \times 255 \times 256 = 4{,}145{,}475{,}840$ 的同時，利用兩個冗餘校驗模數（`241`、`247`）在單趟掃描內定位並自愈任意單個受損餘數通道（`0` 次重試）。
2. **跨廠商 `3-of-4` `BFT` 摘要法定多數。** 由於全部四家矽晶片廠商均嚴格滿足 `H_proc = 0`（`d_Apple = d_AMD = d_NVIDIA = d_Qualcomm = d^*`），確定性選擇器 `bftQuorum4(d_0, d_1, d_2, d_3)` 在至多一個廠商節點遭遇任意拜占庭故障或靜默資料損壞時，均可精確恢復 `some d^*`：

$$
\forall d^*, r \in \mathbb{N}, \quad \operatorname{bftQuorum4}(r, d^*, d^*, d^*) = \operatorname{bftQuorum4}(d^*, r, d^*, d^*) = \operatorname{bftQuorum4}(d^*, d^*, r, d^*) = \operatorname{bftQuorum4}(d^*, d^*, d^*, r) = \operatorname{some}(d^*)
$$

傳統浮點叢集根本無法跨晶片廠商執行精確的雜湊摘要表決，因為哪怕硬體完全無故障，`1-4 ULP` 的浮點舍入差異也會讓每家廠商的輸出雜湊彼此不同。

---

<div id="4-choice-free-lean-4360-mechanization-and-bare-metal-sel4--cortex-m55-containment" class="anchor-alias" aria-hidden="true"></div>

## 4. 無選擇公理 `Lean 4.36.0` 機械化證明與裸機 `seL4` / `Cortex-M55` 隔離遏制

<div id="41-thirteen-constructive-theorems-liquidsiliconbutterflyandspeculativecinderlean" class="anchor-alias" aria-hidden="true"></div>
<div id="41-twenty-constructive-theorems-and-six-kani-0680-symbolic-rust-mir-harnesses" class="anchor-alias" aria-hidden="true"></div>

### 4.1 二十項構造性定理（`Lean 4.36.0`）與六個符號驗證線束（`Kani 0.68.0`）

橫跨第 3 至第 9 階段，`waios-liquid`（`#![no_std]`，`#![forbid(unsafe_code)]`）的每一項代數、熱力學、容錯、線上可塑性、解耦 `KV` 切分、門級 `Verilog-2005`、零 `DSP` `II = 1` `ASIC` 流水線、跨位元組序線格式雙射、自適應投機多詞元坍縮、`BSIM4v4.5` / 版圖後 `SPEF` 模擬噪聲容限、`Bonsai-1.7B-Q1_0 -> WAIOS-SLS` 編譯器 `CEGIS` 修復、五廠商拜占庭法定多數（`resolve_bft_quorum_5`）、$2^{64}$ 狀態 `.wasm` 等價性及神經形態 `CuBa-LIF` 對等不變式，均已在 `Lean 4.36.0`（`WaiosProofs/LiquidSiliconButterflyAndSpeculativeCinder.lean`，`0` 個 `sorry`、`0` 個 `Classical.choice`、`0` 個 `Quot.sound`）中透過 **`20` 項無選擇公理定理**並配合 **`6 / 6` 個 `Kani 0.68.0` 符號 Rust `MIR` 線束**完成構造性驗證：

| 定理識別符號 | 經 `Lean 4.36.0` 驗證的形式化命題 | 公理足跡 |
|---|---|---|
| `pythagorean_rotations_all_eight_exact` | 全部 `8` 組規範 Givens 三元組 `(3,4,5)..(9,40,41)` 精確滿足 `a^2 + b^2 = c^2` | `[]`（`0` 條公理） |
| `pythagorean_givens_norm_exact` | $\forall a,b,c,x,y \in \mathbb{Z}$, $a^2+b^2=c^2 \implies (ax-by)^2 + (bx+ay)^2 = c^2(x^2+y^2)$ | `[propext]`（`0` 選擇公理） |
| `butterfly_4096_and_demmel_25d_dominance` | 在 $N=4096$ 下，`ExactButterflyOperator` 僅需 `147,456` 次運算，對比稠密矩陣的 `33,554,432` 次（削減 `> 227×`）；$c=4$ `2.5D` 將 `800` 條同步訊息降至 `100` 條（`8×`） | `[]`（`0` 條公理） |
| `speculative_cinder_worldcommit_and_millcore_dominance` | 橫跨 $K=4$ 投機 `WorldCommit` 回收的精確 `I1` 守恆 `rootFinal + spentTotal = root0`，以及嚴格的磨核能量優勢 | `[propext]`（`0` 選擇公理） |
| `calm_semilattice_aci_zero_barrier` | `Nat` 上的 `calmMax` 滿足結合律、交換律與冪等律（`ACI`），保證在任意資料包亂序/重複下無鎖收斂 | `[]`（`0` 條公理） |
| `rrns_six_moduli_pairwise_coprime_and_range` | `{241, 247, 251, 253, 255, 256}` 的全部 `15` 個模數對均滿足 $\gcd = 1$（覆蓋 `4,145,475,840` 動態範圍） | `[]`（`0` 條公理） |
| `bft_four_vendor_quorum_heals_any_single_fault` | `bftQuorum4` 在 `0` 次重試下自愈任意單個惡意或靜默資料損壞的廠商槽位（`detected_byzantine_slot = 2`） | `[propext]`（`0` 選擇公理） |
| `thermodynamic_heterogeneous_router_strictly_dominates_static` | 阻抗匹配的 `SLA` 路由（橫跨 `100` 個 `SLA` 請求叢集總能耗 `2.56 J` 對比 `AMD Zen 5` 靜態執行的 `4.10 J`，焦耳降低 `1.60×`）嚴格優於任何單一靜態宿主機 | `[]`（`0` 條公理） |
| `plastic_lora_overlay_i64_headroom_and_rollback_exact` | 線上 `Titans` 整數 `LoRA` 疊加層的最壞情況累加器值 `68,182,605,824 < i64::MAX`（留有 `> 1.35 × 10^8×` 安全裕度），且支援精確 `O(1)` Cinder 回滾至只讀基座矽 | `[]`（`0` 條公理） |
| `disaggregated_prefill_decode_kv_split_exact` 與 `verilog_rtl_ternary_pe_matches_software_exact` | 跨廠商解耦 `WLIQKV01` `Prefill -> Decode` `KV` 切分與單片執行逐位相等，且 `5` 級流水線 `Verilog-2005` `liquid_silicon_pe` 與 Rust 黃金參考算術完全一致 | `[propext]`（`0` 選擇公理） |
| `speculative_draft_verify_lossless_and_latency_dominance` | 無損 $K = 4$ 投機起草-驗證相對於序列解碼的詞元/`KV` 嚴格等價性，以及 `Titans` 自適應將接受率拉昇至 `100%` 後的嚴格延遲優勢 | `[]`（`0` 條公理） |
| `canonical_le32_wire_bijection_endian_invariant` | 規範小端序 `le32` `WAIOS-SLS-ZC1` 線格式編碼在 `{32-bit, 64-bit} × {LSB, MSB}` 宿主機（`s390x`、`powerpc64`、`riscv64gc`、`armv7`、`riscv32imac`、`wasm32`）之間構成位元組序不變的精確雙射 | `[propext]`（`0` 選擇公理） |
| `pipelined_ii1_ternary_asic_cycle_and_zero_dsp_dominance` | `3` 級流水線 `II = 1` 的 `liquid_mill_asic_pe` 在使用 `0` 個 `DSP` 乘法器模組（`0` 個 `DSP48E1`、`0` 個 `SB_MAC16`）下以 $B + 2$ 個週期完成 $B$ 組向量處理，並與軟體參考通道完全一致 | `[propext]`（`0` 選擇公理） |
| `ngspice_bsim4_noise_margin_and_postlayout_spef_pad_exact` *（定理 14-15）* | `BSIM4v4.5` 模擬噪聲容限保持 `0` 禁區違例（`27 °C`/`1.80 V` 下 `NM_min = 540 mV`，`100 °C`/`1.62 V` 下 `486 mV`，版圖後 `SPEF` 下 `539 mV`），且 `46,918` 個 MOSFET 的 `256 / 256` 個輸出焊盤取樣與參考值完全一致（`498eb273…`） | `[]` / `[propext]`（`0` 選擇公理） |
| `bonsai_cegis_pass2_repair_and_qcm6490_htp_dmabuf_parity` *（定理 16-17）* | `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` 編譯器證偽器拒絕第 1 趟常量幻覺，認證未見查詢上的 `CEGIS` 第 2 趟修復，並在 `QCM6490` FastRPC `DMA-BUF` + `QNN HTP V68` 上保持精確對等（`48536faf…`） | `[propext]`（`0` 選擇公理） |
| `resolve_bft_quorum_5_double_fault_and_wasm64_xylo_snn_exact` *（定理 18-20 + `6 / 6` `Kani 0.68.0` 線束）* | `resolve_bft_quorum_5` 在 `5` 家廠商（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`、`Intel`）之間自愈任意 `2` 路併發拜占庭損壞，`QF_BV` Miter AIG 證明 $2^{64}$ 狀態 `.wasm` 等價性（`UNSAT`），且 `SynSense Xylo SYNS65302` `CuBa-LIF` 保持逐位對等（`b7ab533d…`），由 `6 / 6` 個 `Kani 0.68.0` 符號 `MIR` 線束背書 | `[propext]`（`0` 選擇公理） |

<div id="42-cold-booted-bare-metal-sel4-microkit-210-aarch64-unknown-none-and-arm-cortex-m55" class="anchor-alias" aria-hidden="true"></div>

### 4.2 冷啟動裸機 `seL4 Microkit 2.1.0`（`aarch64-unknown-none`）與 `Arm Cortex-M55`

為驗證液態矽完全不需要 `POSIX` 執行時、動態堆分配器或特權可寫共享記憶體，我們將未經任何修改的 `#![no_std]` `waios-liquid` crate 直接交叉編譯至四個受限裸機目標（`riscv32imac-unknown-none-elf`、`wasm32-wasip1`、`thumbv8m.main-none-eabi` 與 `aarch64-unknown-none`），並在 `seL4 Microkit 2.1.0` 內部完成了冷啟動驗證（`crates/waios-liquid/baremetal/verify_baremetal.sh`，`Measured`）：

- **`Arm Cortex-M55` 韌體（`thumbv8m.main-none-eabi`）：** 在 `#![forbid(unsafe_code)]` 約束下乾淨編譯為 `5,942,740 B` 的靜態嵌入式庫歸檔（`libliquid_fw.a`）。
- **`seL4 Microkit 2.1.0` 雙保護域虛擬機器監控器映象（`loader.img`，`9,253,036 B`，`1,780` 個靜態 `CapDL` 物件）：** 同時引導 `liquid_root_pd`（`priority = 200`）與一個**持有零個可寫共享記憶體對映**（在 `2,880 B` 的 `WAIOS-SLS-ZC1` 區段上僅具 `perms = "r"` 只讀許可權）的被動保護域 `liquid_mill_pd`（`priority = 252`）。透過同步 `MCS` `microkit_ppcall`（耗時 `240,750` 個 `CNTPCT_EL0` 時鐘滴答）呼叫時，`liquid_mill_pd` 執行 `SIMD-LUT4` + `ExactButterflyOperator` 並返回 `BLAKE3` 摘要 `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966`，與使用者態 macOS 和 Linux 宿主機逐位元完全一致（`matches_userspace_bit_exact = true`）；與此同時，`Sel4UntypedArena` 的 `revoke_cdt_and_zeroize` 徹底擦洗全部 `5,696` 個頁框位元組（殘餘非零位元組為 `0`），且 `IommuSkyTensorTable` 嚴格阻斷一切惡意寫入與越界 `DMA` 讀取。

---

<div id="5-four-vendor-empirical-evaluation-across-apple-amd-nvidia-and-qualcomm" class="anchor-alias" aria-hidden="true"></div>

## 5. 橫跨 `Apple`、`AMD`、`NVIDIA` 與 `Qualcomm` 的四廠商實證評估

我們在四種物理硬體架構上全面評估了完整的 `waios-liquid` 基準測試套件（伺服器/工作站宿主機執行 `1,000` 次迭代，`1.65 W` 的 `QCM6490` 邊緣矽晶片執行 `500` 次迭代）、實時跨節點 `WLIQP2P1` 瞬移、相容 OpenAI 的 HTTP 閘道器自動固化，以及同步 `4` 廠商叢集法定多數（`Measured`，`Signed Provenance · Self-Checked`）：

1. **`Apple M3 Ultra`（`build`）：** `ARM64` + `Apple Metal` GPU + `XNU AMU` 片上能量計數器（`reported_j`）。
2. **`AMD Zen 5`（`fw2`）：** `x86_64` + `AMD Radeon 8060S`（`RADV Vulkan`）+ `Linux RAPL` 與 `amdgpu hwmon` 計數器（`reported_j`）。
3. **`NVIDIA Jetson AGX Thor`（`thor`）：** `ARM64` + `Blackwell` GPU（`Vulkan 595.78`）+ 外部 `TI INA238` 直流電源軌分流器（`measured_j`）。
4. **`Qualcomm QCM6490`（`Particle Tachyon`）：** `ARM64`（`Kryo 670`）+ `Adreno 643`（`Mesa Turnip Vulkan 1.3`）+ `qcom-battmgr` `PMIC`（`1.65 W` 功耗包絡，`measured_j`）。

![雙面板實證結果示意圖。左面板：聯合 Apple M3 Ultra Metal、AMD Radeon 8060S RADV Vulkan、NVIDIA Jetson Thor Blackwell Vulkan、Qualcomm QCM6490 Adreno 643 Turnip Vulkan 與裸機 seL4 Microkit 2.1.0 的四廠商聯邦叢集法定多數，4 節點總掛鐘耗時 89.74 ms，生成完全一致的 BLAKE3 摘要 75c803d6... 與 c8a89b2d...。右面板：橫跨“未來之現在” K=4 因果投機、5 正規化持久巨核心與實時液態磨核固化的延遲與硬體能耗降幅，嚴格分離 measured_j 與 reported_j。](/figures/liquid-silicon/four-vendor-megakernel-and-millcore.svg)

*圖 2. 左：在融合工作組 SRAM 的 `512 × 512` `batch = 64` `T-MAC + 9 層蝶形變換`（`75c803d6...`）及 `128 × 128` 磨核（`c8a89b2d...`）上達成的四廠商同步 CPU/GPU + 裸機 `seL4` 法定多數（`H_proc = 0`）。右：將 `TI INA238` / `PMIC` 的 `measured_j` 與 `XNU AMU` 及 `Linux RAPL` 的 `reported_j` 保持嚴格正交的逐宿主機延遲與能耗比值。另提供 [PNG 副本](/figures/liquid-silicon/four-vendor-megakernel-and-millcore.png)。*

<div id="51-multi-host-benchmark-telemetry-h1-to-h4-verification" class="anchor-alias" aria-hidden="true"></div>

### 5.1 多宿主機基準測試遙測（`H1` 至 `H4` 驗證）

| 演示專案與指標 | `Apple M3 Ultra`（`AMU` `reported_j`） | `AMD Zen 5`（`RAPL` `reported_j`） | `NVIDIA Jetson Thor`（`INA238` `measured_j`） | `Qualcomm QCM6490`（`PMIC` `measured_j`） | 跨廠商 `BLAKE3`（`H_proc = 0`） |
|---|---|---|---|---|---|
| **1 · “未來之現在”提交（`K = 4`，`H3`）** | **`3.85 µs`**（`8.2 µJ/op` `reported_j`） | **`3.45 µs`**（`400 µJ/op` `reported_j`） | **`3.79 µs`**（`225 µJ/op` `measured_j`） | **`4.61 µs`**（相比冷態快 `21.72×`） | `2b27c5fbaa181c67...`（**4/4 完全精確**） |
| **對比本地響應式 / `45 ms` 雲端 WAN** | `14.58×`（`17.76×` J）/ **`11,679×`** | `14.79×`（`10.10×` J）/ **`13,055×`** | `23.40×`（`16.80×` J）/ **`11,886×`** | `21.72×`（`13.90×` J）/ **`9,770×`** | `I1` 嚴格守恆；已擦洗 `3,000` 條分支 |
| **2 · 持久 5 正規化巨核心（`H1`）** | **`27.32 µs/趟`**（`100 µJ` `reported_j`） | **`39.38 µs/趟`**（`3.11 mJ` `reported_j`） | **`53.62 µs/趟`**（`2.35 mJ` `measured_j`） | **`71.55×` 提速** | `8bf11de97ca9332a...`（**4/4 完全精確**） |
| **對比碎片化軟體棧（`JSON` + 屏障）** | **快 `114.74×`** / 焦耳低 `123.70×` | **快 `81.17×`** / 焦耳低 `65.70×` | **快 `77.80×`** / **`measured_j` 低 `76.20×`** | **快 `71.55×`** / **`measured_j` 低 `61.65×`** | `0` `JSON` · `0` 系統呼叫 · `0` 屏障 |
| **`2048` 維蝶形對比稠密 $O(N^2)$** | `19.6 µs` 對比 `2,975 µs`（**`151.55×`**） | `118.8 µs` 對比 `1,712 µs`（**`14.40×`**） | `86.9 µs` 對比 `5,024 µs`（**`57.80×`**） | `0` 位元 `Int` Givens 精確性 | 焦耳消耗降低 `14.50×-78.85×` |
| **3 · 固化液態磨核（`H2`）** | **`25.99 µs`**（**`53.00×`**，`39.68×` J） | **`30.94 µs`**（**`33.14×`**，`33.30×` J） | **`50.70 µs`**（**`47.60×`**，**`42.10×` `measured_j`**） | **`44.06×` 提速**（**`50.10×` `measured_j`**） | `886f9f5a5814cdd7...`（**4/4 完全精確**） |
| **4 · 6D `OFDMA` + `CALM` 網格（`H4`）** | `4.00×` 密度 · `200/200` `CALM` | `4.00×` 密度 · `200/200` `CALM` | `4.00×` 密度 · `200/200` `CALM` | `4.00×` 密度 · `200/200` `CALM` | `39ed1afce9cc10b3...`（**4/4 完全精確**） |
| **5 · 虛擬晶圓廠（`IS-Hyperion-X1`）** | **`1,584 ns`**（`397 µs` 掃描 `33.6k`） | **`1,082 ns`**（`510 µs` 掃描 `33.6k`） | **`2,796 ns`**（`803 µs` 掃描 `33.6k`） | **`1,614 ns`** 流片掛載 | `8d3cf0aff7c26397...`（**4/4 完全精確**） |

<div id="52-simultaneous-four-vendor-gpu-wgsl-quorum-and-drop-in-http-gateway" class="anchor-alias" aria-hidden="true"></div>

### 5.2 四廠商同步 GPU `WGSL` 法定多數與即插即用 HTTP 閘道器

透過外發 `WLIQCLU1` 隧道（`waios liquid-cluster-hub` + `waios liquid-cluster-worker`，`results/liquid_cluster_4vendor_quorum.json`）將全部四個物理節點同時互聯，僅用 **`89.74 ms` 總掛鐘時間**即完成了四廠商並行執行、`Ed25519` 密碼學硬體收據驗證以及 `3-of-4` `BFT` 法定多數封存（`Measured`）：

- **融合片上 `SRAM` 的 GPU `WGSL` 巨核心（`512 × 512`，`batch = 64`，輸出 `32,768` 個 `i32`）：** `AMD Radeon 8060S`（`RADV Vulkan`，單機耗時 `193.50 µs` = `3.02 µs/向量`，叢集模式下實現最高 **`46.29×` GPU 提速**）、`NVIDIA Jetson Thor`（`Blackwell Vulkan 595.78`，`702.00 µs`，**`28.44×`**）、`Apple M3 Ultra`（`Metal`，`655.92 µs`，**`10.51×`**）與 `Qualcomm Adreno 643`（`Turnip Vulkan 1.3`，**相比 `Kryo 670` CPU 提速 `8.66×`**）全部輸出了**完全相同的 256 位 `BLAKE3` 摘要** `75c803d6c118a46ff6983589f1f896850f2a969da32ec10fe57000095b272639`。
- **跨節點 `WAIOS-SLS-ZC1` 瞬移與 `seL4` 對等一致性（`128 × 128` 磨核）：** 橫跨 `Zen 5 -> M3 Ultra`、`Jetson Thor -> M3 Ultra` 與 `QCM6490 -> M3 Ultra` 點對點流式傳輸 `172,640 B` 的零複製 `WSLSZC01` 區段，全程分配了 `0` 位元組權重堆記憶體，並使全部四家晶片廠商外加裸機 `seL4` `liquid_mill_pd` 統一收斂至 `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966`。
- **即插即用 OpenAI 相容 HTTP 閘道器（`waios liquid-gateway`）：** 冷態 `/v1/chat/completions` 呼叫（`M3 Ultra` 上為 `1,328.0 µs`，`Zen 5` 上為 `966.8 µs`）自動蒸餾並透過證偽器校驗生成常駐磨核（一次性編譯耗時 `47.74 ms` / `59.14 ms`），將後續熱態 HTTP 完成請求加速至 **`28.38 µs`（在 `M3 Ultra` 上快 `45.63×`）**與 **`44.36 µs`（在 `Zen 5` 上快 `21.79×`）**；而配合 `/v1/liquid/prefill` + `/v1/chat/completions` 的投機提交更在 **`1.58 µs`（快 `818.06×`）**與 **`2.35 µs`（快 `412.27×`）**內完成解析，並附帶經簽名的 `X-Liquid-Output-Blake3` 響應頭。

<div id="53-end-to-end-http-gateway-lifecycle-trace-cold---distill---mill-core---speculative-commit" class="anchor-alias" aria-hidden="true"></div>

### 5.3 端到端 HTTP 閘道器生命週期軌跡（`Cold -> Distill -> Mill Core -> Speculative Commit`）

表 5.3 記錄了橫跨 `Apple M3 Ultra`（`results/liquid_gateway_m3_ultra.json`）與 `AMD Zen 5`（`results/liquid_gateway_zen5_fw2.json`）實測的完整六階段 HTTP 躍遷序列：

| 階段與 HTTP 端點 | `X-Liquid-Mode` 響應頭 | `Apple M3 Ultra` 引擎延遲與 `AMU` `reported_j` | `AMD Zen 5` 引擎延遲與 `RAPL` `reported_j` | 跨 ISA `X-Liquid-Output-Blake3` |
|---|---|---|---|---|
| **1 · `POST /v1/chat/completions`** *(冷態 #1)* | `cold_dense_solidify` | `1,328.0 µs` | `966.8 µs` | `cb3dc0a1...`（**完全精確**） |
| **2 · `POST /v1/chat/completions`** *(自動蒸餾 + 證偽器門檻)* | `cold_dense_solidify` *(掛載 `WSLSZC01`)* | `47.74 ms`（`168.8 mJ` `reported_j`） | `59.14 ms`（`3.26 J` `reported_j`） | `bd2777a4...`（**完全精確**） |
| **3 · `POST /v1/chat/completions`** *(熱態常駐磨核)* | **`solidified_mill_core`** | **`28.38 µs`（快 `45.63×`）** | **`44.36 µs`（快 `21.79×`）** | 確定性逐會話收據 |
| **4 · `POST /v1/liquid/prefill` + `/v1/chat/completions`** | **`future_present_speculative_commit`** | **`1.58 µs`（快 `818.06×`）** | **`2.35 µs`（快 `412.27×`）** | 確定性投機提交 |
| **5 · `POST /v1/liquid/tapeout`** | `virtual_foundry_tapeout` | `IS-Hyperion-X1-Liquid`（`17,152` `TOPS`） | `IS-Hyperion-X1-Liquid`（`17,152` `TOPS`） | `8d3cf0af...`（**完全精確**） |
| **6 · `GET /studio` + `/v1/liquid/sel4-pd`** | `sel4_microkit_pd_proof` | `7,525 B` Studio UI · `5,696 B` 清零擦洗 | 已驗證 `0` 殘餘位元組 | `c8a89b2d...`（**完全精確**） |

<div id="54-peer-to-peer-wliqp2p1-mesh-teleportation-breakdown" class="anchor-alias" aria-hidden="true"></div>

### 5.4 點對點 `WLIQP2P1` 網格瞬移拆解

為確認跨節點同步同時避免了 `POSIX` 堆分配與中心協調器瓶頸，表 5.4 分離展示了在 `172,640 B` `WSLSZC01` 區段（`batch = 64`，`32,768` 個 `i32` 輸出）上實測的三條物理點對點鏈路：

| 源節點與 GPU 後端 | 目標節點與 GPU 後端 | 源端融合 `WGSL` 延遲（對比本地 CPU 加速比） | 目標端 `Metal` 延遲與 `AMU` `reported_j` | 跨廠商 `BLAKE3`（`32,768` 個 `i32`） |
|---|---|---|---|---|
| **`AMD Zen 5`（`Radeon 8060S` `RADV Vulkan`）** | `Apple M3 Ultra`（`Metal`） | **`193.50 µs`**（`3.02 µs/向量`，單機 **`33.27×`** / 叢集 **`46.29×`**） | `655.92 µs`（`10.25 µs/向量`，`10.51×`，`276.9 mJ`） | `75c803d6c118a46ff6983589...`（**AMD == Apple**） |
| **`NVIDIA Jetson Thor`（`Blackwell` `Vulkan 595.78`）** | `Apple M3 Ultra`（`Metal`） | **`702.00 µs`**（`10.97 µs/向量`，相比 CPU 快 **`28.44×`**） | `695.88 µs`（`10.87 µs/向量`，`9.72×`，`295.3 mJ`） | `75c803d6c118a46ff6983589...`（**NVIDIA == Apple**） |
| **`Qualcomm QCM6490`（`Adreno 643` `Turnip Vulkan 1.3`）** | `Apple M3 Ultra`（`Metal`） | 相比 `Kryo 670`（`1.65 W` `PMIC`）實現 **`8.66×` GPU 加速** | 已驗證零複製 `WSLSZC01` 繫結（堆分配 `0` B） | `75c803d6c118a46ff6983589...`（**Qualcomm == Apple**） |

<div id="55-seven-substrate-closure-real-gguf-solidification-verilog-2005-cmos-synthesis-online-titans-plasticity-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 5.5 七基底閉環：真實 `GGUF` 固化、`Verilog-2005` `CMOS` 綜合、線上 `Titans` 可塑性與解耦 `Qwen3-8B` `KV` 瞬移

第 5 與第 6 階段將四廠商矽晶片 + 裸機 `seL4` 驗證主幹進一步拓展至 **`7` 種逐位精確執行基底**與 **`18` 份經 `Ed25519` 簽名的收據包**（`Measured`，`Signed Provenance · Self-Checked`）：

1. **真實訓練 `LLM` `GGUF` 固化與第 6 基底 `WASM32`（`gguf_solidifier.rs`）：** 在純整數 `Q24` 環（`0` 次浮點運算）中流式讀取 `Qwen3-8B-Q4_K_M.gguf`（`4,794.87 MiB`，`399` 個張量，`blk.35.ffn_up.weight` `[4096, 12288]`），蒸餾出一個 `41,568 B` 的 `WAIOS-SLS-ZC1` 磨核，以 **`24.95 µs` 對比冷態 `306.04 µs`（快 `12.26×`）**完成執行，並在 `0` 次重試下自愈全部 `512 / 512` 處 `RRNS` 注入損壞；`bonsai-1.7b-q1_0.gguf`（`236.80 MiB`，`310` 個張量）則固化至 **`24.12 µs` 對比冷態 `1,098.24 µs`（快 `45.52×`）**。在 `wasmtime` 內部執行獨立 `wasm32-wasip1` 膠囊同樣輸出 `c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966`（達成 `6 / 6` 軟體/韌體基底逐位精確）。
2. **第 7 種逐位精確基底：門級 `Verilog-2005` `CMOS` 綜合（`rtl_tapeout.rs`，`liquid_rtl_yosys_tapeout.json`）：** `waios liquid-rtl-tapeout` 將已固化的三值矩陣與 `4` 級精確畢達哥拉斯 Givens 蝶形旋轉直接降級生成為一個無乘法器（`0` 個 `DSP48` / `0` 個 `FP16`）、大小 `15,833 B` 的流水線硬體模組 `liquid_silicon_pe`（`5` 週期流水線延遲，啟動間隔 `II = 1`，`RTL` `BLAKE3` 為 `c7829ef8bbf164a8...`）。透過 **`Icarus Verilog`** 在 `32` 組測試臺向量上進行的週期精確模擬驗證了 **`512 / 512` 條輸出通道逐位精確**匹配 Rust 黃金摘要 `b46fa3c15ffebac5832d2f3875f063dd5d369162a4247bfb6199d0e2473585d1`；同時 **`Yosys`（`synth`）**將該設計對映為 **`81,431` 個 `CMOS` 邏輯單元**、**`2,011` 個 `DFF` 觸發器**與 **`84,622` 個連線位**（綜合能耗為 `2,433 µJ` `Apple AMU` `reported_j`）。
3. **線上 `Titans` 零重編譯磨核可塑性（`plasticity.rs`）：** 為在不授予可寫共享記憶體許可權、亦不重新編譯凍結磨核的前提下支援測試時持續自適應，`#![no_std]` 的 `PlasticMillCoreOverlay` 在只讀（`seL4` `perms = "r"`）基礎區段之上掛載一個有界秩 $R$ 的整數 `LoRA` 快權重增量層：

$$
y = \operatorname{Base}_{\text{RO}}(x) + \bigl((B \cdot (A \cdot x)) \gg 8\bigr)
$$

   該增量透過 Hebbian 符號誤差步進線上更新（`adapt_online_step`，已在 `Lean 4.36.0` 中證明無溢位，最壞累加值 `68,182,605,824 < i64::MAX`，具備 `> 1.35 × 10^8×` 安全裕度），並配有 `O(1)` 開銷的 Cinder 清零擦洗回滾機制（`rollback_to_base_silicon`），可瞬間精確恢復基線矽行為。
4. **跨廠商解耦 `Qwen3-8B` 預填充 $\to$ 解碼 `KV` 瞬移（`disaggregated_kv.rs`）：** 固化 `Qwen3-8B-Q4_K_M.gguf` 的 `4` 層權重，在 **`Apple M3 Ultra`（`aarch64-macos`）**上執行 `16` 個詞元的提示詞預填充，跨網瞬移 `133,473 B`（`WLIQKV01` 整數 `KV` 快取 + 已固化區段），並在遠端異構矽晶片上執行 `8` 個自迴歸解碼詞元，達成了逐位精確的跨廠商一致性（`3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`，`tokens_match_bit_exact = true`，`kv_cache_matches_bit_exact = true`）：

| 解耦 `Qwen3-8B` `KV` 路由（`133,473 B` `WLIQKV01`） | 預填充宿主機（`Apple M3 Ultra` 上處理 `16` 詞元） | 遠端解碼吞吐量（`8` 詞元） | 解碼硬體遙測（正交等級，絕不相加） | 跨廠商 `KV` 與詞元 `BLAKE3` |
|---|---|---|---|---|
| **`Apple M3 Ultra` $\to$ `AMD Zen 5`**（`x86_64-linux`） | `2,106.6 µs`（`314 µJ` `AMU` `reported_j`） | **`169.2 µs/tok`（`5,910 tok/s`）** | `710.8 mJ`（`710,763 µJ`）`Linux RAPL` `reported_j` | `3e59fcdab5a466a8...`（**完全精確**） |
| **`Apple M3 Ultra` $\to$ `Qualcomm QCM6490`**（`2.89 W` 邊緣端） | `2,060.3 µs`（`524 µJ` `AMU` `reported_j`） | **`713.3 µs/tok`（`1,402 tok/s`）** | **`22.4 mJ`（`22,392 µJ`）`qcom_pmic` `measured_j`**（**解碼焦耳低 `31.74×`**） | `3e59fcdab5a466a8...`（**完全精確**） |

<div id="56-phase-7-nine-target-closure-skywater-130-nm-wafer-gdsii-sign-off-drc--0-lvs--0-dual-vendor-fpga-bitstreams-exhaustive-232-smt-proof-and-adaptive-speculative-multi-token-collapse" class="anchor-alias" aria-hidden="true"></div>

### 5.6 第 7 階段九目標閉環：`SkyWater 130 nm` 晶圓 `GDSII` 簽核（`DRC = 0`、`LVS = 0`）、雙廠商 `FPGA` 位元流、窮盡 $2^{32}$ `SMT` 證明與自適應投機多詞元坍縮

第 7 階段（`asic_fpga_tapeout.rs`、`speculative_decode.rs` 與 `liquid_endian_capsule.rs`；總計 `22` 份經 `Ed25519` 簽名的收據包，`Measured`，`Signed Provenance · Self-Checked`）將液態矽從行為級/綜合級 `Verilog-2005` 邏輯單元進一步推進至物理晶圓代工光掩模、完成佈局佈線的商用 `FPGA` 二進位檔案、窮盡 $2^{32}$ 組輸入的形式化等價性證明，以及真實模型上的投機多詞元坍縮，全面覆蓋 **`9` 種逐位精確的物理、形式化與晶圓代工目標**：

1. **`80` 步 `SkyWater 130 nm`（`sky130_fd_sc_hd`，`9` 工藝角 `PVT`）物理晶圓 `GDSII` 簽核（`results/liquid_foundry_gdsii_fpga_smt.json`）：** `waios liquid-foundry-signoff` 將無乘法器的 `3` 級流水線 `liquid_mill_asic_pe`（`3,051 B` `Verilog-2005`，啟動間隔 `II = 1`，`RTL` `BLAKE3` 為 `20786d9acacf73d7...`，`64 / 64` 組 `Icarus Verilog` 向量與 Rust 黃金摘要 `fdf3f0da8b3335996e816436e096489ddf2514861e3dadb1bf3ef7e4df259175` 逐位精確一致）完整貫穿 **`LibreLane 3.0.17`（`Yosys` + `OpenROAD` + `OpenSTA 2.7.0` + `Magic` + `KLayout` + `netgen`）**的全部 `80` 道物理實現步驟，在 **`67,600.00 µm²`（`260 × 260 µm`）矽裸片**（核心面積 `58,890.20 µm²`，`3,113` 個 `sky130_fd_sc_hd` 標準單元，`12,359` 個物理例項）上生成 **`4,945,244 B`（`4.95 MB`）的 `liquid_mill_asic_pe.gds` 晶圓光掩模**（`BLAKE3` 為 `fb5b26dae96f6f1c17af65aa8ca9a0acc5842b89f4e580c64e919f9e058658d6`）。橫跨全部 `9` 個工業級 `PVT` 工藝角（`-40 °C..+100 °C`，`1.60 V..1.95 V`），`OpenSTA 2.7.0` 以 **`setup WNS = +0.000 ns` 且 `hold WNS = +0.000 ns` 收斂於 `100.00 MHz`（`10.00 ns` 時鐘週期）**，功耗為 **`22.675 mW`（`OpenSTA` 解析單元模型下 `226.75 pJ/向量` `est_j`；宿主機簽核執行耗電 `217.55 mJ` `reported_j` `Apple AMU`）**，且達成 **`Magic DRC = 0`、`KLayout DRC = 0`、`Route DRC = 0`、`netgen LVS = 0` 與 `Antenna Violations = 0`**。
2. **雙廠商物理 `FPGA` 位元流綜合（`0` 個 `DSP` 乘法器）：** 在不例項化任何一個硬核乘法器模組的條件下，同一份 `3,051 B` `liquid_mill_asic_pe` `RTL` 程式碼乾淨地佈局佈線至兩個商用 `FPGA` 家族：
   - **`AMD/Xilinx Artix-7 XC7A100T-1FGG484C`（`Alchitry Pt V2`，`IDCODE 0x03631093`）：** 輸出 `3,825,907 B` 的 `.bit` 映象（`BLAKE3` 為 `db49711ffffa386d...`），佔用 `793` 個 `SLICE_LUTX`（`0.62%`）、`223` 個 `SLICE_FFX`、**`0` 個 `DSP48E1`**，佈局佈線後最高工作頻率 $F_{\max}$ 收斂於 **`177.71 MHz`**。
   - **`Lattice iCE40HX8K-CB132`（`Alchitry Cu V2`）：** 輸出 `135,100 B` 的 `.bin` 映象（`BLAKE3` 為 `1945a1dc3a7c81a8...`），佔用 `768` 個 `LUT4`（`10.0%`）、`768` 個觸發器、**`0` 個 `SB_MAC16`**，佈局佈線後最高工作頻率 $F_{\max}$ 收斂於 **`133.51 MHz`**。
3. **窮盡 $2^{32}$ 向量（`4,294,967,296` 組輸入）`SMT` 與門級網表簽核（`results/liquid_foundry_smt_thor.json`）：** 摒棄單純依賴有限隨機向量抽樣的驗證方式，**`Bitwuzla 0.11.0`（`QF_BV` `BMC`）**與 **`Z3` / `Boolector`（`btormc 3.2.4` `BTOR2` `BMC`）**窮盡證明了在全部 $2^{32} = 4{,}294{,}967{,}296$ 種 `32` 位打包 `int8` 輸入組合下的 `100%` 週期精確逐位一致性（`0` 個未證明狀態；在 `129.64 s` 的形式化證明執行期間，**`NVIDIA Jetson Thor` 上透過 `TI INA238` 直流電源軌分流器實測 `measured_j` 為 `5.582 J`（`5,581,642,622 nJ`）**）。與此同時，`SymbiYosys`（`sby`）與 `eqy` 證明了行為級 `RTL` 與綜合後 `CMOS` 門級網表之間的時序等價性，而兩類植入的硬體變異（`1` 三值位權重翻轉與 `1` 門布林翻轉）均被確定性反駁（給出攜帶最小 `.vcd` 波形反例的 `FAIL` 判定）。
4. ***“未來之現在”*自適應投機多詞元坍縮（$K = 4$ 前瞻）與跨位元組序可移植性（`results/liquid_spec_decode_thor.json`、`results/liquid_spec_decode_m3_ultra.json`）：** 將 $K = 4$ 投機前瞻起草與駐留於不可變 `WAIOS-SLS-ZC1` 起草器基底之上的亞 `110 µs` 線上 `Titans` 整數 `LoRA` 快權重自適應相耦合（`drafter_base_sls_immutable_verified = true`，`0` 次重編譯），在嚴格保持與序列執行 `100%` 逐位精確一致的詞元及 `KV` 快取結果的前提下大幅坍縮多詞元自迴歸生成輪數（同時 `liquid_endian_capsule` 驗證了橫跨 `s390x`、`powerpc64`、`riscv64gc`、`armv7`、`riscv32imac` 與 `wasm32` 完全一致的 `le32` 線格式摘要）：

| 第 7 階段晶圓代工 / 投機目標 | 物理產物 / 工作負載 | 關鍵硬體 / 時序收斂指標 | 能量遙測（`measured_j ⊥ reported_j ⊥ est_j`） | 逐位精確摘要 / 簽核見證 |
|---|---|---|---|---|
| **`SkyWater 130 nm` 晶圓 `GDSII`**（`sky130_fd_sc_hd`） | `4,945,244 B` `.gds`（`67,600 µm²`，`3,113` 個標準單元，`12,359` 個例項） | **`100.00 MHz`** `9` 工藝角 `PVT`（`setup/hold WNS = +0.000 ns`） | **`22.675 mW`（`226.75 pJ/vec` `est_j` `OpenSTA`）**；`217.55 mJ` `reported_j` `AMU` | `fb5b26dae96f6f1c...`（`DRC = 0`、`LVS = 0`、`Antenna = 0`） |
| **雙廠商 `FPGA` 位元流**（`0` 個 `DSP` 模組） | `Artix-7` `3.83 MB` `.bit`（`793` `LUT`，`0` `DSP48E1`）與 `iCE40HX8K` `135 KB` `.bin`（`768` `LUT4`，`0` `SB_MAC16`） | 佈局佈線後 $F_{\max}$：**`177.71 MHz`**（`Artix-7`）與 **`133.51 MHz`**（`iCE40HX8K`） | `unmetered` 靜態位元流綜合（`0` 個硬核乘法器） | `db49711f...`（`.bit`）與 `1945a1dc...`（`.bin`），`fdf3f0da...`（`64/64` `iverilog`） |
| **窮盡 $2^{32}$ `SMT` + `eqy` 門級簽核** | `4,294,967,296` 組輸入（`Bitwuzla 0.11` + `Z3` + `Boolector` + `eqy`） | `0` 個未證明狀態；`1` 三值位與 `1` 門變異均被反駁（`.vcd`） | **`5.582 J` `measured_j`**（`Jetson Thor` 上的 `TI INA238` 分流器） | `9455d0efa93b9a03...`（`Ed25519` Thor 收據） |
| **自適應投機坍縮（`NVIDIA Jetson Thor`）** | `8` 層（`K = 4`，`64` 詞元）：`106.2 µs` `Titans` 自適應將 **`63` 輪（`0.00%`）$\to$ 坍縮至 `13` 輪（`100.00%` 接受率）** | `2,050.3` $\to$ **`740.4 µs/tok`（快 `2.76×`）** | `5.672 J` $\to$ **`2.160 J` `measured_j`（`TI INA238`，焦耳降低 `2.62×`）** | `df189ef48414477f...`（**與 `AMD Zen 5` 逐位完全一致**） |
| **自適應投機坍縮（`Apple M3 Ultra`）** | `Qwen3-8B-Q4_K_M.gguf`（`8` 個固化層，`K = 4`，`64` 詞元）：`86.6 µs` `Titans` 自適應將 **`62` 輪（`0.41%`）$\to$ 坍縮至 `13` 輪（`100.00%` 接受率）** | `778.4` $\to$ **`305.2 µs/tok`（快 `2.55×`）** | `126.6 mJ` $\to$ **`77.2 mJ` `reported_j`（`AppleAmuCounter`，焦耳降低 `1.64×`）** | `56ad662bf5232258...`（詞元）與 `8a556f72...`（`KV`） |

<div id="57-phases-8-and-9-closure-46918-mosfet-post-layout-spef-ngspice-47-analog-sign-off-bonsai-17b-cegis-compiler-12th-qcm6490-htp-substrate-5-vendor-bft-quorum-and-264-wasm-miter-equivalence" class="anchor-alias" aria-hidden="true"></div>

### 5.7 第 8 與第 9 階段閉環：全晶片 `46,918` 個 MOSFET 版圖後 `SPEF` `ngspice 47` `KLU` 模擬簽核、`Bonsai-1.7B-Q1_0` `CEGIS` 真實英語編譯器、第 12 基底 `QCM6490 HTP V68`、五廠商 `BFT` 法定多數與 $2^{64}$ 狀態 `.wasm` 等價性

**第 8 與第 9 階段**（`Measured`，`Signed Provenance · Self-Checked`）全面攻克了電晶體級連續時間模擬瞬態、真實英語語義編譯、零複製移動端 NPU 與脈衝神經形態晶片、五廠商拜占庭容錯以及窮盡 $2^{64}$ 狀態符號驗證等終極物理與形式化邊界：

1. **第 8 階段 · 連續時間 `MOSFET` 模擬瞬態驗證（`ngspice 47` `BSIM4v4.5`）、經 `CEGIS` 修復的 `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` 真實英語編譯器與第 12 基底 `Qualcomm Dragonwing QCM6490`：**
   - *`SkyWater 130 nm` 標準單元 `BSIM4v4.5` 模擬瞬態驗證：* 使用 `ngspice 47` 對 `38` 個 `sky130_fd_sc_hd` 標準單元開展連續時間 SPICE 瞬態模擬，在標稱工況（`27 °C`、`1.80 V`，最小噪聲容限 **`NM_min = 540 mV`**）與高溫低壓角（`100 °C`、`1.62 V`，**`NM_min = 486 mV`**）下均達成 **`0` 次禁區違例**，精確恢復 **`48 / 48` 個模擬位元**（`57e064b2…`）。
   - *由證偽器把關的 `1`-bit `Bonsai-1.7B-Q1_0 -> WAIOS-SLS` 編譯器與 `CEGIS` 修復：* 從真實英語 `Bonsai-1.7B-Q1_0` 蒸餾語義核時，證偽器門檻捕獲了第 1 趟常量幻覺，透過 `CEGIS` 第 2 趟自動修復生成精確核心，並在 **`10,000` 條未見真實英語查詢**上實現 **`Apple M3 Ultra` 僅需 `337 ns/查詢`（快 `86,997,466×`）**及 **`NVIDIA Jetson AGX Thor` 僅需 `1,259 ns/查詢`**，能耗為 **`815.0 mJ` 對比 `20.51 kJ`**（**快 `161,647,890×`** 且 **`TI INA238` 電源軌分流器 `measured_j` 低 `4,999.8×`**，摘要 `5ac0c10d…`）。
   - *第 12 執行基底（`Qualcomm Dragonwing QCM6490`）：* 依託 FastRPC `DMA-BUF` + `QNN v2.42.0 HTP V68` + `Hexagon v68` 零複製協同，以 **`65.15 µJ/tok` `reported_j`** 達成 **`19.92 µs/tok`（`50,201 tok/s`）** 吞吐，且輸出逐位精確一致（`48536faf…`）。
2. **第 9 階段 · 全晶片 `46,918` 個 MOSFET 版圖後 `OpenRCX SPEF` 模擬簽核、第 5 家矽晶片廠商（`Intel AVX-512`）、$2^{64}$ 狀態 `.wasm` 等價性、`SynSense Xylo` `SNN`、`20` 項 `Lean 4.36.0` 定理與 `6 / 6` 個 `Kani 0.68.0` 線束：**
   - *全晶片版圖後模擬簽核（`46,918` 個 MOSFET）：* 直接從 `SkyWater 130 nm` `GDSII` 光掩模提取 **`100%`（`2,296 / 2,296`）的 `OpenRCX SPEF` 寄生網路**（總耦合電容 `6,583 fF`、總互連電阻 `139,085 Ω`），經 `ngspice 47` `KLU` 稀疏求解器全晶片瞬態簽核，證明 **`256 / 256` 個版圖後模擬輸出焊盤取樣值**與 `#![no_std]` Rust 逐位元一致（`498eb273…`，**`NM_min = 539 mV`**，**`819 ps` `clk->out_valid`**，**`43 pJ/vec`**）。
   - *第 5 家矽晶片廠商與雙拜占庭容錯自愈（`resolve_bft_quorum_5`）：* 引入 **`Intel Xeon W-2150B AVX-512` + `AMD Radeon Pro Vega 64 Metal 3`** 實現 **`2.998 µs` 投機提交**，使全部五家廠商（`Apple`、`AMD`、`NVIDIA`、`Qualcomm`、`Intel`）輸出 **`100%` 完全一致的 `BLAKE3` 摘要**，同時 `resolve_bft_quorum_5` 在零重試下自愈 **`2` 路併發拜占庭矽損壞**。
   - *窮盡 $2^{64}$ 狀態 `.wasm` 形式化等價性、`SynSense Xylo` `CuBa-LIF` 與 `Kani` 線束：* `QF_BV` Miter AIG 窮盡證明了 `.wasm` 膠囊全部 $2^{64}$ 個狀態的精確等價性（`UNSAT`，並在 **`17.4 ms`** 內確定性反駁植入的隱藏分支 `x = 734,921,107`），**`SynSense Xylo SYNS65302`（`CuBa-LIF`）**脈衝神經形態晶片收斂至同一摘要 `b7ab533d…`，形式化證明體系擴充套件至 **`20` 項無選擇公理 `Lean 4.36.0` 定理**與 **`6 / 6` 個 `Kani 0.68.0` 符號 Rust `MIR` 線束`**：

| 第 8 與第 9 階段里程碑 | 物理產物 / 執行基底 | 時序 / 吞吐指標 | 能量 / 電氣遙測 | 密碼學 / 形式化見證 |
|---|---|---|---|---|
| **第 8 階段 · `38` 單元 `SkyWater 130 nm` 模擬瞬態** | `ngspice 47` `BSIM4v4.5`（`27 °C`/`1.80 V` 與 `100 °C`/`1.62 V`） | `0` 次禁區違例 | `NM_min = 540 mV` 與 `486 mV` | `48 / 48` 個模擬位元（`57e064b2…`） |
| **第 8 階段 · `Bonsai-1.7B-Q1_0 -> WAIOS-SLS`（`CEGIS`）** | `10,000` 條未見英語查詢（第 2 趟修復） | **`337 ns/查詢`**（`M3U`，`86,997,466×`）· **`1,259 ns/查詢`**（`Thor`，`161,647,890×`） | **`815.0 mJ` 對比 `20.51 kJ`（`TI INA238` `measured_j` 低 `4,999.8×`）** | `5ac0c10d…`（捕獲第 1 趟幻覺） |
| **第 8 階段 · 第 12 基底 `Dragonwing QCM6490`** | FastRPC `DMA-BUF` + `QNN v2.42.0 HTP V68` + `Hexagon v68` | **`19.92 µs/tok`（`50,201 tok/s`）** | **`65.15 µJ/tok` `reported_j`** | `48536faf…`（**完全精確**） |
| **第 9 階段 · 全晶片版圖後 `46,918` 個 MOSFET** | `SkyWater 130 nm` `GDSII` + `2,296 / 2,296` 條 `OpenRCX SPEF` 網路（`ngspice 47` `KLU`） | **`819 ps` `clk->out_valid`**（`256 / 256` 焊盤取樣） | **`43 pJ/vec`** · `NM_min = 539 mV`（`6,583 fF`，`139,085 Ω`） | `498eb273…`（**與 `#![no_std]` Rust 100% 一致**） |
| **第 9 階段 · 第 5 廠商（`Intel AVX-512`）+ 5 路 `BFT`** | `Intel Xeon W-2150B AVX-512` + `AMD Vega 64 Metal 3` + `resolve_bft_quorum_5` | **`2.998 µs`** 投機提交（`0` 次重試） | `unmetered` `5` 廠商一致性 | `Apple == AMD == NVIDIA == Qualcomm == Intel`（自愈 `2` 路故障） |
| **第 9 階段 · `.wasm` $2^{64}$ Miter + `SynSense Xylo` + `Lean`/`Kani`** | `QF_BV` Miter AIG + `Xylo SYNS65302` `CuBa-LIF` + `Lean 4.36.0` + `Kani 0.68.0` | **`17.4 ms`** 內反駁隱藏分支 `x = 734,921,107` | `unmetered` 符號形式化驗證 | `UNSAT` $2^{64}$ · `b7ab533d…` · **`20` 項 Lean 定理 + `6/6` Kani** |

---

<div id="6-developer-ergonomics--three-progressive-entry-doors" class="anchor-alias" aria-hidden="true"></div>

## 6. 開發者工效學：三扇漸進式接入之門

為了讓應用工程師無需手工管理 `23` 種運算元策略、`6D` 資源放置向量或 `CapDL` 能力描述符即可直接使用液態矽，執行時提供了三層漸進式介面（[`/liquid-silicon/`](/liquid-silicon/)）：

1. **第一扇門 · 零程式碼即插即用代理（`waios liquid-gateway`）：** 現有的 OpenAI `/v1/chat/completions` 與 `MCP` 客戶端無需改動任何程式碼，直接將 HTTP 請求指向本地守護程序即可。重複出現的運算元路徑會自動固化為 `WAIOS-SLS-ZC1` 磨核，並簽發 `X-Liquid-*` 密碼學收據響應頭。
2. **第二扇門 · 合流態射函式（`#[liquid::morphism]`）：** 受互動組合子 [15, 16] 與分塊級 `SRAM` 排程 [12] 啟發，開發者直接在按 `BLAKE3` 定址的 `SLS` 控制代碼之上編寫純粹確定性的態射函式，全程無需接觸執行緒、鎖、套接字或裝置記憶體複製呼叫。
3. **第三扇門 · 即時虛擬晶圓廠（`/v1/liquid/tapeout`）：** 系統架構師只需指定延遲、記憶體與微焦耳包絡，即可在亞毫秒時間內搜尋 `33,600` 種三元組組合，並在異構本地與邊緣叢集上即時掛載定製虛擬裸片（`1.08-2.80 µs`）。

---

<div id="7-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 7. 證偽準則與開放工程邊界

本研究中的每一項主張均配有一項明確的反駁檢驗條件（`LIQ-F1` 至 `LIQ-F6`）以及坦誠劃定的架構適用邊界：

| 證偽器編號 | 受檢主張 | 具體反駁條件 | 當前實證狀態與開放邊界 |
|---|---|---|---|
| **`LIQ-F1`** · *五廠商 GPU/CPU/ASIC 逐位一致性* | 融合 `WGSL` `T-MAC + 9 層畢達哥拉斯蝶形變換`、`SIMD-LUT4` 磨核與版圖後矽晶片在 `Apple`、`AMD`、`NVIDIA`、`Qualcomm`、`Intel`、`seL4`、`SynSense Xylo` 與 `SkyWater 130 nm` 上嚴格滿足 `H_proc = 0` | 任何符合規範的 GPU/CPU/NPU 或版圖後模擬取樣在規範輸入上生成的 `BLAKE3` 摘要偏離 `75c803d6...`、`c8a89b2d...` 或 `498eb273...` | `5 / 5` 家物理晶片廠商（`resolve_bft_quorum_5` 自愈 `2` 路併發拜占庭故障）+ `QCM6490 HTP V68`（`50,201 tok/s`）+ `46,918` 個 MOSFET 的 `256 / 256` 個 `ngspice 47` `KLU` 模擬焊盤取樣完全一致（`0` 位元漂移）；將融合 `SRAM` 著色器擴充套件至超出每 SM `48-64 KB`（`N > 4096`）需要多趟分塊暫存 |
| **`LIQ-F2`** · *稠密非結構化運算元邊界* | 液態矽絕不聲稱能透過在 `TCP` 上執行相同的稠密 $O(N^2)$ `BF16` 電路來擊敗單片 `ASIC` 張量核心 | 任何在大批次下要求不可壓縮高秩稠密 $O(N^2)$ 浮點矩陣乘法、且蝶形/亞位元近似超出任務精度容限的工作負載 | 坦誠劃界：當某個運算元無法在不損失精度的前提下壓縮為 `SIMD-LUT4`、結構化蝶形或聯想召回時，必須使用原生 `Ring R8` `FP32`/`BF16` 張量核心或本地 `FPU`（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)） |
| **`LIQ-F3`** · *實時磨核盈虧平衡視野* | 執行時固化（`eCold + eDistill + (N-1)*eMill`）在有限重複呼叫次數 $N^*$ 之後優於靜態稠密執行 | 蒸餾能耗 $E_{\text{distill}}$（HTTP 自動蒸餾耗時 `47.74-59.14 ms`）在純一次性（$N = 1$）、零局部性的隨機詞元流上無法攤銷 | HTTP 閘道器上的盈虧平衡點出現在 $N^* \approx 37\text{-}62$ 次呼叫處（`M3 Ultra` 上蒸餾能耗 `168.8 mJ` 對比每次冷態淨節省 `4.5 mJ`）；嚴格 `N = 1` 的一次性唯一樣本流應直接繞過蒸餾 |
| **`LIQ-F4`** · *投機分支未命中損耗* | 能力受限的 $K = 4$ `Future-Present` 投機嚴格守恆 `I1` 微焦耳（`rootFinal + spentTotal = root0`），並在分支命中率 $p_{\text{hit}} > 0$ 時加速提交 | 在 $p_{\text{hit}} \to 0$ 的對抗性高熵輸入下，投機分支消耗至多 $4g$ 微焦耳卻無延遲收益，或在 `WorldCommit` 後洩露未擦洗位元組 | 已驗證 `I1` 守恆、`100%` `5,696 B` 清零擦洗，以及第 7 階段線上 `Titans` 快權重坍縮（在 `86.6-106.2 µs` 內將接受率從 `0.00%-0.41% -> 100.00%`，把 `Thor` 的 `measured_j` 降低 `2.62×`、把 `M3 Ultra` 的 `reported_j` 降低 `1.64×`）；在不可壓縮白噪聲流上將 $K \to 0$ 的自適應節流策略保持啟用 |
| **`LIQ-F5`** · *亞毫秒廣域網物理下限* | `Future-Present` 透過本地因果預執行掩蔽廣域延遲，絕非違背光速傳播上限 $c$ | 任何源自 `> 1,000 km` 之外、無快取且零先驗字首熵的因果觸發訊號，在本地提交前仍須支付物理光纖傳播時間（約 `5 µs/km`） | 在全部遙測資料中均作顯式區分：`1.58-4.61 µs` 度量的是觸發訊號到達後的本地投機提交時間，並與 `45 ms` 遠端雲廣域網 `RTT` 誠實對照 |
| **`LIQ-F6`** · *外部光互連與 CXL 解耦* | `WAIOS-SLS-ZC1` 零複製瞬移可從 `TCP`/`Thunderbolt` 平滑延伸至 `RDMA`、`CXL.mem` 與光中介層 | 直接 `CXL.mem` 或光學 `RDMA` 硬體一致性引入未快取偵聽停頓，導致本地 `SLS` 繫結延遲偏離 `2.92-5.07 ns` | 實時 `TCP` `WLIQP2P1` 與 `WLIQCLU1` `4` 廠商網格已完成驗證（`4` 節點法定多數耗時 `89.74 ms`）；物理 `CXL 3.0` 交換機與共封裝光中介層基準測試仍是開放的硬體前沿 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs>
<li>Open Interface Engineering, "From Virtual Silicon to Liquid Silicon: Nine-Target Cross-Vendor, Bare-Metal seL4, Dual-Vendor FPGA, Exhaustive 2^32 SMT, and SkyWater 130 nm GDSII Empirical Receipts," <code>hardware-invariance</code> <code>crates/waios-liquid</code> and <code>proofs/WaiosProofs/LiquidSiliconButterflyAndSpeculativeCinder.lean</code>, 2026. <a href="/liquid-silicon/">/liquid-silicon/</a></li>
<li>Open Interface Engineering, "Post-POSIX Single-Level Stores and Contained Capability Kernels: Breaking the Byte-Stream Deserialization Tax and Ambient-Authority Agent Loops," 2026. <a href="/papers/post-posix-single-level-store/">/papers/post-posix-single-level-store/</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183-191, 1961. doi:10.1147/rd.53.0183</li>
<li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i> 120(1-2), pp. 188-195, 1998. doi:10.1016/S0167-2789(98)00054-2</li>
<li>G. Ballard, J. Demmel, O. Holtz, and O. Schwartz, "Minimizing communication in numerical linear algebra," <i>SIAM Journal on Matrix Analysis and Applications</i> 32(3), pp. 866-901, 2011; J. Solomonik and J. Demmel, "Communication-optimal parallel 2.5D matrix multiplication and LU factorization algorithms," in <i>Euro-Par</i>, pp. 90-109, 2011.</li>
<li>NextSilicon, "Maverick-2 Intelligent Compute Architecture (ICA) runtime telemetry-driven dataflow Mill Cores," technical architecture disclosures and Sandia National Laboratories vanguard deployment reports, 2024-2026.</li>
<li>B. Lucia, G. Gobieski, et al. (Efficient Computer), "The Electron E1 spatial dataflow Fabric processor," IEEE Micro / Hot Chips architecture disclosures, 2024-2026.</li>
<li>Y. Zha and J. Li, "Liquid Silicon: Monolithic 3D ReRAM-based nonvolatile reconfigurable architecture (`Meltrix` and `Re-Meltrix`)," in <i>Proceedings of the International Symposium on Microarchitecture (MICRO) / DAC</i>, 2018-2021.</li>
<li>S. C. Goldstein, H. Schmit, M. Budiu, S. Cadambi, M. Moe, and R. R. Taylor, "PipeRench: A reconfigurable architecture and compiler," <i>IEEE Computer</i> 33(4), pp. 70-77, 2000. doi:10.1109/2.839324</li>
<li>Taalas Inc., "HC1 hardwired mask-ROM Llama-3.1-8B silicon inference architecture," company technical disclosures, 2025-2026.</li>
<li>M. Wu, X. Cheng, Z. Jia, et al., "Mirage: A multi-level superoptimizer for tensor programs, and Mirage Persistent Kernel (MPK)," in <i>OSDI</i>, 2025-2026.</li>
<li>B. Spector, S. Arora, A. Narayan, C. Ré, et al., "ThunderKittens: Simple, fast, and adorable AI kernels," in <i>ICLR</i>, 2025, and <i>ThunderKittens 2.0 / HipKittens</i> technical reports, Stanford Hazy Research, 2025-2026.</li>
<li>P. Barham, A. Chowdhery, J. Dean, et al., "Pathways: Asynchronous distributed dataflow for ML," in <i>Proceedings of Machine Learning and Systems (MLSys)</i> 4, pp. 430-449, 2022.</li>
<li>L. Zheng, Z. Li, H. Zhang, Y. Zhuang, Z. Chen, Y. Huang, Y. Wang, Y. Xu, D. Zhuo, E. P. Xing, J. E. Gonzalez, and I. Stoica, "Alpa: Automating inter- and intra-operator parallelism for distributed deep learning," in <i>16th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 559-578, 2022.</li>
<li>Y. Lafont, "Interaction Combinators," <i>Information and Computation</i> 137(1), pp. 69-101, 1997. doi:10.1006/inco.1997.2643</li>
<li>V. Taelin, "HVM2: A parallel evaluator for interaction combinators, and the Bend high-level language," HigherOrderCO technical report, 2024-2025.</li>
<li>R. Qin, Z. Li, W. He, M. Zhang, Y. Wu, W. Zheng, and X. Xu, "Mooncake: A KVCache-centric disaggregated architecture for LLM serving," in <i>23rd USENIX Conference on File and Storage Technologies (FAST)</i>, 2025. arXiv:2407.00079.</li>
<li>J. M. Hellerstein and P. Alvaro, "Keeping CALM: When distributed consistency is easy," <i>Communications of the ACM</i> 63(9), pp. 72-81, 2020. doi:10.1145/3369736</li>
</ol>
