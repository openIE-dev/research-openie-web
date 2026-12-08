---
title: "超越 x86 與 Arm 雙頭壟斷的指令集無關計算：橫跨位元組序、字長與開放向量架構的十一架構位元不變性"
deck: "剖析廠商數學庫鎖定以及隱式 C++ 指標寬度與位元組序假設為何維持了處理器指令集架構（ISA）雙頭壟斷，並在通用計算沙漏的下半部演示橫跨十一種 32 位、64 位、小端序與大端序架構的零位元密碼學輸出不變性。"
lang: "zh-Hant"
source: "isa-agnostic-computing"
complete: true
---

<div id="isa-agnostic-computing-beyond-the-x86-and-arm-duopoly-eleven-architecture-bit-invariance-across-endianness-word-width-and-open-vector-fabrics" class="anchor-alias" aria-hidden="true"></div>

*修訂版 e1f71e37，2026年12月1日。互動式橋接圖譜：[硬體星圖（Hardware Constellation）](/hardware-constellation/) · [語言星圖（Language Constellation）](/constellation/)。資料與程式碼：[research.openie.dev/data/](/data/)。*

> **2026年12月8日更正。** 本文為 `Apple M3 Ultra` 給出的能耗數值，是作業系統對單一行程的中央處理器（CPU）能耗的估計，不包含其他任何部分。不能按此成立的數值已標為撤回。

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## 摘要

二十餘年來，通用計算與加速計算一直整合在兩大主導指令集架構（`ISA`）生態系統周圍，即 Advanced Micro Devices（`AMD`）與 `Intel` 工作站及伺服器上的 `x86_64`，以及移動端、膝上型電腦與雲原生處理器中的 `AArch64`（`Arm`），外加單一廠商的圖形處理器（`GPU`）軟體棧。傳統觀點將開放標準架構（`RISC-V`、`OpenPOWER`、`OpenSPARC`）、全新設計的主權架構（`LoongArch64`）、空間瓦片網格架構（`Tensix`、`Maverick-2`、語言處理器（`LPU`）與晶圓級引擎（`WSE`）設計）以及動態隨機存取記憶體存內計算（`DRAM-PIM`）架構落地緩慢的原因單純歸咎於矽晶片成熟度。然而，對生產級機器學習、資料庫與系統執行時的審計揭示了一個更為尖銳的結構性根源：**由未固定歸約順序的浮點廠商庫（`CUDA`、`oneDNN`、`Accelerate`）以及 `C`/`C++` 對 `64` 位指標寬度和小端序（`LSB`）記憶體佈局的隱式假設所共同構築的人為軟體壁壘**。只要點亮一顆新處理器仍需移植數百萬行手工彙編調優的數學核心，並排查靜默的跨位元組序序列化錯誤或歸約漂移，挑戰者晶片無論物理能效多高，都會在釋出首日（Day 0）被拒之門外。

本文系統梳理了 `2025-2026` 年間挑戰 `x86` 與 `Arm` 雙頭壟斷的**五大全球硬體浪潮**，並在一項**十一架構編譯二進位嚴苛測試**（`waiOS-H32`）中評估了 `waiOS` + `JouleDB`（`#![no_std]`、`#![forbid(unsafe_code)]`）確定性執行時。測試橫跨三臺物理宿主機（`Apple M3 Ultra` `Mach-O 64b arm64`、`AMD Zen 5` 可執行與可連結格式（`ELF`）`64b LSB x86-64`，以及 `NVIDIA`（`Blackwell` 架構）`Jetson Thor` `ELF 64b LSB aarch64`）與八個異構 `ISA` 編譯 `ELF` 目標平臺（發出 **`632` 條原生 2023 應用配置集（`RVA23`）向量擴充套件（`RVV`）`1.0` + `Zbb` 向量/位操作指令**的 `64` 位 RISC-V（`RV64`）、`LoongArch64` 龍芯擴充套件（`LSX`）`128` 位單指令多資料（`SIMD`）、小端序（`LE`）`OpenPOWER`、大端序（`BE`）`OpenPOWER`、大端序 International Business Machines（`IBM`）`Z s390x BE`、大端序可擴充套件處理器架構（`SPARC`）`V9 BE`、`32` 位 `x86 i686` 以及 `32` 位 `Arm ARMv7`），每一個目標平臺均封存了**完全一致的 `256` 位密碼學雜湊（`BLAKE3`）與安全雜湊演算法（`SHA-256`）Merkle 根摘要**：`840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d`（橫跨 `Block64-QAT` `Q24` 神經推理、`E8` Gosset 格解碼、權重突觸（`JSYN-v1`）容器、`10,000` 維 `BinaryHV` 聯想召回以及 `Ed25519` 簽名均實現 `0` 位元輸出漂移）。將其置於 [`/constellation/`](/constellation/)（上方將 `270` 種已驗證表層語法對映至 `131` 種通用構造）之下，`11` 種 `ISA` 加 `14` 類計算架構的硬體不變性共同拼合出一座**通用計算沙漏（Universal Computing Hourglass）**：任何程式語言均可確定性地降階至任何雙穩態或物理基底之上，徹底擺脫廠商鎖定。

**通俗闡釋**

1. 新興開源晶片與專用計算機晶片（`RISC-V`、`OpenPOWER`、`LoongArch`、存內 `DRAM` 處理器與空間資料流陣列）之所以難以突圍，不僅因為晶片設計本身困難，更因為主流人工智慧（`AI`）與系統軟體在暗中預設了 `Intel`/`AMD` 或 `Arm` 的晶片佈局、`64` 位指標、小端位元組序以及特定廠商的數學庫。
2. 透過採用顯式線格式位元組序封裝與精確代數環（`Q24`、`E8` 格、`10,000` 位超維向量與 `Ring R8`），在記憶體安全的 `#![no_std]` Rust 中編寫核心計算與資料庫基底（`waiOS` + `JouleDB`），任何能夠執行加法、移位、異或（`XOR`）與置位計數的晶片，都能在釋出首日（Day 0）直接執行整套技術棧，無需編寫一行定製彙編移植程式碼。
3. 在**十一種截然不同的處理器目標平臺**上完成編譯與執行後（涵蓋 `32` 位與 `64` 位字長、小端序與大端序位元組排列（`s390x`、`SPARC V9`、`OpenPOWER BE`）以及開放的 `RISC-V RVA23` 向量指令），全部十一個目標平臺均產出了**完全一致的 `256` 位密碼學雜湊（`840d67d0...956d`）**，甚至在整數流水線保持 `100%` 精確的同時，揪出了舊版大型機模擬器內部隱藏的一處浮點缺陷。

<div id="terms-and-evidence-labels" class="anchor-alias" aria-hidden="true"></div>

## 術語與證據標籤

<ul id="terms">
<li>ISA, CPU, GPU, NPU, TPU, LPU, RDU, DPU, QPU, SNN, MCU, FPGA, CGRA, ASIC, VLIW, OoO, IPC, ROB：指令集架構、中央處理器、圖形處理器、神經網路處理器、張量處理器、語言處理器、可重構資料流單元、資料處理器（在註明處亦指 `UPMEM` DRAM 處理單元）、量子處理器、脈衝神經網路、微控制器單元、現場可程式設計門陣列、粗粒度可重構陣列、專用積體電路、超長指令字、亂序執行、每週期指令數，以及重排序緩衝區</li>
<li>LSB, MSB, LE, BE, ELF, EABI5, ABI, IEEE, ULP, TCG, QEMU, BMC, NDA, OSS, OSL, ESA：最低有效位元組優先（小端序）、最高有效位元組優先（大端序）、小端序、大端序、可執行與可連結格式（`ELF32`、`ELF64`）、嵌入式應用程式二進位介面第 5 版、應用程式二進位介面、電氣和電子工程師協會（`IEEE-754`）、末位單位、微型程式碼生成器、快速模擬器（Quick Emulator）、基板管理控制器、保密協議、開源軟體、開源實驗室（Oregon State University），以及歐洲航天局</li>
<li>RV64, RV64GC, RVA23, RVV, RVM, LA64, LSX, LASX, LBT, SW64, E2K, VSX, MMA, VIS, AVX, SSE, NEON, SVE2, SME2, AMX：64 位 RISC-V、通用壓縮 RISC-V 配置集、RISC-V 2023 應用配置集（`RVA23`）、RISC-V 向量擴充套件（`RVV 1.0`）、RISC-V 矩陣擴充套件、64 位 LoongArch、龍芯 `128` 位與 `256` 位 SIMD 擴充套件、龍芯二進位翻譯、64 位申威架構、Elbrus 2000 VLIW 架構、OpenPOWER 向量標量擴充套件、矩陣乘輔助單元、SPARC 視覺指令集、高階向量擴充套件、流式 SIMD 擴充套件、Arm 高階 SIMD、可擴充套件向量擴充套件第 2 版、可擴充套件矩陣擴充套件第 2 版，以及高階矩陣擴充套件</li>
<li>PIM, DRAM, SRAM, MRAM, WRAM, HBM, DDR4, DIMM, PCIe, NoC, CFU, RTL, VHDL, ICA, TSU, TOPS：存內計算、動態隨機存取記憶體、靜態隨機存取記憶體、磁阻式隨機存取記憶體、工作 RAM（`UPMEM`）、高頻寬記憶體、雙倍資料速率第 4 代同步 DRAM、雙列直插式儲存模組、高速外設元件互連標準、片上網路、自定義功能單元（`FPGA` 緊耦合核擴充套件）、暫存器傳輸級、超高速積體電路硬體描述語言、智慧計算架構（`NextSilicon`）、熱力學取樣單元（`Extropic`），以及每秒萬億次運算</li>
<li>WAIOS, RCE, JSYN, LUT, LUT6, QAT, BPW, Q24, HV, R0, R1, R2, R3, R4, R5, R6, R7, R8, XOR, POPCNT：硬體不變作業系統基底（`waiOS`）、Reality Code Engine、`JouleDB` 權重突觸格式（`JSYN-v1`）、查詢表（`JouleBit-LUT6`）、量化感知訓練（`Block64-QAT`）、每權重位元數、有符號 40.24 定點環、超維向量（`BinaryHV`）、規範 `waiOS` 代數/物理環（`R0` 至 `R8`）、異或運算，以及置位計數</li>
<li>BLAKE3, SHA, XNU, AMU, RAPL, TI, INA238, DC, CUDA, LLVM, VLA, VLEN, SYCL, HIP, TVM, MLIR, CIRCT, IREE, EDA, FRAM, CRC, GF, FIPS, C, ISA-F1：`BLAKE3` 256 位密碼學雜湊、安全雜湊演算法（`SHA-256`）、macOS 混合核心（`XNU`）、Apple 活動監控單元能量計數器、執行平均功率限制片上能量計數器、Texas Instruments（`INA238` 直流軌功率監測器）、直流電、統一計算裝置架構、底層虛擬機器編譯器基礎設施（`LLVM`）、向量長度無關、硬體向量暫存器位寬（`VLEN`）、Khronos C++ 異構程式設計層（`SYCL`）、面向可移植性的異構計算介面、張量虛擬機器（`Apache TVM`）、多級中間表示、電路 IR 編譯器與工具、中間表示執行環境（`MLIR-IREE`）、電子設計自動化、鐵電 RAM、迴圈冗餘校驗、伽羅瓦域（`GF(2^255 - 19)`）、聯邦資訊處理標準（`FIPS 180-4`）、C 程式語言，以及指令集無關研究證偽器字首（`ISA-F1` 至 `ISA-F5`）</li>
<li>RV64IM, RV32IMAC, ARM64, SVE, TMUL, POWER, POWER10, SPARC, LEON, LEON4, GR740, CVA6, XCK26, KV260, XC7A100T, XC7A200T, QCM6490, DK, E7, EM, RV1, ROMA, ITX：64 位與 32 位 RISC-V 配置集（`RV64IM`、`RV32IMAC`）、64 位 Arm（`ARM64`）、可擴充套件向量擴充套件、瓦片矩陣乘法（`Intel AMX TMUL`）、IBM `POWER` / `POWER10` 伺服器架構、可擴充套件處理器架構（`SPARC V9`、抗輻射加固 `LEON` / `LEON4` / `GR740`）、ETH Zürich `CVA6` 應用級 RISC-V 核心、Xilinx `Kria KV260`（`XCK26`）與 `Artix-7`（`XC7A100T` / `XC7A200T`）FPGA、Qualcomm `QCM6490`、Alif Ensemble `DK-E7`、Scaleway `EM-RV1` 裸金屬 RISC-V 伺服器、DeepComputing `DC-ROMA III`，以及 Mini-`ITX` 主機板規格</li>
<li>AMD, NVIDIA, AGX, IBM, SK, ETH, UCB, DARE, TT, ANT, WSE, AI, HPC, SDK, TCB, PD, DSP, HVX, WGSL, SPIR, PTX, DPC, BLAS, RNS, INT8, INT4, BF16, FP16, FP32, FMA, CMOS, DFF, PE, ZKP, TEE, KV, WLIQKV01, PMIC, GGUF, WASM, KB, MB, GB, TB：Advanced Micro Devices、NVIDIA 加速計算（`Jetson AGX`）、International Business Machines、`SK Hynix`、蘇黎世聯邦理工學院（`ETH`）、加利福尼亞大學伯克利分校（`ELF` `UCB` 機器標籤）、歐洲高效能運算歐洲 RISC-V 數字自主計劃（`DARE`）、Tenstorrent（`TT-Metalium`）、`Q.ANT` 光子處理器、Cerebras 晶圓級引擎（`WSE-3`）、人工智慧、高效能運算、軟體開發工具包、可信計算基、`seL4` 保護域、數字訊號處理器、Hexagon 向量擴充套件、WebGPU 著色語言、標準可移植中間表示（`SPIR-V`）、並行執行緒執行、資料並行 C++（`DPC++`）、基礎線性代數子程式、餘數系統、8 位與 4 位整數、Brain Floating Point 16、16 位與 32 位浮點數、融合乘加、互補金氧半導體、D 型觸發器、處理單元（`liquid_silicon_pe`）、零知識證明、可信執行環境、鍵值注意力快取、分離式整數 `KV` 快取線格式頭、電源管理積體電路（`qcom_pmic`）、GPT 生成統一格式、WebAssembly（`wasm32-wasip1`）、千位元組、兆位元組、吉位元組與太位元組</li>
</ul>

本研究中的每一個定量數值均攜帶明確的來源認識論標籤，且每一個執行目標均嚴格區分物理硬體功率實測與異構 `ISA` 功能一致性驗證（`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`）：

| 標籤 | 認識論範圍 |
|---|---|
| **推演預測（Projection）** | 建立在明確陳述的矽晶片流片或標準採納假設之上的前瞻性路線圖場景 |
| **廠商報告（Company-reported）** | 由晶片廠商或聯盟宣告、未經獨立外部審計的晶片規格、主頻/核心數或 SDK 能力 |
| **監管備案（Filed）** | 經正式批准的技術規範或公共機構資助披露（例如 `RISC-V International RVA23` 或 `EuroHPC DARE`） |
| **文獻報告（Literature / Reported）** | 由外部研究人員發表的同行評審計算機體系結構或編譯器研究結果 |
| **實測（Measured）** | 來自可復現 Open Interface Engineering 研究產物（`h32_alt_isa_revolution_gauntlet.rs`、`results/h32_alt_isa_revolution_proof.json`；`Signed Provenance · Self-Checked`）的確定性編譯二進位審計（`llvm-objdump`、`readelf`）、密碼學 `BLAKE3` / `SHA-256` Merkle 摘要或物理宿主機能量讀數。在 `QEMU` 使用者態/系統態模擬下執行的異構 `ISA` `ELF` 目標均明確標註為 **`unmetered`**（`board_metered: false`，僅檢驗 `ISA`/位元組序/字長功能一致性，絕不偽造模擬能量），而物理 `NVIDIA Jetson Thor`（`TI INA238` `measured_j`）、`AMD Zen 5`（`Linux RAPL` `reported_j`）與 `Apple M3 Ultra`（`XNU AMU` `reported_j`）則攜帶經校準的硬體遙測讀數 |

---

<div id="1-deconstructing-the-artificial-software-barrier-protecting-the-x86-and-arm-duopoly" class="anchor-alias" aria-hidden="true"></div>

## 1. 解構保護 `x86` 與 `Arm` 雙頭壟斷的人為軟體壁壘

<div id="11-three-hidden-assumptions-that-lock-modern-software-to-two-cpu-families" class="anchor-alias" aria-hidden="true"></div>

### 1.1 將現代軟體鎖定在兩大 `CPU` 家族上的三項隱含假設

為何全新設計的處理器（哪怕是背靠現代半導體工藝節點的開放標準架構）在執行人工智慧（`AI`）、資料庫與系統工作負載時，仍屢屢面臨長達數年的軟體點亮延遲？對主流 `C++` 與 `Python` 軟體棧（`PyTorch`、`TensorFlow`、`vLLM`、`llama.cpp`、RocksDB 及嵌入式中介軟體）的審計分離出了三種普遍存在的軟體反模式：

1. **廠商核心按 `ISA` 組合爆炸（$M \times N$ 個手寫核心）。** 主流推理與線性代數棧依賴數百萬行特定於架構的彙編內建函式（`CUDA PTX`、`Intel oneDNN` `AVX-512`/`AMX`、`Arm Compute Library` `NEON`/`SVE`、`Apple Accelerate`）。要在 $N$ 種處理器架構上支援 $M$ 種量化/運算元變體，就必須編寫並維護 $O(M \times N)$ 個 `unsafe` 彙編後端。任何缺乏專屬 50 人核心工程團隊的挑戰者 `ISA`，都只能退回執行未最佳化的標量回退迴圈，效能比晶片真實物理能力低 `10×-100×`。
2. **隱式小端序（`LSB`）記憶體重解釋（`reinterpret_cast` 型別雙關隱患）。** 傳統 `C`/`C++` 張量載入器（`GGUF`、`mmap` 扁平結構體、`Protobuf` 快速路徑）習慣於假定宿主機記憶體為小端序，將原始檔案或套接字位元組指標直接強轉為 `uint32_t*`、`uint64_t*` 或 `float*`。在大端序（`MSB`）企業級、電信級及航空航天架構（`IBM Z s390x`、`OpenPOWER BE`、`OpenSPARC V9 / LEON`）上，無視位元組序的指標強轉會悄無聲息地打亂每一個權重、頭部長度欄位與雜湊狀態。
3. **隱式 `64` 位指標寬度（`usize == 64` 截斷與雜湊漂移）。** 直接對 `usize` 長度進行雜湊而不做規範 `u64` 封裝（`to_le_bytes()`），或預設存在 `> 4 GiB` 虛擬記憶體區的系統，在 `32` 位嵌入式、工業控制及抗輻射加固目標平臺（`i686`、`ARMv7`、`RV32IMAC`、`UPMEM` `32` 位 `DRAM` `DPU`）上要麼無法透過編譯，要麼會產出分叉的摘要。

<div id="12-three-testable-hypotheses-h1-to-h3" class="anchor-alias" aria-hidden="true"></div>

### 1.2 三項可檢驗假設（`H1` 至 `H3`）

我們按遞進順序提出並檢驗三項假設：

- **`H1`（十一架構零漂移不變性假設）：** 基於顯式規範小端序線格式封裝，在 `#![no_std]` `#![forbid(unsafe_code)]` Rust 中表達神經推理（`Block64-QAT` `Q24`）、最優球堆積格量化器（`E8`）、聯想超維向量（`10,000` 位 `BinaryHV`）、權重容器（`JSYN-v1`）以及密碼學 Merkle 收據，能夠在橫跨 `32` 位與 `64` 位字長、`LSB` 與 `MSB` 位元組序的 `11` 種編譯架構上產出**完全一致的 `256` 位 `BLAKE3` 與 `SHA-256` Merkle 摘要（`0` 位元漂移）**。
- **`H2`（零內建函式開放向量自動向量化假設）：** 由於 `waiOS` 內層迴圈（`JouleBit-LUT6`、`Block64`、`BinaryHV` `XOR + POPCNT`）由無指標別名干擾的純資料並行整數切片摺疊構成（嚴格遵循 `&[u64]` / `&[u8]` 借用規則），`rustc`/`LLVM` 能夠將*完全相同的可移植 Rust 原始碼*自動降階為 **`632` 條原生 `RISC-V RVA23`（`RVV 1.0` + `Zbb`）向量/位操作指令**以及 `LoongArch64` `LSX` `128` 位 `SIMD` 指令，所需的目標平臺專屬 `unsafe` 內建函式為 `0`。
- **`H3`（通用計算沙漏假設）：** 在規範確定性形式（`Form`）與 `R0`-`R8` 代數環上方配接 [`/constellation/`](/constellation/)（`270` 種已驗證表層語言語法 $\to$ `131` 種構造），並在下方配接 [`/hardware-constellation/`](/hardware-constellation/)（`11` 種 `CPU` `ISA` + `14` 個加速器家族），可將原本 $O(L \times F)$ 的“語言 × 硬體”移植矩陣收斂為 $O(L + F)$ 的線性投影。

---

<div id="2-five-wave-global-taxonomy-of-architectures-beyond-x86-and-arm-20252026" class="anchor-alias" aria-hidden="true"></div>

## 2. 超越 `x86` 與 `Arm` 的五大全球架構浪潮分類譜系（`2025-2026`）

縱覽開放標準、主權研發計劃、空間計算初創公司、儲存廠商及可重構邏輯領域的全球處理器設計，可以歸納出五股截然不同的架構浪潮（`Literature / Reported`、`Filed` 與 `Company-reported`）：

| 全球浪潮 | 代表性 `ISA`、晶片與機構（`2025-2026`） | 向量、矩陣與記憶體原語 | Rust / `Linux` 工具鏈成熟度與坦誠邊界 |
|---|---|---|---|
| **第 1 浪潮 · 開放免版稅通用 `CPU` `ISA`** | **`RISC-V RVA23`** [1]（`DeepComputing` Framework 13 主機板、`SpacemiT K3`、`Tenstorrent Ascalon` `8` 發射 `OoO`、`AheadComputing`、`Ventana Veyron V2`、`OpenXiangShan Kunminghu-v3` [2]、`EuroHPC DARE`）；**`OpenPOWER v3.1`** [3]（`IBM POWER10/11`、`Raptor Talos II`/`Blackbird` 無閉源韌體開放 `BMC`、`Microwatt`）；**`OpenSPARC V9 / LEON4 / NOEL-V`**（`Frontgrade Gaisler` `GR740` 宇航晶片）與 **`J-Core`**（`SuperH`） | `RVA23` 強制要求 **`RVV 1.0`**（`128-1024b`）、**`Zbb`**（`cpop`）、**`Zvbb`**（`vcpop.v`）；`OpenPOWER` 提供 `128b` `VSX` + 核內 **`MMA`**（`INT8`/`INT4`/`BF16`）；`SPARC VIS` | 官方 Rust Tier-2 支援（`riscv64gc`、`powerpc64le`、`powerpc64`、`sparc64`）。`RVA23` 晶片（`2025-2026`）彌補了早期前 `RVA23` 開發板的向量短板；`OpenPOWER` 在所有者可審計伺服器（`OSU OSL`）領域表現優異，但缺乏筆記本形態；`LEON` 面向 `ESA` 抗輻射加固航空電子系統 |
| **第 2 浪潮 · 主權全新設計 `CPU` `ISA`** | **`LoongArch64`（`LA64`）** [4]（`Loongson 3A6000`、`3B6600` 桌面晶片、`3C6000` `16-64c` 伺服器晶片、`2K3000` SoC）；**`SW64`**（`SW26010-Pro` `384` 核便箋式儲存器 HPC）；**`Elbrus E2K`**（每週期 `25` 操作顯式 `VLIW`） | `LoongArch` **`LSX`**（`128b` `SIMD`、`vpcnt`）+ **`LASX`**（`256b` `SIMD`）+ `LBT`；`SW64` `512b` `SIMD` + 核內便箋式儲存器 | **`loongarch64-unknown-linux-gnu` 已列為官方 Rust Tier-2**（`Linux 5.19+`、上游 `LLVM` 支援、商用主機板約 `~\$260-\$420` 且無需 `NDA`）；相比之下，`SW64` 與 `E2K` 仍受限於封閉的區域編譯器分支 |
| **第 3 浪潮 · 空間、瓦片網格與執行時資料流 `ISA`** | **Tenstorrent `Tensix`**（`Wormhole n150/n300`、`Blackhole`、開源 `TT-Metalium` [5]）；**NextSilicon `Maverick-2`**（`5 nm` `ICA`）；**Groq `LPU`** [6]；**Cerebras `WSE-3`**；**SambaNova `RDU`**；**Mill Computing** Belt `ISA` | 消除 `40%-60%` 的 `OoO` 暫存器重新命名/`ROB`/快取一致性矽面積稅：`Tensix` 每個瓦片整合 `5` 個精簡 `RISC-V` 核心 + `1.5 MB` `SRAM` + `2D` `NoC`；`LPU`/`WSE-3` 以確定性流式排程 `230 MB-44 GB` `SRAM` | 與 `waiOS` 的 `0.461-1.45 BPW` `Block64` 分塊天然契合，可 `100%` 裝入瓦片內 `SRAM` 執行，外部 `DRAM` 流量為 `0` |
| **第 4 浪潮 · 存內計算（`PIM`）與 `R7` 物理預言機** | **`UPMEM` `DRAM-PIM`** [7]（在 `DDR4` `DIMM` 記憶體條內部整合 `2,560` 個獨立 `32` 位多執行緒 `RISC` `DPU`，每核 `64 KB` `WRAM`，內部總頻寬 `> 2 TB/s`）；`SK Hynix AiM` / `Samsung HBM-PIM`；`SynSense Xylo`、`Loihi 2`、`Extropic TSU`、`Q.ANT`、`IonQ`/`QuEra` | 上游 `LLVM` `dpu-upmem-dpurte-clang` 將 `#![no_std]` 程式碼直接編譯進 `2,560` 個記憶體體核心；物理取樣器負責提議 `R7` 候選解 | `UPMEM` 消除了 `JouleDB` `10,000` 維 `BinaryHV` `XOR + POPCNT` 與無進位 `R4` `RNS` 上的 CPU 記憶體匯流排瓶頸；`R7` 物理取樣器經由整數門檻鎖定至 `H_res = 0` |
| **第 5 浪潮 · 開放 `FPGA` 軟核 + 定製 `CFU`** | 綜合部署於市售 `AMD Kria KV260`（`XCK26`）與 `Artix-7`（`XC7A100T` / `XC7A200T`）板卡上的 **`VexRiscv` / `NaxRiscv`** [8]、**ETH Zürich `CVA6`**、**`Microwatt` `OpenPOWER`** | 緊耦合 `RISC-V` 自定義功能單元（`CFU`），在 `1` 個時鐘週期內執行 `JouleBit-LUT6` / `BenesLUT6` | 定製 `ASIC` 流片成本為 `0`；開源 `Yosys + nextpnr`（`openXC7`）工具鏈徹底擺脫專有 `EDA` 許可證伺服器 |

---

<div id="3-the-eleven-architecture-compiled-binary-gauntlet-waios-h32" class="anchor-alias" aria-hidden="true"></div>

## 3. 十一架構編譯二進位嚴苛測試（`waiOS-H32`）

<div id="31-cross-endian-lsbmsb-cross-word-width-3264-bit-and-multi-isa-verification-h1--h2" class="anchor-alias" aria-hidden="true"></div>

### 3.1 跨位元組序（`LSB`/`MSB`）、跨字長（`32`/`64` 位）與多 `ISA` 驗證（`H1` 與 `H2`）

為了在不依賴原始碼級 `#cfg` 變通補丁或逐目標誤差容限的前提下檢驗 `H1` 與 `H2`，我們將同一份 `#![no_std]` `#![forbid(unsafe_code)]` 工作負載原始碼 `h32_alt_isa_revolution_gauntlet.rs` 編譯為橫跨**十一種不同架構目標**（`3` 臺物理實驗室矽晶片宿主機 + `8` 個異構 `ISA` 目標平臺）的原生 `Mach-O` 與靜態 `Linux` `ELF32`/`ELF64` 二進位檔案，並執行端到端驗證（`Measured`，封存於 `results/h32_alt_isa_revolution_proof.json`）：

![展示十一種架構矩陣的示意圖，涵蓋編譯二進位格式、ISA 家族、32 位與 64 位字長、小端序 LSB 與大端序 MSB 位元組序、包含 632 條原生 RISC-V RVA23 RVV 1.0 + Zbb 指令在內的向量與位操作配置集、順序 f32 餘弦審計（分離出 QEMU 5.1.0 s390x TCG 缺陷與其他 10/10 個目標精確一致的 0.999940），以及 11/11 逐位一致的 256 位 BLAKE3 + SHA-256 Merkle 摘要 840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d，並明確區分物理宿主機 measured_j/reported_j 與異構目標 unmetered 標籤。](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.svg)

*圖 1. 十一架構編譯 `Mach-O` / `ELF` 不變性矩陣（`waiOS-H32`）。每一個 `32` 位、`64` 位、小端序（`LSB`）與大端序（`MSB`）目標平臺均封存了完全一致的 `256` 位 `BLAKE3` + `SHA-256` Merkle 摘要 `840d67d0...52d18956d`（`0` 位元輸出漂移）。異構 `QEMU` 目標均攜帶 `unmetered` 一致性標籤，與物理宿主機硬體遙測嚴格隔離。另提供 [PNG 副本](/figures/isa-agnostic-computing/eleven-isa-endian-matrix.png)。*

| 目標編號與二進位格式 | `ISA` 家族 | 字長 / 位元組序 | 向量與位操作配置集 | 遙測範圍 | `f32` 餘弦審計 | `Q24` + `E8` + `BinaryHV` + Merkle `BLAKE3` |
|---|---|---|---|---|---|---|
| **1 · `Apple M3 Ultra`**（`Mach-O 64b arm64`） | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | 物理實測（`XNU AMU` `reported_j`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **2 · `AMD Zen 5`**（`ELF 64b LSB x86-64`） | `x86_64` | `64b` · `LSB` | `x86_64_avx2_sse42`（`AVX-512` 宿主機） | 物理實測（`Linux RAPL` `reported_j`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **3 · `NVIDIA Jetson Thor`**（`ELF 64b LSB aarch64`） | Arm `AArch64` | `64b` · `LSB` | `aarch64_neon_asimd` | 物理實測（`TI INA238` **`measured_j`**） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **4 · `RISC-V 64`**（`ELF 64b LSB UCB RISC-V`） | **`RISC-V`（`RV64`）** | `64b` · `LSB` | `RV64GC` + **`632` 條 `RVA23` `RVV 1.0`+`Zbb` 指令** | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **5 · `LoongArch64`**（`ELF 64b LSB LoongArch`） | **`LoongArch`（`LA64`）** | `64b` · `LSB` | `loongarch64_lsx128`（`128b` `LSX` `SIMD`） | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **6 · `OpenPOWER LE`**（`ELF 64b LSB PowerPC64`） | **`OpenPOWER`（`v3.1`）** | `64b` · `LSB` | `openpower_ppc64le_vsx` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **7 · `OpenPOWER BE`**（`ELF 64b MSB PowerPC64`） | **`OpenPOWER`（`v3.1`）** | `64b` · **`MSB`** | `openpower_ppc64_be_vsx` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **8 · `IBM Z s390x BE`**（`ELF 64b MSB IBM S/390`） | **`IBM Z`（`z/Arch`）** | `64b` · **`MSB`** | `s390x_zvector_be` | 功能一致性（`unmetered`） | `0.00000376` *（`QEMU 5.1` `TCG` 缺陷）* | **`840d67d0...52d18956d`** *（逐位精確！）* |
| **9 · `OpenSPARC V9 BE`**（`ELF 64b MSB SPARC V9`） | **`OpenSPARC` / `LEON`** | `64b` · **`MSB`** | `sparc64_v9_vis_be` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **10 · `x86 i686 32-Bit`**（`ELF 32b LSB 80386`） | `x86`（`32` 位） | **`32b`** · `LSB` | `i686_sse2_32b` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |
| **11 · `Arm ARMv7 32-Bit`**（`ELF 32b LSB EABI5`） | `ARMv7`（`32` 位） | **`32b`** · `LSB` | `armv7_vfp_32b` | 功能一致性（`unmetered`） | `0.9999399566476458` | **`840d67d0...52d18956d`** |

<div id="32-three-empirical-findings-from-the-eleven-target-gauntlet" class="anchor-alias" aria-hidden="true"></div>

### 3.2 十一目標嚴苛測試的三項實證發現

1. **橫跨三個大端序（`MSB`）與兩個 `32` 位目標的規範線格式位元組序準則。** 每一個整數 `Q24` `Block64-QAT` 點積（`cos_ppm = 999,911`）、`8` 維 $E_8$ Gosset 格解碼、`JSYN-v1` 權重序列化、`10,000` 位 `BinaryHV` 聯想召回、`Ed25519` 簽名以及 `SHA-256` `MerkleTree` 樹根，均收斂至 `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d`（`11 / 11` 精確一致）。形式化地，令 $\operatorname{enc}_{\text{LE}}: \mathbb{Z}/2^{64}\mathbb{Z} \to \{0, \dots, 255\}^8$ 表示規範小端序位元組投影（`u64::to_le_bytes`），並令 $\operatorname{dec}_{\text{LE}}$（`u64::from_le_bytes`）表示其在 `LSB`（恆等傳送）與 `MSB`（單條硬體 `bswap` / `rev` 指令）載入/儲存路徑上的精確左逆：

$$
\forall \text{ISA} \in \{1, \dots, 11\},\; \forall w \in \mathbb{Z}/2^{64}\mathbb{Z}, \qquad \operatorname{dec}_{\text{LE}}^{\text{ISA}}\!\bigl(\operatorname{enc}_{\text{LE}}^{\text{ISA}}(w)\bigr) = w
$$

2. **精確整數環的故障隔離能力（捕獲 `s390x` `QEMU 5.1.0` 缺陷）。** 在執行於 `qemu-s390x 5.1.0` 之上的大端序 `s390x` 目標上，`TCG` 向量暫存器別名混疊破壞了診斷性 `f32` 餘弦檢查（結果為 `3.76 × 10^-6`，而其餘全部 `10` 種 `ISA` 均為 `0.9999399566476458`；詳見 [`/papers/numeric-regime-reconciliation/`](/papers/numeric-regime-reconciliation/) 的分析），然而在*完全同一個 `s390x` 二進位檔案內部*執行的純整數 `waiOS` + `JouleDB` 流水線卻絲毫不受影響，依然產出了完全精確的 `256` 位全叢集摘要 `840d67d0...52d18956d`。
3. **零 `unsafe` 原生 `RISC-V RVA23`（`RVV 1.0` + `Zbb`）向量程式碼生成（`632` 條指令）。** 對使用 `-C target-feature=+v,+zbb` 編譯的 `#![no_std]` `#![forbid(unsafe_code)]` `riscv64gc-unknown-none-elf` 構建產物（`crates/waios-jouledb/src/alt_isa.rs`）進行反彙編後確認，編譯器在未藉助任何內聯彙編塊的情況下，由安全可移植 Rust 自動生成了 **`632` 條原生 `RVV 1.0` 向量與 `Zbb` 位操作指令**（`vsetivli zero, 8, e64, m4, ta, ma`、`vle64.v v8, (a0)`、`vxor.vv`、`cpop`）。

<div id="33-assembly-level-lowering-across-rv64-rva23-loongarch64-lsx-and-big-endian-msb-targets" class="anchor-alias" aria-hidden="true"></div>

### 3.3 橫跨 `RV64 RVA23`、`LoongArch64 LSX` 與大端序 `MSB` 目標的彙編級降階

為了理解為何 `#![forbid(unsafe_code)]` Rust 無需藉助特定架構內建函式即可在新興開放架構與主權 `ISA` 上實現高向量利用率，不妨考察 `h32_alt_isa_revolution_gauntlet.rs` 內部的三個核心熱迴圈核心：

1. **`10,000` 位 `BinaryHV` 聯想漢明召回（`[u64; 157]` `XOR + POPCNT`）：**
   在可移植 Rust 中編寫為定長 `[u64; 157]` 切片上的迭代器拉鍊摺疊（`a.iter().zip(b.iter()).map(|(&x, &y)| (x ^ y).count_ones()).sum::<u32>()`）後，`LLVM` 可同時識別出零別名切片邊界與硬體置位計數語義：
   - 在 **`RISC-V RVA23`（`+v,+zbb`）**上，`rustc` 配置 `RVV 1.0` 的 `64` 位向量暫存器組（`vsetivli zero, 8, e64, m4, ta, ma`），透過 `vle64.v` 連續流式載入 `u64` 字，透過 `vxor.vv` 計算按位差異，並呼叫原生 `Zbb` `cpop` / 向量置位計數歸約，構成了所生成的 **`632` 條 `RVV 1.0` + `Zbb` 指令**的主體部分。
   - 在 **`LoongArch64`（`loongarch64-unknown-linux-gnu`）**上，`LLVM` 在無需哪怕一個 `loongarch64` `#cfg` 屬性的前提下，將完全相同的迴圈降階為 `128` 位 `LSX` 向量載入（`vld`）、`vxor.v` 與 `vpcnt.d`（`64` 位通道置位計數）。
   - 在**大端序 `IBM Z s390x` 與 `OpenPOWER BE`** 上，規範 `u64::from_le_bytes` 編譯為單條硬體位元組反轉載入指令（`s390x` 上的 `lrvg`，`PowerISA` 上的 `ldbrx`），此後暫存器級的 `XOR` 與 `POPCNT`（`popcnt` / `cntpopd`）在位元置換下具有天然的代數不變性！

2. **規範 `Q24` `Block64-QAT` 累加（`i64` / `i128` 精確環）：**
   不同於浮點 `SIMD` 水平歸約（其 `vfadd` 歸約樹的舍入結果會隨 `128b` `LSX`、`256b` `LASX`、`512b` `AVX-512` 乃至可變長度 `VLEN` `RVV` 而變化），$\mathbb{Z}/2^{64}\mathbb{Z}$ 與 $\mathbb{Z}/2^{128}\mathbb{Z}$ 中的 `Q24` 整數加法**嚴格滿足結合律與交換律**：

$$
\forall x_1, \dots, x_K \in \mathbb{Z}, \quad \left|\sum_{k=1}^{K} x_k\right| < 2^{63} \implies \operatorname{Reduce}_{\text{RVV}(VLEN=128)}(x) = \operatorname{Reduce}_{\text{RVV}(VLEN=1024)}(x) = \operatorname{Reduce}_{\text{s390x-BE}}(x)
$$

   因此，諸如 `RISC-V RVV 1.0`（`VLEN = 128..1024`）與 `Arm SVE2`（`128..2048`）之類的向量長度無關（`VLA`）架構，即便在不同代際晶片間動態改變硬體向量暫存器位寬，也不會改變哪怕一個輸出位元！

3. **`E8` Gosset 格解碼（$D_8^+ = D_8 \cup (D_8 + \frac{1}{2}\mathbf{1})$）：**
   解碼 `8` 維 $E_8$ 格碼字僅使用 `8` 位元組奇偶校驗（`XOR` 和的偶性）與精確半整數移位（`i32` 倍增網格），無論在 `32` 位 `ARMv7`/`i686` 雙暫存器對上，還是在 `64` 位 `RV64`/`LA64`/`OpenPOWER` 寬暫存器上，執行結果均分毫不差（全部 `11 / 11` 個目標平臺均為 `cos_ppm = 999,911`）。

<div id="34-canonical-wire-framing-primitives-and-disassembled-rva23-vector-loop" class="anchor-alias" aria-hidden="true"></div>

### 3.4 規範線格式封裝原語與反彙編 `RVA23` 向量迴圈

我們在外部 `C++` 張量執行時中遇到或審計出的每一處跨 `ISA` 缺陷，追根溯源都源於隱式宿主機位元組序記憶體強轉，或是與指標等寬的整數序列化。在 `crates/waios-jouledb/src/alt_isa.rs` 中，三條 `#![no_std]` `#![forbid(unsafe_code)]` 規則使宿主機位元組序與 `usize` 寬度對上層邏輯完全透明：

```rust
#![no_std]
#![forbid(unsafe_code)]

/// Canonical little-endian u64 word loader: compiles to 1 load on LSB,
/// and 1 hardware byte-reverse load (`lrvg` on s390x, `ldbrx` on PowerISA) on MSB.
#[inline(always)]
pub fn read_u64_le_exact(buf: &[u8], offset: usize) -> Option<u64> {
    let slice = buf.get(offset..offset.checked_add(8)?)?;
    let bytes: [u8; 8] = [
        slice[0], slice[1], slice[2], slice[3],
        slice[4], slice[5], slice[6], slice[7],
    ];
    Some(u64::from_le_bytes(bytes))
}

/// 10,000-bit BinaryHV Hamming distance: autovectorizes to RVV 1.0 + Zbb (`cpop`),
/// LoongArch64 LSX (`vpcnt.d`), AVX-512 (`vpopcntq`), and NEON (`cnt`) with 0 unsafe.
pub fn binary_hv_hamming_10k(a: &[u64; 157], b: &[u64; 157]) -> u32 {
    let mut dist: u32 = 0;
    let mut i: usize = 0;
    while i < 157 {
        dist += (a[i] ^ b[i]).count_ones();
        i += 1;
    }
    dist
}
```

對編譯生成的 `riscv64gc-unknown-none-elf` 產物執行 `llvm-objdump -d --mattr=+v,+zbb` 檢查可以看到，`LLVM` 將上述安全 Rust 迴圈直接轉化為由硬體排程的 `RVA23` 向量暫存器組指令：

```text
  # Disassembly excerpt from waios-jouledb (riscv64gc +v,+zbb, 632 vector/bitmanip ops total)
vsetivli  zero, 8, e64, m4, ta, ma   # Configure 4-register group of 64-bit elements
vle64.v   v8, (a0)                   # Unit-stride vector load of BinaryHV / Block64 words
vle64.v   v12, (a1)                  # Unit-stride vector load of query hypervector words
vxor.vv   v8, v8, v12                # Parallel 512-bit / VLEN-agnostic bitwise XOR
cpop      a4, a3                     # Zbb hardware scalar/tail population count
```

<div id="35-subsystem-by-subsystem-breakdown-of-the-sealed-840d67d052d18956d-digest" class="anchor-alias" aria-hidden="true"></div>

### 3.5 已封存 `840d67d0...52d18956d` 摘要的逐子系統拆解

`256` 位 `BLAKE3` + `SHA-256` Merkle 根 `840d67d0abe05af8ed3e958e70508de0a59c858a6b2f2bfe8c32e2652d18956d` 並非檢驗某個簡單的標量校驗和，而是將六個涵蓋數值、幾何、資料庫與密碼學的不同階段按序串聯起來，使得**任何一個階段哪怕出現 `1` 位元偏差，都會級聯擴散至最終封存摘要**：

| 嚴苛測試階段 | 數學 / 資料結構運算 | 橫跨 `11` 個目標受壓檢驗的字長 / 位元組隱患 | 實測跨目標結果 |
|---|---|---|---|
| **階段 1 · `Block64-QAT` `Q24`** | 有符號 `40.24`（`i64`/`i128`）中的 `256 × 1024` 亞位元查表投影 | `32b`（`i686`、`ARMv7`）與 `64b` 暫存器間的符號擴充套件；`u8` 增益移位 | `cos_ppm = 999,911`（`11 / 11` 逐位精確） |
| **階段 2 · `E8` Gosset 格** | `8D` $D_8^+$ 陪集奇偶校驗碼本解碼（`XOR` + 半整數移位） | 有符號右移舍入與 `MSB` 對比 `LSB` 位元組通道索引 | `0` 位元分叉（`11 / 11` 逐位精確） |
| **階段 3 · `JSYN-v1` 容器** | 二進位權重容器編碼、頭部 `CRC`/摘要校驗與零複製重解析 | `usize`（`32b` 對比 `64b`）長度欄位歸一化為 `u64::to_le_bytes` | 線格式位元組完全一致（`11 / 11` 逐位精確） |
| **階段 4 · `10,000` 維 `BinaryHV`** | `[u64; 157]` 聯想捆綁、迴圈置位移位與漢明 top-$k$ 檢索 | 跨字位元迴圈移位與 `MSB` 暫存器 `POPCNT` 不變性 | 排序與距離完全一致（`11 / 11`） |
| **階段 5 · `Ed25519` 簽名** | 確定性 Curve25519（`GF(2^255 - 19)`）標量點乘（`5`×`51`b / `10`×`26`b 分肢） | `32b × 32b -> 64b` 對比 `64b × 64b -> 128b` 進位分肢傳播 | `64 B` 簽名完全一致（`11 / 11`） |
| **階段 6 · `SHA-256` Merkle + `BLAKE3`** | 多葉節點 `JouleDB` `MerkleTree` 摺疊 + `256` 位 `BLAKE3` 分塊壓縮 | 同一二進位內大端序 `SHA-256` `u32` 字對比小端序 `BLAKE3` `u32` 字！ | **`840d67d0...52d18956d`（`11 / 11`）** |

值得留意階段 6 刻意設計的雙向位元組序交叉施壓：`SHA-256` 原生是*大端序* `32` 位字演算法（`FIPS 180-4`），而 `BLAKE3` 原生則是*小端序* `32` 位字演算法。在同一個二進位檔案內橫跨 `8` 種小端序架構與 `3` 種大端序架構（`OpenPOWER BE`、`s390x BE`、`OpenSPARC V9 BE`）同時執行這兩種演算法，從正反兩個方向共同驗證了對稱的位元組序正確性。

---

<div id="4-the-universal-computing-hourglass--uniting-constellation-and-hardware-constellation" class="anchor-alias" aria-hidden="true"></div>

## 4. 通用計算沙漏：統一 `/constellation/` 與 `/hardware-constellation/`

![通用計算沙漏示意圖。上半錐體：/constellation/ 中編目的 12,117 種人類程式語言與 270 個經語法驗證的前端（COBOL、Fortran、C、C++、Rust、Python、TypeScript、Lean、Verilog）提升為 131 種通用構造。狹窄確定性腰部：規範 RCE 狀態機形式 P = (S, E, delta, D, lambda) + waiOS R0 至 R8 精確代數環 + WAIOS-SLS-ZC1 零複製區段（H_proc = 0，BLAKE3 + COSE_Sign1 收據）。下半錐體：/hardware-constellation/ 中已驗證的 11 個 CPU ISA/位元組序/字長目標（x86_64、AArch64、RV64 RVA23、LoongArch64、OpenPOWER LE/BE、s390x BE、SPARC V9 BE、i686、ARMv7）與 14 個全球加速器家族（TPU、LPU/WSE-3/Tensix、GPU、NPU、FPGA、DPU、UPMEM PIM、QPU、光子、神經形態、熱力學、ZKP/TEE、溼件、裸金屬 MCU）。](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.svg)

*圖 2. 通用計算沙漏（`O(L + F)` 複雜度對比 `O(L × F)` 兩兩配對移植）：橫跨 `12,117` 種編目語言的 `270` 種已驗證表層語法（[`/constellation/`](/constellation/)）在沙漏腰部匯聚為規範確定性形式（`Form`）與 `R0`-`R8` 代數環，隨後逐位一致地投影至 `11` 個 `CPU` `ISA` 目標與 `14` 個全球計算架構家族（[`/hardware-constellation/`](/hardware-constellation/)）。另提供 [PNG 副本](/figures/isa-agnostic-computing/fourteen-fabric-hourglass.png)。*

<div id="41-collapsing-the-olf-porting-matrix-to-olf-h3" class="anchor-alias" aria-hidden="true"></div>

### 4.1 將 $O(L \times F)$ 移植矩陣坍縮為 $O(L + F)$（`H3`）

在傳統軟體生態中，要在 $F$ 種硬體架構與加速器上支援 $L$ 種程式語言，需要構建 $O(L \times F)$ 套編譯器後端、執行時繫結與數值驗證套件；這也解釋了為何傳統企業級語言（`COBOL`、`Fortran`、`Ada`）長期受困於老舊大型機，而新型晶片（`RISC-V RVA23`、`Tensix`、`UPMEM` `PIM`、`LoongArch64`）則往往要苦等數年才能獲得對等的 AI 框架支援。

將[語言星圖（The Language Constellation）](/constellation/) [9] 與[硬體星圖（The Hardware Constellation）](/hardware-constellation/) 相統一，確立了一個清晰精簡的沙漏腰部：

$$
\underbrace{L = 270 \text{ Measured Grammars}}_{\text{Surface Projections (`12,117` catalogued)}} \;\xrightarrow{\;\text{Lift}\;}\; \underbrace{P = (S, E, \delta, D, \lambda) \;\otimes\; \text{Rings } R_0\text{..}R_8}_{\text{Deterministic Waist (`131` constructs, } H_{\text{proc}} = 0\text{)}} \;\xrightarrow{\;\text{Lower}\;}\; \underbrace{11 \text{ CPU ISAs} \;\cup\; 14 \text{ Fabric Families}}_{\text{Physical Execution (`840d67d0...` exact)}}
$$

| 沙漏層級 | 覆蓋範圍與已驗證規模 | 確定性與主權屬性 |
|---|---|---|
| **上半錐體 · 表層語言**（[`/constellation/`](/constellation/) 與 [`/papers/universal-coding-basis/`](/papers/universal-coding-basis/)） | `12,117` 種編目語言（`855 / 855` 活躍 Linguist 閉包）；達到 `100.0%` 命名節點覆蓋率的 **`270` 個語法實測前端**（`Rust`、`Python`、`C`、`COBOL`、`Fortran`、`Verilog`、`Lean`）+ `48` 種去孤島化語言 | 剝離 `1.75×-4.15×` 的表層語法糖，提煉為 `131` 種通用構造與 `64` 個正交 `N64` 基生成元（在 `24 / 24` Rosetta Code 多語言留出集上誤報數為 `0` [9]） |
| **狹窄腰部 · 規範形式（`Form`）與環** | `RCE` / `ucb-form v0.9.0` 狀態機形式（`Form`）$P = (S, E, \delta, D, \lambda)$ + `waiOS` 環 `R0`-`R8` + `WAIOS-SLS-ZC1` 能力區段 | `5,393` 條 `RCE` + **`148` 條 `waiOS`（`107` 條四重棧 + `10` 條液態矽）** + **`226` 條 `lut-adapt`（`1,592` 項六核心宣告）** `Lean 4.36.0` 定理；`#![no_std]` `#![forbid(unsafe_code)]`；`0` 廠商 `BLAS`/`CUDA` 依賴 |
| **下半錐體 · 開放 `ISA`、`7` 類液態基底與全球計算架構**（[`/hardware-constellation/`](/hardware-constellation/) 與 [`/papers/liquid-silicon/`](/papers/liquid-silicon/)） | **`11` 個編譯 `CPU` `ISA`/位元組序/字長目標**（`840d67d0...`）、**`36` 架構 `lut-adapt v4.0` 整數一致性驗證**、**`7` 類逐位精確液態矽基底**（`4` 家 GPU/CPU 廠商 + `seL4` + `WASM` + `Verilog-2005` `RTL`）以及 **`14` 個加速器家族** | 首日（Day-0）逐位精確執行（在 `R0`-`R6`、`R8` 上 `H_proc = 0`；在 `R7` 物理取樣器上 `H_res = 0`），並嚴格執行 `measured_j ⊥ reported_j ⊥ unmetered` 遙測隔離 |

<div id="42-practical-hardware-diversity--sovereign-supply-chains-aerospace-and-edge-longevity" class="anchor-alias" aria-hidden="true"></div>

### 4.2 實用硬體多樣性：主權供應鏈、航空航天與邊緣長壽命運維

將軟體正確性與效能同 `x86_64`、`Arm` 及 `CUDA` 解耦，能夠立即釋放三項關鍵工程能力：

1. **多廠商供應鏈韌性。** 一旦晶圓配額、出口許可或廠商定價導致某一 `CPU` 或 `GPU` 家族供應受阻，完全相同的 `WAIOS-SLS-ZC1` 區段與 `#![no_std]` crate 可在數秒內重新編譯至 `RISC-V RVA23`、`LoongArch64`、`OpenPOWER` 或 `FPGA` 軟核之上，既無需重新驗證模型輸出，也無需重寫資料庫索引（`BLAKE3` `840d67d0...` 保持不變）。
2. **異構拜占庭（`Byzantine`）跨 `ISA` 表決。** 安全關鍵型航空電子系統（`LEON4` `SPARC V9 BE`）、汽車電子（`ARMv8`/`RISC-V`）以及金融清算系統（`s390x` `BE` + `x86_64` `LE`）可以在*晶片設計、晶圓代工廠、字長乃至位元組序完全相互獨立*的多套硬體上同步執行同一工作負載，利用 `0` 位元 `BLAKE3` 比對即時揪出硬體木馬、編譯器錯誤編譯或模擬器缺陷（正如在 `qemu-s390x 5.1.0` 上所實證演示的那樣）。
3. **三十年尺度的二進位與狀態歸檔。** 由於 `WAIOS-SLS-ZC1` 與 `JSYN-v1` 規定了獨立於宿主機指標寬度或 `libm` 版本的線格式精確小端序佈局，今天歸檔儲存的運算元在數十年後的未來 `64` 位、`128` 位或空間處理器上仍能分毫不差地精確重放。

<div id="43-dual-lowering-paths--portable-llvm-autovectorization-and-zero-llvm-sovereign-emission" class="anchor-alias" aria-hidden="true"></div>

### 4.3 雙重降階路徑：可移植 `LLVM` 自動向量化與零 `LLVM` 主權程式碼發出

在通用計算沙漏內部，從確定性腰部向目標 `ISA` 的降階可根據威脅模型與硬體新穎程度，同時支援兩種互補的編譯模式：

```text
Canonical Form P = (S, E, δ, D, λ) ⊗ Exact Rings R0..R8
  ├── Path A (Throughput & Broad Tier-2 Reach):
  │     #![no_std] #![forbid(unsafe_code)] Rust ──► rustc / LLVM
  │     ──► 11 CPU ISAs (incl. 632 RVA23 RVV+Zbb ops, LoongArch LSX, s390x BE, SPARC V9 BE)
  │     ──► 4-Vendor WGSL / SPIR-V 1.6 GPUs + Hexagon HVX + Vela Ethos-U55
  │
  └── Path B (Zero-Compiler-Trust Sovereign Emission):
        openIE-dev/rce Direct Machine-Code Backend (0 LLVM LoC)
        ──► Native x86_64, AArch64, Static Linux RV64IM ELF64 (20/20 byte-exact), and wasm32
        ──► MLIR / CIRCT + openXC7 (Yosys + nextpnr-xilinx) License-Free FPGA Gateware
```

圍繞同一個 `256` 位 `BLAKE3` 預言機對路徑 A 與路徑 B 執行差分比對執行，可實現編譯器之間的交叉互檢：路徑 A 即刻解鎖橫跨 `11` 個 `CPU` 目標與 `14` 個加速器家族的向量/矩陣擴充套件吞吐力；而路徑 B（可信構建路徑中 `LLVM` 程式碼行數為 `0`）則能驗證在關鍵的 `x86_64`、`AArch64`、`RV64IM`、`wasm32` 或 `LUT6` `FPGA` 部署中，沒有任何上游 `LLVM` 後端最佳化遍悄然篡改程式語義。

<div id="44-extending-cross-isa-invariance-to-seven-bit-exact-substrates-verilog-2005-pe-and-disaggregated-qwen3-8b-kv-teleportation" class="anchor-alias" aria-hidden="true"></div>

### 4.4 將跨 `ISA` 不變性擴充套件至七類逐位精確基底（`Verilog-2005` `PE`）與分離式 `Qwen3-8B` `KV` 遠距傳態

在姊妹研究[液態矽（Liquid Silicon）](/papers/liquid-silicon/)（`waios-liquid`）的第 6 階段中，跨架構不變性進一步超越了取指型 `CPU`、`GPU` 著色器、裸金屬 `seL4 Microkit 2.1.0` 保護域與 `wasm32-wasip1`（`c8a89b2d3cca8f9a...`），延伸至**第七類逐位精確基底（綜合門級 `CMOS` 邏輯）**以及實時的跨廠商大語言模型分離式推理（`Measured`）：

1. **第七類基底（`Verilog-2005` `liquid_silicon_pe`）：** 將固化三值矩陣與 `4` 級精確畢達哥拉斯 Givens 蝶形旋轉直接降階為一個無乘法器（`0` `DSP` / `0` `FP16`）、僅 `15,833 B` 的流水線化 `Verilog-2005` 處理單元（`5` 週期延遲，啟動間隔 `II = 1`，`RTL` `BLAKE3` 為 `c7829ef8bbf164a8...`），在 `Icarus Verilog` 模擬下實現了 **`512 / 512` 週期精確的逐位通道一致性**（`32` 組測試向量，摘要為 `b46fa3c15ffebac5832d2f38...`），並經由 `Yosys` 綜合為 **`81,431` 個 `CMOS` 標準單元、`2,011` 個 `DFF` 觸發器與 `84,622` 位元連線**（能耗數值已撤回）。
2. **跨廠商分離式 `Qwen3-8B` 預填充 $\to$ 解碼 `KV` 遠距傳態：** 在 **`Apple M3 Ultra`（`ARM64` `macOS`）**上對 `4` 層固化 `Qwen3-8B-Q4_K_M.gguf` 執行 `16` 詞元預填充，遠距傳態 `133,473 B`（`WLIQKV01` 整數 `KV` 快取加固化區段），隨後在遠端 **`AMD Zen 5`（`x86_64` `Linux`：`169.2 µs/tok`、`5,910 tok/s`，`RAPL` `reported_j` 為 `710.8 mJ`）**或 **`Qualcomm QCM6490`（`ARM64` `2.89 W` 邊緣平臺：`713.3 µs/tok`、`1,402 tok/s`，`qcom_pmic` `measured_j` 為 `22.4 mJ`，解碼焦耳能耗降低 `31.74×`）**上繼續解碼 `8` 個詞元，兩者產出了**完全一致的 `256` 位 `BLAKE3` `KV` 與詞元摘要** `3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b`；這證明計算密集的提示詞預填充與低功耗邊緣詞元解碼可以在 `x86_64` 與 `ARM64` 不同晶片廠商之間自由拆分，且完全不產生浮點 `KV` 漂移。

---

<div id="5-comparison-against-cross-platform-compiler-stacks-and-global-replication-paths" class="anchor-alias" aria-hidden="true"></div>

## 5. 與跨平臺編譯器棧的對比及全球復現路徑

<div id="51-five-axis-comparison-against-cuda-sycloneapi-openclvulkan-and-tvmiree" class="anchor-alias" aria-hidden="true"></div>

### 5.1 與 `CUDA`、`SYCL`/`oneAPI`、`OpenCL`/`Vulkan` 及 `TVM`/`IREE` 的五維對比

現有的可移植計算層雖然解決了跨多種加速器的*程式碼可執行性*，卻仍未解決跨廠商逐位確定性（`H_proc = 0`）、大端序/`32` 位 CPU 一致性以及 `#![no_std]` 裸金屬記憶體安全問題（`Literature / Reported` 與 `Measured`）：

| 可移植性技術棧 | 支援的 `CPU` 與加速器範圍 | 跨廠商逐位輸出同一性（`H_proc = 0`） | 大端序（`MSB`）與 `32` 位支援 | 執行時 `TCB` 與 `#![no_std]` 裸金屬可行性 |
|---|---|---|---|---|
| **`CUDA` + `cuDNN` / `TensorRT`** | 單一廠商（僅限 `NVIDIA` GPU） | 在工作區自動調優下跨 GPU 代際發生漂移（`Hopper` 對比 `Blackwell`） | 無（僅限 `64b` `LSB` `x86_64`/`ARM64` 宿主機） | 數 `GB` 閉源 `C++` 執行時 + 專有核心驅動 |
| **`SYCL` / Intel `oneAPI` / `HIP`** | `Intel`、`AMD` 及部分 `NVIDIA` 後端 | 浮點歸約隨子組/波前大小（`32` 對比 `64`）而異 | 聚焦 `64b` `LSB` 宿主機 | 龐大的 `LLVM`/`DPC++` `std` 宿主機執行時 |
| **`OpenCL` / 原生 `Vulkan`（`FP16`/`FP32`）** | 廣泛的桌面與移動端 `GPU`/`DSP` 覆蓋 | 未固定的 `FP16`/`FP32` `FMA` 與工作組原子操作分叉達 `1-10+ ULP` | 普遍預設小端序緩衝區假設 | 依賴宿主機驅動；唯有約束在精確整數 `WGSL`/`SPIR-V`（即 `waiOS` 路徑！）下才安全 |
| **`Apache TVM` / `MLIR-IREE`** [10] | 多後端張量編譯器（`CPU`、`GPU`、`Vulkan`、`Metal`、`MCU` `microTVM`） | 優先最佳化吞吐量（`autotvm`），允許依賴排程的浮點舍入差異 | 以 `LSB` `32b`/`64b` 為主；大端序 `s390x`/`SPARC` 極少以 `BLAKE3` 設門校驗 | `IREE` C 執行時較為緊湊（約 `~50 KB`），但缺乏 `0` 位元 `11` 種 `ISA` Merkle 收據與 `Cinder` 焦耳核算 |
| **`waiOS` + `JouleDB` + `RCE` 沙漏** | **`11` 種 `CPU` `ISA`（`32/64b`、`LSB/MSB`）+ `14` 個架構家族（`4` 廠商 `GPU`、`NPU`、`FPGA`、`PIM`、`QPU`）** | **`0` 位元 `BLAKE3` 同一性（`840d67d0...` `11/11` `CPU`；`75c803d6...` `4/4` `GPU`）** | **`3 / 3` 大端序（`s390x`、`POWER BE`、`SPARC V9`）+ `2 / 2` `32b` 精確一致** | **`#![no_std]` `#![forbid(unsafe_code)]`**；可在 `seL4` `PD` 與 `Cortex-M55` 上冷啟動 |

<div id="52-reproducible-physical-silicon-replication-pathways-beyond-local-lab-hosts" class="anchor-alias" aria-hidden="true"></div>

### 5.2 超越本地實驗室宿主機的可復現物理晶片驗證路徑

為便於外部研究人員在無需高昂資本開支門檻的前提下，將我們的 `3` 臺本地物理實驗室宿主機（`Apple M3 Ultra`、`AMD Zen 5`、`NVIDIA Jetson Thor`，外加 `Qualcomm QCM6490` 與 `Alif DK-E7`）擴充套件至非 `x86`/非 `Arm` 物理板卡，表 5.2 彙總了與表 3.1 中異構 `ELF` 目標一一對應的已驗證遠端雲例項與開源硬體測試床：

| 替代 `ISA` / 計算架構家族 | 可獲取的物理晶片測試床（`2025-2026`） | 驗證命令與預期 `BLAKE3` 封存摘要 |
|---|---|---|
| **`RISC-V 64`（`RV64GC` / `RVA23`）** | Scaleway `EM-RV1` 裸金屬 `RISC-V`（`fr-par-2`）、`DeepComputing` Framework `DC-ROMA III`、`SpacemiT K1/K3` | `cargo run --release --example h32_alt_isa_revolution_gauntlet` $\to$ `840d67d0...52d18956d` |
| **`OpenPOWER v3.1`（`ppc64le` / `ppc64`）** | Oregon State University 開源實驗室（`OSU OSL`）免費 `IBM POWER10` 社群虛擬機器與 `Raptor Talos II` | 原生 `POWER10` `VSX`/`MMA` 執行 $\to$ `840d67d0...52d18956d` |
| **`IBM Z s390x` 大端序（`MSB`）** | `IBM LinuxONE Community Cloud`（`z16` / `z17` `s390x` Linux 例項） | 驗證 `840d67d0...52d18956d` 整數封存摘要 + 原生 `z16` `0`-`ULP` `f32`（`NUM-F1`） |
| **`LoongArch64`（`LA64` `LSX`/`LASX`）** | 市售 `Loongson 3A6000` / `2K3000` Mini-ITX 主機板（`Debian`/`Arch` `loongarch64`） | 原生 `LSX` `128b` 執行 $\to$ `840d67d0...52d18956d` |
| **空間 `Tensix` 與 `UPMEM` `DRAM-PIM`** | Koyeb Serverless `Tenstorrent Wormhole n300s`（`TT-Metalium`）與 `UPMEM` Cloud `2,560`-DPU `DDR4` 伺服器 | 瓦片內 `1.5 MB` `SRAM` `Block64` 與 `DRAM` 內 `BinaryHV` `XOR+POPCNT` |
| **開放 `FPGA` 軟核（`VexRiscv` + `CFU`）** | `AMD Kria KV260`（`XCK26`）與 `Artix-7`（免許可證 `openXC7` 工具鏈） | 硬體 `LUT6` + `1,248 × DSP48E2`（`R0` + `R3` 逐位精確） |

<div id="53-five-rule-engineering-checklist-for-endian--and-word-width-invariant-systems" class="anchor-alias" aria-hidden="true"></div>

### 5.3 位元組序與字長不變系統的五條工程核查準則

將十一架構 `waiOS-H32` 點亮驗證提煉為可複用的工程規範，可歸納出五條在陌生 `ISA` 上徹底消除首日（Day-0）移植故障的具體準則：

1. **嚴禁原始結構體指標強轉（`#![forbid(unsafe_code)]` + 顯式 `from_le_bytes` / `to_le_bytes`）。** 每一個持久化頭部或線格式頭部（`WAIOS-SLS-ZC1`、`JSYN-v1`）均透過規範小端序位元組陣列解碼定寬機器字；這在 `LSB` 目標上編譯為零開銷載入，在 `MSB` 目標（`s390x`、`OpenPOWER BE`、`SPARC V9`）上則編譯為單條硬體位元組反轉指令。
2. **絕不將 `usize` 或 `isize` 直接送入密碼學雜湊或二進位幀。** 將所有切片長度與偏移量統一歸一化為顯式 `u64`（`(len as u64).to_le_bytes()`），確保 `32` 位（`i686`、`ARMv7`、`RV32IMAC`、`UPMEM`）與 `64` 位目標產出完全一致的 Merkle 摘要。
3. **保持內層歸約具備結合律或顯式固定歸約樹結構。** 採用精確整數環（`R0`-`R6`、`Q24`、`4,352` 位 Kulisch）或縱向向量化的 `Ring R8`（`[f32; 8]` 成對歸約樹），使可變的硬體向量位寬（`128b` `LSX`/`NEON` 對比 `512b` `AVX-512` 對比 `VLA` `RVV 1.0`）絕不會重排舍入順序。
4. **基於切片借用而非廠商內建函式表達資料並行迴圈。** 安全的定長分塊迴圈（`&[u64; 157]`、`&[u8; 64]`）可讓 `LLVM` 自動生成原生 `RVV 1.0` + `Zbb`（`632` 條指令）與 `LoongArch LSX` 指令，不留任何 `#cfg` 彙編技術債。
5. **嚴格隔離 `QEMU` 功能一致性驗證（`unmetered`）與物理電源軌遙測（`measured_j` / `reported_j`）。** 絕不將模擬指令計數外推偽造為合成能耗宣告。

---

<div id="6-falsification-criteria-and-open-engineering-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. 證偽準則與開放工程邊界

本研究中的每一項跨 `ISA` 主張均配有一項明確的反駁條件（`ISA-F1` 至 `ISA-F5`），並坦誠區分功能模擬與物理晶片計量：

| 證偽器編號 | 受檢主張 | 具體反駁條件 | 當前實證狀態與開放邊界 |
|---|---|---|---|
| **`ISA-F1`** · *物理異構矽晶片一致性對比 `QEMU` 功能一致性* | 物理 `RISC-V RVA23`、`LoongArch 3A6000`、`IBM POWER10`、`IBM Z z16` 與 `LEON4 SPARC V9` 板卡均產出與 `QEMU` ELF 二進位所測完全一致的 `840d67d0...52d18956d` 摘要 | 在 `8` 個非本地 `ISA` 目標的任一原生物理矽晶片上執行編譯好的 `ELF` 二進位檔案時，結果與 `840d67d0...` 產生 `>= 1` 位元偏差 | 已在 `3` 臺物理宿主機（`M3 Ultra`、`Zen 5`、`Jetson Thor`，外加姊妹研究中的 `QCM6490` 與 `Alif DK-E7`）真機矽片上完成驗證；裸金屬 `Scaleway EM-RV1`（`RISC-V`）、`OSU OpenPOWER`（`POWER10`）、`IBM LinuxONE`（`s390x`）與 `Loongson 3A6000` 物理板卡執行已列入當前活躍的硬體播種佇列 |
| **`ISA-F2`** · *嚴格的 `unmetered` 一致性誠實準則* | 異構 `ISA` `QEMU` 執行絕不報告捏造或外推的焦耳數值 | 任何賬本條目將 `measured_j` 或 `reported_j` 歸因於使用者態或系統態 `QEMU` 目標，而非標記為 `unmetered`（`board_metered: false`） | 在 `results/h32_alt_isa_revolution_proof.json` 與表 3.1 中嚴格強制執行：唯有配備 `TI INA238`、`RAPL` 或 `XNU AMU` 感測器的物理宿主機才輸出能量值 |
| **`ISA-F3`** · *自動向量化效能對比手工調優矩陣單元* | 可移植 `#![forbid(unsafe_code)]` Rust 可乾淨地自動向量化至 `RVV 1.0`（`632` 條指令）與 `LSX`（`128b`），但外積矩陣瓦片（`AMX`、`SME2`、`POWER10 MMA`）仍需顯式分塊降階 | 假定標量/向量 `LLVM` 自動向量化無需編譯器後端內建函式或 `MLIR` 降階即可自動命中 2D 矩陣暫存器擴充套件（`Intel AMX` `TMUL`、`Arm SME2`、`POWER10 MMA`） | 坦誠劃定邊界：`LLVM` 可自動向量化 1D `SIMD`（`AVX-512`、`NEON`、`RVV 1.0`、`LSX`、`VSX`），而 2D 矩陣瓦片暫存器則需要專門的能力受控 `Ring R3` 後端發出器 |
| **`ISA-F4`** · *`16` 位及亞 `32` 位 `MCU` 地址上限* | `waiOS` `#![no_std]` 核心環可乾淨地向下編譯至 `32` 位 `ARMv7`、`i686`、`RV32IMAC` 與 `Cortex-M55` | 在不做微瓦片流式分塊的情況下將完整 `41,824 B` `Block64` 區段直接部署到超微型 `16` 位 `MSP430`（`2-8 KB` `FRAM`）上導致地址空間溢位 | `32` 位與 `64` 位目標無需修改直接透過；亞 `16 KB` 的 `8`/`16` 位 `MCU` 則需採用 `R0` `BenesLUT6` 微型技能庫（`<= 4 KB`） |
| **`ISA-F5`** · *小眾目標上的 `LLVM` 後端缺陷暴露面* | 跨 `ISA` `BLAKE3` 比對能夠捕獲較少受測的 `LLVM` 後端（`sparc64`、`powerpc64` `BE`、`loongarch64`）中的錯誤編譯 | Tier-2/Tier-3 後端上的某處 `LLVM` 指令選擇缺陷在嚴苛測試套件之外的未測輸入上悄然改變了控制流 | 透過將 `11` 目標差分執行與零 `LLVM` 主權編譯（`openIE-dev/rce` `4` 種 `ISA` 直接機器碼發出器 [11]）及 `Charon`/`Aeneas` `Lean 4` 函式式提取（[`/papers/rust-to-lean-six-kernel-extraction/`](/papers/rust-to-lean-six-kernel-extraction/)）相配對予以緩解 |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 參考文獻

<ol data-refs>
<li>RISC-V International, <i>RISC-V RVA23 Profile Specification (`RVA23U64` and `RVA23S64`, mandating `RVV 1.0` Vector and `Zbb`/`Zvbb` Bit-Manipulation Extensions)</i>, Ratified Standard, October 2024. https://riscv.org/specifications/ratified/</li>
<li>Y. Xu, Z. Yu, D. Tang, G. Chen, L. Chen, L. Gou, Y. Jin, Q. Li, X. Li, Z. Li, et al., "Towards developing high performance RISC-V processors using agile methodology (`XiangShan` / `Kunminghu`)," in <i>55th IEEE/ACM International Symposium on Microarchitecture (MICRO)</i>, pp. 1178-1199, 2022, and <i>Kunminghu-v3</i> open RTL releases, Beijing Institute of Open Source Chip, 2025-2026.</li>
<li>OpenPOWER Foundation and IBM Corporation, <i>Power ISA Version 3.1C (`VSX` and Matrix-Multiply Assist `MMA` Architecture)</i>, 2024-2025. https://openpowerfoundation.org/specifications/isa/</li>
<li>Loongson Technology Corporation, <i>LoongArch Reference Manual Volume 1: Basic Architecture (`LA64`, `LSX` 128-bit and `LASX` 256-bit Vector Extensions)</i>, and Rust `loongarch64-unknown-linux-gnu` Tier-2 platform documentation, 2023-2026.</li>
<li>Tenstorrent Inc., <i>TT-Metalium Low-Level Programming Model and Tensix Tile Architecture (`Wormhole` and `Blackhole`)</i>, open-source documentation, 2024-2026. https://github.com/tenstorrent/tt-metal</li>
<li>D. Abts, J. Ross, J. Sparling, M. Wong-VanHaren, M. Baker, T. Hawkins, A. Bell, J. Thompson, T. Kahsai, G. Kimmell, et al., "Think fast: A tensor streaming processor (`TSP` / `Groq LPU`) for accelerating deep learning workloads," in <i>47th ACM/IEEE Annual International Symposium on Computer Architecture (ISCA)</i>, pp. 145-158, 2020. doi:10.1109/ISCA45697.2020.00023</li>
<li>J. Gómez-Luna, I. El Hajj, I. Fernandez, C. Giannoula, G. F. Oliveira, and O. Mutlu, "Benchmarking a new paradigm: Experimental analysis and characterization of a real processing-in-memory system (`UPMEM DRAM-PIM`)," <i>IEEE Access</i> 10, pp. 52565-52608, 2022. doi:10.1109/ACCESS.2022.3174101</li>
<li>C. Papon, "VexRiscv and NaxRiscv: Open-source SpinalHDL RISC-V processors with Custom Function Unit (`CFU`) extensions," SpinalHDL open-source hardware repository, 2018-2026. https://github.com/SpinalHDL/VexRiscv</li>
<li>Open Interface Engineering, "The Language Constellation: 12,117 Catalogued Languages and 270 Measured Tree-Sitter Grammars Across 131 Universal Constructs," <code>openIE-dev/rce</code> commit <code>258cbb11</code>, 2026. <a href="/constellation/">/constellation/</a></li>
<li>T. Chen, T. Moreau, Z. Jiang, L. Zheng, E. Yan, H. Shen, M. Cowan, L. Wang, Y. Hu, L. Ceze, C. Guestrin, and A. Krishnamurthy, "TVM: An automated end-to-end optimizing compiler for deep learning," in <i>13th USENIX Symposium on Operating Systems Design and Implementation (OSDI)</i>, pp. 578-594, 2018; The IREE Authors, <i>MLIR-IREE Compiler and Runtime</i>, 2020-2026.</li>
<li>Open Interface Engineering, "Pipelines for Computer Automation of Software Development and Maintenance (Sovereign Zero-LLVM 4-ISA Backend)," 2026. <a href="/papers/software-automation-pipelines/">/papers/software-automation-pipelines/</a></li>
</ol>
