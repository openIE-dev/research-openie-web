---
title: "面向液態矽基的計算 RAID：異質自有硬體上的能力沙箱條帶化、遞進法定人數、編碼線性代數與熱力學方案選擇"
deck: "摒棄靜態五副本複製與峰值每秒兆次運算（TOPS）採購迷信，建構面向自有異質電腦群的計算型獨立磁碟冗餘陣列（Computational RAID）代數與熱力學體系：融匯能力隔離沙箱、橫跨 Apple 64 位元 Arm（ARM64）、超微半導體（AMD）Zen 5 與 Intel x86_64 的三廠商實機逐位元精確執行、遞進拜占庭法定人數、Reed-Solomon 與 Lagrange 編碼矩陣乘法、提交後秘密種子 Freivalds 校驗，以及線性規劃截止期條帶化。"
source: computational-raid-liquid-silicon
lang: zh-Hant
complete: true
---

<div id="computational-raid-for-liquid-silicon-capability-sandboxed-striping-escalating-quorums-coded-linear-algebra-and-thermodynamic-scheme-selection-across-heterogeneous-hardware" class="anchor-alias" aria-hidden="true"></div>

*{{revision}}。液態研究主線姊妹論文：[液態語言（研究 #36）](/papers/liquid-language/) · [感覺通道架構（研究 #37）](/papers/sensory-channel-collapse-bci-intent/) · [從虛擬矽到液態矽](/papers/liquid-silicon/)。可重現收據：[/data/liquid-raid/manifest.json](/data/liquid-raid/manifest.json)。*

<ul id="terms" class="sr-only" aria-label="已定義的縮略語與縮寫">
  <li>ABI: 應用程式二進位介面（Application Binary Interface）</li>
  <li>ABFT: 基於演算法的容錯（Algorithm-Based Fault Tolerance）</li>
  <li>AI: 人工智慧（Artificial Intelligence）</li>
  <li>ALU: 算術邏輯單元（Arithmetic Logic Unit）</li>
  <li>AMD: 超微半導體公司（Advanced Micro Devices）</li>
  <li>AMU: Apple 活動監測單元能耗計數器（Activity Monitor Unit）</li>
  <li>ANE: Apple 神經網路引擎（Apple Neural Engine）</li>
  <li>API: 應用程式設計介面（Application Programming Interface）</li>
  <li>APU: 加速處理器（Accelerated Processing Unit）</li>
  <li>ARM64: 64 位元 Arm 指令集架構</li>
  <li>ASIC: 特殊應用積體電路（Application-Specific Integrated Circuit）</li>
  <li>ASPLOS: 程式語言與作業系統架構支援國際會議</li>
  <li>AST: 抽象語法樹（Abstract Syntax Tree）</li>
  <li>AVX: 進階向量擴充指令集（Advanced Vector Extensions）</li>
  <li>AVX2: 進階向量擴充指令集第 2 代（Advanced Vector Extensions 2）</li>
  <li>BCI: 腦機介面（Brain-Computer Interface）</li>
  <li>BF16: 16 位元腦浮點表示法（Brain Floating Point 16-bit）</li>
  <li>BFT: 拜占庭容錯（Byzantine Fault Tolerance）</li>
  <li>BLAKE3: 256 位元密碼學樹形雜湊函式</li>
  <li>BOINC: 柏克萊開放式網路計算基礎設施（Berkeley Open Infrastructure for Network Computing）</li>
  <li>BOS: 序列起始詞元（Beginning-of-Sequence token）</li>
  <li>BPE: 位元組對編碼（Byte Pair Encoding）</li>
  <li>CALM: 一致性即邏輯單調性定理（Consistency As Logical Monotonicity）</li>
  <li>CAP: 能力描述子（Capability descriptor）</li>
  <li>CapDL: seL4 能力分發語言（Capability Distribution Language）</li>
  <li>CAS: 內容定址儲存（Content-Addressed Storage）</li>
  <li>CC: 快取一致性（Cache-Coherent）</li>
  <li>ccNUMA: 快取一致性非均勻記憶體存取（Cache-Coherent Non-Uniform Memory Access）</li>
  <li>CEGIS: 反例引導歸納合成（Counterexample-Guided Inductive Synthesis）</li>
  <li>CENTAUR: IEEE A-SSCC 2025 報導的超高能效混合精度記憶體內運算加速器</li>
  <li>CIM: 記憶體內運算（Compute-In-Memory）</li>
  <li>CLI: 命令列介面（Command-Line Interface）</li>
  <li>CMOS: 互補式金屬氧化物半導體（Complementary Metal-Oxide-Semiconductor）</li>
  <li>CODATA: 國際科學理事會資料委員會</li>
  <li>CPU: 中央處理器（Central Processing Unit）</li>
  <li>CRAID: 計算 RAID 證偽器系列字首</li>
  <li>CSPRNG: 密碼學安全偽亂數產生器</li>
  <li>CXL: 計算快速連結（Compute Express Link）</li>
  <li>DAC: 設計自動化會議（Design Automation Conference）</li>
  <li>DC: 直流電（Direct Current）</li>
  <li>DISC: 國際分散式計算研討會</li>
  <li>DMA: 直接記憶體存取（Direct Memory Access）</li>
  <li>DRAM: 動態隨機存取記憶體（Dynamic Random-Access Memory）</li>
  <li>DSA: DeepSeek 稀疏注意力（DeepSeek Sparse Attention）</li>
  <li>DSM: 分散式共享記憶體（Distributed Shared Memory）</li>
  <li>ECC: 錯誤更正碼記憶體（Error-Correcting Code memory）</li>
  <li>EPFL: 洛桑聯邦理工學院（École Polytechnique Fédérale de Lausanne）</li>
  <li>ETH: 蘇黎世聯邦理工學院（Eidgenössische Technische Hochschule Zürich）</li>
  <li>FHE: 全同態加密（Fully Homomorphic Encryption）</li>
  <li>FLOPS: 每秒浮點運算次數（Floating-Point Operations Per Second）</li>
  <li>FMA: 融合乘加運算（Fused Multiply-Add）</li>
  <li>FP16: 16 位元 IEEE-754 浮點數</li>
  <li>FP32: 32 位元 IEEE-754 浮點數</li>
  <li>FPGA: 現場可程式化邏輯閘陣列（Field-Programmable Gate Array）</li>
  <li>FTO: 自由實施專利與先前技術邊界（Freedom-to-Operate）</li>
  <li>FUSE: 使用者空間檔案系統（Filesystem in Userspace）</li>
  <li>GB: 十億位元組（Gigabyte）</li>
  <li>GDSII: Graphic Data System II 晶圓光罩格式</li>
  <li>GEMM: 通用矩陣乘法（General Matrix Multiplication）</li>
  <li>GF: 伽羅瓦體（有限質數體，Galois Field）</li>
  <li>GGUF: GPT 生成式統一格式量化模型容器</li>
  <li>GPU: 圖形處理器（Graphics Processing Unit）</li>
  <li>HBM: 高頻寬記憶體（High Bandwidth Memory）</li>
  <li>HBM2: 第 2 代高頻寬記憶體</li>
  <li>HBM2e: 增強型第 2 代高頻寬記憶體</li>
  <li>HC1: Taalas 光罩 ROM 硬連線 Llama 推論處理器</li>
  <li>HPC: 高效能計算（High-Performance Computing）</li>
  <li>HTML: 超文本標記語言（HyperText Markup Language）</li>
  <li>HTP: 高通 Hexagon 張量處理器（Hexagon Tensor Processor）</li>
  <li>HTTP: 超文本傳輸協定（Hypertext Transfer Protocol）</li>
  <li>HVX: 高通 Hexagon 向量擴充指令集（Hexagon Vector Extensions）</li>
  <li>IEEE: 電機電子工程師學會</li>
  <li>INA238: 德州儀器精密數位功率監視器</li>
  <li>IO: 輸入/輸出（Input/Output）</li>
  <li>IOKit: macOS 核心裝置驅動框架</li>
  <li>IP: 網際網路協定（Internet Protocol）</li>
  <li>IPC: 行程間通訊（Inter-Process Communication）</li>
  <li>ISA: 指令集架構（Instruction Set Architecture）</li>
  <li>JSON: JavaScript 物件表示法（JavaScript Object Notation）</li>
  <li>KB: 千位元組（Kilobyte）</li>
  <li>KLU: Clark Kent LU 稀疏直接電路求解器</li>
  <li>KV: 鍵值注意力快取（Key-Value attention cache）</li>
  <li>LAN: 區域網路（Local-Area Network）</li>
  <li>LCC: 拉格朗日編碼計算（Lagrange Coded Computing）</li>
  <li>LIQB1: 液態語言 64 位元組二進位線格式第 1 版</li>
  <li>LLM: 大型語言模型（Large Language Model）</li>
  <li>LP: 線性規劃（Linear Programming）</li>
  <li>LRAT: 線性消解非對稱恆真式證明格式</li>
  <li>LUT: 查找表（Lookup Table）</li>
  <li>LUT4: 四輸入查找表</li>
  <li>M3U: Apple M3 Ultra 處理器</li>
  <li>MAC: 乘累加運算（Multiply-Accumulate）</li>
  <li>MB: 百萬位元組（Megabyte）</li>
  <li>MCP: 模型上下文協定（Model Context Protocol）</li>
  <li>MDS: 最大距離可分代數碼（Maximum Distance Separable）</li>
  <li>MEEK: DAC 2025 報導的異質核心級執行檢查器</li>
  <li>MICRO: IEEE/ACM 國際微架構研討會</li>
  <li>MLX: Apple Silicon 陣列與機器學習框架</li>
  <li>MMIO: 記憶體映射輸入/輸出（Memory-Mapped Input/Output）</li>
  <li>MOESI: 修改-獨佔擁有-獨佔-共享-無效快取一致性協定</li>
  <li>MOSFET: 金屬氧化物半導體場效電晶體</li>
  <li>MOSIX: 面向 UNIX 的多電腦作業系統</li>
  <li>MT: 多執行緒（Multi-Thread）</li>
  <li>NEON: Arm 進階 SIMD 架構擴充</li>
  <li>NPU: 神經網路處理器（Neural Processing Unit）</li>
  <li>NUMA: 非均勻記憶體存取（Non-Uniform Memory Access）</li>
  <li>NVIDIA: 輝達加速計算晶片廠商</li>
  <li>OOM: 記憶體耗盡中止狀態（Out-of-Memory）</li>
  <li>OS: 作業系統（Operating System）</li>
  <li>OSDI: USENIX 作業系統設計與實作研討會</li>
  <li>OSS: 開放原始碼軟體（Open-Source Software）</li>
  <li>PASS: 預註冊證偽器校驗通過</li>
  <li>PD: seL4 保護域（Protection Domain）</li>
  <li>PID: 行程識別碼（Process Identifier）</li>
  <li>PMIC: 電源管理積體電路（Power Management Integrated Circuit）</li>
  <li>POSIX: 可攜式作業系統介面（Portable Operating System Interface）</li>
  <li>QCM6490: 高通 Dragonwing 工業級單晶片系統</li>
  <li>QF: 無量詞邏輯（Quantifier-Free）</li>
  <li>QNN: 高通神經網路軟體開發套件（Qualcomm Neural Network SDK）</li>
  <li>QUIC: 基於 UDP 的多工加密傳輸協定</li>
  <li>RAID: 獨立磁碟冗餘陣列（此處廣義化為計算型 Computational RAID）</li>
  <li>RAIS: 獨立伺服器冗餘陣列（儲存/伺服器故障切換架構）</li>
  <li>RAM: 隨機存取記憶體（Random-Access Memory）</li>
  <li>RAPL: 執行平均功率限制硬體能耗計數器</li>
  <li>RDMA: 遠端直接記憶體存取（Remote Direct Memory Access）</li>
  <li>RISC: 精簡指令集電腦（Reduced Instruction Set Computer）</li>
  <li>RMS: 均方根（Root Mean Square）</li>
  <li>ROM: 唯讀記憶體（Read-Only Memory）</li>
  <li>RPC: 遠端程序呼叫（Remote Procedure Call）</li>
  <li>RRNS: 冗餘餘數系統（Redundant Residue Number System）</li>
  <li>RUP: 反向單位傳播（Reverse Unit Propagation）</li>
  <li>RV32G: 32 位元 RISC-V 通用指令集</li>
  <li>SAT: 布林可滿足性（Boolean Satisfiability）</li>
  <li>SC26: 2026 國際高效能計算、網路、儲存與分析大會</li>
  <li>SDC: 靜默資料損壞（Silent Data Corruption）</li>
  <li>SGI: 視算科技公司（Silicon Graphics, Inc.）</li>
  <li>SHA: 安全雜湊演算法（Secure Hash Algorithm）</li>
  <li>SHM: 共享記憶體（Shared Memory）</li>
  <li>SIGBUS: POSIX 匯流排錯誤保護故障訊號</li>
  <li>SIGSEGV: POSIX 區段違規保護故障訊號</li>
  <li>SIMD: 單指令多資料流（Single Instruction Multiple Data）</li>
  <li>SLA: 服務水準協議（Service-Level Agreement）</li>
  <li>SLS: 單階儲存（Single-Level Store）</li>
  <li>SNN: 脈衝神經網路（Spiking Neural Network）</li>
  <li>SNR: 訊噪比（Signal-to-Noise Ratio）</li>
  <li>SPEF: 標準寄生參數交換格式（Standard Parasitic Exchange Format）</li>
  <li>SPICE: 積體電路重點模擬程式（Simulation Program with Integrated Circuit Emphasis）</li>
  <li>SRAM: 靜態隨機存取記憶體（Static Random-Access Memory）</li>
  <li>SSCC: IEEE 亞洲固態電路會議（A-SSCC）</li>
  <li>SSH: 安全殼層協定（Secure Shell protocol）</li>
  <li>SSI: 單一系統映像（Single System Image）</li>
  <li>SWIM: 可擴展弱一致傳染式行程群組成員協定</li>
  <li>TB: 兆位元組（Terabyte）</li>
  <li>TB4: Thunderbolt 4 互連</li>
  <li>TB5: Thunderbolt 5（80/120 Gbps）互連</li>
  <li>TCP: 傳輸控制協定（Transmission Control Protocol）</li>
  <li>TDP: 熱設計功耗（Thermal Design Power）</li>
  <li>TFLOPS: 每秒兆次浮點運算（Tera Floating-Point Operations Per Second）</li>
  <li>TI: 德州儀器（Texas Instruments）</li>
  <li>TOPS: 每秒兆次運算（Tera-Operations Per Second）</li>
  <li>UC: 加利福尼亞大學（University of California）</li>
  <li>UCB: 通用編碼基底（Universal Coding Basis）</li>
  <li>UIUC: 伊利諾大學厄巴納-香檳分校（University of Illinois Urbana-Champaign）</li>
  <li>ULP: 末位單元精度（Unit in the Last Place）</li>
  <li>UMA: 統一記憶體架構（Unified Memory Architecture）</li>
  <li>UN: 聯合國（United Nations）</li>
  <li>UNIX: 貝爾實驗室多使用者作業系統譜系</li>
  <li>USB: 通用序列匯流排（Universal Serial Bus）</li>
  <li>USB4: 第 4 代通用序列匯流排</li>
  <li>UTC: 協調世界時（Coordinated Universal Time）</li>
  <li>VFS: 虛擬檔案系統（Virtual Filesystem）</li>
  <li>VM: 虛擬機器（Virtual Machine）</li>
  <li>WAI: 世界-智慧體介面（World-Agent Interface）</li>
  <li>WAI2: 世界-智慧體介面第 2 版</li>
  <li>WAIOS: 硬體無關作業基底（Hardware-Invariant Operating Substrate）</li>
  <li>WAN: 廣域網路（Wide-Area Network）</li>
  <li>WASI: WebAssembly 系統介面（WebAssembly System Interface）</li>
  <li>WASM: WebAssembly 二進位指令格式</li>
  <li>WGSL: WebGPU 著色語言（WebGPU Shading Language）</li>
  <li>WLIQKV01: 存算分離整數 KV 快取線訊框魔數</li>
  <li>WPP: 世界人口展望（World Population Prospects）</li>
  <li>XNU: macOS 混合核心</li>
  <li>ZC1: 零拷貝第 1 版配置區格式（Zero-Copy version-1 extent format）</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  存檔列印版：<a href="/pdfs/computational-raid-liquid-silicon.pdf">HTML 轉 PDF</a> · <a href="/pdfs/latex/computational-raid-liquid-silicon.pdf">LaTeX 排版 PDF</a>（<a href="/pdfs/latex/computational-raid-liquid-silicon.tex">.tex</a>） · <a href="/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66">引導式實驗 #25</a> · <a href="/replication/#ucb-v2-3-sensory-bci-computational-raid-h66">重現套件 #27</a> · 可執行 <code>UCB v2.3.0 (@ 3514d91)</code> <code>#![no_std]</code> crate 收據：<a href="/data/computational-raid-conformance.json">/data/computational-raid-conformance.json</a>（<code>6,203 B</code>，<code>SHA-256 766253fe...</code>，<code>BLAKE3 b8664825...</code>） · 確定性與實機跨廠商收據（<code>9 / 9</code> 個檔案，經 <code>--verify-replay</code> 完成 SHA-256 校驗）：<a href="/data/liquid-raid/manifest.json">/data/liquid-raid/manifest.json</a>（<code>sha256: 5f6b929907099915...</code>） · 實機三廠商摘要：<a href="/data/liquid-raid/live-cross-vendor-digests.json">/data/liquid-raid/live-cross-vendor-digests.json</a>
</p>

> **核心準則：算力可及性本身就是產品，人為護城河不是。** 在 2026 年年中全球約 **`83.01 億`** 人口（`UN WPP 2024`）中，數十億台效能強大的筆記型電腦、桌上型電腦、工作站與邊緣模組要麼長期閒置，要麼被鎖死在單一廠商的軟體孤島之內，與此同時集中式資料中心卻在硬體供應鏈瓶頸與每台伺服器 `2.5 kW` 的高度專用化壁壘後配給前沿推論算力。Open Interface Engineering 建構**計算 RAID（Computational RAID）**，旨在讓自有金屬硬體無條件地歸屬於其擁有者，將預設拒絕的能力沙箱（`seL4` 保護域與 `WASI` 膠囊）確立為唯一的排程基本單元而非宿主機 root 權限，並使跨越競爭晶片廠商的容錯執行在適用代數校驗或奇偶編碼時僅消耗單次執行能量的 **`1.006×` 至 `1.503×`**，而非暴力拜占庭複製的 **`5.000×`**。

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

將異質電腦聚合為可靠、高吞吐的計算池，在歷史上曾反覆折戟於兩個相反的極端：透明單一系統映像（`SSI`）核心在細粒度分頁錯誤中斷或脈動陣列活化值跨越比封裝內連線慢 `250×` 至 `14,124×` 的區域網路互連時徹底崩潰；而樸素拜占庭容錯（`BFT`）不僅將計算能耗乘以 `2f + 1`（在 $f = 2$ 時高達 `5.0×`），更在跨廠商浮點 `1-4 ULP` 捨入漂移面前完全失效。反過來，密碼學外包方案（`FHE` 與 `zkML`）又會將證明者能耗推高 **$10^3\times$ 至 $10^5\times$**，使日常隱私計算變得高不可攀。

本研究形式化並實證檢驗了**面向液態矽基的計算 RAID（Computational RAID for Liquid Silicon）**：一套以能力沙箱為邊界的計算工程體系，將經典儲存陣列冗餘概念（`RAID 0`、`RAID 1`、`RAID 5`、`RAID 6`、背景清掃 `Scrub` 以及熱備切換 `Hot Spare`）精確映射至整數環上的確定性計算態射（$H_{\text{proc}} = 0$）。我們以橫跨三種物理矽架構的**實機多廠商硬體執行（`Phase 1`）**全面取代早期的合成 `TDP × utilization` 估算（`Phase 0` 遙測升級）與靜態樁字串（`"mill-core-step-canonical"`），這三類晶片分別為 **`Apple M3 Ultra`**（`arm64` macOS，透過 `macmon pipe` 採集無特權 `IOReport`）、**`AMD Ryzen AI Max+ 395`**（`x86_64` Linux，`RAPL` `energy_uj` + `amdgpu` hwmon）以及 **`Intel Core i9-13900H`**（`x86_64` Linux，`RAPL` `energy_uj`）。受測的全部五組工作負載（`W1` 規範 `(3,4,5)` 蝶形與持續 `8` 三元組畢達哥拉斯 Givens 蝶形算子、`W2` `512×512` `int8`/三值 `GEMM`、`W3` `4096` 規模分塊 `GEMM` 以及 `W4` `64` 詞元自迴歸解碼）在三家晶片廠商上均輸出 **100% 逐位元一致的 `SHA-256` 與 `BLAKE3` 摘要**，同時能效優勝者隨工作負載形態發生高達 **`4.4×` 至 `6.0×`** 的反轉。在每項假說各 **`10,000` 次確定性故障注入試驗（`H0` 至 `H4` 外加陰性對照）**中：遞進式 `Compare-3 -> 3-of-5` 法定人數（`H0`）相比 `Always-5` 削減 **`39.90%` 同質能耗 / `72.89%` 焦耳排序異質能耗**（`0 / 10,000` 漏檢故障）；Reed-Solomon `MDS` 編碼 `GEMM`（`H1`）僅耗費 `5` 副本鏡像能量的 **`0.301×`（$K=8, N=12$）與 `0.400×`（$K=4, N=8$）**（`0 / 10,000` 拜占庭篡改或擦除漏檢）；提交後秘密種子 Freivalds 校驗（`H2`）以單次執行 **`1.0057×`**（$n = 4096$）的能量捕獲全部 **`10,000 / 10,000`（`100%`）**個可完全欺騙固定向量 Huang-Abraham `ABFT`（`100%` 誤放行）的零空間偽造矩陣；能力定容 `LP` 條帶化（`H3`）定量解釋了寬鬆容量下 `mac-ssi` 從 `40 -> 22 tok/s` 的 `3` 節點減速現象，並在緊截止期下比均分切分節省 **`45.02%` 能量（完工時間加快 `2.53×`）**；單晶片 `1.5×` 算力衝擊（`H4`）嚴格服從 $1 + 0.5/N$ 池化上界（在 $N = 5$ 時僅為 **`+10.00%`**，對比單晶片 `+50.0%`，且保持 `100%` 摘要不變性）；而 `7` 步有序策略編譯器則將全部 **`10,000 / 10,000`** 個含分支解析器/提交核心嚴格路由至 `parity_eligible = false`。

| 證據標籤 | 認知與遙測範圍（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`） |
| :--- | :--- |
| **實機實測（Live Fleet）** | 附帶密碼學摘要（`SHA-256` + `BLAKE3`）的可重現 Open Interface Engineering 硬體實機執行。本研究中的硬體能耗遙測嚴格歸屬 `reported_j`（`Apple M3 Ultra` 上透過 `macmon pipe` 讀取 `macOS` 無特權 `IOReport`；`AMD Zen 5` 與 `Intel Core i9-13900H` 上讀取 `Linux` `powercap` `intel-rapl:0/energy_uj` 與 `amdgpu` hwmon），絕不與外部直流分流電阻 `measured_j`（如 `Jetson Thor` 上的 `TI INA238`）、`SPICE` 模型估值 `est_j` 或 `unmetered` 純軟體重放混加或混同。 |
| **文獻報告（Literature / Reported）** | 外部作者在其自有測試平台上報告的同儕審查系統、容錯或電路測量結果（`uBFT`、`Chop Chop`、`Contagion`、`HeteroMosaic`、`ParaVerser`、`MEEK`、`CENTAUR`、`Occamy`）。 |
| **廠商揭露（Company-reported）** | 晶片廠商公開揭露的矽片規格、定價或機櫃功耗包絡（`Apple`、`AMD` / `Taalas`、`Marvell` / `Penguin Solutions`），凡原始揭露未證實的非正式傳聞數值均明確標註為未核實。 |
| **解析外推（Projection）** | 以明確聲明的參數為條件的解析縮放界（例如 `Apple M6` 代際增幅或 `UN WPP 2024` 2026 年年中人口分母）。 |

---

<div id="1-ownership-capability-boundaries-and-forty-years-of-single-system-image-lessons" class="anchor-alias" aria-hidden="true"></div>

## 1. 硬體所有權、能力邊界與四十年單一系統映像的歷史教訓

<div id="11-why-compute-access-beats-artificial-moatsand-how-private-data-changes-the-cost-equation" class="anchor-alias" aria-hidden="true"></div>

### 1.1 為何算力可及性勝過人為護城河，以及隱私資料如何改寫成本方程

將算力編排當作專有尋租層，會重蹈雲端鎖定的核心覆轍：使用者交出自身硬體與私有語境的保管權，再反過來按批租用受控端點。在液態矽基架構下，**算力可及性本身就是產品，而人為護城河不是**：

1. **自有金屬硬體始終處於本地擁有者主權之下。** 加入家庭、實驗室、企業或公共算力池絕不意味著移交 root 憑證或暴露環境 `POSIX` 檔案系統可見性。每位參與者均保留瞬時單方面撤銷權（`revoke_cdt_and_zeroize`）。
2. **預設拒絕的能力沙箱是唯一的排程基本單元。** 工作負載僅以受界的 `64` 位元組 `LIQB1`（[`/papers/liquid-language/`](/papers/liquid-language/)）或 `WAIOS-SLS-ZC1`（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）態射抵達，並在 `seL4` 保護域（輸入配置區僅具 `perms = "r"` 唯讀權限，零環境網路通訊端）或確定性 `wasm32-wasip1` 膠囊內執行。
3. **坦誠面對隱私資料的熱力學代價（`10^3×-10^5×` 密碼學稅對比本地 `~1.01×` 先算後驗）。** 當輸入資料公開或在擁有者受信任的本地叢集（例如工作室內部的 Mac 與 Linux 工作站）中共享時，任務可透過 `MDS` 奇偶校驗或遞進法定人數在節點間自由分片。但當輸入包含敏感個人、臨床或 `BCI` 感覺狀態（[`/papers/sensory-channel-collapse-bci-intent/`](/papers/sensory-channel-collapse-bci-intent/)）時，將原始分片外包給不受信任的第三方節點會洩露明文；而若將稠密 `GEMM` 包裹在全同態加密（`FHE`）或零知識機器學習證明（`zkML`）中，則會將能耗與延遲推高 **$10^3\times$ 至 $10^5\times$** [1]。計算 RAID 坦率闡明這一物理邊界而非掩蓋它：隱私工作負載保留在擁有者自控的金屬硬體上執行（配合透過 `CAS` 拉取的公開權重或公開磨核 Mill Core），並依靠本地約 `~1.01×` 的 Freivalds 清掃校驗或可信飛地能力隔離，而非在不受信任的對等節點上空耗 `10,000×` 的證明者焦耳能耗。

<div id="12-historical-audit-nine-single-system-image-ssi-and-pool-architectures-19852026" class="anchor-alias" aria-hidden="true"></div>

### 1.2 歷史審計：九代單一系統映像（`SSI`）與算力池架構（`1985-2026`）

在設計分散式算力池之前，必須誠實面對作業系統五十年的演進史。凡是試圖讓多台獨立電腦在通用網線上偽裝共享均勻奈秒級 RAM 的系統，最終都撞上了同一堵物理高牆；而凡是長久存續的系統，都嚴格尊重顯式耦合邊界：

| 系統與年代 | 架構機制 | 成功之處 | 停滯原因或物理邊界所在 |
| :--- | :--- | :--- | :--- |
| **`MOSIX`**（`1985-2018`）[2] | 核心級透明 UNIX/Linux 行程遷移（`fork` + 動態負載平衡） | 粗粒度 CPU 密集型批次行程可在大學叢集間平滑遷移 | 共享記憶體執行緒、`mmap` 映射區、GPU 上下文及活躍 `IPC` 通訊端會將行程死鎖在原籍節點 |
| **`Sprite`**（`UC Berkeley`，`1988`）[3] | 共享網路檔案系統 + 向閒置桌面工作站驅逐/遷移行程 | 高效回收閒置工作站週期並具備快速遠端檔案快取 | 每次遠端系統呼叫都必須轉發回原籍工作站，在 I/O 密集負載下形成協調器瓶頸 |
| **`Amoeba`**（`1990`）[4] | 微核心 + 密碼學能力物件 + 共享機櫃處理器池 | 清晰的能力安全模型（`port + rights + random check field`）與高速 `RPC` | 要求拋棄現有 `POSIX` 應用生態；缺乏零拷貝加速器記憶體與代數容錯編碼 |
| **`Plan 9`**（`Bell Labs`，`1990-1995`）[5] | 按行程命名空間透過 `9P` 協定掛載遠端 `CPU`、儲存與裝置服務 | 因保持分散式邊界顯式化而將核心思想延續至 Linux 命名空間與 `WASI` | 從未涉足亞核心張量分片、GPU 工作集規劃或拜占庭矽片校驗 |
| **`Kerrighed` / `OpenSSI`**（`2001-2010`）[6] | 完整單一 Linux 核心幻象（全域 `PID`、`IPC`、軟體分頁錯誤 `DSM`） | 可將未修改的多行程腳本當作單台虛擬機器執行 | 在深度 Linux 核心修補演進衝擊以及跨乙太網路 `4 KB` 分頁錯誤乒乓（偽共享 `false sharing`）下崩潰 |
| **`SGI Altix`**（`NUMAlink`，`2003-2011`） | 橫跨數百插槽的專有硬體快取一致性 `ccNUMA` 互連織物 | 面向 `HPC` 共享記憶體程式碼達成亞微秒級遠端快取列載入 | 專有互連造價極高且**零故障隔離**：單次不可恢復 `ECC` 或核心故障即令整套多機櫃 `SSI` 當機 |
| **`HTCondor`**（`1988-至今`）[7] | ClassAd 能力撮合配對 + 跨閒置機器的整作業檢查點/遷移 | 在粗粒度獨立作業上橫跨各國國家實驗室持續穩定服役 `38` 年 | 僅按整作業（`分鐘至小時級`）排程，不支援亞秒級互動式推論或編碼矩陣分塊 |
| **`BOINC`**（`2004-至今`）[8] | 採用冗餘多主機複製（`Compare-2/3`）的全球志願算力池 | 在數百萬台不受信任的消費級主機上驗證了公共算力匯聚 | 侷限於易平行任務；IEEE-754 浮點差異迫使系統採用模糊特設校驗器（同質冗餘 `homogeneous redundancy`） |
| **`mac-ssi`**（`OpenIE`，`2026`，`Measured`） | `ssi run` 整行程派發；`ssi serve` Metal 工作集分片規劃器（`75%-93%` `RAM`）；`ssi-memory` `SIGBUS` `MOESI` `DSM`；`g52` 單節點 Metal 引擎 | `608 GB` `4`-Mac 算力池；`120B-Q3` 達 **`40 tok/s`（單節點 `M3 Ultra`）**與 `22 tok/s`（`3` 節點）；`MOESI` `DSM` 硬體實測 **`177 MB/s`**；`g52` `DSA` 單節點核心高速執行 | 實證證明：將本可裝入單節點的 `66 GB` 模型強行跨 `3` 節點分片會損失 **`45%` 速度（`40 -> 22 tok/s`）**，且 `177 MB/s` 的 `TCP` `DSM` 比 `2.5 TB/s` 的 `UltraFusion` 慢 **`14,124×`** |

歷史裁定毫不含糊：**`mac-ssi` 的 `g52` 單節點 Metal 引擎與 `ssi run` 粗粒度放置之所以成功，與當年 `Plan 9`、`HTCondor` 及 `BOINC` 成功的物理原因完全相同；而對單節點即可駐留的模型做樸素 3 節點管線分片之所以減速，也與當年 `Kerrighed` 分頁錯誤 `DSM` 停滯的物理原因如出一轍。** 互連物理定律嚴禁把一條 `10 GB/s` 的線纜當作 `2,500 GB/s` 的晶片內矽互連來使用。

---

<div id="2-computational-raid-matrix-granularity-boundaries-and-freedom-to-operate" class="anchor-alias" aria-hidden="true"></div>

## 2. 計算 RAID 矩陣、粒度邊界與自由實施（FTO）界定

<div id="21-mapping-storage-raid-onto-exact-ring-computational-morphisms" class="anchor-alias" aria-hidden="true"></div>

### 2.1 將儲存 RAID 映射至精確環計算態射

經典儲存 RAID（Patterson、Gibson 與 Katz，1988 [9]）透過顯式條帶化、鏡像、奇偶校驗與背景清掃規則，用廉價商用磁碟陣列取代了昂貴的單碟大型主機儲存。要將 RAID 從被動位元組區塊推廣到主動**計算態射** $y = F(x)$，必須滿足液態矽基（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）所建立的一項基礎前提：**精確整數/有理數環運算（$H_{\text{proc}} = 0$）**，以確保不同矽晶片廠商面對相同輸入時輸出逐位元一致的結果。一旦 $H_{\text{proc}} = 0$ 成立，便自然浮現出六個清晰的**計算 RAID** 等級（見`圖 1`）：

| 計算 RAID 等級 | 儲存陣列對應物 | $H_{\text{proc}} = 0$ 態射上的計算機制 | 拜占庭 / 落後節點容忍度 | 相對單次執行 `1×` 的標稱計算能耗 | 適用核心類別 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`RAID 0`** · *能力 `LP` 條帶化* | 區塊條帶化 | 透過線性規劃 $\min \sum x_i (e_{\text{comp},i} + e_{\text{move},i})$ s.t. $x_i / r_i \le D$ 劃分獨立分塊/批次 $x_i$ | $f = 0$（截止期與記憶體溢位加速器；需搭配 `Scrub` 或 `RAID 5`） | 本地 `1.00×`；緊截止期 $D$ 下 `1.05×`（比均分低 `45.0%`） | 資料平行分塊、批次預填充，或超出單機工作集的大模型（$W_{\text{mem}} > M_1$） |
| **`RAID 1`** · *遞進法定人數* | 磁碟鏡像 | 先跨 3 家不同廠商執行 `Compare-3`；僅在摘要失配時遞進喚醒至 `3-of-5`（`resolve_bft_quorum_5`） | 自癒 $f = 2$ 個任意/合謀拜占庭故障（`2f + 1 = 5` 節點池） | **`3.005×`**（相對 `5.0×` `Always-5` 削減 `39.9%` 同質 / **`72.9%` 異質**能耗） | **全通用**：涵蓋一切確定性核心，含分支解析器、`SAT`/`LRAT` 門檻與 `seL4` 提交 |
| **`RAID 5`** · *`MDS` 編碼奇偶校驗* | 單/多奇偶校驗條帶 | 在質數體 $\mathbb{F}_{2^{61}-1}$ 上建構系統碼 Reed-Solomon / Cauchy `MDS` 列塊編碼 $N = K + 2f$ [10, 11] + Berlekamp-Welch 解碼 [12] | 以 `0` 次重試自癒 $f$ 個未知位置拜占庭篡改**或** $2f$ 個落後擦除 | $f = 2$ 時為 **`1.503×`**（$K=8,N=12$）至 **`2.002×`**（$K=4,N=8$） | 線性與雙線性算子（`int8` / 三值 `GEMM`、卷積、`KV` 投影；$\deg = 1$） |
| **`RAID 6`** · *拉格朗日 `LCC`* | 雙重/廣義多項式奇偶校驗 | `Lagrange Coded Computing` [13]，在 $N \ge (K-1)\deg + S + 2A + 1$ 個求值點上計算 $\deg$ 次多項式 $F$ | 同時自癒 $A$ 個拜占庭敵手**與** $S$ 個落後節點 | $K=4, \deg=2, A=2, S=0$（$N = 11$）時為 **`2.750×`** | 有界次數多項式核心（$\deg = 2$ 二次範數 / 雙線性型；$\deg \ge 3$ 時切換至 `RAID 1`） |
| **`Scrub`** · *秘密種子 Freivalds* | 背景媒體清掃校驗 | 單工作節點計算 $C = AB$；驗證器以 $2f+1$ 個提交後秘密種子檢驗 $A(Br^{(t)}) \equiv Cr^{(t)} \pmod{2^{61}-1}$ [14] | 以 $1 - (2^{61}-1)^{-(2f+1)}$ 機率捕獲**任意**偽造矩陣，失敗時遞進重算 | $p_{\text{fault}} = 10^{-3}$ 下為 **`1.0057×`**（$n = 4096$）至 **`1.031×`**（$n = 512$） | 計算重而驗證輕的非對稱任務（`GEMM`、`SAT`->`LRAT`、程式合成->`CEGIS` 見證校驗） |
| **`Hot Spare`** · *`CAS` 重放與護盾* | 熱備碟重建頂替 | 內容定址 `BLAKE3` `WAIOS-SLS-ZC1` 配置區（`2.92 ns` 綁定）+ $1 + (\alpha - 1)/N$ 異質池替代 | 橫跨 `ARM64` 與 `x86_64` 節點的瞬時無狀態故障切換 | 待機計算能耗為 `0`；提供 `1 + 0.5/N` 叢集波動護盾 | 無狀態/帶檢查點的磨核 Mill Core、固化 `SLS` 技能與存算分離 `WLIQKV01` 快取 |

![圖 1：計算 RAID 分類體系、能耗倍率與四級執行耦合粒度](/figures/computational-raid/raid-compute-taxonomy-and-granularity.svg)

<div id="22-four-level-coupling-granularity-principle-instruction--kernel--function--program" class="anchor-alias" aria-hidden="true"></div>

### 2.2 四級耦合粒度準則（`Instruction / Kernel / Function / Program`）

一項計算 RAID 原語究竟帶來收益還是造成效能倒退，取決於算術計算量與互連傳輸開銷在四個物理粒度層級上的比值：

1. **第 1 級：指令 / 快取列 / 分頁錯誤 `DSM`（`< 1 ns` 計算對比 `10-200 µs` 線纜中斷）：** 一顆 `Apple M3 Ultra` 透過封裝內 `UltraFusion` 中介層以 **`2,500 GB/s`**（`2.5 TB/s`）搬運資料；而一條直連 `Thunderbolt 5`（`TB5`）線纜單向頻寬為 `80 Gbps`（**單向 `10 GB/s`**，存在 **`250×` 頻寬斷崖**），`USB4`（`30 Gbps`）僅為 **`3.75 GB/s`**（`667×` 斷崖），`mac-ssi` 基於 `IP`/`TCP` 的 `SIGBUS` `MOESI` 分頁錯誤 `DSM` 實測為 **`177 MB/s`**（**比 `UltraFusion` 低 `14,124×`**）。因此，指令級容錯嚴格屬於晶片內建範疇，應透過 `6` 通道 `RRNS` 餘數模集 $\{241, 247, 251, 253, 255, 256\}$（[`/papers/liquid-silicon/`](/papers/liquid-silicon/)）在裸晶內部完成，絕不應跨越網路通訊端。
2. **第 2 級：粗粒度算子核心（`n >= 4096` `GEMM` 分塊或容量溢位層）：** $n \times n$ `GEMM` 在 $3n^2$ 位元組上執行 $2n^3$ 次運算（算術強度為 $O(n)$）。只要模型本身已能裝入單台宿主機的 GPU 工作集（例如 `mac-ssi` `120B-Q3` 從 `40 -> 22 tok/s`），跨 `TB5` 或 `USB4` 分片就會同時損失速度與能效；但當發生**記憶體容量溢位**（$W_{\text{mem}} > M_1$，例如在 `608 GB` 叢集上執行 `400B-600B` 模型）或面臨**緊迫延遲截止期**（$D < W / r_1$）而必須平行分塊吞吐並配以 `Scrub`（`Freivalds`）或 `RAID 5`（`MDS` 奇偶校驗）時，該層級便取得決定性勝出。
3. **第 3 級：能力函式 / 技能態射（`LIQB1` / `WAIOS-SLS-ZC1` 沙箱）：** 在 `seL4` 保護域或 `WASI` 膠囊內執行的自包含態射（輸入 `64 B` 至 `256 KB`，附 `32 B` `BLAKE3` 收據），構成了 `RAID 1` 遞進法定人數、$K = 4$ 投機延續以及 `Hot Spare` 跨指令集重放的**核心黃金甜點區**。
4. **第 4 級：完整程式 / 批次工作單元（`ssi run`、`HTCondor`、`BOINC`）：** 執行中途零網路同步屏障；將整作業一次性放置到能耗最低的閒置主機上，互連開銷幾乎為零。

<div id="23-freedom-to-operate-fto-boundary-storageserver-rais-vs-algebraic-coded-compute" class="anchor-alias" aria-hidden="true"></div>

### 2.3 自由實施（`FTO`）邊界：儲存/伺服器 `RAIS` 對比代數編碼計算

儲存/設備級伺服器冗餘與代數計算 RAID 之間存在清晰的技術與法律分界：

- **儲存與虛擬伺服器設備冗餘（`RAIS`）：** 授予 *Deeply Human Inc.* 的獲准專利 `US 12,710,880 B2` 及其延續申請 `US 2026/0377069 A1`（「Redundant Array of Independent Servers」）針對的是在網路附加伺服器設備之間分發與重建**持久化儲存資料區塊、虛擬伺服器狀態卷以及儲存控制器奇偶校驗條帶**，作為磁碟級 RAID 的硬體/儲存故障切換替代方案。
- **精確環態射上的代數計算 RAID：** 本研究中的任何原語均不對被動磁碟卷或虛擬機器區塊映像做條帶化。相反，計算 RAID 直接建立在**歷經數十年檢驗的公有領域數學與電腦科學經典文獻**之上：隨機多項式恆等式矩陣校驗（`Freivalds`，`1979` [14]）、有限體多項式插值與錯誤定位解碼（`Reed & Solomon`，`1960` [10]；`Berlekamp & Welch`，`1986` [12]）、矩陣校驗和 `ABFT`（`Huang & Abraham`，`1984` [15]）、MDS 編碼分散式線性代數（`Lee et al.`，`2018` [11]）、`Lagrange Coded Computing`（`Yu et al.`，`2019` [13]），以及形式化驗證能力微核心（`seL4`，`Klein et al.`，`2009` [16]）。在無狀態能力受界態射之上結合 `BLAKE3` 收據核驗與蘭道爾能耗排程，處於一個與儲存卷冗餘完全正交、且有堅實先前技術支撐的數學領域。

---

<div id="3-thermodynamic-selection-rule-crossover-inequalities-and-the-7-step-policy-compiler" class="anchor-alias" aria-hidden="true"></div>

## 3. 熱力學選擇準則、交叉不等式與 7 步策略編譯器

<div id="31-landauer-multiple-objective-equations-12-and-three-exact-crossover-inequalities" class="anchor-alias" aria-hidden="true"></div>

### 3.1 蘭道爾倍數目標函式（公式 `1`-`2`）與三條精確交叉不等式

為避免憑經驗啟發式規則隨意挑選容錯方案，每一個滿足目標故障/落後契約 $(f, S)$ 與機密性邊界 $\mathcal{C}$ 的候選方案 $s$，均按其相對於 `CODATA 2022` 室溫（`300 K`）熱力學位元提交下界（$k_B T_{\text{amb}} \ln 2 = 2.870979\text{ zJ/bit}$）[17] 的無因次**蘭道爾倍數（Landauer Multiple）** $\Lambda_s$ 定價：

$$
\Lambda_s = \frac{E_s}{B \cdot k_B T_{\text{amb}} \ln 2} \tag{1}
$$

其中 $B$ 表示向呼叫方提交的有效輸出位元數，$E_s$ 表示方案 $s$ 在單一同質遙測類別（`measured_j`、`reported_j` 或 `est_j`）內的總期望能耗。在滿足殘餘未檢出故障上限 $\varepsilon_{\text{accept}}$ 與延遲截止期 $D$ 的合法方案集合 $\mathcal{S}_{\text{valid}}(f, S, \mathcal{C})$ 中，最優方案 $s^*$ 求解：

$$
s^* = \arg\min_{s \in \mathcal{S}_{\text{valid}}(f, S, \mathcal{C})} \Lambda_s \quad \text{subject to} \quad P_{\text{undetected}}(s) \le \varepsilon_{\text{accept}}, \quad T_{\text{makespan}}(s) \le D \tag{2}
$$

求解公式 `(2)` 可推導出**三條閉式交叉不等式**（`/data/liquid-raid/policy-compiler-and-landauer.json`）：

1. **不等式 1：只要存在低成本非對稱校驗器，先算後驗（`Scrub`）即嚴格占優編碼奇偶校驗（`RAID 5`）：**
   $$E_{\text{single}} + (2f + 1)E_{\text{verify}} + p_{\text{fault}} E_{\text{recover}} < \frac{K + 2f}{K} E_{\text{single}} + E_{\text{encode}} + p_{\text{fault}} E_{\text{decode}}$$
   對於 $n = 4096$、$f = 2$ 且 $p_{\text{fault}} = 10^{-3}$ 的 $n \times n$ `GEMM`，$(2f+1) = 5$ 次 Freivalds 校驗耗費 $\frac{15}{4096} E_{\text{single}} = 0.00366 E_{\text{single}}$，加上期望恢復開銷 $0.002 E_{\text{single}}$，總計僅為 **`1.0057×`**，比 $K = 8, N = 12$ `MDS`（`1.503×`）節省 **`33.1%`**，比靜態 `5` 副本鏡像（`5.000×`）節省 **`79.89%`**。
2. **不等式 2：當校驗等價於重新求值且多項式次數 $\deg$ 較小時，編碼奇偶校驗（`RAID 5` / `RAID 6` `LCC`）占優遞進鏡像（`RAID 1`）：**
   $$\frac{(K - 1)\deg + S + 2f + 1}{K} E_{\text{single}} + E_{\text{codec}} < \Bigl(3 + 2\bigl(1 - (1 - p_{\text{fault}})^3\bigr)\Bigr) E_{\text{single}}$$
   當不存在亞三次方驗證器時（例如矩陣-向量流或多層多項式算子塊，其輸出檢驗成本等同於完整重算），線性 `MDS`（$\deg = 1, S = 0, f = 2 \implies (K+4)/K = 1.50\times\text{-}2.00\times$）與二次 `LCC`（$\deg = 2, K = 4, f = 2 \implies 11/4 = 2.75\times$）均優於 `Compare-3 -> 5`（`3.005×`）；而三次及更高次多項式（$\deg \ge 3 \implies 14/4 = 3.50\times > 3.005\times$）以及非多項式分支算子則跨越邊界切換至 **`RAID 1` 遞進鏡像**。
3. **不等式 3：能力 `LP` 條帶化（`RAID 0`）僅在容量溢位或緊迫截止期下啟動：**
   $$\text{Stripe to node } i > 1 \iff \bigl(W_{\text{mem}} > M_1\bigr) \;\lor\; \left(\frac{W}{r_1} > D\right), \quad x^* = \arg\min_{x \ge 0} \sum_{i=1}^{m} x_i (e_{\text{comp},i} + e_{\text{move},i}) \;\;\text{s.t.}\;\; \frac{x_i}{r_i} \le D,\; \sum_{i=1}^{m} x_i = W$$
   由於 $\sum_i (x_i / W)(e_{\text{comp},i} + e_{\text{move},i}) \ge \min_i e_{\text{comp},i}$，當節點 $1$ 已具備最低單位計算能耗 $e_{\text{comp},1}$ 且能獨立滿足截止期 $D$ 時，向 $e_{\text{move},i} > 0$ 的遠端鏈路條帶化分片**永遠不會**降低無約束能耗。

<div id="32-seven-step-ordered-policy-compiler-contract---energy---latency---supply" class="anchor-alias" aria-hidden="true"></div>

### 3.2 七步有序策略編譯器（`Contract -> Energy -> Latency -> Supply`）

執行期透過一條確定性的 `7` 步字典序管線編譯每一份 `.liq` 或 `WAIOS-SLS-ZC1` 核心描述子，嚴格執行如下優先順序（**`1. 契約與能力 -> 2. 能耗 -> 3. 延遲 -> 4. 供應多樣性`**）：

1. **第 1 步（`契約 / 能力門檻`）：** 校驗顯式 `seL4` `CapDL` 或 `WASI` 資源界限；立即拒絕任何攜帶環境 `POSIX` 權限的請求（`admitted = false`）。
2. **第 2 步（`精確環確定性門檻`）：** 檢查 $H_{\text{proc}} = 0$。存在 `ULP` 結合律漂移的浮點核心不得參與跨廠商精確雜湊投票，必須固定於單一架構執行或轉入區間界算術（[`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/)）。
3. **第 3 步（`機密性門檻`）：** 若輸入帶有隱私/敏感標籤，嚴禁向不受信任的外部節點分片；預設選擇本地自有金屬 `Scrub`（`~1.01×`），除非呼叫方顯式授權了 `FHE`/`zkML` 能耗預算（$10^3\text{-}10^5\times$）。
4. **第 4 步（`代數線性度與奇偶校驗准入門檻`）：** 檢查 AST 分支熵與多項式次數。凡出現任何資料相依分支（`if`、截斷鉗位 clamp、查找表控制流、分詞器合併、`SAT`/`LRAT` 推論步），一律強制設定 **`parity_eligible = false`**，無條件排除 `RAID 5` 與 `RAID 6`。
5. **第 5 步（`蘭道爾能耗最小化`）：** 在通過第 1 至第 4 步篩選的所有合法方案中，選取最小化 $\Lambda_s$ 的方案 $s^*$（排序次序為 `Scrub` $<$ `MDS` $<$ `deg-2 LCC` $<$ `Escalating Compare-3->5` $<$ `Static Always-5`）。
6. **第 6 步（`截止期 LP 條帶化`）：** 求解不等式 3（`solve_capability_lp`），嚴格按 $e_{\text{comp},i} + e_{\text{move},i}$ 升序依次喚醒遠端節點，且僅喚醒至恰好閉合截止期 $D$ 與記憶體上限 $M_i$ 為止。
7. **第 7 步（`跨廠商供應與熱備多樣性`）：** 將獨立的矽晶片廠商（`Apple`、`AMD`、`Intel`、`NVIDIA`、`Qualcomm`）分配至互不重疊的法定人數槽位，使任何單一微架構勘誤或單晶片供應衝擊均無法危及整個算力池。

---

<div id="4-live-three-vendor-hardware-execution-phase-0-telemetry--phase-1-digests" class="anchor-alias" aria-hidden="true"></div>

## 4. 三廠商實機硬體執行（`Phase 0` 遙測升級與 `Phase 1` 摘要核驗）

<div id="41-replacing-tdp--utilization-phase-0-and-fixture-strings-phase-1-on-live-fleet-metal" class="anchor-alias" aria-hidden="true"></div>

### 4.1 在真實叢集金屬硬體上取代 `TDP × Utilization`（`Phase 0`）與靜態樁字串（`Phase 1`）

早期的初步叢集估算往往用 `TDP × utilization` 近似能耗，並在確定性靜態樁字串（`"mill-core-step-canonical"`）上測試 `ucb-silicon` 中的 `#![no_std]` 法定人數組合子。為同時閉合這兩項實證缺口：

- **`Phase 0`（無特權硬體計數器遙測）：** 在 `macOS arm64` 上，測試線束透過 `macmon pipe` 以無 root 特權方式串流採集 `100 ms` 粒度的 `IOReport` 硬體能耗遙測（`chip_power`、`cpu_power`、`gpu_power`、`sys_power` -> `reported_j`）。在 `Linux x86_64` 上，線束在核心執行前後精確讀取 `/sys/class/powercap/intel-rapl:0/energy_uj` 硬體封裝微焦耳計數器，並同步採集 `25 ms` 粒度的 `/sys/class/hwmon/*/power1_average` `amdgpu` 功率遙測（`reported_j`），且在退出時自動清理 `/tmp` 中的全部暫存編譯產物。
- **`Phase 1`（三廠商實機 `W1`-`W4` 執行與法定人數表決）：** 於 `2026-12-03 UTC`，完全相同的 C11 整數核心（`-O3`，在 `Apple clang 21.0.0` 上編譯為原生 `ARM64 NEON`，在 `Ubuntu clang 21.1.8` 上編譯為原生 `x86_64 AVX2`）透過 `SSH` 在來自三家競爭矽廠商的三台實體機器上完成了實機執行（`/data/liquid-raid/live-cross-vendor-digests.json`）：
  1. **廠商 1（`Apple`）：** `Davids-Mac-Studio-M3-Ultra-256GB.local`（`Darwin 27.2.0 arm64`，**`Apple M3 Ultra`**，`256 GiB` `UMA`）。
  2. **廠商 2（`AMD`）：** `framework-128gb-0001`（`Linux 7.0.0-44-generic x86_64`，**`AMD Ryzen AI Max+ 395 w/ Radeon 8060S`**，`128 GiB`）。
  3. **廠商 3（`Intel`）：** `djc-asus-rog`（`Linux 7.0.0-43-generic x86_64`，**`13th Gen Intel Core i9-13900H`**）。

| 實機工作負載（`Phase 1`） | `Apple M3 Ultra`（`arm64` `IOReport` `reported_j`） | `AMD Ryzen AI Max+ 395`（`x86_64` `RAPL` `reported_j`） | `Intel Core i9-13900H`（`x86_64` `RAPL` `reported_j`） | 三廠商實機一致 `BLAKE3` 與 `SHA-256`（`0` 位元漂移） |
| :--- | :--- | :--- | :--- | :--- |
| **`W1` 規範 `(3,4,5)` 蝶形算子**（`dim = 4096`，`12` 層，`32 KB`） | **`0.027 ms`**（`0.0028 J` `reported_j`） | `0.095 ms`（`0.0888 J` `reported_j`） | `0.075 ms`（`0.1182 J` `reported_j`） | `BLAKE3`: `bd46d6925ab260c7...` · `SHA-256`: `e9a284015ea76a99...`（**3/3 + Python 精確一致**） |
| **`W1` 持續 `8` 三元組蝶形算子**（`dim = 4096`，`25,000` 趟鏈式迭代） | **`906.69 ms`**（**`99.31 J`**，`3.97 mJ/pass`） | `5,737.56 ms`（`331.15 J`，`13.25 mJ/pass`） | `5,509.07 ms`（`307.61 J`，`12.30 mJ/pass`） | `BLAKE3`: `8211a656f4e2e71d...` · `SHA-256`: `572ddcff86c5ac60...`（**3/3 精確一致**） |
| **`W2` `Int8 × Ternary GEMM`**（`n = 512`，`160` 趟，`1.05 MB`） | **`360.31 ms`**（**`37.65 J`**，**`0.235 J/GEMM`**） | `2,822.83 ms`（`224.79 J`，`1.405 J/GEMM`） | `3,092.31 ms`（`105.98 J`，`0.662 J/GEMM`） | `BLAKE3`: `b65079d3e187634f...` · `SHA-256`: `97727dd81e7eefdd...`（**3/3 精確一致**） |
| **`W3` 分塊 `Int8 × Ternary GEMM`**（`512 × 4096 × 4096` 分塊，`2` 趟，`8.39 MB`） | **`391.41 ms`**（**`37.33 J`**，**`18.66 J/tile`**） | `2,129.22 ms`（`130.59 J`，`65.30 J/tile`） | `2,478.74 ms`（`109.73 J`，`54.86 J/tile`） | `BLAKE3`: `b607557df922a974...` · `SHA-256`: `f15262d9b22491bf...`（**3/3 精確一致**） |
| **`W4` `64` 詞元磨核解碼**（`d = 512`，`vocab = 4096`，`120` 流 = `7,680` tok） | `8,981.39 ms`（`922.39 J`，`120.1 mJ/tok`） | `5,761.30 ms`（`363.51 J`，`47.3 mJ/tok`） | **`5,167.70 ms`**（**`209.30 J`**，**`27.3 mJ/tok`**） | `BLAKE3`: `18db1da15ca03b7f...` · `SHA-256`: `de87a83f8651ec3a...`（**3/3 精確一致**，詞元 `[8,7,7,0,0,9,8,12...]`） |

兩項核心實證發現躍然紙上（見`圖 2`）：

1. **真實三廠商 `3-of-4`（$f = 1$）與 `3-of-5`（$f = 2$）法定人數閉環（`10,000 / 10,000` 次試驗）：** 由於 `Apple`、`AMD` 與 `Intel` 在全部五組工作負載上獨立產生逐位元一致的 `256` 位元摘要（且 `W1` 與獨立的純 Python 參考實作逐通道完全吻合：`[497, 2661, -3975, 12552, -44752, -1273, -17272, 71496]`），將這三份實機物理晶片摘要直接送入 `resolve_bft_quorum_4`（`3` 家實機廠商 + `1` 個拜占庭故障）與 `resolve_bft_quorum_5`（`3` 家實機廠商 + `2` 個並行合謀或獨立拜占庭故障），可在全部 **`10,000 / 10,000`（`100.0%`）**次隨機槽位排列中完成自癒，同時 `100%` 拒絕 `2-of-4` 平票分裂與 `2-of-5` 三故障失守情形。
2. **峰值 `TOPS` 在不同負載形態下失效的實機鐵證：** 在可 SIMD 向量化的 `GEMM` 與 `4096` 寬蝶形工作負載（`W1`-`W3`）上，`Apple M3 Ultra` 以 **`5.4×` 至 `7.8×` 的掛鐘速度優勢**以及 **`3.3×` 至 `6.0×` 更低的 `reported_j`**（在 `W2` 上為 `0.235 J` 對比 `1.405 J`）占據統治地位。然而在 `W4`（受限於 `64` 位元截斷整數除法的嚴格單核心序列自迴歸迴圈）上，高動態超頻 `x86_64` 核心（`Intel Core i9-13900H` 僅耗 **`209.30 J`**，`AMD Ryzen AI Max+ 395` 耗 **`363.51 J`**）反而以 **`4.41×` 與 `2.54×` 更低的 `reported_j`** 大幅擊敗 `M3 Ultra`（耗能 `922.39 J`，原因在於為單條純量執行緒喚醒整顆 `32` 核心 `256 GB` `UMA` 封裝需持續消耗約 `~102.7 W` 晶片功率）。唯有按實際工作負載索引的 `reported_j` / `measured_j` 實測表，而絕非紙面峰值 `TOPS`，才能把 `W3` 與 `W4` 分別路由至其真正的全域能耗極小點。

![圖 2：三廠商實機硬體逐位元一致性收據與 H0-H4 故障注入基準測試](/figures/computational-raid/live-cross-vendor-quorum-and-falsifiers.svg)

---

<div id="5-falsifiable-evaluation-h0h4-and-negative-control-10000-trials-each" class="anchor-alias" aria-hidden="true"></div>

## 5. 可證偽實驗評估：`H0`-`H4` 與陰性對照（每項 `10,000` 次試驗）

`scripts/liquid-raid/run_computational_raid_experiments.py` 中的每一項假說（`master_seed = 20261203`，每種方案各執行 `10,000` 次試驗，透過 `--verify-replay` 驗證確定性重放）均檢驗一道具體的定量門檻：

<div id="51-h0-escalating-mirror-compare-3---escalate-5-vs-always-5" class="anchor-alias" aria-hidden="true"></div>

### 5.1 `H0` 遞進鏡像（`Compare-3 -> Escalate-5` 對比 `Always-5`）

在 `5` 廠商算力池面臨 $f = 2$ 拜占庭威脅模型時，初始階段僅執行 `2` 個副本無法抵禦合謀攻擊，因為兩個合謀的拜占庭節點可以串通傳回相同的偽造摘要。初始執行 **`3` 個獨立廠商節點（`Compare-3`）** 則利用鴿籠原理徹底堵死了這一漏洞：若 `5` 節點池中至多存在 $f = 2$ 個故障節點，則任意 `3` 個意見一致的節點中至少包含 $3 - 2 = 1$ 個誠實節點，從而保證 `3` 方全票一致即可精確採信而無誤放行。僅當第 1 階段觀測到摘要分歧時，協調器才喚醒第 `4` 與第 `5` 號節點執行 `resolve_bft_quorum_5`（`/data/liquid-raid/h0-escalating-mirror.json`）：

- **標稱靜默損壞 `SDC`（$p_{\text{fault}} = 10^{-3}$）：** 在 `10,000` 次試驗中僅觸發 `26` 次遞進升級（同質能耗為 `3.0052×` 對比 `5.000×`，即**削減 `39.90%`**，超越 `>= 35%` 門檻；當優先排程叢集中能耗最低的 `3` 台主機時，`reported_j` 從 `4.413 J` 降至 `1.196 J`，達成 **`72.89%` 異質能耗削減**），且達成 **`0 / 10,000` 漏檢故障**。
- **惡劣對抗環境（`5%` 合謀 `f = 2` 拜占庭攻擊 + $10^{-2}$ 隨機故障）：** 在 `10,000` 次試驗中觸發 `765` 次遞進升級，仍節省 **`36.94%` 同質能耗**與 **`67.49%` 異質能耗**，保持 **`0 / 10,000` 漏檢故障**。（在 $f = 1$ 非合謀池中，`Compare-2 -> Escalate-3` 平均僅需 `2.0022` 份副本，**比 `4` 副本 `BFT` 低 `49.95%`**，比 `Always-3` 低 `33.26%`。）

<div id="52-h1-coded-parity-mds-coded-integerternary-gemm-over-f2611" class="anchor-alias" aria-hidden="true"></div>

### 5.2 `H1` 編碼奇偶校驗（質數體 $\mathbb{F}_{2^{61}-1}$ 上的 `MDS` 編碼整數/三值 `GEMM`）

將 `int8` 活化矩陣 $A$ 劃分為 $K$ 個列塊，並在 $N = K + 2f$ 個工作節點（$f = 2$）上求值多項式分片 $\tilde{A}_s = \sum_{m=0}^{K-1} A_m x_s^m \pmod{2^{61}-1}$，可使每個工作節點僅承擔整次 `GEMM` 的 `1 / K` 算力。結果傳回後，一次新鮮隨機行投影 $r \in \mathbb{F}_{2^{61}-1}^{n}$ 將矩陣伴隨式壓縮為一維 Reed-Solomon 碼字，由 Berlekamp-Welch 錯誤定位演算法（`berlekamp_welch_locate_2_errors`）定位篡改節點後透過精確拉格朗日插值完成無損恢復（`/data/liquid-raid/h1-coded-matmul-mds.json`）：

- **`K = 4, N = 8`（容忍 $f = 2$ 個拜占庭篡改或 $2f = 4$ 個落後擦除）：** 僅耗費單次 `GEMM` 運算量的 **`2.0020×`**，相當於 **`5` 副本鏡像能量的 `0.4004×`**（節省 `59.96%`，順利通過 `<= 0.5×` 門檻），在全部 **`10,000 / 10,000`** 次未知位置拜占庭篡改與 `4` 分片擦除試驗中精確恢復帶符號整數結果（`0` 次未檢出損壞）。
- **`K = 8, N = 12`（容忍 $f = 2$ 個拜占庭篡改或 $2f = 4$ 個落後擦除）：** 僅耗費單次 `GEMM` 運算量的 **`1.5029×`**，相當於 **`5` 副本鏡像能量的 `0.3006×`**（節省 `69.94%`），同樣達成 **`10,000 / 10,000`** 次逐位元精確恢復（`0` 次未檢出損壞）。

<div id="53-h2-verify-first-secret-seed-freivalds-vs-forged-huangabraham-abft" class="anchor-alias" aria-hidden="true"></div>

### 5.3 `H2` 先算後驗（秘密種子 `Freivalds` 對比被零空間偽造攻破的 `Huang-Abraham ABFT`）

經典 Huang-Abraham `ABFT` [15] 使用**固定且公開已知的全 1 權重向量** $\mathbf{1} = (1, \dots, 1)^T$ 檢查列和與行和。在 `10,000` 次對抗試驗（`/data/liquid-raid/h2-freivalds-verify-first.json`）中，攻擊者注入同時落入 $\mathbf{1}$ 的左零空間與右零空間的平衡 $2 \times 2$ 棋盤格擾動（$\Delta_{i_1,j_1} = +\delta, \Delta_{i_1,j_2} = -\delta, \Delta_{i_2,j_1} = -\delta, \Delta_{i_2,j_2} = +\delta$）：

- **固定向量 Huang-Abraham `ABFT`：** 遭遇 **`10,000 / 10,000`（`100.0%`）誤放行**，每一個被篡改的矩陣都靜默通過了列和與行和雙重不變數校驗。
- **提交後秘密種子 Freivalds（$2f + 1 = 5$ 輪校驗 $\pmod{2^{61}-1}$）：** 由於隨機向量 $r^{(1)}, \dots, r^{(5)}$ 是在工作節點提交 $C'$ *之後*才由密碼學安全偽亂數產生器（CSPRNG）抽樣產生，敵手欺騙成功的可靠性上界僅為 $(2^{61}-1)^{-5} = 1.53 \times 10^{-92}$。秘密種子 Freivalds 捕獲了全部 **`10,000 / 10,000`（`100.0%`）**個偽造矩陣（`0` 誤放行），在 $n = 4096$ 時能耗僅為單次執行的 **`1.0057×`**（`M3 Ultra` 上為 `18.768 J` 對比 `18.663 J`，**比 `Always-5` 低 `79.89%`**），在 $n = 512$ 時僅為 **`1.0313×`**（遠低於 `<< 1.2×` 門檻）。

<div id="54-h3-capability-sized-lp-striping-vs-equal-split-and-mac-ssi-grounding" class="anchor-alias" aria-hidden="true"></div>

### 5.4 `H3` 能力定容 `LP` 條帶化對比均分切分及 `mac-ssi` 實測印證

基於叢集 `W3` 實測吞吐與能耗參數（本地 `UltraFusion` 主機 `Apple M3 Ultra`：`5.110 tiles/s`、`18.663 J/tile`；經 `10 GB/s` `TB5` 連接的 `Apple M5 Max`：`3.450 tiles/s`、含 `0.42 J` `TB5` 搬運能耗共 `21.820 J/tile`；經 `30 Gbps` `USB4` 連接的 `AMD Ryzen AI Max+ 395`：`0.939 tiles/s`、含 `0.95 J` 搬運能耗共 `66.247 J/tile`；見 `/data/liquid-raid/h3-lp-capability-striping.json`）求解能力 `LP`，完整驗證了不等式 3 的正反兩面：

1. **寬鬆截止期（$W = 100$ 個分塊，$D = 25.0\text{ s} \ge 19.57\text{ s}$）：** `LP` 將 **`100.0%` 任務分配給本地 `M3 Ultra`，向遠端節點分配 `0.0%`**（總能耗 `1,866.3 J`），從數學上精確解釋了為何當 `Super-120B-Q3`（約 `~66 GB`）本已裝入單台 `256 GB` Mac Studio 約 `~238 GB` 的 Metal 工作集時，`mac-ssi` `ssi serve` 從單節點 `M3 Ultra` 的 **`40 tok/s`** 切換至 `3` 節點 `ggml-rpc` 後反而跌至 **`22 tok/s`**。
2. **緊迫截止期（$W = 100$ 個分塊，$D = 14.0\text{ s} < 19.57\text{ s}$）：** 單節點執行已無法按期完成 $D$。樸素均分 `Equal-Split`（每節點各 `33.33` 個分塊）被最慢節點拖累（完工時間 `35.49 s` = **`2.818 tiles/s`**，嚴重違約錯過 `14.0 s` `SLA`！），同時耗費 `3,557.7 J`。能力 `LP` 則將 `71.54` 個分塊分配給 `M3 Ultra`、`28.46` 個分塊分配給 `M5 Max`（`TB5`）、向 `USB4` 慢節點分配 `0.0` 個分塊，分秒不差地達成 $D = 14.0\text{ s}$（吞吐率 **`7.143 tiles/s` = 比均分木桶下界快 `2.535×`**），總能耗僅 **`1,956.1 J`（削減 `45.02%` 能耗**，且在 `10,000` 組隨機緊截止期掃描中平均節省 **`44.83%`**，遠超 `> 15%` 門檻）。

<div id="55-h4-15-single-chip-swap-shield-and-10000-trial-branchy-negative-control" class="anchor-alias" aria-hidden="true"></div>

### 5.5 `H4` `1.5×` 單晶片替換護盾與 `10,000` 次含分支核心陰性對照

- **`H4`（`1 + 0.5/N` 叢集擾動護盾，`/data/liquid-raid/h4-chip-swap-shield.json`）：** 當單個節點經歷 `1.5×` 代際提速或 `1/1.5×`（`0.667×`）熱節流/供應鏈降級替代時，單晶片架構（$N = 1$）的產能會劇烈震盪 **`+50.00%` / `-33.33%`**（波動幅度 `>= 30%`）。而在 $N$ 節點能力條帶化的液態 RAID 池中，叢集總產能嚴格服從 $1 + (\alpha - 1)/N$：**在 $N = 3$ 時波動收斂至 `+16.67%` / `-11.11%`**，**在 $N = 5$ 時進一步收斂至 `+10.00%` / `-6.67%`**，並在全部 **`10,000 / 10,000`（`100.0%`）次試驗中保持黃金 `BLAKE3` 摘要完全不變**。即便未來 `Apple M6` 相較 `M5` 達成預計約 `~10%-12%` 單核心（`1T`）與 `~21%-27%` 多核心（`MT`）代際躍升，在 `5` 節點池中也僅引起 `+4.2%-5.4%` 的平滑增量，徹底化解單一廠商的硬體升級綁架。
- **陰性對照（含分支核心奇偶校驗排除測試）：** 在 `10,000` 個非線性含分支核心（`json_wai2_strict_parser`、`sel4_capdl_commit_gate`、`bpe_branch_tokenizer`、`rup_lrat_clause_checker`、`conditional_cinder_rollback`）測試中，策略編譯器第 4 步在全部 **`10,000 / 10,000`（`100.0%`）**個案例上準確設定 **`parity_eligible = false`**（`0` 次誤路由）；相反，若強行對分段分支算子施加線性奇偶恆等式 $g(x_1 + x_2) \stackrel{?}{=} g(x_1) + g(x_2)$，則在全部 **`10,000 / 10,000`（`100.0%`）**次代數檢驗中悉數失敗。

![圖 3：蘭道爾倍數方案選擇、7 步有序策略編譯器與後 TOPS 時代硬體採購標尺](/figures/computational-raid/landauer-policy-compiler-and-procurement.svg)

---

<div id="6-post-tops-hardware-procurement-rubric-and-2026-frontier-landscape" class="anchor-alias" aria-hidden="true"></div>

## 6. 後 TOPS 時代的硬體採購標尺與 2026 前沿版圖

<div id="61-replacing-peak-tops-with-a-five-axis-procurement-rubric" class="anchor-alias" aria-hidden="true"></div>

### 6.1 以五軸採購標尺取代峰值 `TOPS`

峰值 `TOPS` 完全忽略了記憶體駐留邊界、互連頻寬斷崖、校驗成本與閒置封裝功耗。計算 RAID 用五個可實測的採購座標取代峰值 `TOPS`（見`圖 3`）：

1. **按負載類別區分的每任務已核驗焦耳數（$J_{\text{verified}}$）：** 在稠密矩陣分塊（`W3`）與序列控制解碼（`W4`）兩類負載上，同時計入 Freivalds / MDS / 法定人數校驗開銷，實測 `measured_j` 或 `reported_j`。
2. **可用加速器工作集每 GB 成本（`$ / Working-Set GB`）：** 正如 `mac-ssi` 的 `plan_shards` 在硬體實測中所證實的那樣，macOS Metal 將可用 GPU 緩衝區工作集限制在實體 `RAM` 的 `75%-93%` 再扣除 `KV` 快取與暫存裕量。硬體採購必須按**不觸發 `OOM` 的真實可用工作集 GB 數**定價，而非紙面標稱 `RAM` 容量，並且必須執行精確算術核算：一台配備 **`512 GB` 記憶體的 `Apple M5 Ultra` Mac Studio（`$22,299`，`Company-reported`）**在原始記憶體容量上等於 **`8` 台 `64 GB` `M5 Pro` Mac mini（`8 × 64 GB = 512 GB`；而 `5 × 64 GB = 320 GB`，絕非 `512 GB`）**，同時只要 `350B-450B` 規模模型能夠裝入單顆 `512 GB` `UltraFusion` 封裝之內，就能一舉規避 `7` 道外部 `TB5` 的 `250×` 頻寬斷崖！
3. **封裝內與外部互連頻寬比及資料搬運能耗（$B_{\text{pkg}} / B_{\text{link}}, e_{\text{move}}$）：** 將 `2.5 TB/s` 封裝內 `UltraFusion` 與 `10 GB/s` 直連 `TB5`（`RDMA` 要求 `hop_limit = 1`、零集線器中繼）以及機櫃級光學記憶體池（例如 **`SC26` 上 `Marvell` / `Penguin Solutions` 展示的 `16 TB` 光子 `CXL` 記憶體池**，`Company-reported`）放在同一物理尺度下對比。
4. **無特權能耗遙測與精確環整數吞吐能力：** 要求裝置開放可讀取的 `IOReport`、`RAPL` 或 `INA238` 電源軌介面，並配備不受浮點 `FMA` 非結合律污染的高速 `int8`/`int32`/`int64` 整數管線。
5. **跨廠商故障獨立性（`>= 3` 家不同矽晶片製造商）：** 絕不用單一晶圓代工廠、單一微架構或單一編譯器後端填滿 `RAID 1` 或 `RAID 5` 法定人數的全部槽位。

<div id="62-situating-computational-raid-against-20242026-research-and-silicon-milestones" class="anchor-alias" aria-hidden="true"></div>

### 6.2 計算 RAID 在 2024-2026 研究與矽片里程碑中的座標定位

| 2024-2026 基準系統 / 晶片里程碑 | 核心指標與揭露級別 | 與計算 RAID 的結構性關係 |
| :--- | :--- | :--- |
| **`Taalas HC1`（2026 年 11 月 17 日獲 `AMD` `$2.9B` 收購）**[18] | `53B` 電晶體、`815 mm²` 光罩極限、光罩 `ROM` 硬連線 `3/6-bit` 權重、`2.5 kW/台伺服器`（`Company-reported`；非正式流傳的 `200 W/晶片` 數據仍屬**未核實**） | 驗證了零取指專用化的物理極限（約 `~17,000 tok/s`），但徹底犧牲了**一切流動性**（修改任何權重均需重製晶圓光罩）；液態磨核 Mill Core + `RAID` 則在通用自有矽片上捕獲執行期專用化收益 |
| **`HeteroMosaic`**（`UIUC-ChenLab`，`MICRO 2026`）[19] | 異質加速器拼圖架構的理論效能上界建模（`Literature / Reported`） | 在模擬中確立了異質排程的理論上界；計算 RAID 在此基礎上補齊了實機物理 `H_proc = 0` 跨廠商一致摘要、`TB5`/`USB4` 搬運懲罰以及拜占庭故障恢復 |
| **`EPFL uBFT`**（`ASPLOS 2023`）[20] 與 **`Chop Chop`**（`OSDI 2024`）[21] | `uBFT`：**`~10 µs`** `RDMA` 尾延遲 BFT 狀態機複製；`Chop Chop`：**`3.6 s`** 批延遲下達成 **`43.6M msg/s`** BFT 訊息排序（`Literature / Reported`） | 在延遲與吞吐兩個極點上解決了**共識與訊息定序**，但仍要求副本節點將狀態轉移重複執行 `2f + 1` 次；`RAID 5`（`MDS`）與 `Scrub`（`Freivalds`）則將*計算執行本身*從 `5×` 壓縮至 `1.006×-1.503×` |
| **`Contagion`**（`DISC 2019`）[22] | 無需確定性全域鎖、僅憑 **`O(log N)`** 訊息抽樣的無領導者機率拜占庭共識（`Literature / Reported`） | 當將 `Compare-3 -> 5` 收據傳染擴散至大規模對等算力池時，與 `CALM` 半格傳播互補，消除中心協調器瓶頸 |
| **`ParaVerser`**（`2025`）[23] 與 **`MEEK`**（`DAC 2025`）[24] | 針對矽片靜默資料損壞 `SDC` 的多核心/異質核心級執行檢查（`MEEK`）與平行多樣化校驗（`ParaVerser`）（`Literature / Reported`） | 透過晶片內檢查核心捕獲單晶片內部 `SDC`；計算 RAID 將校驗提升至獨立晶片廠商之間（`Apple + AMD + Intel`）並引入有限體 `GF(2^{61}-1)` 代數糾錯 |
| **`CENTAUR`**（`IEEE A-SSCC 2025`）[25] 與 **`Occamy`**（`ETH Zürich`，`2024-2025`）[26] | `CENTAUR`：**`38.5 TFLOPS/W`** 混合精度記憶體內運算 `CIM` 巨集單元；`Occamy`：雙小晶片 **`432` 個 `RV32G` 核心** + `HBM2e`（`Literature / Reported`） | 下一代超低蘭道爾倍數 $\Lambda_s$ 計算小晶片與開放 `RISC-V` 眾核心處理器可直接插入計算 RAID 策略編譯器的第 5 步與第 7 步，無需重寫上層 `.liq` 契約 |

---

<div id="7-pre-registered-falsifiers-craid-f0craid-f6-and-reproducible-manifest" class="anchor-alias" aria-hidden="true"></div>

## 7. 預註冊證偽器（`CRAID-F0`-`CRAID-F6`）與可重現產物清單

`/data/liquid-raid/` 下的全部 `7` 項預註冊證偽器與 `9` 份內容定址 JSON 產物，均可透過 `python3 scripts/liquid-raid/run_computational_raid_experiments.py --verify-replay` 逐位元一致重現（`REPLAY_OK: 9/9`，清單 `sha256: 5f6b92990709991529d448eef14ecad70ec30d07d7e90f452b4d6d1f40c3dd52`），並與 [`UCB v2.3.0 (@ 3514d91)`](/papers/universal-coding-basis/) 中的 `#![no_std]` crate 模組 `ucb-silicon::raid` 直接配對驗證（[`/data/computational-raid-conformance.json`](/data/computational-raid-conformance.json)，`6,203 B`，`SHA-256 766253fe...`，`BLAKE3 b8664825...`：捕獲對抗性 `ABFT` 固定校驗和繞過的 `Freivalds Fp61` $O(n^2)$ 矩陣校驗、自癒全部 `28` 組雙故障對的 `LCC K = 4 / N = 8`、自癒 `2` 路拜占庭故障的 `resolve_bft_quorum_5`、`10 / 10` 零位元漂移液態矽基目標、建模估值 `est_j` `750 pJ` 卡諾低溫底界，以及具備雙射 `64 B` `LIQB1` 往返轉換的可執行 `.liq` 樂譜 `examples/04_raid_verify_first_gemm.liq`）、[引導式實驗 #25（`/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66`）](/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66)，以及[重現套件 #27（`/replication/#ucb-v2-3-sensory-bci-computational-raid-h66`）](/replication/#ucb-v2-3-sensory-bci-computational-raid-h66)：

| 證偽器編號 | 待檢驗假說與具體反駁門檻 | 實測結果（`10,000` 次試驗 / 實機硬體） | 裁定 |
| :--- | :--- | :--- | :--- |
| **`CRAID-F0`** | 橫跨 `Apple ARM64`、`AMD Zen 5` 與 `Intel x86_64` 的實機 `W1`-`W4` 執行必須達成 `0` 位元一致（`SHA-256` 與 `BLAKE3`），並自癒全部 `10,000 / 10,000` 次 `3-of-4` 與 `3-of-5` 實機摘要法定人數試驗 | `5 / 5` 組實機負載跨 `3` 家廠商 + Python 參考實作逐位元精確一致；`10,000 / 10,000` 次 `BFT` 自癒；完整捕獲 `IOReport` 與 `RAPL` `reported_j` | `PASS` |
| **`CRAID-F1`** | `H0` `Compare-3 -> Escalate-5` 在 $f \le 2$ 合謀威脅下必須比 `Always-5` 削減 `>= 35%` 能耗，且保持 `0 / 10,000` 漏檢故障 | $p = 10^{-3}$ 下達成 **`39.90%` 同質**與 **`72.89%` 焦耳排序異質**能耗削減；`5%` 主動合謀下仍削減 `36.94%`；`0 / 10,000` 漏檢 | `PASS` |
| **`CRAID-F2`** | `H1` `MDS` 編碼 `GEMM`（$K=4,N=8$ 與 $K=8,N=12$）能耗必須 `<= 0.5×` 五副本鏡像，且保持 `0 / 10,000` 損壞漏檢 | 能耗為五副本鏡像的 **`0.4004×`**（$K=4,N=8$）與 **`0.3006×`**（$K=8,N=12$）；拜占庭篡改或 `4` 擦除恢復失敗率為 **`0 / 10,000`** | `PASS` |
| **`CRAID-F3`** | `H2` 零空間偽造矩陣必須攻破固定向量 `ABFT`，而 `2f+1` 秘密種子 Freivalds 必須以 `< 1.2×` 能耗捕獲全部 `10,000 / 10,000` 次偽造 | 固定 `ABFT`：**`10,000 / 10,000` 誤放行（`100%`）**；秘密種子 Freivalds：以 **`1.0057×`**（$n=4096$）/ **`1.0313×`**（$n=512$）能耗捕獲 **`10,000 / 10,000`** | `PASS` |
| **`CRAID-F4`** | `H3` 能力 `LP` 在寬鬆截止期 $D$ 下必須分配 `0` 遠端分片，在緊迫截止期 $D$ 下必須比均分節省 `> 15%` 能耗並取得更高吞吐率 | 寬鬆 $D$ 下遠端分配為 `0%`（定量診斷 `mac-ssi` `40 -> 22 tok/s`）；緊截止期下比均分**削減 `45.02%` 能耗**（`10k` 掃描均值 `44.83%`）且吞吐提升 **`2.535×`** | `PASS` |
| **`CRAID-F5`** | `H4` `1.5×` / `0.667×` 單晶片替換必須使 $N=1$ 波動 `>= 30%`，同時將 $N=3, 5$ 嚴格約束於 $1 + (\alpha - 1)/N$ 並保持 `100%` 摘要不變 | $N=1$：`+50.0% / -33.3%`；$N=3$：**`+16.67% / -11.11%`**；$N=5$：**`+10.00% / -6.67%`**；**`10,000 / 10,000` 黃金 `BLAKE3` 一致** | `PASS` |
| **`CRAID-F6`** | 陰性對照：`7` 步策略編譯器必須將全部 `10,000 / 10,000` 個含分支解析器/提交核心路由至 `parity_eligible = false` | **`0 / 10,000` 誤路由**（`100%` `parity_eligible = false`）；強行線性奇偶校驗在 `10,000 / 10,000` 次代數檢驗中全部失敗 | `PASS` |

| 產物路徑（`/data/liquid-raid/`） | 大小（`B`） | `SHA-256` 字首 | 科學與硬體實測內容 |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-raid/live-cross-vendor-digests.json`](/data/liquid-raid/live-cross-vendor-digests.json) | `16,285` | `25f9f065b9b77afc...` | 三廠商實機 `SSH` 硬體收據（`Apple M3 Ultra`、`AMD Ryzen AI Max+ 395`、`Intel Core i9-13900H`）、`IOReport`/`RAPL` `reported_j`、`10,000` 次 `3-of-4` 與 `3-of-5` 實機摘要法定人數校驗 |
| [`/data/liquid-raid/h0-escalating-mirror.json`](/data/liquid-raid/h0-escalating-mirror.json) | `2,469` | `f3218a9a963ad503...` | `H0` `Compare-3 -> Escalate-5` 對比 `Always-5`（節省 `39.90%` 同質 / `72.89%` 異質能耗，`0 / 10,000` 漏檢） |
| [`/data/liquid-raid/h1-coded-matmul-mds.json`](/data/liquid-raid/h1-coded-matmul-mds.json) | `1,633` | `a32a8c9c6f12880b...` | `H1` 質數體 $\mathbb{F}_{2^{61}-1}$ 上的 Reed-Solomon `MDS` 編碼 `GEMM`（五副本能量的 `0.3006×` 與 `0.4004×`，Berlekamp-Welch `10,000 / 10,000`） |
| [`/data/liquid-raid/h2-freivalds-verify-first.json`](/data/liquid-raid/h2-freivalds-verify-first.json) | `1,074` | `757719cf0f02eb46...` | `H2` `10,000` 個零空間偽造矩陣（固定 `ABFT` `100%` 漏檢對比秘密種子 Freivalds 以 `1.0057×` 能耗 `100%` 攔截） |
| [`/data/liquid-raid/h3-lp-capability-striping.json`](/data/liquid-raid/h3-lp-capability-striping.json) | `2,946` | `57c59402349ee3cf...` | `H3` 能力 `LP` 求解器、`TB5`/`USB4` 搬運能耗、`mac-ssi` `40 -> 22 tok/s` 物理診斷、`10,000` 次緊截止期試驗 |
| [`/data/liquid-raid/h4-chip-swap-shield.json`](/data/liquid-raid/h4-chip-swap-shield.json) | `1,932` | `c84507a1f1d33120...` | `H4` 橫跨 $N = 1, 3, 5$ 的單晶片 `1.5×` 與 `1/1.5×` 擾動掃描（`100%` 黃金摘要不變性） |
| [`/data/liquid-raid/policy-compiler-and-landauer.json`](/data/liquid-raid/policy-compiler-and-landauer.json) | `3,214` | `48dc7747ca9b1227...` | `300 K` 蘭道爾倍數 $\Lambda_s$、`3` 條交叉不等式、`7` 步策略編譯器與 `10,000` 次含分支核心陰性對照 |
| [`/data/liquid-raid/falsifier-report-craid.json`](/data/liquid-raid/falsifier-report-craid.json) | `3,189` | `881454e59bdf442f...` | `CRAID-F0`-`CRAID-F6` 主核驗裁定帳本（`7 / 7 PASS`） |
| [`/data/liquid-raid/manifest.json`](/data/liquid-raid/manifest.json) | - | `5f6b929907099915...` | 涵蓋全部 `8` 份資料產物的內容定址 `SHA-256` 與 `BLAKE3` 摘要清單 |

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
  <li>Q. Yu, S. Li, N. Raviv, S. M. M. Kalan, M. Soltanolkotabi, and S. A. Avestimehr, "Lagrange coded computing: Optimal design for resiliency, security, and privacy," in <i>Proceedings of AISTATS</i>, PMLR vol. 89, pp. 1215-1225, 2019.</li>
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
</ol>
