---
title: "面向液態矽基的計算 RAID：異質硬體上的能力沙箱條帶化、遞進仲裁、編碼線性代數與熱力學方案選擇"
deck: "以面向自有異質電腦的代數與熱力學計算獨立磁碟冗餘陣列（RAID）規範取代靜態五副本複製與峰值每秒兆次操作（TOPS）採購迷信：統一能力隔離沙箱、橫跨 Apple 64 位元 Arm（ARM64）、Advanced Micro Devices（AMD）Zen 5 與 Intel x86_64 的即時三廠商逐位元一致執行、遞進拜占庭仲裁、Reed-Solomon 與 Lagrange 編碼矩陣乘法、提交後秘密種子 Freivalds 校驗以及線性規劃截止期條帶化。"
source: computational-raid-liquid-silicon
lang: zh-Hant
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。配套液態路線研究：[液態語言（研究 #36）](/papers/liquid-language/) · [感覺通道架構（研究 #37）](/papers/sensory-channel-collapse-bci-intent/) · [從虛擬矽基到液態矽基](/papers/liquid-silicon/)。可重現回執：[/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)。*

<ul id="terms" class="sr-only" aria-label="已定義的縮略語與縮寫">
  <li>ABI: 應用程式二進位介面（Application Binary Interface）</li>
  <li>ABFT: 基於演算法的容錯（Algorithm-Based Fault Tolerance）</li>
  <li>AI: 人工智慧（Artificial Intelligence）</li>
  <li>ALU: 算術邏輯單元（Arithmetic Logic Unit）</li>
  <li>AMD: 超微半導體（Advanced Micro Devices）</li>
  <li>AMU: Apple 活動監視單元能量計數器</li>
  <li>ANE: Apple 神經網路引擎（Apple Neural Engine）</li>
  <li>API: 應用程式介面（Application Programming Interface）</li>
  <li>APU: 加速處理單元（Accelerated Processing Unit）</li>
  <li>ARM64: 64 位元 Arm 指令集架構</li>
  <li>ASIC: 特殊應用積體電路（Application-Specific Integrated Circuit）</li>
  <li>ASPLOS: 程式語言與作業系統架構支援國際會議</li>
  <li>AST: 抽象語法樹（Abstract Syntax Tree）</li>
  <li>AVX: 進階向量擴充指令集（Advanced Vector Extensions）</li>
  <li>AVX2: 進階向量擴充 2 指令集（Advanced Vector Extensions 2）</li>
  <li>BCI: 腦機介面（Brain-Computer Interface）</li>
  <li>BF16: 腦浮點 16 位元表示（Brain Floating Point）</li>
  <li>BFT: 拜占庭容錯（Byzantine Fault Tolerance）</li>
  <li>BLAKE3: 256 位元密碼學樹雜湊函式</li>
  <li>BOINC: 柏克萊開放式網路計算基礎設施</li>
  <li>BOS: 序列起始詞元（Beginning-of-Sequence）</li>
  <li>BPE: 位元組對編碼（Byte Pair Encoding）</li>
  <li>CALM: 一致性即邏輯單調性定理（Consistency As Logical Monotonicity）</li>
  <li>CAP: 能力描述元（Capability descriptor）</li>
  <li>CapDL: seL4 能力分發語言（Capability Distribution Language）</li>
  <li>CAS: 內容定址儲存（Content-Addressed Storage）</li>
  <li>CC: 快取一致性（Cache-Coherent）</li>
  <li>ccNUMA: 快取一致性非均勻記憶體存取</li>
  <li>CEGIS: 反例引導歸納綜合（Counterexample-Guided Inductive Synthesis）</li>
  <li>CENTAUR: IEEE A-SSCC 2025 報導的超高效混合精度記憶體內運算加速器</li>
  <li>CIM: 記憶體內運算（Compute-In-Memory）</li>
  <li>CLI: 命令列介面（Command-Line Interface）</li>
  <li>CMOS: 互補式金屬氧化物半導體</li>
  <li>CODATA: 國際科學理事會資料委員會</li>
  <li>CPU: 中央處理器（Central Processing Unit）</li>
  <li>CRAID: 計算 RAID 證偽器系列字首</li>
  <li>CSPRNG: 密碼學安全偽隨機數生成器</li>
  <li>CXL: 計算高速互連協定（Compute Express Link）</li>
  <li>DAC: 設計自動化會議（Design Automation Conference）</li>
  <li>DC: 直流電（Direct Current）</li>
  <li>DISC: 分散式計算國際研討會</li>
  <li>DMA: 直接記憶體存取（Direct Memory Access）</li>
  <li>DRAM: 動態隨機存取記憶體</li>
  <li>DSA: DeepSeek 稀疏注意力（DeepSeek Sparse Attention）</li>
  <li>DSM: 分散式共享記憶體（Distributed Shared Memory）</li>
  <li>ECC: 錯誤更正碼記憶體（Error-Correcting Code）</li>
  <li>EPFL: 洛桑聯邦理工學院（École Polytechnique Fédérale de Lausanne）</li>
  <li>ETH: 蘇黎世聯邦理工學院（Eidgenössische Technische Hochschule Zürich）</li>
  <li>FHE: 全同態加密（Fully Homomorphic Encryption）</li>
  <li>FLOPS: 每秒浮點運算次數</li>
  <li>FMA: 融合乘加運算（Fused Multiply-Add）</li>
  <li>FP16: 16 位元 IEEE-754 浮點數</li>
  <li>FP32: 32 位元 IEEE-754 浮點數</li>
  <li>FPGA: 現場可程式閘陣列</li>
  <li>FTO: 自由實施專利與先前技術邊界（Freedom-to-Operate）</li>
  <li>FUSE: 使用者空間檔案系統（Filesystem in Userspace）</li>
  <li>GB: 吉位元組（Gigabyte）</li>
  <li>GDSII: 晶圓光罩圖形資料系統 II 格式</li>
  <li>GEMM: 通用矩陣乘法（General Matrix Multiplication）</li>
  <li>GF: 伽羅瓦體（有限質數體，Galois Field）</li>
  <li>GGUF: GPT 生成式統一格式量化模型容器</li>
  <li>GPU: 圖形處理器（Graphics Processing Unit）</li>
  <li>HBM: 高頻寬記憶體（High Bandwidth Memory）</li>
  <li>HBM2: 第二代高頻寬記憶體</li>
  <li>HBM2e: 增強型第二代高頻寬記憶體</li>
  <li>HC1: Taalas 硬連線光罩 ROM Llama 推論處理器</li>
  <li>HPC: 高效能計算（High-Performance Computing）</li>
  <li>HTML: 超文字標記語言</li>
  <li>HTP: 高通 Hexagon 張量處理器</li>
  <li>HTTP: 超文字傳輸協定</li>
  <li>HVX: 高通 Hexagon 向量擴充</li>
  <li>IEEE: 電氣與電子工程師協會</li>
  <li>INA238: 德州儀器精密數位功率監視器</li>
  <li>IO: 輸入/輸出（Input/Output）</li>
  <li>IOKit: macOS 核心裝置驅動程式架構</li>
  <li>IP: 網際網路協定（Internet Protocol）</li>
  <li>IPC: 程序間通訊（Inter-Process Communication）</li>
  <li>ISA: 指令集架構（Instruction Set Architecture）</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>KB: 千位元組（Kilobyte）</li>
  <li>KLU: Clark Kent LU 稀疏直接電路求解器</li>
  <li>KV: 鍵值注意力快取（Key-Value）</li>
  <li>LAN: 區域網路（Local-Area Network）</li>
  <li>LCC: Lagrange 編碼計算（Lagrange Coded Computing）</li>
  <li>LIQB1: 液態語言 64 位元組二進位線格式第 1 版</li>
  <li>LLM: 大型語言模型（Large Language Model）</li>
  <li>LP: 線性規劃（Linear Programming）</li>
  <li>LRAT: 線性歸結非對稱重言式證明格式</li>
  <li>LUT: 查詢表（Lookup Table）</li>
  <li>LUT4: 四輸入查詢表</li>
  <li>M3U: Apple M3 Ultra</li>
  <li>MAC: 乘加運算（Multiply-Accumulate）</li>
  <li>MB: 百萬位元組（Megabyte）</li>
  <li>MCP: 模型上下文協定（Model Context Protocol）</li>
  <li>MDS: 最大距離可分代數編碼（Maximum Distance Separable）</li>
  <li>MEEK: DAC 2025 報導的異質核心級執行檢查器</li>
  <li>MICRO: IEEE/ACM 國際微架構研討會</li>
  <li>MLX: Apple Silicon 陣列與機器學習框架</li>
  <li>MMIO: 記憶體映射輸入/輸出</li>
  <li>MOESI: 修改-擁有-獨占-共享-無效快取一致性協定</li>
  <li>MOSFET: 金屬-氧化物-半導體場效電晶體</li>
  <li>MOSIX: UNIX 多機作業系統（Multicomputer Operating System for UNIX）</li>
  <li>MT: 多執行緒（Multi-Thread）</li>
  <li>NEON: Arm 進階 SIMD 架構擴充</li>
  <li>NPU: 神經網路處理單元</li>
  <li>NUMA: 非均勻記憶體存取</li>
  <li>NVIDIA: 輝達加速計算廠商</li>
  <li>OOM: 記憶體耗盡中止狀態（Out-of-Memory）</li>
  <li>OS: 作業系統（Operating System）</li>
  <li>OSDI: USENIX 作業系統設計與實作研討會</li>
  <li>OSS: 開源軟體（Open-Source Software）</li>
  <li>PASS: 預先註冊證偽器檢驗通過</li>
  <li>PD: seL4 保護域（Protection Domain）</li>
  <li>PID: 程序識別碼（Process Identifier）</li>
  <li>PMIC: 電源管理積體電路</li>
  <li>POSIX: 可移植作業系統介面</li>
  <li>QCM6490: 高通 Dragonwing 工業級單晶片系統</li>
  <li>QF: 無量詞（Quantifier-Free）</li>
  <li>QNN: 高通神經網路 SDK</li>
  <li>QUIC: 基於 UDP 的多工加密傳輸協定</li>
  <li>RAID: 獨立磁碟冗餘陣列（此處推廣為計算 RAID）</li>
  <li>RAIS: 獨立伺服器冗餘陣列（儲存/伺服器容錯移轉架構）</li>
  <li>RAM: 隨機存取記憶體</li>
  <li>RAPL: 執行平均功率限制硬體能量計數器</li>
  <li>RDMA: 遠端直接記憶體存取</li>
  <li>RISC: 精簡指令集電腦</li>
  <li>RMS: 均方根（Root Mean Square）</li>
  <li>ROM: 唯讀記憶體（Read-Only Memory）</li>
  <li>RPC: 遠端程序呼叫（Remote Procedure Call）</li>
  <li>RRNS: 冗餘餘數系統（Redundant Residue Number System）</li>
  <li>RUP: 反向單元傳播（Reverse Unit Propagation）</li>
  <li>RV32G: 32 位元 RISC-V 通用指令集</li>
  <li>SAT: 布林可滿足性（Boolean Satisfiability）</li>
  <li>SC26: 2026 年國際高效能計算、網路、儲存與分析大會</li>
  <li>SDC: 靜默資料損壞（Silent Data Corruption）</li>
  <li>SGI: 視算科技（Silicon Graphics, Inc.）</li>
  <li>SHA: 安全雜湊演算法（Secure Hash Algorithm）</li>
  <li>SHM: 共享記憶體（Shared Memory）</li>
  <li>SIGBUS: POSIX 匯流排錯誤保護故障訊號</li>
  <li>SIGSEGV: POSIX 區段違例故障訊號</li>
  <li>SIMD: 單指令多資料流</li>
  <li>SLA: 服務等級協議（Service-Level Agreement）</li>
  <li>SLS: 單層儲存（Single-Level Store）</li>
  <li>SNN: 脈衝神經網路（Spiking Neural Network）</li>
  <li>SNR: 訊雜比（Signal-to-Noise Ratio）</li>
  <li>SPEF: 標準寄生參數交換格式</li>
  <li>SPICE: 積體電路重點模擬程式</li>
  <li>SRAM: 靜態隨機存取記憶體</li>
  <li>SSCC: IEEE 亞洲固態電路會議（A-SSCC）</li>
  <li>SSH: 安全外殼協定（Secure Shell）</li>
  <li>SSI: 單一系統映像（Single System Image）</li>
  <li>SWIM: 可擴展弱一致性感染式程序群組成員協定</li>
  <li>TB: 太位元組（Terabyte）</li>
  <li>TB4: Thunderbolt 4 互連</li>
  <li>TB5: Thunderbolt 5（80/120 Gbps）互連</li>
  <li>TCP: 傳輸控制協定</li>
  <li>TDP: 熱設計功耗（Thermal Design Power）</li>
  <li>TFLOPS: 每秒兆次浮點運算</li>
  <li>TI: 德州儀器（Texas Instruments）</li>
  <li>TOPS: 每秒兆次操作</li>
  <li>UC: 加利福尼亞大學（University of California）</li>
  <li>UCB: 通用編碼基底（Universal Coding Basis）</li>
  <li>UIUC: 伊利諾大學厄巴納-香檳分校</li>
  <li>ULP: 末位單元（Unit in the Last Place）</li>
  <li>UMA: 統一記憶體架構（Unified Memory Architecture）</li>
  <li>UN: 聯合國（United Nations）</li>
  <li>UNIX: 貝爾實驗室多使用者作業系統譜系</li>
  <li>USB: 通用序列匯流排</li>
  <li>USB4: 第四代通用序列匯流排</li>
  <li>UTC: 協調世界時</li>
  <li>VFS: 虛擬檔案系統（Virtual Filesystem）</li>
  <li>VM: 虛擬機器（Virtual Machine）</li>
  <li>WAI: 世界-代理介面（World-Agent Interface）</li>
  <li>WAI2: 世界-代理介面第 2 版</li>
  <li>WAIOS: 硬體不變作業基底</li>
  <li>WAN: 廣域網路（Wide-Area Network）</li>
  <li>WASI: WebAssembly 系統介面</li>
  <li>WASM: WebAssembly</li>
  <li>WGSL: WebGPU 著色語言</li>
  <li>WLIQKV01: 解聚整數 KV 快取線訊框魔數</li>
  <li>WPP: 世界人口展望（World Population Prospects）</li>
  <li>XNU: macOS 混合核心</li>
  <li>ZC1: 零拷貝第 1 版區段格式</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  存檔列印版：<a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML 轉 PDF</a> · 確定性與即時跨廠商回執（<code>11 / 11</code> 個檔案，經 <code>--verify-replay</code> 完成 SHA-256 校驗）：<a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a>（<code>sha256: b2d976cf9ce3a85f...</code>） · 即時三廠商摘要：<a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **核心原則：算力可及性本身就是產品，護城河不是。** 面對 2026 年年中估計 **`83.01 億`（`8.301 billion`）** 全球人口（`UN WPP 2024`），數十億台效能強勁的筆記型電腦、桌上型電腦、工作站與邊緣模組閒置在單一廠商軟體孤島之後，而集中式資料中心卻因硬體供應瓶頸與每台伺服器 `2.5 kW` 的專用化門檻對前沿推論實行配給。Open Interface Engineering 建構**計算 RAID**，使自有硬體無條件歸其擁有者保有，將預設拒絕的能力沙箱（`seL4` 保護域與 `WASI` 膠囊）作為排程的唯一單元而非主機 root 權限，並在適用代數校驗或同位校驗的場景下，使跨越競爭晶片製造商的容錯執行僅消耗單次執行能量的 **`1.006×` 至 `1.503×`**，而非 **`5.000×`** 的蠻力拜占庭複製。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

將異質電腦匯集成一個可靠、高吞吐的計算池，在歷史上反覆受挫於兩個相反極端：當細粒度缺頁異常或脈動激活跨越比封裝內連線慢 `250×` 至 `14,124×` 的區域網路互連時，透明單一系統映像（`SSI`）核心立即崩潰；而樸素拜占庭容錯（`BFT`）將計算能耗乘以 `2f + 1`（$f = 2$ 時為 `5.0×`），且在 `1-4 ULP` 的跨廠商浮點飄移下徹底失效。另一方面，密碼學外包（`FHE` 與 `zkML`）將證明者能耗推高 **$10^3\times$ 至 $10^5\times$**，使日常隱私計算在經濟上遙不可及。

本研究形式化並實證驗證了**面向液態矽基的計算 RAID**：一種將經典儲存陣列冗餘概念（`RAID 0`、`RAID 1`、`RAID 5`、`RAID 6`、背景 `Scrub` 與 `Hot Spare` 容錯移轉）映射到精確整數計算態射（$H_{\text{proc}} = 0$）上的能力沙箱化體系。我們將合成 `TDP × 使用率` 估算（`Phase 0` 遙測升級）與固定測試字串（`"mill-core-step-canonical"`）替換為橫跨三種物理矽基架構的**即時多廠商硬體執行（`Phase 1`）**，涵蓋 **`Apple M3 Ultra`**（`arm64` macOS，透過 `macmon pipe` 取得無根權限 `IOReport`）、**`AMD Ryzen AI Max+ 395`**（`x86_64` Linux，`RAPL` `energy_uj` + `amdgpu` hwmon）與 **`Intel Core i9-13900H`**（`x86_64` Linux，`RAPL` `energy_uj`）。全部五組被測負載（`W1` 規範 `(3,4,5)` 與持續 `8` 三元組畢達哥拉斯 Givens 蝶形運算、`W2` `512×512` `int8`/三值 `GEMM`、`W3` `4096` 規模分塊 `GEMM` 與 `W4` `64` 詞元自迴歸解碼）在三家晶片商上均輸出 **100% 相同的 `SHA-256` 與 `BLAKE3` 摘要**，同時能效勝出者在不同負載形態間發生 **`4.4×` 至 `6.0×`** 的翻轉。在每項假說 **`10,000` 次確定性故障注入試驗（`H0` 至 `H4` 加負對照）** 中：遞進 `Compare-3 -> 3-of-5` 仲裁（`H0`）相對 `Always-5` 節省 **`39.90%` 同質 / `72.89%` 依焦耳排序的異質能量**（漏檢故障 `0 / 10,000`）；Reed-Solomon `MDS` 編碼 `GEMM`（`H1`）僅以 `5` 副本鏡像能量的 **`0.301×`（$K=8, N=12$）與 `0.400×`（$K=4, N=8$）** 執行（漏檢拜占庭或擦除損壞 `0 / 10,000`）；提交後秘密種子 Freivalds 校驗（`H2`）以 **`1.0057×`**（$n = 4096$）的單次執行能量擷取 **`10,000 / 10,000`（`100%`）** 欺騙固定向量 Huang-Abraham `ABFT`（`100%` 假接受）的零空間偽造矩陣；能力大小感知的 `LP` 條帶化（`H3`）解釋了寬鬆容量下 `mac-ssi` 的 `40 -> 22 tok/s` `3` 節點降速現象，並在緊截止期下相對均分條帶化節省 **`45.02%` 能量（總完工時間提速 `2.53×`）**；單晶片 `1.5×` 衝擊（`H4`）嚴格遵循精確的 $1 + 0.5/N$ 計算池界限（$N = 5$ 時為 **`+10.00%`**，對比單晶片 `+50.0%`，摘要保持 `100%` 不變）；而 `7` 步有序策略編譯器將 **`10,000 / 10,000`** 含分支解析器/提交核心嚴格路由至 `parity_eligible = false`。

| 標籤 | 認識論與遙測範圍（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`） |
| :--- | :--- |
| **實測（即時機群 / Measured (Live Fleet)）** | Open Interface Engineering 附帶密碼學摘要（`SHA-256` + `BLAKE3`）的可重現執行。本研究中的硬體遙測嚴格屬於 `reported_j`（`Apple M3 Ultra` 上透過 `macmon pipe` 採集的 `macOS` 無根權限 `IOReport`；`AMD Zen 5` 與 `Intel Core i9-13900H` 上透過 `Linux` `powercap` `intel-rapl:0/energy_uj` 與 `amdgpu` hwmon 採集），絕不與外部直流分流器 `measured_j`（`Jetson Thor` 上的 `TI INA238`）、`SPICE` 模型 `est_j` 或 `unmetered` 軟體重放相加或混同。 |
| **文獻報導（Literature / Reported）** | 外部作者在其各自測試平台上發表的同儕審查系統、容錯或電路測量結果（`uBFT`、`Chop Chop`、`Contagion`、`HeteroMosaic`、`ParaVerser`、`MEEK`、`CENTAUR`、`Occamy`）。 |
| **廠商公開（Company-reported）** | 廠商揭露的矽晶片規格、定價或機架功率包絡（`Apple`、`AMD` / `Taalas`、`Marvell` / `Penguin Solutions`），當一手揭露缺失細節時明確標註未核驗的非正式宣稱。 |
| **推演預測（Projection）** | 基於明確陳述參數的解析縮放界限（例如 `Apple M6` 世代效能提升或 `UN WPP 2024` 2026 年中人口分母）。 |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. 所有權、能力邊界與四十年單一系統映像的教訓

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 為何算力可及性勝過人為護城河，以及隱私資料如何改變成本方程

將算力編排當作專有收租層，是在重演雲端鎖定的核心錯誤：使用者交出硬體與私有上下文的控制權，只為回租批次端點。在液態矽基架構下，**算力可及性本身就是產品，護城河不是**：

1. **自有硬體置於本地擁有者主權之下。** 加入家庭、實驗室、企業或公共計算池絕不讓渡 root 憑據或環境 `POSIX` 檔案系統可見性。每個參與者均保留單方面即時撤銷權（`revoke_cdt_and_zeroize`）。
2. **預設拒絕的能力沙箱是排程的唯一單元。** 工作負載僅以有界 `64` 位元組 `LIQB1`（[`/papers/liquid-language/`](/papers/liquid-language/)）或 `WAIOS-SLS-ZC1`（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）態射的形式抵達，執行於 `seL4` 保護域（輸入區段 `perms = "r"`，零環境網路通訊端）或確定性 `wasm32-wasip1` 膠囊之中。
3. **坦誠面對隱私資料熱力學（`$10^3\times$-$10^5\times$` 密碼學稅對比 `~1.01×` 本地先算後驗）。** 當輸入公開或在擁有者可信本地機群（如工作室的 Mac 與 Linux 工作站）內共享時，作業可透過 `MDS` 同位校驗或遞進仲裁自由分片跨節點執行。而當輸入包含敏感個人、臨床或 `BCI` 感覺狀態（[`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)）時，將原始分片外包給不可信第三方節點會洩漏明文，而把稠密 `GEMM` 塞進全同態加密（`FHE`）或零知識機器學習證明（`zkML`）則會使能耗與延遲暴漲 **$10^3\times$ 至 $10^5\times$** [1]。計算 RAID 坦率劃定而非掩蓋這一邊界：私有負載駐留在擁有者控制的硬體上（使用經 `CAS` 拉取的公共權重或公共 Mill Core），並依託本地 `~1.01×` Freivalds 清洗或可信飛地能力隔離，而非在不可信節點上白白燒掉 `10,000×` 的證明者焦耳。

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 歷史審計：九代單一系統映像（`SSI`）與計算池架構（`1985-2026`）

在設計分散式計算池之前，必須誠實面對五十年作業系統史的經驗教訓。所有試圖讓獨立電腦假裝透過商用連線共享均勻奈秒級 RAM 的系統，都撞上了同一堵物理牆；而所有存續下來的系統，都尊重顯式的耦合邊界：

| 系統與年代 | 架構機制 | 成功之處 | 停滯原因或其物理邊界所在 |
| :--- | :--- | :--- | :--- |
| **`MOSIX`**（`1985-2018`）[2] | 核心級透明 UNIX/Linux 程序遷移（`fork` + 動態負載平衡） | 粗粒度 CPU 密集型批次程序可在大學叢集間順暢遷移 | 共享記憶體執行緒、`mmap` 區域、GPU 上下文與作用中 `IPC` 通訊端將程序釘死在宿主節點 |
| **`Sprite`**（`UC Berkeley`，`1988`）[3] | 共享網路檔案系統 + 桌面工作站閒置期程序驅逐/遷移 | 配合快速遠端檔案快取成功收割閒置工作站週期 | 每次遠端系統呼叫都回傳給宿主工作站，在 I/O 密集負載下引發協調器瓶頸 |
| **`Amoeba`**（`1990`）[4] | 微核心 + 密碼學能力物件 + 共享機架處理器池 | 清晰的能力安全模型（`port + rights + random check field`）與高速 `RPC` | 要求放棄既有 `POSIX` 應用；缺少零拷貝加速器記憶體或代數容錯編碼 |
| **`Plan 9`**（`Bell Labs`，`1990-1995`）[5] | 每程序命名空間透過 `9P` 掛載遠端 `CPU`、儲存與裝置伺服器 | 憑藉顯式分布理念延續至 Linux 命名空間與 `WASI` | 從未嘗試核心下張量分片、GPU 工作集規劃或拜占庭矽晶片校驗 |
| **`Kerrighed` / `OpenSSI`**（`2001-2010`）[6] | 完整單 Linux 核心幻象（`PID`、`IPC`、軟體缺頁 `DSM`） | 將未修改的多程序腳本當作單台虛擬機器執行 | 在沉重的 Linux 核心修補維護成本與乙太網路上 `4 KB` 缺頁乒乓（`偽共享`）中崩潰 |
| **`SGI Altix`**（`NUMAlink`，`2003-2011`） | 跨越數百插槽的專有硬體快取一致性 `ccNUMA` 互連織網 | 為 `HPC` 共享記憶體程式提供亞微秒級遠端快取行載入 | 極其高昂的專有織網成本，且**零故障隔離**：單次不可恢復的 `ECC` 或核心故障即可拖垮整套多機架 `SSI` |
| **`HTCondor`**（`1988-至今`）[7] | ClassAd 能力配對 + 跨閒置機器的整作業檢查點/遷移 | 在國家實驗室粗粒度獨立作業上保持 `38` 年生產壽命 | 排程整份作業（`分鐘至小時`），不適用於亞秒級互動推論或編碼矩陣分塊 |
| **`BOINC`**（`2004-至今`）[8] | 採用冗餘多主機複製（`Compare-2/3`）的全球志願計算池 | 在數百萬台主機上驗證了不可信消費級硬體池化的可行性 | 侷限於易平行任務；IEEE-754 浮點差異迫使採用模糊的臨時校驗器（`同質冗餘`） |
| **`mac-ssi`**（`OpenIE`，`2026`，`Measured`） | `ssi run` 整程序派發；`ssi serve` Metal 工作集分片規劃器（`75%-93%` `RAM`）；`ssi-memory` `SIGBUS` `MOESI` `DSM`；`g52` 單節點 Metal 引擎 | `608 GB` `4`-Mac 池；`120B-Q3` 達 **`40 tok/s`（`1` 節點 `M3 Ultra`）** 與 `22 tok/s`（`3` 節點）；`MOESI` `DSM` 硬體實測 **`177 MB/s`**；`g52` `DSA` 單節點核心速率 | 實證表明將可裝入 `1` 個節點的 `66 GB` 模型跨 `3` 節點分片反而損失 **`45%` 速度（`40 -> 22 tok/s`）**，且 `177 MB/s` `TCP` `DSM` 比 `2.5 TB/s` `UltraFusion` 慢 **`14,124×`** |

歷史裁決清晰無誤：**`mac-ssi` 的 `g52` 單節點 Metal 引擎與 `ssi run` 粗粒度放置之所以成功，與 `Plan 9`、`HTCondor` 和 `BOINC` 成功出於完全相同的物理原因；而將單節點可容納的模型樸素跨 3 節點管線分片之所以降速，與 `Kerrighed` 缺頁 `DSM` 停滯出於完全相同的物理原因。** 互連物理定律禁止把一條 `10 GB/s` 的線纜當作 `2,500 GB/s` 的矽晶片內匯流排使用。

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. 計算 RAID 矩陣、粒度邊界與自由實施邊界

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 將儲存 RAID 映射至精確環計算態射

經典儲存 RAID（Patterson、Gibson 與 Katz，1988 [9]）用遵循顯式條帶化、鏡像、同位校驗與清洗規則的廉價磁碟陣列取代了單台昂貴的大型機磁碟。將 RAID 從被動位元組區塊推廣到主動**計算態射** $y = F(x)$，需要液態矽基（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）確立的一項根本前提：**精確整數/有理數環（$H_{\text{proc}} = 0$）**，從而使獨立矽晶片廠商在相同輸入下產生逐位元完全一致的輸出。只要 $H_{\text{proc}} = 0$ 成立，便自然浮現出六個清晰的**計算 RAID** 等級（`圖 1`）：

| 計算 RAID 等級 | 儲存類比 | 基於 $H_{\text{proc}} = 0$ 態射的計算機制 | 拜占庭 / 落後節點容錯 | 相對 `1×` 單次執行的名義計算能耗 | 適用核心函式類別 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *能力 `LP` 條帶* | 區塊條帶化 | 透過線性規劃 $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ 劃分獨立分塊/批次 $x_i$ | $f = 0$（截止期與記憶體溢出加速器；可與 `Scrub` 或 `RAID 5` 配對） | 本地 `1.00×`；緊截止期 $D$ 下 `1.05×`（比均分低 `45.0%`） | 資料平行分塊、批次預填充，或超出單機工作集的模型（$W_{\text{mem}} > M_1$） |
| **`RAID 1`** · *遞進仲裁* | 磁碟鏡像 | 跨 `3` 家不同廠商執行 `Compare-3`；僅在摘要不一致時升級至 `3-of-5`（`resolve_bft_quorum_5`） | 修復 $f = 2$ 個任意/合謀拜占庭故障（`2f + 1 = 5` 節點池） | **`3.005×`**（相對 `5.0×` `Always-5` 節省 `39.9%` 同質 / **`72.9%` 異質**） | **通用**於所有確定性核心函式，包括含分支解析器、`SAT`/`LRAT` 閘控與 `seL4` 提交 |
| **`RAID 5`** · *`MDS` 編碼同位校驗* | 單/多同位校驗條帶 | 在 $\mathbb{F}_{2^{61}-1}$ 上進行系統化 Reed-Solomon / Cauchy `MDS` 列分塊編碼 $N = K + 2f$ [10, 11] + Berlekamp-Welch 解碼 [12] | `0` 次重試修復 $f$ 個未知位置拜占庭損壞**或** $2f$ 個落後節點擦除 | $f = 2$ 時 **`1.503×`**（$K=8,N=12$）至 **`2.002×`**（$K=4,N=8$） | 線性與雙線性運算子（`int8` / 三值 `GEMM`、卷積、`KV` 投影；$\deg = 1$） |
| **`RAID 6`** · *Lagrange `LCC`* | 雙/廣義多項式同位校驗 | `Lagrange 編碼計算` [13]，在 $N \ge (K-1)\deg + S + 2A + 1$ 個點上求值 $\deg$ 次多項式 $F$ | 同時修復 $A$ 個拜占庭敵手**與** $S$ 個落後節點 | $K=4, \deg=2, A=2, S=0$（$N = 11$）時為 **`2.750×`** | 有界次數多項式核心函式（$\deg = 2$ 二次範數/雙線性型；$\deg \ge 3$ 時切換回 `RAID 1`） |
| **`Scrub`** · *秘密種子 Freivalds* | 背景介質清洗 | 單工作節點計算 $C = AB$；驗證器用 $2f+1$ 個提交後秘密種子檢驗 $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ [14] | 以機率 $1 - (2^{61}-1)^{-(2f+1)}$ 擷取**任意**偽造矩陣，失敗時升級 | $p_{\text{fault}} = 10^{-3}$ 下 **`1.0057×`**（$n = 4096$）至 **`1.031×`**（$n = 512$） | 計算重、驗證輕的非對稱任務（`GEMM`、`SAT`->`LRAT`、綜合->`CEGIS` 見證校驗） |
| **`Hot Spare`** · *`CAS` 重放與護盾* | 熱備盤重建 | 內容定址 `BLAKE3` `WAIOS-SLS-ZC1` 區段（`2.92 ns` 綁定）+ $1 + (\alpha - 1)/N$ 異質計算池替代 | 跨 `ARM64` 與 `x86_64` 節點的瞬時無狀態容錯移轉 | `0` 待命計算；`1 + 0.5/N` 機群變異數護盾 | 無狀態/檢查點化的 Mill Core、固化 `SLS` 技能與解聚 `WLIQKV01` 快取 |

![圖 1：計算 RAID 分類體系、能耗倍率與四級執行粒度](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 四級耦合粒度原則（`指令 / 核心函式 / 函式 / 程式`）

計算 RAID 原語究竟是勝出還是退化，受四個物理粒度上算術運算量與互連傳輸量之比的支配：

1. **第 1 級：指令 / 快取行 / 缺頁 `DSM`（`< 1 ns` 計算對比 `10-200 µs` 線纜故障）：** 一台 `Apple M3 Ultra` 透過封裝內 `UltraFusion` 中介層傳輸資料的頻寬高達 **`2,500 GB/s`**（`2.5 TB/s`）。直連 `Thunderbolt 5`（`TB5`）線纜提供 `80 Gbps`（雙向各 **`10 GB/s`**，即 **`250×` 頻寬斷崖**），`USB4`（`30 Gbps`）提供 **`3.75 GB/s`**（`667×` 斷崖），而 `mac-ssi` 基於 `IP`/`TCP` 的 `SIGBUS` `MOESI` 缺頁 `DSM` 僅達到 **`177 MB/s`**（比 **`UltraFusion` 低 `14,124×`**）。因此，指令級容錯必須嚴格留在晶片上透過 `6` 通道 `RRNS` 模數 $\{241, 247, 251, 253, 255, 256\}$ 實現（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)），絕不可跨越網路通訊端。
2. **第 2 級：粗粒度運算子核心函式（`n >= 4096` `GEMM` 分塊或容量溢出層）：** 一個 $n \times n$ `GEMM` 在 $3n^2$ 位元組上執行 $2n^3$ 次運算（$O(n)$ 算術強度）。當模型已經能裝入單台主機的 GPU 工作集時，跨 `TB5` 或 `USB4` 分片既損速度又費能量（`mac-ssi` `120B-Q3` `40 -> 22 tok/s`）；但當發生**記憶體容量溢出**（$W_{\text{mem}} > M_1$，如跨 `608 GB` 執行 `400B-600B` 模型）或遇到**緊延遲截止期**（$D < W / r_1$）需要平行分塊吞吐並配合 `Scrub`（`Freivalds`）或 `RAID 5`（`MDS` 同位校驗）時，分片則取得決定性勝出。
3. **第 3 級：能力函式 / 技能態射（`LIQB1` / `WAIOS-SLS-ZC1` 沙箱）：** 在 `seL4` 保護域或 `WASI` 膠囊內執行的自包含態射（`64 B` 至 `256 KB` 輸入、`32 B` `BLAKE3` 回執）是 `RAID 1` 遞進仲裁、$K = 4$ 推測延續與 `Hot Spare` 跨 ISA 重放的**首要甜區**。
4. **第 4 級：整支程式 / 批次工作單元（`ssi run`、`HTCondor`、`BOINC`）：** 零執行期網路柵欄；將整份作業放置到能耗最低的閒置主機上幾乎不產生互連開銷。

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 自由實施（`FTO`）邊界：儲存/伺服器 `RAIS` 對比代數編碼計算

清晰的技術與法律界線將儲存/設備伺服器冗餘與代數計算 RAID 區分開來：

- **儲存與虛擬伺服器設備冗餘（`RAIS`）：** 授權專利 `US 12,710,880 B2` 及延續申請 `US 2026/0377069 A1`（受讓人 *Deeply Human Inc.*，「獨立伺服器冗餘陣列」）針對的是在網路附加伺服器設備之間分布並重構**已儲存的資料區塊、虛擬伺服器狀態卷與儲存控制器同位校驗條帶**，作為磁碟級 RAID 的硬體/儲存容錯移轉替代方案。
- **基於精確環態射的代數計算 RAID：** 本研究中的任何原語均不條帶化被動磁碟卷或虛擬機器區塊映像。相反地，計算 RAID 直接立足於**數十年歷史且已進入公有領域的數學與電腦科學基礎**：隨機化多項式恆等矩陣驗證（`Freivalds`, `1979` [14]）、有限體多項式內插與錯誤定位解碼（`Reed & Solomon`, `1960` [10]；`Berlekamp & Welch`, `1986` [12]）、矩陣校驗和 `ABFT`（`Huang & Abraham`, `1984` [15]）、MDS 編碼分散式線性代數（`Lee et al.`, `2018` [11]）、`Lagrange 編碼計算`（`Yu et al.`, `2019` [13]）以及經形式化驗證的能力微核心（`seL4`, `Klein et al.`, `2009` [16]）。在帶有 `BLAKE3` 回執校驗與蘭道爾能量排程的無狀態能力有界態射上運作，佔據了一個正交且根植於既有公知技術的數學領域。

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. 熱力學選擇準則、交叉不等式與 7 步策略編譯器

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 蘭道爾倍數目標（`方程 1-2`）與三條精確交叉不等式

為在無任意啟發式規則的情況下排序容錯方案，每一個滿足目標故障/落後契約 $(f, S)$ 與機密性邊界 $\mathcal{C}$ 的候選方案 $s$，均依其相對於 `CODATA 2022` 室溫（`300 K`）熱力學位元提交下界（$k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$）[17] 的無因次**蘭道爾倍數** $\Lambda_s$ 來定價：

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

其中 $B$ 表示提交給呼叫方的有效輸出位元數，$E_s$ 為單一同質遙測類別（`measured_j`、`reported_j` 或 `est_j`）下方案 $s$ 的總期望能耗。在滿足殘餘漏檢故障上限 $\varepsilon_{\text{accept}}$ 與延遲截止期 $D$ 的有效方案 $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ 中，最佳方案 $s^*$ 求解：

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

求解方程 `(2)` 可得出**三條閉式交叉不等式**（`/data/liquid-raid/policy-compiler-and-landauer.json`）：

1. **不等式 1：只要存在廉價的非對稱驗證，先算後驗（`Scrub`）便嚴格優於編碼同位校驗（`RAID 5`）：**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   對於 $n = 4096$、$f = 2$ 與 $p_{\text{fault}} = 10^{-3}$ 的 $n \times n$ `GEMM`，$(2f+1) = 5$ 次 Freivalds 校驗耗費 $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$，加上 $0.002 E_{\text{single}}$ 期望恢復能耗 = **`1.0057×`**，比 $K = 8, N = 12$ `MDS`（`1.503×`）低 **`33.1%`**，比靜態 `5` 副本鏡像（`5.000×`）低 **`79.89%`**。
2. **不等式 2：當驗證需要重新求值且多項式次數 $\deg$ 較小時，編碼同位校驗（`RAID 5` / `RAID 6` `LCC`）優於遞進鏡像（`RAID 1`）：**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   當不存在亞立方驗證器時（例如矩陣-向量流或輸出校驗等價於完整求值的多層多項式區塊），線性 `MDS`（$\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times$-$2.00\times$）與二次 `LCC`（$\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$）擊敗 `Compare-3 -> 5`（`3.005×`），而三次及以上多項式（$\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$）與非多項式分支則交叉切換至 **`RAID 1` 遞進鏡像**。
3. **不等式 3：能力 `LP` 條帶化（`RAID 0`）僅在容量溢出或緊截止期時啟動：**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   由於 $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$，當節點 $1$ 已經擁有最低 $e_{\text{comp},1}$ 且滿足截止期 $D$ 時，跨越 $e_{\text{move},i} > 0$ 的遠端鏈路進行條帶化**絕不可能**降低無約束能耗。

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 七步有序策略編譯器（`契約 -> 能量 -> 延遲 -> 供給`）

執行期透過一條確定性 `7` 步詞典序管線編譯每個 `.liq` 或 `WAIOS-SLS-ZC1` 核心描述元，強制執行嚴格優先級順序（**`1. 契約與能力 -> 2. 能量 -> 3. 延遲 -> 4. 供給`**）：

1. **第 1 步（`契約 / 能力門`）：** 校驗顯式 `seL4` `CapDL` 或 `WASI` 資源界限；立即拒絕環境 `POSIX` 權限（`admitted = false`）。
2. **第 2 步（`精確環確定性門`）：** 檢查 $H_{\text{proc}} = 0$。具有 `ULP` 結合律飄移的浮點核心無法使用精確跨廠商雜湊投票，會被釘選至單架構執行或區間界限（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。
3. **第 3 步（`機密性門`）：** 若輸入帶有私有/敏感標籤，禁止不可信外部分片；選擇本地自有硬體 `Scrub`（`~1.01×`），除非顯式授權 `FHE`/`zkML` 預算（$10^3$-$10^5\times$）。
4. **第 4 步（`代數線性度與同位校驗資格門`）：** 檢查 AST 分支熵與多項式次數。任何資料相依分支（`if`、鉗位、查詢表控制流、分詞器合併、`SAT`/`LRAT` 步進）均強制設定 **`parity_eligible = false`**，無條件排除 `RAID 5` 與 `RAID 6`。
5. **第 5 步（`蘭道爾能量最小化`）：** 在通過第 1-4 步的所有方案中，選取最小化 $\Lambda_s$ 的 $s^*$（`Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `遞進 Compare-3->5` $<$ `靜態 Always-5`）。
6. **第 6 步（`截止期 LP 條帶化`）：** 求解不等式 3（`solve_capability_lp`），嚴格依 $e_{\text{comp},i} + e_{\text{move},i}$ 升序喚醒遠端節點，僅喚醒至滿足 $D$ 與 $M_i$ 為止。
7. **第 7 步（`多廠商供給與熱備多樣性`）：** 將不同矽晶片廠商（`Apple`、`AMD`、`Intel`、`NVIDIA`、`Qualcomm`）分配至獨立的仲裁槽位，使任何關聯微架構勘誤或單一晶片供給衝擊都不會危及計算池。

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. 即時三廠商硬體執行（`Phase 0` 遙測與 `Phase 1` 摘要）

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 在即時機群硬體上替換 `TDP × 使用率`（`Phase 0`）與固定測試字串（`Phase 1`）

先前的初步叢集估算常透過 `TDP × 使用率` 近似能量，並在 `ucb-silicon` 中使用確定性固定字串（`"mill-core-step-canonical"`）測試獨立的 `#![no_std]` 仲裁組合子。為同時補齊這兩項缺口：

- **`Phase 0`（無根權限硬體計數器遙測）：** 在 `macOS arm64` 上，我們的測試框架透過 `macmon pipe` 無根權限串流採集 `100 ms` `IOReport` 硬體能量遙測（`chip_power`、`cpu_power`、`gpu_power`、`sys_power` -> `reported_j`）。在 `Linux x86_64` 上，它在核心函式執行前後從 `/sys/class/powercap/intel-rapl:0/energy_uj` 讀取精確的硬體封裝微焦耳計數器，並配合 `25 ms` `/sys/class/hwmon/*/power1_average` `amdgpu` 遙測（`reported_j`），離開時清理 `/tmp` 中的所有暫存編譯產物。
- **`Phase 1`（即時三廠商 `W1`-`W4` 執行與仲裁）：** 於 `2026-12-03 UTC`，完全相同的 C11 整數核心函式（`-O3`，`Apple clang 21.0.0` 原生 `ARM64 NEON` 對比 `Ubuntu clang 21.1.8` `x86_64 AVX2`）透過 `SSH` 在來自三家競爭矽晶片廠商的三台物理機器上即時執行（`/data/liquid-raid/live-cross-vendor-digests.json`）：
  1. **廠商 1（`Apple`）：** `Apple M3 Ultra` 工作站主機（`Darwin 27.2.0 arm64`，**`Apple M3 Ultra`**，`256 GiB` `UMA`）。
  2. **廠商 2（`AMD`）：** `framework-128gb-0001`（`Linux 7.0.0-44-generic x86_64`，**`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**，`128 GiB`）。
  3. **廠商 3（`Intel`）：** `djc-asus-rog`（`Linux 7.0.0-43-generic x86_64`，**`13th Gen Intel Core i9-13900H`**）。

| 即時負載（`Phase 1`） | `Apple M3 Ultra`（`arm64` `IOReport` `reported_j`） | `AMD Ryzen AI Max+ 395`（`x86_64` `RAPL` `reported_j`） | `Intel Core i9-13900H`（`x86_64` `RAPL` `reported_j`） | 即時三廠商一致 `BLAKE3` 與 `SHA-256`（`0` 位元飄移） |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` 規範 `(3,4,5)` 蝶形運算**（`dim = 4096`，`12` 層，`32 KB`） | **`0.027 ms`**（`0.0028 J` `reported_j`） | `0.095 ms`（`0.0888 J` `reported_j`） | `0.075 ms`（`0.1182 J` `reported_j`） | `BLAKE3`：`bd46d6925ab260c7...` · `SHA-256`：`e9a284015ea76a99...`（**3/3 + Python 精確一致**） |
| **`W1` 持續 `8` 三元組蝶形運算**（`dim = 4096`，`25,000` 次鏈式通道） | **`906.69 ms`**（**`99.31 J`**，`3.97 mJ/pass`） | `5,737.56 ms`（`331.15 J`，`13.25 mJ/pass`） | `5,509.07 ms`（`307.61 J`，`12.30 mJ/pass`） | `BLAKE3`：`8211a656f4e2e71d...` · `SHA-256`：`572ddcff86c5ac60...`（**3/3 精確一致**） |
| **`W2` `Int8 × 三值 GEMM`**（`n = 512`，`160` 趟，`1.05 MB`） | **`360.31 ms`**（**`37.65 J`**，**`0.235 J/GEMM`**） | `2,822.83 ms`（`224.79 J`，`1.405 J/GEMM`） | `3,092.31 ms`（`105.98 J`，`0.662 J/GEMM`） | `BLAKE3`：`b65079d3e187634f...` · `SHA-256`：`97727dd81e7eefdd...`（**3/3 精確一致**） |
| **`W3` 分塊 `Int8 × 三值 GEMM`**（`512 × 4096 × 4096` 分塊，`2` 趟，`8.39 MB`） | **`391.41 ms`**（**`37.33 J`**，**`18.66 J/tile`**） | `2,129.22 ms`（`130.59 J`，`65.30 J/tile`） | `2,478.74 ms`（`109.73 J`，`54.86 J/tile`） | `BLAKE3`：`b607557df922a974...` · `SHA-256`：`f15262d9b22491bf...`（**3/3 精確一致**） |
| **`W4` `64` 詞元 Mill-Core 解碼**（`d = 512`，`vocab = 4096`，`120` 條流 = `7,680` tok） | `8,981.39 ms`（`922.39 J`，`120.1 mJ/tok`） | `5,761.30 ms`（`363.51 J`，`47.3 mJ/tok`） | **`5,167.70 ms`**（**`209.30 J`**，**`27.3 mJ/tok`**） | `BLAKE3`：`18db1da15ca03b7f...` · `SHA-256`：`de87a83f8651ec3a...`（**3/3 精確一致**，詞元 `[8,7,7,0,0,9,8,12...]`） |

兩項實證結果尤為突出（`圖 2`）：

1. **真實三廠商 `3-of-4`（$f = 1$）與 `3-of-5`（$f = 2$）仲裁閉環（`10,000 / 10,000` 次試驗）：** 由於 `Apple`、`AMD` 與 `Intel` 在全部五組負載上獨立產生完全相同的 `256` 位元摘要（且 `W1` 逐通道匹配獨立純 Python 參考實作：`[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`），將這些即時物理廠商摘要直接送入 `resolve_bft_quorum_4`（`3` 家即時廠商 + `1` 個拜占庭故障）與 `resolve_bft_quorum_5`（`3` 家即時廠商 + `2` 個同時合謀或獨立的拜占庭故障），在 **`10,000 / 10,000`（`100.0%`）** 次隨機槽位排列中全數成功修復，同時 `100%` 拒絕 `2-of-4` 分裂與 `2-of-5` 三重故障越界。
2. **峰值 `TOPS` 在不同負載形態下失效的即時鐵證：** `Apple M3 Ultra` 在可 SIMD 向量化的 `GEMM` 與 `4096` 寬蝶形負載（`W1`-`W3`）上取得 **`5.4×` 至 `7.8×` 的掛鐘速度優勢**以及 **`3.3×` 至 `6.0×` 更低的 `reported_j`**（`W2` 上 `0.235 J` 對比 `1.405 J`）。然而在 `W4`（嚴格受限於 `64` 位元截斷整數除法的單核心串列自迴歸迴圈）上，高加速時脈 `x86_64` 核心（`Intel Core i9-13900H` 為 **`209.30 J`**，`AMD Ryzen AI Max+ 395` 為 **`363.51 J`**）卻以 **`4.41×` 與 `2.54×` 更低的 `reported_j`** 反超 `M3 Ultra`（`922.39 J`，因僅為一個純量執行緒保持 `32` 核心 `256 GB` `UMA` 封裝喚醒就會消耗約 `102.7 W` 晶片功率）。唯有依負載類型索引的即時 `reported_j` / `measured_j` 查詢表（而非峰值 `TOPS`）才能將 `W3` 與 `W4` 各自路由至其真正的能量極小值。

![圖 2：即時三廠商硬體逐位元一致回執與 H0-H4 故障注入基準測試](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. 可證偽評估：`H0`-`H4` 與負對照（各 `10,000` 次試驗）

`scripts/liquid-raid/run_computational_raid_experiments.py` 中的每項假說（`master_seed = 20261203`，每方案 `10,000` 次試驗，經 `--verify-replay` 驗證確定性重放）均檢驗一道具體的定量門檻：

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` 遞進鏡像（`Compare-3 -> Escalate-5` 對比 `Always-5`）

在 `5` 廠商池的 $f = 2$ 拜占庭威脅模型下，初始僅執行 `2` 個副本無法抵禦合謀攻擊，因為兩個合謀拜占庭節點可以就偽造摘要達成一致。透過鴿籠算術，初始執行 **`3` 個獨立廠商節點（`Compare-3`）** 即可封堵這一漏洞：若 `5` 節點池中至多有 $f = 2$ 個故障節點，則任意 `3` 個意見一致的節點中至少包含 $3 - 2 = 1$ 個誠實節點，從而使 `3` 路全票一致在不產生假接受的前提下精確成立。僅當第 1 階段觀察到分歧時，協調器才喚醒節點 `4` 與 `5` 執行 `resolve_bft_quorum_5`（`/data/liquid-raid/h0-escalating-mirror.json`）：

- **標稱 `SDC`（$p_{\text{fault}} = 10^{-3}$）：** 在 `26 / 10,000` 次試驗中升級（`3.0052×` 對比 `5.000×` 同質能耗 = **`39.90%` 降幅**，超過 `>= 35%` 門檻；當優先排程焦耳消耗最低的 `3` 台機群主機時，達成 **`72.89%` `reported_j` 降幅** [`1.196 J` 對比 `4.413 J`]），且 **`0 / 10,000` 漏檢故障**。
- **敵對 `5%` 合謀 `f = 2` 拜占庭攻擊 + $10^{-2}$ 隨機故障：** 在 `765 / 10,000` 次試驗中升級，仍節省 **`36.94%` 同質**與 **`67.49%` 異質**能量，且 **`0 / 10,000` 漏檢故障**。（在 $f = 1$ 非合謀池中，`Compare-2 -> Escalate-3` 僅使用 `2.0022` 個副本 = 比 **`4` 路 `BFT` 低 `49.95%`**，比 `Always-3` 低 `33.26%`。）

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-mathbb-f_261-1" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` 編碼同位校驗（$\mathbb{F}_{2^{61}-1}$ 上的 `MDS` 編碼整數/三值 `GEMM`）

將 `int8` 激活矩陣 $A$ 劃分為 $K$ 個列分塊，並在 $N = K + 2f$ 個工作節點（$f = 2$）上求值多項式分片 $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$，使每個工作節點僅計算 `1 / K` 的 `GEMM`。結果返回後，新鮮隨機行投影 $r \in \mathbb{F}_{2^{61}-1}^{n}$ 將矩陣伴隨式坍縮為一維 Reed-Solomon 碼字，透過 Berlekamp-Welch 錯誤定位（`berlekamp_welch_locate_2_errors`）及精確 Lagrange 內插求解（`/data/liquid-raid/h1-coded-matmul-mds.json`）：

- **`K = 4, N = 8`（$f = 2$ 拜占庭或 $2f = 4$ 落後節點）：** 消耗 **`2.0020×`** 單次 `GEMM` 運算 = **`5` 副本鏡像能量的 `0.4004×`**（節省 `59.96%`，通過 `<= 0.5×` 門檻），在 **`10,000 / 10,000`** 次未知位置拜占庭與 `4` 分片擦除試驗中全數恢復精確有號整數（`0` 漏檢損壞）。
- **`K = 8, N = 12`（$f = 2$ 拜占庭或 $2f = 4$ 落後節點）：** 消耗 **`1.5029×`** 單次 `GEMM` 運算 = **`5` 副本鏡像能量的 `0.3006×`**（節省 `69.94%`），同樣達成 **`10,000 / 10,000`** 逐位元精確恢復（`0` 漏檢損壞）。

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` 先算後驗（`秘密種子 Freivalds` 對比偽造攻擊下的 `Huang-Abraham ABFT`）

經典 Huang-Abraham `ABFT` [15] 使用**固定且公開已知的權重向量** $\mathbf{1} = (1, \dots, 1)^T$ 檢查列和與行和。在 `10,000` 次對抗試驗（`/data/liquid-raid/h2-freivalds-verify-first.json`）中，攻擊者注入同時位於 $\mathbf{1}$ 的左、右零空間內的平衡 $2 \times 2$ 棋盤格擾動（$\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$）：

- **固定向量 Huang-Abraham `ABFT`：** 遭遇 **`10,000 / 10,000`（`100.0%`）假接受**，每一個被竄改的矩陣都靜默通過了列和與行和不變量檢查。
- **提交後秘密種子 Freivalds（$2f + 1 = 5$ 次檢驗 $\pmod{2^{61}-1}$）：** 由於 $r^{(1)}, \dots, r^{(5)}$ 是在工作節點提交 $C'$ *之後*才由 CSPRNG 抽取的，敵手欺騙成功的可靠性機率至多為 $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$。秘密種子 Freivalds 擷取 **`10,000 / 10,000`（`100.0%`）** 偽造矩陣（`0` 假接受），在 $n = 4096$ 時僅耗費 **`1.0057×`** 單次執行能量（`M3 Ultra` 上 `18.768 J` 對比 `18.663 J`，比 **`Always-5` 低 `79.89%`**），在 $n = 512$ 時為 **`1.0313×`**（遠低於 `1.2×` 門檻）。

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` 能力大小感知 `LP` 條帶化對比均分與 `mac-ssi` 實證錨定

跨實測機群 `W3` 速率求解能力 `LP`（本地 `UltraFusion` 主機 `Apple M3 Ultra` 為 `5.110 tiles/s`、`18.663 J/tile`；經 `10 GB/s` `TB5` 的 `Apple M5 Max` 為 `3.450 tiles/s`、`21.820 J/tile`，含 `0.42 J` `TB5` 搬運能耗；經 `30 Gbps` `USB4` 的 `AMD Ryzen AI Max+ 395` 為 `0.939 tiles/s`、`66.247 J/tile`，含 `0.95 J` 搬運能耗；`/data/liquid-raid/h3-lp-capability-striping.json`），同時證實了不等式 3 的兩個分支：

1. **寬鬆截止期（$W = 100$ 分塊，$D = 25.0\text{ s} \ge 19.57\text{ s}$）：** `LP` 將 **`100.0%` 分配給 `M3 Ultra`，`0.0%` 分配給遠端節點**（`1,866.3 J`），定量解釋了為何當 `Super-120B-Q3`（約 `66 GB`）本就可裝入單台 `256 GB` Studio 的約 `238 GB` Metal 工作集時，`mac-ssi` `ssi serve` 卻從 **`40 tok/s`（`1` 節點 `M3 Ultra`）** 跌至 **`22 tok/s`（`3` 節點 `ggml-rpc`）**。
2. **緊截止期（$W = 100$ 分塊，$D = 14.0\text{ s} < 19.57\text{ s}$）：** 單節點執行無法滿足 $D$。樸素`均分（Equal-Split）`（每節點 `33.33` 分塊）受阻於最慢節點（總完工時間 `35.49 s` = **`2.818 tiles/s`**，違背 `14.0 s` `SLA`！）同時消耗 `3,557.7 J`。能力 `LP` 將 `71.54` 分塊分配給 `M3 Ultra`、`28.46` 分塊分配給 `M5 Max`（`TB5`）、`0.0` 分配給 `USB4` 節點，精確滿足 $D = 14.0\text{ s}$（**`7.143 tiles/s` = 比均分下界快 `2.535×`**），耗能僅 **`1,956.1 J`（降低 `45.02%` 能量**；跨 `10,000` 次隨機緊截止期試驗平均節省 **`44.83%`**，遠高於 `> 15%` 門檻）。

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` 單晶片替換護盾與 `10,000` 次含分支負對照

- **`H4`（`1 + 0.5/N` 機群擾動護盾，`/data/liquid-raid/h4-chip-swap-shield.json`）：** 對 `1` 個節點施加 `1.5×` 世代提速或 `1/1.5×`（`0.667×`）降頻/供給替換時，單晶片架構（$N = 1$）波動 **`+50.00%` / `-33.33%`**（`>= 30%` 劇烈擺動）。而在一個 $N$ 節點能力條帶化液態 RAID 池中，機群容量嚴格遵循 $1 + (\alpha - 1)/N$：**$N = 3$ 時為 `+16.67%` / `-11.11%`**，**$N = 5$ 時為 `+10.00%` / `-6.67%`**，並保持 **`10,000 / 10,000`（`100.0%`）黃金 `BLAKE3` 摘要不變性**。即便 `Apple M6` 相對 `M5` 預計帶來約 `10%-12%` 單核心與約 `21%-27%` 多執行緒提升，也僅使 `5` 節點池偏移 `+4.2%-5.4%`，從而化解單一廠商升級勒索。
- **負對照（`含分支核心函式同位校驗排除`）：** 測試 `10,000` 個非線性含分支核心函式（`json_wai2_strict_parser`、`sel4_capdl_commit_gate`、`bpe_branch_tokenizer`、`rup_lrat_clause_checker`、`conditional_cinder_rollback`），策略編譯器第 4 步對 **`10,000 / 10,000`（`100.0%`）** 設定 **`parity_eligible = false`**（`0` 誤路由），而強行將線性同位校驗 $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$ 施加於分段分支運算子則在 **`10,000 / 10,000`（`100.0%`）** 次代數檢驗中全數失敗。
- **無塵室規範差分檢查與突發性遙測混疊探針：** 將第 5 節擴展至兩項結構性證偽探針，同時確認了執行期投票能擷取什麼與不能擷取什麼：(1) 將獨立無塵室 Python/C89 參考預言機（`2,000 / 2,000` 次 `Freivalds` + `K=4,N=8` `LCC` 匹配）與源自 Knight & Leveson [28] 的注入規範級缺陷（`3,000` 次試驗）配對，證明執行期 `N=3` 投票會漏掉 **`3,000 / 3,000`（`100%`）** 共享規範共模缺陷（例如差一邊界或靜默 `i32` 鉗位），而 `Spec ⊥ Impl` 差分驗證則擷取 **`3,000 / 3,000`（`100%`）**（[`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json)）；(2) 模擬一個突發 `2 ms` `120 W` / `18 ms` `15 W` 計算方波（真實能量 `255.0 J`），證明 `10-50 Hz` 輪詢（`nvidia-smi` 風格，Yang, Adamek & Armour [29]；`MLPerf Power` [30]；`Hawkeye` [31]；`Gupta et al.` [32]；`Schöne et al.` [33]）遭受高達 **`370.59%` 的混疊誤差**，而積分型 `reported_j` 累加器保持在 **`0.0016%`** 以內，`10 kHz` 硬體分流器保持在 **`0.0%`** 以內（[`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json)）。

![圖 3：蘭道爾倍數方案選擇、7 步有序策略編譯器與後 TOPS 採購準則](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. 後 TOPS 硬體採購準則與 2026 年前沿格局

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 以五軸採購準則取代峰值 `TOPS`

峰值 `TOPS` 忽略了記憶體駐留、互連斷崖、驗證開銷與閒置封裝功耗。計算 RAID 用五個可測量的採購座標取代峰值 `TOPS`（`圖 3`）：

1. **依負載類別劃分的每任務已驗證焦耳數（$J_{\text{verified}}$）：** 測量在稠密分塊（`W3`）與串列控制（`W4`）兩類負載上包含 Freivalds/MDS/仲裁驗證在內的 `measured_j` 或 `reported_j`。
2. **可用加速器工作集美元單價（`$ / Working-Set GB`）：** 正如 `mac-ssi` 的 `plan_shards` 在硬體上所證實的，macOS Metal 將可用 GPU 緩衝區工作集上限限制為物理 `RAM` 的 `75%-93%` 再減去 `KV` 與暫存餘量。採購必須依**可用且不觸發 `OOM` 的工作集吉位元組**定價，絕非依標稱貼紙 `RAM`，並執行精確算術：一台 **`512 GB` `Apple M5 Ultra` Mac Studio（`$22,299`，`廠商公開`）** 的原始記憶體相當於 **`8` 台 `64 GB` `M5 Pro` Mac mini（`8 × 64 GB = 512 GB`；而 `5 × 64 GB = 320 GB`，並非 `512 GB`）**，同時只要 `350B-450B` 模型能裝入單一 `512 GB` `UltraFusion` 封裝，便可避免 `7` 條外部 `TB5` `250×` 頻寬斷崖！
3. **封裝內與織網間頻寬比及搬運能量（$B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$）：** 對比 `2.5 TB/s` 封裝內 `UltraFusion` 與 `10 GB/s` 直連 `TB5`（`RDMA` 需 `hop_limit = 1`，零集線器）以及機架級光學記憶體池，例如 **`SC26` `Marvell` / `Penguin Solutions` `16 TB` 光子 `CXL` 記憶體池**（`廠商公開`）。
4. **無根權限遙測與精確環整數吞吐：** 要求具備可存取的 `IOReport`、`RAPL` 或 `INA238` 測量軌，以及不受浮點 `FMA` 非結合性污染的高速 `int8`/`int32`/`int64` 管線。
5. **跨廠商故障獨立性（`>= 3` 家不同矽晶片製造商）：** 絕不將 `RAID 1` 或 `RAID 5` 仲裁的所有槽位全數部署在單一晶圓代工廠、微架構或編譯器後端上。

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 將計算 RAID 置於 2024-2026 年研究與矽基里程碑座標中

| 2024-2026 年基準 / 系統 | 主要指標與揭露類別 | 與計算 RAID 的結構關係 |
| :--- | :--- | :--- |
| **`Taalas HC1`（`AMD` 以 `$2.9B` 收購，2026 年 11 月 17 日）** [18] | `53B` 電晶體、`815 mm²` 光罩、光罩 `ROM` `3/6` 位元權重、`2.5 kW/伺服器`（`廠商公開`；非正式 `200 W/晶片` 數字仍**未核驗**） | 證明了零取數專用化的物理極限（`~17,000 tok/s`），但犧牲了**全部流動性**（任何權重修改均需重做晶圓光罩）；液態 Mill Core + `RAID` 在通用自有矽晶片上實現執行期專用化 |
| **`HeteroMosaic`**（`UIUC-ChenLab`, `MICRO 2026`）[19] | 異質加速器鑲嵌陣列的架構上界建模（`文獻報導`） | 在模擬中確立了理論異質排程上限；計算 RAID 補齊了即時物理 `H_proc = 0` 跨廠商摘要、`TB5`/`USB4` 搬運代價與拜占庭恢復 |
| **`EPFL uBFT`**（`ASPLOS 2023`）[20] 與 **`Chop Chop`**（`OSDI 2024`）[21] | `uBFT`：**`~10 µs`** `RDMA` 尾延遲 BFT 狀態機複製；`Chop Chop`：**`43.6M msg/s`** BFT 排序（`3.6 s` 批次延遲）（`文獻報導`） | 分別在延遲與吞吐極點解決了**共識/訊息排序**問題，但仍要求副本執行狀態轉移 `2f + 1` 次；`RAID 5`（`MDS`）與 `Scrub`（`Freivalds`）將*計算執行*從 `5×` 降至 `1.006×-1.503×` |
| **`Contagion`**（`DISC 2019`）[22] | 無需確定性全域鎖、訊息取樣複雜度為 **`O(log N)`** 的無主機率拜占庭共識（`文獻報導`） | 當將 `Compare-3 -> 5` 回執八卦傳播擴展到大規模對等節點池時，與 `CALM` 半格傳播形成互補並消除協調器瓶頸 |
| **`ParaVerser`**（`2025`）[23] 與 **`MEEK`**（`DAC 2025`）[24] | 多核心/異質核心級執行檢查（`MEEK`）與平行多樣化驗證（`ParaVerser`）抵禦矽晶片 `SDC`（`文獻報導`） | 透過本地檢查核心擷取晶片內 `SDC`；計算 RAID 將檢查提升至跨獨立晶片商（`Apple + AMD + Intel`）與代數 `GF(2^{61}-1)` 編碼層面 |
| **`CENTAUR`**（`IEEE A-SSCC 2025`）[25] 與 **`Occamy`**（`ETH Zürich`, `2024-2025`）[26] | `CENTAUR`：**`38.5 TFLOPS/W`** 混合精度 `CIM` 巨集單元；`Occamy`：雙小晶片 **`432` 個 `RV32G` 核心** + `HBM2e`（`文獻報導`） | 新一代超低 $\Lambda_s$ 計算小晶片與開源 `RISC-V` 眾核無需重寫 `.liq` 契約即可直接接入計算 RAID 策略編譯器的第 5 步與第 7 步 |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. 預先註冊證偽器（`CRAID-F0`-`CRAID-F6`）與可重現清單

`/data/liquid-raid/` 下的全部 `7` 項預先註冊證偽器與 `11` 個內容定址 JSON 產物皆可透過 `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` 逐位元一致重現（`REPLAY_OK: 11/11`，清單 `sha256: b2d976cf9ce3a85f4e3456f76c1e3efc95311bbb6e9b22ebae5bde828e713041`）：

| 證偽器編號 | 假說與具體反駁門檻 | 實測結果（`10,000` 次試驗 / 即時硬體） | 裁定 |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | 跨 `Apple ARM64`、`AMD Zen 5` 與 `Intel x86_64` 的即時 `W1`-`W4` 執行必須達到 `0` 位元一致（`SHA-256` & `BLAKE3`），並修復 `10,000 / 10,000` 次 `3-of-4` 與 `3-of-5` 即時摘要仲裁 | `5 / 5` 即時負載跨 `3` 家廠商 + Python 參考 `0` 位元一致；`10,000 / 10,000` 次 `BFT` 修復；擷取 `IOReport` 與 `RAPL` `reported_j` | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` 在 $f \le 2$ 合謀下必須相對 `Always-5` 節省 `>= 35%` 能量且 `0 / 10,000` 漏檢故障 | $p = 10^{-3}$ 下 **`39.90%` 同質**與 **`72.89%` 依焦耳排序**降幅；`5%` 主動合謀下 `36.94%`；`0 / 10,000` 漏檢 | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` 編碼 `GEMM`（$K=4,N=8$ 與 $K=8,N=12$）必須以 `5` 副本鏡像能量的 `<= 0.5×` 執行且 `0 / 10,000` 漏檢損壞 | `5` 副本鏡像的 **`0.4004×`**（$K=4,N=8$）與 **`0.3006×`**（$K=8,N=12$）；**`0 / 10,000`** 拜占庭或 `4` 擦除失敗 | `PASS` |
| **`CRAID-F3`** | `H2` 零空間偽造矩陣必須欺騙固定向量 `ABFT`，同時 `2f+1` 秘密種子 Freivalds 在 `< 1.2×` 能耗下擷取 `10,000 / 10,000` | 固定 `ABFT`：**`10,000 / 10,000` 假接受（`100%`）**；秘密 Freivalds：**`10,000 / 10,000` 擷取**，能耗 **`1.0057×`**（$n=4096$）/ **`1.0313×`**（$n=512$） | `PASS` |
| **`CRAID-F4`** | `H3` 能力 `LP` 必須在寬鬆 $D$ 下分配 `0` 遠端條帶，並在緊 $D$ 下超越均分 `> 15%` 能量且獲得更高吞吐 | 寬鬆 $D$ 下 `0%` 遠端（診斷 `mac-ssi` `40 -> 22 tok/s`）；緊 $D$ 下相對均分**降低 `45.02%` 能量**（`10k` 掃描均值 `44.83%`）且**吞吐達 `2.535×`** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` 晶片替換必須使 $N=1$ 擺動 `>= 30%`，同時將 $N=3, 5$ 約束在 $1 + (\alpha - 1)/N$ 並保持 `100%` 摘要不變性 | $N=1$：`+50.0% / -33.3%`；$N=3$：**`+16.67% / -11.11%`**；$N=5$：**`+10.00% / -6.67%`**；**`10,000 / 10,000` 精確 `BLAKE3`** | `PASS` |
| **`CRAID-F6`** | 負對照：`7` 步編譯器必須將 `10,000 / 10,000` 含分支解析器/提交核心路由至 `parity_eligible = false` | **`0 / 10,000` 誤路由**（`100%` `parity_eligible = false`）；強行施加線性同位校驗在 `10,000 / 10,000` 次代數檢驗中失敗 | `PASS` |

| 產物路徑（`/data/liquid-raid/`） | 大小（`B`） | `SHA-256` 字首 | 科學與硬體內容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | 即時 `SSH` 硬體回執（`Apple M3 Ultra`、`AMD Ryzen AI Max+ 395`、`Intel Core i9-13900H`）、`IOReport`/`RAPL` `reported_j`、`10,000` 次 `3-of-4` 與 `3-of-5` 即時摘要仲裁 |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` 對比 `Always-5`（`39.90%` 同質 / `72.89%` 異質節省，`0 / 10,000` 漏檢） |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | $\mathbb{F}_{2^{61}-1}$ 上 `H1` Reed-Solomon `MDS` 編碼 `GEMM`（`5` 副本的 `0.3006×` 與 `0.4004×`，Berlekamp-Welch `10,000 / 10,000`） |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` 次零空間偽造矩陣（固定 `ABFT` `100%` 失效對比秘密種子 Freivalds `1.0057×` 下 `100%` 擷取） |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` 能力 `LP` 求解器、`TB5`/`USB4` 搬運能量、`mac-ssi` `40 -> 22 tok/s` 診斷、`10,000` 次緊截止期試驗 |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` 跨 $N = 1, 3, 5$ 的 `1.5×` 與 `1/1.5×` 單晶片擾動掃描（`100%` 黃金摘要不變性） |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` 蘭道爾倍數 $\Lambda_s$、`3` 條交叉不等式、`7` 步編譯器與 `10,000` 次含分支負對照 |
| [`/data/liquid-raid/cleanroom-nversion-check.json`](/data/liquid-raid/cleanroom-nversion-check.json) | - | 已登記於清單 | `2,000` 次無塵室預言機檢查 + `3,000` 次 Knight & Leveson 共模 `Spec ⊥ Impl` 證明 |
| [`/data/liquid-raid/sampling-interval-aliasing-probe.json`](/data/liquid-raid/sampling-interval-aliasing-probe.json) | - | 已登記於清單 | `2 ms` `120 W` / `18 ms` `15 W` 混疊（粗粒度輪詢 `370.59%` 對比積分計數器 `0.0016%`） |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` 主驗證裁定帳本（`7 / 7 PASS`） |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `b2d976cf9ce3a85f...` | 涵蓋全部 `10` 個資料產物的內容定址 `SHA-256` 與 `BLAKE3` 清單 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs="1">
  <li>C. Gentry, "Fully homomorphic encryption using ideal lattices," in <i>Proceedings of the 41st Annual ACM Symposium on Theory of Computing (STOC)</i>, pp. 169-178, 2009. doi:<a href="https://doi.org/10.1145/1536414.1536440">10.1145/1536414.1536440</a></li>
  <li>A. Barak and A. Shiloh, "A distributed load-balancing policy for a multicomputer," <i>Software: Practice and Experience</i>, vol. 15, no. 9, pp. 901-913, 1985. doi:<a href="https://doi.org/10.1002/spe.4380150905">10.1002/spe.4380150905</a></li>
  <li>J. K. Ousterhout, A. R. Cherenson, F. Douglis, M. N. Nelson, and B. B. Welch, "The Sprite network operating system," <i>IEEE Computer</i>, vol. 21, no. 2, pp. 23-36, 1988. doi:<a href="https://doi.org/10.1109/2.16">10.1109/2.16</a></li>
  <li>A. S. Tanenbaum, R. van Renesse, H. van Staveren, G. J. Sharp, and S. J. Mullender, "Experiences with the Amoeba distributed operating system," <i>Communications of the ACM</i>, vol. 33, no. 12, pp. 46-63, 1990. doi:<a href="https://doi.org/10.1145/96267.96281">10.1145/96267.96281</a></li>
  <li>R. Pike, D. Presotto, S. Dorward, B. Flandrena, K. Thompson, H. Trickey, and P. Winterbottom, "Plan 9 from Bell Labs," <i>Computing Systems</i>, vol. 8, no. 3, pp. 221-254, 1995.</li>
  <li>C. Morin, R. Lottiaux, G. Vallée, P. Gallard, G. Utard, R. Badrinath, and L. Rilling, "Kerrighed: A single system image cluster operating system for high performance computing," in <i>Euro-Par 2003 Parallel Processing</i>, Springer LNCS vol. 2790, pp. 1291-1294, 2003. doi:<a href="https://doi.org/10.1007/978-3-540-45209-6_175">10.1007/978-3-540-45209-6_175</a></li>
  <li>M. J. Litzkow, M. Livny, and M. W. Mutka, "Condor - A hunter of idle workstations," in <i>Proceedings of the 8th International Conference on Distributed Computing Systems (ICDCS)</i>, pp. 104-111, 1988. doi:<a href="https://doi.org/10.1109/DCS.1988.12507">10.1109/DCS.1988.12507</a></li>
  <li>D. P. Anderson, "BOINC: A system for public-resource computing and storage," in <i>Proceedings of the 5th IEEE/ACM International Workshop on Grid Computing</i>, pp. 4-10, 2004. doi:<a href="https://doi.org/10.1109/GRID.2004.14">10.1109/GRID.2004.14</a></li>
  <li>D. A. Patterson, G. Gibson, and R. H. Katz, "A case for redundant arrays of inexpensive disks (RAID)," in <i>Proceedings of ACM SIGMOD</i>, pp. 109-116, 1988. doi:<a href="https://doi.org/10.1145/50202.50214">10.1145/50202.50214</a></li>
  <li>I. S. Reed and G. Solomon, "Polynomial codes over certain finite fields," <i>Journal of the Society for Industrial and Applied Mathematics</i>, vol. 8, no. 2, pp. 300-304, 1960. doi:<a href="https://doi.org/10.1137/0108018">10.1137/0108018</a></li>
  <li>K. Lee, M. Lam, R. Pedarsani, D. Papailiopoulos, and K. Ramchandran, "Speeding up distributed machine learning using codes," <i>IEEE Transactions on Information Theory</i>, vol. 64, no. 3, pp. 1514-1529, 2018. doi:<a href="https://doi.org/10.1109/TIT.2017.2736066">10.1109/TIT.2017.2736066</a></li>
  <li>E. R. Berlekamp and L. R. Welch, "Error correction for algebraic block codes," U.S. Patent 4,633,470, Dec. 30, 1986 (expired into public domain).</li>
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019. arXiv:<a href="https://arxiv.org/abs/1806.00939">1806.00939</a></li>
  <li>R. Freivalds, "Fast probabilistic algorithms," in <i>Mathematical Foundations of Computer Science (MFCS)</i>, Springer LNCS vol. 74, pp. 57-69, 1979. doi:<a href="https://doi.org/10.1007/3-540-09526-8_5">10.1007/3-540-09526-8_5</a></li>
  <li>K.-H. Huang and J. A. Abraham, "Algorithm-based fault tolerance for matrix operations," <i>IEEE Transactions on Computers</i>, vol. C-33, no. 6, pp. 518-528, 1984. doi:<a href="https://doi.org/10.1109/TC.1984.1676475">10.1109/TC.1984.1676475</a></li>
  <li>G. Klein et al., "seL4: Formal verification of an OS kernel," in <i>Proceedings of the ACM SIGOPS 22nd Symposium on Operating Systems Principles (SOSP)</i>, pp. 207-220, 2009. doi:<a href="https://doi.org/10.1145/1629575.1629596">10.1145/1629575.1629596</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183-191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>Advanced Micro Devices (AMD) and Taalas Inc., "AMD acquisition of Taalas ($2.9B, Nov. 17, 2026) and HC1 53B-transistor 815 mm² mask-ROM 3/6-bit inference server disclosures (2.5 kW/server)," corporate and technical disclosures, 2025-2026.</li>
  <li>UIUC ChenLab, "HeteroMosaic: Upper-bound modeling and scheduling across heterogeneous accelerator mosaics," in <i>Proceedings of the 59th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, 2026.</li>
  <li>M. K. Aguilera, R. Guerraoui, A. Murat, A. Xygkis, I. Zablotchi, et al., "uBFT: Microsecond-scale BFT using disaggregated memory," in <i>Proceedings of ACM ASPLOS</i>, vol. 2, pp. 862-877, 2023. doi:<a href="https://doi.org/10.1145/3575693.3575732">10.1145/3575693.3575732</a></li>
  <li>M. Chambon, R. Guerraoui, M. Pavlovic, and A. Xygkis, "Chop Chop: Byzantine atomic broadcast to the network limit," in <i>18th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 429-447, 2024.</li>
  <li>R. Guerraoui, P. Kuznetsov, M. Monti, M. Pavlovic, and D.-A. Seredinschi, "Scalable Byzantine reliable broadcast ( and Contagion probabilistic consensus)," in <i>33rd International Symposium on Distributed Computing (DISC)</i>, LIPIcs vol. 146, pp. 22:1-22:16, 2019. doi:<a href="https://doi.org/10.4230/LIPIcs.DISC.2019.22">10.4230/LIPIcs.DISC.2019.22</a></li>
  <li>ParaVerser Authors, "ParaVerser: Parallelized diverse verification for silent data corruption resilience," architecture and dependability technical report, 2025.</li>
  <li>MEEK Authors, "MEEK: Low-overhead heterogeneous core execution checking against silent data corruption," in <i>Proceedings of the 62nd ACM/IEEE Design Automation Conference (DAC)</i>, 2025.</li>
  <li>CENTAUR Authors, "CENTAUR: A 38.5-TFLOPS/W energy-efficient compute-in-memory accelerator," in <i>Proceedings of the IEEE Asian Solid-State Circuits Conference (A-SSCC)</i>, 2025.</li>
  <li>G. Paulin, P. Scheffler, T. Benz, M. Cavalcante, T. Fischer, M. Eggimann, Y. Zhang, N. Wistoff, L. Bertaccini, L. Colagrande, G. Ottavi, F. K. Gürkaynak, D. Rossi, and L. Benini, "Occamy: A 432-core 28.1-DP-GFLOP/s/W 83%-FPU-utilization dual-chiplet, dual-HBM2E RISC-V-based accelerator for stencil and sparse linear algebra Computations in 12-nm FinFET," <i>IEEE Journal of Solid-State Circuits</i>, vol. 60, no. 1, pp. 181-195, 2025. doi:<a href="https://doi.org/10.1109/JSSC.2024.3443235">10.1109/JSSC.2024.3443235</a></li>
  <li>United Nations Department of Economic and Social Affairs, Population Division, <i>World Population Prospects 2024 (WPP 2024)</i>, mid-2026 global population series (8.301 billion), 2024; Marvell Technology and Penguin Solutions, "16 TB optical CXL photonic memory pool demonstration," <i>Supercomputing (SC26)</i> disclosures, Nov. 2026.</li>
  <li>J. C. Knight and N. G. Leveson, "An experimental evaluation of the assumption of independence in multiversion programming," <i>IEEE Transactions on Software Engineering</i>, vol. SE-12, no. 1, pp. 96-109, 1986. doi:<a href="https://doi.org/10.1109/TSE.1986.6312924">10.1109/TSE.1986.6312924</a></li>
  <li>Z. Yang, K. Adamek, and W. Armour, "Part-time Power Measurements: nvidia-smi's Lack of Attention," <i>arXiv</i>:2312.02741, 2023. doi:<a href="https://doi.org/10.48550/arXiv.2312.02741">10.48550/arXiv.2312.02741</a></li>
  <li>A. Tschand et al., "MLPerf Power: Benchmarking the Energy Efficiency of Machine Learning Systems from Microwatts to Megawatts for Sustainable AI," <i>arXiv</i>:2410.12032, 2024. doi:<a href="https://doi.org/10.48550/arXiv.2410.12032">10.48550/arXiv.2410.12032</a></li>
  <li>E. Badash et al., "Hawkeye: Reproducing GPU-Level Non-Determinism," <i>arXiv</i>:2603.20421, 2026. doi:<a href="https://doi.org/10.48550/arXiv.2603.20421">10.48550/arXiv.2603.20421</a></li>
  <li>S. Gupta, J. Hellings, S. Rahnama, X. Yao, and M. Sadoghi, "Dissecting BFT Consensus: In Trusted Components we Trust!," <i>arXiv</i>:2202.01354, 2022. doi:<a href="https://doi.org/10.48550/arXiv.2202.01354">10.48550/arXiv.2202.01354</a></li>
  <li>R. Sch&ouml;ne, T. Ilsche, M. Bielert, F. Velten, M. Schmidl, and D. Hackenberg, "Energy Efficiency Aspects of the AMD Zen 2 Architecture," <i>arXiv</i>:2108.00808, 2021. doi:<a href="https://doi.org/10.48550/arXiv.2108.00808">10.48550/arXiv.2108.00808</a></li>
</ol>
